import { GLM5Planner } from "./planner";
import { ChatJimmyWorker } from "./worker";
import { TaskGraph, TaskNode } from "./types";

/**
 * Orchestrator class handles task delegation and swarm coordination.
 */
export class Orchestrator {
  public name: string;
  private planner: GLM5Planner;
  private worker: ChatJimmyWorker;

  /**
   * Initialize a new Orchestrator instance.
   * @param name - The name of the orchestrator.
   */
  constructor(name: string) {
    this.name = name;
    this.planner = new GLM5Planner();
    this.worker = new ChatJimmyWorker();
  }

  /**
   * Handle a user request and return a processed response.
   * @param input - The raw user prompt.
   * @returns A string response from the swarm.
   */
  public async handleRequest(input: string): Promise<string> {
    // 1. Build the Task Graph
    const graph = await this.planner.buildTree(input);

    // 2. Execute the DAG (simplified for two levels: root -> leaves)
    const root = graph.nodes[graph.rootId];
    
    // Execute all leaves in parallel
    const leafPromises = root.children.map(async (childId) => {
      const node = graph.nodes[childId];
      if (node.workerType === "chatjimmy") {
        node.status = "running";
        try {
          const result = await this.worker.chat(node.prompt);
          node.result = result;
          node.status = "completed";
          return result;
        } catch (error) {
          node.status = "failed";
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

    return `Processed: ${root.prompt}\\n\\nResults:\\n${aggregated}`;
  }
}
