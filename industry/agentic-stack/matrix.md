# Full Category Matrix

127 categories across 14 layers. This is the full inventory; the layer pages explain the context.

| Layer | # | Category | Examples |
|---|---:|---|---|
| 01 Compute | 01 | GPU / TPU / NPU hardware | Nvidia · AMD · Google TPU · AWS Trainium · Ascend |
| 01 Compute | 02 | Servers & memory | CPU · HBM · DDR · motherboards · NVMe |
| 01 Compute | 03 | Networking & interconnect | NVLink · InfiniBand · Ethernet · optical · RoCE |
| 01 Compute | 04 | Storage hardware | NVMe · HDD · SAN · local disks · NAS |
| 01 Compute | 05 | Data-centre power & cooling | electricity · cooling · liquid cooling · facilities |
| 01 Compute | 06 | Semiconductors & foundries | TSMC · ASML · HBM supply · packaging · export controls |
| 01 Compute | 07 | Edge & AI devices | AI PCs · phones · wearables · NPUs · smart cameras |
| 01 Compute | 08 | Capacity markets | reserved · spot · sovereign · colocation · on-demand |
| 02 Infrastructure & Orchestration | 01 | Cloud providers | AWS · Azure · GCP · Oracle Cloud · CoreWeave · Lambda |
| 02 Infrastructure & Orchestration | 02 | On-prem & colocation | private data centres · rented racks · Equinix |
| 02 Infrastructure & Orchestration | 03 | Edge deployment | CDN edge · regional zones · far edge · 5G MEC |
| 02 Infrastructure & Orchestration | 04 | VMs & bare metal | EC2 · GCE · Azure VMs · bare-metal servers |
| 02 Infrastructure & Orchestration | 05 | Serverless | Lambda · Cloud Run · Azure Functions · Knative |
| 02 Infrastructure & Orchestration | 06 | Containers | Docker · containerd · OCI images · Podman |
| 02 Infrastructure & Orchestration | 07 | Orchestration | Kubernetes · Slurm · Ray · Nomad |
| 02 Infrastructure & Orchestration | 08 | Placement & autoscaling | schedulers · quotas · bin packing · Karpenter |
| 02 Infrastructure & Orchestration | 09 | Device clouds & mobile farms | BrowserStack · Sauce Labs · Firebase Test Lab · AWS Device Farm · Genymotion · Corellium |
| 03 Data | 01 | Ingestion & ETL | Airbyte · Fivetran · Unstructured · custom crawlers |
| 03 Data | 02 | Object storage & lakes | S3 · GCS · ADLS · Iceberg · Delta Lake |
| 03 Data | 03 | Warehouses | Snowflake · BigQuery · Redshift · Databricks · ClickHouse |
| 03 Data | 04 | OLTP / NoSQL / streaming | Postgres · MongoDB · Kafka · Redis · Cassandra |
| 03 Data | 05 | Vector databases | Pinecone · Qdrant · Weaviate · Milvus · pgvector |
| 03 Data | 06 | Graph databases | Neo4j · TigerGraph · Neptune · ArangoDB |
| 03 Data | 07 | Semantic layer | dbt · Cube · AtScale · metrics definitions |
| 03 Data | 08 | Document AI / OCR | Textract · Azure Document Intelligence · Google Document AI |
| 03 Data | 09 | Enterprise search | Elastic · OpenSearch · Glean · Algolia |
| 03 Data | 10 | Data governance | lineage · catalog · ACLs · retention · data contracts |
| 04 Models & Training | 01 | Frontier models | OpenAI · Anthropic · Google · Meta · DeepSeek · Qwen |
| 04 Models & Training | 02 | Open-weight models | Llama · Mistral · Qwen · DeepSeek · Gemma |
| 04 Models & Training | 03 | Multimodal models | GPT-4o · Gemini · Claude · Qwen-VL · video/audio |
| 04 Models & Training | 04 | World models | Genie · Cosmos · simulation · embodied prediction |
| 04 Models & Training | 05 | Embedding & reranking models | Cohere · BGE · E5 · Voyage |
| 04 Models & Training | 06 | Speech models | Whisper · Conformer · ElevenLabs TTS · Bark |
| 04 Models & Training | 07 | Training infrastructure | clusters · schedulers · parallelism · checkpoints |
| 04 Models & Training | 08 | Post-training | SFT · RLHF · DPO · reasoning RL · safety tuning |
| 04 Models & Training | 09 | Fine-tuning platforms | OpenAI · Together · Fireworks · Predibase |
| 04 Models & Training | 10 | Distillation & synthetic data | teacher-student · data factories · RL environments |
| 04 Models & Training | 11 | Decision & policy models | Jev · Laya · Cua-S1 · browser/computer-use policies |
| 05 Inference & Serving | 01 | Serving engines | vLLM · TGI · SGLang · TensorRT-LLM · Ollama |
| 05 Inference & Serving | 02 | Inference clouds | CoreWeave · Modal · Baseten · Replicate · Together |
| 05 Inference & Serving | 03 | Quantisation | FP8 · INT8 · INT4 · distillation · kernels |
| 05 Inference & Serving | 04 | Prompt & KV caching | prompt cache · KV cache · semantic cache |
| 05 Inference & Serving | 05 | Routing | OpenRouter · LiteLLM · cheap → expensive fallback |
| 05 Inference & Serving | 06 | Batch & async | batch APIs · queues · async jobs |
| 05 Inference & Serving | 07 | Autoscaling | GPU pools · cold start · quotas · Karpenter |
| 05 Inference & Serving | 08 | Telemetry | tokens · latency · errors · cost · SLOs |
| 06 Agent Runtime | 01 | Agent SDKs & frameworks | LangGraph · CrewAI · AutoGen · OpenAI Agents SDK · PydanticAI |
| 06 Agent Runtime | 02 | Durable execution | Temporal · Restate · Inngest · DBOS |
| 06 Agent Runtime | 03 | Queues & state | Kafka · Redis · checkpoints · resume · idempotency |
| 06 Agent Runtime | 04 | Multi-agent topologies | supervisor · swarm · handoff · shared state · conflict resolution |
| 06 Agent Runtime | 05 | Sandboxes | E2B · Daytona · Firecracker · gVisor |
| 06 Agent Runtime | 06 | Hosting | serverless agents · workers · per-tenant isolation |
| 06 Agent Runtime | 07 | AgentOps & lifecycle | CI/CD · versioning · canary · rollback · SLOs |
| 06 Agent Runtime | 08 | Feature flags & secrets | experiments · credentials · Vault |
| 06 Agent Runtime | 09 | Agent registry | discovery · ownership · versions · catalog |
| 07 Memory, Context & Retrieval | 01 | Memory stores | Mem0 · Letta · Zep · LangMem |
| 07 Memory, Context & Retrieval | 02 | Context assembly | budgets · ordering · prompt structure · truncation |
| 07 Memory, Context & Retrieval | 03 | Retrieval | hybrid search · embeddings · rerankers · citations |
| 07 Memory, Context & Retrieval | 04 | GraphRAG | knowledge graphs · entity links · multi-hop |
| 07 Memory, Context & Retrieval | 05 | Compression | summaries · hierarchy · rolling window · 200k tokens |
| 07 Memory, Context & Retrieval | 06 | Forgetting | retention · deletion · suppression · explainable forgetting |
| 07 Memory, Context & Retrieval | 07 | Privacy & consent | user control · memory ACLs · consent · retention |
| 07 Memory, Context & Retrieval | 08 | Memory evals | recall · precision · staleness · contamination |
| 08 Tools & Connectors | 01 | SaaS connectors | Composio · Arcade · Zapier · n8n · Merge |
| 08 Tools & Connectors | 02 | RPA & iPaaS | UiPath · Automation Anywhere · Workato · MuleSoft |
| 08 Tools & Connectors | 03 | Code execution | interpreters · sandboxes · notebooks · REPL |
| 08 Tools & Connectors | 04 | Documents & sheets | PDF · Word · Excel · slides · Google Docs |
| 08 Tools & Connectors | 05 | Email & calendar | Gmail · Outlook · Google Calendar · CalDAV |
| 08 Tools & Connectors | 06 | CRM & ERP | Salesforce · HubSpot · SAP · NetSuite |
| 08 Tools & Connectors | 07 | Search & scraping | web search · crawlers · readers · SerpAPI |
| 08 Tools & Connectors | 08 | Tool registry & auth | definitions · scopes · secrets · OAuth · consent |
| 09 Protocols & Interoperability | 01 | MCP | tools · resources · prompts · servers · registries |
| 09 Protocols & Interoperability | 02 | A2A | agent cards · task handoff · discovery |
| 09 Protocols & Interoperability | 03 | ACP | sessions · delegation · agent communication |
| 09 Protocols & Interoperability | 04 | AG-UI | agent-to-UI events · streaming · client tools |
| 09 Protocols & Interoperability | 05 | Tool schemas | OpenAPI · JSON Schema · function calling |
| 09 Protocols & Interoperability | 06 | Agent discovery | registries · directories · reputation |
| 09 Protocols & Interoperability | 07 | Identity & credentials | agent IDs · verifiable credentials · trust |
| 10 Perception & Interaction | 01 | Speech-to-text | Deepgram · AssemblyAI · Whisper · Azure Speech |
| 10 Perception & Interaction | 02 | Text-to-speech | ElevenLabs · Cartesia · PlayHT · Azure Neural |
| 10 Perception & Interaction | 03 | Speech-to-speech | Vapi · Retell · LiveKit · Pipecat · OpenAI Realtime |
| 10 Perception & Interaction | 04 | Telephony | Twilio · Telnyx · SIP · recording · compliance |
| 10 Perception & Interaction | 05 | Browser automation | Browserbase · Steel · Playwright |
| 10 Perception & Interaction | 06 | Computer-use | desktop VMs · accessibility APIs · screen parsing |
| 10 Perception & Interaction | 07 | Mobile GUI agents | Appium · Maestro · UIAutomator · XCUITest · Mobile-Agent · AndroidWorld · MobileGym |
| 10 Perception & Interaction | 08 | Robotics & VLA | manipulation · navigation · vision-language-action |
| 10 Perception & Interaction | 09 | AR / VR & IoT | headsets · sensors · smart devices |
| 11 Development | 01 | Coding agents | Claude Code · Codex · Cursor · OpenCode · Aider |
| 11 Development | 02 | Software factories | spec → plan → code → review → PR |
| 11 Development | 03 | Spec-driven | GitHub Spec Kit · Kiro · OpenSpec |
| 11 Development | 04 | Migration agents | framework rewrites · dependency upgrades · codemods |
| 11 Development | 05 | AI code review | architecture · security · test generation |
| 11 Development | 06 | Vibe coding | Lovable · v0 · Bolt · Replit Agent |
| 11 Development | 07 | Testing & QA | test generation · mutation · fuzzing |
| 11 Development | 08 | Prompt IDEs & low-code | agent builders · visual flows · prompt IDEs |
| 12 Human–Agent Experience | 01 | Approvals | pause · edit · confirm · policy |
| 12 Human–Agent Experience | 02 | Interruption | stop · redirect · barge-in · undo |
| 12 Human–Agent Experience | 03 | Handoff | agent → human → agent · context preservation |
| 12 Human–Agent Experience | 04 | Explainability | why · what it saw · what changed · evidence |
| 12 Human–Agent Experience | 05 | Multi-user & presence | teams · inboxes · shared agents · presence |
| 12 Human–Agent Experience | 06 | Trust calibration | uncertainty · over-trust · under-trust |
| 12 Human–Agent Experience | 07 | Accessibility & localisation | language · a11y · localisation |
| 12 Human–Agent Experience | 08 | Personality & avatars | voice · persona · embodiment · avatars |
| 13 Agent Applications | 01 | Customer support | tier-1 · deflection · escalation · voice + chat |
| 13 Agent Applications | 02 | Sales & SDR | prospecting · outreach · CRM hygiene |
| 13 Agent Applications | 03 | Back office | invoices · reconciliation · procurement · claims |
| 13 Agent Applications | 04 | Data agents | text-to-SQL · analytics · reporting · semantic layer |
| 13 Agent Applications | 05 | Productivity | email · docs · research · deep search |
| 13 Agent Applications | 06 | Consumer & personal | Siri · Gemini · ChatGPT mobile · Claude mobile · Copilot · Dots · Muse · wearables · ambient · smart home |
| 13 Agent Applications | 07 | Legal | contract review · discovery · research · privilege |
| 13 Agent Applications | 08 | Medical | documentation · coding · triage · clinical support |
| 13 Agent Applications | 09 | Insurance | claims · underwriting · fraud · policy comparison |
| 13 Agent Applications | 10 | Education | tutoring · grading · curriculum · admissions |
| 13 Agent Applications | 11 | Science | literature · experiment design · data analysis |
| 13 Agent Applications | 12 | Finance | analysis · compliance · reporting |
| 13 Agent Applications | 13 | HR & procurement | hiring · sourcing · policy |
| 13 Agent Applications | 14 | Industry & public sector | manufacturing · retail · logistics · energy · telecom · media · travel · public sector |
| 13 Agent Applications | 15 | Personal knowledge & second brain | Notion AI · Obsidian + AI · Mem · Recall |
| 14 Distribution & Commerce | 01 | Marketplaces & registries | discovery · ratings · versioning · trust |
| 14 Distribution & Commerce | 02 | Embedded channels | Slack · Teams · Feishu · email · OS assistants |
| 14 Distribution & Commerce | 03 | App stores | desktop · mobile · enterprise |
| 14 Distribution & Commerce | 04 | Pricing | per task · per seat · per outcome · subscriptions |
| 14 Distribution & Commerce | 05 | Metering | tokens · tasks · cost caps · chargeback |
| 14 Distribution & Commerce | 06 | Payments | Stripe agentic commerce · AP2 · x402 |
| 14 Distribution & Commerce | 07 | Agent-ready web | llms.txt · MCP-UI · machine-readable checkout |
| 14 Distribution & Commerce | 08 | SIs & consultancies | integration · deployment · services |
| 14 Distribution & Commerce | 09 | Certifications & analyst rankings | trust · benchmarks · analyst reports |
