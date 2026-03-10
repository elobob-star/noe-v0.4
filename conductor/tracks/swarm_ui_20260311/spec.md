# Specification: Build the Interactive Swarm Graph UI

## Goal
Build the "Mirofish-style" visual node graph and connect it to the Tauri backend to stream "Shadow State" updates, providing satisfying interactivity.

## Requirements
- Integrate a graph library (e.g., React Flow) in the Tauri React frontend.
- Render nodes dynamically based on DAG configuration.
- Setup WebSocket or SSE to stream execution states from Orchestrator.
- Animate recursive branching and update node statuses.