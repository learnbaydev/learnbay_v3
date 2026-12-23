/**
 * FDE Career Transition Program (10 months): the syllabus. Follows the program brochure, pp. 26-57 (client projects
 * pp. 17-19, capstone weeks p. 58, interview rounds p. 64). Induction stays first: components/fde-v4/syllabus.ts
 * folds it into the module after it.
 */
const weeksOf = (n) => `${n} ${n === 1 ? "Week" : "Weeks"}`;
/** Phase 1 module: two projects each */
const F = (n, name, weeks, when, intro, learn, build) => ({
    title: `Module F${n} - ${name}`,
    duration: `${weeksOf(weeks)} · Phase 1, ${when}`,
    subtitle: intro,
    chapters: [
        { title: "What you learn", topics: learn },
        { title: "You build, 2 projects", topics: build },
    ],
});
/** FDE track module: one build each; `ends` is the client project that closes the term */
const M = (n, name, weeks, term, when, intro, learn, build, ends) => ({
    title: `Module ${String(n).padStart(2, "0")} - ${name}`,
    duration: `${weeksOf(weeks)} · Term ${term}, ${when}`,
    subtitle: intro,
    chapters: [
        { title: "What you learn", topics: learn },
        { title: "You build", topics: [build] },
        ...(ends ? [{ title: `Term ${term} ends with a client project`, topics: [ends] }] : []),
    ],
});
export const FDE10_SYLLABUS = {
    h2: "Forward Deployed Engineer Course Syllabus: 22 Modules in 2 Phases",
    sub: "Build your foundations in weeks 1-17, then take the FDE track, five terms from week 18 to week 49.",
    prerequisite: "Who it is for: people new to coding. No coding background is needed, as you write your first line of Python in week 1.",
    modules: [
        /* ---------- Phase 1: Foundations, weeks 1-17 (pp. 27-33) ---------- */
        {
            title: "Induction and Orientation",
            duration: "3 Days",
            subtitle: "The start of Phase 1, before your first module.",
            chapters: [
                {
                    title: "Induction and Orientation (3 days)",
                    topics: ["Opens Phase 1, your foundations: by the end of the phase you can write Python, build a secure API, build GenAI apps and AI agents, and sketch a system design"],
                },
            ],
        },
        F(1, "Python for AI, from Zero", 4, "Weeks 1-4", "No coding background needed. You write your first line of Python in week 1, and finish able to clean data and call an AI model from your own code.", [
            "Python basics: variables, data types, strings, lists, tuples, sets and dictionaries",
            "Logic, loops and functions: if/elif/else, for and while loops, functions, arguments and lambdas",
            "Files, errors and OOP: text, CSV and JSON files; regex; try/except; classes and objects",
            "Data with NumPy and pandas: arrays, DataFrames, cleaning, grouping, and charts with Matplotlib and Seaborn",
            "Your first AI calls: API clients, async, LLM SDK basics (chat completions, streaming, structured outputs with Pydantic)",
            "Code quality: testing with pytest, linting with ruff, type checks with mypy",
        ], [
            "Client Data Cleanup Script: clean and validate a messy client export, with tests. Tools: Python, pandas, pytest",
            "Bulk LLM Enrichment Engine: send thousands of records to an LLM and get structured, validated answers back. Tools: Python, LLM SDK, Pydantic",
        ]),
        F(2, "Software Engineering for FDE", 3, "Weeks 5-7", "The everyday work of a software engineer: version control, databases, APIs and secure login. This is what the FDE track assumes you know.", [
            "Git and engineering workflow: commits, branches, pull requests and code review",
            "Data modelling and SQL: tables, keys, joins, indexes and query performance; SQLAlchemy",
            "NoSQL and search stores: MongoDB, Redis and Elasticsearch, and when to use each",
            "APIs with FastAPI: HTTP and REST design, FastAPI, streaming responses and WebSockets",
            "Login and access: JWT, OAuth, SSO and role-based access; keeping each customer's data apart",
            "Connecting systems: webhooks, queues and background jobs with Celery; packaging with Docker",
        ], [
            "Customer 360 Query Layer: one API that answers questions across a client's customer data. Tools: SQL, FastAPI, PostgreSQL",
            "Streaming Chat Backend Service: a backend that streams AI answers to users, with login. Tools: FastAPI, WebSockets, Redis, Docker",
        ]),
        F(3, "Foundation for AI: ML, Deep Learning and NLP", 2, "Weeks 8-9", "How machines learn from data, and the ideas that large language models are built on.", [
            "Machine learning basics: supervised and unsupervised learning; training, validation and test sets; overfitting",
            "Regression and classification: predict numbers and categories; RMSE, precision, recall, F1 and ROC-AUC",
            "Deep learning: perceptrons, backpropagation and the attention mechanism",
            "Working with text: TF-IDF, Word2Vec, named entity recognition and topic modelling",
            "Transformers and BERT: encoders, decoders, self-attention, and where BERT is used",
        ], [
            "Loan Approval Prediction: predict loan approvals from applicant data. Tools: scikit-learn, pandas",
            "Sentiment Analysis Using BERT: turn sentences into vectors and classify sentiment. Tools: BERT, Python",
        ]),
        F(4, "Generative AI and LLM Engineering", 3, "Weeks 10-12", "How LLMs work, how to get reliable answers from them, and how to build apps on top of them.", [
            "LLMs for builders: GPT, Llama, Claude and open models; tokens, context windows, temperature; cost and latency",
            "Prompt engineering: zero-shot, few-shot and chain-of-thought prompts; templates; testing prompts",
            "Hugging Face and fine-tuning: pre-trained models and pipelines; fine-tuning with LoRA and QLoRA",
            "RAG and vector databases: embeddings, chunking and similarity search with FAISS, Pinecone, ChromaDB and Qdrant",
            "LangChain and LlamaIndex: chains, output parsers, tool calling and document loaders",
            "Images and enterprise models: GANs, VAEs, Stable Diffusion and Flux; Azure OpenAI for enterprise apps",
        ], [
            "HR Policy RAG Query Bot: answers staff questions from company policies, with sources. Tools: LangChain, Vector DB, RAGAS",
            "Enterprise Document Assistant: secure document Q&A on Azure OpenAI. Tools: Azure OpenAI, LangChain",
        ]),
        F(5, "Agentic AI and Automation", 3, "Weeks 13-15", "AI that plans, uses tools and works with other agents to finish a task, not just answer a question.", [
            "How agents work: goals, planning, tool calling, memory, reflection and recovering from failures",
            "Multi-agent frameworks: AutoGen for agent conversations; CrewAI for agent teams",
            "LangGraph: state-based workflows, branching, retries and human approval steps",
            "MCP, ACP and A2A: standard ways for agents to reach tools and talk to each other",
            "No-code agents and AWS Bedrock: workflow agents in n8n; building agents on AWS Bedrock",
            "Safety for agents: guardrails, human-in-the-loop approval and monitoring",
        ], [
            "AI Data Analyst Agent: turns business questions into SQL and answers them. Tools: LangGraph, SQL",
            "MCP Coding Assistant and Debugger: reads code, runs tests and suggests fixes through MCP. Tools: MCP SDK, AutoGen",
        ]),
        F(6, "System Design and Cloud Foundations", 2, "Weeks 16-17", "How large systems stay fast and reliable, and the cloud they run on. Your first step into AI system design.", [
            "How big systems work: clients and servers, load balancers, scaling up and scaling out",
            "Data at scale: SQL or NoSQL, caching with Redis, replication and sharding",
            "Asynchronous systems: queues, events and background workers; designing for failure",
            "Cloud basics: compute, storage, networking and IAM on AWS and Azure; serverless; costs",
            "Designing for AI: tokens, latency, GPU cost and rate limits, and what changes when the system has an LLM inside",
            "Writing a design: requirements, a diagram, trade-offs, and presenting your design",
        ], [
            "Design Document, a Document Q&A Service: design a service for 10,000 users, with a diagram, data flow, cost and trade-offs. Tools: draw.io, C4",
            "Deploy Your API to the Cloud: put your F2 backend live on AWS or Azure, with a container and logs. Tools: Docker, AWS / Azure",
        ]),
        /* ---------- Phase 2, Term 1: FDE Essentials, weeks 18-23 (pp. 35-39) ---------- */
        M(1, "Python for FDEs", 2, 1, "Weeks 18-19", "Phase 1 taught you Python. This module makes your Python production-grade for AI work, and teaches you to handle the messy data every client hands you.", [
            "Production Python: type hints, async and await, Pydantic models, packaging and testing with pytest",
            "Data handling: pandas, SQL and PostgreSQL, joins and window functions",
            "Messy client data: CSVs, Excel, PDFs and legacy database exports; cleaning and validation",
            "AI-assisted engineering: Claude Code and Cursor in a real workflow, and reviewing AI-written code",
            "Git and code review: branching, pull requests and reviews on a shared client codebase",
        ], "Client data onboarding pipeline: take a client's legacy export (CSVs, PDFs and a database dump), clean it, validate it and load it into PostgreSQL, with tests. Tools: Python, pandas, PostgreSQL, pytest, Claude Code"),
        M(2, "Backend for AI Products", 2, 1, "Weeks 20-21", "Every AI feature sits behind an API. You build the backend an AI product needs: fast, secure and wired into the client's systems.", [
            "APIs for AI: FastAPI, REST and WebSockets, streaming responses and background jobs",
            "Data and state: PostgreSQL, Redis caching and queues with Celery",
            "Auth and access: OAuth2, JWT, SSO with Azure AD and Okta, role-based access",
            "Enterprise integration: webhooks, CRM and ERP APIs, rate limits, retries and idempotency",
            "Testing and API docs: API and contract tests, and OpenAPI docs a client team can use",
        ], "Secure API over client data: a FastAPI service that streams answers, enforces roles through SSO and syncs with a client's CRM through webhooks. Tools: FastAPI, PostgreSQL, Redis, Celery, Docker"),
        M(3, "Frontend and AI Product Design", 1, 1, "Week 22", "Clients judge AI by what they see. You learn to put a clean, trustworthy interface in front of your system, fast.", [
            "React and Next.js basics: components, state, calling your API and deploying the app",
            "Fast demo UIs: Streamlit and Gradio, for a working demo in an afternoon",
            "Chat and streaming UX: token streaming, citations, loading and error states",
            "UX for AI: showing confidence, human approval steps, feedback buttons and Figma basics",
            "Analytics in the UI: tracking what users ask, click and approve, to improve the product",
        ], "Demo-ready AI interface: a Next.js front end with streaming chat, citations and an approval step, built in a day for a client demo. Tools: React, Next.js, Streamlit, Figma"),
        M(4, "AI Foundations and the FDE Way", 1, 1, "Week 23", "Learn how LLMs behave, and what a client actually needs, before you build for one.", [
            "How LLMs work: tokens, embeddings, context windows and temperature; transformers in plain terms",
            "ML essentials for engineers: classification, evaluation metrics, overfitting, and when ML beats an LLM",
            "Prompting and structured output: prompt anatomy, few-shot examples, JSON schemas and output validation",
            "The FDE way: discovery interviews, problem framing, success metrics and a one-page scope",
            "Responsible AI basics: bias, privacy, and where not to use AI at all",
        ], "AI opportunity brief: interview a stakeholder, frame the problem and turn it into a scoped, costed AI use case with success metrics. Tools: OpenAI, Claude, Hugging Face, Jupyter", "DeskPilot (SaaS): a support app with SSO and AI answers that cite their sources. The twist: the client's login is Azure AD, not Google, so you rework the auth."),
        /* ---------- Term 2: Generative AI, weeks 24-29 (pp. 40-44) ---------- */
        M(5, "LLM Engineering", 2, 2, "Weeks 24-25", "This is where you build with models the way an engineer does: through APIs, tools and measured trade-offs, not guesswork.", [
            "Model APIs and open models: OpenAI, Claude, Gemini and Llama; running models locally with Ollama",
            "Function calling and context engineering: tool schemas, context assembly, memory and prompt caching",
            "Choosing a model: quality, cost and latency trade-offs, and routing between models",
            "Guardrails and first evals: input and output validation, golden datasets and LLM-as-judge",
            "Cost and latency engineering: streaming, batching, caching and token budgets per request",
        ], "Model shoot-out report: compare three models on a client's real use case for quality, cost and latency, and recommend one with evidence. Tools: OpenAI, Claude, Gemini, Llama, Ollama"),
        M(6, "RAG and Enterprise Knowledge", 2, 2, "Weeks 26-27", "Most client work starts with their documents. You build retrieval that holds up on messy files, strict permissions and real scale.", [
            "Ingestion: scanned PDFs, tables and slides, OCR, chunking strategies and metadata",
            "Retrieval engineering: hybrid search, re-ranking, query rewriting and HyDE",
            "Advanced RAG: GraphRAG, corrective RAG, text-to-SQL and retrieval as an agent tool",
            "Enterprise concerns: permission-aware retrieval, multi-tenancy, PII and RAG evals",
            "Production RAG: incremental indexing, freshness, caching and retrieval monitoring",
        ], "Permission-aware policy assistant: answers employee questions from policy documents, with citations, and only from documents each role is allowed to see. Tools: pgvector, Qdrant, LlamaIndex, RAGAS"),
        M(7, "Voice and Multimodal AI", 1, 2, "Week 28", "Many Indian businesses serve customers on the phone, in many languages. You learn to build voice agents, and to read documents and images.", [
            "Speech pipelines: speech-to-text, text-to-speech and realtime streaming voice",
            "Latency budgets: turn-taking, interruptions and response-time budgets",
            "Indian languages: Hindi, Tamil and code-mixed speech, with Sarvam AI and open models",
            "Vision: vision models for documents, forms and images",
            "Voice agent design: call flows, fallbacks, handoff to a human and call records",
        ], "Bilingual voice bot: a voice bot that answers account questions in Hindi and English, and hands off to a human when it should. Tools: Whisper, LiveKit, Sarvam AI, ElevenLabs"),
        M(8, "Fine-Tuning and Small Models", 1, 2, "Week 29", "Sometimes the cheapest, safest answer is a small model you control. You learn when to fine-tune, how, and how to prove it was worth it.", [
            "Fine-tune or retrieve: choosing between prompting, RAG and fine-tuning",
            "LoRA and QLoRA: dataset preparation, training on one GPU and evaluation",
            "Distillation and quantisation: making models smaller and faster",
            "Serving open models: vLLM, batching, GPU sizing and cost per request",
            "Evaluating a fine-tune: before-and-after evals, regression checks and when to stop",
        ], "Small model vs large model: fine-tune a small open model for a client task and show, with numbers, where it beats a large API model on cost. Tools: Hugging Face, Unsloth, vLLM", "VaaniOS (BFSI): a multilingual voice agent for a retail bank, in Hindi, Tamil, English or a mix. The twist: the bank's rules say hide personal details and record every call."),
        /* ---------- Term 3: Agentic AI, weeks 30-35 (pp. 45-48) ---------- */
        M(9, "AI Agents", 2, 3, "Weeks 30-31", "Clients don't want a chatbot. They want work done. You build agents that plan, call tools and act, with a human in control.", [
            "Agent building blocks: tool use, planning loops, memory and state",
            "LangGraph: state machines, conditional routing, retries and checkpoints",
            "Multi-agent teams: role-based agents with CrewAI and the OpenAI Agents SDK",
            "Human in the loop: approval before risky actions, escalation and audit trails",
            "Agent design patterns: ReAct, plan-and-execute, reflection and supervisor agents",
        ], "AI data analyst agent: connects to a database, answers business questions with generated SQL and charts, and asks before running anything costly. Tools: LangGraph, CrewAI, OpenAI Agents SDK"),
        M(10, "MCP and Enterprise Integration", 2, 3, "Weeks 32-33", "An agent is only as useful as the systems it can reach. You connect agents to the tools a company already runs on.", [
            "Model Context Protocol (MCP): build MCP servers and clients, with auth and scopes",
            "Agent-to-agent: A2A patterns and secure context exchange",
            "Agents in business systems: CRMs, ticketing tools, ERPs and browser agents",
            "Enterprise agent platforms: Copilot Studio, Bedrock Agents, Vertex AI and n8n",
            "Security for integrations: OAuth scopes, secrets, audit logs and least-privilege tools",
        ], "MCP server for internal tools: exposes a client's ticketing and CRM systems to agents through MCP, with per-user permissions and logs. Tools: MCP, n8n, Copilot Studio, Bedrock Agents, Vertex AI"),
        M(11, "Agent Reliability", 2, 3, "Weeks 34-35", "An agent that works nine times out of ten can't go live. You learn to test, trace and defend agents before a client depends on them.", [
            "Agent evals: trajectory checks, tool-call accuracy and task success rates",
            "Tracing and recovery: step-by-step traces, retries, fallbacks and timeouts",
            "Cost control: cost per task, token budgets and caching",
            "Security: prompt injection defence, red-teaming and the OWASP Top 10 for LLM apps",
            "Production readiness: load tests, rate limits, rollbacks and a go-live checklist",
        ], "Release-blocking eval suite: an eval suite in CI that catches a broken agent and blocks the release before it reaches users. Tools: LangSmith, Langfuse, DeepEval, Promptfoo", "ShelfSense (Retail): agents that answer questions over sales data and draft reorders for approval. The twist: in week two, a second warehouse system arrives."),
        /* ---------- Term 4: Deploy and Enterprise AI, weeks 36-43 (pp. 49-54) ---------- */
        M(12, "Cloud, MLOps and LLMOps", 3, 4, "Weeks 36-38", "A demo isn't a deployment. You ship AI to production on the cloud your client uses, and release it only when the evals pass.", [
            "Containers and infrastructure: Docker, Kubernetes, Helm and Terraform",
            "Deploy on three clouds: AWS Bedrock, Azure AI Foundry and Google Vertex AI",
            "LLMOps: prompt and model versioning, eval-gated CI/CD, canary releases and rollback",
            "Serving at scale: caching, model routing, token budgets and GPU autoscaling",
            "Release safety: feature flags, shadow traffic and A/B tests for prompts and models",
        ], "Eval-gated deployment pipeline: a pipeline that blocks promotion when evals fail, rolls out through a canary and rolls back on its own. Tools: Bedrock, Azure AI Foundry, Vertex AI, Kubernetes, GitHub Actions"),
        M(13, "AIOps and Observability", 1, 4, "Week 39", "Once it's live, you own it. You learn to watch quality, cost and drift, and to fix problems before the client notices.", [
            "Observability: tracing with OpenTelemetry and Langfuse; logs and metrics",
            "Dashboards: quality, drift, latency and cost per user",
            "Reliability: SLOs, alerts, on-call and incident response",
            "AIOps: agents that triage alerts and find root causes",
            "Feedback loops: user feedback, error analysis and turning incidents into evals",
        ], "On-call dashboard and runbook: dashboards, alerts and an incident runbook for a live AI service, tested in a simulated outage. Tools: OpenTelemetry, Grafana, Prometheus, Langfuse"),
        M(14, "AI Governance and Security", 1, 4, "Week 40", "Enterprises say no to AI that can't pass a security review. You learn to build it so they can say yes.", [
            "Data protection: PII masking, data residency, private VPC and air-gapped deployment",
            "Regulation: India's DPDP Act, GDPR and the EU AI Act",
            "Standards: ISO 42001, NIST AI RMF, model cards and audit logs",
            "Guardrails: policy enforcement, content filters and access controls",
            "Responsible AI reviews: bias testing, red-team reports and sign-off with legal and security",
        ], "Governance pack: a security and compliance pack for an AI system (data flows, risks, controls and an audit trail), ready for a client review. Tools: Presidio, Guardrails AI, NeMo Guardrails"),
        M(15, "AI System Design and Enterprise Architecture", 2, 4, "Weeks 41-42", "An FDE designs the whole system, not one service. You learn to size it, draw it, cost it and defend it to a CTO.", [
            "AI system design: capacity for tokens and GPUs, latency and failure modes",
            "Reference architectures: assistants, enterprise search, document processing and agent workflows",
            "Enterprise landscape: ERP, CRM and ITSM integration, identity and data platforms",
            "Architecture deliverables: C4 diagrams, decision records, build or buy, and a three-year cost model",
            "Design reviews: presenting trade-offs and defending your choices to a CTO panel",
        ], "A solution design you defend: a full architecture, security model and rollout plan for an enterprise AI assistant, defended to a CTO panel. Tools: C4, Structurizr, draw.io"),
        M(16, "FDE Client Engineering", 1, 4, "Week 43", "This is what makes you an FDE, not just an AI engineer: scoping the work, selling it, delivering it and getting it adopted.", [
            "Scoping and pricing: statements of work, estimates and pilot scope",
            "The business case: ROI models and executive demos",
            "Delivery inside the client: security reviews, access delays, scope creep and UAT",
            "Adoption and handover: change management, training, runbooks and the second use case",
            "Field feedback: turning lessons from the field into product requests and reusable assets",
        ], "Proposal, demo and handover: a costed proposal, a live executive demo and a full handover pack for one client engagement. Tools: SOW, ROI model, Runbook", "CareScribe (Healthcare): a clinical notes assistant inside the hospital's cloud that hides patient details and logs every action. The twist: no patient data may leave the hospital's network."),
        /* ---------- Term 5: Client Delivery, weeks 44-49 (pp. 55-58, 64) ---------- */
        {
            title: "Term 5 - Client Delivery",
            duration: "6 Weeks · Term 5, Weeks 44-49",
            subtitle: "No new theory. You work for clients in your chosen industry, and get ready for interviews.",
            chapters: [
                {
                    title: "Industry elective (Weeks 44-45): choose one",
                    topics: [
                        "A. BFSI: KYC, fraud, credit and claims workflows; RBI and IRDAI data rules. Capstone: a claims triage agent for an insurer",
                        "B. Retail and E-commerce: catalogue, search, pricing and supply chain data. Capstone: a shopping assistant that knows live stock",
                        "C. SaaS and Software: AI inside a software product that many customers use. Capstone: an in-app copilot with usage billing",
                        "D. Healthcare: clinical data, consent, ABDM and patient privacy. Capstone: a discharge summary assistant for a hospital",
                        "E. Manufacturing: sensor data, maintenance logs, SOPs and safety. Capstone: a maintenance agent that reads alarms and manuals",
                    ],
                },
                {
                    title: "Capstone and AI Co-Lab (Weeks 44-48)",
                    topics: [
                        "Two live briefs, built in parallel: your capstone and your AI Co-Lab client project",
                        "Your capstone: an unseen brief from your industry, built from discovery to handover",
                        "Capstone week by week: Week 45 get the brief, Week 46 design review, Week 47 build and test, Week 48 the requirements change",
                        "AI Co-Lab: a real problem from a partner AI startup, solved in a small team",
                    ],
                },
                {
                    title: "Interviews and Client Room defence (Weeks 47-49)",
                    topics: [
                        "Mock interviews with industry experts, in the FDE format: coding, AI system design, a client scenario and a project deep-dive",
                        "Week 49, Client Room defence: you present your capstone live to a panel, scored on problem, design, testing, security, demo and handover",
                    ],
                },
                {
                    title: "You leave with",
                    topics: ["A deployed capstone in your industry", "Your own project, live", "AI Co-Lab dual certificate", "5+ mock interviews and an ATS-ready resume"],
                },
            ],
        },
        /* ---------- Optional module (p. 34) ---------- */
        {
            title: "Optional - DSA and Problem Solving",
            duration: "8 Weeks · Weekends",
            subtitle: "Many product companies still start with a coding round. This optional module gets you ready for it.",
            chapters: [
                {
                    title: "What you learn",
                    topics: [
                        "Complexity: Big-O for time and memory; reading a problem for constraints",
                        "Arrays, strings and hashing: two pointers, sliding window, prefix sums, hash maps and sets",
                        "Recursion and searching: recursion, backtracking, binary search and sorting",
                        "Linked lists, stacks and queues: classic patterns and when each structure fits",
                        "Trees and heaps: binary trees, BSTs, traversals, heaps and priority queues",
                        "Graphs: BFS, DFS, topological sort and shortest paths",
                        "Dynamic programming: memoisation, tabulation and common DP patterns",
                        "Interview practice: timed problem sets and mock coding rounds",
                    ],
                },
                { title: "When to take it", topics: ["Alongside Phase 2 on weekends, or after the program. Your Program Advisor helps you plan it."] },
            ],
        },
    ],
};
