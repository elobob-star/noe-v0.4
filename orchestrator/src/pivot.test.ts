import { Orchestrator } from "./orchestrator";

// Mock NatsBus and Planner
jest.mock("./bus");
jest.mock("./planner");

describe("Pivot Trigger", () => {
  it("should flag a node for summarization if token count exceeds threshold", async () => {
    const orchestrator = new Orchestrator("PivotTester");
    const longPrompt = "word ".repeat(6000); // Definitely over 5k tokens
    
    const count = (orchestrator as any).countTokens(longPrompt);
    expect(count).toBeGreaterThan(5000);
    
    const needsPivot = (orchestrator as any).shouldPivot(longPrompt);
    expect(needsPivot).toBe(true);
  });
});
