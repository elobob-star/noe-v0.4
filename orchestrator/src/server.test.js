"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const server_1 = require("./server");
const orchestrator_1 = require("./orchestrator");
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
        const response = await (0, supertest_1.default)(server_1.app)
            .post("/api/chat")
            .send({ message: "Hello Test" });
        expect(response.status).toBe(200);
        expect(response.body.result).toBe("Mocked Swarm Response");
    });
});
//# sourceMappingURL=server.test.js.map