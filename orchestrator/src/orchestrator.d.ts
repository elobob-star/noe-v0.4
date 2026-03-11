/**
 * Orchestrator class handles task delegation and swarm coordination.
 */
export declare class Orchestrator {
    name: string;
    private planner;
    private bus;
    private resultsMap;
    private eventCallback?;
    private readonly PIVOT_THRESHOLD;
    private readonly MAX_DEPTH;
    /**
     * Initialize a new Orchestrator instance.
     * @param name - The name of the orchestrator.
     */
    constructor(name: string);
    setEventCallback(cb: (event: any) => void): void;
    private emit;
    /**
     * Initialize dependencies (NATS bus)
     */
    init(): Promise<void>;
    /**
     * Handle a user request and return a processed response.
     * @param input - The raw user prompt.
     * @returns A string response from the swarm.
     */
    handleRequest(input: string): Promise<string>;
    private executeNode;
    private countTokens;
    private shouldPivot;
    /**
     * Delegate a task to the distributed swarm via NATS
     */
    private delegateTask;
}
//# sourceMappingURL=orchestrator.d.ts.map