import { startTracing } from "./tracing";
startTracing();

import { connect, StringCodec } from "nats";
import { DistributedWorker, TaskPayload } from "./worker";
import { propagation, context } from "@opentelemetry/api";

async function run() {
  const natsUrl = process.env.NATS_URL || "nats://localhost:4222";
  const nc = await connect({ servers: natsUrl });
  const sc = StringCodec();
  const worker = new DistributedWorker();
  const CHAOS_MODE = process.env.CHAOS_MODE === "true";

  console.log(`Worker connected to NATS at ${natsUrl} (Chaos Mode: ${CHAOS_MODE})`);

  const sub = nc.subscribe("tasks.chatjimmy");
  (async () => {
    for await (const m of sub) {
      try {
        const payload: TaskPayload = JSON.parse(sc.decode(m.data));
        console.log(`Processing task: ${payload.taskId}`);
        
        // --- Chaos Logic ---
        if (CHAOS_MODE) {
          const rand = Math.random();
          if (rand < 0.1) {
            console.log(`[CHAOS] Simulating 29s delay for task ${payload.taskId}`);
            await new Promise(resolve => setTimeout(resolve, 29000));
          } else if (rand < 0.15) {
            console.log(`[CHAOS] Simulating worker crash for task ${payload.taskId}`);
            process.exit(1);
          }
        }
        // -------------------

        const extractedContext = propagation.extract(context.active(), m.headers, {
          get: (carrier, key) => (carrier as any)?.get(key),
          keys: (carrier) => (carrier as any)?.keys() || []
        });

        context.with(extractedContext, () => {
          worker.processTask(payload).then((result) => {
            nc.publish("results", sc.encode(JSON.stringify(result)));
          }).catch((err) => {
            console.error(`Error processing task ${payload.taskId}:`, err);
          });
        });
      } catch (err) {
        console.error("Error decoding NATS message", err);
      }
    }
  })();
}

run().catch(console.error);
