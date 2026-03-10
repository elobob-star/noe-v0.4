import { createClient, RedisClientType } from "redis";

/**
 * CacheLayer handles fast short-term state using Redis.
 * Used for delta-caching of node context to stay under the 6k window.
 */
export class CacheLayer {
  private client: RedisClientType;

  constructor() {
    this.client = createClient({ url: process.env.REDIS_URL || "redis://localhost:6379" }) as any;
    
    this.client.on("error", (err) => {
      console.error("Redis Client Error", err);
    });
  }

  /**
   * Initialize the redis connection
   */
  public async init() {
    await this.client.connect();
  }

  /**
   * Close the redis connection
   */
  public async close() {
    await this.client.quit();
  }

  /**
   * Store the full context of a node with a 5-minute TTL
   * @param nodeId The unique ID of the node
   * @param context The text or JSON string to store
   */
  public async storeContext(nodeId: string, context: string): Promise<void> {
    await this.client.set(`ctx:${nodeId}`, context, { EX: 300 }); // 5 min TTL
  }

  /**
   * Retrieve the cached context for a node
   * @param nodeId The unique ID of the node
   * @returns The cached context string, or null if missing
   */
  public async fetchDelta(nodeId: string): Promise<string | null> {
    return await this.client.get(`ctx:${nodeId}`);
  }
}
