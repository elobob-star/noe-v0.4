"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.broadcast = exports.wss = exports.httpServer = exports.app = void 0;
const express_1 = __importStar(require("express"));
const http_1 = require("http");
const ws_1 = require("ws");
const orchestrator_1 = require("./orchestrator");
exports.app = (0, express_1.default)();
exports.httpServer = (0, http_1.createServer)(exports.app);
exports.wss = new ws_1.WebSocketServer({ server: exports.httpServer });
const orchestrator = new orchestrator_1.Orchestrator("Noetic Main");
// Broadcast helper
const broadcast = (data) => {
    exports.wss.clients.forEach(client => {
        if (client.readyState === ws_1.WebSocket.OPEN) {
            client.send(JSON.stringify(data));
        }
    });
};
exports.broadcast = broadcast;
// Initialize orchestrator (NATS connection)
orchestrator.init().then(() => {
    orchestrator.setEventCallback((event) => {
        (0, exports.broadcast)(event);
    });
}).catch(err => {
    console.error("Failed to initialize orchestrator", err);
});
exports.app.use(express_1.default.json());
exports.app.post("/api/chat", async (req, res) => {
    const { message } = req.body;
    if (!message) {
        return res.status(400).json({ error: "Message is required" });
    }
    try {
        const result = await orchestrator.handleRequest(message);
        res.json({ result });
    }
    catch (error) {
        console.error("Error handling request", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
});
exports.wss.on("connection", (ws) => {
    console.log("UI Client connected via WebSocket");
    ws.send(JSON.stringify({ type: "CONNECTED", message: "Shadow State Bridge Active" }));
});
const PORT = process.env.PORT || 8080;
if (process.env.NODE_ENV !== "test") {
    exports.httpServer.listen(PORT, () => {
        console.log(`Orchestrator listening on port ${PORT}`);
    });
}
//# sourceMappingURL=server.js.map