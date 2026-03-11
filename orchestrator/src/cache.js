"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CacheLayer = void 0;
const redis_1 = require("redis");
/**
 * CacheLayer handles fast short-term state using Redis.
 * Used for delta-caching of node context to stay under the 6k window.
 */
class CacheLayer {
    client;
    constructor() {
        this.client = (0, redis_1.createClient)({ url: process.env.REDIS_URL || "redis://localhost:6379" });
        this.client.on("error", (err) => {
            console.error("Redis Client Error", err);
        });
    }
    /**
     * Initialize the redis connection
     */
    async init() {
        await this.client.connect();
    }
    /**
     * Close the redis connection
     */
    async close() {
        await this.client.quit();
    }
    /**
     * Store the full context of a node with a 5-minute TTL
     * @param nodeId The unique ID of the node
     * @param context The text or JSON string to store
     */
    async storeContext(nodeId, context) {
        await this.client.set(`ctx:${nodeId}`, context, { EX: 300 }); // 5 min TTL
    }
    /**
     * Retrieve the cached context for a node
     * @param nodeId The unique ID of the node
     * @returns The cached context string, or null if missing
     */
    async fetchDelta(nodeId) {
        return await this.client.get(`ctx:${nodeId}`);
    }
}
exports.CacheLayer = CacheLayer;
//# sourceMappingURL=cache.js.map