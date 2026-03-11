# Specification: The 'Shadow State' Bridge (Real-time UI)

## Goal
Connect the actual state of the swarm (held in Redis/NATS) to the frontend UI in real-time, replacing the mock animations with live network activity.

## Requirements
- Implement a WebSocket server within the Orchestrator.
- Listen to NATS status updates and push them to connected UI clients.
- Update the `SwarmGraph` component to subscribe to the WebSocket stream.
- Reflect real node transitions (Pending -> Running -> Complete) in the graph nodes.