# Specification: Chaos Engineering & Network Resilience

## Goal
Verify the swarm's robustness by artificially injecting failures, delays, and network partitions, ensuring the system remains stable and provides accurate feedback to the user.

## Requirements
- Implement a "Chaos Proxy" or inject chaos logic into the NATS bus / Worker.
- Test Scenarios:
    - **High Latency:** Artificially delay worker responses by 29s (just under orchestrator timeout).
    - **Worker Crashes:** Kill a worker process midway through a task and verify the orchestrator detects the failure.
    - **API Outage:** Mock 500 errors from the LLM provider and verify circuit breaker logic.
- Ensure the UI correctly reflects these failure states without hanging.
- Implement basic retry logic with exponential backoff in the orchestrator.