import { ASSET } from "@/v3/lib/asset";
import { LOGO as L } from "@/v3/components/fde-v4/flagship-stack";
/**
 * FDE 10-month page (FDE Career Transition Program): the flagship projects section. VaaniOS first, the Term 2 client
 * project everyone builds (brochure pp. 4, 16, 17, 40, 43), then the five elective capstones A to E (pp. 57-62). The
 * week-by-week plan is p. 58 and the six judging points p. 59. Images only, no video.
 * Tools are each capstone page's own list, with the parts it names under "What you build".
 * Drafts for the academic team to check: `deliverables`, `cases` (the brochure's five industries, p. 57, with measures it names) and
 * the detail lines of the five capstone weeks (the brochure prints only the week titles).
 */
const AZURE = `${ASSET}/images/tools/azure.svg`;
const BEDROCK = `${ASSET}/images/tools/bedrock.svg`;
const GCP = `${ASSET}/images/tools/googlecloud.svg`;
const OTEL = `${ASSET}/images/tools/opentelemetry.svg`;
const LLAMAINDEX = `${ASSET}/images/tools/llamaindex.svg`;
/** every capstone, week by week (p. 58) */
const weeks = (brief, design, build, change, defend) => [
    { title: "Week 45: Get the brief", text: brief },
    { title: "Week 46: Design review", text: design },
    { title: "Week 47: Build and test", text: build },
    { title: "Week 48: Requirements change", text: change },
    { title: "Week 49: Client Room defence", text: defend },
];
const WEEKS = "Weeks 45-49";
const WEEKS_ASIDE = "Weeks 45-49, brief to Client Room";
const ROOM = "Handover guide and runbook, defended live in the Client Room";
/* VaaniOS, the Term 2 client project (pp. 4, 17) */
const VAANIOS = {
    short: "Voice agent",
    video: "",
    thumb: `${ASSET}/images/fde-flagship/vaanios`,
    name: "VaaniOS: Voice AI for a Retail Bank",
    title: "VaaniOS: A Multilingual Voice Agent for a Retail Bank",
    modality: "Voice AI",
    signature: "Voice AI in Indian languages",
    lead: "Retail banks",
    also: "Insurance, retail, SaaS, healthcare, manufacturing",
    oneLiner: "Build a voice agent that answers a bank's customers on the phone in Hindi, Tamil or English. It checks who is calling, answers from the bank's own policy documents and hands off to a human when it should.",
    meta: [
        { label: "When", value: "Term 2, weeks 24-29" },
        { label: "Project type", value: "Client project, built by everyone" },
        { label: "Languages", value: "Hindi, Tamil, English or a mix" },
    ],
    brief: "A bank's call centre can't keep up with callers. As the FDE, sit with the call-centre team and find the questions callers ask most. Agree with the bank what the bot will answer and how success is measured, then build it and run it inside the bank's own cloud. The twist: the bank's rules say hide personal details and record every call.",
    description: "You build every part, from hearing the caller to giving the answer. Speech-to-text turns the caller's voice into text, live. The caller is verified before anything is shared. The answer comes from the bank's own documents and is spoken back in the caller's language. When it should, the agent hands the call to a human with the context. Personal data is hidden, every call is logged, and the agent runs in the bank's cloud with tests before every release and live monitoring.",
    pipeline: [
        { step: "Speak", text: "the caller speaks Hindi, Tamil, English or a mix" },
        { step: "Transcribe", text: "speech-to-text turns the voice into text, live" },
        { step: "Verify", text: "the caller is verified before anything is shared" },
        { step: "Answer", text: "the answer comes from the bank's own policy documents" },
        { step: "Reply", text: "the answer is spoken in the caller's language" },
        { step: "Hand off", text: "to a human when it should, with the context" },
    ],
    tools: [
        { layer: "Speech-to-text", tools: ["Whisper", "Sarvam AI"] },
        { layer: "Answers from policy", tools: ["Llama (an open model)", "vLLM on a cloud GPU", "LlamaIndex", "Qdrant", "LangGraph"] },
        { layer: "Text-to-speech", tools: ["Sarvam AI", "ElevenLabs"] },
        { layer: "Live calls", tools: ["LiveKit", "Redis"] },
        { layer: "Security and compliance", tools: ["Caller verification", "Presidio (hides personal data)", "Call records and audit log", "NeMo Guardrails"] },
        { layer: "Deploy and monitor", tools: ["Docker", "Kubernetes", "FastAPI", "GitHub Actions", "Langfuse", "Grafana"] },
    ],
    // the brochure's own walk-through of this project (p. 4)
    journey: [
        { title: "Listen", text: "sit with the bank's call-centre team and find the questions callers ask most" },
        { title: "Agree the goal", text: "decide with the bank what the bot will answer, and how you'll measure success" },
        { title: "Build", text: "a voice bot that answers from the bank's own policy documents, in Hindi, Tamil or English" },
        { title: "Make it safe", text: "check who is calling, hide personal data and log every call for compliance" },
        { title: "Deploy", text: "run it inside the bank's own cloud, with tests before every release and live monitoring" },
        { title: "Hand over", text: "show the results, train the bank's team and find the next problem worth solving" },
    ],
    journeyAside: "How an FDE works, start to finish",
    caseHead: "Voice agent",
    cases: [
        { industry: "Banking", use: "Account, EMI and policy questions", kpi: "Reply time on a call" },
        { industry: "Insurance", use: "Claim status questions", kpi: "Calls handed to a human" },
        { industry: "Retail", use: "Product and stock questions", kpi: "Answer accuracy" },
        { industry: "SaaS", use: "Support questions answered from the docs", kpi: "Cost per answer" },
        { industry: "Healthcare", use: "Patient calls, with personal details hidden", kpi: "Calls with a full audit log" },
        { industry: "Manufacturing", use: "Questions on manuals and SOPs, asked by voice", kpi: "Search time saved" },
    ],
    deliverables: [
        "The full voice agent on your GitHub",
        "Live demo in Hindi, Tamil and English",
        "Test report: answer accuracy, reply time and handoffs",
        "Compliance record: caller checks, hidden personal data and call logs",
        "Handover guide and results, presented in the Client Room",
    ],
    why: "most AI courses stop at calling a ready-made AI. Here you build the whole call, from hearing the caller to handing over to a human, in Indian languages and under a bank's own rules.",
    stack: {
        "Speech-to-text": [
            { n: "Whisper", l: L.openai },
            { n: "Sarvam AI", i: "voice" },
        ],
        "Answers from policy": [
            { n: "Llama", l: L.meta, d: "an open model" },
            { n: "vLLM", l: L.vllm, d: "on a cloud GPU" },
            { n: "LlamaIndex", l: LLAMAINDEX },
            { n: "Qdrant", l: L.qdrant },
            { n: "LangGraph", l: L.langgraph },
        ],
        "Text-to-speech": [
            { n: "Sarvam AI", i: "voice" },
            { n: "ElevenLabs", i: "audio" },
        ],
        "Live calls": [
            { n: "LiveKit", l: L.livekit },
            { n: "Redis", l: L.redis },
        ],
        "Security and compliance": [
            { n: "Caller verification", i: "lock" },
            { n: "Presidio", l: L.microsoft, d: "hides personal data" },
            { n: "Call records and audit log", i: "file" },
            { n: "NeMo Guardrails", l: L.nvidia },
        ],
        "Deploy and monitor": [
            { n: "Docker", l: L.docker },
            { n: "Kubernetes", l: L.k8s },
            { n: "FastAPI", l: L.fastapi },
            { n: "GitHub Actions", l: L.gha },
            { n: "Langfuse", l: L.langfuse },
            { n: "Grafana", l: L.grafana },
        ],
    },
};
/* Capstone 01 of 05, BFSI (p. 58) */
const CLAIMS = {
    short: "BFSI capstone",
    video: "",
    thumb: `${ASSET}/images/fde-10-month/claims-triage`,
    name: "Claims Triage Agent: Insurance",
    title: "Claims Triage Agent: Simple Claims Routed, Fraud Signals Flagged",
    modality: "Document AI + agents",
    signature: "Agents with a human approving every payout",
    lead: "Insurance",
    also: "Banking, retail, SaaS, healthcare, manufacturing",
    oneLiner: "Build an agent that reads claims arriving as emails, PDFs and photos, checks them against the policy rules, routes the simple ones, flags fraud signals and leaves every payout decision to a human.",
    meta: [
        { label: "When", value: WEEKS },
        { label: "Elective", value: "A · BFSI" },
        { label: "Prepares you for", value: "Forward Deployed AI Engineer, AI Solutions Engineer" },
    ],
    brief: "Claims arrive as emails, PDFs and photos, and adjusters spend days reading them before anyone makes a decision. As the FDE, take the unseen brief, agree the rules and the success measures with the insurer, and deliver a triage agent the adjusters can use. The requirements change halfway. Then you defend it live.",
    description: "You build the intake for emails, PDFs and photos, pull out each claim's fields and check them against the policy rules. An agent routes simple claims and flags fraud signals, and a human approves every payout decision. Personal data is masked and each claim keeps an audit log. A dashboard shows processing time and accuracy.",
    pipeline: [
        { step: "Ingest", text: "emails, PDFs and photos come in" },
        { step: "Extract", text: "fields are pulled out and checked against the policy rules" },
        { step: "Route", text: "an agent routes simple claims and flags fraud signals" },
        { step: "Approve", text: "a human approves every payout decision" },
        { step: "Protect", text: "personal data (PII) is masked, with an audit log for each claim" },
        { step: "Report", text: "a dashboard shows processing time and accuracy" },
    ],
    tools: [
        { layer: "Reading documents", tools: ["Document Intelligence", "Azure AI Foundry"] },
        { layer: "Agent and rules", tools: ["LangGraph", "Policy-rule checks", "Human approval"] },
        { layer: "Privacy and monitoring", tools: ["Presidio", "Audit log for each claim", "Langfuse"] },
    ],
    toolsAside: "What you work with",
    journey: weeks("an unseen brief from the insurer: the claims, the policy rules and what success means", "your architecture, data flows and cost, reviewed before you build", "intake, field checks, routing and the approval step, scored with evals (tests for AI answers)", "the client changes the brief; adapt your design and test again", "demo it live, answer the panel on cost, risk and data, and hand over"),
    journeyAside: WEEKS_ASIDE,
    caseHead: "Triage agent",
    cases: [
        { industry: "Insurance", use: "Claims from emails, PDFs and photos", kpi: "Processing time per claim" },
        { industry: "Banking", use: "KYC and credit documents", kpi: "Field accuracy" },
        { industry: "Retail", use: "Supplier and catalogue documents", kpi: "Reading time per document" },
        { industry: "SaaS", use: "Support tickets, sorted and routed", kpi: "Routing accuracy" },
        { industry: "Healthcare", use: "Lab reports and consent forms", kpi: "Records with a full audit log" },
        { industry: "Manufacturing", use: "Maintenance logs and work orders", kpi: "Search time saved" },
    ],
    deliverables: [
        "The agent and its intake pipeline on your GitHub",
        "Live demo: a claim from the inbox to human approval",
        "Eval report: accuracy, routing and fraud flags",
        "Security record: PII masking, audit log and approvals",
        ROOM,
    ],
    why: "the agent speeds up the reading, and a person still decides every payout. You build what a regulated client needs: rule checks, fraud flags, human approval and an audit log, with the RBI and IRDAI data rules taught in the BFSI elective.",
    stack: {
        "Reading documents": [
            { n: "Document Intelligence", l: AZURE },
            { n: "Azure AI Foundry", l: AZURE },
        ],
        "Agent and rules": [
            { n: "LangGraph", l: L.langgraph },
            { n: "Policy-rule checks", i: "shield" },
            { n: "Human approval", i: "users", d: "for every payout" },
        ],
        "Privacy and monitoring": [
            { n: "Presidio", l: L.microsoft, d: "PII masking" },
            { n: "Audit log for each claim", i: "file" },
            { n: "Langfuse", l: L.langfuse },
        ],
    },
};
/* Capstone 02 of 05, Retail and E-commerce (p. 59) */
const SHOPPING = {
    short: "Retail capstone",
    video: "",
    thumb: `${ASSET}/images/fde-10-month/shopping-assistant`,
    name: "Shopping Assistant: Retail and E-commerce",
    title: "Shopping Assistant: Answers Shoppers, With Live Stock and Price",
    modality: "RAG + MCP + voice",
    signature: "Live stock and price lookups through MCP",
    lead: "E-commerce",
    also: "Banking, insurance, SaaS, healthcare, manufacturing",
    oneLiner: "Build a shopping assistant that answers the questions a search bar can't, checks live stock and price before it recommends anything, and talks to shoppers in English and Hindi, by text or voice.",
    meta: [
        { label: "When", value: WEEKS },
        { label: "Elective", value: "B · Retail and E-commerce" },
        { label: "Prepares you for", value: "Applied AI Engineer, Forward Deployed AI Engineer" },
    ],
    brief: "Shoppers ask questions the search bar can't answer, and get recommended products that are out of stock. As the FDE, take the unseen brief, agree what the assistant may recommend and how success is measured, and release it to shoppers step by step. The requirements change halfway. Then you defend it live.",
    description: "You build RAG over the product catalogue with hybrid search, so the assistant finds what a shopper means as well as the words they type. Before it recommends anything, it looks up live stock and price through MCP, and it uses order history for suggestions. Shoppers can type or speak, in English and Hindi. Evals score answer accuracy and stock errors, and the assistant goes live gradually behind a feature flag.",
    pipeline: [
        { step: "Search", text: "RAG (answers from your own data) over the catalogue, with hybrid search" },
        { step: "Stock", text: "live stock and price, looked up through MCP" },
        { step: "Suggest", text: "suggestions based on order history" },
        { step: "Talk", text: "text and voice, in English and Hindi" },
        { step: "Evaluate", text: "evals for answer accuracy and stock errors" },
        { step: "Roll out", text: "a gradual rollout behind a feature flag" },
    ],
    tools: [
        { layer: "Search", tools: ["Qdrant", "Product catalogue"] },
        { layer: "Live data and models", tools: ["MCP", "Order history", "AWS Bedrock"] },
        { layer: "Application and tests", tools: ["Next.js", "Text and voice", "Promptfoo", "Feature flag"] },
    ],
    toolsAside: "What you work with",
    journey: weeks("an unseen brief from the retailer: what shoppers ask and what the assistant may recommend", "your architecture, response time and cost, reviewed before you build", "catalogue search, live stock, voice, and evals for accuracy and stock errors", "the client changes the brief; adapt your design and test again", "demo it live, answer the panel on cost, risk and data, and hand over"),
    journeyAside: WEEKS_ASIDE,
    caseHead: "Assistant",
    cases: [
        { industry: "Retail", use: "Product questions, with live stock and price", kpi: "Stock errors" },
        { industry: "Banking", use: "Policy questions, with live account lookups", kpi: "Answer accuracy" },
        { industry: "Insurance", use: "Policy questions and live claim status", kpi: "Questions handed to a human" },
        { industry: "SaaS", use: "Product help, with live account details", kpi: "Cost per answer" },
        { industry: "Healthcare", use: "Staff questions on hospital policies", kpi: "Answers that cite a source" },
        { industry: "Manufacturing", use: "Questions on manuals, with live alarm data", kpi: "Search time saved" },
    ],
    deliverables: [
        "The assistant and its MCP connection on your GitHub",
        "Live demo by text and voice, in English and Hindi",
        "Eval report: answer accuracy and stock errors",
        "A gradual rollout behind a feature flag",
        ROOM,
    ],
    why: "an assistant is only useful if what it recommends can be bought. You connect the model to live stock and price, measure its stock errors and release it gradually, so a mistake reaches few shoppers.",
    stack: {
        "Search": [
            { n: "Qdrant", l: L.qdrant, d: "hybrid search" },
            { n: "Product catalogue", i: "database", d: "searched with RAG" },
        ],
        "Live data and models": [
            { n: "MCP", l: L.mcp, d: "stock and price" },
            { n: "Order history", i: "database" },
            { n: "AWS Bedrock", l: BEDROCK },
        ],
        "Application and tests": [
            { n: "Next.js", l: L.next },
            { n: "Text and voice", i: "voice", d: "English and Hindi" },
            { n: "Promptfoo", i: "flask" },
            { n: "Feature flag", i: "target", d: "gradual rollout" },
        ],
    },
};
/* Capstone 03 of 05, SaaS and Software (p. 60) */
const COPILOT = {
    short: "SaaS capstone",
    video: "",
    thumb: `${ASSET}/images/fde-10-month/inapp-copilot`,
    name: "In-App Copilot: SaaS and Software",
    title: "In-App Copilot: AI for Every Customer, With Usage Billing and Data Kept Apart",
    modality: "Multi-tenant RAG + agents",
    signature: "Tenant isolation and usage billing",
    lead: "B2B SaaS",
    also: "Banking, insurance, retail, healthcare, manufacturing",
    oneLiner: "Build an AI copilot inside a SaaS product for every customer (a tenant). It answers from that customer's own data, takes actions through the product's API and bills usage per tenant, and no customer ever sees another's data.",
    meta: [
        { label: "When", value: WEEKS },
        { label: "Elective", value: "C · SaaS and Software" },
        { label: "Prepares you for", value: "AI Engineer, Forward Deployed AI Engineer" },
    ],
    brief: "A SaaS company wants an AI copilot inside its product, for every customer, without one customer ever seeing another's data. As the FDE, take the unseen brief, agree what the copilot does and what each plan may use, and build one that passes its evals on every release. The requirements change halfway. Then you defend it live.",
    description: "You build multi-tenant RAG with tenant isolation, so each answer comes only from that customer's data. A copilot panel sits inside the product and takes actions through the product's own API. Usage is metered and billed per tenant, with rate limits and cost caps per plan. Evals run on every release.",
    pipeline: [
        { step: "Isolate", text: "RAG that keeps each customer's data apart" },
        { step: "Copilot", text: "a copilot panel inside the product UI" },
        { step: "Act", text: "actions through the product's own API" },
        { step: "Meter", text: "usage metering and billing per tenant" },
        { step: "Cap", text: "rate limits and cost caps per plan" },
        { step: "Evaluate", text: "evals that run on every release" },
    ],
    tools: [
        { layer: "Data and agent", tools: ["FastAPI", "pgvector", "LangGraph"] },
        { layer: "Inside the product", tools: ["React", "The product's own API"] },
        { layer: "Usage and release", tools: ["Usage metering per tenant", "Cost caps per plan", "GitHub Actions"] },
    ],
    toolsAside: "What you work with",
    journey: weeks("an unseen brief from the SaaS company: what the copilot does, for which plans", "how each customer's data stays apart, security and cost per plan, reviewed before you build", "RAG per tenant, the copilot panel, actions, metering, and evals on every release", "the client changes the brief; adapt your design and test again", "demo it live, answer the panel on cost, risk and data, and hand over"),
    journeyAside: WEEKS_ASIDE,
    caseHead: "Copilot",
    cases: [
        { industry: "SaaS", use: "A copilot for every customer, data kept apart", kpi: "Cost per tenant" },
        { industry: "Banking", use: "Policy answers limited to each role's access", kpi: "Blocked access attempts" },
        { industry: "Insurance", use: "Claims questions for each partner, kept apart", kpi: "Answer accuracy" },
        { industry: "Retail", use: "Sales and stock questions for each store", kpi: "Time to a stock report" },
        { industry: "Healthcare", use: "Answers from each hospital's own documents", kpi: "Actions in the audit log" },
        { industry: "Manufacturing", use: "Answers from each plant's own manuals and logs", kpi: "Usage per plant" },
    ],
    deliverables: [
        "The copilot and its usage metering on your GitHub",
        "Live demo of the copilot inside the product",
        "Eval report: answers that keep each customer's data apart",
        "Usage metering and billing per tenant, with cost caps",
        ROOM,
    ],
    why: "the hard part of a copilot is not the chat. It is keeping each customer's data apart, knowing what each one costs and stopping a bad release. You build all three.",
    stack: {
        "Data and agent": [
            { n: "FastAPI", l: L.fastapi },
            { n: "pgvector", l: L.postgres, d: "data kept apart per tenant" },
            { n: "LangGraph", l: L.langgraph },
        ],
        "Inside the product": [
            { n: "React", i: "screen", d: "copilot panel" },
            { n: "The product's own API", i: "code" },
        ],
        "Usage and release": [
            { n: "Usage metering per tenant", i: "chart" },
            { n: "Cost caps per plan", i: "target" },
            { n: "GitHub Actions", l: L.gha, d: "evals on every release" },
        ],
    },
};
/* Capstone 04 of 05, Healthcare (p. 61) */
const DISCHARGE = {
    short: "Healthcare capstone",
    video: "",
    thumb: `${ASSET}/images/fde-10-month/discharge-summaries`,
    name: "Discharge Summaries: Healthcare",
    title: "Discharge Summaries: Drafted Inside the Hospital, Reviewed by Clinicians",
    modality: "Private AI model + clinical notes",
    signature: "An open model served inside the client's cloud",
    lead: "Hospitals",
    also: "Banking, insurance, retail, SaaS, manufacturing",
    oneLiner: "Run an open model inside a hospital's own cloud that drafts discharge summaries from notes, labs and medication lists. A clinician reviews each one before it is saved, and no patient data leaves the network.",
    meta: [
        { label: "When", value: WEEKS },
        { label: "Elective", value: "D · Healthcare" },
        { label: "Prepares you for", value: "Forward Deployed AI Engineer, AI Solutions Architect" },
    ],
    brief: "Doctors spend hours writing discharge summaries, and patient data can't leave the hospital's network. As the FDE, take the unseen brief, agree with the hospital what a good summary looks like, and deploy a drafting assistant inside the hospital's own cloud. The requirements change halfway. Then you defend it live.",
    description: "You serve an open model inside the hospital's cloud, so no patient data leaves the network. Summaries are drafted from notes, labs and medication lists, and a clinician reviews each one before anything is saved. Patient details are masked and every action is logged. Each summary is checked against its source notes, and monitoring watches quality and drift.",
    pipeline: [
        { step: "Serve", text: "an open model, served inside the hospital's cloud" },
        { step: "Draft", text: "summaries drafted from notes, labs and medication lists" },
        { step: "Review", text: "a clinician reviews before anything is saved" },
        { step: "Protect", text: "personal data (PII) is masked, with full audit trails" },
        { step: "Check", text: "each summary is checked against the source notes" },
        { step: "Monitor", text: "monitoring for quality and drift" },
    ],
    tools: [
        { layer: "Running the model", tools: ["vLLM", "Kubernetes"] },
        { layer: "Privacy and safety", tools: ["Presidio", "NeMo Guardrails", "Clinician review"] },
        { layer: "Quality and monitoring", tools: ["Hallucination checks", "Grafana"] },
    ],
    toolsAside: "What you work with",
    journey: weeks("an unseen brief from the hospital: the summary, the review step and the data rules", "your architecture, GPU size, cost and data flows, reviewed before you build", "the model, drafting, review, masking and checks against the source notes", "the client changes the brief; adapt your design and test again", "demo it live, answer the panel on cost, risk and data, and hand over"),
    journeyAside: WEEKS_ASIDE,
    caseHead: "Drafting assistant",
    cases: [
        { industry: "Healthcare", use: "Discharge summaries from notes, labs and medication lists", kpi: "Writing time per summary" },
        { industry: "Insurance", use: "Claim file summaries for adjusters", kpi: "Reading time per claim" },
        { industry: "Banking", use: "Credit file summaries inside the bank's cloud", kpi: "Facts that match the source" },
        { industry: "Retail", use: "Stock reports drafted from store data", kpi: "Time per report" },
        { industry: "SaaS", use: "Support ticket summaries", kpi: "Cost per summary" },
        { industry: "Manufacturing", use: "Summaries of maintenance logs", kpi: "Quality and drift" },
    ],
    deliverables: [
        "The assistant and its deployment setup on your GitHub",
        "Live demo: a summary drafted, reviewed and saved",
        "Eval report: summaries checked against the source notes",
        "Security record: PII masking and full audit trails",
        ROOM,
    ],
    why: "a hospital can't send patient data outside its network. You run your own model inside it, keep a clinician in control and check every summary against its source, and the Healthcare elective covers consent, ABDM and patient privacy.",
    stack: {
        "Running the model": [
            { n: "vLLM", l: L.vllm, d: "serves an open model" },
            { n: "Kubernetes", l: L.k8s, d: "in the hospital's cloud" },
        ],
        "Privacy and safety": [
            { n: "Presidio", l: L.microsoft, d: "PII masking" },
            { n: "NeMo Guardrails", l: L.nvidia },
            { n: "Clinician review", i: "users" },
        ],
        "Quality and monitoring": [
            { n: "Hallucination checks", i: "eye", d: "against the source notes" },
            { n: "Grafana", l: L.grafana },
        ],
    },
};
/* Capstone 05 of 05, Manufacturing (p. 62) */
const MAINTENANCE = {
    short: "Manufacturing capstone",
    video: "",
    thumb: `${ASSET}/images/fde-10-month/maintenance-agent`,
    name: "Maintenance Agent: Manufacturing",
    title: "Maintenance Agent: From Machine Alarm to Work Order, Without the Long Search",
    modality: "RAG + agents over sensor data",
    signature: "Agents that act on live sensor alarms",
    lead: "Factories",
    also: "Banking, insurance, retail, SaaS, healthcare",
    oneLiner: "Build an agent that takes a machine's alarm, reads the manuals, SOPs (standard operating procedures) and past work orders, suggests likely causes and next steps, and drafts the work order, with safety checks first.",
    meta: [
        { label: "When", value: WEEKS },
        { label: "Elective", value: "E · Manufacturing" },
        { label: "Prepares you for", value: "Applied AI Engineer, AI Solutions Engineer" },
    ],
    brief: "When a machine raises an alarm, technicians search manuals and old logs for an hour before they start the fix. As the FDE, take the unseen brief, agree with the factory what the agent may suggest and how time saved is measured, and deliver an agent the technicians can use. The requirements change halfway. Then you defend it live.",
    description: "You build RAG over manuals, SOPs and past work orders, and connect live alarms from sensors. When an alarm comes in, an agent suggests likely causes and next steps, then drafts a work order in the maintenance system. Safety checks run before any recommendation, and a report shows the time saved per alarm.",
    pipeline: [
        { step: "Manuals", text: "RAG over manuals, SOPs and past work orders" },
        { step: "Alarms", text: "live alarms come in from sensors" },
        { step: "Diagnose", text: "an agent suggests likely causes and next steps" },
        { step: "Work order", text: "a work order is drafted in the maintenance system" },
        { step: "Safety", text: "safety checks run before any recommendation" },
        { step: "Report", text: "a report shows the time saved per alarm" },
    ],
    tools: [
        { layer: "Data and knowledge", tools: ["TimescaleDB", "Manuals, SOPs and work orders"] },
        { layer: "Agent and integration", tools: ["LangGraph", "MCP", "Google Vertex AI"] },
        { layer: "Safety and monitoring", tools: ["Safety checks", "OpenTelemetry"] },
    ],
    toolsAside: "What you work with",
    journey: weeks("an unseen brief from the factory: the alarms, the manuals and what the agent may suggest", "your architecture, data sources, safety checks and cost, reviewed before you build", "search over the manuals, live alarms, the agent and work orders, scored with evals", "the client changes the brief; adapt your design and test again", "demo it live, answer the panel on cost, risk and data, and hand over"),
    journeyAside: WEEKS_ASIDE,
    caseHead: "Agent",
    cases: [
        { industry: "Manufacturing", use: "Machine alarms turned into work orders", kpi: "Time saved per alarm" },
        { industry: "Retail", use: "Stock-out alerts turned into draft reorders", kpi: "Stock-outs missed" },
        { industry: "SaaS", use: "Service alerts traced to a likely cause", kpi: "Time to find the cause" },
        { industry: "Banking", use: "Fraud alerts prepared for a reviewer", kpi: "Review time per alert" },
        { industry: "Insurance", use: "Fraud signals on claims, prepared for an adjuster", kpi: "Processing time per claim" },
        { industry: "Healthcare", use: "Quality alerts on a clinical assistant", kpi: "Drift caught early" },
    ],
    deliverables: [
        "The agent and its alarm intake on your GitHub",
        "Live demo: an alarm turned into a drafted work order",
        "Eval report: suggested causes and safety checks",
        "Report on time saved per alarm",
        ROOM,
    ],
    why: "the answer to an alarm is spread across sensor data, manuals and old work orders. You join them in one agent, and safety checks run before a technician sees any advice.",
    stack: {
        "Data and knowledge": [
            { n: "TimescaleDB", i: "database", d: "sensor alarms over time" },
            { n: "Manuals, SOPs and work orders", i: "file", d: "searched with RAG" },
        ],
        "Agent and integration": [
            { n: "LangGraph", l: L.langgraph },
            { n: "MCP", l: L.mcp },
            { n: "Google Vertex AI", l: GCP },
        ],
        "Safety and monitoring": [
            { n: "Safety checks", i: "shield", d: "before any recommendation" },
            { n: "OpenTelemetry", l: OTEL },
        ],
    },
};
/** VaaniOS first, then the five elective capstones A to E */
export const FDE10_CAPSTONES = [VAANIOS, CLAIMS, SHOPPING, COPILOT, DISCHARGE, MAINTENANCE];
/** what every project ends with (pp. 59, 63); in the order of the section's icons: code, globe, chart, people */
export const FDE10_CAPSTONE_PROOFS = ["Your project on GitHub", "A live deployment", "Quality shown with evals", "A Client Room defence"];
