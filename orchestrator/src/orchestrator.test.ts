import { Orchestrator } from "./orchestrator";

// Mock the chat worker to avoid real network calls
jest.mock("./worker", () => {
  return {
    ChatJimmyWorker: jest.fn().mockImplementation(() => {
      return {
        chat: jest.fn().mockResolvedValue("Mocked Worker Result")
      };
    })
  };
});

describe("Orchestrator", () => {
  it("should initialize with a name", () => {
    const orchestrator = new Orchestrator("Noetic");
    expect(orchestrator.name).toBe("Noetic");
  });

  it("should handle a request by building and executing a DAG", async () => {
    const orchestrator = new Orchestrator("Noetic");
    const response = await orchestrator.handleRequest("Complex task");
    
    // We expect the result to be a synthesized answer of the leaf nodes
    expect(response).toContain("Mocked Worker Result");
  });
});
