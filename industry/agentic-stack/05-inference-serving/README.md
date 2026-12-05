# 05 — Inference & Serving

**Layer 5 of 14.** [← Previous layer](../04-models-training/) · [Next layer →](../06-agent-runtime/)

## What this layer is

This layer turns weights into a service. It loads models, batches requests, caches work, routes traffic and reports usage. It does not decide what the model should do in a task; it serves model calls.

## Categories

| Category | Examples |
|---|---|
| Serving engines | vLLM · TGI · SGLang · TensorRT-LLM · Ollama |
| Inference clouds | CoreWeave · Modal · Baseten · Replicate · Together |
| Quantisation | FP8 · INT8 · INT4 · distillation · kernels |
| Prompt & KV caching | prompt cache · KV cache · semantic cache |
| Routing | OpenRouter · LiteLLM · cheap → expensive fallback |
| Batch & async | batch APIs · queues · async jobs |
| Autoscaling | GPU pools · cold start · quotas · Karpenter |
| Telemetry | tokens · latency · errors · cost · SLOs |

## What it depends on

Layers 1, 2 and 4 — compute, infrastructure when used, and weights.

## What it produces

Model API.

## Visual

![Inference & Serving](layer.svg)
