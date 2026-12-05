# 02 — Infrastructure & Orchestration

**Layer 2 of 14.** [← Previous layer](../01-compute/) · [Next layer →](../03-data/)

## What this layer is

This layer turns machines into usable infrastructure. It covers cloud and on-prem sourcing, virtualisation, containers, cluster schedulers and autoscaling. It decides where and how work is placed; it does not define what that work does.

## Categories

| Category | Examples |
|---|---|
| Cloud providers | AWS · Azure · GCP · Oracle Cloud · CoreWeave · Lambda |
| On-prem & colocation | private data centres · rented racks · Equinix |
| Edge deployment | CDN edge · regional zones · far edge · 5G MEC |
| VMs & bare metal | EC2 · GCE · Azure VMs · bare-metal servers |
| Serverless | Lambda · Cloud Run · Azure Functions · Knative |
| Containers | Docker · containerd · OCI images · Podman |
| Orchestration | Kubernetes · Slurm · Ray · Nomad |
| Placement & autoscaling | schedulers · quotas · bin packing · Karpenter |
| Device clouds & mobile farms | BrowserStack · Sauce Labs · Firebase Test Lab · AWS Device Farm · Genymotion · Corellium |

## What it depends on

Layer 1 — compute. Infrastructure runs on the machines.

## What it produces

Schedulable, isolated infrastructure.

## Visual

![Infrastructure & Orchestration](layer.svg)
