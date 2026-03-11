/**
 * CacheLayer handles fast short-term state using Redis.
 * Used for delta-caching of node context to stay under the 6k window.
 */
export declare class CacheLayer {
    private client;
    constructor();
    /**
     * Initialize the redis connection
     */
    init(): Promise<void>;
    /**
     * Close the redis connection
     */
    close(): Promise<void>;
    /**
     * Store the full context of a node with a 5-minute TTL
     * @param nodeId The unique ID of the node
     * @param context The text or JSON string to store
     */
    storeContext(nodeId: string, context: string): Promise<void>;
    /**
     * Retrieve the cached context for a node
     * @param nodeId The unique ID of the node
     * @returns The cached context string, or null if missing
     */
    fetchDelta(nodeId: string): Promise<string | null>;
}
//# sourceMappingURL=cache.d.ts.map