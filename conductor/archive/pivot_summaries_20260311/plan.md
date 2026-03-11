# Implementation Plan: Pivot Summaries & Recursive Depth

## Phase 1: Token Management & Pivot Triggers [checkpoint: 4b61f65]
- [x] Task: Integrate `gpt-tokenizer` or similar for precise token counting b0a7b98
- [x] Task: Implement Pivot Trigger logic in Orchestrator b0a7b98
    - [x] Check prompt length and flag nodes for summarization
- [x] Task: Conductor - User Manual Verification 'Phase 1: Token Management & Pivot Triggers' (Protocol in workflow.md)

## Phase 2: Recursive Summarization [checkpoint: dbf9d74]
- [x] Task: Implement Summarizer worker profile 1f03ac2
    - [x] Create a specific system prompt for "Pivot" nodes to compress history
- [x] Task: Recursive Depth enforcement 1f03ac2
    - [x] Add `depth` counter to `TaskNode` and abort if > max_depth
- [x] Task: Conductor - User Manual Verification 'Phase 2: Recursive Summarization' (Protocol in workflow.md)