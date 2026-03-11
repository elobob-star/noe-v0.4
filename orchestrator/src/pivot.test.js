"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const orchestrator_1 = require("./orchestrator");
// Mock NatsBus and Planner
jest.mock("./bus");
jest.mock("./planner");
describe("Pivot Trigger", () => {
    it("should flag a node for summarization if token count exceeds threshold", async () => {
        const orchestrator = new orchestrator_1.Orchestrator("PivotTester");
        const longPrompt = "word ".repeat(6000); // Definitely over 5k tokens
        const count = orchestrator.countTokens(longPrompt);
        expect(count).toBeGreaterThan(5000);
        const needsPivot = orchestrator.shouldPivot(longPrompt);
        expect(needsPivot).toBe(true);
    });
});
//# sourceMappingURL=pivot.test.js.map