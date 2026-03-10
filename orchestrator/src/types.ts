export interface TaskNode {
  id: string;
  name: string;
  prompt: string;
  workerType: "chatjimmy" | "glm5" | "custom";
  customScript?: string;
  parallel: boolean;
  children: string[]; // IDs of child nodes
  status?: "pending" | "running" | "completed" | "failed";
  result?: string;
  summary?: string;
}

export interface TaskGraph {
  nodes: Record<string, TaskNode>;
  rootId: string;
}
