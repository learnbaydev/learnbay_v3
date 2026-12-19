
/**
 * The FDE course page's projects section (client, 19 Dec 2026: "Use the numbers, facts from the brochure", and "others as in
 * the brochure but decide the placement"). The FDE Accelerator brochure's own projects, term by term (pp. 14-17, 23,
 * 26-46): the 4 client projects (DeskPilot, VaaniOS, ShelfSense, CareScribe), the build that ends each of the 16
 * modules ("You build"), and Term 5's capstone, AI Co-Lab brief and your own project. Every title, problem, build,
 * twist and tool is the brochure's; "Target outcome" says what the brochure says each build proves. No hours and no
 * brand marks (the brochure: "Client names and briefs are realistic scenarios written for the program").
 * The term tabs are the stages (`own`), so the shared brief list and its edits are not used here.
 */
const P = (industry, title, brief, build, result, stack, proves) => ({
    industry,
    brands: [],
    title,
    brief,
    build,
    result,
    stack,
    proves,
});

export const FDE_PROJECTS = {
    h2: "FDE Projects: 10+ Projects, Each Built End to End",
    lede: "Every project starts with a client's problem and ends as a working system people can use: discovered, scoped, built, deployed, monitored and handed over. Not a notebook, not a demo.",
    summary: [
        { value: "10+", label: "projects, built end to end" },
        { value: "4", label: "client projects, one every term" },
        { value: "16", label: "module builds, one per module" },
    ],
    footnote: "Want more on your portfolio? AI Co-Lab gives you a live brief from one of 30+ AI startups, and with BYOP (Bring Your Own Project) mentors help you build your own idea.",
    stages: [
        {
            id: "term-1",
            label: "Term 1",
            theme: "FDE Essentials",
            pick: "All 5",
            items: [
                P("Client project · SaaS", "DeskPilot: A Support App With Its First AI Feature", "Support tickets pile up and the answers are buried in the docs. The twist: the client's login is Azure AD, not Google, so you rework the auth.", "A support app with SSO and AI answers that cite their sources.", "Presented to a client panel: cited answers behind the client's own login.", ["FastAPI", "PostgreSQL", "React", "SSO", "OpenAI"], ["Client delivery", "Adapting to change"]),
                P("Module 01 · Python for FDEs", "Client Data Onboarding Pipeline", "A client hands over a legacy export: CSVs, PDFs and a database dump, messy and inconsistent.", "Clean it, validate it and load it into PostgreSQL, with tests.", "Clean, validated client data in PostgreSQL, with tests that prove it.", ["Python", "pandas", "PostgreSQL", "pytest", "Claude Code"], ["Production Python", "Messy client data"]),
                P("Module 02 · Backend for AI Products", "Secure API Over Client Data", "Every AI feature sits behind an API, and that API has to be fast, secure and wired into the client's systems.", "A FastAPI service that streams answers, enforces roles through SSO and syncs with a client's CRM through webhooks.", "A streaming, role-secured API with docs a client team can use.", ["FastAPI", "PostgreSQL", "Redis", "Celery", "Docker"], ["APIs for AI", "Auth and SSO"]),
                P("Module 03 · Frontend and AI Product Design", "Demo-Ready AI Interface", "Clients judge AI by what they see, so the interface has to look clean and trustworthy, fast.", "A Next.js front end with streaming chat, citations and an approval step, built in a day for a client demo.", "A client-ready demo with citations and a human approval step.", ["React", "Next.js", "Streamlit", "Figma"], ["UX for AI", "Fast demos"]),
                P("Module 04 · AI Foundations and the FDE Way", "AI Opportunity Brief", "Before you build for a client, you need to know what they actually need.", "Interview a stakeholder, frame the problem and turn it into a scoped, costed AI use case with success metrics.", "A one-page scope with success metrics, ready for sign-off.", ["OpenAI", "Claude", "Hugging Face", "Jupyter"], ["Discovery", "Problem framing"]),
            ],
        },
        {
            id: "term-2",
            label: "Term 2",
            theme: "Generative AI",
            pick: "All 5",
            items: [
                P("Client project · BFSI", "VaaniOS: A Multilingual Voice Agent for a Retail Bank", "A retail bank's call centre can't keep up with callers. The twist: the bank's rules say hide personal details and record every call.", "A voice agent that verifies the caller, answers from the bank's own policy documents in Hindi, Tamil or English, and hands off to a human when it should.", "Presented to a client panel: answers in the caller's language, personal data hidden, every call logged.", ["Whisper", "LiveKit", "Sarvam AI", "vLLM", "Qdrant"], ["Voice AI", "Compliance"]),
                P("Module 05 · LLM Engineering", "Model Shoot-Out Report", "A client asks which model to use, and wants evidence, not guesswork.", "Compare three models on the client's real use case for quality, cost and latency, and recommend one.", "A recommendation backed by numbers on quality, cost and latency.", ["OpenAI", "Claude", "Gemini", "Llama", "Ollama"], ["Model choice", "Evals"]),
                P("Module 06 · RAG and Enterprise Knowledge", "Permission-Aware Policy Assistant", "Employees ask policy questions, and each role may only see some of the documents.", "An assistant that answers employee questions from policy documents, with citations, and only from documents each role is allowed to see.", "Cited answers, and no document shown to a role without access.", ["pgvector", "Qdrant", "LlamaIndex", "RAGAS"], ["Enterprise RAG", "Access control"]),
                P("Module 07 · Voice and Multimodal AI", "Bilingual Voice Bot", "Many Indian businesses serve customers on the phone, in many languages.", "A voice bot that answers account questions in Hindi and English, and hands off to a human when it should.", "Answers in the caller's language, and a clean handoff to a human.", ["Whisper", "LiveKit", "Sarvam AI", "ElevenLabs"], ["Voice AI", "Indian languages"]),
                P("Module 08 · Fine-Tuning and Small Models", "Small Model vs Large Model", "Sometimes the cheapest, safest answer is a small model the client controls.", "Fine-tune a small open model for a client task and show, with numbers, where it beats a large API model on cost.", "Before-and-after evals and the cost per request, side by side.", ["Hugging Face", "Unsloth", "vLLM"], ["Fine-tuning", "Cost engineering"]),
            ],
        },
        {
            id: "term-3",
            label: "Term 3",
            theme: "Agentic AI",
            pick: "All 4",
            items: [
                P("Client project · Retail", "ShelfSense: Agents That Run Store Operations", "Stock reports take days, so stores miss stock-outs. The twist: in week two, a second warehouse system arrives.", "Agents that answer questions over sales data and draft reorders for a manager to approve.", "Presented to a client panel: reorders drafted from live data, each one approved by a person.", ["LangGraph", "MCP", "SQL agents", "Human approval", "Evals"], ["Agentic AI", "Adapting to change"]),
                P("Module 09 · AI Agents", "AI Data Analyst Agent", "Clients don't want a chatbot. They want work done, with a person in control.", "An agent that connects to a database, answers business questions with generated SQL and charts, and asks before running anything costly.", "Answers with SQL and charts, and an approval before any costly query.", ["LangGraph", "CrewAI", "OpenAI Agents SDK"], ["AI agents", "Human in the loop"]),
                P("Module 10 · MCP and Enterprise Integration", "MCP Server for Internal Tools", "An agent is only as useful as the systems it can reach.", "Exposes a client's ticketing and CRM systems to agents through MCP, with per-user permissions and logs.", "Agents that reach ticketing and CRM with per-user permissions, every action logged.", ["MCP", "n8n", "Copilot Studio", "Bedrock Agents", "Vertex AI"], ["Integration", "Least privilege"]),
                P("Module 11 · Agent Reliability", "Release-Blocking Eval Suite", "An agent that works nine times out of ten can't go live.", "An eval suite in CI that catches a broken agent and blocks the release before it reaches users.", "A broken agent caught and blocked in CI, before any user sees it.", ["LangSmith", "Langfuse", "DeepEval", "Promptfoo"], ["Agent evals", "Release safety"]),
            ],
        },
        {
            id: "term-4",
            label: "Term 4",
            theme: "Deploy and Enterprise AI",
            pick: "All 6",
            items: [
                P("Client project · Healthcare", "CareScribe: A Clinical Notes Assistant, Deployed In-House", "Doctors lose hours every day writing notes. The twist: no patient data may leave the hospital's network.", "A notes assistant inside the hospital's cloud that hides patient details and logs every action.", "Presented to a client panel: deployed in-house, with patient data kept inside the network.", ["Open models", "Kubernetes", "LLMOps", "Presidio", "Observability"], ["Private deployment", "Governance"]),
                P("Module 12 · Cloud, MLOps and LLMOps", "Eval-Gated Deployment Pipeline", "A demo isn't a deployment. AI ships to the client's cloud only when the evals pass.", "A pipeline that blocks promotion when evals fail, rolls out through a canary and rolls back on its own.", "Releases that ship only when evals pass, and roll back on their own.", ["Bedrock", "Azure AI Foundry", "Vertex AI", "Kubernetes", "GitHub Actions"], ["LLMOps", "Three clouds"]),
                P("Module 13 · AIOps and Observability", "On-Call Dashboard and Runbook", "Once it's live, you own it, and problems have to be fixed before the client notices.", "Dashboards, alerts and an incident runbook for a live AI service, tested in a simulated outage.", "A simulated outage caught and handled with your own runbook.", ["OpenTelemetry", "Grafana", "Prometheus", "Langfuse"], ["Observability", "Incident response"]),
                P("Module 14 · AI Governance and Security", "Governance Pack", "Enterprises say no to AI that can't pass a security review.", "A security and compliance pack for an AI system: data flows, risks, controls and an audit trail.", "A pack ready for a client's security and compliance review.", ["Presidio", "Guardrails AI", "NeMo Guardrails"], ["Governance", "Security review"]),
                P("Module 15 · AI System Design and Enterprise Architecture", "A Solution Design You Defend", "An FDE designs the whole system, not one service, and has to defend it to a CTO.", "A full architecture, security model and rollout plan for an enterprise AI assistant.", "Defended to a CTO panel, with a three-year cost model.", ["C4", "Structurizr", "draw.io"], ["System design", "Architecture"]),
                P("Module 16 · FDE Client Engineering", "Proposal, Demo and Handover", "This is what makes you an FDE, not just an AI engineer: scoping the work, selling it, delivering it and getting it adopted.", "A costed proposal, a live executive demo and a full handover pack for one client engagement.", "A proposal, a demo and a handover pack for one engagement.", ["SOW", "ROI model", "Runbook"], ["Scoping and pricing", "Adoption"]),
            ],
        },
        {
            id: "term-5",
            label: "Term 5",
            theme: "Client Delivery",
            pick: "All 3",
            items: [
                P("Capstone · Your industry", "Your Capstone: An Unseen Brief From Your Industry", "An unseen brief from the industry you choose: BFSI, Retail and E-commerce, SaaS, Healthcare or Manufacturing. The twist: the requirements change halfway.", "The whole system, from discovery to handover, in Weeks 28-32.", "Defended live in the Client Room.", [], ["End-to-end delivery", "Client Room defence"]),
                P("AI Co-Lab · AI startup", "AI Co-Lab: A Live Brief From an AI Startup", "A small team, one of 30+ AI startups, and a real problem from its founders.", "Take the brief, agree the plan with the founders, build with mentors, then deploy it and present it to the client.", "A client deployment to walk any interviewer through, and the AI Co-Lab dual certificate.", [], ["Team delivery", "A live client"]),
                P("BYOP · Your own idea", "Your Own Project: Build Your Own AI Product", "A problem from work, or an idea of your own, built across the program with mentors beside you.", "Scope it in Term 1, add your data in Term 2, make it act in Term 3, ship it in Term 4 and present it in Weeks 27-32.", "Your own AI product, deployed and live.", [], ["Product thinking", "Ownership"]),
            ],
        },
    ],
};

export const FDE_PROJECT_COUNTS = FDE_PROJECTS.summary;
