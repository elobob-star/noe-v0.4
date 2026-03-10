# Specification: Implement the Twin Orchestrator DAG Engine

## Goal
Transform the basic Express orchestrator into a Recursive-Language-Model (RLM) engine capable of decomposing high-level tasks into a Directed Acyclic Graph (DAG) using a GLM-5 planner node.

## Requirements
- Define JSON schema for task-tree representation (DAG nodes and edges).
- Implement the `GLM5Planner` to generate the DAG from a user prompt.
- Implement async parallel execution loop for leaf nodes using the `ChatJimmyWorker`.
- Implement aggregation mechanism for leaf node outputs (e.g., merging summaries).