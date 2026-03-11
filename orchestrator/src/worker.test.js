"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const nock_1 = __importDefault(require("nock"));
const worker_1 = require("./worker");
describe("ChatJimmyWorker", () => {
    const worker = new worker_1.ChatJimmyWorker();
    it("should call chatjimmy API and return text", async () => {
        (0, nock_1.default)("https://chatjimmy.ai")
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
//# sourceMappingURL=worker.test.js.map