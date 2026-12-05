# 04 — Models & Training

**Layer 4 of 14.** [← Previous layer](../03-data/) · [Next layer →](../05-inference-serving/)

## What this layer is

This layer produces models. It covers model families, training infrastructure, post-training, fine-tuning and data factories. It does not answer live requests; it only produces the weights.

## Categories

| Category | Examples |
|---|---|
| Frontier models | OpenAI · Anthropic · Google · Meta · DeepSeek · Qwen |
| Open-weight models | Llama · Mistral · Qwen · DeepSeek · Gemma |
| Multimodal models | GPT-4o · Gemini · Claude · Qwen-VL · video/audio |
| World models | Genie · Cosmos · simulation · embodied prediction |
| Embedding & reranking models | Cohere · BGE · E5 · Voyage |
| Speech models | Whisper · Conformer · ElevenLabs TTS · Bark |
| Training infrastructure | clusters · schedulers · parallelism · checkpoints |
| Post-training | SFT · RLHF · DPO · reasoning RL · safety tuning |
| Fine-tuning platforms | OpenAI · Together · Fireworks · Predibase |
| Distillation & synthetic data | teacher-student · data factories · RL environments |
| Decision & policy models | Jev · Laya · Cua-S1 · browser/computer-use policies |

## What it depends on

Layers 1–3 — compute, infrastructure when used, and data. Training is a merge point of execution and data.

## What it produces

Trained model weights.

## Visual

![Models & Training](layer.svg)
