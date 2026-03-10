import nock from "nock";
import { ChatJimmyWorker } from "./worker";

describe("ChatJimmyWorker", () => {
  const worker = new ChatJimmyWorker();

  it("should call chatjimmy API and return text", async () => {
    nock("https://chatjimmy.ai")
      .post("/api/chat")
      .reply(200, "Hello from AI<|stats|>{\"total_tokens\": 10}");

    const result = await worker.chat("Say hello");
    expect(result).toBe("Hello from AI");
  });

  it("should throw error if prompt exceeds 6k tokens (estimated)", async () => {
    const longPrompt = "a".repeat(25000); // roughly 6k+ tokens
    await expect(worker.chat(longPrompt)).rejects.toThrow("Prompt exceeds 6k token limit");
  });
});
