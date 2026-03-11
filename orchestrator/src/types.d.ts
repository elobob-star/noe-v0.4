export interface TaskNode {
    id: string;
    name: string;
    prompt: string;
    workerType: "chatjimmy" | "glm5" | "custom" | "summarizer";
    customScript?: string;
    parallel: boolean;
    children: string[];
    status?: "pending" | "running" | "completed" | "failed" | "pivoting";
    result?: string;
    summary?: string;
    depth: number;
}
export interface TaskGraph {
    nodes: Record<string, TaskNode>;
    rootId: string;
}
//# sourceMappingURL=types.d.ts.map