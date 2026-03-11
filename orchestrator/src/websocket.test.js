"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const ws_1 = __importDefault(require("ws"));
const server_1 = require("./server");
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
        server_1.httpServer.listen(0, done);
    });
    afterAll((done) => {
        server_1.wss.close();
        server_1.httpServer.close(done);
    });
    it("should receive a connection message", (done) => {
        const port = server_1.httpServer.address().port;
        const ws = new ws_1.default(`ws://localhost:${port}`);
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
//# sourceMappingURL=websocket.test.js.map