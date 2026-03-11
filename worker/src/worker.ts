import axios from "axios";

export interface TaskPayload {
  taskId: string;
  prompt: string;
}

export interface TaskResult {
  taskId: string;
  result: string;
  status: "completed" | "failed";
}

export class DistributedWorker {
  private readonly baseUrl = "https://chatjimmy.ai/api/chat";

  public async processTask(payload: TaskPayload): Promise<TaskResult> {
    try {
      const result = await this.chat(payload.prompt);
      return {
        taskId: payload.taskId,
        result,
        status: "completed"
      };
    } catch (error: any) {
      console.error(`Worker error for task ${payload.taskId}:`, error.message);
      return {
        taskId: payload.taskId,
        result: "Error processing task: " + error.message,
        status: "failed"
      };
    }
  }

  private async chat(prompt: string): Promise<string> {
    const payload = {
      messages: [{ role: "user", content: prompt }],
      chatOptions: {
        selectedModel: "llama3.1-8B",
        systemPrompt: "You are an expert sub-agent. Fulfill the user's request accurately and concisely.",
        topK: 8
      },
      attachment: null
    };

    const response = await axios.post(this.baseUrl, payload, {
      headers: { "Content-Type": "application/json" },
      timeout: 25000 // 25 seconds timeout to fail fast before orchestrator gives up
    });

    const rawText = response.data;
    const statsIndex = rawText.indexOf("<|stats|>");
    if (statsIndex !== -1) {
      return rawText.substring(0, statsIndex).trim();
    }
    return rawText.trim();
  }
}
