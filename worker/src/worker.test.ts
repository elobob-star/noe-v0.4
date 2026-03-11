import { DistributedWorker } from "./worker";

describe("DistributedWorker", () => {
  it("should process a task and return a result", async () => {
    const worker = new DistributedWorker();
    // Mock the chat logic to avoid external API calls
    (worker as any).chat = jest.fn().mockResolvedValue("Mocked response");
    
    const result = await worker.processTask({ taskId: "1", prompt: "Hello" });
    expect(result.taskId).toBe("1");
    expect(result.result).toBe("Mocked response");
  });
});
