import { ASSET } from "@/v3/lib/asset";
import { Award, Briefcase, Cloud, Code2, Cpu, Layers, MessagesSquare, Rocket, Sparkles, Target, Wrench } from "@/v3/components/icons";
import { FDE_CAPSTONES, FDE_CAPSTONE_PROOFS } from "./capstones";
import { FDE_PROJECTS } from "./projects";
import { FDE_ACCELERATOR } from "./program";

/**
 * FDE course page words, in the page's design, built on 19 Dec 2026 from the FDE program brochure "Forward Deployed AI
 * Engineer Accelerator" (draft, 58 pages; client: "Implement the 5 capstone from here and keep one from current list -
 * Bring Back VaaniOS project and others as in the brochure but decide the placement / Use the numbers, facts from the
 * brochure ... SEO, AEO, AIO, GEO, Readability, UI ... (The brochure is for main program").
 *
 * The client's answers (19 Dec 2026): keep IIT Patna and
 * IBM next to the brochure's Microsoft certification; live hours are worked out from the module lengths at 10 hours a
 * week ("entire course is live"); keep the owned claims (assured offers, interview calls, placement support, salary hike,
 * 3-year Flexi Pass) and use the brochure's 10+ projects and 40k+ learners.
 *
 * The brochure's facts used here: 6 months + 6 weeks (32 weeks), 5 terms, 16 modules, 10+ projects end to end with 4
 * client projects, for software engineers with 3+ years, live online (weekday or weekend batches), 1:1 doubt clearing and a
 * project mentor, 5+ mock interviews, certification with Microsoft plus the AI Co-Lab dual certificate, the Client Room,
 * AI Co-Lab with 30+ AI startups, BYOP, the Entrepreneurship & Consultative Track, 5 industry electives, a selective
 * admission (demo class, eligibility test, screening interview), ₹1,20,000 + GST with no-cost EMI over 3, 6 or 12 months,
 * 40k+ professionals, 350+ companies.
 *
 * Live hours: 26 weeks of modules (Terms 1-4) x 10 = 260 hours, plus Term 5's 6 weeks x 10 = 60 hours: 320+ live hours.
 *
 * Rules kept: no long dashes, no "free", no batch dates; market facts carry their source. The FDE skill-gap test still
 * reports on the six roadmap skills.
 */

/* Keyword plan (GSC + Semrush, FDE ranking plan): this page owns "forward deployed engineer course", "fde course",
   "fde course online", "ai forward deployed engineer course", "forward deployed engineer certification", "fde syllabus",
   "fde course with placement" and "fde course fees"; the FAQ answers the questions Google India shows for them (PAA, 18
   Dec 2026) in 40-60 words each, so answer engines can lift them whole. The brochure's name, "Forward Deployed AI
   Engineer Accelerator", is added as the course's own name (schema, answer and FAQ), so searches for it land here too. */
export const FDE_ACCELERATOR_META = {
    title: "FDE Course | Forward Deployed Engineer Course with Placement",
    description: 
    // under 155 characters, so Google shows it whole (SEO pass, 19 Dec 2026); the longer one is the schema's
    "Learnbay's FDE course for engineers with 3+ years: 32 weeks, 320+ live hours, 4 client projects, placement support, Microsoft and IIT Patna certificates.",
};

/** what the program costs and how it can be paid (the brochure, p. 57) */
const FEE = "₹1,20,000";
const EMI_PLANS = "no-cost EMI over 3, 6 or 12 months";
/** the lowest monthly EMI (client, 19 Dec 2026: "Make it as low as 5900 per month") */
export const EMI_FROM = "₹5,900";

/* ---------------------------------------------------------------------------------------------------------------- */
/* Tools: the brochure's module tags (pp. 26-44), grouped by what they do                                            */
/* ---------------------------------------------------------------------------------------------------------------- */
const T = (name, file, mono) => mono ? { name, logo: null, mono } : { name, logo: /^(\/|https?:)/.test(file) ? file : `${ASSET}/images/tools/${file}.svg` };
const MS = `${ASSET}/images/figma/logo-strip-microsoft.svg`;
const TOOL_GROUPS = [
    { label: "Python & data", items: [T("Python", "python"), T("pandas", "pandas"), T("PostgreSQL", "postgresql"), T("pytest", "pytest"), T("Jupyter", "jupyter"), T("Claude Code", "claude")] },
    { label: "Backend & product", items: [T("FastAPI", "fastapi"), T("Redis", "redis"), T("Celery", "", "Ce"), T("Docker", "docker"), T("React", "", "Re"), T("Next.js", "nextjs"), T("Streamlit", "streamlit"), T("Figma", "", "Fi")] },
    { label: "LLMs & models", items: [T("OpenAI", "openai"), T("Claude", "claude"), T("Gemini", "gemini"), T("Llama", "meta"), T("Ollama", "ollama"), T("Hugging Face", "huggingface"), T("Unsloth", "", "Un"), T("vLLM", "vllm")] },
    { label: "RAG & knowledge", items: [T("pgvector", "postgresql"), T("Qdrant", "qdrant"), T("LlamaIndex", "llamaindex"), T("RAGAS", "", "Ra")] },
    { label: "Voice & multimodal", items: [T("Whisper", "openai"), T("LiveKit", "livekit"), T("Sarvam AI", "", "Sa"), T("ElevenLabs", "", "11")] },
    { label: "Agents & integration", items: [T("LangGraph", "langgraph"), T("CrewAI", "crewai"), T("OpenAI Agents SDK", "openai"), T("MCP", "mcp"), T("n8n", "n8n"), T("Copilot Studio", MS), T("Bedrock Agents", "bedrock")] },
    { label: "Evals & reliability", items: [T("LangSmith", "langsmith"), T("Langfuse", "langfuse"), T("DeepEval", "", "DE"), T("Promptfoo", "", "Pf")] },
    { label: "Cloud, MLOps & LLMOps", items: [T("AWS Bedrock", "bedrock"), T("Azure AI Foundry", "azure"), T("Google Vertex AI", "googlecloud"), T("Kubernetes", "kubernetes"), T("Helm", "helm"), T("Terraform", "terraform"), T("GitHub Actions", "githubactions")] },
    { label: "Observability & governance", items: [T("OpenTelemetry", "opentelemetry"), T("Prometheus", "prometheus"), T("Grafana", "grafana"), T("Presidio", MS), T("Guardrails AI", "", "GA"), T("NeMo Guardrails", "nvidia")] },
    { label: "Architecture", items: [T("C4 model", "", "C4"), T("Structurizr", "", "St"), T("draw.io", "diagramsdotnet")] },
];

export const FDE_ACCELERATOR_COPY = {
    // "AI forward deployed engineer course" (a target phrase) and the client's "dedicated placement support"; 3 lines on
    // phones from 360px to 430px (the hero rule)
    intro: "An AI forward deployed engineer course for engineers with 3+ years: ship AI for clients in 32 weeks, with dedicated placement support.",
    feeTitle: "FDE Course Fees and Batch Details",
    phoneCompact: true,
    highlights: ["40,000+ professionals upskilled", "129%* average salary hike", "320+ hours of live classes", "10+ end-to-end projects"],
    promise: "Scope it with the client. Build it in their stack. Ship it to production.",
    // the six skills (the skill test scores the same six) under a real H2; no term tags (client, 19 Dec 2026: "don't
    // write terms in this")
    roadmap: {
        from: "Software Engineer",
        duration: "32 weeks",
        heading: "FDE skills you'll build",
    },
    skillCheck: {
        title: "See exactly what stands between you and an FDE role.",
        lede: "A 10-minute test that scores you on the 6 FDE skills above.",
        points: ["Takes 10 minutes, online", "Scores you on all 6 FDE skills", "Your result opens right after you submit"],
        panelTitle: "Check Your FDE Skill Gap",
        panelLede: "A 10-minute online test that shows where you stand on the 6 FDE skills, based on your background.",
    },
    why: {
        title: "Why Learn FDE With Learnbay?",
        lede: "An FDE is hired for what they have deployed, not what they have watched. Five reasons engineers choose this program, and the placement support behind it.",
        // the brochure's five reasons to enrol (p. 7), then placement support (p. 54)
        why: [
            { Icon: Briefcase, title: "Real client projects, every term", body: "4 client problems, from a support app to a voice bot for a bank, each presented to a client panel." },
            { Icon: Cpu, title: "Your own AI model on a cloud GPU", body: "Set up and train an open model, instead of only calling someone else's." },
            { Icon: Sparkles, title: "A live brief from an AI startup", body: "AI Co-Lab: solve a real problem in a small team, for one of 30+ AI startups." },
            { Icon: Rocket, title: "Build your own product", body: "Bring Your Own Project, then launch it on the Entrepreneurship & Consultative Track." },
            { Icon: Code2, title: "Built for engineers who already code", body: "You skip the basics you know and start with AI from week 1." },
            { Icon: Award, title: "Dedicated placement support", body: "5+ mock interviews, an ATS-ready resume and interview calls from partner companies." },
        ],
        // the brochure's six roles (p. 9)
        who: [
            { Icon: Layers, title: "Backend Engineers", body: "Add LLMs, RAG and agents to the APIs you already build." },
            { Icon: Rocket, title: "Full-Stack Engineers", body: "Ship AI products end to end, from the model to the screen." },
            { Icon: Target, title: "Frontend Engineers", body: "Build the AI experiences clients actually use." },
            { Icon: MessagesSquare, title: "Mobile Engineers", body: "Add voice and AI assistants to apps." },
            { Icon: Wrench, title: "QA and SDET Engineers", body: "Test and evaluate AI systems before clients depend on them." },
            { Icon: Cloud, title: "DevOps and Platform Engineers", body: "Run AI in production, in the client's own cloud." },
        ],
        yes: [
            "You have 3+ years as a software engineer, in any language or stack",
            "You have built real software: APIs, databases, Git",
            "You want to build and deploy AI, not just use it",
            "You enjoy client conversations as much as writing code",
        ],
        no: ["You don't code professionally yet (see the 12-month FDE Career Transition Program)", "You want a job promise in 3 months", "You only want recorded videos"],
        fitTitle: "Is this forward deployed engineer course right for you?",
    },
    // the brochure's program pages (pp8, 10-22) as their own sections, in the brochure's order (19 Dec 2026, client: "these
    // are the important features and shall be highlighted properly"); see ./program.ts
    accelerator: FDE_ACCELERATOR,
    flagship: {
        // VaaniOS and the brochure's five elective capstones (19 Dec 2026), see ./capstones.ts
        projects: FDE_CAPSTONES,
        // thumbnails only, no videos (client, 18 Dec 2026: "remove videos from both pages keep just the thumbnail as image")
        imageOnly: true,
        tag: "Flagship projects",
        title: "VaaniOS and 5 Industry Capstones. Built, Deployed, Defended.",
        lede: "VaaniOS, the voice AI client project everyone builds in Term 2, then the five capstones. Your elective decides yours: an unseen brief, built in Weeks 28-32 and defended live in the Client Room.",
        proofs: FDE_CAPSTONE_PROOFS,
    },
    projects: {
        h2: FDE_PROJECTS.h2,
        lede: FDE_PROJECTS.lede,
        kit: FDE_PROJECTS,
        own: true,
        counts: FDE_PROJECTS.summary,
    },
    tools: {
        title: "FDE Tools and Frameworks You Will Use",
        lede: "{count}+ tools from the FDE syllabus, from Python and APIs to voice AI, agents, MCP and AI running on AWS, Azure and Google Cloud.",
        groups: TOOL_GROUPS,
    },
};
const hours = (weeks) => `${weeks} ${weeks === 1 ? "Week" : "Weeks"} · ${weeks * 10} Live Hours`;
const MOD = (n, name, weeks, term, intro, learn, build, tools, ends) => ({
    title: `Module ${n} - ${name}`,
    duration: `${hours(weeks)} · ${term}`,
    subtitle: intro,
    chapters: [
        { title: "What you learn", topics: learn },
        { title: "You build", topics: [build, `Tools: ${tools}`] },
        ...(ends ? [{ title: `${term} ends with a client project`, topics: [ends] }] : []),
    ],
});

const SYLLABUS = {
    h2: "Forward Deployed Engineer Course Syllabus",
    sub: "5 terms, 16 modules and 320+ live hours over 32 weeks: 6 months of live modules, then 6 weeks of client delivery. Terms 1-4 each end with a client project.",
    prerequisite: "Who it is for: software engineers with 3+ years of experience, in any language or stack. You already code, so the program starts straight at AI.",
    modules: [
        MOD(1, "Python for FDEs", 2, "Term 1", "You already code. This module makes your Python production-grade for AI work, and teaches you to handle the messy data every client hands you.", [
            "Production Python: type hints, async and await, Pydantic models, packaging and testing with pytest",
            "Data handling: pandas, SQL and PostgreSQL, joins and window functions",
            "Messy client data: CSVs, Excel, PDFs and legacy database exports; cleaning and validation",
            "AI-assisted engineering: Claude Code and Cursor in a real workflow, and reviewing AI-written code",
            "Git and code review: branching, pull requests and reviews on a shared client codebase",
        ], "Client data onboarding pipeline: take a client's legacy export (CSVs, PDFs and a database dump), clean it, validate it and load it into PostgreSQL, with tests.", "Python, pandas, PostgreSQL, pytest, Claude Code"),
        MOD(2, "Backend for AI Products", 2, "Term 1", "Every AI feature sits behind an API. You build the backend an AI product needs: fast, secure and wired into the client's systems.", [
            "APIs for AI: FastAPI, REST and WebSockets, streaming responses and background jobs",
            "Data and state: PostgreSQL, Redis caching and queues with Celery",
            "Auth and access: OAuth2, JWT, SSO with Azure AD and Okta, role-based access",
            "Enterprise integration: webhooks, CRM and ERP APIs, rate limits, retries and idempotency",
            "Testing and API docs: API and contract tests, and OpenAPI docs a client team can use",
        ], "Secure API over client data: a FastAPI service that streams answers, enforces roles through SSO and syncs with a client's CRM through webhooks.", "FastAPI, PostgreSQL, Redis, Celery, Docker"),
        MOD(3, "Frontend and AI Product Design", 1, "Term 1", "Clients judge AI by what they see. You learn to put a clean, trustworthy interface in front of your system, fast.", [
            "React and Next.js basics: components, state, calling your API and deploying the app",
            "Fast demo UIs: Streamlit and Gradio, for a working demo in an afternoon",
            "Chat and streaming UX: token streaming, citations, loading and error states",
            "UX for AI: showing confidence, human approval steps, feedback buttons and Figma basics",
            "Analytics in the UI: tracking what users ask, click and approve, to improve the product",
        ], "Demo-ready AI interface: a Next.js front end with streaming chat, citations and an approval step, built in a day for a client demo.", "React, Next.js, Streamlit, Figma"),
        MOD(4, "AI Foundations and the FDE Way", 1, "Term 1", "Learn how LLMs behave, and what a client actually needs, before you build for one.", [
            "How LLMs work: tokens, embeddings, context windows and temperature; transformers in plain terms",
            "ML essentials for engineers: classification, evaluation metrics, overfitting, and when ML beats an LLM",
            "Prompting and structured output: prompt anatomy, few-shot examples, JSON schemas and output validation",
            "The FDE way: discovery interviews, problem framing, success metrics and a one-page scope",
            "Responsible AI basics: bias, privacy, and where not to use AI at all",
        ], "AI opportunity brief: interview a stakeholder, frame the problem and turn it into a scoped, costed AI use case with success metrics.", "OpenAI, Claude, Hugging Face, Jupyter", "DeskPilot (SaaS): a support app with SSO and AI answers that cite their sources. The twist: the client's login is Azure AD, not Google, so you rework the auth."),
        MOD(5, "LLM Engineering", 2, "Term 2", "Build with models the way an engineer does: through APIs, tools and measured trade-offs, not guesswork.", [
            "Model APIs and open models: OpenAI, Claude, Gemini and Llama; running models locally with Ollama",
            "Function calling and context engineering: tool schemas, context assembly, memory and prompt caching",
            "Choosing a model: quality, cost and latency trade-offs, and routing between models",
            "Guardrails and first evals: input and output validation, golden datasets and LLM-as-judge",
            "Cost and latency engineering: streaming, batching, caching and token budgets per request",
        ], "Model shoot-out report: compare three models on a client's real use case for quality, cost and latency, and recommend one with evidence.", "OpenAI, Claude, Gemini, Llama, Ollama"),
        MOD(6, "RAG and Enterprise Knowledge", 2, "Term 2", "Most client work starts with their documents. You build retrieval that holds up on messy files, strict permissions and real scale.", [
            "Ingestion: scanned PDFs, tables and slides, OCR, chunking strategies and metadata",
            "Retrieval engineering: hybrid search, re-ranking, query rewriting and HyDE",
            "Advanced RAG: GraphRAG, corrective RAG, text-to-SQL and retrieval as an agent tool",
            "Enterprise concerns: permission-aware retrieval, multi-tenancy, PII and RAG evals",
            "Production RAG: incremental indexing, freshness, caching and retrieval monitoring",
        ], "Permission-aware policy assistant: answers employee questions from policy documents, with citations, and only from documents each role is allowed to see.", "pgvector, Qdrant, LlamaIndex, RAGAS"),
        MOD(7, "Voice and Multimodal AI", 1, "Term 2", "Many Indian businesses serve customers on the phone, in many languages. You learn to build voice agents, and to read documents and images.", [
            "Speech pipelines: speech-to-text, text-to-speech and realtime streaming voice",
            "Latency budgets: turn-taking, interruptions and response-time budgets",
            "Indian languages: Hindi, Tamil and code-mixed speech, with Sarvam AI and open models",
            "Vision: vision models for documents, forms and images",
            "Voice agent design: call flows, fallbacks, handoff to a human and call records",
        ], "Bilingual voice bot: a voice bot that answers account questions in Hindi and English, and hands off to a human when it should.", "Whisper, LiveKit, Sarvam AI, ElevenLabs"),
        MOD(8, "Fine-Tuning and Small Models", 1, "Term 2", "Sometimes the cheapest, safest answer is a small model you control. You learn when to fine-tune, how, and how to prove it was worth it.", [
            "Fine-tune or retrieve: choosing between prompting, RAG and fine-tuning",
            "LoRA and QLoRA: dataset preparation, training on one GPU and evaluation",
            "Distillation and quantisation: making models smaller and faster",
            "Serving open models: vLLM, batching, GPU sizing and cost per request",
            "Evaluating a fine-tune: before-and-after evals, regression checks and when to stop",
        ], "Small model vs large model: fine-tune a small open model for a client task and show, with numbers, where it beats a large API model on cost.", "Hugging Face, Unsloth, vLLM", "VaaniOS (BFSI): a multilingual voice agent for a retail bank, in Hindi, Tamil and English. The twist: the bank's rules say hide personal details and record every call."),
        MOD(9, "AI Agents", 2, "Term 3", "Clients don't want a chatbot. They want work done. You build agents that plan, call tools and act, with a human in control.", [
            "Agent building blocks: tool use, planning loops, memory and state",
            "LangGraph: state machines, conditional routing, retries and checkpoints",
            "Multi-agent teams: role-based agents with CrewAI and the OpenAI Agents SDK",
            "Human in the loop: approval before risky actions, escalation and audit trails",
            "Agent design patterns: ReAct, plan-and-execute, reflection and supervisor agents",
        ], "AI data analyst agent: connects to a database, answers business questions with generated SQL and charts, and asks before running anything costly.", "LangGraph, CrewAI, OpenAI Agents SDK"),
        MOD(10, "MCP and Enterprise Integration", 2, "Term 3", "An agent is only as useful as the systems it can reach. You connect agents to the tools a company already runs on.", [
            "Model Context Protocol (MCP): build MCP servers and clients, with auth and scopes",
            "Agent-to-agent: A2A patterns and secure context exchange",
            "Agents in business systems: CRMs, ticketing tools, ERPs and browser agents",
            "Enterprise agent platforms: Copilot Studio, Bedrock Agents, Vertex AI and n8n",
            "Security for integrations: OAuth scopes, secrets, audit logs and least-privilege tools",
        ], "MCP server for internal tools: exposes a client's ticketing and CRM systems to agents through MCP, with per-user permissions and logs.", "MCP, n8n, Copilot Studio, Bedrock Agents, Vertex AI"),
        MOD(11, "Agent Reliability", 2, "Term 3", "An agent that works nine times out of ten can't go live. You learn to test, trace and defend agents before a client depends on them.", [
            "Agent evals: trajectory checks, tool-call accuracy and task success rates",
            "Tracing and recovery: step-by-step traces, retries, fallbacks and timeouts",
            "Cost control: cost per task, token budgets and caching",
            "Security: prompt injection defence, red-teaming and the OWASP Top 10 for LLM apps",
            "Production readiness: load tests, rate limits, rollbacks and a go-live checklist",
        ], "Release-blocking eval suite: an eval suite in CI that catches a broken agent and blocks the release before it reaches users.", "LangSmith, Langfuse, DeepEval, Promptfoo", "ShelfSense (Retail): agents that answer questions over sales data and draft reorders for approval. The twist: in week two, a second warehouse system arrives."),
        MOD(12, "Cloud, MLOps and LLMOps", 3, "Term 4", "A demo isn't a deployment. You ship AI to production on the cloud your client uses, and release it only when the evals pass.", [
            "Containers and infrastructure: Docker, Kubernetes, Helm and Terraform",
            "Deploy on three clouds: AWS Bedrock, Azure AI Foundry and Google Vertex AI",
            "LLMOps: prompt and model versioning, eval-gated CI/CD, canary releases and rollback",
            "Serving at scale: caching, model routing, token budgets and GPU autoscaling",
            "Release safety: feature flags, shadow traffic and A/B tests for prompts and models",
        ], "Eval-gated deployment pipeline: a pipeline that blocks promotion when evals fail, rolls out through a canary and rolls back on its own.", "Bedrock, Azure AI Foundry, Vertex AI, Kubernetes, GitHub Actions"),
        MOD(13, "AIOps and Observability", 1, "Term 4", "Once it's live, you own it. You learn to watch quality, cost and drift, and to fix problems before the client notices.", [
            "Observability: tracing with OpenTelemetry and Langfuse; logs and metrics",
            "Dashboards: quality, drift, latency and cost per user",
            "Reliability: SLOs, alerts, on-call and incident response",
            "AIOps: agents that triage alerts and find root causes",
            "Feedback loops: user feedback, error analysis and turning incidents into evals",
        ], "On-call dashboard and runbook: dashboards, alerts and an incident runbook for a live AI service, tested in a simulated outage.", "OpenTelemetry, Grafana, Prometheus, Langfuse"),
        MOD(14, "AI Governance and Security", 1, "Term 4", "Enterprises say no to AI that can't pass a security review. You learn to build it so they can say yes.", [
            "Data protection: PII masking, data residency, private VPC and air-gapped deployment",
            "Regulation: India's DPDP Act, GDPR and the EU AI Act",
            "Standards: ISO 42001, NIST AI RMF, model cards and audit logs",
            "Guardrails: policy enforcement, content filters and access controls",
            "Responsible AI reviews: bias testing, red-team reports and sign-off with legal and security",
        ], "Governance pack: a security and compliance pack for an AI system (data flows, risks, controls and an audit trail), ready for a client review.", "Presidio, Guardrails AI, NeMo Guardrails"),
        MOD(15, "AI System Design and Enterprise Architecture", 2, "Term 4", "An FDE designs the whole system, not one service. You learn to size it, draw it, cost it and defend it to a CTO.", [
            "AI system design: capacity for tokens and GPUs, latency and failure modes",
            "Reference architectures: assistants, enterprise search, document processing and agent workflows",
            "Enterprise landscape: ERP, CRM and ITSM integration, identity and data platforms",
            "Architecture deliverables: C4 diagrams, decision records, build or buy, and a three-year cost model",
            "Design reviews: presenting trade-offs and defending your choices to a CTO panel",
        ], "A solution design you defend: a full architecture, security model and rollout plan for an enterprise AI assistant, defended to a CTO panel.", "C4 model, Structurizr, draw.io"),
        MOD(16, "FDE Client Engineering", 1, "Term 4", "This is what makes you an FDE, not just an AI engineer: scoping the work, selling it, delivering it and getting it adopted.", [
            "Scoping and pricing: statements of work, estimates and pilot scope",
            "The business case: ROI models and executive demos",
            "Delivery inside the client: security reviews, access delays, scope creep and UAT",
            "Adoption and handover: change management, training, runbooks and the second use case",
            "Field feedback: turning lessons from the field into product requests and reusable assets",
        ], "Proposal, demo and handover: a costed proposal, a live executive demo and a full handover pack for one client engagement.", "SOW, ROI model, runbook", "CareScribe (Healthcare): a clinical notes assistant inside the hospital's cloud that hides patient details and logs every action. The twist: no patient data may leave the hospital's network."),
        {
            title: "Term 5 - Client Delivery",
            duration: `${hours(6)} · Weeks 27-32`,
            subtitle: "No new theory. You work for clients in your chosen industry, and get ready for interviews. The program ends with your capstone, defended live in the Client Room.",
            chapters: [
                {
                    title: "Industry elective (Weeks 27-28)",
                    topics: [
                        "A. BFSI: KYC, fraud, credit and claims workflows; RBI and IRDAI data rules. Capstone: a claims triage agent for an insurer",
                        "B. Retail and E-commerce: catalogue, search, pricing and supply chain data. Capstone: a shopping assistant that knows live stock",
                        "C. SaaS and Software: AI inside a software product that many customers use. Capstone: an in-app copilot with usage billing",
                        "D. Healthcare: clinical data, consent, ABDM and patient privacy. Capstone: a discharge summary assistant for a hospital",
                        "E. Manufacturing: sensor data, maintenance logs, SOPs and safety. Capstone: a maintenance agent that reads alarms and manuals",
                    ],
                },
                {
                    title: "Capstone and AI Co-Lab (Weeks 27-31)",
                    topics: [
                        "Your capstone: an unseen brief from your industry, built from discovery to handover",
                        "Week 28 get the brief, Week 29 design review, Week 30 build and test, Week 31 the requirements change, Week 32 Client Room defence",
                        "AI Co-Lab: a live brief from one of 30+ AI startups, built in a small team in parallel",
                        "Your own project (BYOP), presented",
                    ],
                },
                {
                    title: "Interviews and Client Room defence (Weeks 30-32)",
                    topics: [
                        "5+ mock interviews in the FDE format: coding, AI system design, a client scenario and a project deep-dive",
                        "An ATS-ready resume and portfolio, written up for recruiters",
                        "Client Room defence, scored on problem, design, testing, security, demo and handover",
                    ],
                },
                {
                    title: "You leave with",
                    topics: ["A deployed capstone in your industry", "Your own project, live", "The AI Co-Lab dual certificate", "5+ mock interviews and an ATS-ready resume"],
                },
            ],
        },
    ],
};

/** the data file's own fields in the brochure's words; everything not listed here is the live page's */
export function fdeAcceleratorData(d) {
    return {
        ...d,
        meta: { ...d.meta, ...FDE_ACCELERATOR_META },
        hero: {
            ...d.hero,
            // the pill above the name, as on the brochure cover (client, 21 Dec 2026)
            badge: "Career Accelerator Program",
            // Microsoft first: the brochure's certification ("Get certified with Microsoft"); IIT Patna stays (client, 19 Dec 2026), IBM removed (client, 21 Dec 2026)
            certLogos: d.hero.certLogos.filter((l) => l.alt !== "IBM").sort((a, b) => Number(/microsoft/i.test(b.alt)) - Number(/microsoft/i.test(a.alt))),
            facts: [
                { label: "Duration", value: "32 weeks (6 months + 6 weeks)" },
                { label: "Training format", value: "Live Online / Hybrid" },
                { label: "Eligibility", value: "3+ years as a software engineer" },
                { label: "Program fee", value: "₹ 1,20,000 + 18% GST" },
                { label: "Payment", value: `No-cost EMI as low as ${EMI_FROM}/month` },
                { label: "Certification", value: "Microsoft and IIT Patna" },
            ],
        },
        overview: {
            ...d.overview,
            stats: [
                { ...d.overview.stats[0], value: "320+ Hours" },
                { ...d.overview.stats[1], value: "10+ End-to-End", label: "Projects, 4 for Clients", body: "Solve real client problems end to end: discovery, build, deployment and handover" },
                ...d.overview.stats.slice(2),
            ],
        },
        answer: d.answer && {
            ...d.answer,
            // 40-60 words, definition first, so answer engines can lift it whole; the brochure's own definition (p. 3)
            lead: "A forward deployed engineer (FDE), or forward deployed AI engineer, is the engineer who makes AI work in a business. Half engineer, half consultant, an FDE works at the client's side, inside the client's systems. The job: find the real problem, build the AI, deploy it and hand it over.",
            points: [
                { title: "Understand it with the client", body: "Find the real problem, agree what to build and how success is measured, before any code." },
                { title: "Build and ship in their stack", body: "AI models, RAG and agents wired into the client's systems and cloud, with security, evals and monitoring." },
                { title: "Hand over and own the outcome", body: "Train the client's team, show the results and find the next problem worth solving." },
            ],
        },
        placement: {
            h2Before: "FDE Course with ",
            h2Key: "Placement Support",
            cards: [
                // the client's phrases (18 Dec 2026): "dedicated placement support" and "interview calls from partner companies"
                { title: "Placement Support", body: "Dedicated placement support and job referrals across 350+ hiring partners once you clear the program's scores.", icon: "briefcase" },
                { title: "Mock Interviews", body: "5+ mocks with industry experts in the FDE format: coding, AI system design, a client scenario and a project deep-dive.", icon: "interview" },
                { title: "Resume BuildUp", body: "An ATS-ready resume and portfolio built on what you deployed, written up for recruiters.", icon: "resume" },
                { title: "Interview Calls", body: "Dedicated interview calls from partner companies, with feedback after each round.", icon: "calls" },
            ],
        },
        stories: { ...d.stories, sub: "Learners who moved into AI, data and engineering roles, in their own words" },
        mentors: { ...d.mentors, sub: "Practitioners from Walmart, PayPal, Paytm, Kyndryl and Landmark Group who review your builds, not just your quizzes" },
        comparison: {
            h2: "Learnbay vs Other FDE Courses",
            columns: ["Feature", "Learnbay FDE Course", "Typical online program"],
            rows: [
                // the brochure's "most AI courses" rows (p8) sit in the program-fit section (./program.ts); these rows
                // compare FDE courses (19 Dec 2026)
                { feature: "Live teaching", ours: "320+ live hours over 32 weeks, plus a project mentor", others: "Mostly recorded videos" },
                { feature: "Client projects", ours: "4, one every term, each with a twist halfway", others: "One capstone, if any" },
                { feature: "Client practice", ours: "Defended in the Client Room, scored on 6 areas", others: "Code review only" },
                { feature: "Startup work", ours: "A live AI Co-Lab brief from one of 30+ AI startups", others: "None" },
                { feature: "Your own product", ours: "BYOP and the Entrepreneurship & Consultative Track", others: "None" },
                { feature: "Access to Live Classes", ours: "3-Year Flexi Pass", others: "Usually limited (6-12 months)" },
                { feature: "Industry Electives", ours: "BFSI, Retail and E-commerce, SaaS, Healthcare, Manufacturing", others: "Generic, no domain focus" },
                { feature: "Learning Mode", ours: "Live online, or hybrid with classroom project sessions", others: "Online only, large batches" },
                { feature: "Admission", ours: "Selective: eligibility test and screening interview", others: "Open to anyone who pays" },
            ],
        },
        syllabus: SYLLABUS,
        certification: {
            ...d.certification,
            h2: "Forward Deployed Engineer Certification with Microsoft and IIT Patna",
            points: [
                "Program certification in collaboration with Microsoft, when you complete the program",
                "Earn a certification in collaboration with Vishlesan I-Hub Foundation, IIT Patna",
                "Project certificates each term, plus the AI Co-Lab dual certificate, endorsed by the startup you build for",
                "Show employers a certificate, 10+ projects and a live deployment, on one resume",
            ],
            others: [
                {
                    title: "Capstone Project Certificate from Industry",
                    points: [
                        "An industry-recognised capstone project certificate, based on industrial-level projects.",
                        "Proof that you scoped, built and defended a client-style project in the Client Room.",
                        "Individualized project experience with easy access to premium job opportunities.",
                    ],
                },
                {
                    title: "AI Co-Lab Dual Certificate",
                    points: ["Endorsed by the AI startup you build for in the AI Co-Lab.", "Proof of work on a live brief, not a classroom exercise."],
                },
            ],
            // no IBM certificate (client, 21 Dec 2026); on screen: Microsoft, capstone, then IIT Patna large in front
            deck: ["IIT Patna", "capstone", "Microsoft"].map((k) => d.certification.deck.find((c) => c.alt.includes(k))),
        },
        fee: {
            ...d.fee,
            h2: "FDE Course Fee, EMI and Batch Details",
            fee: "₹ 1,20,000",
            gst: "+ 18% GST",
            emi: "No Cost EMI Available",
            emiDetail: `No-cost EMI as low as ${EMI_FROM}/month, with 3, 6 and 12-month plans. Live online, weekday or weekend batches.`,
            // the brochure's "The fee covers" (p. 57), with the 3-Year Flexi Pass and IIT Patna kept
            included: [
                "Live interactive classes",
                "1:1 doubt clearing",
                "A project mentor",
                "10+ end-to-end projects",
                "AI Co-Lab and the Client Room",
                "5+ mock interviews",
                "Certification with Microsoft and IIT Patna",
                "3-Year Flexi Pass",
            ],
            emiTiles: ["3-month no-cost EMI", "6-month no-cost EMI", "12-month no-cost EMI"],
        },
        admission: {
            ...d.admission,
            body: "Admission is selective: the eligibility test and the screening interview are mandatory, so every cohort moves at a working engineer's pace.",
            steps: [
                { title: "Attend a demo class", line: "Sit in a live class and see how it's taught. Then decide." },
                { title: "FDE eligibility test", line: "Mandatory: coding and problem-solving, at the level of a working engineer." },
                { title: "Screening interview", line: "Mandatory: your experience, your goal and the track that fits you." },
                { title: "Get your offer", line: "Block your seat in the next cohort, in one go or on no-cost EMI." },
            ],
        },
        faq: { ...d.faq, h2: "FDE Course FAQs", groups: FAQ },
        /* Course schema: the brochure's program name, the live hours as the workload (320+, worked out at 10 hours a week),
           the fee, "Paid" as Google's course category, and what it teaches and awards */
        jsonLd: {
            ...d.jsonLd,
            name: "Forward Deployed AI Engineer Accelerator (FDE Course)",
            // SEO/AIO pass (19 Dec 2026): the names people search, a fuller description than the 155-character meta, the live
            // rhythm (10 hours a week for 32 weeks) and the five terms, so search and answer engines read the course whole
            alternateName: ["Forward Deployed Engineer Course", "FDE Course", "Forward Deployed AI Engineer Course"],
            description: "Forward Deployed AI Engineer Accelerator: a 32-week live FDE course for software engineers with 3+ years of experience. 16 modules over 5 terms, 320+ live hours, 10+ end-to-end projects with 4 for clients, the Client Room, AI Co-Lab, Microsoft and IIT Patna certificates, and placement support.",
            schedule: { duration: "PT10H", repeatFrequency: "Weekly", repeatCount: 32 },
            syllabus: [
                { name: "Term 1: FDE Essentials", description: "Python and backend for AI, frontend, AI foundations. Client project: DeskPilot.", timeRequired: "P6W" },
                { name: "Term 2: Generative AI", description: "LLMs, RAG, voice AI and fine-tuning on GPUs. Client project: VaaniOS.", timeRequired: "P6W" },
                { name: "Term 3: Agentic AI", description: "AI agents, MCP and agent reliability. Client project: ShelfSense.", timeRequired: "P6W" },
                { name: "Term 4: Deploy and Enterprise AI", description: "Cloud, MLOps and LLMOps, AIOps, governance and client work. Client project: CareScribe.", timeRequired: "P8W" },
                { name: "Term 5: Client Delivery", description: "Industry elective, capstone defended in the Client Room, AI Co-Lab and your own project.", timeRequired: "P6W" },
            ],
            workload: "PT320H",
            price: "120000",
            prerequisites: "Software engineers with 3+ years of experience, in any language or stack, who have built real software (APIs, databases, Git). Admission is by an eligibility test and a screening interview.",
            category: "Paid",
            teaches: [
                "Python and backend for AI",
                "LLM engineering",
                "RAG and enterprise knowledge",
                "Voice and multimodal AI",
                "Fine-tuning and small models",
                "AI agents and MCP",
                "Cloud, MLOps and LLMOps",
                "AI governance and security",
                "AI system design",
                "FDE client engineering",
            ],
            credential: "Program certification in collaboration with Microsoft, certificates from IIT Patna (with Vishlesan I-Hub Foundation), project certificates and the AI Co-Lab dual certificate",
            language: "en",
        },
    };
}

/* The FAQ: the earlier questions kept, their facts moved to the brochure's, plus the brochure's own questions (live hours,
   the Client Room, electives, admission test, interview rounds). Answers open with the direct answer, 40-60 words where
   possible. */
const FAQ = [
    {
        id: "role",
        label: "The FDE Role",
        items: [
            {
                q: "What is the full form of FDE?",
                a: "In tech and AI hiring, FDE stands for Forward Deployed Engineer, also called Forward Deployed AI Engineer. It is an engineer who is \"deployed forward\" to work inside a customer's business. The title began at Palantir and is now used by AI companies such as OpenAI and Anthropic. (In medicine, FDE means fixed drug eruption, which is unrelated.)",
            },
            {
                q: "What does a forward deployed engineer do?",
                a: "An FDE makes AI work in a client's business. Take a bank whose call centre can't keep up. The FDE listens to the call-centre team and agrees the goal. Then they build a voice bot that answers from the bank's own documents, make it safe, deploy it in the bank's cloud and hand it over. That is VaaniOS, a client project in this course.",
            },
            {
                q: "Forward deployed engineer vs software engineer: what is the difference?",
                a: "A software engineer builds features from a ticket, with their own product team, and success means the code ships. A forward deployed AI engineer solves a client's business problem with AI, working with the client's team and its leaders. Success means the AI runs in their business and helps. Unlike a consultant who only advises, an FDE writes and ships the code.",
            },
            {
                q: "What skills are required for a forward deployed engineer?",
                a: "Four skill areas: software engineering (coding, APIs, databases, Git), AI engineering (RAG, agents, fine-tuning, voice AI), deployment and DevOps (running AI in the client's own AWS, Azure or Google Cloud, with containers, GPU servers, automated releases and monitoring), and client skills (finding the real problem, agreeing what to build, presenting and handing over).",
            },
            {
                q: "Is a forward deployed engineer in demand in India?",
                a: "Yes. FDE job postings rose more than 1,000%, against 13% for all tech jobs (Lightcast data reported by Fortune, September 2026), and FDE postings in India rose 19x from January to August 2026, year on year (Indeed India data reported by PTI, October 2026). AI companies, cloud providers and enterprise software firms hire FDEs to get AI running inside client businesses.",
            },
            {
                q: "What is the forward deployed engineer salary in India?",
                a: "Reported figures vary by source. TeamLease Digital puts entry-level FDE pay at ₹18-25 lakh a year and senior roles at up to ₹85 lakh or more, as reported by Analytics India Magazine, while Glassdoor showed an average base of about ₹12 lakh (₹9-16 lakh range) from 28 salaries in its January 2026 update.",
            },
            {
                q: "How to become a forward deployed engineer?",
                a: "Start from software engineering, then add three things: AI engineering (LLMs, RAG, agents, voice AI and fine-tuning), deployment of AI in a client's own cloud, and client skills such as discovery, scoping and handover. Prove them with projects built end to end for clients. This course follows that path in 32 weeks.",
            },
            {
                q: "Is forward deployed engineer a good career?",
                a: "For engineers who like both code and clients, yes. Demand is rising fast (FDE job postings rose more than 1,000%, against 13% for all tech jobs, per Lightcast data reported by Fortune), and the role builds engineering and client skills together, which carry into senior FDE, solutions architect and AI engineering lead roles.",
            },
            {
                q: "Can a fresher become a forward deployed engineer?",
                a: "Not through this course. It is built for software engineers with 3+ years of experience, so it starts straight at AI. If you don't code professionally yet, Learnbay's 12-month FDE Career Transition Program teaches coding and software engineering fundamentals first, then FDE.",
            },
            {
                q: "Is this FDE course online, and is it available across India?",
                a: "Yes. Classes are live online, so you can join this FDE course from any city in India on a weekday or weekend batch. If you prefer face-to-face project sessions, optional classroom labs run in Bangalore (BTM Layout), Pune, Delhi NCR, Hyderabad and Chennai, and Learnbay's centres there are open for counselling visits.",
            },
            {
                q: "Is this an FDE bootcamp?",
                a: "It is a 32-week live program rather than a short bootcamp: 6 months of live modules and 6 weeks of client delivery, 320+ hours of live classes, 16 modules over 5 terms, 4 client projects and a capstone defended live in the Client Room, with placement support and a 3-year Flexi Pass.",
            },
        ],
    },
    {
        id: "course",
        label: "Course-Related",
        items: [
            {
                q: "What is the Forward Deployed AI Engineer Accelerator?",
                a: "It is Learnbay's AI forward deployed engineer course: a 32-week, 100% live, mentor-led program that trains software engineers with 3+ years of experience to build, deploy and hand over AI for clients. It covers 16 modules over 5 terms, from Python and backend for AI to RAG, voice AI, agents, cloud, MLOps, LLMOps and client engineering, with 4 client projects and placement support.",
            },
            {
                q: "Which is the best FDE course in India?",
                a: "Compare live hours, projects, client practice and placement support. This course gives 320+ live hours over 32 weeks, 10+ end-to-end projects with 4 for clients, a capstone defended in the Client Room, Microsoft and IIT Patna certificates, a 3-year Flexi Pass and placement support, at ₹1,20,000 + 18% GST.",
            },
            {
                q: "How many live hours are in the FDE course?",
                a: "320+ hours of live classes: about 10 hours a week for 32 weeks. That is 260 hours across the 16 modules in Terms 1-4 (26 weeks) and 60 hours in Term 5's client delivery (6 weeks). Every class is live and instructor-led, with 1:1 doubt clearing and a project mentor.",
            },
            {
                q: "What is the FDE course duration?",
                a: "32 weeks: 6 months of live modules (Terms 1-4, Weeks 1-26) and 6 weeks of client delivery (Term 5, Weeks 27-32), on weekday or weekend batches. By week 26 you are ready for FDE and AI engineer interviews; by week 32 you have defended your capstone.",
            },
            {
                q: "Why is the FDE course only 32 weeks long?",
                a: "Because you skip the basics you already know. Beginner courses spend about 3 months on programming from zero and software basics; you already use Git, SQL and REST at work. So you start with AI from week 1: 6 months of live modules, then 6 weeks of client delivery.",
            },
            {
                q: "What is the FDE course roadmap?",
                a: "Five terms over 32 weeks. Term 1 (Weeks 1-6): FDE Essentials, client project DeskPilot. Term 2 (Weeks 7-12): Generative AI, VaaniOS. Term 3 (Weeks 13-18): Agentic AI, ShelfSense. Term 4 (Weeks 19-26): Deploy and Enterprise AI, CareScribe. You are job ready at week 26. Term 5 (Weeks 27-32): elective, capstone, AI Co-Lab and your own project.",
            },
            {
                q: "What is the FDE course syllabus?",
                a: "16 modules over 5 terms: FDE Essentials (Python, backend, frontend, AI foundations), Generative AI (LLM engineering, RAG, voice AI, fine-tuning), Agentic AI (agents, MCP, agent reliability), Deploy and Enterprise AI (cloud, MLOps and LLMOps, AIOps, governance, system design, client engineering), then Client Delivery with an industry elective and a capstone. The full forward deployed engineer course syllabus is on this page.",
            },
            {
                q: "What skills will I gain by the end?",
                a: "The six FDE skills: Python for AI, LLM engineering, enterprise RAG, agentic AI, deployment with MLOps and LLMOps, and client solutions. You will be able to build a full-stack app with AI features, build AI that answers from a company's documents, voice bots and agents that act in other software, train your own model on a cloud GPU, run AI in a client's own cloud with evals and monitoring, and scope, present and hand over the work like an FDE.",
            },
            {
                q: "What tools and technologies will I learn?",
                a: "Python, FastAPI, PostgreSQL, React and Next.js; OpenAI, Claude, Gemini and Llama; RAG with pgvector, Qdrant and LlamaIndex; voice AI with Whisper, LiveKit and Sarvam AI; LangGraph, CrewAI and MCP; fine-tuning with Hugging Face, Unsloth and vLLM; Kubernetes, AWS Bedrock, Azure AI Foundry and Google Vertex AI; and Langfuse, Grafana and Presidio.",
            },
            {
                q: "Will I run my own AI model, or only call an API?",
                a: "You run your own. You set up an open AI model on a cloud GPU (a powerful rented server on AWS, Azure or Google Cloud), tune it on the client's data, serve it through an API and build the client's product on it, with safety checks and monitoring on top.",
            },
            {
                q: "What is the Client Room?",
                a: "A mock client meeting on Learnbay's Project Practice Portal. You demo your work live, a panel pushes back on cost, risk and data, you defend your trade-offs and you hand over. You are scored on problem, design, testing, security, demo and handover. Every client project and the capstone end there.",
            },
            {
                q: "Which industry electives can I choose?",
                a: "One of five, in Term 5: BFSI, Retail and E-commerce, SaaS and Software, Healthcare, or Manufacturing. You learn that industry's data, rules and workflows, and your capstone is set in it. You can also add modules in analytics, vision, DevOps or DSA.",
            },
            {
                q: "What is the Entrepreneurship & Consultative Track?",
                a: "An optional track for learners who want to start up or consult. On the founder path you find a problem, test it with users and launch a first version of your AI product; on the consultant path you scope a client's AI need, write the proposal, deliver it and show the return. Product mentors, industry experts and pitch reviews help you.",
            },
            {
                q: "Is this program beginner-friendly?",
                a: "No, and that is by design. It is for software engineers with 3+ years of experience, so you skip the programming basics you already know and start with AI from week 1. Not from a coding background? Learnbay's 12-month FDE Career Transition Program starts with coding fundamentals.",
            },
            {
                q: "What are the learning modes at Learnbay?",
                a: "Two, so you can learn without disrupting your job: 100% live online sessions (online coursework and projects), or hybrid mode (online coursework with offline classroom project sessions). You choose the mode that suits you.",
            },
            {
                q: "How long can I have access to the course materials and resources?",
                a: "3 years. Every learner gets a 3-year flexible subscription with unlimited access to learning materials and resources, so you can learn at your own pace until you land the role you want.",
            },
            {
                q: "Why is the forward deployed AI engineer course different from others?",
                a: "It trains the whole FDE job, not just the AI part. You will:",
                list: [
                    "Start with AI from week 1, not Python from zero",
                    "Build 10+ projects end to end, 4 of them for clients",
                    "Run your own AI model on a cloud GPU",
                    "Present to a client panel in the Client Room",
                    "Work on a live brief for an AI startup in the AI Co-Lab",
                ],
            },
        ],
    },
    {
        id: "eligibility",
        label: "Eligibility and Admission",
        items: [
            {
                q: "Who is qualified for the FDE course at Learnbay?",
                a: "Software engineers with 3+ years of experience, in any language or stack: backend, full-stack, frontend and mobile engineers, QA and SDET engineers, and DevOps and platform engineers who want to build and deploy AI for clients.",
            },
            {
                q: "Is there a minimum work experience requirement to enrol in this course?",
                a: "Yes: 3+ years as a software engineer, in any language or stack, with real software behind you (APIs, databases and Git). Not sure you fit? Your Program Advisor checks your background and confirms the track with you.",
            },
            {
                q: "Is there an admission test for the FDE course?",
                a: "Yes. Admission is selective: attend a demo class, then take the FDE eligibility test (coding and problem-solving at the level of a working engineer) and a screening interview. Both are mandatory. Then you get your offer and block your seat in the next cohort.",
            },
            {
                q: "Do I need coding experience to join?",
                a: "Yes. You should code professionally today. The program makes your Python production-grade for AI in Term 1, but it does not teach programming from zero. If you need that first, the 12-month FDE Career Transition Program covers coding and software engineering fundamentals before FDE.",
            },
            {
                q: "Can I pursue the FDE course while having a full-time job or from a different time zone?",
                a: "Yes. Classes are live online, about 10 hours a week, on weekday or weekend batches with multiple timings, so you can balance work and study. Your 3-year Flexi Pass keeps live classes open to you for 3 years.",
            },
            {
                q: "Can QA and testing professionals join this FDE course?",
                a: "Yes, if you have 3+ years as a QA or SDET engineer and code professionally. QA engineers already test systems end to end, which maps well to FDE work: in this course you also learn to test and evaluate AI systems, with evals that block a bad release.",
            },
            {
                // "MasterTrack" was the old program name (SEO pass, 19 Dec 2026): the brochure's name, so one entity everywhere
                q: "Why should I join Learnbay's FDE Accelerator?",
                a: "If you are a software engineer, the FDE Accelerator gives you:",
                list: [
                    "A 3-year Flexi Pass to keep upgrading your skills",
                    "AI Co-Lab experience on a live brief from an AI startup",
                    "BYOP and mentorship to build your own AI product",
                    "Microsoft and IIT Patna credentials to validate your AI skills",
                ],
            },
            {
                q: "Should I choose the FDE Accelerator, the FDE Career Transition Program or GenAI for SDE?",
                a: "Choose the FDE Accelerator (32 weeks) if you want to become a forward deployed AI engineer and already code professionally with 3+ years of experience. Choose the 12-month FDE Career Transition Program if you want the FDE role but need coding fundamentals first. Choose GenAI for SDE to add GenAI skills to your current software role. Your Program Advisor confirms the track with you.",
            },
        ],
    },
    {
        id: "payments",
        label: "Payments and Scholarships",
        items: [
            { q: "What are the FDE course fees in India?", a: `The Forward Deployed Engineer course costs ${FEE} + 18% GST, with no-cost EMI as low as ${EMI_FROM} a month (3, 6 and 12-month plans) and scholarships of up to 25% after a profile review. The fee covers live classes, 1:1 doubt clearing, a project mentor, 10+ projects, AI Co-Lab and the Client Room, 5+ mock interviews and certification.` },
            { q: "What financing options are available for the FDE course?", a: `You can pay at once, or in ${EMI_PLANS}, with EMIs as low as ${EMI_FROM} a month, by internet banking or credit or debit card. Questions on the fee or EMI? Your Program Advisor will walk you through them.` },
            { q: "Is there a scholarship for the FDE course?", a: "Yes. You can get up to 25% off the fee, based on a quick profile review. Check your eligibility with the scholarship form on this page." },
        ],
    },
    {
        id: "projects",
        label: "Projects and AI Co-Lab",
        items: [
            {
                q: "What projects will I build in the FDE course?",
                a: "10+ projects, each built end to end: 4 client projects, one every term (DeskPilot, a support app; VaaniOS, a voice agent for a bank; ShelfSense, retail store agents; CareScribe, a clinical notes assistant), a build in every module, 1 industry capstone, an AI Co-Lab brief from an AI startup and your own project.",
            },
            {
                q: "What are the FDE capstone projects?",
                a: "Your elective decides your capstone, an unseen brief built in Weeks 28-32 and defended in the Client Room: a claims triage agent for an insurer (BFSI), a shopping assistant that knows live stock (Retail), an in-app copilot with usage billing (SaaS), discharge summaries for a hospital (Healthcare), or a maintenance agent for a factory (Manufacturing).",
            },
            {
                q: "What is AI Co-Lab at Learnbay?",
                a: "AI Co-Lab puts you in a small team with one of 30+ AI startups. They give you a real problem, you agree the plan with the founders, build with mentors, then deploy it and present it to the client. You leave with a client deployment and the AI Co-Lab dual certificate.",
            },
            {
                q: "What benefits can I expect from the AI Co-Lab project work?",
                a: "Working with AI startups on live projects gives you:",
                list: ["A client deployment to walk any interviewer through", "The AI Co-Lab dual certificate, endorsed by the startup", "Feedback from founders and experts on your work"],
            },
            {
                q: "Can I bring my own project?",
                a: "Yes. With Bring Your Own Project (BYOP) you build a problem from work or an idea of your own across the program, with mentors: scope it in Term 1, add your data in Term 2, make it act in Term 3, ship it in Term 4 and present it in Weeks 27-32.",
            },
            {
                q: "Can I choose my capstone project, or are projects assigned?",
                a: "You choose the industry, and the industry sets the capstone. The brief itself is unseen until Week 28, like real client work, and the requirements change halfway. Your AI Co-Lab brief and your own project (BYOP) run alongside it.",
            },
        ],
    },
    {
        id: "certifications",
        label: "Certifications",
        items: [
            {
                q: "Is there an official FDE certification?",
                a: "There is no single industry forward deployed engineer certification or licence; employers hire on what you have deployed. That is why this course pairs a program certification in collaboration with Microsoft, and certificates from IIT Patna (with Vishlesan I-Hub Foundation), with 10+ projects and a live deployment.",
            },
            {
                q: "Is certification essential for becoming a certified forward deployed AI engineer?",
                a: "It helps, but proof of work matters more. An employer sees your program certificate with Microsoft, 10+ projects built end to end with 4 for clients, and a live deployment endorsed by an AI startup. Together they validate your forward deployed engineer skills.",
            },
            {
                q: "What certifications will I receive in the FDE course?",
                a: "You will earn:",
                list: [
                    "Program certification in collaboration with Microsoft, when you complete the program",
                    "IIT Patna certification, in collaboration with Vishlesan I-Hub Foundation",
                    "Project certificates for the projects you complete each term",
                    "The AI Co-Lab dual certificate, endorsed by the startup you build for",
                ],
            },
        ],
    },
    {
        id: "jobs",
        label: "Job Assistance",
        items: [
            // "fde course with placement", a target phrase, with the client's two phrases (18 Dec 2026)
            {
                q: "Does the FDE course come with placement support?",
                a: "Yes. The FDE course comes with dedicated placement support: job referrals across 350+ hiring partners once you clear the program's scores, 5+ mock interviews in the FDE format, an ATS-ready resume and portfolio built around what you deployed, and interview calls from partner companies until you land the role.",
            },
            {
                q: "What are the rounds of an FDE interview?",
                a: "Usually four: coding (your engineering, sharpened), AI system design (defend an architecture), a client scenario (run discovery, live) and a project deep-dive (walk through what you shipped). The 5+ mock interviews in this course cover every round, one by one.",
            },
            {
                q: "Do you offer career assistance services after course completion?",
                a: "Yes. The forward deployed engineer certification program includes dedicated placement support:",
                list: ["5+ mock interviews in the FDE format", "1:1 doubt clearing", "Resume and portfolio reviews", "Interview calls from partner companies"],
            },
            {
                q: "Who is eligible for the career assistance program at Learnbay?",
                a: "Every learner of this FDE course: software engineers moving into FDE and AI engineer roles. Placement support covers 5+ mock interviews in the FDE format, an ATS-ready resume and portfolio built around what you deployed, and interview calls from partner companies. Job referrals across 350+ hiring partners open once you clear the program's scores.",
            },
            {
                q: "How many interview calls will I get at Learnbay?",
                a: "There is no cap. Learners get interview calls from partner companies, our allied hiring partners, for as long as they need them.",
            },
            {
                q: "How long will I get job referrals?",
                a: "Once you complete the course with the required scores, you get job referrals to place you as a certified forward deployed engineer across 350+ industry partners.",
            },
        ],
    },
    {
        id: "mentorships",
        label: "Mentorships",
        items: [
            {
                q: "Can I reach out to my mentors for doubt-clearing during or after the course?",
                a: "Yes. You get 1:1 doubt clearing with experts, plus a project mentor who reviews your builds, so you can handle real client projects.",
            },
            {
                q: "Do the mentors take live classes or play recorded sessions during the training?",
                a: "Live. Mentors teach 100% live, instructor-led sessions, online or hybrid, and guide your project work in the AI Co-Lab. Even in hybrid mode, the coursework sessions are live online.",
            },
            {
                q: "How long can I get the mentorship facility?",
                a: "Throughout the course, and through your 3-year Flexi Pass. Mentorship covers training sessions, doubt-clearing, project work and placements.",
            },
            {
                q: "Can professionals choose to study with their desired mentors at Learnbay?",
                a: "Yes. You can choose your mentor, and if you are not satisfied, you can ask for a change.",
            },
        ],
    },
    {
        id: "support",
        label: "Support",
        items: [
            {
                q: "Can I attend a demo class before I join?",
                a: "Yes, and it is the first step of admission. Sit in a live class to see how classes run and what you will build. Call your Program Advisor to book your demo class.",
            },
            {
                q: "How can I contact technical support if I face any problems with the course platform?",
                a: "Once you register, you get uninterrupted technical support for login, sessions, projects, chat or course materials.",
            },
            {
                q: "Is there a discussion forum or community for learners to communicate and seek support?",
                a: "Yes. Learnbay's learning app has your sessions, AI Co-Lab projects and mentors in one place, and you can discuss coursework and project questions there.",
            },
            {
                q: "What is the interview preparation process?",
                a: "You get 5+ mock interviews with industry experts in the FDE format, covering every round: coding, AI system design, a client scenario and a project deep-dive.",
            },
        ],
    },
];
