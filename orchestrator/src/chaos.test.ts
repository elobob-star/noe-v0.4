import { Orchestrator } from "./orchestrator";

// Mock NatsBus to simulate chaos
jest.mock("./bus", () => {
  return {
    NatsBus: jest.fn().mockImplementation(() => {
      return {
        init: jest.fn().mockResolvedValue(undefined),
        subscribeResults: jest.fn(),
        publishTask: jest.fn().mockResolvedValue(undefined),
        createHeaders: jest.fn().mockReturnValue({})
      };
    })
  };
});

// Mock tracing
jest.mock("./tracing", () => ({ startTracing: jest.fn() }));

describe("Chaos Scenarios", () => {
  let orchestrator: Orchestrator;

  beforeEach(async () => {
    orchestrator = new Orchestrator("ChaosTester");
    await orchestrator.init();
  });

  it("should retry if a task fails", async () => {
    const mockBus = (orchestrator as any).bus;
    const publishTaskSpy = jest.spyOn(mockBus, "publishTask");
    const subscribeCallback = mockBus.subscribeResults.mock.calls[0][1];

    const requestPromise = orchestrator.handleRequest("Fail once then succeed");

    await new Promise(resolve => setTimeout(resolve, 50));
    const firstCallTaskId = (publishTaskSpy.mock.calls[0][1] as any).taskId;
    
    // Simulate failure for the first task
    subscribeCallback({ taskId: firstCallTaskId, result: "Internal error", status: "failed" });

    // Wait for the retry to happen
    await new Promise(resolve => setTimeout(resolve, 100));
    
    // Expect more than 2 calls (root + 2 leaves) because of retry
    expect(publishTaskSpy.mock.calls.length).toBeGreaterThan(2);
  });
});
