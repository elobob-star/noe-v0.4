import { GLM5Planner } from "./planner";

describe("GLM5Planner", () => {
  it("should generate a TaskGraph from a given prompt", async () => {
    const planner = new GLM5Planner();
    const graph = await planner.buildTree("Summarize this document");
    
    expect(graph.rootId).toBe("root");
    expect(graph.nodes["root"]).toBeDefined();
    expect(graph.nodes["root"].children.length).toBeGreaterThan(0);
    expect(graph.nodes["root"].prompt).toContain("Summarize this document");
  });
});
