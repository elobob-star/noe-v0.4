# Specification: Pivot Summaries & Recursive Depth

## Goal
Implement the core RLM logic for context management, ensuring every node stays within its 6k token window by recursively summarizing its history.

## Requirements
- Implement token counting logic for incoming worker prompts.
- Implement "Pivot Summary" logic: if prompt > 5k tokens, spawn a summarization sub-task.
- Define depth-bound recursion limits (e.g., max depth 3) to prevent infinite loops.
- Pass Pivot Summaries as state envelopes to child nodes.