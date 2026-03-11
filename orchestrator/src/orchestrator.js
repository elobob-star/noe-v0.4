"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Orchestrator = void 0;
const planner_1 = require("./planner");
const bus_1 = require("./bus");
const types_1 = require("./types");
const gpt_tokenizer_1 = require("gpt-tokenizer");
/**
 * Orchestrator class handles task delegation and swarm coordination.
 */
class Orchestrator {
    name;
    planner;
    bus;
    resultsMap = new Map();
    eventCallback;
    PIVOT_THRESHOLD = 5000;
    MAX_DEPTH = 3;
    /**
     * Initialize a new Orchestrator instance.
     * @param name - The name of the orchestrator.
     */
    constructor(name) {
        this.name = name;
        this.planner = new planner_1.GLM5Planner();
        this.bus = new bus_1.NatsBus();
    }
    setEventCallback(cb) {
        this.eventCallback = cb;
    }
    emit(type, data) {
        if (this.eventCallback) {
            this.eventCallback({ type, ...data });
        }
    }
    /**
     * Initialize dependencies (NATS bus)
     */
    async init() {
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
    async handleRequest(input) {
        // 1. Build the Task Graph
        const graph = await this.planner.buildTree(input);
        this.emit("GRAPH_CREATED", { graph });
        // 2. Execute the DAG
        const root = graph.nodes[graph.rootId];
        return await this.executeNode(root, graph);
    }
    async executeNode(node, graph) {
        if (node.depth > this.MAX_DEPTH) {
            this.emit("NODE_STATUS_UPDATE", { nodeId: node.id, status: "failed", message: "Max recursion depth exceeded" });
            return "Error: Max recursion depth exceeded";
        }
        if (node.id === graph.rootId) {
            // Parallel execution for root's children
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
        // Individual node execution
        if (this.shouldPivot(node.prompt)) {
            this.emit("NODE_STATUS_UPDATE", { nodeId: node.id, status: "pivoting", message: "Generating Pivot Summary" });
            const summary = await this.delegateTask(node.id, node.prompt, "summarizer");
            node.prompt = `Pivot Summary: ${summary}\\n\\nOriginal Goal: ${node.prompt}`;
        }
        node.status = "running";
        this.emit("NODE_STATUS_UPDATE", { nodeId: node.id, status: "running" });
        try {
            const result = await this.delegateTask(node.id, node.prompt, node.workerType);
            node.result = result;
            node.status = "completed";
            this.emit("NODE_STATUS_UPDATE", { nodeId: node.id, status: "completed", result });
            return result;
        }
        catch (error) {
            node.status = "failed";
            this.emit("NODE_STATUS_UPDATE", { nodeId: node.id, status: "failed" });
            return "Failed to process node";
        }
    }
    countTokens(text) {
        return (0, gpt_tokenizer_1.encode)(text).length;
    }
    shouldPivot(text) {
        return this.countTokens(text) > this.PIVOT_THRESHOLD;
    }
    /**
     * Delegate a task to the distributed swarm via NATS
     */
    async delegateTask(nodeId, prompt, workerType) {
        const taskId = Math.random().toString(36).substring(2, 15);
        const topic = workerType === "summarizer" ? "tasks.summarizer" : "tasks.chatjimmy";
        return new Promise((resolve, reject) => {
            const timeout = setTimeout(() => {
                this.resultsMap.delete(taskId);
                reject(new Error("Task timeout"));
            }, 30000);
            this.resultsMap.set(taskId, (data) => {
                clearTimeout(timeout);
                if (data.status === "completed") {
                    resolve(data.result);
                }
                else {
                    reject(new Error("Worker failed task"));
                }
            });
            this.bus.publishTask(topic, { taskId, prompt }).catch(reject);
        });
    }
}
exports.Orchestrator = Orchestrator;
//# sourceMappingURL=orchestrator.js.map