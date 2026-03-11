import { TaskGraph } from "./types";
import axios from "axios";

export class GLM5Planner {
  public async buildTree(userPrompt: string): Promise<TaskGraph> {
    const systemPrompt = `You are the Noetic Swarm Planner. 
Decompose the user's complex task into a Directed Acyclic Graph (DAG) of subtasks.
Output ONLY valid JSON matching this schema:
{
  "rootId": "string",
  "nodes": {
    "node_id": {
      "id": "node_id",
      "name": "Task Name",
      "prompt": "Detailed instruction for the worker",
      "workerType": "chatjimmy" | "summarizer",
      "parallel": true,
      "children": ["child_node_id"],
      "depth": number
    }
  }
}
Keep depth to a minimum (0 or 1). Create 2-3 leaf nodes to process the task in parallel.
Ensure the root node (depth 0) aggregates the results of its children.`;

    console.log("Requesting DAG from GLM-5...");

    try {
      const response = await axios.post(
        "https://api.z.ai/api/coding/paas/v4/chat/completions",
        {
          model: "glm-5",
          messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: userPrompt }
          ],
          temperature: 0.2
        },
        {
          headers: {
            "Authorization": "Bearer f8efa0ca79bd4e3e9e8d28f097600107.1DWeoNdsTOdfoGaG",
            "Content-Type": "application/json"
          },
          timeout: 30000
        }
      );

      const content = response.data.choices[0].message.content;
      
      // Extract JSON block if surrounded by markdown backticks
      let jsonStr = content;
      const match = content.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/);
      if (match) {
        jsonStr = match[1];
      }
      
      return JSON.parse(jsonStr) as TaskGraph;
    } catch (error: any) {
      console.error("GLM-5 Planner Error:", error?.response?.data || error.message);
      throw new Error("Failed to generate DAG from GLM-5");
    }
  }
}
