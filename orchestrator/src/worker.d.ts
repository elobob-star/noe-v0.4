/**
 * ChatJimmyWorker handles communication with the chatjimmy API.
 */
export declare class ChatJimmyWorker {
    private readonly baseUrl;
    private readonly maxChars;
    /**
     * Send a prompt to the worker and return the parsed response.
     * @param prompt - The user's input.
     * @returns The raw text response before the stats block.
     */
    chat(prompt: string): Promise<string>;
}
//# sourceMappingURL=worker.d.ts.map