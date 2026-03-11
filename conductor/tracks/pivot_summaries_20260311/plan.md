# Implementation Plan: Pivot Summaries & Recursive Depth

## Phase 1: Token Management & Pivot Triggers
- [ ] Task: Integrate `gpt-tokenizer` or similar for precise token counting
- [ ] Task: Implement Pivot Trigger logic in Orchestrator
    - [ ] Check prompt length and flag nodes for summarization
- [ ] Task: Conductor - User Manual Verification 'Phase 1: Token Management & Pivot Triggers' (Protocol in workflow.md)

## Phase 2: Recursive Summarization
- [ ] Task: Implement Summarizer worker profile
    - [ ] Create a specific system prompt for "Pivot" nodes to compress history
- [ ] Task: Recursive Depth enforcement
    - [ ] Add `depth` counter to `TaskNode` and abort if > max_depth
- [ ] Task: Conductor - User Manual Verification 'Phase 2: Recursive Summarization' (Protocol in workflow.md)