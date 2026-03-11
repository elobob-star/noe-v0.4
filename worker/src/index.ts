import { connect, StringCodec } from "nats";
import { DistributedWorker, TaskPayload } from "./worker";

async function run() {
  const natsUrl = process.env.NATS_URL || "nats://localhost:4222";
  const nc = await connect({ servers: natsUrl });
  const sc = StringCodec();
  const worker = new DistributedWorker();

  console.log(`Worker connected to NATS at ${natsUrl}`);

  const sub = nc.subscribe("tasks.chatjimmy");
  (async () => {
    for await (const m of sub) {
      const payload: TaskPayload = JSON.parse(sc.decode(m.data));
      console.log(`Processing task: ${payload.taskId}`);
      
      const result = await worker.processTask(payload);
      
      nc.publish("results", sc.encode(JSON.stringify(result)));
    }
  })();
}

run().catch(console.error);
