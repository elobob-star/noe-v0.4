import { startTracing } from "./tracing";
startTracing();

import { connect, StringCodec } from "nats";
import { DistributedWorker, TaskPayload } from "./worker";

async function run() {
  const natsUrl = process.env.NATS_URL || "nats://localhost:4222";
  const nc = await connect({ servers: natsUrl });
  const sc = StringCodec();
  const worker = new DistributedWorker();

  console.log(`Worker connected to NATS at ${natsUrl}`);

import { propagation, context } from "@opentelemetry/api";

  const sub = nc.subscribe("tasks.chatjimmy");
  (async () => {
    for await (const m of sub) {
      try {
        const payload: TaskPayload = JSON.parse(sc.decode(m.data));
        console.log(`Processing task: ${payload.taskId}`);
        
        // Extract trace context from NATS headers
        const extractedContext = propagation.extract(context.active(), m.headers, {
          get: (carrier, key) => (carrier as any).get(key)
        });

        // Execute concurrently within the extracted context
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
