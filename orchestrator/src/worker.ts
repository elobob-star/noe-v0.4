import axios from "axios";

/**
 * ChatJimmyWorker handles communication with the chatjimmy API.
 */
export class ChatJimmyWorker {
  private readonly baseUrl = "https://chatjimmy.ai/api/chat";
  private readonly maxChars = 24000; // Rough heuristic for ~6k tokens (4 chars/token)

  /**
   * Send a prompt to the worker and return the parsed response.
   * @param prompt - The user's input.
   * @returns The raw text response before the stats block.
   */
  public async chat(prompt: string): Promise<string> {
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

    const response = await axios.post(this.baseUrl, payload, {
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
