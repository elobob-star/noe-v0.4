jest.mock("./tracing", () => ({ startTracing: jest.fn() }));
import WebSocket from "ws";
import { httpServer, wss } from "./server";

// Mock the whole Orchestrator class to avoid NATS issues
jest.mock("./orchestrator", () => {
  return {
    Orchestrator: jest.fn().mockImplementation(() => {
      return {
        init: jest.fn().mockResolvedValue(undefined),
        handleRequest: jest.fn().mockResolvedValue("Mocked Swarm Response")
      };
    })
  };
});

describe("WebSocket Bridge", () => {
  beforeAll((done) => {
    httpServer.listen(0, done);
  });

  afterAll((done) => {
    wss.close();
    httpServer.close(done);
  });

  it("should receive a connection message", (done) => {
    const port = (httpServer.address() as any).port;
    const ws = new WebSocket(`ws://localhost:${port}`);

    ws.on("message", (data) => {
      const msg = JSON.parse(data.toString());
      if (msg.type === "CONNECTED") {
        expect(msg.message).toBe("Shadow State Bridge Active");
        ws.close();
        done();
      }
    });
  });
});
