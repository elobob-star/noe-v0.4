import { Orchestrator } from "./orchestrator";

// Mock NatsBus to avoid real connections
jest.mock("./bus", () => {
  return {
    NatsBus: jest.fn().mockImplementation(() => {
      return {
        init: jest.fn().mockResolvedValue(undefined),
        subscribeResults: jest.fn(),
        publishTask: jest.fn().mockResolvedValue(undefined)
      };
    })
  };
});

describe("Orchestrator", () => {
  let orchestrator: Orchestrator;

  beforeEach(async () => {
    orchestrator = new Orchestrator("Noetic");
    await orchestrator.init();
  });

  it("should initialize with a name", () => {
    expect(orchestrator.name).toBe("Noetic");
  });

  it("should handle a request by delegating to NATS (mocked)", async () => {
    // Manually trigger the result callback to simulate a worker response
    const mockBus = (orchestrator as any).bus;
    const subscribeCallback = mockBus.subscribeResults.mock.calls[0][1];
    
    // We need to capture the taskId published to NATS
    const publishPromise = orchestrator.handleRequest("Complex task");
    
    // Small delay to allow publishTask to be called
    await new Promise(resolve => setTimeout(resolve, 10));
    
    const publishedPayload = mockBus.publishTask.mock.calls[0][1];
    const taskId = publishedPayload.taskId;

    // Simulate worker result
    subscribeCallback({ taskId, result: "Worker Result", status: "completed" });
    subscribeCallback({ taskId: mockBus.publishTask.mock.calls[1][1].taskId, result: "Worker Result", status: "completed" });

    const response = await publishPromise;
    expect(response).toContain("Worker Result");
  });
});
