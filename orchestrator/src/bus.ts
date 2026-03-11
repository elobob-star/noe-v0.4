import { connect, NatsConnection, StringCodec, Subscription, headers, MsgHdrs } from "nats";

export class NatsBus {
  private nc?: NatsConnection;
  private sc = StringCodec();

  /**
   * Initialize NATS connection
   */
  public async init() {
    this.nc = await connect({ servers: process.env.NATS_URL || "nats://localhost:4222" });
    console.log("Connected to NATS");
  }

  /**
   * Publish a task payload to a specific topic
   */
  public async publishTask(topic: string, payload: any, h?: MsgHdrs): Promise<void> {
    if (!this.nc) throw new Error("NATS not connected");
    this.nc.publish(topic, this.sc.encode(JSON.stringify(payload)), { headers: h });
  }

  /**
   * Subscribe to a topic to receive results
   */
  public subscribeResults(topic: string, callback: (result: any, h?: MsgHdrs) => void): Subscription {
    if (!this.nc) throw new Error("NATS not connected");
    
    const sub = this.nc.subscribe(topic);
    
    (async () => {
      for await (const m of sub) {
        try {
          const data = JSON.parse(this.sc.decode(m.data));
          callback(data, m.headers);
        } catch (e) {
          console.error("Failed to parse NATS message", e);
        }
      }
    })();

    return sub;
  }

  /**
   * Create NATS headers
   */
  public createHeaders(): MsgHdrs {
    return headers();
  }

  /**
   * Close NATS connection
   */
  public async close() {
    if (this.nc) {
      await this.nc.close();
    }
  }
}
