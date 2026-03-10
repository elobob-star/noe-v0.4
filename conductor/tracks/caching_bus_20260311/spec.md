# Specification: Implement Redis Delta-Caching and NATS Pub/Sub

## Goal
Provide a fast state management and message passing layer to support massive parallelism (target 16k t/s) and context limits (6k token window) per worker.

## Requirements
- Set up a Redis client in the orchestrator.
- Implement Pivot Summaries & Delta caching for efficient context passing.
- Set up a NATS client to route messages between the Orchestrator and worker nodes.