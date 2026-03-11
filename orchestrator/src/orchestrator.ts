import { GLM5Planner } from "./planner";
import { NatsBus } from "./bus";
import { TaskGraph, TaskNode } from "./types";
import { encode } from "gpt-tokenizer";
import { propagation, context, trace, SpanStatusCode } from "@opentelemetry/api";

const tracer = trace.getTracer("orchestrator-engine");

/**
 * Orchestrator class handles task delegation and swarm coordination.
 */
export class Orchestrator {
  public name: string;
  private planner: GLM5Planner;
  private bus: NatsBus;
  private resultsMap: Map<string, (res: any) => void> = new Map();
  private eventCallback?: (event: any) => void;
  private readonly PIVOT_THRESHOLD = 5000;
  private readonly MAX_DEPTH = 3;
  private readonly MAX_RETRIES = 2;

  /**
   * Initialize a new Orchestrator instance.
   * @param name - The name of the orchestrator.
   */
  constructor(name: string) {
    this.name = name;
    this.planner = new GLM5Planner();
    this.bus = new NatsBus();
  }

  public setEventCallback(cb: (event: any) => void) {
    this.eventCallback = cb;
  }

  private emit(type: string, data: any) {
    if (this.eventCallback) {
      this.eventCallback({ type, ...data });
    }
  }

  /**
   * Initialize dependencies (NATS bus)
   */
  public async init() {
    await this.bus.init();
    this.bus.subscribeResults("results", (data) => {
      const resolver = this.resultsMap.get(data.taskId);
      if (resolver) {
        resolver(data);
        this.resultsMap.delete(data.taskId);
      }
    });
  }

  /**
   * Handle a user request and return a processed response.
   * @param input - The raw user prompt.
   * @returns A string response from the swarm.
   */
  public async handleRequest(input: string): Promise<string> {
    return tracer.startActiveSpan("orchestrator.handleRequest", async (span) => {
      span.setAttribute("user_prompt", input);
      try {
        // 1. Build the Task Graph
        const graph = await this.planner.buildTree(input);
        this.emit("GRAPH_CREATED", { graph });

        // 2. Execute the DAG
        const root = graph.nodes[graph.rootId];
        const result = await this.executeNode(root, graph);
        span.setStatus({ code: SpanStatusCode.OK });
        return result;
      } catch (error: any) {
        span.setStatus({ code: SpanStatusCode.ERROR, message: error.message });
        span.recordException(error);
        throw error;
      } finally {
        span.end();
      }
    });
  }

  private async executeNode(node: TaskNode, graph: TaskGraph): Promise<string> {
    return tracer.startActiveSpan(`node.execute:${node.id}`, { attributes: { "node.name": node.name, "node.depth": node.depth } }, async (span) => {
      try {
        if (node.depth > this.MAX_DEPTH) {
          this.emit("NODE_STATUS_UPDATE", { nodeId: node.id, status: "failed", message: "Max recursion depth exceeded" });
          span.setStatus({ code: SpanStatusCode.ERROR, message: "Max depth exceeded" });
          return "Error: Max recursion depth exceeded";
        }

        if (node.id === graph.rootId) {
          const leafPromises = node.children.map(async (childId) => {
            const childNode = graph.nodes[childId];
            return this.executeNode(childNode, graph);
          });
          const results = await Promise.all(leafPromises);
          const aggregated = results.join("\\n\\n");
          node.result = aggregated;
          node.status = "completed";
          this.emit("NODE_STATUS_UPDATE", { nodeId: node.id, status: "completed", result: aggregated });
          return `Processed: ${node.prompt}\\n\\nResults:\\n${aggregated}`;
        }

        const tokenCount = this.countTokens(node.prompt);
        span.setAttribute("node.token_count", tokenCount);

        if (this.shouldPivot(node.prompt)) {
          this.emit("NODE_STATUS_UPDATE", { nodeId: node.id, status: "pivoting", message: "Generating Pivot Summary" });
          const summary = await this.delegateTaskWithRetry(node.id, node.prompt, "summarizer");
          node.prompt = `Pivot Summary: ${summary}\\n\\nOriginal Goal: ${node.prompt}`;
          span.setAttribute("node.pivoted", true);
        }

        node.status = "running";
        this.emit("NODE_STATUS_UPDATE", { nodeId: node.id, status: "running" });
        try {
          const result = await this.delegateTaskWithRetry(node.id, node.prompt, node.workerType);
          node.result = result;
          node.status = "completed";
          this.emit("NODE_STATUS_UPDATE", { nodeId: node.id, status: "completed", result });
          span.setStatus({ code: SpanStatusCode.OK });
          return result;
        } catch (error: any) {
          node.status = "failed";
          this.emit("NODE_STATUS_UPDATE", { nodeId: node.id, status: "failed", error: error.message });
          span.setStatus({ code: SpanStatusCode.ERROR, message: error.message });
          return `Failed to process node: ${error.message}`;
        }
      } finally {
        span.end();
      }
    });
  }

  private countTokens(text: string): number {
    return encode(text).length;
  }

  private shouldPivot(text: string): boolean {
    return this.countTokens(text) > this.PIVOT_THRESHOLD;
  }

  private async delegateTaskWithRetry(nodeId: string, prompt: string, workerType: string): Promise<string> {
    let lastError: Error | null = null;
    for (let attempt = 0; attempt <= this.MAX_RETRIES; attempt++) {
      try {
        if (attempt > 0) {
          console.log(`[RETRY] Retrying task for node ${nodeId} (Attempt ${attempt})`);
          this.emit("NODE_STATUS_UPDATE", { nodeId, status: "retrying", message: `Retry attempt ${attempt}` });
        }
        return await this.delegateTask(nodeId, prompt, workerType);
      } catch (error: any) {
        lastError = error;
        console.error(`[ERROR] Task delegation failed for node ${nodeId}: ${error.message}`);
      }
    }
    throw lastError || new Error("Unknown error during task delegation");
  }

  /**
   * Delegate a task to the distributed swarm via NATS
   */
  private async delegateTask(nodeId: string, prompt: string, workerType: string): Promise<string> {
    const taskId = Math.random().toString(36).substring(2, 15);
    const topic = workerType === "summarizer" ? "tasks.summarizer" : "tasks.chatjimmy";
    
    const natsHeaders = this.bus.createHeaders();
    propagation.inject(context.active(), natsHeaders, {
      set: (carrier, key, value) => (carrier as any).append(key, value)
    });

    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        this.resultsMap.delete(taskId);
        reject(new Error("Task timeout"));
      }, 30000);

      this.resultsMap.set(taskId, (data) => {
        clearTimeout(timeout);
        if (data.status === "completed") {
          resolve(data.result);
        } else {
          reject(new Error(data.result || "Worker failed task"));
        }
      });

      this.bus.publishTask(topic, { taskId, prompt }, natsHeaders).catch(reject);
    });
  }
}
