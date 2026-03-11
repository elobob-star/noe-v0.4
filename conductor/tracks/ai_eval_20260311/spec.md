# Specification: AI Quality & Evaluation (LLM-as-a-Judge)

## Goal
Establish a framework for measuring the qualitative performance of the recursive swarm, focusing on fact retention in Pivot Summaries and the accuracy of DAG task decomposition.

## Requirements
- Integrate `promptfoo` for LLM evaluation.
- Define a suite of evaluation test cases for "Recursive Summarization."
- Define a suite of evaluation test cases for "Task Decomposition" (DAG generation).
- Implement "LLM-as-a-Judge" assertions to grade swarm outputs based on:
    - **Faithfulness:** Does the summary only contain facts from the original source?
    - **Relevance:** Does the decomposed task list actually fulfill the user's high-level goal?
- Automate the running of evaluations as part of the CI/CD pipeline.