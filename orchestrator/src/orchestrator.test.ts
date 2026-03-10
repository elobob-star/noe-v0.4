import { Orchestrator } from "./orchestrator";

describe("Orchestrator", () => {
  it("should initialize with a name", () => {
    const orchestrator = new Orchestrator("Noetic");
    expect(orchestrator.name).toBe("Noetic");
  });

  it("should handle a request and return a response", async () => {
    const orchestrator = new Orchestrator("Noetic");
    const response = await orchestrator.handleRequest("Hello Swarm");
    expect(response).toContain("Processed: Hello Swarm");
  });
});
