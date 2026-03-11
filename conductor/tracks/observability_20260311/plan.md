# Implementation Plan: Swarm Observability (OpenTelemetry & Jaeger)

## Phase 1: Infrastructure & Core Instrumentation [checkpoint: 0a19072]
- [x] Task: Update infrastructure for Tracing 3592293
    - [x] Add `jaeger` service to `docker-compose.yml`
- [x] Task: Instrument Orchestrator 4b4ea3b
    - [x] Install OpenTelemetry dependencies in `orchestrator/`
    - [x] Initialize Tracer in `src/tracing.ts`
- [x] Task: Instrument Worker d4647b7
    - [x] Install OpenTelemetry dependencies in `worker/`
    - [x] Initialize Tracer in `src/tracing.ts`
- [x] Task: Conductor - User Manual Verification 'Phase 1: Infrastructure & Core Instrumentation' (Protocol in workflow.md)

## Phase 2: Context Propagation & DAG Tracing [checkpoint: ad29d87]
- [x] Task: Implement NATS context propagation 3b1205e
    - [x] Inject trace context into NATS headers in Orchestrator delegation
    - [x] Extract trace context from NATS headers in Worker subscription
- [x] Task: Add DAG node instrumentation ccf1804
    - [x] Create spans for each `executeNode` call in Orchestrator
    - [x] Add token count and worker metadata as span attributes
- [x] Task: Conductor - User Manual Verification 'Phase 2: Context Propagation & DAG Tracing' (Protocol in workflow.md)