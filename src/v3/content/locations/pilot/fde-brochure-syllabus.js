
export const FDE_BROCHURE_MODULES = [
    {
        "marker": "Day 0",
        "title": "Induction + Orientation",
        "duration": "3 Days",
        "chapters": [
            {
                "title": "What the 3 days cover",
                "topics": [
                    "Overview of the Forward-Deployed AI Engineer role",
                    "Career path mapping for a Forward-Deployed AI Engineer",
                    "LinkedIn profile optimization for AI & tech hiring",
                    "Using Python Colab and cloud sandbox for labs",
                    "Learning workflow, tools and program onboarding"
                ]
            }
        ]
    },
    {
        "marker": "Module 1",
        "title": "GenAI Foundation: No Code",
        "duration": "2 Weeks",
        "chapters": [
            {
                "title": "How Generative AI Works",
                "topics": [
                    "How text becomes tokens and vectors",
                    "Context window limits and truncation effects",
                    "Temperature, top-p and output variation",
                    "Frontier, open-weight and small models",
                    "Reasoning and tool-using models",
                    "Multimodal input (text, image, audio, documents)",
                    "Hallucination vs. ungrounded output",
                    "Cost, latency and quality trade-offs",
                    "Where deterministic software still wins"
                ]
            },
            {
                "title": "Prompt Engineering Without Code",
                "topics": [
                    "Role, context, task and constraints",
                    "Output format contracts and worked examples",
                    "Few-shot patterns for consistent responses",
                    "Chain-of-thought and task decomposition",
                    "Self-critique and iterative prompt tuning",
                    "Debugging prompts when output drifts"
                ]
            },
            {
                "title": "No-Code AI Product Building",
                "topics": [
                    "Triggers, actions and connector basics",
                    "Human-in-the-loop approval steps",
                    "Error branches and fallback handling",
                    "Document-grounded knowledge assistants",
                    "Configuring custom GPTs and assistant tools",
                    "Limits of no-code and migration signals"
                ]
            },
            {
                "title": "AI Use-Case Scoping",
                "topics": [
                    "User, task, data and success metric",
                    "Volume, repeatability and error tolerance",
                    "Classifying the problem type correctly",
                    "Data readiness and access assessment",
                    "Simple ROI and effort estimation",
                    "Responsible AI, PII and disclosure basics"
                ]
            },
            {
                "title": "Module 1 hands-on labs",
                "topics": [
                    "Support Ticket Triage Assistant",
                    "Document Q&A Knowledge Desk",
                    "AI Opportunity Assessment Brief"
                ]
            }
        ]
    },
    {
        "marker": "Module 2",
        "title": "Production Python for FDEs (Optional Bridge)",
        "duration": "4 Weeks",
        "chapters": [
            {
                "title": "Python Core for Engineers",
                "topics": [
                    "Numeric, string and boolean types",
                    "Lists, tuples, sets and dictionaries",
                    "Mutability, copying and memory semantics",
                    "Conditionals, loops and comprehensions",
                    "Functions, arguments, lambdas and closures",
                    "Scope, iterators and generators",
                    "Reading and writing text, CSV and JSON",
                    "Path handling with pathlib",
                    "Streaming large files efficiently"
                ]
            },
            {
                "title": "Advanced Python",
                "topics": [
                    "Classes, inheritance and composition",
                    "Dataclasses and Pydantic data models",
                    "Type hints across the codebase",
                    "Exception handling and custom exceptions",
                    "Regex for parsing logs and documents",
                    "Decorators and context managers"
                ]
            },
            {
                "title": "Data Libraries for AI Work",
                "topics": [
                    "Arrays, indexing and reshaping",
                    "Vectorised operations and broadcasting",
                    "Loading CSV, Excel and JSON data",
                    "Cleaning missing values, duplicates and types",
                    "Group-by, joins and reshaping",
                    "Matplotlib and Seaborn essentials",
                    "Client-ready charts for reports and dashboards"
                ]
            },
            {
                "title": "Production Python",
                "topics": [
                    "Virtual environments with uv / Poetry",
                    "Packaging, dependency pinning and configuration",
                    "Secrets management via environment",
                    "pytest, fixtures and mocking",
                    "Structured logging, linting and type checks",
                    "asyncio and httpx for high-volume API calls"
                ]
            },
            {
                "title": "Module 2 hands-on labs",
                "topics": [
                    "Client Data Onboarding Pipeline",
                    "Contract Extraction Service",
                    "Async Bulk Enrichment Job"
                ]
            }
        ]
    },
    {
        "marker": "Module 3",
        "title": "Software Engineering for FDE",
        "duration": "1.5 Months",
        "chapters": [
            {
                "title": "Git and Engineering Workflow",
                "topics": [
                    "Branching models, merge and rebase",
                    "Conflict resolution and commit hygiene",
                    "Debugging history with git bisect",
                    "Pull requests and code review etiquette",
                    "CI checks on every push",
                    "Working inside a client's repository"
                ]
            },
            {
                "title": "SQL and Relational Databases",
                "topics": [
                    "Tables, keys, constraints and normalization",
                    "Schema design for transactional systems",
                    "Joins, subqueries and CTEs",
                    "Window functions",
                    "Aggregation, grouping and filtering patterns",
                    "Indexing strategy and query plans",
                    "Transactions, isolation levels and concurrency",
                    "SQLAlchemy ORM and Alembic migrations",
                    "Pgvector for embeddings in Postgres"
                ]
            },
            {
                "title": "NoSQL and Search Stores",
                "topics": [
                    "MongoDB modelling and aggregation pipeline",
                    "Redis for caching, sessions and rate limits",
                    "Neo4j property-graph basics",
                    "Elasticsearch inverted index and BM25 scoring",
                    "Hybrid keyword + semantic search",
                    "Access patterns, consistency and scale",
                    "Object storage for documents and artifacts"
                ]
            },
            {
                "title": "APIs and Backend Fundamentals",
                "topics": [
                    "Methods, status codes and idempotency",
                    "Resource design, versioning and pagination",
                    "Error contracts and validation responses",
                    "Routing, dependency injection, Pydantic models",
                    "Background tasks and lifespan events",
                    "Streaming responses and SSE",
                    "OpenAPI specs and auto-generated docs",
                    "WebSockets for interactive agent sessions",
                    "gRPC and GraphQL in existing client stacks"
                ]
            },
            {
                "title": "Authentication and Integration Patterns",
                "topics": [
                    "API keys, JWT and OAuth 2.0",
                    "SSO, OIDC and SAML",
                    "RBAC, ABAC and multi-tenant isolation",
                    "Secrets management and credential rotation",
                    "Webhooks, polling and event-driven design",
                    "Message queues, retries and dead-letter queues",
                    "Idempotency keys",
                    "Background jobs with Celery and schedulers",
                    "Docker images and docker-compose",
                    "Environment configuration across deployments"
                ]
            },
            {
                "title": "AI Integration Engineering (Python / TypeScript)",
                "topics": [
                    "Typed API clients with retries, backoff and timeouts",
                    "Rate limits, idempotency and concurrent batching",
                    "Secrets, configuration and environment parity",
                    "Streaming, tool calling and structured outputs",
                    "Provider abstraction and model fallback",
                    "Cost and token accounting per request"
                ]
            },
            {
                "title": "Module 3 hands-on labs",
                "topics": [
                    "Streaming Chat Backend Service",
                    "Enterprise Integration Bridge",
                    "Multi-Tenant Knowledge API"
                ]
            }
        ]
    },
    {
        "marker": "Module 4",
        "title": "Full-Stack Engineering & Testing",
        "duration": "1 Month",
        "chapters": [
            {
                "title": "TypeScript and Modern JavaScript",
                "topics": [
                    "Types, interfaces, generics and union types",
                    "async/await, promises and the event loop",
                    "ES modules, npm/pnpm and monorepo basics",
                    "Node.js services with Express or NestJS",
                    "Runtime validation with Zod",
                    "Calling LLM SDKs from TypeScript"
                ]
            },
            {
                "title": "React and Next.js for Client Apps",
                "topics": [
                    "Components, props, state and hooks",
                    "Forms, tables and data-heavy admin screens",
                    "Tailwind CSS and shadcn/ui component systems",
                    "Server components, server actions and route handlers",
                    "Data fetching, caching and revalidation",
                    "Role-based layouts and protected routes"
                ]
            },
            {
                "title": "AI-Native UX Patterns",
                "topics": [
                    "Token streaming over SSE and WebSockets",
                    "Vercel AI SDK and chat / copilot components",
                    "Loading, partial-result and error states",
                    "Citation panels and source previews",
                    "Human-approval screens for agent actions",
                    "Feedback capture, accessibility and latency budgets"
                ]
            },
            {
                "title": "Full-Stack Integration",
                "topics": [
                    "BFF layer over FastAPI or Node services",
                    "REST and GraphQL clients, pagination, optimistic UI",
                    "File uploads, background jobs and webhooks",
                    "OIDC / SSO login with NextAuth or Auth.js",
                    "Sessions, cookies, CSRF and CORS",
                    "Prisma or Drizzle ORM over PostgreSQL"
                ]
            },
            {
                "title": "Testing and Quality Engineering",
                "topics": [
                    "Unit tests with pytest and Vitest",
                    "Integration tests with Testcontainers",
                    "Contract tests between services (Pact)",
                    "Playwright end-to-end and visual tests",
                    "Mocking LLMs and golden-output tests",
                    "Coverage gates, linting and pre-commit in CI",
                    "Docker multi-stage builds for web apps",
                    "Preview deployments per pull request",
                    "Frontend monitoring with Sentry and Core Web Vitals"
                ]
            },
            {
                "title": "Module 4 hands-on labs",
                "topics": [
                    "Operations Admin Dashboard",
                    "Streaming Copilot Interface",
                    "Test Automation Suite"
                ]
            }
        ]
    },
    {
        "marker": "Module 5",
        "title": "Generative AI & LLM Engineering",
        "duration": "1 Month",
        "chapters": [
            {
                "title": "LLM Internals for Builders",
                "topics": [
                    "Predictive AI vs. Generative AI",
                    "Generative modeling concepts and probability distributions",
                    "Pre-training vs. fine-tuning paradigms",
                    "Foundation models and their role in modern AI systems",
                    "Embeddings, attention and transformers: the working intuition"
                ]
            },
            {
                "title": "Use Cases",
                "topics": [
                    "Text generation for chatbots and assistants",
                    "Document summarization and report automation",
                    "Code generation and developer productivity tools",
                    "Content generation for marketing and media",
                    "Enterprise knowledge assistants",
                    "Search augmentation and question-answering systems"
                ]
            },
            {
                "title": "Prompt Engineering",
                "topics": [
                    "Zero-shot, one-shot and few-shot prompting",
                    "Instruction-based prompt design",
                    "Chain-of-thought prompting",
                    "Prompt templates and reusability",
                    "Prompt evaluation and iterative optimization"
                ]
            },
            {
                "title": "LLMs",
                "topics": [
                    "GPT family (GPT-3.5, GPT-4, GPT-4o)",
                    "LLaMA, Claude and the open-source LLM ecosystem",
                    "Serving with vLLM and Ollama",
                    "Quantization and GPU sizing decisions",
                    "Tokenization and context windows",
                    "Inference parameters (temperature, top-p, max tokens)",
                    "Hallucination and limitations",
                    "Cost and latency in production"
                ]
            },
            {
                "title": "Hugging Face",
                "topics": [
                    "Transformers library for NLP and GenAI",
                    "Pre-trained model hub and model cards",
                    "Tokenizers and pipeline APIs",
                    "Fine-tuning with Hugging Face Trainer"
                ]
            },
            {
                "title": "Vector Databases",
                "topics": [
                    "Embedding generation with OpenAI and Hugging Face models",
                    "Vector stores: FAISS, Pinecone, ChromaDB, Weaviate, Qdrant",
                    "Similarity search and distance metrics",
                    "Chunking strategies for optimal retrieval"
                ]
            },
            {
                "title": "LangChain / LlamaIndex",
                "topics": [
                    "Prompt templates and output parsers",
                    "Chains and sequential workflows",
                    "Agents and tool calling",
                    "Integration with vector databases and APIs",
                    "Embed and store documents in vector DBs",
                    "Retrieve relevant chunks for a query",
                    "Format retrieved chunks as LLM context"
                ]
            },
            {
                "title": "Fine-Tuning",
                "topics": [
                    "Full fine-tuning vs. Parameter-Efficient Fine-Tuning (PEFT)",
                    "LoRA and QLoRA",
                    "Instruction fine-tuning",
                    "Dataset preparation and labeling",
                    "Overfitting risks and mitigation"
                ]
            },
            {
                "title": "Azure OpenAI",
                "topics": [
                    "Azure OpenAI service architecture",
                    "Model deployment and endpoint management",
                    "Enterprise security and compliance",
                    "Integrating Azure OpenAI with applications"
                ]
            },
            {
                "title": "Multimodal Models and Structured Outputs",
                "topics": [
                    "Vision-language models for documents, screenshots and images",
                    "Speech models: speech-to-text and text-to-speech basics",
                    "JSON schema, structured outputs and function calling",
                    "Image-generation APIs: when a client actually needs them"
                ]
            },
            {
                "title": "Module 5 hands-on labs",
                "topics": [
                    "Multimodal Document Understanding",
                    "Enterprise Document Assistant",
                    "AI-Powered Sales Email Writer"
                ]
            }
        ]
    },
    {
        "marker": "Module 6",
        "title": "Advanced RAG & Enterprise AI Systems",
        "duration": "1 Month",
        "chapters": [
            {
                "title": "Ingestion and Document Processing",
                "topics": [
                    "Scanned PDFs, forms, tables, slides, email",
                    "Layout-aware parsing and OCR pipelines",
                    "Table and figure extraction",
                    "Fixed, recursive and semantic chunking",
                    "Layout-aware and hierarchical chunking",
                    "Late chunking and context preservation",
                    "Metadata design (source, section, date, sensitivity)",
                    "Incremental ingestion and change detection",
                    "Versioning and deletion propagation"
                ]
            },
            {
                "title": "Retrieval Engineering",
                "topics": [
                    "Sparse, dense and hybrid retrieval",
                    "Reciprocal rank fusion",
                    "Metadata filtering with vector search",
                    "Query rewriting, expansion and decomposition",
                    "HyDE and multi-query fusion",
                    "Ambiguous and multi-hop questions",
                    "Cross-encoder and Cohere re-ranking",
                    "Parent-document and sentence-window retrieval",
                    "Contextual retrieval and auto-merging"
                ]
            },
            {
                "title": "Advanced RAG Architectures",
                "topics": [
                    "Knowledge-graph construction from documents",
                    "Community summarization in GraphRAG",
                    "Retrieval as a tool inside agents",
                    "Corrective RAG and retrieval grading",
                    "Self-RAG and fallback paths",
                    "Calibrated refusal when context is missing",
                    "text-to-SQL over warehouses and semantic layers",
                    "Combining structured and unstructured answers",
                    "Retrieval over images, charts and tables",
                    "Long-context models vs. retrieval trade-offs"
                ]
            },
            {
                "title": "Enterprise Retrieval Concerns",
                "topics": [
                    "ACL propagation and document-level security",
                    "Multi-tenancy and namespace isolation",
                    "Row-level security in retrieval results",
                    "PII detection and reversible tokenization",
                    "Data residency and air-gapped deployments",
                    "Source attribution and answer traceability",
                    "Freshness policies and reindexing strategy",
                    "Cost modelling at millions of documents"
                ]
            },
            {
                "title": "RAG Evaluation and Failure Analysis",
                "topics": [
                    "Hit rate, MRR, NDCG",
                    "Context precision and context recall",
                    "Faithfulness, answer relevance, citation accuracy",
                    "Refusal correctness and hallucination rate",
                    "Taxonomy of retrieval, ranking, chunking and synthesis failures",
                    "Systematic tuning and ablation testing",
                    "Tracing a bad answer to its chunk"
                ]
            },
            {
                "title": "Module 6 hands-on labs",
                "topics": [
                    "Hybrid Retrieval Search Engine",
                    "GraphRAG Knowledge System",
                    "RAG Quality Audit Report"
                ]
            }
        ]
    },
    {
        "marker": "Module 7",
        "title": "Agentic AI & Automation",
        "duration": "1.5 Months",
        "chapters": [
            {
                "title": "Understanding Agentic AI and Autonomous Agents",
                "topics": [
                    "LLM applications vs. agent-based systems",
                    "Autonomous decision-making and goal-oriented agents",
                    "Single-agent vs. multi-agent architectures"
                ]
            },
            {
                "title": "Key Components of Agentic AI",
                "topics": [
                    "Agent roles, goals and task decomposition",
                    "Planning, reasoning and execution loops",
                    "Tool calling and external system integration",
                    "Memory types: short-term, long-term and episodic",
                    "Feedback loops and self-reflection",
                    "Failure handling and recovery strategies"
                ]
            },
            {
                "title": "AutoGen",
                "topics": [
                    "Multi-agent conversation design",
                    "Role-based agent collaboration",
                    "Task delegation and message passing",
                    "Use cases for autonomous workflows"
                ]
            },
            {
                "title": "CrewAI",
                "topics": [
                    "Team-based agent orchestration",
                    "Role assignment and hierarchical agents",
                    "Workflow automation using crews"
                ]
            },
            {
                "title": "LangGraph",
                "topics": [
                    "State-based agent workflows",
                    "Directed-graph execution for agents",
                    "Conditional routing and branching logic",
                    "Multi-step planning and execution graphs",
                    "Error handling and retry mechanisms"
                ]
            },
            {
                "title": "MCP (Model Context Protocol) / ACP / A2A",
                "topics": [
                    "MCP fundamentals",
                    "Agent Communication Protocol (ACP)",
                    "Agent-to-Agent (A2A) interaction patterns",
                    "Context sharing across distributed agents",
                    "Secure context exchange between models",
                    "Enterprise interoperability standards for agents"
                ]
            },
            {
                "title": "No-Code / Low-Code AI Agent Basics",
                "topics": [
                    "Build AI agents with drag-and-drop workflow builders",
                    "Automate tasks, approvals and decision flows without coding",
                    "Evaluate feasibility, cost and business ROI of AI agents",
                    "Work confidently with tech teams to scale AI faster"
                ]
            },
            {
                "title": "Ethics and Safety in Agentic AI",
                "topics": [
                    "Autonomous agent risk assessment",
                    "Bias, hallucination and decision transparency",
                    "Human-in-the-loop control mechanisms",
                    "Compliance and Responsible AI guidelines",
                    "Input and output validation",
                    "Policy enforcement and rule-based constraints",
                    "Monitoring agent actions in production"
                ]
            },
            {
                "title": "AWS Bedrock",
                "topics": [
                    "Foundation models available in Bedrock",
                    "Building agents with Bedrock APIs",
                    "Tool invocation and workflow automation",
                    "Security, IAM and enterprise controls",
                    "Integrating Bedrock with AWS services"
                ]
            },
            {
                "title": "Voice and Real-Time Agents",
                "topics": [
                    "Streaming speech-to-text, LLM and text-to-speech pipelines",
                    "LiveKit / Pipecat, WebRTC and telephony (SIP) integration",
                    "Turn-taking, barge-in and voice-to-voice latency budgets",
                    "Warm handover to human agents with call summaries"
                ]
            },
            {
                "title": "Module 7 hands-on labs",
                "topics": [
                    "AI Data Analyst Agent",
                    "MCP Coding Assistant & Debugger",
                    "LLM Safety Guardrail Engine"
                ]
            }
        ]
    },
    {
        "marker": "Module 8",
        "title": "Cloud, Deployment, LLMOps & AIOps",
        "duration": "1.5 Months",
        "chapters": [
            {
                "title": "Linux, Networking and Cloud Foundations",
                "topics": [
                    "Shell, processes, systemd services and permissions",
                    "Logs, disk, memory and network troubleshooting",
                    "SSH, bastion hosts and secure remote access",
                    "DNS, TLS certificates and HTTPS termination",
                    "Reverse proxies, load balancers and Nginx",
                    "VPCs, subnets, private endpoints, VPN and peering",
                    "Compute (VMs, containers, serverless, GPUs)",
                    "Networking (VPCs, load balancers, private endpoints)",
                    "Storage tiers and lifecycle policies",
                    "IAM roles, service accounts, least privilege",
                    "Cost model of AI workloads",
                    "AI services across AWS, Azure and GCP"
                ]
            },
            {
                "title": "Containers and Kubernetes",
                "topics": [
                    "Multi-stage Docker builds and slim images",
                    "GPU base images and runtime configuration",
                    "Pods, deployments, services and ingress",
                    "ConfigMaps, secrets and Helm charts",
                    "Autoscaling and scale-to-zero for GPUs"
                ]
            },
            {
                "title": "Infrastructure as Code and GitOps",
                "topics": [
                    "Modules, state, workspaces and remote backends",
                    "Reproducible environments: dev, staging, production",
                    "Policy as code and drift detection",
                    "Argo CD / Flux for GitOps delivery",
                    "Ansible for VM and on-prem configuration",
                    "Secrets with Vault and External Secrets"
                ]
            },
            {
                "title": "CI/CD and Release Engineering",
                "topics": [
                    "GitHub Actions, GitLab CI and Azure DevOps",
                    "Build, test, scan, eval and deploy stages",
                    "Artifact registries and signed container images",
                    "Blue-green, canary and shadow rollouts",
                    "Feature flags and progressive delivery",
                    "Zero-downtime database migrations and automated rollback"
                ]
            },
            {
                "title": "Deployment Targets",
                "topics": [
                    "Serverless: AWS Lambda, Cloud Run, Azure Functions",
                    "Managed AI: Bedrock, Azure OpenAI, Vertex AI",
                    "Kubernetes on EKS, AKS and GKE",
                    "Deploying into the client's own cloud account (BYOC)",
                    "On-prem, VPC-isolated and air-gapped installs",
                    "Edge and CDN delivery for client-facing apps"
                ]
            },
            {
                "title": "Serving and Performance",
                "topics": [
                    "vLLM, Ray Serve and Triton basics",
                    "Batching, KV caching, speculative decoding",
                    "GPU sizing and memory calculations",
                    "Latency budgets and model routing",
                    "Semantic and prompt caching for cost",
                    "Load testing and bottleneck discovery",
                    "Fallback chains across model providers"
                ]
            },
            {
                "title": "LLMOps",
                "topics": [
                    "Prompt, model and configuration versioning",
                    "Eval gates blocking failed deployments",
                    "Distributed tracing across LLM calls",
                    "Token, cost and latency telemetry",
                    "Quality, embedding and data-drift monitoring",
                    "Capturing user feedback and annotations",
                    "Curating datasets from production traces",
                    "Incident response for probabilistic systems"
                ]
            },
            {
                "title": "AIOps and Platform Operations",
                "topics": [
                    "Log intelligence and anomaly detection",
                    "Root-cause analysis assistants",
                    "Runbook automation and alert reduction",
                    "Cost attribution, quotas and per-tenant metering",
                    "Right-sizing GPUs and scale-to-zero",
                    "Budget alerts and cost reviews with the client",
                    "Security operations and key rotation",
                    "Runbooks the client team can operate"
                ]
            },
            {
                "title": "Module 8 hands-on labs",
                "topics": [
                    "Production AI Service Deployment",
                    "Eval-Gated Deployment Pipeline",
                    "One Service, Three Clouds"
                ]
            }
        ]
    },
    {
        "marker": "Module 9",
        "title": "Security, Reliability, Testing & DR",
        "duration": "1 Month",
        "chapters": [
            {
                "title": "Application and Cloud Security",
                "topics": [
                    "OWASP Top 10 and API Security Top 10",
                    "Threat modelling with STRIDE",
                    "Encryption at rest and in transit, KMS and mTLS",
                    "SAST, DAST and dependency scanning (Semgrep, ZAP, Trivy)",
                    "SBOMs, image signing and SLSA basics",
                    "Network policies, WAF and least-privilege IAM",
                    "SOC 2, ISO 27001 and DPDP control mapping",
                    "Answering client security questionnaires",
                    "Audit logging and evidence collection"
                ]
            },
            {
                "title": "AI and LLM Security",
                "topics": [
                    "OWASP Top 10 for LLM Applications",
                    "Direct and indirect prompt injection, jailbreaks",
                    "Data exfiltration through tools and retrieval",
                    "Tool permission scoping and agent sandboxing",
                    "Output handling, PII / PHI redaction and DLP",
                    "Red-teaming with garak, PyRIT and promptfoo"
                ]
            },
            {
                "title": "Testing AI Systems at Scale",
                "topics": [
                    "Eval suites as tests: golden datasets and regression gates",
                    "Calibrating LLM-as-judge against human labels",
                    "Load and stress testing with k6 and Locust",
                    "Chaos engineering: fault injection and provider outages",
                    "Security tests in CI and user-acceptance testing"
                ]
            },
            {
                "title": "Reliability Engineering",
                "topics": [
                    "SLIs, SLOs and error budgets",
                    "Timeouts, retries, circuit breakers and bulkheads",
                    "Rate limiting, back-pressure and queue-based load levelling",
                    "Graceful degradation, model fallback and kill switches",
                    "Capacity planning and autoscaling policies",
                    "On-call, incident command and blameless postmortems"
                ]
            },
            {
                "title": "Backup, High Availability and Disaster Recovery",
                "topics": [
                    "Agreeing RTO and RPO with the business",
                    "Backups for databases, vector indexes, object storage and models",
                    "Multi-AZ and multi-region designs",
                    "Backup-restore, pilot light, warm standby, active-active",
                    "DNS failover and regional failover runbooks",
                    "Game days, DR drills and business-continuity reporting"
                ]
            },
            {
                "title": "Module 9 hands-on labs",
                "topics": [
                    "LLM App Threat Model & Pentest",
                    "Load & Chaos Test Harness",
                    "Backup & Restore Drill"
                ]
            }
        ]
    },
    {
        "marker": "Module 10",
        "title": "AI System Design & Enterprise Architecture",
        "duration": "2 Weeks",
        "chapters": [
            {
                "title": "AI System Design Framework",
                "topics": [
                    "Requirements, constraints and non-functional targets",
                    "Capacity estimation for tokens and GPUs",
                    "Trade-off analysis and failure-mode mapping",
                    "Caching, queueing and asynchronous design"
                ]
            },
            {
                "title": "Reference Architectures",
                "topics": [
                    "Conversational assistant and enterprise search",
                    "Document processing and agentic workflow systems",
                    "Embedded copilots inside existing products",
                    "Multi-model routing and cascade architectures"
                ]
            },
            {
                "title": "Enterprise Landscape Integration",
                "topics": [
                    "ERP, CRM, ITSM and warehouse touchpoints",
                    "API gateways, event backbones and iPaaS",
                    "Identity federation and zero-trust boundaries",
                    "Data architecture: lakehouse, embeddings, semantic layers"
                ]
            },
            {
                "title": "Governance and Compliance",
                "topics": [
                    "Model registry, AI inventory and approval workflows",
                    "EU AI Act, DPDP and sector regulations",
                    "On-prem, sovereign and air-gapped options",
                    "Build vs. buy and vendor lock-in analysis"
                ]
            },
            {
                "title": "Architecture Deliverables",
                "topics": [
                    "C4 diagrams, sequence flows and ADRs",
                    "Solution design documents for architecture review",
                    "Three-year TCO and phased migration roadmap",
                    "Defending design trade-offs under challenge"
                ]
            },
            {
                "title": "Module 10 hands-on labs",
                "topics": [
                    "Enterprise AI Solution Design Document",
                    "AI Architecture Review & Remediation"
                ]
            }
        ]
    },
    {
        "marker": "Module 11",
        "title": "FDE / Client Solution Engineering",
        "duration": "1 Month",
        "chapters": [
            {
                "title": "Discovery and Scoping",
                "topics": [
                    "Economic buyer, champion, blocker, end user",
                    "Reading organizational incentives and politics",
                    "Question frameworks that surface real constraints",
                    "Process mapping and automatable-slice identification",
                    "Data readiness and system access assessment",
                    "Pilot scope vs. phase-two scope",
                    "Effort estimation and pricing awareness",
                    "Writing proposals and statements of work"
                ]
            },
            {
                "title": "Prototyping and Demos",
                "topics": [
                    "Building a credible demo within days",
                    "Deciding what to fake and what to build",
                    "Prototype stacks (Streamlit, Gradio, Next.js)",
                    "Narrative structure for technical demos",
                    "Recovering gracefully from live failures",
                    "Handling hostile and sceptical questions"
                ]
            },
            {
                "title": "Delivery Inside Client Environments",
                "topics": [
                    "Network restrictions, VPNs and access delays",
                    "Security review and procurement",
                    "Working within client CI and review rules",
                    "Pilot design with baselines and thresholds",
                    "Scope creep, change requests and escalation",
                    "Communicating probabilistic system behaviour"
                ]
            },
            {
                "title": "Adoption, Enablement and Expansion",
                "topics": [
                    "Change management for AI-assisted workflows",
                    "Training client teams and documenting runbooks",
                    "Measuring business impact, not model metrics",
                    "Support models, SLAs and escalation paths",
                    "Productising a bespoke build for reuse",
                    "Finding and scoping the second use case"
                ]
            },
            {
                "title": "Module 11 hands-on labs",
                "topics": [
                    "Client Discovery and Solution Brief",
                    "Forty-Eight Hour Prototype Sprint",
                    "Pilot Impact and Handover Package"
                ]
            }
        ]
    },
    {
        "marker": "Optional",
        "title": "DSA & Problem Solving (Optional)",
        "duration": "2 Months",
        "chapters": [
            {
                "title": "Foundations and Linear Structures",
                "topics": [
                    "Complexity analysis and problem-solving frameworks",
                    "Arrays, strings, two pointers",
                    "Sliding window and prefix sums",
                    "Hashing, sets and frequency counting"
                ]
            },
            {
                "title": "Stacks, Queues and Linked Lists",
                "topics": [
                    "stack/queue implementation patterns",
                    "Monotonic stack and deque",
                    "Linked-list traversal, reversal and cycle detection",
                    "Fast and slow pointers"
                ]
            },
            {
                "title": "Trees, Heaps and Tries",
                "topics": [
                    "Binary-tree traversal and recursion",
                    "BSTs and balancing basics",
                    "Heaps for top-K and scheduling",
                    "Tries for prefix search and autocomplete"
                ]
            },
            {
                "title": "Graphs and Advanced Techniques",
                "topics": [
                    "BFS, DFS, connected components",
                    "Shortest path, topological sort, union-find",
                    "Recursion, backtracking, divide and conquer",
                    "Dynamic programming patterns",
                    "Greedy and interval scheduling",
                    "Binary search on the answer space"
                ]
            },
            {
                "title": "Interview Simulation",
                "topics": [
                    "Timed contests and pattern drills",
                    "Low-level design and OOP rounds",
                    "Whiteboard communication and edge cases",
                    "Mock DSA screens with structured feedback"
                ]
            },
            {
                "title": "How the track runs",
                "topics": [
                    "Weekend sessions (in parallel with Term 3)",
                    "Weekly timed pattern drills",
                    "Mock DSA screens with mentor feedback"
                ]
            }
        ]
    },
    {
        "marker": "Module 12",
        "title": "Specialization Track",
        "duration": "3 Weeks",
        "chapters": [
            {
                "title": "Track A: Software & SaaS",
                "topics": [
                    "AI inside SaaS products",
                    "Developer-facing agents",
                    "Workflow automation",
                    "Multi-tenant AI operations",
                    "Lab: Multi-Tenant SaaS Copilot",
                    "Lab: Developer Agent for Code Migration",
                    "Track project: Multi-Tenant Product Copilot"
                ]
            },
            {
                "title": "Track B: Data & Analytics",
                "topics": [
                    "Modern data stack",
                    "Text-to-SQL engineering",
                    "Conversational BI",
                    "AI data agents and quality",
                    "Lab: Natural Language Analytics Platform",
                    "Lab: Metric Anomaly Investigation Agent",
                    "Track project: Conversational Analytics Platform"
                ]
            },
            {
                "title": "Track C: Cloud & Enterprise",
                "topics": [
                    "Cloud landing zones",
                    "Legacy modernization with AI",
                    "Sovereign AI infrastructure",
                    "Platform engineering",
                    "Lab: Self-Service Enterprise AI Platform",
                    "Lab: Private RAG for Air-Gapped Environment",
                    "Track project: Private AI Platform"
                ]
            }
        ]
    },
    {
        "marker": "Capstone",
        "title": "Capstone Project + Demo Day",
        "duration": "3 Weeks",
        "chapters": [
            {
                "title": "Choose 1 of 5 industry briefs",
                "topics": [
                    "Insurance: Autonomous Claims Processing",
                    "Healthcare: Clinical Documentation Assistant",
                    "Manufacturing: Supply Chain Control Tower",
                    "Public Sector: Multilingual Citizen Assistant",
                    "Energy & Utilities: Grid Outage Response Copilot"
                ]
            },
            {
                "title": "How the capstone runs",
                "topics": [
                    "Discover",
                    "Design",
                    "Build",
                    "Secure",
                    "Go-live",
                    "Demo Day"
                ]
            },
            {
                "title": "How Demo Day is scored",
                "topics": [
                    "Business outcome 25%",
                    "Engineering quality 25%",
                    "Security & reliability 20%",
                    "Client handling 15%",
                    "Demo & defence 15%"
                ]
            }
        ]
    }
];
