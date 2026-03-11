import express, { Request, Response } from "express";
import { createServer } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { Orchestrator } from "./orchestrator";

export const app = express();
export const httpServer = createServer(app);
export const wss = new WebSocketServer({ server: httpServer });

const orchestrator = new Orchestrator("Noetic Main");

// Initialize orchestrator (NATS connection)
orchestrator.init().then(() => {
  // Listen for internal swarm events if we had an event emitter, 
  // for now we'll just log and assume future integration.
}).catch(err => {
  console.error("Failed to initialize orchestrator", err);
});

// Broadcast helper
export const broadcast = (data: any) => {
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(data));
    }
  });
};

app.use(express.json());

app.post("/api/chat", async (req: Request, res: Response) => {
  const { message } = req.body;
  if (!message) {
    return res.status(400).json({ error: "Message is required" });
  }

  try {
    // Notify UI that a request has started
    broadcast({ type: "SWARM_START", message });
    
    const result = await orchestrator.handleRequest(message);
    
    // Notify UI that a request has finished
    broadcast({ type: "SWARM_COMPLETE", result });
    
    res.json({ result });
  } catch (error) {
    console.error("Error handling request", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

wss.on("connection", (ws) => {
  console.log("UI Client connected via WebSocket");
  ws.send(JSON.stringify({ type: "CONNECTED", message: "Shadow State Bridge Active" }));
});

const PORT = process.env.PORT || 8080;
if (process.env.NODE_ENV !== "test") {
  httpServer.listen(PORT, () => {
    console.log(`Orchestrator listening on port ${PORT}`);
  });
}
