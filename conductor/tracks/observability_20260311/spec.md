# Specification: Swarm Observability (OpenTelemetry & Jaeger)

## Goal
Implement distributed tracing across the entire Noetic Swarm to provide full visibility into request flow, DAG execution, and worker performance.

## Requirements
- Add Jaeger to the `docker-compose.yml` for trace collection and visualization.
- Instrument the Orchestrator using OpenTelemetry SDK.
- Instrument the Worker service using OpenTelemetry SDK.
- Implement trace context propagation across NATS using headers.
- Every task in the DAG must be represented as a sub-span of the initial user request.
- Capture LLM latency and token counts as span attributes.