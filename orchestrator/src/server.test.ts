import request from "supertest";
import { app } from "./server";

describe("HTTP Server", () => {
  it("should respond to /api/chat POST request", async () => {
    const response = await request(app)
      .post("/api/chat")
      .send({ message: "Hello Test" });
    
    expect(response.status).toBe(200);
    expect(response.body.result).toBe("Processed: Hello Test");
  });
});
