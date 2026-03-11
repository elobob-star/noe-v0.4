# Implementation Plan: The 'Shadow State' Bridge (Real-time UI)

## Phase 1: WebSocket Bridge
- [ ] Task: Implement WebSocket Server in Orchestrator
    - [ ] Install `ws` and set up the bridge to broadcast NATS messages
- [ ] Task: Frontend WebSocket Integration
    - [ ] Update `SwarmGraph.tsx` to use `useWebsocket` hook
- [ ] Task: Conductor - User Manual Verification 'Phase 1: WebSocket Bridge' (Protocol in workflow.md)

## Phase 2: Live Node Updates
- [ ] Task: Map live events to Graph State
    - [ ] Update node data dynamically as WebSocket messages arrive
- [ ] Task: Pulse/Glow animations for active nodes
    - [ ] Add Tailwind transition classes for 'Running' state
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Live Node Updates' (Protocol in workflow.md)