import { GLM5Planner } from "./planner";
import { NatsBus } from "./bus";
import { TaskGraph, TaskNode } from "./types";
import { encode } from "gpt-tokenizer";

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
    // 1. Build the Task Graph
    const graph = await this.planner.buildTree(input);
    this.emit("GRAPH_CREATED", { graph });

    // 2. Execute the DAG
    const root = graph.nodes[graph.rootId];
    
    const leafPromises = root.children.map(async (childId) => {
      const node = graph.nodes[childId];
      
      // Pivot check
      if (this.shouldPivot(node.prompt)) {
        this.emit("NODE_STATUS_UPDATE", { nodeId: childId, status: "pivoting", message: "Context too large, generating Pivot Summary" });
        // In Track 6 Phase 2, we would actually trigger a summarization node here.
        // For now, we'll just flag it.
      }

      if (node.workerType === "chatjimmy") {
        node.status = "running";
        this.emit("NODE_STATUS_UPDATE", { nodeId: childId, status: "running" });
        try {
          const result = await this.delegateTask(childId, node.prompt);
          node.result = result;
          node.status = "completed";
          this.emit("NODE_STATUS_UPDATE", { nodeId: childId, status: "completed", result });
          return result;
        } catch (error) {
          node.status = "failed";
          this.emit("NODE_STATUS_UPDATE", { nodeId: childId, status: "failed" });
          return "Failed to process node";
        }
      }
      return "";
    });

    const leafResults = await Promise.all(leafPromises);

    // 3. Aggregate results
    const aggregated = leafResults.join("\\n\\n");
    root.result = aggregated;
    root.status = "completed";
    this.emit("NODE_STATUS_UPDATE", { nodeId: graph.rootId, status: "completed", result: aggregated });

    return `Processed: ${root.prompt}\\n\\nResults:\\n${aggregated}`;
  }

  private countTokens(text: string): number {
    return encode(text).length;
  }

  private shouldPivot(text: string): boolean {
    return this.countTokens(text) > this.PIVOT_THRESHOLD;
  }

  /**
   * Delegate a task to the distributed swarm via NATS
   */
  private async delegateTask(nodeId: string, prompt: string): Promise<string> {
    const taskId = Math.random().toString(36).substring(2, 15);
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
          reject(new Error("Worker failed task"));
        }
      });

      this.bus.publishTask("tasks.chatjimmy", { taskId, prompt }).catch(reject);
    });
  }
}
