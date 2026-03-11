# Specification: Distributed Worker Scaling (The 'Real' Swarm)

## Goal
Decouple the worker logic from the orchestrator process to create a distributed system where multiple worker instances can execute tasks in parallel via NATS.

## Requirements
- Create a standalone `worker/` service using Node.js/TypeScript.
- Implement NATS subscription logic in the worker to listen for `tasks.*` topics.
- Move `ChatJimmyWorker` logic into this standalone service.
- Update Orchestrator to publish tasks to NATS and wait for results asynchronously.
- Ensure workers can scale horizontally (multiple instances).