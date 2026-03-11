"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatJimmyWorker = void 0;
const axios_1 = __importDefault(require("axios"));
/**
 * ChatJimmyWorker handles communication with the chatjimmy API.
 */
class ChatJimmyWorker {
    baseUrl = "https://chatjimmy.ai/api/chat";
    maxChars = 24000; // Rough heuristic for ~6k tokens (4 chars/token)
    /**
     * Send a prompt to the worker and return the parsed response.
     * @param prompt - The user's input.
     * @returns The raw text response before the stats block.
     */
    async chat(prompt) {
        if (prompt.length > this.maxChars) {
            throw new Error("Prompt exceeds 6k token limit");
        }
        const payload = {
            messages: [{ role: "user", content: prompt }],
            chatOptions: {
                selectedModel: "llama3.1-8B",
                topK: 8
            },
            attachment: null
        };
        const response = await axios_1.default.post(this.baseUrl, payload, {
            headers: { "Content-Type": "application/json" }
        });
        // The chatjimmy API returns raw text with a <|stats|> suffix.
        const rawText = response.data;
        const statsIndex = rawText.indexOf("<|stats|>");
        if (statsIndex !== -1) {
            return rawText.substring(0, statsIndex).trim();
        }
        return rawText.trim();
    }
}
exports.ChatJimmyWorker = ChatJimmyWorker;
//# sourceMappingURL=worker.js.map