"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NatsBus = void 0;
const nats_1 = require("nats");
class NatsBus {
    nc;
    sc = (0, nats_1.StringCodec)();
    /**
     * Initialize NATS connection
     */
    async init() {
        this.nc = await (0, nats_1.connect)({ servers: process.env.NATS_URL || "nats://localhost:4222" });
        console.log("Connected to NATS");
    }
    /**
     * Publish a task payload to a specific topic
     */
    async publishTask(topic, payload) {
        if (!this.nc)
            throw new Error("NATS not connected");
        this.nc.publish(topic, this.sc.encode(JSON.stringify(payload)));
    }
    /**
     * Subscribe to a topic to receive results
     */
    subscribeResults(topic, callback) {
        if (!this.nc)
            throw new Error("NATS not connected");
        const sub = this.nc.subscribe(topic);
        (async () => {
            for await (const m of sub) {
                try {
                    const data = JSON.parse(this.sc.decode(m.data));
                    callback(data);
                }
                catch (e) {
                    console.error("Failed to parse NATS message", e);
                }
            }
        })();
        return sub;
    }
    /**
     * Close NATS connection
     */
    async close() {
        if (this.nc) {
            await this.nc.close();
        }
    }
}
exports.NatsBus = NatsBus;
//# sourceMappingURL=bus.js.map