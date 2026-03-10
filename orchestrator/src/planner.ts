import { TaskGraph, TaskNode } from "./types";

export class GLM5Planner {
  /**
   * Mock implementation of a GLM-5 API call that builds a task tree.
   * In a real implementation, this would hit the GLM-5 endpoint,
   * pass a system prompt enforcing a JSON DAG schema, and parse the response.
   */
  public async buildTree(userPrompt: string): Promise<TaskGraph> {
    // Return a static/mocked DAG for testing the RLM structure
    const rootNode: TaskNode = {
      id: "root",
      name: "Root Goal",
      prompt: userPrompt,
      workerType: "glm5",
      parallel: false,
      children: ["leaf_1", "leaf_2"]
    };

    const leaf1: TaskNode = {
      id: "leaf_1",
      name: "Subtask 1",
      prompt: "Process first half of " + userPrompt,
      workerType: "chatjimmy",
      parallel: true,
      children: []
    };

    const leaf2: TaskNode = {
      id: "leaf_2",
      name: "Subtask 2",
      prompt: "Process second half of " + userPrompt,
      workerType: "chatjimmy",
      parallel: true,
      children: []
    };

    return {
      rootId: "root",
      nodes: {
        "root": rootNode,
        "leaf_1": leaf1,
        "leaf_2": leaf2
      }
    };
  }
}
