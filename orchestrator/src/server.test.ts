jest.mock("./tracing", () => ({ startTracing: jest.fn() }));
import request from "supertest";
import { app } from "./server";
import { Orchestrator } from "./orchestrator";

// Mock the whole Orchestrator class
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

describe("HTTP Server", () => {
  it("should respond to /api/chat POST request", async () => {
    const response = await request(app)
      .post("/api/chat")
      .send({ message: "Hello Test" });
    
    expect(response.status).toBe(200);
    expect(response.body.result).toBe("Mocked Swarm Response");
  });
});
