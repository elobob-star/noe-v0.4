# Implementation Plan: Distributed Worker Scaling (The 'Real' Swarm)

## Phase 1: Standalone Worker Service [checkpoint: a70185a]
- [x] Task: Scaffold the `worker/` directory 10fd21b
    - [x] Initialize Node.js project with TypeScript and NATS client
- [x] Task: Implement Distributed Worker Logic dd963d6
    - [x] Create `src/index.ts` to subscribe to NATS and execute tasks
- [x] Task: Conductor - User Manual Verification 'Phase 1: Standalone Worker Service' (Protocol in workflow.md)

## Phase 2: Orchestrator Integration
- [ ] Task: Update Orchestrator to use NATS for task delegation
    - [ ] Replace direct `ChatJimmyWorker` calls with NATS `publish` and `subscribe` pattern
- [ ] Task: Multi-worker load testing
    - [ ] Run 2+ workers and verify parallel execution
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Orchestrator Integration' (Protocol in workflow.md)