import { startTracing } from "./tracing";
startTracing();

import express, { Request, Response } from "express";
import cors from "cors";
import { createServer } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { Orchestrator } from "./orchestrator";

export const app = express();
app.use(cors());
export const httpServer = createServer(app);
export const wss = new WebSocketServer({ server: httpServer });

const orchestrator = new Orchestrator("Noetic Main");

// Broadcast helper
export const broadcast = (data: any) => {
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
};

// Initialize orchestrator (NATS connection)
orchestrator.init().then(() => {
  orchestrator.setEventCallback((event) => {
    broadcast(event);
  });
}).catch(err => {
  console.error("Failed to initialize orchestrator", err);
});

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
    console.error("Error handling request", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

wss.on("connection", (ws) => {
  console.log("UI Client connected via WebSocket");
  ws.send(JSON.stringify({ type: "CONNECTED", message: "Shadow State Bridge Active" }));
  
  ws.on("error", (error) => {
    console.error("WebSocket Error:", error);
  });
});

const PORT = process.env.PORT || 8080;
if (process.env.NODE_ENV !== "test") {
  httpServer.listen(PORT, () => {
    console.log(`Orchestrator listening on port ${PORT}`);
  });
}
