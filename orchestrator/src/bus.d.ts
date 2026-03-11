import { Subscription } from "nats";
export declare class NatsBus {
    private nc?;
    private sc;
    /**
     * Initialize NATS connection
     */
    init(): Promise<void>;
    /**
     * Publish a task payload to a specific topic
     */
    publishTask(topic: string, payload: any): Promise<void>;
    /**
     * Subscribe to a topic to receive results
     */
    subscribeResults(topic: string, callback: (result: any) => void): Subscription;
    /**
     * Close NATS connection
     */
    close(): Promise<void>;
}
//# sourceMappingURL=bus.d.ts.map