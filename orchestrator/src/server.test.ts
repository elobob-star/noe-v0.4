import request from "supertest";
import { app } from "./server";

// Mock the worker to avoid real network calls during integration testing
jest.mock("./worker", () => {
  return {
    ChatJimmyWorker: jest.fn().mockImplementation(() => {
      return {
        chat: jest.fn().mockResolvedValue("Mocked Worker Result")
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
    expect(response.body.result).toContain("Processed: Hello Test");
    expect(response.body.result).toContain("Mocked Worker Result");
  });
});
