# Implementation Plan: The 'Shadow State' Bridge (Real-time UI)

## Phase 1: WebSocket Bridge [checkpoint: e4e02d3]
- [x] Task: Implement WebSocket Server in Orchestrator 29ff42e
    - [x] Install `ws` and set up the bridge to broadcast NATS messages
- [x] Task: Frontend WebSocket Integration 6e62668
    - [x] Update `SwarmGraph.tsx` to use `useWebsocket` hook
- [x] Task: Conductor - User Manual Verification 'Phase 1: WebSocket Bridge' (Protocol in workflow.md)

## Phase 2: Live Node Updates
- [~] Task: Map live events to Graph State
    - [~] Update node data dynamically as WebSocket messages arrive
- [~] Task: Pulse/Glow animations for active nodes
    - [~] Add Tailwind transition classes for 'Running' state
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Live Node Updates' (Protocol in workflow.md)