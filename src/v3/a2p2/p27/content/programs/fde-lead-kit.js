import { EXPERIENCE, FDE_SCHEDULE, MONTHLY, PROGRAM, SKILLSNXT } from "@/v3/a2p2/content/locations/pilot/bangalore-fde";
/**
 * The main FDE program page's lead set-up (client, 4 Dec 2026: "No button shall push to another page", "Hero shall
 * have a lead form", "the changes on BLR City page ... Why are they not applied on the FDE page", "Make better
 * projects remove hours from the cards"). Forms, fee figures, scholarship and batches are the Bangalore FDE page's
 * (the same program); nothing here is new data.
 *
 * Projects: the FDE brochure's own 15 projects and 5 capstone briefs (the same list as the Bangalore FDE page), so
 * the page never shows work the program doesn't teach. The copy is written fresh for this page (no sentence shared
 * with the city page); titles, numbers, targets and stacks are the brochure's. Benchmarked on 4 Dec 2026 against
 * FDE Academy, Scaler, Interview Kickstart, upGrad, Masai and the FDE postings of OpenAI, Anthropic, Databricks,
 * Salesforce, Sierra, Decagon and Palantir: the list covers custom agents, MCP, RAG, text-to-SQL, evals, guardrails,
 * customer-cloud deployment, observability and discovery. No competitor shows hours on project cards.
 * `brands` are decorative industry marks (never clients or partners), as on the city page.
 */
const P = (industry, brands, title, brief, build, result, stack, proves) => ({
    industry,
    brands,
    title,
    brief,
    build,
    result,
    stack,
    proves,
});
/**
 * The same 20 briefs as the program page's own project slides (client, 4 Dec 2026: "revert back the design for FDE
 * course main Page - Just keep the updated content"): one slide per project, no hours, the stage and industry in the
 * slide's label. Built from FDE_LEAD_KIT below, so the copy lives in one place.
 */
export function fdeProjectSlides(kit) {
    let n = 0;
    return {
        h2: kit.projects.h2,
        sub: kit.projects.lede,
        note: "12 term projects for everyone, 1 of 3 specialisation projects for your track and 1 of 5 capstones, defended at Demo Day.",
        items: kit.projects.stages.flatMap((s) => s.items.map((p) => ({
            rank: `${String(++n).padStart(2, "0")} · ${s.label} · ${p.industry}`,
            title: p.title,
            description: `${p.brief} What you ship: ${p.build} Target: ${p.result}`,
            duration: "",
            icon: "",
        }))),
    };
}
const FORM_BASE = { program: PROGRAM, formLocation: "program_hero" };
export const FDE_LEAD_KIT = {
    path: "/artificial-intelligence/forward-deployed-engineer-course",
    heroForm: {
        ...FORM_BASE,
        title: "Request a Demo Session",
        perks: ["Fees & EMI", "Batch dates", "Live demo"],
        submit: "Book Live Demo Session",
        experience: [],
        intent: "demo",
        modeLabels: { online: "Live online", onlineSub: "From anywhere", offline: "Hybrid" },
        offlineWhere: "BTM Layout lab",
        done: { title: "Demo request received", body: "A counsellor will call {phone} on WhatsApp shortly with the fees, batch dates and your demo session slot." },
    },
    skillGapForm: {
        ...FORM_BASE,
        title: "Check Your AI Skill Gap",
        submit: "Start My 10-Minute Test",
        experience: EXPERIENCE,
        intent: "skill-gap",
        noMode: 1,
        redirect: SKILLSNXT,
        lead: "Take the test now and see how AI-ready you are, based on your background.",
        done: { title: "Opening your 10-minute test", body: "Taking you to your AI skill gap test on SkillsNxt now." },
    },
    scholarshipForm: {
        ...FORM_BASE,
        title: null,
        submit: "Check Scholarship Eligibility",
        experience: EXPERIENCE,
        formLocation: "program_fee",
        intent: "scholarship",
        done: { title: "Your profile is in for review", body: "A counsellor will call {phone} on WhatsApp shortly with your scholarship eligibility." },
    },
    heroFacts: [
        { title: `${MONTHLY}/month`, sub: "No-cost EMI" },
        { title: "350+ hiring partners", sub: "Placement assistance" },
    ],
    heroTrust: { rating: "4.7", source: "on Google", learners: "35,000+ learners since 2015" },
    collab: ["iitPatna", "ibm", "microsoft", "nasscom"],
    skillJump: "forward-deployed-engineer-course",
    feeMonthly: { amount: MONTHLY, note: "+ GST, on no-cost EMI." },
    scholarship: { title: "Scholarship up to 25%", body: "Get up to 25% off the fee, based on a quick profile review. Check your eligibility here, no call needed first." },
    // hybrid project sessions happen at the Bangalore lab, so the main page names the city
    schedule: { ...FDE_SCHEDULE, classroom: { ...FDE_SCHEDULE.classroom, title: "Hybrid, Bangalore", cta: "Book a Hybrid Demo" } },
    projects: {
        h2: "Industry Projects: 20 Client Briefs, 14 You Build",
        lede: "Each project opens with a client's problem and closes with something deployed and measured. Across the program that is 350+ project hours, on top of the guided hands-on labs in every module.",
        summary: [
            { value: "12", label: "Term projects, built by everyone" },
            { value: "1 of 3", label: "Specialisation project, matched to your track" },
            { value: "1 of 5", label: "Industry capstone, defended at Demo Day" },
        ],
        footnote: "Want more on your portfolio? AI Co-Lab gives you live briefs from AI startups, and with BYOP (Bring Your Own Project) a mentor helps you build your own idea.",
        stages: [
            {
                id: "term-1",
                label: "Term 1",
                theme: "Software foundations",
                pick: "You build all 3",
                items: [
                    P("Finance Ops", ["sap"], "Accounts Payable Automation Portal", "2,500 invoices a month take four days to approve at a SaaS company, and duplicate payments still get through.", "Invoice parsing with PO matching, a role-based approval portal and automated tests on every release.", "Approval inside one day, with invoice fields extracted at 95%+ accuracy.", ["FastAPI", "PostgreSQL", "Celery", "Next.js", "Playwright"], ["Full-stack delivery", "Test automation"]),
                    P("Logistics", ["dhl", "fedex", "ups"], "Delivery Operations Control Tower", "Ops leads at a quick-commerce network with 40 stores hear about rider delays from unhappy customers first.", "An SQL event model, a live WebSocket API and an alerting dashboard for the ops floor.", "Dashboard responses under 200 ms while serving 500 requests a second.", ["PostgreSQL", "Redis", "FastAPI", "Next.js", "k6"], ["Data modelling", "Performance under load"]),
                    P("Fintech", ["razorpay", "paypal", "stripe"], "Merchant Reconciliation Service", "A payment gateway's settlement files, gateway logs and ledger disagree on thousands of transactions.", "Reliable ingestion from all three sources, a matching engine and a secured, audited API.", "One million transactions matched in 10 minutes at 99.5% accuracy.", ["Python", "FastAPI", "PostgreSQL", "OAuth 2.0", "pytest"], ["Data pipelines", "API security"]),
                ],
            },
            {
                id: "term-2",
                label: "Term 2",
                theme: "GenAI and agents",
                pick: "You build all 4",
                items: [
                    P("Consulting", [], "Enterprise Deep Research Engine", "Analysts at a strategy firm spend two days on each brief, and every claim needs a traceable source.", "A plan, search and verify research agent that streams reports with inline citations, tracked for accuracy and cost per brief.", "A fully cited brief in 10 minutes, with citations 90%+ accurate.", ["LangGraph", "OpenAI / Claude", "Qdrant", "Next.js", "Ragas"], ["Agent design", "Evals"]),
                    P("BFSI", ["hsbc", "barclays", "goldmansachs"], "Permission-Aware Knowledge Copilot", "Four business units of a bank want one assistant, but no document or customer PII may cross unit lines.", "Hybrid RAG with access control, PII redaction before any model call, and a pass through the bank's InfoSec review.", "No data leakage across 200 access tests.", ["Qdrant", "Elasticsearch", "Presidio", "Entra ID", "Ragas"], ["Enterprise RAG", "Data security"]),
                    P("E-Commerce", ["amazon", "flipkart", "walmart"], "Order Exception Resolution Agent", "Each week, 300 failed orders at an online marketplace get sorted by hand, and any large refund waits for a manager.", "Order systems turned into MCP tools, an agent that finds the cause of each failed order and fixes it within policy, plus a staff approval screen.", "70% of exceptions resolved inside policy.", ["LangGraph", "MCP", "FastAPI", "Next.js", "Guardrails"], ["MCP integrations", "Human-in-the-loop agents"]),
                    P("E-Commerce", ["flipkart", "airtel", "phonepe"], "Real-Time Voice AI Agent for Customer Support", "A fast-growing e-commerce company fields 5,000+ calls a day on orders, returns and complaints, in several languages.", "A real-time voice agent wired to backend APIs and the CRM, load and latency tested, then deployed with live monitoring.", "A voice agent in production, taking live calls, with automated tests and monitoring around it.", ["Pipecat", "Deepgram", "ElevenLabs", "OpenAI", "FastAPI", "WebRTC", "Twilio", "Langfuse"], ["Voice AI", "Observability"]),
                ],
            },
            {
                id: "term-3",
                label: "Term 3",
                theme: "Production, scale and security",
                pick: "You build all 5",
                items: [
                    P("Logistics", ["dhl", "fedex", "ups"], "Zero-Downtime Go-Live in the Client's Cloud", "A national logistics firm's data cannot leave its own AWS account, and the go-live cannot cause downtime.", "Terraform infrastructure, GitOps with CI/CD, and canary releases that roll back on their own.", "Deploy with one command, and roll back in under 2 minutes.", ["AWS EKS", "Terraform", "Argo CD", "GitHub Actions", "Trivy"], ["Customer-cloud deployment", "CI/CD"]),
                    P("Capital Markets", ["goldmansachs", "barclays", "hsbc"], "High-Availability AI with Disaster Recovery", "A regional outage took a stock-broking assistant offline at market open, and the regulator now asks for RTO and RPO.", "Recovery targets agreed with the business, multi-region failover, and a timed disaster-recovery drill.", "Back online within 15 minutes, proven on a game day.", ["Kubernetes", "vLLM", "Terraform", "Route 53", "Chaos Mesh"], ["Reliability", "Regulated clients"]),
                    P("Cloud / SaaS", ["netflix", "spotify", "sap"], "AIOps Incident Intelligence", "On a B2B SaaS platform, engineers wade through 40,000 log lines per incident and fixes take three hours.", "One view of logs, metrics and traces, a root-cause agent, and the most common runbooks automated.", "The true root cause in the top 3 suggestions for 75% of incidents.", ["OpenTelemetry", "Prometheus", "Grafana", "LangGraph", "PagerDuty"], ["Observability", "Ops agents"]),
                    P("Fintech", ["phonepe", "razorpay", "visa"], "AI Red-Team & Security Sign-Off", "A digital lending app's CISO blocks go-live until there is a threat model, a pentest and proof of data protection.", "A threat model, attacks on the assistant with every finding fixed, and security gates added to CI.", "All critical findings closed, and a signed CISO approval.", ["OWASP LLM Top 10", "garak", "promptfoo", "Semgrep", "Vault"], ["Guardrails", "AI security"]),
                    P("HR Shared Services", ["accenture"], "Client Pilot: Discovery to Handover", "A role-played CHRO arrives with a vague brief, a doubtful IT team and two weeks for a pilot.", "Stakeholder discovery, a written SOW, a working prototype demoed in 48 hours, then runbooks and SLAs at handover.", "Signed scope of work, a working prototype, and runbooks the client team can own.", ["Discovery Canvas", "Streamlit", "LangGraph", "C4 Model"], ["Scoping", "Stakeholder management"]),
                ],
            },
            {
                id: "term-4",
                label: "Term 4",
                theme: "Specialisation track",
                pick: "You build 1, for your track",
                items: [
                    P("Track A: Software & SaaS", ["sap", "stripe", "razorpay"], "Multi-Tenant Product Copilot", "Forty client workspaces each need an assistant with their own permissions and billing.", "Per-tenant data isolation, streaming UX behind feature flags, usage metering and releases gated on evals.", "Live across tenants, with zero data crossing between them.", ["Next.js", "LangGraph", "PostgreSQL RLS", "Stripe", "Langfuse"], ["Multi-tenant AI", "Eval-gated releases"]),
                    P("Track B: Retail", ["amazon", "walmart", "ikea"], "Conversational Analytics Platform", "140 store managers want answers every day, and only three analysts can write the queries.", "A semantic layer, a text-to-SQL agent that corrects its own errors, and answers as charts with a short narrative.", "90%+ of answers correct, with row-level security.", ["Snowflake", "dbt", "Cube", "LangGraph", "Next.js"], ["Text-to-SQL", "Semantic modelling"]),
                    P("Track C: Enterprise", ["shell", "siemens", "abb"], "Private AI Platform", "Twelve teams want to ship AI, but no data may leave the company's private network.", "A self-service platform with on-prem model serving, private RAG, SSO, quotas and cost tracking.", "Any team ships an AI service in under an hour.", ["Kubernetes", "Terraform", "Backstage", "vLLM", "Vault"], ["Platform engineering", "On-prem AI"]),
                ],
            },
            {
                id: "capstone",
                label: "Capstone",
                theme: "Industry capstone",
                pick: "You pick 1 of 5, defended at Demo Day",
                items: [
                    P("Insurance", ["metlife", "zurich", "aviva"], "Autonomous Claims Processing", "Every month a general insurer receives 40,000 claims, mostly phone photos, hospital bills and scanned forms. Settlement takes 11 days, and fraud is rising.", "Document AI that reads every claim file, an agent that checks it against the policy and flags fraud risk, and a workbench where adjusters approve in one click.", "Settlement in 2 days, 60% of claims straight-through, and every decision audited.", ["Document AI", "LangGraph", "FastAPI", "Next.js", "Presidio", "Terraform"], ["Document AI", "Auditable agents"]),
                    P("Healthcare", ["pfizer", "medtronic", "gsk"], "Clinical Documentation Assistant", "Across a 12-hospital network, 1,800 doctors spend two hours of every day writing notes, and wrong billing codes get claims rejected by insurers.", "Consultation capture with PHI removed, fine-tuned drafting of notes and codes, and clinician review that writes back over FHIR.", "Documentation down to 45 minutes a day, rejections under 2%, and every note clinician-approved.", ["Whisper", "Presidio", "LoRA", "vLLM", "FHIR", "Kubernetes"], ["Fine-tuning", "Healthcare data privacy"]),
                    P("Manufacturing", ["bosch", "siemens", "toyota"], "Supply Chain Control Tower", "With 9 plants and 600 suppliers, an auto-parts maker only learns a part is late once the assembly line has stopped.", "Streaming ERP and supplier events, an agent that tests recovery scenarios before planners act, and an approval console for the planning team.", "Late parts flagged inside 4 hours, line stops held below 5 per quarter, and recovery options ranked.", ["Kafka", "LangGraph", "MCP", "PostgreSQL", "Next.js", "Terraform"], ["Streaming data", "Decision agents"]),
                    P("Public Sector", [], "Multilingual Citizen Assistant", "Citizens wait 25 minutes for answers on 200+ state schemes in five languages, and the data has to stay on-prem.", "Grounded multilingual RAG, voice and chat channels, and a handover to an officer with a case summary.", "Waits under 2 minutes, 5 languages over voice and chat, and 95%+ grounded answers.", ["vLLM", "Qdrant", "Bhashini", "Whisper", "Guardrails", "Kubernetes"], ["Multilingual RAG", "On-prem deployment"]),
                    P("Energy & Utilities", ["schneiderelectric", "abb", "generalelectric"], "Grid Outage Response Copilot", "In storms, a utility serving 4 million consumers gets 20x the usual calls while operators juggle alarms, meters and crews.", "Real-time alarm and meter correlation, a copilot that ranks restoration work, and automatic customer updates.", "Faults located in 45 minutes, updates every 30 minutes, and the 20x call spike handled.", ["Kafka", "Flink", "PostGIS", "LangGraph", "Twilio", "Terraform"], ["Real-time systems", "Operator copilots"]),
                ],
            },
        ],
    },
};
