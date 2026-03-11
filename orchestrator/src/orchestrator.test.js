"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const orchestrator_1 = require("./orchestrator");
// Mock NatsBus to avoid real connections
jest.mock("./bus", () => {
    return {
        NatsBus: jest.fn().mockImplementation(() => {
            return {
                init: jest.fn().mockResolvedValue(undefined),
                subscribeResults: jest.fn(),
                publishTask: jest.fn().mockResolvedValue(undefined)
            };
        })
    };
});
describe("Orchestrator", () => {
    let orchestrator;
    beforeEach(async () => {
        orchestrator = new orchestrator_1.Orchestrator("Noetic");
        await orchestrator.init();
    });
    it("should initialize with a name", () => {
        expect(orchestrator.name).toBe("Noetic");
    });
    it("should handle a request by delegating to NATS (mocked)", async () => {
        const mockBus = orchestrator.bus;
        const subscribeCallback = mockBus.subscribeResults.mock.calls[0][1];
        const publishPromise = orchestrator.handleRequest("Complex task");
        await new Promise(resolve => setTimeout(resolve, 50));
        // root -> leaf_1, leaf_2
        mockBus.publishTask.mock.calls.forEach((call) => {
            const payload = call[1];
            subscribeCallback({ taskId: payload.taskId, result: "Worker Result", status: "completed" });
        });
        const response = await publishPromise;
        expect(response).toContain("Worker Result");
    });
    it("should enforce max recursion depth", async () => {
        const longGraph = {
            rootId: "node_0",
            nodes: {
                "node_0": { id: "node_0", prompt: "p", children: ["node_1"], depth: 0, workerType: "chatjimmy" },
                "node_1": { id: "node_1", prompt: "p", children: ["node_2"], depth: 1, workerType: "chatjimmy" },
                "node_2": { id: "node_2", prompt: "p", children: ["node_3"], depth: 2, workerType: "chatjimmy" },
                "node_3": { id: "node_3", prompt: "p", children: ["node_4"], depth: 3, workerType: "chatjimmy" },
                "node_4": { id: "node_4", prompt: "p", children: [], depth: 4, workerType: "chatjimmy" },
            }
        };
        orchestrator.planner.buildTree = jest.fn().mockResolvedValue(longGraph);
        // We need to bypass the root-specific logic in handleRequest or just test executeNode
        const result = await orchestrator.executeNode(longGraph.nodes["node_4"], longGraph);
        expect(result).toBe("Error: Max recursion depth exceeded");
    });
});
//# sourceMappingURL=orchestrator.test.js.map