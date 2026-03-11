"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const planner_1 = require("./planner");
describe("GLM5Planner", () => {
    it("should generate a TaskGraph from a given prompt", async () => {
        const planner = new planner_1.GLM5Planner();
        const graph = await planner.buildTree("Summarize this document");
        expect(graph.rootId).toBe("root");
        expect(graph.nodes["root"]).toBeDefined();
        expect(graph.nodes["root"].children.length).toBeGreaterThan(0);
        expect(graph.nodes["root"].prompt).toContain("Summarize this document");
    });
});
//# sourceMappingURL=planner.test.js.map