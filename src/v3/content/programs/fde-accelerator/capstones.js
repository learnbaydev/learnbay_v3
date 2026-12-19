import { ASSET } from "@/v3/lib/asset";
import { FLAGSHIP_PROJECTS } from "@/v3/components/fde-v4/flagship-data";
import { LOGO as L } from "@/v3/components/fde-v4/flagship-stack";

/**
 * The FDE course page: the six flagship projects from the FDE Accelerator brochure (client, 19 Dec 2026: "Implement the 5
 * capstone from here and keep one from current list - Bring Back VaaniOS project and others as in the brochure but
 * decide the placement"; the brochure "Forward Deployed AI Engineer Accelerator", draft).
 *
 * Order: VaaniOS first. It is the brochure's own worked example (p. 4, "What does an FDE do?") and the Term 2 client
 * project everyone builds (p. 15), so it opens the section. Then the five elective capstones in the brochure's order,
 * A to E (pp. 47-52): BFSI, Retail and E-commerce, SaaS and Software, Healthcare, Manufacturing. A learner builds one of
 * the five, set by the elective they choose.
 *
 * VaaniOS keeps the client's thumbnail (public/images/fde-flagship/vaanios) and is re-briefed to the brochure's version:
 * a multilingual voice agent for a retail bank (Hindi, Tamil, English), caller verification, answers from the bank's
 * policy documents, handoff to a human; the twist: hide personal details and record every call. Its speech stack is the
 * client's VaaniOS file plus Module 7's tools (Whisper, LiveKit, Sarvam AI, ElevenLabs).
 * The capstones use the brochure's problem, roles, build list, tools and the week-by-week plan (Weeks 28-32, the same
 * for every capstone), and its six judging points as the deliverables. Use cases and layer names are drafts in the same
 * shape as the other flagship projects, for the academic team to check. Thumbnails: public/images/fde-capstones,
 * drawn in the client's thumbnail style (scratchpad fde_cap_thumbs.py). Shown as stills, no video (imageOnly).
 */

const AZURE = `${ASSET}/images/tools/azure.svg`;
const BEDROCK = `${ASSET}/images/tools/bedrock.svg`;
const GCP = `${ASSET}/images/tools/googlecloud.svg`;
const OTEL = `${ASSET}/images/tools/opentelemetry.svg`;

/** the week-by-week plan every capstone follows (brochure p. 48, "Every capstone, week by week") */
const weeks = (brief, design, build, change, defend) => [
    { title: "Week 28: Get the brief", text: brief },
    { title: "Week 29: Design review", text: design },
    { title: "Week 30: Build and test", text: build },
    { title: "Week 31: Requirements change", text: change },
    { title: "Week 32: Client Room defence", text: defend },
];
const WEEKS_ASIDE = "Weeks 28-32, brief to Client Room";
const ROOM = "Runbook and handover pack, defended live in the Client Room";

/* ---------------------------------------------------------------------------------------------------------------- */
/* VaaniOS, the Term 2 client project (brochure pp. 4, 14, 15)                                                        */
/* ---------------------------------------------------------------------------------------------------------------- */
const vaanios = FLAGSHIP_PROJECTS.find((p) => p.short === "Voice AI");
if (!vaanios)
    throw new Error('flagship project "Voice AI" (VaaniOS) not found');

const VAANIOS = {
    ...vaanios,
    short: "Voice agent",
    video: "",
    videoLength: undefined,
    name: "VaaniOS: Voice AI for a Retail Bank",
    title: "VaaniOS: A Multilingual Voice Agent for a Retail Bank",
    modality: "Voice AI (speech + LLM + RAG)",
    signature: "Real-time voice AI in Indian languages",
    lead: "Retail banks",
    also: "Insurance, healthcare, telecom, e-commerce, government helplines",
    oneLiner: "Build a voice agent that answers a bank's customers on the phone in Hindi, Tamil or English. It checks who is calling, answers from the bank's own policy documents and hands off to a human when it should.",
    meta: [
        { label: "Level", value: "Advanced" },
        { label: "When", value: "Term 2 client project, built by everyone" },
        { label: "Languages", value: "Hindi, Tamil, English and a mix" },
    ],
    brief: "A retail bank's call centre can't keep up with callers, and most calls are the same questions about EMIs, accounts and policies, in Hindi, Tamil, English or a mix. As the FDE, sit with the call-centre team, find the questions callers ask most, agree with the bank what the bot will answer and how success is measured, then build it and run it inside the bank's own cloud. The twist: the bank's rules say hide personal details and record every call.",
    description: "Learners build every part, from hearing the caller to giving the answer. Streaming speech-to-text turns the caller's voice into text, live. The caller is verified before anything is shared. An open model the learner sets up and tunes on a cloud GPU answers only from the bank's own policy documents, and the answer is spoken back in the caller's language. When it should, the agent hands the call to a human with the context. Personal data is masked, every call is logged for compliance, and the agent runs in the bank's cloud with tests before every release and live monitoring.",
    pipeline: [
        { step: "Speak", text: "the caller speaks Hindi, Tamil, English or a mix, on a phone line" },
        { step: "Transcribe", text: "streaming speech-to-text turns the voice into text, live" },
        { step: "Verify", text: "the caller is verified before anything is shared" },
        { step: "Answer", text: "RAG over the bank's own policy documents, on an open model the learner serves" },
        { step: "Reply", text: "the answer is spoken back in the caller's language" },
        { step: "Hand off", text: "to a human agent when it should, with the context of the call" },
    ],
    tools: [
        { layer: "Speech-to-text", tools: ["Whisper (faster-whisper)", "AI4Bharat IndicConformer", "Sarvam AI", "Silero VAD"] },
        { layer: "Answers from policy", tools: ["Llama 3.1 8B (LoRA-tuned)", "vLLM on a cloud GPU", "LlamaIndex", "Qdrant", "LangGraph"] },
        { layer: "Text-to-speech", tools: ["Sarvam AI", "ElevenLabs", "Indic Parler-TTS"] },
        { layer: "Real time and telephony", tools: ["LiveKit (WebRTC + SIP)", "Pipecat", "Redis"] },
        { layer: "Security and compliance", tools: ["Caller verification", "Microsoft Presidio (PII masking)", "Call recording and audit log", "Llama Guard"] },
        { layer: "Deploy and LLMOps", tools: ["Docker", "Kubernetes + NVIDIA GPUs", "FastAPI", "GitHub Actions", "Langfuse", "Prometheus + Grafana"] },
    ],
    // the brochure's own walk-through of this project (p. 4): the FDE loop, start to finish
    journey: [
        { title: "Listen", text: "sit with the bank's call-centre team and find the questions callers ask most" },
        { title: "Agree the goal", text: "decide with the bank what the bot will answer, and how success is measured" },
        { title: "Build", text: "a voice bot that answers from the bank's own policy documents, in Hindi, Tamil or English" },
        { title: "Make it safe", text: "check who is calling, hide personal data and log every call for compliance" },
        { title: "Deploy", text: "run it inside the bank's own cloud, with tests before every release and live monitoring" },
        { title: "Hand over", text: "show the results, train the bank's team and find the next problem worth solving" },
    ],
    journeyAside: "The FDE loop, start to finish",
    caseHead: "Voice agent",
    cases: [
        { industry: "Banking", use: "EMI, account and card queries", kpi: "Calls resolved without an agent" },
        { industry: "Insurance", use: "Policy and claim status line", kpi: "Average handling time" },
        { industry: "Healthcare", use: "Clinic appointment and follow-up line", kpi: "After-hours bookings captured" },
        { industry: "E-commerce / D2C", use: "Order status and COD confirmation", kpi: "Return-to-origin reduction" },
        { industry: "Telecom", use: "Plan and billing queries", kpi: "Call-centre load" },
        { industry: "Government", use: "Scheme eligibility helpline", kpi: "Queries answered in the caller's language" },
    ],
    deliverables: [
        "Repo with the voice pipeline and infrastructure-as-code",
        "Live demo: a working phone line in Hindi, Tamil and English",
        "Your own tuned open model, served on a cloud GPU",
        "Benchmark report: latency, word error rate, answer accuracy and handoff rate",
        "Compliance pack and handover, presented to a client panel",
    ],
    why: "most course projects call a paid voice API in English. Here learners build every layer for Indian languages, run their own model on a cloud GPU, and meet a bank's privacy and compliance rules.",
    note: undefined,
    stack: {
        "Speech-to-text": [
            { n: "Whisper", l: L.openai, d: "faster-whisper" },
            { n: "AI4Bharat IndicConformer", i: "voice" },
            { n: "Sarvam AI", i: "voice" },
            { n: "Silero VAD", i: "audio" },
        ],
        "Answers from policy": [
            { n: "Llama 3.1 8B", l: L.meta, d: "LoRA-tuned" },
            { n: "vLLM", l: L.vllm, d: "on a cloud GPU" },
            { n: "LlamaIndex", l: `${ASSET}/images/tools/llamaindex.svg` },
            { n: "Qdrant", l: L.qdrant },
            { n: "LangGraph", l: L.langgraph },
        ],
        "Text-to-speech": [
            { n: "Sarvam AI", i: "voice" },
            { n: "ElevenLabs", i: "audio" },
            { n: "Indic Parler-TTS", l: L.hf },
        ],
        "Real time and telephony": [
            { n: "LiveKit", l: L.livekit, d: "WebRTC + SIP" },
            { n: "Pipecat", i: "network" },
            { n: "Redis", l: L.redis },
        ],
        "Security and compliance": [
            { n: "Caller verification", i: "lock" },
            { n: "Presidio", l: L.microsoft, d: "PII masking" },
            { n: "Call recording and audit log", i: "file" },
            { n: "Llama Guard", l: L.meta },
        ],
        "Deploy and LLMOps": [
            { n: "Docker", l: L.docker },
            { n: "Kubernetes", l: L.k8s, d: "NVIDIA GPUs" },
            { n: "FastAPI", l: L.fastapi },
            { n: "GitHub Actions", l: L.gha },
            { n: "Langfuse", l: L.langfuse },
            { n: "Grafana", l: L.grafana },
        ],
    },
};

/* ---------------------------------------------------------------------------------------------------------------- */
/* Capstone 01 of 05 · BFSI (brochure p. 48)                                                                         */
/* ---------------------------------------------------------------------------------------------------------------- */
const CLAIMS = {
    short: "BFSI capstone",
    video: "",
    thumb: `${ASSET}/images/fde-capstones/claims-triage`,
    name: "Claims Triage Agent: Insurance",
    title: "Claims Triage Agent: Every Claim Read, Routed and Checked for Fraud",
    modality: "Document AI + agents",
    signature: "Agents with a human approving every payout",
    lead: "Insurance",
    also: "Banking, NBFCs, health insurance TPAs, fintech",
    oneLiner: "Build an agent that reads claims arriving as emails, PDFs and photos, checks them against policy rules, routes the simple ones, flags fraud signals and leaves every payout decision to a human.",
    meta: [
        { label: "Level", value: "Advanced" },
        { label: "Elective", value: "A · BFSI" },
        { label: "Prepares you for", value: "Forward Deployed AI Engineer, AI Solutions Engineer" },
    ],
    brief: "An insurer's claims arrive as emails, PDFs and photos, and adjusters spend days reading them before anyone makes a decision. As the FDE, take the unseen brief, agree the rules and the success measures with the claims team, and deliver a triage agent the adjusters trust. Halfway through, the requirements change, as they do with real clients. Then you defend the system live.",
    description: "Learners build the ingestion for emails, PDFs and photos, extract each claim's fields and check them against the policy rules. An agent routes simple claims and flags fraud signals for an adjuster, and it never pays out on its own: every payout decision needs a human approval. Personal data is masked and each claim keeps an audit log. A dashboard shows processing time and accuracy, so the insurer can see what changed.",
    pipeline: [
        { step: "Ingest", text: "emails, PDFs and photos into one claim record" },
        { step: "Extract", text: "claim fields pulled out and checked against the policy rules" },
        { step: "Route", text: "an agent routes simple claims and flags fraud signals" },
        { step: "Approve", text: "a human approves every payout decision" },
        { step: "Protect", text: "PII masking and an audit log for each claim" },
        { step: "Report", text: "a dashboard for processing time and accuracy" },
    ],
    tools: [
        { layer: "Document AI", tools: ["Azure AI Document Intelligence", "Azure AI Foundry models"] },
        { layer: "Agent and rules", tools: ["LangGraph", "policy-rule checks", "human approval step"] },
        { layer: "Backend", tools: ["FastAPI", "PostgreSQL", "Celery"] },
        { layer: "Privacy and audit", tools: ["Microsoft Presidio (PII masking)", "audit log per claim"] },
        { layer: "Evals and observability", tools: ["golden claim set", "Langfuse traces"] },
        { layer: "Deploy", tools: ["Docker", "Kubernetes", "GitHub Actions"] },
    ],
    journey: weeks("an unseen brief from the claims team: claim types, policy rules and the success measures", "architecture, data flows and cost, reviewed before you build", "ingestion, extraction, routing and the approval step, scored on a golden set of claims", "the client changes the brief halfway; adapt the design and re-run the evals", "demo it live, defend your trade-offs on cost, risk and data, and hand over"),
    journeyAside: WEEKS_ASIDE,
    caseHead: "Triage agent",
    cases: [
        { industry: "Motor insurance", use: "Accident claims with photos", kpi: "Days to first decision" },
        { industry: "Health insurance", use: "Hospital bills and discharge papers", kpi: "Claims cleared per adjuster" },
        { industry: "Banking", use: "Chargeback and dispute requests", kpi: "Disputes closed within SLA" },
        { industry: "NBFC", use: "Loan document checks", kpi: "Turnaround time" },
        { industry: "Fintech", use: "KYC exception reviews", kpi: "Manual reviews per day" },
        { industry: "Travel insurance", use: "Delay and baggage claims", kpi: "Claims processed straight through" },
    ],
    deliverables: [
        "Repo with the agent, the extraction pipeline and infrastructure-as-code",
        "Live demo: a claim from the inbox to the approval queue",
        "Eval report: extraction accuracy, routing accuracy and fraud-flag recall",
        "Governance pack: PII masking, audit log and approval trail",
        ROOM,
    ],
    why: "insurers want AI that speeds up claims without paying out on its own. Learners build what a regulated client asks for: rule checks, fraud flags, a human approving every payout and an audit trail, with the RBI and IRDAI data rules taught in the BFSI elective.",
    stack: {
        "Document AI": [
            { n: "Azure AI Document Intelligence", l: AZURE },
            { n: "Azure AI Foundry", l: AZURE, d: "models" },
        ],
        "Agent and rules": [
            { n: "LangGraph", l: L.langgraph },
            { n: "Policy-rule checks", i: "shield" },
            { n: "Human approval step", i: "users" },
        ],
        Backend: [
            { n: "FastAPI", l: L.fastapi },
            { n: "PostgreSQL", l: L.postgres },
            { n: "Celery", i: "route" },
        ],
        "Privacy and audit": [
            { n: "Presidio", l: L.microsoft, d: "PII masking" },
            { n: "Audit log per claim", i: "file" },
        ],
        "Evals and observability": [
            { n: "Golden claim set", i: "flask" },
            { n: "Langfuse", l: L.langfuse, d: "traces" },
        ],
        Deploy: [
            { n: "Docker", l: L.docker },
            { n: "Kubernetes", l: L.k8s },
            { n: "GitHub Actions", l: L.gha },
        ],
    },
};

/* ---------------------------------------------------------------------------------------------------------------- */
/* Capstone 02 of 05 · Retail and E-commerce (brochure p. 49)                                                        */
/* ---------------------------------------------------------------------------------------------------------------- */
const SHOPPING = {
    short: "Retail capstone",
    video: "",
    thumb: `${ASSET}/images/fde-capstones/shopping-assistant`,
    name: "Shopping Assistant: Retail and E-commerce",
    title: "Shopping Assistant: Answers Shoppers, Recommends Only What Is in Stock",
    modality: "RAG + MCP + voice",
    signature: "Live stock and price lookups through MCP",
    lead: "E-commerce",
    also: "Quick commerce, fashion, electronics retail, D2C brands, marketplaces",
    oneLiner: "Build a shopping assistant that answers the questions a search bar can't, checks live stock and price before it recommends anything, and talks to shoppers in English and Hindi, by text or voice.",
    meta: [
        { label: "Level", value: "Advanced" },
        { label: "Elective", value: "B · Retail and E-commerce" },
        { label: "Prepares you for", value: "Applied AI Engineer, Forward Deployed AI Engineer" },
    ],
    brief: "Shoppers ask questions the search bar can't answer, and get recommended products that are out of stock. As the FDE, take the unseen brief from the e-commerce team, agree what the assistant may recommend and how success is measured, and roll it out safely to real shoppers. Halfway through, the requirements change. Then you defend it live.",
    description: "Learners build catalogue RAG with hybrid search, so the assistant understands what a shopper means, not just the words typed. Before it recommends anything, it looks up live stock and price through MCP, and it uses order history for suggestions. Shoppers can type or speak, in English or Hindi. Evals score answer accuracy and stock errors, and the assistant goes live gradually, behind a feature flag.",
    pipeline: [
        { step: "Search", text: "catalogue RAG with hybrid search over products and specs" },
        { step: "Stock", text: "live stock and price lookups through MCP" },
        { step: "Suggest", text: "suggestions based on order history" },
        { step: "Talk", text: "text and voice, in English and Hindi" },
        { step: "Evaluate", text: "evals for answer accuracy and stock errors" },
        { step: "Roll out", text: "a gradual rollout behind a feature flag" },
    ],
    tools: [
        { layer: "Search and retrieval", tools: ["Qdrant (hybrid search)", "catalogue and spec index"] },
        { layer: "Live data", tools: ["MCP servers for stock and price", "order history API"] },
        { layer: "Models", tools: ["AWS Bedrock"] },
        { layer: "Voice", tools: ["speech-to-text and text-to-speech in English and Hindi"] },
        { layer: "Application", tools: ["Next.js shopping assistant"] },
        { layer: "Evals and release", tools: ["Promptfoo", "feature flags", "A/B tests"] },
    ],
    journey: weeks("an unseen brief from the e-commerce team: the questions shoppers ask and what the assistant may recommend", "architecture, latency and cost per conversation, reviewed before you build", "catalogue RAG, live stock through MCP, voice, and evals for accuracy and stock errors", "the client changes the brief halfway; adapt the design and re-run the evals", "demo it live, defend your trade-offs, and hand over the rollout plan"),
    journeyAside: WEEKS_ASIDE,
    caseHead: "Assistant",
    cases: [
        { industry: "Fashion", use: "Size and fit questions", kpi: "Returns for wrong size" },
        { industry: "Quick commerce", use: "From a recipe to a basket", kpi: "Basket size" },
        { industry: "Electronics", use: "Spec comparisons", kpi: "Conversion on compared products" },
        { industry: "D2C brands", use: "Product finder on chat", kpi: "Assisted orders" },
        { industry: "Marketplaces", use: "Pre-sale questions on listings", kpi: "Pre-sale tickets" },
        { industry: "Home and furniture", use: "Room and size planning", kpi: "Out-of-stock recommendations" },
    ],
    deliverables: [
        "Repo with the assistant, the MCP servers and infrastructure-as-code",
        "Live demo by text and voice, in English and Hindi",
        "Eval report: answer accuracy, stock errors and latency",
        "Rollout plan behind a feature flag, with rollback",
        ROOM,
    ],
    why: "a shopping assistant that recommends an out-of-stock product loses the sale and the shopper's trust. Learners wire the model to live stock through MCP, measure stock errors with evals and roll out behind a flag, the way retail clients ship.",
    stack: {
        "Search and retrieval": [
            { n: "Qdrant", l: L.qdrant, d: "hybrid search" },
            { n: "Catalogue and spec index", i: "database" },
        ],
        "Live data": [
            { n: "MCP servers", l: L.mcp, d: "stock and price" },
            { n: "Order history API", i: "code" },
        ],
        Models: [{ n: "AWS Bedrock", l: BEDROCK }],
        Voice: [{ n: "Speech-to-text and text-to-speech", i: "voice", d: "English and Hindi" }],
        Application: [{ n: "Next.js", l: L.next, d: "shopping assistant" }],
        "Evals and release": [
            { n: "Promptfoo", i: "flask" },
            { n: "Feature flags", i: "target" },
            { n: "A/B tests", i: "chart" },
        ],
    },
};

/* ---------------------------------------------------------------------------------------------------------------- */
/* Capstone 03 of 05 · SaaS and Software (brochure p. 50)                                                            */
/* ---------------------------------------------------------------------------------------------------------------- */
const COPILOT = {
    short: "SaaS capstone",
    video: "",
    thumb: `${ASSET}/images/fde-capstones/inapp-copilot`,
    name: "In-App Copilot: SaaS and Software",
    title: "In-App Copilot: AI for Every Customer, With Usage Billing and No Data Leaks",
    modality: "Multi-tenant RAG + agents",
    signature: "Tenant isolation and usage billing",
    lead: "B2B SaaS",
    also: "HR tech, CRM and sales tools, fintech SaaS, developer tools, project management software",
    oneLiner: "Build an AI copilot inside a SaaS product for every customer: answers from each customer's own data, actions through the product's API, usage billed per tenant, and no customer ever seeing another's data.",
    meta: [
        { label: "Level", value: "Advanced" },
        { label: "Elective", value: "C · SaaS and Software" },
        { label: "Prepares you for", value: "AI Engineer, Forward Deployed AI Engineer" },
    ],
    brief: "A SaaS company wants an AI copilot inside its product, for every customer, without one customer ever seeing another's data. Each customer's usage has to be billed, and each plan needs its own limits. As the FDE, take the unseen brief, agree the plan with the product team, and ship a copilot that passes its evals on every release. Halfway through, the requirements change. Then you defend it live.",
    description: "Learners build multi-tenant RAG with tenant isolation, so each answer comes only from that customer's data. A copilot panel sits inside the product UI and takes actions through the product's own API. Usage is metered and billed per tenant, with rate limits and cost caps per plan. Evals run on every release, so a change that breaks quality never reaches customers.",
    pipeline: [
        { step: "Isolate", text: "multi-tenant RAG with tenant isolation" },
        { step: "Copilot", text: "a copilot panel inside the product UI" },
        { step: "Act", text: "actions through the product's own API" },
        { step: "Meter", text: "usage metering and billing per tenant" },
        { step: "Cap", text: "rate limits and cost caps per plan" },
        { step: "Evaluate", text: "evals that run on every release" },
    ],
    tools: [
        { layer: "Backend", tools: ["FastAPI", "PostgreSQL + pgvector (per-tenant filters)", "Redis (rate limits)"] },
        { layer: "Agent", tools: ["LangGraph", "the product's API as tools"] },
        { layer: "Front end", tools: ["React copilot panel"] },
        { layer: "Usage and billing", tools: ["usage metering per tenant", "cost caps per plan"] },
        { layer: "Evals and release", tools: ["eval suite in CI", "GitHub Actions"] },
        { layer: "Observability", tools: ["Langfuse traces"] },
    ],
    journey: weeks("an unseen brief from the product team: what the copilot does, for which plans, at what cost", "tenancy model, security and a cost model per plan, reviewed before you build", "multi-tenant RAG, the copilot panel, API actions, metering, and evals in CI", "the client changes the brief halfway; adapt the design and re-run the evals", "demo it live with two tenants, defend your trade-offs, and hand over"),
    journeyAside: WEEKS_ASIDE,
    caseHead: "Copilot",
    cases: [
        { industry: "HR tech", use: "Policy and payroll answers for each client company", kpi: "Support tickets per tenant" },
        { industry: "CRM", use: "Deal summaries and follow-ups", kpi: "Time to update the CRM" },
        { industry: "Project management", use: "Status reports from tasks", kpi: "Hours spent on status reports" },
        { industry: "Developer tools", use: "Docs and API assistant", kpi: "Time to first API call" },
        { industry: "Fintech SaaS", use: "Invoice and payment questions", kpi: "Tickets deflected" },
        { industry: "Analytics SaaS", use: "Questions on dashboards in plain English", kpi: "Weekly users of the copilot" },
    ],
    deliverables: [
        "Repo with the copilot, the metering and infrastructure-as-code",
        "Live demo with two tenants, their data kept apart",
        "Isolation test report: cross-tenant leak attempts, all blocked",
        "Usage and cost report per tenant and plan, with evals on every release",
        ROOM,
    ],
    why: "almost every SaaS company is adding a copilot, and the hard part is not the chat. It is tenant isolation, cost per customer and evals that stop a bad release, and that is what learners own here.",
    stack: {
        Backend: [
            { n: "FastAPI", l: L.fastapi },
            { n: "PostgreSQL + pgvector", l: L.postgres, d: "per-tenant filters" },
            { n: "Redis", l: L.redis, d: "rate limits" },
        ],
        Agent: [
            { n: "LangGraph", l: L.langgraph },
            { n: "The product's API as tools", i: "code" },
        ],
        "Front end": [{ n: "React", i: "screen", d: "copilot panel" }],
        "Usage and billing": [
            { n: "Usage metering per tenant", i: "chart" },
            { n: "Cost caps per plan", i: "target" },
        ],
        "Evals and release": [
            { n: "Eval suite in CI", i: "flask" },
            { n: "GitHub Actions", l: L.gha },
        ],
        Observability: [{ n: "Langfuse", l: L.langfuse, d: "traces" }],
    },
};

/* ---------------------------------------------------------------------------------------------------------------- */
/* Capstone 04 of 05 · Healthcare (brochure p. 51)                                                                   */
/* ---------------------------------------------------------------------------------------------------------------- */
const DISCHARGE = {
    short: "Healthcare capstone",
    video: "",
    thumb: `${ASSET}/images/fde-capstones/discharge-summaries`,
    name: "Discharge Summaries: Healthcare",
    title: "Discharge Summaries: Drafted Inside the Hospital, Reviewed by Clinicians",
    modality: "Private LLM + clinical documents",
    signature: "An open model served inside the client's cloud",
    lead: "Hospitals",
    also: "Diagnostic labs, clinics, health insurers, pharma, telemedicine",
    oneLiner: "Serve an open model inside a hospital's own cloud that drafts discharge summaries from notes, labs and medication lists, with a clinician reviewing every summary and no patient data leaving the network.",
    meta: [
        { label: "Level", value: "Advanced" },
        { label: "Elective", value: "D · Healthcare" },
        { label: "Prepares you for", value: "Forward Deployed AI Engineer, AI Solutions Architect" },
    ],
    brief: "Doctors spend hours writing discharge summaries, and patient data can't leave the hospital's network. As the FDE, take the unseen brief from the hospital, agree with its clinicians what a good summary looks like, and deploy a drafting assistant they can trust, inside the hospital's own cloud. Halfway through, the requirements change. Then you defend it live.",
    description: "Learners serve an open model inside the hospital's cloud, so no patient data leaves the network. Summaries are drafted from notes, labs and medication lists, and a clinician reviews each one before anything is saved. Patient details are masked and every action is logged. Each summary is checked against its source notes for hallucinations, and monitoring watches quality and drift after go-live.",
    pipeline: [
        { step: "Serve", text: "an open model served inside the hospital's cloud" },
        { step: "Draft", text: "summaries drafted from notes, labs and medication lists" },
        { step: "Review", text: "clinician review before anything is saved" },
        { step: "Protect", text: "PII masking and full audit trails" },
        { step: "Check", text: "hallucination checks against the source notes" },
        { step: "Monitor", text: "monitoring for quality and drift" },
    ],
    tools: [
        { layer: "Model serving", tools: ["an open model (Llama 3.1 8B)", "vLLM on a GPU"] },
        { layer: "Platform", tools: ["Kubernetes", "private VPC in the hospital's cloud"] },
        { layer: "Privacy and safety", tools: ["Microsoft Presidio (PII masking)", "NeMo Guardrails", "audit trail"] },
        { layer: "Quality checks", tools: ["hallucination checks against the source notes", "clinician edit tracking"] },
        { layer: "Monitoring", tools: ["Prometheus", "Grafana", "Langfuse"] },
        { layer: "Application", tools: ["clinician review screen"] },
    ],
    journey: weeks("an unseen brief from the hospital: the summary format, the clinicians' review step and the data rules", "architecture, GPU sizing and cost, and the data flows, reviewed before you build", "model serving, drafting, review, masking and hallucination checks, scored on test cases", "the client changes the brief halfway; adapt the design and re-run the evals", "demo it live, defend your trade-offs on cost, risk and data, and hand over"),
    journeyAside: WEEKS_ASIDE,
    caseHead: "Assistant",
    cases: [
        { industry: "Hospitals", use: "Discharge summaries", kpi: "Doctor hours per discharge" },
        { industry: "Diagnostic labs", use: "Report summaries for patients", kpi: "Report turnaround" },
        { industry: "Clinics", use: "Visit notes from the consult", kpi: "Time on notes per patient" },
        { industry: "Health insurers", use: "Pre-authorisation summaries", kpi: "Approval time" },
        { industry: "Pharma", use: "Adverse event case narratives", kpi: "Case processing time" },
        { industry: "Telemedicine", use: "Consult summaries", kpi: "Notes completed the same day" },
    ],
    deliverables: [
        "Repo with model serving and infrastructure-as-code",
        "Live demo: a summary drafted, reviewed by a clinician and saved",
        "Eval report: faithfulness to the source notes, hallucination rate and clinician edit rate",
        "Governance pack: data flows, PII masking and audit trail, against the DPDP Act and ABDM rules",
        ROOM,
    ],
    why: "hospitals can't send patient data to a public AI API. Learners serve their own model inside the client's network, keep a clinician in the loop and check every summary against its sources, the pattern regulated clients ask FDEs for.",
    stack: {
        "Model serving": [
            { n: "Llama 3.1 8B", l: L.meta, d: "an open model" },
            { n: "vLLM", l: L.vllm, d: "on a GPU" },
        ],
        Platform: [
            { n: "Kubernetes", l: L.k8s },
            { n: "Private VPC", i: "lock", d: "in the hospital's cloud" },
        ],
        "Privacy and safety": [
            { n: "Presidio", l: L.microsoft, d: "PII masking" },
            { n: "NeMo Guardrails", l: L.nvidia },
            { n: "Audit trail", i: "file" },
        ],
        "Quality checks": [
            { n: "Hallucination checks", i: "eye", d: "against the source notes" },
            { n: "Clinician edit tracking", i: "users" },
        ],
        Monitoring: [
            { n: "Prometheus", l: L.prometheus },
            { n: "Grafana", l: L.grafana },
            { n: "Langfuse", l: L.langfuse },
        ],
        Application: [{ n: "Clinician review screen", i: "screen" }],
    },
};

/* ---------------------------------------------------------------------------------------------------------------- */
/* Capstone 05 of 05 · Manufacturing (brochure p. 52)                                                                */
/* ---------------------------------------------------------------------------------------------------------------- */
const MAINTENANCE = {
    short: "Manufacturing capstone",
    video: "",
    thumb: `${ASSET}/images/fde-capstones/maintenance-agent`,
    name: "Maintenance Agent: Manufacturing",
    title: "Maintenance Agent: From Machine Alarm to Fix, Without an Hour of Searching",
    modality: "RAG + agents over sensor data",
    signature: "Agents that act on live sensor alarms",
    lead: "Factories",
    also: "Automotive, process plants, energy and utilities, pharma manufacturing, facilities",
    oneLiner: "Build an agent that takes a machine's alarm, reads the manuals, SOPs and past work orders, suggests likely causes and next steps, drafts the work order and runs safety checks before any recommendation.",
    meta: [
        { label: "Level", value: "Advanced" },
        { label: "Elective", value: "E · Manufacturing" },
        { label: "Prepares you for", value: "Applied AI Engineer, AI Solutions Engineer" },
    ],
    brief: "When a machine raises an alarm, technicians search manuals and old logs for an hour before they start the fix. As the FDE, take the unseen brief from the plant, agree with the maintenance team what the agent may suggest and how time saved is measured, and deploy it on the plant's cloud. Halfway through, the requirements change. Then you defend it live.",
    description: "Learners build RAG over manuals, SOPs and past work orders, and connect live alarm intake from sensors. When an alarm comes in, an agent suggests likely causes and next steps from the plant's own history, then drafts a work order in the maintenance system. Safety checks run before any recommendation reaches a technician, and a report shows the time saved per alarm.",
    pipeline: [
        { step: "Read", text: "RAG over manuals, SOPs and past work orders" },
        { step: "Listen", text: "live alarm intake from sensors" },
        { step: "Diagnose", text: "an agent suggests likely causes and next steps" },
        { step: "Work order", text: "a work order drafted in the maintenance system" },
        { step: "Safety", text: "safety checks before any recommendation" },
        { step: "Report", text: "a report on time saved per alarm" },
    ],
    tools: [
        { layer: "Sensor data", tools: ["TimescaleDB (alarm and sensor time series)"] },
        { layer: "Knowledge", tools: ["index of manuals, SOPs and past work orders"] },
        { layer: "Agent and integration", tools: ["LangGraph", "MCP server for the maintenance system"] },
        { layer: "Models", tools: ["Google Vertex AI"] },
        { layer: "Safety", tools: ["safety rule checks", "technician confirmation"] },
        { layer: "Observability", tools: ["OpenTelemetry", "Grafana"] },
    ],
    journey: weeks("an unseen brief from the plant: the alarms that cost the most time and what the agent may suggest", "architecture, data sources, safety rules and cost, reviewed before you build", "the knowledge index, alarm intake, the diagnosis agent and work orders, tested on past incidents", "the client changes the brief halfway; adapt the design and re-run the evals", "demo it live on an alarm, defend your trade-offs, and hand over"),
    journeyAside: WEEKS_ASIDE,
    caseHead: "Agent",
    cases: [
        { industry: "Automotive", use: "Assembly line stoppages", kpi: "Mean time to repair" },
        { industry: "Process plants", use: "Pump and compressor alarms", kpi: "Unplanned downtime" },
        { industry: "Energy and utilities", use: "Substation and turbine faults", kpi: "Time to first action" },
        { industry: "Pharma manufacturing", use: "Equipment deviations", kpi: "Deviation closure time" },
        { industry: "Facilities", use: "HVAC and lift faults", kpi: "Repeat call-outs" },
        { industry: "Food processing", use: "Packaging line jams", kpi: "Line availability" },
    ],
    deliverables: [
        "Repo with the agent, the alarm intake and infrastructure-as-code",
        "Live demo: an alarm turned into a drafted work order",
        "Eval report: cause suggestions against past incidents, and safety-check catches",
        "Report on time saved per alarm",
        ROOM,
    ],
    why: "factory data is messy: sensor streams, scanned manuals and years of work orders. Learners join them into one agent technicians can trust, with safety checks first, which is how industrial clients adopt AI.",
    stack: {
        "Sensor data": [{ n: "TimescaleDB", i: "database", d: "alarm and sensor time series" }],
        Knowledge: [{ n: "Manuals, SOPs and work orders", i: "file", d: "indexed for RAG" }],
        "Agent and integration": [
            { n: "LangGraph", l: L.langgraph },
            { n: "MCP server", l: L.mcp, d: "for the maintenance system" },
        ],
        Models: [{ n: "Google Vertex AI", l: GCP }],
        Safety: [
            { n: "Safety rule checks", i: "shield" },
            { n: "Technician confirmation", i: "users" },
        ],
        Observability: [
            { n: "OpenTelemetry", l: OTEL },
            { n: "Grafana", l: L.grafana },
        ],
    },
};

/** VaaniOS first, then the five elective capstones A to E */
export const FDE_CAPSTONES = [VAANIOS, CLAIMS, SHOPPING, COPILOT, DISCHARGE, MAINTENANCE];

/** the brochure's proofs (p. 53, "What an employer sees", and p. 49, "How every capstone is judged") */
export const FDE_CAPSTONE_PROOFS = ["A public repo with infrastructure-as-code", "A live deployment", "An evaluation report", "A Client Room defence"];
