# Implementation Plan: AI Quality & Evaluation (LLM-as-a-Judge)

## Phase 1: Eval Framework Setup [checkpoint: 21cbe05]
- [x] Task: Install and Configure Promptfoo f3fe9e5
    - [x] Initialize `promptfoo` in the project root
    - [x] Configure `promptfooconfig.yaml` to point to Orchestrator API
- [x] Task: Create Summarization Eval Suite 694d2e2
    - [x] Define test cases with long input text and expected key facts
    - [x] Implement `llm-rubric` assertions for faithfulness
- [x] Task: Conductor - User Manual Verification 'Phase 1: Eval Framework Setup' (Protocol in workflow.md)

## Phase 2: Planner & Aggregator Evals [checkpoint: b378c0e]
- [x] Task: Create Planner Eval Suite 8c65032
    - [x] Test `GLM5Planner` with complex goals
    - [x] Assert that generated DAGs contain necessary sub-tasks (relevance)
- [x] Task: Implement Aggregator Eval 8c65032
    - [x] Verify that final swarm response doesn't lose data from leaf results
- [x] Task: Conductor - User Manual Verification 'Phase 2: Planner & Aggregator Evals' (Protocol in workflow.md)