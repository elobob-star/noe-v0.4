import express, { Request, Response } from "express";
import { Orchestrator } from "./orchestrator";

export const app = express();
const orchestrator = new Orchestrator("Noetic Main");

app.use(express.json());

app.post("/api/chat", async (req: Request, res: Response) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    const result = await orchestrator.handleRequest(message);
    res.json({ result });
  } catch (error) {
    res.status(500).json({ error: "Internal Server Error" });
  }
});

const PORT = process.env.PORT || 8080;
if (process.env.NODE_ENV !== "test") {
  app.listen(PORT, () => {
    console.log(`Orchestrator listening on port ${PORT}`);
  });
}
