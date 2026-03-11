import { Orchestrator } from "./orchestrator";

// Mock NatsBus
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

describe("Distributed Load Test", () => {
  it("should handle multiple concurrent task delegations", async () => {
    const orchestrator = new Orchestrator("LoadTester");
    await orchestrator.init();
    const mockBus = (orchestrator as any).bus;
    const subscribeCallback = mockBus.subscribeResults.mock.calls[0][1];

    // Trigger multiple handleRequest calls in parallel
    const requests = [
      orchestrator.handleRequest("Task 1"),
      orchestrator.handleRequest("Task 2"),
      orchestrator.handleRequest("Task 3")
    ];

    // Wait for tasks to be published
    await new Promise(resolve => setTimeout(resolve, 50));

    // Simulate worker results arriving at different times
    mockBus.publishTask.mock.calls.forEach((call: any) => {
      const payload = call[1];
      setTimeout(() => {
        subscribeCallback({ taskId: payload.taskId, result: `Result for ${payload.prompt}`, status: "completed" });
      }, Math.random() * 100);
    });

    const responses = await Promise.all(requests);
    expect(responses.length).toBe(3);
    responses.forEach(res => {
      expect(res).toContain("Result for");
    });
  });
});
