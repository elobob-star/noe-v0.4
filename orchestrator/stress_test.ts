import axios from "axios";

const CONCURRENCY = 50;
const URL = "http://localhost:8080/api/chat";

async function runStressTest() {
  console.log(`Starting stress test with ${CONCURRENCY} concurrent requests...`);
  
  const startTime = Date.now();
  let successes = 0;
  let failures = 0;

  const promises = Array.from({ length: CONCURRENCY }).map(async (_, i) => {
    try {
      const res = await axios.post(URL, {
        message: `Stress test prompt ${i}`
      });
      if (res.status === 200) {
        successes++;
      } else {
        failures++;
      }
    } catch (err: any) {
      console.error(`Request ${i} failed:`, err.message);
      failures++;
    }
  });

  await Promise.all(promises);

  const endTime = Date.now();
  const duration = (endTime - startTime) / 1000;
  const throughput = CONCURRENCY / duration;

  console.log(`\\n--- Stress Test Results ---`);
  console.log(`Total Requests: ${CONCURRENCY}`);
  console.log(`Successes: ${successes}`);
  console.log(`Failures: ${failures}`);
  console.log(`Duration: ${duration.toFixed(2)} seconds`);
  console.log(`Throughput: ${throughput.toFixed(2)} req/sec`);
}

runStressTest().catch(console.error);
