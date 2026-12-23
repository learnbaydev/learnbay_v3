// Private copy for the FDE Career Transition page (22 Dec 2026), from src/components/fde-v4/projects.tsx: this branch's own copy serves its other pages unchanged.
"use client";
import { ASSET } from "@/v3/lib/asset";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, AudioLines, BadgeCheck, BarChart3, BookOpen, Bot, BrainCircuit, Briefcase, Building2, Check, Clock, Cloud, Code2, Cpu, Database, FileText, FlaskConical, Globe2, Hammer, Headset, HeartPulse, Layers, LineChart, MessagesSquare, MonitorPlay, Network, Rocket, Route, Search, Shield, Sparkles, TrendingUp, Users, Wallet, Wrench, Zap, } from "@/v3/components/icons";
import { CtaCounsel, SectionHead } from "@/v3/components/v9/cta";
import { cn } from "@/v3/lib/utils";
/* ---------- industry groups: four briefs each (client, 8 Dec 2026: "4 projects in every industries and 5 project
   in capstone"). A brief lands in a group by its own industry label; the red-team brief (a fintech client) sits
   with software and security, where its work is. ---------- */
const GROUPS = [
    { id: "finance", label: "Finance & Fintech", re: /finance|fintech|bfsi|capital/i },
    { id: "retail", label: "Retail & E-Commerce", re: /commerce|retail/i },
    { id: "logistics", label: "Logistics", re: /logistics/i },
    { id: "saas", label: "Software & Security", re: /saas|software/i },
    { id: "enterprise", label: "Enterprise & Consulting", re: /consulting|enterprise|\bhr\b/i },
];
const GROUP_BY_TITLE = [[/red-team/i, "saas"]];
/* Five more briefs so every industry has four (client, 8 Dec 2026: "If you are lacking with the projects, write a
   new strong project for the industry"). Each grows a project the V1 syllabus already names into a full client
   brief; the copy and the stage (the brochure's term and module) are the client's updated list of 8 Dec 2026. The kit's
   "20 client briefs" stays true. */
const EXTRA = [
    {
        stage: "Term 2 (Module 6)",
        industry: "Logistics",
        brands: ["ups", "fedex", "dhl"],
        title: "Freight Document Intelligence Pipeline",
        brief: "A freight forwarder's team keys bills of lading, invoices and customs forms into its TMS by hand, and one typo can hold a shipment at the border.",
        build: "A document AI pipeline that reads scanned and digital files with OCR and a vision model, validates each field against the shipment record and sends exceptions to a reviewer queue.",
        result: "95%+ field accuracy on a labelled document set, with every extracted field traceable to its place in the source.",
        stack: ["Python", "FastAPI", "PostgreSQL", "Celery", "Tesseract", "GPT-4o"],
        proves: ["Document AI", "Data validation"],
    },
    {
        stage: "Term 2 (Module 7)",
        industry: "Logistics",
        brands: ["fedex", "dhl", "ups"],
        title: "Last-Mile Delivery Exception Agent",
        brief: "Dispatchers at a parcel network chase failed deliveries, wrong addresses and driver delays across spreadsheets and chat groups.",
        build: "An agent that reads a live stream of delivery events, classifies each exception, messages the customer to confirm an address or a new slot, proposes the fix and acts only after a dispatcher approves.",
        result: "Every failed delivery triaged within 5 minutes, with each action approved and logged.",
        stack: ["LangGraph", "FastAPI", "Redis Streams", "PostgreSQL", "Twilio", "Langfuse"],
        proves: ["Agentic workflows", "Human approval"],
    },
    {
        stage: "Term 2 (Module 6)",
        industry: "E-Commerce",
        brands: ["walmart", "ikea", "amazon"],
        title: "Catalog Product Q&A Assistant",
        brief: "Shoppers leave product pages with unanswered questions on sizes, specs and comparisons, and support answers the same queries every day.",
        build: "A hybrid-search RAG assistant that answers spec questions from structured catalog data, opinion questions from customer reviews, and side-by-side product comparisons, each with cited sources, plus an eval set.",
        result: "Every answer cited to the catalog or a review, at 90%+ accuracy on the eval set.",
        stack: ["Qdrant", "Elasticsearch", "FastAPI", "Ragas", "Next.js"],
        proves: ["RAG", "Evals"],
    },
    {
        stage: "Term 4",
        industry: "Track A: Software & SaaS",
        brands: ["sap", "spotify", "stripe"],
        title: "Developer Agent for Code Migration",
        brief: "A SaaS team's Python backend is stuck on Pydantic v1 across 300 files, and every manual upgrade attempt means weeks of review.",
        build: "An agent that indexes the repository, plans the migration to Pydantic v2, edits files in small batches, runs the tests and opens pull requests for review.",
        result: "Migration pull requests that pass the existing test suite, with every change reviewed before merge.",
        stack: ["MCP", "LangGraph", "pytest", "GitHub Actions", "Semgrep"],
        proves: ["Coding agents", "Test gates"],
    },
    {
        stage: "Term 2 (Module 5)",
        industry: "Enterprise",
        brands: ["infosys", "wipro", "tcs"],
        title: "Enterprise Document Assistant on Azure",
        brief: "Employees at a large enterprise search five intranets and shared drives for one policy, and the answer changes with who they ask.",
        build: "A document Q&A assistant on Azure OpenAI with single sign-on, search filtered by the employee's role, and a citation on every answer.",
        result: "A citation on every answer, and no document shown to a role without access.",
        stack: ["Azure OpenAI", "Entra ID", "FastAPI", "Elasticsearch", "Next.js"],
        proves: ["Enterprise RAG", "Access control"],
    },
];
/* The client's edits to the kit's briefs for V4 (client, 8 Dec 2026, "fde-v4-industry-projects-updated.md": outcomes
   tied to test sets and simulated clients, role-played reviews marked, stacks corrected). V4 only: the shared lead kit,
   which V1, V2, V3 and V6 read, is unchanged. */
const V4_EDITS = {
    "Accounts Payable Automation Portal": { build: "Extraction of digital PDF invoices into structured fields with an LLM, PO matching with duplicate checks, a role-based approval portal and automated tests on every release.", result: "Approval inside one day, with invoice fields extracted at 95%+ accuracy on a labelled invoice set.", stack: ["FastAPI", "PostgreSQL", "Celery", "OpenAI", "Next.js", "Playwright"] },
    "Merchant Reconciliation Service": { result: "One million transactions matched in 10 minutes at 99.5% accuracy against a known answer set." },
    "Permission-Aware Knowledge Copilot": { build: "Hybrid RAG with access control, PII redaction before any model call, and a pass through a role-played InfoSec review." },
    "High-Availability AI with Disaster Recovery": { build: "Recovery targets agreed with the business, multi-region failover for the assistant and its data, and a timed disaster-recovery drill.", stack: ["Kubernetes", "Ollama", "Terraform", "Route 53", "Chaos Mesh"] },
    "Order Exception Resolution Agent": { result: "70% of exceptions resolved inside policy on a test set of failed orders." },
    "Real-Time Voice AI Agent for Customer Support": { build: "A real-time voice agent with interruption handling, wired to backend APIs and the CRM, with handover to a human agent, latency tests and monitoring.", result: "Voice-to-voice latency under one second, and 70% of simulated test calls resolved without a human." },
    "Conversational Analytics Platform": { result: "90%+ of answers correct on a golden question set, with row-level security." },
    "Delivery Operations Control Tower": { result: "Dashboard updates under 200 ms while ingesting 500 rider events a second." },
    "AIOps Incident Intelligence": { build: "One view of logs, metrics and traces, a root-cause agent, and the most common runbooks automated, tested on a demo application with injected faults.", result: "The true root cause in the top 3 suggestions for 75% of injected incidents." },
    "AI Red-Team & Security Sign-Off": { result: "All critical findings closed, and sign-off from a role-played CISO." },
    "Enterprise Deep Research Engine": { brands: ["pwc"], build: "A plan, search and verify research agent over the web and the firm's own documents that streams reports with inline citations, tracked for accuracy and cost per brief.", stack: ["LangGraph", "OpenAI / Claude", "Tavily", "Qdrant", "Next.js", "Ragas"] },
    "Private AI Platform": { build: "On a provided base cluster in an isolated network, a self-service platform with private model serving, private RAG, SSO, quotas and cost tracking.", result: "Any team ships an AI service in under an hour, with no traffic leaving the private network." },
};
const CAPSTONE = { id: "capstone", label: "Capstone" };
/* marks that live outside industry-logos: the consulting firms' logos from the client's Figma assets (transparent) */
const LOGO_FILE = {
    pwc: `${ASSET}/images/figma/co-pwc.webp`,
    kpmg: `${ASSET}/images/figma/co-kpmg.webp`,
    deloitte: `${ASSET}/images/figma/co-deloitte.webp`,
};
const logoSrc = (b) => LOGO_FILE[b] ?? `${ASSET}/images/industry-logos/${b}.svg`;
/* App-icon tiles (client, 8 Dec 2026, with a reference of app icons: "completely fill logos ... Empty space, not
   balanced logo. Fix it"): the tile is the brand's own colour (each SVG's fill, or a lockup's main colour) and the
   mark is drawn on it through a CSS mask, in white, or in the brand's second colour / ink where the fill is light. */
const BRAND = {
    sap: ["#0FAAFF"], dhl: ["#FFCC00", "#D40511"], fedex: ["#4D148C"], ups: ["#150400", "#FFB500"], razorpay: ["#0C2451"],
    paypal: ["#002991"], stripe: ["#635BFF"], hsbc: ["#DB0011"], barclays: ["#00AEEF"], goldmansachs: ["#7399C6"],
    amazon: ["#FF9900", "#1d1d1f"], flipkart: ["#2874F0", "#FFE11B"], walmart: ["#0071CE", "#FFC220"], airtel: ["#E40000"],
    phonepe: ["#5F259F"], netflix: ["#000000", "#E50914"], spotify: ["#1ED760", "#000000"], visa: ["#1A1F71"],
    accenture: ["#A100FF"], ikea: ["#0058A3", "#FFDB00"], shell: ["#FFD500", "#DD1D21"], siemens: ["#009999"], abb: ["#FF000F"],
    metlife: ["#1563A9"], zurich: ["#2B73C2"], aviva: ["#176FC1", "#FCCA12"], pfizer: ["#0093D0"], medtronic: ["#224A87"],
    gsk: ["#F36633"], bosch: ["#EA0016"], toyota: ["#EB0A1E"], schneiderelectric: ["#3DCD58"], generalelectric: ["#0870D8"],
    infosys: ["#007CC3"], wipro: ["#341C53"], tcs: ["#EE3984"], pwc: ["#FD5108"], kpmg: ["#00338D"], deloitte: ["#000000"],
};
/* each file's aspect (w / h) and the box its marks cover, as fractions of the file (x, y, w, h; measured in the
   browser, 8 Dec 2026). Most files are 24 x 24 boxes with a wide wordmark in a thin band, so "contain" left them as
   slivers; the tile sizes the ink itself. */
const INK = {
    sap: [1, 0, 0.253, 1, 0.495], dhl: [1, 0, 0.427, 1, 0.145], fedex: [1, 0, 0.362, 1, 0.275], ups: [1, 0.077, 0, 0.845, 1],
    razorpay: [1, 0.065, 0, 0.87, 1], paypal: [1, 0.075, 0, 0.85, 1], stripe: [1, 0.142, 0, 0.715, 1], hsbc: [1, 0, 0.25, 1, 0.5],
    barclays: [1, 0.037, 0, 0.925, 1], goldmansachs: [1, 0, 0.285, 1, 0.43], amazon: [1, 0, 0.045, 1, 0.91], flipkart: [1, 0.075, 0, 0.85, 1],
    walmart: [1, 0, 0.378, 1, 0.245], airtel: [1, 0, 0.005, 1, 0.99], phonepe: [1, 0, 0, 1, 1], netflix: [1, 0.225, 0, 0.55, 1],
    spotify: [1, 0, 0, 1, 1], visa: [1, 0, 0.338, 1, 0.325], accenture: [1, 0.028, 0, 0.945, 1], ikea: [1, 0, 0.3, 1, 0.4],
    shell: [1, 0, 0.035, 1, 0.93], siemens: [1, 0, 0.415, 1, 0.168], abb: [1, 0, 0.307, 1, 0.385], metlife: [4.545, 0.003, 0.011, 0.995, 0.977],
    zurich: [1.594, 0.003, 0.004, 0.995, 0.996], aviva: [1.389, 0.037, 0.049, 0.927, 0.903], pfizer: [2.439, 0, 0, 1, 1], medtronic: [5.797, 0.003, 0.014, 0.995, 0.971],
    gsk: [1, 0, 0.347, 1, 0.305], bosch: [1, 0, 0, 1, 1], toyota: [1, 0, 0.16, 1, 0.68], schneiderelectric: [1, 0, 0.013, 1, 0.975],
    generalelectric: [1, 0, 0, 1, 1], infosys: [1, 0, 0.315, 1, 0.37], wipro: [1, 0, 0.1, 1, 0.8], tcs: [1, 0, 0.185, 1, 0.63],
    pwc: [2.074, 0, 0, 1, 1], kpmg: [2.519, 0, 0, 1, 1], deloitte: [5.352, 0, 0, 1, 1],
};
/** marks that are a filled box with the name cut out: the tile takes the box's place */
const KNOCKOUT = new Set(["goldmansachs"]);
/** One brand mark as an app icon: the brand-colour tile, the mark's ink centred and sized to an equal optical area
 *  (a square mark at about 62% of the tile, a wordmark up to 84% of its width). */
function AppIcon({ b, className }) {
    const [bg, fg = "#ffffff"] = BRAND[b] ?? ["#1d1d1f"];
    const [a, fx, fy, fw, fh] = INK[b] ?? [1, 0, 0, 1, 1];
    const r = (fw * a) / fh;
    const knock = KNOCKOUT.has(b);
    let h = knock ? 1 / r : Math.min(0.66, Math.sqrt(0.38 / r));
    if (!knock && h * r > 0.84)
        h = 0.84 / r;
    const sh = h / fh;
    const sw = sh * a;
    const pct = (n) => `${(n * 100).toFixed(2)}%`;
    const mask = `url(${logoSrc(b)}) 0 0 / 100% 100% no-repeat`;
    if (knock) {
        // the name cut out of the box, drawn in white on the tile: the box becomes the tile
        const w = h * r;
        const both = `linear-gradient(#000 0 0), ${mask}`;
        return (<span aria-hidden className={cn("relative inline-flex shrink-0 overflow-hidden", className)} style={{ background: bg }}>
        <span className="absolute block overflow-hidden" style={{ left: pct(0.5 - w / 2), top: pct(0.5 - h / 2), width: pct(w), height: pct(h) }}>
          <span className="absolute block" style={{
                left: pct((-fx * sw) / w),
                top: pct((-fy * sh) / h),
                width: pct(sw / w),
                height: pct(sh / h),
                background: fg,
                mask: both,
                WebkitMask: both,
                maskComposite: "exclude",
                WebkitMaskComposite: "xor",
            }}/>
        </span>
      </span>);
    }
    return (<span aria-hidden className={cn("relative inline-flex shrink-0 overflow-hidden", className)} style={{ background: bg }}>
      <span className="absolute block" style={{
            left: pct(0.5 - (fx + fw / 2) * sw),
            top: pct(0.5 - (fy + fh / 2) * sh),
            width: pct(sw),
            height: pct(sh),
            background: fg,
            mask,
            WebkitMask: mask,
        }}/>
    </span>);
}
const EASE = [0.22, 1, 0.36, 1];
const AUTOPLAY_MS = 7000;
/* ---------- icon tile per brief (no brand marks: the kit's `brands` are decorative, never clients) ---------- */
const BY_TITLE = [
    [/voice/i, Headset],
    [/red-team|security/i, Shield],
];
const BY_INDUSTRY = [
    [/^track a/i, Code2],
    [/^track b|retail/i, BarChart3],
    [/^track c|enterprise/i, Building2],
    [/finance/i, FileText],
    [/logistics/i, Route],
    [/fintech/i, Wallet],
    [/consulting/i, Search],
    [/bfsi/i, Shield],
    [/commerce/i, Briefcase],
    [/capital/i, TrendingUp],
    [/cloud|saas/i, Cloud],
    [/\bhr\b/i, Users],
    [/insurance/i, BadgeCheck],
    [/health/i, HeartPulse],
    [/manufactur/i, Wrench],
    [/public/i, Globe2],
    [/energy|utilit/i, Zap],
];
/** a project's own icon, where its content names one (10-month FDE program, 22 Dec 2026) */
const ICONS = {
    voice: AudioLines,
    book: BookOpen,
    agent: Bot,
    brain: BrainCircuit,
    chart: BarChart3,
    code: Code2,
    chip: Cpu,
    data: Database,
    doc: FileText,
    test: FlaskConical,
    layers: Layers,
    monitor: LineChart,
    chat: MessagesSquare,
    screen: MonitorPlay,
    network: Network,
    launch: Rocket,
    search: Search,
    shield: Shield,
    money: Wallet,
    brief: Briefcase,
    cloud: Cloud,
    store: Building2,
    health: HeartPulse,
    client: Users,
    build: Hammer,
};
function iconOf(p) {
    if (p.icon && ICONS[p.icon])
        return ICONS[p.icon];
    return BY_TITLE.find(([re]) => re.test(p.title))?.[1] ?? BY_INDUSTRY.find(([re]) => re.test(p.industry))?.[1] ?? Sparkles;
}
/* ---------- console script: generated from the brief's title and stack only ---------- */
const STOP = new Set(["and", "the", "in", "for", "with", "to", "s", "a", "of"]);
/** "Zero-Downtime Go-Live in the Client's Cloud" -> "zero-downtime-go-live" */
export function slugOf(title) {
    return title
        .toLowerCase()
        .replace(/&/g, " ")
        .split(/[^a-z0-9]+/)
        .filter((w) => w && !STOP.has(w))
        .slice(0, 4)
        .join("-");
}
/** the usual first command for a tool in the FDE stacks; tools without one are listed in a closing comment */
const CMD = {
    FastAPI: () => "uvicorn app.main:app --reload",
    PostgreSQL: () => "psql -f db/schema.sql",
    "PostgreSQL RLS": () => "psql -f db/row_level_security.sql",
    Celery: () => "celery -A tasks worker",
    "Next.js": () => "npm run build",
    Playwright: () => "npx playwright test",
    Redis: () => "redis-cli ping",
    k6: () => "k6 run load/test.js",
    Python: () => "python -m ingest",
    pytest: () => "pytest -q",
    LangGraph: () => "langgraph dev",
    Qdrant: () => "docker run -d -p 6333:6333 qdrant/qdrant",
    Ragas: () => "python -m evals.ragas",
    Elasticsearch: () => "docker compose up -d elasticsearch",
    Presidio: () => "python -m pii.redact --engine presidio",
    MCP: () => "npx @modelcontextprotocol/inspector",
    Pipecat: () => "python bot.py",
    Langfuse: () => "docker compose up -d langfuse",
    "AWS EKS": (s) => `eksctl create cluster --name ${s}`,
    Terraform: () => "terraform apply",
    "Argo CD": (s) => `argocd app sync ${s}`,
    "GitHub Actions": () => "gh workflow run ci.yml",
    Trivy: (s) => `trivy image ${s}:latest`,
    Kubernetes: () => "kubectl apply -f k8s/",
    vLLM: () => "vllm serve ./model",
    "Chaos Mesh": () => "kubectl apply -f chaos/experiment.yaml",
    OpenTelemetry: () => "otelcol --config otel.yaml",
    Prometheus: () => "prometheus --config.file=prometheus.yml",
    garak: () => "python -m garak --probes promptinject",
    promptfoo: () => "npx promptfoo eval",
    Semgrep: () => "semgrep scan --config auto",
    Vault: (s) => `vault kv get secret/${s}`,
    Streamlit: () => "streamlit run app.py",
    Stripe: () => "stripe listen",
    dbt: () => "dbt build",
    Whisper: () => "whisper audio/sample.wav",
    LoRA: () => "python train_lora.py",
    Kafka: (s) => `kafka-topics --create --topic ${s}`,
    Flink: () => "flink run jobs/stream.jar",
    PostGIS: () => 'psql -c "CREATE EXTENSION postgis;"',
};
/** 3 to 5 lines: cd into the brief, up to 4 tool commands in stack order, then the remaining tools as a comment */
export function consoleLines(p) {
    const slug = slugOf(p.title);
    const cmds = p.stack.filter((t) => CMD[t]).slice(0, 4).map((t) => `$ ${CMD[t](slug)}`);
    const lines = [`$ cd ~/learnbay/${slug}`, ...cmds];
    const rest = p.stack.filter((t) => !CMD[t]);
    if (lines.length < 5 && rest.length)
        lines.push(`# + ${rest.join(", ")}`);
    return lines.slice(0, 5);
}
/* ---------- motion ---------- */
const listV = {
    hidden: {},
    show: { transition: { staggerChildren: 0.05, delayChildren: 0.04 } },
    exit: { opacity: 0, transition: { duration: 0.16, ease: EASE } },
};
const rowV = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};
const detailV = {
    hidden: { opacity: 0, y: 14, filter: "blur(6px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.42, ease: EASE, staggerChildren: 0.035, delayChildren: 0.14 } },
    exit: { opacity: 0, y: -8, filter: "blur(4px)", transition: { duration: 0.24, ease: EASE } },
};
const still = { hidden: {}, show: {}, exit: { opacity: 0, transition: { duration: 0 } } };
export function FdeV4Projects({ projects, note, guided, counts, program, programTitle, own, swap, }) {
    const reduce = !!useReducedMotion();
    // the briefs in industry-group order, so autoplay walks one group at a time
    const { items, groups } = useMemo(() => {
        if (own) {
            let k = 0;
            const items = projects.stages.flatMap((s) => s.items.map((p) => ({ ...p, stageLabel: s.label, theme: s.theme, n: k++, group: s.id })));
            return { items, groups: projects.stages.map((s) => ({ id: s.id, label: s.label, count: s.items.length })) };
        }
        const all = [
            ...projects.stages
                .filter((s) => s.id !== CAPSTONE.id)
                .flatMap((s) => s.items.map((p) => ({ ...p, ...V4_EDITS[p.title], ...swap?.[p.title], stageLabel: s.label, theme: s.theme }))),
            ...EXTRA.map(({ stage, ...p }) => ({ ...p, ...swap?.[p.title], stageLabel: stage, theme: "Guided project" })),
        ];
        const groupOf = (p) => GROUP_BY_TITLE.find(([re]) => re.test(p.title))?.[1] ?? GROUPS.find((g) => g.re.test(p.industry))?.id ?? GROUPS[GROUPS.length - 1].id;
        // no Capstone tab since 8 Dec 2026 (client: "Remove the Capstone tab from Industry Projects"): the six flagship
        // capstones have their own section above this one (./flagship.tsx)
        const order = [...GROUPS];
        let n = 0;
        const items = order.flatMap((g) => all.filter((p) => groupOf(p) === g.id).map((p) => ({ ...p, n: n++, group: g.id })));
        const groups = order.map((g) => ({ ...g, count: items.filter((p) => p.group === g.id).length })).filter((g) => g.count);
        return { items, groups };
    }, [projects, own, swap]);
    const [activeN, setActiveN] = useState(0);
    const active = items[activeN];
    const termId = active.group;
    const stage = groups.find((g) => g.id === termId) ?? groups[0];
    const list = items.filter((p) => p.group === termId);
    // the phone filter row: which edges still have chips beyond them, and the selected industry kept in view
    const filterRef = useRef(null);
    const [moreLeft, setMoreLeft] = useState(false);
    const [moreRight, setMoreRight] = useState(false);
    const onFilterScroll = () => {
        const el = filterRef.current;
        if (!el)
            return;
        setMoreLeft(el.scrollLeft > 4);
        setMoreRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
    };
    useEffect(() => {
        const el = filterRef.current;
        if (!el)
            return;
        const measure = () => {
            setMoreLeft(el.scrollLeft > 4);
            setMoreRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
        };
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        return () => ro.disconnect();
    }, []);
    useEffect(() => {
        const el = filterRef.current;
        const chip = el?.querySelector(`[data-group="${termId}"]`);
        if (!el || !chip || el.scrollWidth <= el.clientWidth)
            return;
        const left = chip.offsetLeft - el.offsetLeft;
        if (left < el.scrollLeft || left + chip.offsetWidth > el.scrollLeft + el.clientWidth)
            el.scrollTo({ left: Math.max(0, left - 4), behavior: reduce ? "auto" : "smooth" });
    }, [termId, reduce]);
    // autoplay: next brief every 7s while the section is on screen and untouched; hover pauses, any input stops it
    const sectionRef = useRef(null);
    const inView = useInView(sectionRef, { amount: 0.35 });
    const consoleRef = useRef(null);
    const seen = useInView(consoleRef, { once: true, amount: 0.4 });
    const [stopped, setStopped] = useState(false);
    const [hover, setHover] = useState(false);
    useEffect(() => {
        if (reduce || stopped || hover || !inView)
            return;
        const t = window.setTimeout(() => setActiveN((n) => (n + 1) % items.length), AUTOPLAY_MS);
        return () => window.clearTimeout(t);
    }, [activeN, inView, stopped, hover, reduce, items.length]);
    const stop = () => setStopped(true);
    // a group with more than five projects (the six capstones) shows five rows and scrolls for the rest (client,
    // 8 Dec 2026: "five projects at once, and add a scroll bar so that six project can be visible"). The cap is measured,
    // since a two-line title makes a taller row; the active row is kept in view as autoplay or the keys move on.
    const VISIBLE = 5;
    // a callback ref: with AnimatePresence "wait" the old group's list is still mounted while it fades out, so the
    // measure waits for the new list element itself
    const [listEl, setListEl] = useState(null);
    const [listMax, setListMax] = useState(undefined);
    useEffect(() => {
        const el = listEl;
        if (!el || el.children.length <= VISIBLE) {
            setListMax(undefined);
            return;
        }
        const measure = () => {
            const rows = el.children;
            if (rows.length <= VISIBLE)
                return;
            setListMax(rows[VISIBLE - 1].offsetTop + rows[VISIBLE - 1].offsetHeight - rows[0].offsetTop);
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        for (const r of Array.from(el.children))
            ro.observe(r);
        return () => ro.disconnect();
    }, [listEl, list.length]);
    useEffect(() => {
        const el = listEl;
        const row = tabs.current.get(activeN);
        if (!el || !row || listMax === undefined)
            return;
        const top = row.offsetTop; // the list is the rows' offset parent
        const bottom = top + row.offsetHeight;
        if (top < el.scrollTop)
            el.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
        else if (bottom > el.scrollTop + el.clientHeight)
            el.scrollTo({ top: bottom - el.clientHeight, behavior: reduce ? "auto" : "smooth" });
    }, [activeN, listEl, listMax, reduce]);
    // tablist: arrows, Home and End move within the term, selection follows focus
    const tabs = useRef(new Map());
    const onTabKey = (e) => {
        const i = list.findIndex((p) => p.n === activeN);
        const to = e.key === "ArrowDown" || e.key === "ArrowRight" ? (i + 1) % list.length
            : e.key === "ArrowUp" || e.key === "ArrowLeft" ? (i - 1 + list.length) % list.length
                : e.key === "Home" ? 0
                    : e.key === "End" ? list.length - 1
                        : -1;
        if (to < 0)
            return;
        e.preventDefault();
        setActiveN(list[to].n);
        tabs.current.get(list[to].n)?.focus();
    };
    // "Industry Projects: 20 Client Briefs, 14 You Build" -> "Industry Projects:" / "20 Client Briefs, " + accent "14 You Build"
    const [lead, tail] = (() => {
        const at = projects.h2.indexOf(":");
        return at < 0 ? [projects.h2, ""] : [projects.h2.slice(0, at + 1), projects.h2.slice(at + 1).trim()];
    })();
    const cut = tail.lastIndexOf(", ");
    const built = projects.h2.match(/(\d+)\s+you build/i)?.[1];
    const pills = counts ??
        [
            { value: String(projects.stages.reduce((n, s) => n + s.items.length, 0)), label: "client briefs" },
            built ? { value: built, label: "you build" } : null,
            guided ? { value: guided.split(" ")[0], label: guided.split(" ").slice(1).join(" ") } : null,
        ].filter(Boolean);
    // band: the kit's footnote ("Want more on your portfolio? AI Co-Lab ... BYOP ...") and the lede's project hours
    const ask = projects.footnote.match(/^[^?]+\?/)?.[0];
    const hours = projects.lede.match(/(\d[\d,]*\+?)\s+project hours/i)?.[1];
    const extras = [
        /AI Co-Lab/.test(projects.footnote) && { Icon: Sparkles, top: "AI Co-Lab", sub: "Live startup briefs" },
        /BYOP/.test(projects.footnote) && { Icon: Hammer, top: "BYOP", sub: "Your own idea" },
        // the 10-month program's brochure says "a project mentor" (22 Dec 2026)
        /\bwith your project mentor\b/.test(projects.footnote) ? { Icon: Users, top: "Project mentor", sub: "All the way" } : { Icon: Users, top: "1:1 mentor", sub: "For your projects" },
        hours && { Icon: Clock, top: `${hours} hours`, sub: "Of project work" },
    ].filter(Boolean);
    const spring = reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 };
    const Icon = iconOf(active);
    // stable per brief, so a parent re-render (hover, autoplay state) never restarts the typing
    const lines = useMemo(() => consoleLines(active), [active]);
    return (<section ref={sectionRef} id="projects" aria-labelledby="projects-title" className="v9-panel scroll-mt-[8.5rem]">
      <div className="v9-wrap v9-pad">
        {/* head: the syllabus section's pattern (tag, H2, lede on the left; the brochure on the right) */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead id="projects-title" tag="Hands-on, portfolio-ready" title={<>
                {lead}
                {tail ? (<span className="block">
                    {cut >= 0 ? tail.slice(0, cut + 2) : null}
                    <span className="text-[#1f4fe0]">{cut >= 0 ? tail.slice(cut + 2) : tail}</span>
                  </span>) : null}
              </>} lede={<p className="max-w-[60ch]">{projects.lede}</p>} className="[&_h2]:max-w-none"/>
          <CtaCounsel intent="brochure" className="self-start lg:self-auto" program={program} programTitle={programTitle}>
            {/* client, 8 Dec 2026: "Change the CTA to Project Handbook" */}
            Project Handbook
          </CtaCounsel>
        </div>

        {/* one container, like the syllabus card: terms and counts, the list beside the brief, the extras */}
        <div className="mt-10 rounded-[2rem] bg-[#f5f5f7] p-3 sm:p-4" onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)} onPointerDown={stop} onFocusCapture={stop}>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 px-1 pt-1">
            {/* phones (client, 9 Dec 2026: "Showing the steps in phone version could be more better ... think about users
            how they will think while visiting the website in the phone"): one swipeable row instead of chips wrapping
            into a grey blob; the far edge fades while there is more to swipe to, and the selected industry is kept in
            view. From 768px the chips wrap in their pill as before */}
            <div ref={filterRef} role="group" aria-label="Filter projects by industry" onScroll={onFilterScroll} data-more-right={moreRight || undefined} data-more-left={moreLeft || undefined} className={cn("inline-flex gap-1 rounded-full bg-[#e8e8ed] p-1 md:flex-wrap", "max-md:-mx-1 max-md:w-[calc(100%+0.5rem)] max-md:snap-x max-md:snap-mandatory max-md:scroll-px-1 max-md:overflow-x-auto max-md:[scrollbar-width:none] max-md:[&::-webkit-scrollbar]:hidden", "max-md:data-[more-right]:[mask-image:linear-gradient(to_right,#000_calc(100%-2.5rem),transparent)]", "max-md:data-[more-left]:[mask-image:linear-gradient(to_right,transparent,#000_2.5rem)]", "max-md:data-[more-left]:data-[more-right]:[mask-image:linear-gradient(to_right,transparent,#000_2.5rem,#000_calc(100%-2.5rem),transparent)]")}>
              {groups.map((s) => {
            const on = s.id === termId;
            return (<button key={s.id} type="button" aria-pressed={on} data-group={s.id} onClick={() => setActiveN(items.find((p) => p.group === s.id)?.n ?? 0)} className={cn("relative shrink-0 snap-start rounded-full px-3 py-2 text-[0.8125rem] max-md:min-h-10 max-md:px-3.5 font-semibold whitespace-nowrap transition-[background-color,color,box-shadow] duration-150 xl:px-4 xl:text-[0.875rem]", 
                // client, 8 Dec 2026: the selected group in black, the others on white. Background and text change
                // together on the button itself (a sliding pill left white text on white mid-slide)
                on
                    ? "bg-[#1d1d1f] text-white shadow-[0_1px_2px_rgb(0_0_0/0.12),0_4px_10px_-4px_rgb(0_0_0/0.3)]"
                    : "bg-white text-[#424245] hover:text-[#1d1d1f]")}>
                    <span className="relative">
                      {s.label}
                      <span className={cn("ml-1.5 text-[0.75rem] tabular-nums transition-colors duration-150", on ? "text-white/60" : "text-[#86868b]")}>{s.count}</span>
                    </span>
                  </button>);
        })}
            </div>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.875rem] text-[#6e6e73]">
              {pills.map((p) => (<li key={p.label}>
                  <span className="font-bold text-[#1d1d1f] tabular-nums">{p.value}</span> {p.label}
                </li>))}
            </ul>
          </div>

          <div className="mt-3 grid gap-3 sm:mt-4 sm:gap-4 lg:grid-cols-[19rem_minmax(0,1fr)] xl:grid-cols-[22rem_minmax(0,1fr)]">
            {/* the term's briefs: rows share the column's height, so the list always ends with the brief */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={termId} ref={setListEl} role="tablist" aria-orientation="vertical" aria-label={`${stage.label} projects`} onKeyDown={onTabKey} variants={reduce ? still : listV} initial="hidden" animate="show" exit="exit" className={cn("relative flex min-w-0 flex-col gap-1.5 self-start", list.length > VISIBLE && "overflow-y-auto overscroll-contain pr-1.5 [scrollbar-color:#c7c7cc_transparent] [scrollbar-width:thin]")} style={listMax !== undefined ? { maxHeight: listMax } : undefined}>
                {list.map((p) => {
            const on = p.n === activeN;
            return (<motion.button key={p.n} ref={(el) => {
                    if (el)
                        tabs.current.set(p.n, el);
                    else
                        tabs.current.delete(p.n);
                }} variants={reduce ? undefined : rowV} type="button" role="tab" id={`fv4p-tab-${p.n}`} aria-selected={on} aria-controls="fv4p-panel" tabIndex={on ? 0 : -1} onClick={() => setActiveN(p.n)} className={cn("group relative flex w-full items-center gap-3 rounded-[1rem] px-3.5 py-2.5 text-left transition-colors duration-300", on ? "" : "bg-white/50 hover:bg-white/85")}>
                      {on ? (<motion.span layoutId="fv4p-active" transition={spring} aria-hidden className="absolute inset-0 rounded-[1rem] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.06),0_0.75rem_1.75rem_-1rem_rgb(0_0_0/0.18)]"/>) : null}
                      <Mark p={p} on={on}/>
                      <span className="relative min-w-0 flex-1">
                        <span className={cn("block text-[0.875rem] leading-snug font-semibold tracking-[-0.01em]", on ? "text-[#1d1d1f]" : "text-[#424245]")}>{p.title}</span>
                        <span className="mt-0.5 block truncate text-[0.75rem] text-[#86868b]">
                          {p.industry}
                        </span>
                      </span>
                      <ArrowRight aria-hidden strokeWidth={2} className={cn("relative size-4 shrink-0 transition-[transform,color,opacity] duration-300", on ? "text-[#1f4fe0]" : "text-[#86868b] opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100")}/>
                    </motion.button>);
        })}
              </motion.div>
            </AnimatePresence>

            {/* the brief */}
            <div role="tabpanel" id="fv4p-panel" aria-labelledby={`fv4p-tab-${active.n}`} tabIndex={0} className="grid gap-5 rounded-[1.5rem] bg-white p-5 shadow-[0_1px_2px_rgb(0_0_0/0.04)] sm:p-6 xl:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] xl:gap-6">
              <div className="relative min-w-0">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div key={active.n} variants={reduce ? still : detailV} initial="hidden" animate="show" exit="exit">
                    <div className="flex flex-wrap items-center gap-2">
                      {active.brands.length ? (<span aria-hidden className="mr-1.5 flex items-center gap-1.5">
                          {/* one logo per industry project (client, 8 Dec 2026) */}
                          {active.brands.slice(0, 1).map((b) => (<AppIcon key={b} b={b} className="size-7 rounded-[0.5rem]"/>))}
                        </span>) : (<span aria-hidden className="mr-1.5 inline-flex size-7 items-center justify-center rounded-[0.5rem] bg-[#1f4fe0] text-white">
                          <Icon aria-hidden strokeWidth={1.9} className="size-4"/>
                        </span>)}
                      <span className="text-[0.8125rem] font-medium text-[#6e6e73]">
                        {/* no term or module label (client, 8 Dec 2026: "remove everywhere ... term 1, term 2") */}
                        <span className="font-semibold text-[#1f4fe0]">{active.industry}</span>
                      </span>
                    </div>
                    <h3 className="mt-3 text-[clamp(1.25rem,1.05rem+0.45vw,1.5rem)] leading-[1.2] font-bold tracking-[-0.03em] text-[#1d1d1f]">{active.title}</h3>
                    <p className="mt-2 text-[0.9375rem] leading-normal text-[#424245]">{active.brief}</p>
                    {active.build ? (<p className="mt-1.5 text-[0.875rem] leading-normal text-[#6e6e73]">
                      <span className="font-semibold text-[#1d1d1f]">What you ship: </span>
                      {active.build}
                    </p>) : null}

                    {active.stack.length ? <StackChips stack={active.stack}/> : null}

                    {/* the outcome as one line under a hairline (was a green box) */}
                    {active.result ? (<p className="mt-4 flex items-start gap-2.5 border-t border-[#ececf0] pt-3.5 text-[0.875rem] leading-snug text-[#1d1d1f]">
                      <span aria-hidden className="mt-px inline-flex size-[1.125rem] shrink-0 items-center justify-center rounded-full bg-[#248a3d] text-white">
                        <Check aria-hidden strokeWidth={3} className="size-3"/>
                      </span>
                      <span>
                        <span className="font-semibold text-[#1b7a34]">Target outcome: </span>
                        <span className="font-semibold">{active.result}</span>
                      </span>
                    </p>) : null}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* console: the same brief as a short command run (decorative; the text column carries the content). It takes the
            text column's height. From xl only: stacked under the brief below 1280px it doubled the card height */}
              <div ref={consoleRef} aria-hidden className="hidden min-h-[14rem] min-w-0 flex-col overflow-hidden rounded-[1rem] bg-[#1d1d1f] xl:flex">
                <div className="flex items-center gap-1.5 border-b border-white/[0.08] px-3.5 py-2.5">
                  <span className="size-2 rounded-full bg-[#ff5f57]"/>
                  <span className="size-2 rounded-full bg-[#febc2e]"/>
                  <span className="size-2 rounded-full bg-[#28c840]"/>
                  <p className="ml-2 min-w-0 flex-1 truncate text-center font-mono text-[0.6875rem] text-[#a1a1a6]">learnbay - {slugOf(active.title)}</p>
                  <span className="w-[3.25rem] shrink-0"/>
                </div>
                <ConsoleBody key={active.n} lines={lines} status={active.proves} run={seen} instant={reduce}/>
              </div>
            </div>
          </div>

          {/* the extras: one slim row (was a tall band) */}
          <div className="mt-3 flex flex-col gap-4 rounded-[1.5rem] bg-white px-6 py-4 sm:mt-4 lg:flex-row lg:items-center lg:gap-8">
            <p className="shrink-0 text-[1rem] leading-snug font-bold tracking-[-0.015em] text-[#1d1d1f]">{ask ?? projects.footnote}</p>
            <ul className="grid flex-1 grid-cols-2 gap-x-6 gap-y-3 sm:grid-cols-4">
              {extras.map((x) => (<li key={x.top} className="flex items-center gap-2.5">
                  <span aria-hidden className="inline-flex size-8 shrink-0 items-center justify-center rounded-[0.625rem] bg-[#dfe8ff] text-[#1f4fe0]">
                    <x.Icon aria-hidden strokeWidth={1.9} className="size-4"/>
                  </span>
                  <span className="min-w-0 text-[0.8125rem] leading-tight">
                    <span className="block font-semibold text-[#1d1d1f]">{x.top}</span>
                    <span className="block text-[#6e6e73]">{x.sub}</span>
                  </span>
                </li>))}
            </ul>
          </div>
        </div>

        {note ? <p className="mt-5 text-[0.875rem] leading-relaxed text-[#6e6e73]">{note}</p> : null}
      </div>
    </section>);
}
function StackChips({ stack }) {
    return (<>
      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Tools and stack">
        {stack.map((t) => (<li key={t} className="rounded-full bg-[#f5f5f7] px-2.5 py-1 text-[0.75rem] leading-[1.4] font-medium text-[#424245]">
            {t}
          </li>))}
      </ul>
    </>);
}
/** The row's lead mark: the brief's first industry brand in its own colours on a white tile, or its icon. */
function Mark({ p, on }) {
    const Icon = iconOf(p);
    const b = p.brands[0];
    const tile = cn("relative size-10 rounded-[0.75rem] transition-shadow duration-300", on && "shadow-[0_0.375rem_1rem_-0.5rem_rgb(0_0_0/0.35)]");
    return b ? (<AppIcon b={b} className={tile}/>) : (<span aria-hidden className={cn(tile, "inline-flex shrink-0 items-center justify-center bg-[#1f4fe0] text-white")}>
      <Icon aria-hidden strokeWidth={1.9} className="size-5"/>
    </span>);
}
/** Types the lines character by character (fast), fills the bar, then fades the status in. Remounted per brief. */
export function ConsoleBody({ lines, status, run, instant }) {
    const total = useMemo(() => lines.reduce((n, l) => n + l.length, 0), [lines]);
    const [count, setCount] = useState(0);
    useEffect(() => {
        if (instant || !run)
            return;
        const ends = new Set();
        lines.reduce((acc, l) => {
            ends.add(acc + l.length);
            return acc + l.length;
        }, 0);
        let c = 0;
        let timer = 0;
        const tick = () => {
            c += 1;
            setCount(c);
            if (c < total)
                timer = window.setTimeout(tick, ends.has(c) ? 240 : 22);
        };
        timer = window.setTimeout(tick, 320);
        return () => window.clearTimeout(timer);
    }, [lines, total, run, instant]);
    const shown = instant ? total : count;
    const done = shown >= total;
    const ratio = total ? shown / total : 1;
    let left = shown;
    const rows = lines.map((l) => {
        const s = l.slice(0, Math.max(0, Math.min(l.length, left)));
        left -= l.length;
        return s;
    });
    const typing = rows.findIndex((s, i) => s.length < lines[i].length);
    const last = done ? rows.length - 1 : typing;
    const stepsDone = rows.filter((s, i) => s.length === lines[i].length).length;
    return (<>
      <div className="flex-1 px-4 py-3 font-mono text-[0.75rem] leading-[1.6]">
        {rows.slice(0, last + 1).map((s, i) => (<div key={i} className="break-words whitespace-pre-wrap">
            {lines[i].startsWith("#") ? (<span className="text-[#6e6e73]">{s}</span>) : (<>
                <span className="text-[#30d158]">{s.slice(0, 2)}</span>
                <span className="text-[#f5f5f7]">{s.slice(2)}</span>
              </>)}
            {i === typing ? <Caret instant={instant}/> : null}
          </div>))}
        {done ? (<div>
            <span className="text-[#30d158]">$ </span>
            <Caret instant={instant}/>
          </div>) : null}
      </div>
      <div className="mx-4 h-[2px] overflow-hidden rounded-full bg-white/[0.07]">
        <div className={cn("h-full origin-left transition-[transform,background-color] duration-150 ease-linear", done ? "bg-[#30d158]" : "bg-[#6e8bff]")} style={{ transform: `scaleX(${ratio})` }}/>
      </div>
      <div className="mt-2.5 flex h-9 items-center justify-between gap-3 border-t border-white/[0.06] px-4 font-mono text-[0.6875rem] tracking-[0.14em] uppercase">
        <AnimatePresence mode="wait" initial={false}>
          {done ? (<motion.span key="live" initial={instant ? false : { opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35, ease: EASE }} className="flex min-w-0 items-center gap-2.5 text-[#30d158]">
              <LiveDot still={instant}/>
              <span className="truncate">Ready · {status.join(" · ")}</span>
            </motion.span>) : (<motion.span key="run" exit={{ opacity: 0, transition: { duration: 0.15 } }} className="flex items-center gap-2.5 text-[#6e6e73]">
              <span className="size-2 rounded-full bg-[#6e6e73]"/>
              Running
            </motion.span>)}
        </AnimatePresence>
        <span className="shrink-0 text-[#6e6e73] tabular-nums">
          {stepsDone}/{lines.length}
        </span>
      </div>
    </>);
}
function Caret({ instant }) {
    return (<motion.span className="ml-px inline-block h-[1.05em] w-[0.5em] translate-y-[0.18em] bg-[#6e8bff]" animate={instant ? undefined : { opacity: [1, 1, 0, 0] }} transition={{ duration: 1, repeat: Infinity, times: [0, 0.5, 0.5, 1], ease: "linear" }}/>);
}
function LiveDot({ still }) {
    return (<span className="relative inline-flex size-2 shrink-0">
      {still ? null : (<motion.span className="absolute inset-0 rounded-full bg-[#30d158]" animate={{ scale: [1, 2.6], opacity: [0.55, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}/>)}
      <span className="relative size-2 rounded-full bg-[#30d158]"/>
    </span>);
}
