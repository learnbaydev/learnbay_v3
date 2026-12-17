import { teachingTime } from "./fde-hours";
import { depthGrid, readinessCharts } from "./fde-depth";
import { AIM_IT, AIM_POSTINGS, CO_LAB, INDIA_BLOG, NATIONAL, LEARNBAY, PROGRAM_PAGE, VIDEO, a, buildFdeBlog, criteriaTable, ext, h2, h3, itemList, lineup, nationalTable, numbered, p, quick, reviewId, reviews, slug, } from "./fde-blog-kit";
import { FDE_PUNE_BLOG_LINKS, FDE_PUNE_BLOG_PANEL } from "./fde-pune-blog-links";
import { ASSET } from "@/v3/lib/asset";
const OWN = (p) => (/^https?:/.test(ASSET) ? `${ASSET}${p}` : `https://www.learnbay.co${ASSET}${p}`);

/**
 * /blogs/best-forward-deployed-engineer-courses-in-pune (new, 4 Dec 2026), in the structure and voice of the
 * Bangalore FDE blog (pilot/bangalore-fde-blog.ts), built with fde-blog-kit.ts.
 *
 * Keyword split (no cannibalisation): this blog owns "best FDE / forward deployed engineer courses in Pune" (research
 * intent, a comparison). The Pune FDE city page (CITY) owns "forward deployed engineer course / FDE course / FDE
 * training in Pune" (enrol intent), and the India blog owns the India comparison. This page links to the city page
 * with varied anchors and never uses its exact title phrase as a heading.
 *
 * Uniqueness pass (4 Dec 2026): every review's what/diff/keep is written for this blog (the kit's shared wording is
 * overridden through rw()), and all prose, H2s, anchors and CTA labels are this blog's own. Facts are unchanged, and
 * every block, CTA, card and internal link of the Bangalore template is kept.
 *
 * Second pass (7 Dec 2026): the kit's table-facing Program fields (format, cert, placement, grid, rating, fee cells,
 * spec) are reworded through rw(); the comparison tables are built here with this blog's own column order and
 * captions; the kit's constant blocks (background, role, FDE day, specialisations, syllabus PDF, compare and skill-gap
 * CTAs, salary table) are local; and the review labels, lineup copy and criteria intro are post-processed. Facts are
 * the kit's, word for word in substance.
 *
 * Learnbay is live online in Pune, with optional classroom labs and counselling visits at the Viman Nagar centre
 * (client, 8 Dec 2026, replacing the 4 Dec "counselling only" rule). National program facts: fde-blog-kit.ts (official pages, re-checked 4 Dec 2026). Pune facts
 * (Ethans Tech, the other institutes, market, jobs and pay) were read at their sources on 4 Dec 2026.
 *
 * Local-first rework (client, 8 Dec 2026, against doorway risk): the full reviews are Learnbay plus the four Pune
 * institutes with an FDE classroom (re-checked 8 Dec 2026); the national online programs moved to one short table
 * (kit nationalTable) linking to their reviews in the India blog, so this list no longer repeats the India list.
 */
export const FDE_PUNE_BLOG_SLUG = "best-forward-deployed-engineer-courses-in-pune";
const URL = `https://www.learnbay.co/blogs/${FDE_PUNE_BLOG_SLUG}`;

const CITY = "/artificial-intelligence/forward-deployed-engineer-course-in-pune";
const AI_BLOG = "/blogs/best-ai-courses-in-pune";
const AI_CITY = "/datascience/pune/artificial-intelligence-ai-course-training-pune";
const COVER = `${ASSET}/images/blog/best-fde-courses-pune-cover-1200.webp`;
const DATE = "4 December 2026";
/** tables built from PROGRAMS: Learnbay facts read 4 Dec, the Pune institutes re-checked 8 Dec */
const READ = "4 December 2026 (Pune institutes re-checked on 8 December 2026)";

// Sources, each read on 4 Dec 2026
// KPMG in India + AMCHAM whitepaper, 3 Jun 2026: 500+ GCCs in Pune, 130+ entered or expanded since 2024
const KPMG_PUNE = "https://kpmg.com/in/en/insights/2026/06/pune-a-strong-growth-frontier-for-global-capability-centers-in-india.html";
// CXOToday, 4 Nov 2026, citing FDE Academy's talent study: Pune 12% of India's FDE talent pool
const CXO_TALENT = "https://cxotoday.com/media-coverage/bengaluru-leads-while-hyderabad-emerges-as-a-growing-fde-hub-study-by-fde-academy/";
// Naukri: 110 Pune listings (Accenture 17 of them); HCLTech FDSE 8-12 yrs, 25-35 LPA; Blitzy (Magarpatta), EPAM, Opus
const NAUKRI_PUNE = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Glassdoor: 89 Pune listings (Persistent, Qualys, Dassault Systemes, IFS, Google Cloud, EPAM, Wipro, Accenture)
const GD_PUNE_JOBS = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Glassdoor Pune pay: average INR 8,10,000 on 3 salaries, "44% lower than the national average"
const GD_PUNE_PAY = "https://www.glassdoor.co.in/Salaries/pune-forward-deployed-engineer-salary-SRCH_IL.0,4_IM1072_KO5,30.htm";
// Glassdoor India pay: average base INR 12.6L, range INR 9L-18L, 50 salaries
const GD_INDIA_PAY = "https://www.glassdoor.co.in/Salaries/forward-deployed-engineer-salary-SRCH_KO0,25.htm";
// levels.fyi India: median total comp INR 31,71,632, 15 salaries, updated 4 Dec 2026
const LEVELS = "https://www.levels.fyi/t/software-engineer/title/forward-deployed-engineer/locations/india";
// Xebia, 20 Aug 2026: new Pune office, 250 seats, "AI-first delivery"
const XEBIA = "https://xebia.com/news/xebia-opens-new-pune-office/";
// Enterprise Times, 2 Apr 2026: Wolters Kluwer's new Pune office, its largest global engineering hub
const WOLTERS = "https://enterprisetimes.in/latest-news/wolters-kluwer-inaugurates-new-ai-center-in-pune/";
// QAD, 11 May 2026: QAD / Redzone AI-focused hub in Pune
const QAD = "https://www.qad.com/press-release/qad-redzone-strengthens-ai-commitment-with-new-pune-hub-inauguration";
const rw = (pr, r) => ({ ...pr, ...r, spec: { ...pr.spec, ...r.spec } });

const ETHANS = {
    title: "Ethans Tech: Forward Deployed Engineer (FDE) Course, Wakad, Kharadi and Shivajinagar",
    short: "Ethans Tech",
    program: "Forward Deployed Engineer (FDE) Course",
    provider: "Ethans Tech",
    page: { href: "https://ethans.co.in/course/forward-deployed-engineer-training-in-pune/", label: "ethans.co.in" },
    duration: "6 months, hybrid",
    fee: "Not published",
    total: "Not published",
    feeSort: null,
    classroom: "Yes, Wakad, Kharadi and Shivajinagar",
    presence: "Classrooms in Wakad, Kharadi and Shivajinagar, with hybrid online and offline classes",
    format: "Hybrid: classroom and online, weekday or weekend",
    cert: "Ethans Tech certificate, endorsed by FutureSkills Prime",
    placement: "Career support, 500+ company tie-ups stated",
    placementCalled: "Job assistance (EthansX Career Services)",
    placementWhat: "Resume, profile and interview guidance for eligible students after completion, an internship-integrated program, and tie-ups with 500+ companies as stated on the page",
    grid: ["Yes, with access control", "Yes, with MCP", "Not named", "Yes, with Kubernetes basics", "Yes, evals, PII and prompt injection", "Not a module", "Yes, discovery to handover and user training"],
    rating: "4.6 on Google (4,028 reviews), Wakad head office",
    what: "Six months, nine modules and a capstone. The engineering base comes first: Python with software engineering essentials, then APIs and system integration (FastAPI, OAuth, JWT, webhooks, CRMs, ERPs and legacy data), SQL and data pipelines using Pandas and Airflow basics, and cloud and DevOps on AWS or Azure, which takes in Docker, Kubernetes basics, CI/CD, logging, monitoring and cost basics. The AI half moves from GenAI foundations to RAG over enterprise knowledge with access control, then agentic AI and tool use (LangChain, LangGraph, MCP and human-in-the-loop steps), then evaluation, guardrails and security, where evals, PII, prompt injection, LangSmith and the DPDP Act are covered. A consulting and client delivery module walks from discovery calls, scoping, solution design documents and estimates through to demos, documentation, handover and user training, and the capstone deploys a solution for a client from start to finish.",
    diff: "Three Pune centres, in Wakad, Kharadi and Shivajinagar, so the west and east IT belts are both within reach, with sessions mixing classroom and online. Its client delivery module spells out every stage of an engagement, from discovery calls and estimates to handover and user training, and mentors acting as the client review the capstone. The page presents the course as an advanced certification in collaboration with the IIT Technology Innovation Hubs (TIH), with guest lectures from IIT professors.",
    keep: "No fee is published; the page offers a Check Fees button, a Rs. 5,000 registration fee that counts towards the course fee and at most two instalments, and it states that fees are non-refundable and non-transferable. You will not find fine-tuning, A2A or AI system design in its module list, and Kubernetes stays at a basics level. The page's 700 hours are described as student workload, with no split between live and self-study time, and the IIT guest lectures are virtual and separate from the regular curriculum.",
    spec: {
        best: "Pune developers wanting classroom sessions in Wakad, Kharadi or Shivajinagar",
        duration: "6 months, hybrid (\"700 hours\" of student workload; live teaching hours not stated)",
        fee: "Not published",
        placement: "Career support for eligible students, with internship integration",
    },
};

const SEVENMENTOR = {
    title: "SevenMentor: Forward Deployed Engineer Course, FC Road and Four More Pune Branches",
    short: "SevenMentor",
    program: "Forward Deployed Engineer Course in Pune",
    provider: "SevenMentor",
    page: { href: "https://www.sevenmentor.com/forward-deployed-engineer-course-in-pune", label: "sevenmentor.com" },
    duration: "12 months",
    fee: "From INR 1,20,000",
    total: "Taxes not stated",
    feeSort: 120000,
    classroom: "Yes, FC Road (head branch), Chinchwad, Hadapsar, Kharadi and Baner",
    presence: "Head branch on FC Road, Shivajinagar, with branches in Chinchwad, Hadapsar, Kharadi and Baner; classroom or live online",
    format: "Classroom or live online, weekday or weekend",
    cert: "SevenMentor's own certificate; no university or partner named",
    placement: "Placement assistance, no guarantee",
    placementCalled: "Placement assistance, interview call assistance and placement drives",
    placementWhat: "Resume and CV preparation, a GitHub project presentation, technical and scenario-based mock interviews, career counselling and placement drives; the page says completing the course does not guarantee a role",
    grid: ["Yes, hybrid RAG with knowledge graphs", "Yes, LangGraph with MCP", "Not named", "Yes, AWS with Docker and CI/CD", "Yes, OWASP LLM risks, PII and guardrails", "Partly, architecture inside the capstones", "Yes, discovery to handover documents"],
    rating: "4.9 on Google (4,740 reviews), FC Road listing",
    what: "Five parts. The first is backend engineering: Python, Linux, SQL, Git and FastAPI with Pydantic, GraphQL and Pytest. The second puts it on AWS (VPC, IAM, RDS) with Docker, ECS Fargate or App Runner and GitHub Actions. The third is Generative AI: hybrid RAG with BM25, rank fusion, reranking and citations, Neo4j knowledge graphs and multimodal document AI. The fourth is agentic AI with LangGraph routers and supervisors, human approval steps and MCP with scoped tool access. The fifth covers enterprise integration (Jira, Slack, Teams, SOAP and XML), security with OAuth, SAML and RBAC, evaluation with RAGAS and DeepEval, and client delivery. Two capstones close it: a permission-aware enterprise knowledge copilot with a handover runbook, and a multi-agent compliance assistant with human approval and cost tracking.",
    diff: "It is the only Pune institute here that prints a fee, a starting figure of INR 1,20,000, and it has the most branches to choose from. The syllabus goes further than most on retrieval, pairing hybrid RAG with Neo4j knowledge graphs, and it is one of few to teach legacy SOAP and XML integration, which is the kind of plumbing an FDE meets inside older client systems.",
    keep: "The fee is a starting figure with no tax or final price stated, and the 12-month duration appears only in the fee paragraph. Parts of the page are generic (role cards for a Next.js web developer, projects on Streamlit and PySpark) and do not match the FDE syllabus. Fine-tuning is not listed, system design shows up only inside the capstones, and the page asks you to confirm timings, delivery mode and practical arrangements before enrolling.",
    spec: {
        best: "Learners who want a Pune classroom near FC Road, Chinchwad, Hadapsar, Kharadi or Baner",
        duration: "12 months",
        fee: "From INR 1,20,000 (taxes not stated)",
        placement: "Placement assistance and drives; no guarantee",
    },
};

const TECHNOGEEKS = {
    title: "Technogeeks: Forward Deployed Engineer Course, Aundh",
    short: "Technogeeks",
    program: "Live Forward Deployed Engineer Course (FDE Certification Course)",
    provider: "Technogeeks",
    page: { href: "https://technogeekscs.com/courses/forward-deployed-engineer-course-pune/", label: "technogeekscs.com" },
    duration: "Not stated (2 bridge and 15 core modules)",
    fee: "Not published (INR 5,000 seat booking)",
    total: "Not published",
    feeSort: null,
    classroom: "Yes, Aundh",
    presence: "Aundh head office, opposite Aundh Telephone Exchange; classroom or live online on the same syllabus",
    format: "Classroom in Aundh or live online, switchable",
    cert: "Technogeeks completion certificate; an internship letter is mentioned",
    placement: "Placement assistance, no guarantee",
    placementCalled: "100% placement assistance",
    placementWhat: "Job openings shared on Telegram, CV and portfolio reviews, mock interviews and application support; the page states a 93% placement rate and interview calls until you are placed, while its FAQ says assistance does not guarantee a job",
    grid: ["Yes, hybrid and graph RAG", "Yes, MCP with human approval", "Not named", "Yes, AWS, Docker, CI/CD, LLM gateways", "Yes, OWASP LLM risks, PII, SSO", "Partly, AWS solution architecture", "Yes, discovery workshops to UAT and handover"],
    rating: "4.7 on Google (2,149 reviews)",
    what: "Two beginner bridges (Python from scratch; SQL, Git and API basics) lead into 15 modules: Python and Linux, FastAPI and GraphQL backends, AWS networking, Docker and CI/CD, LLM APIs, vector search and RAG, knowledge graphs, multimodal RAG, LangGraph agents, MCP host, client and server with human approval, enterprise and legacy integration, SSO and data-level access, LLM security and guardrails, evaluation and observability with LLM gateways, and FDE consulting and client delivery (discovery workshops, scope of work, risk registers, UAT, runbooks and knowledge handover). Each module ends in a practical assignment, and two capstones cover a secure knowledge and data copilot and a multi-agent compliance assistant with an approval interface.",
    diff: "Access control gets more room than anywhere else on this list, with separate modules for SSO and data-level access, LLM security, and evaluation with LLM gateways and cost dashboards. Classroom and online learners follow the same syllabus, projects and certificate, and the page says you can switch between the Aundh classroom and live online.",
    keep: "No total fee, duration or hours are published, only a INR 5,000 seat booking and no-cost EMI. The 93% placement rate and the 100% placement assistance are the institute's own claims, and its FAQ asks learners to confirm the career-support terms for this new course. Fine-tuning is not covered.",
    spec: {
        best: "Beginners and developers in west Pune who want an Aundh classroom option",
        duration: "Not stated (2 bridge and 15 core modules)",
        fee: "Not published (INR 5,000 seat booking)",
        placement: "Placement assistance; no guarantee",
    },
};

const NOBLEPROG = {
    title: "NobleProg: AI Forward Deployed Engineer Workshop, SB Road and Koregaon Park",
    short: "NobleProg",
    program: "AI Forward Deployed Engineer: Scoping, Building and Shipping Production AI Systems",
    provider: "NobleProg India",
    page: { href: "https://www.nobleprog.in/forward-deployed-engineer/training/pune", label: "nobleprog.in" },
    duration: "28 hours, instructor-led",
    fee: "INR 3,37,322 online / INR 3,48,122 classroom",
    total: "Taxes not stated",
    feeSort: 337322,
    classroom: "Yes, SB Road venue; open courses need 5+ participants",
    presence: "Venues on SB Road (Gokhalenagar) and in Koregaon Park; also run onsite at company premises",
    format: "Live instructor-led workshop, online or classroom",
    cert: "Not stated",
    placement: "None stated",
    placementCalled: "Not stated",
    placementWhat: "None stated; this is a corporate training course with no career services listed",
    grid: ["Yes, hybrid search, reranking, citations", "Yes, agent SDKs and secured MCP servers", "No", "Yes, inside client infrastructure, with tracing", "Yes, guardrails, human review, audit trails", "Partly, deployment architecture", "Yes, discovery to knowledge transfer"],
    rating: "No rating found",
    what: "A 28-hour course for engineers who already work with Python, cloud, containers and LLM APIs. It starts with discovery in complex enterprise environments, problem prioritisation and acceptance criteria, then covers retrieval and knowledge grounding (evaluated separately from generation), agents with typed tool interfaces, approvals and retries, building and securing MCP servers for enterprise integration, deployment inside the client's infrastructure with model gateways and infrastructure as code, observability with quality and spend dashboards, and guardrails with human oversight. It closes on turning a one-off engagement into capability the client's team can reuse.",
    diff: "It is the only course here that treats the FDE job purely as delivery inside a client's estate, from acceptance criteria to deployment inside their infrastructure and knowledge transfer to their team. The same Pune page lists related 7-hour and 14-hour FDE courses (foundations, discovery, leading FDE teams).",
    keep: "This is a corporate workshop, not a career program: no certificate, placement or job support is stated, and fine-tuning research is excluded. The fee is per participant for 28 hours, taxes are not stated, and open courses run only with 5 or more participants. The prerequisites assume working Python, cloud and LLM API experience.",
    spec: {
        best: "Working engineers or company teams wanting a short instructor-led FDE workshop in Pune",
        duration: "28 hours",
        fee: "INR 3,37,322 online / INR 3,48,122 classroom, per participant",
        placement: "None stated",
    },
};

const LB_LOCAL = "Pune learners take the coursework live online and can join optional classroom labs for project sessions at the Viman Nagar centre (opposite Fiserv, roughly 1.4 km from Ramwadi metro), which also takes counselling visits, Monday to Saturday.";
/** AIIQ Labs is in the national table; its Pune note stays here (read 4 Dec 2026) */
const AIIQ_PUNE = "AIIQ Labs has an office in Shivajinagar, but individuals study online; its onsite Pune classroom serves corporate teams only.";

const PROGRAMS = numbered([
    rw(LEARNBAY({
        classroom: "Yes, optional classroom labs at Viman Nagar (project sessions); coursework live online",
        presence: "Viman Nagar centre (opposite Fiserv): optional classroom labs and counselling visits; coursework live online",
    }, LB_LOCAL), {
        duration: "12 months; 400+ hours live",
        fee: "INR 1,59,000, GST extra",
        total: "INR 1,87,620",
        format: "Live online, on a weekday-evening or weekend timetable",
        cert: "Four in all: an AI Co-Lab project certificate plus IIT Patna, IBM (GenAI) and Microsoft (Azure AI)",
        placement: "Dedicated placement cell; assured interviews via 350+ hiring partners",
        placementCalled: "Dedicated placement cell",
        placementWhat: "Dedicated placement cell with assured job interviews through Learnbay's hiring network. Three years of Career Desk support; unlimited referrals into a 350+ hiring partner pool; 5+ mock interviews spanning client simulation, system design and technical rounds; and an AI Resume Lab pass that makes your resume ATS-ready",
        grid: [
            "Yes (whole module, plus evaluation of RAG)",
            "Yes (agents speak MCP, ACP and A2A)",
            "Yes (LoRA, QLoRA)",
            "Yes (Kubernetes with LLMOps and AIOps)",
            "Yes (whole module; red-teaming and DR inside)",
            "Yes (whole module)",
            "Yes (whole module, closing on a handover package)",
        ],
        rating: "4.7 on Google (2,599 reviews) · 4.5 on Course Report (165) · 4.69 on SwitchUp (101)",
        what: "Ask three questions of it. What will you build? Git, FastAPI, SQL and NoSQL with the auth and integration patterns around them; a Next.js, React and TypeScript front end held to a testing pyramid; LLM work on Azure OpenAI, fine-tuned with LoRA or QLoRA; enterprise RAG that obeys permissions and is measured by its own evaluation; and agents on CrewAI, AutoGen and LangGraph talking over A2A, ACP and MCP, plus voice and AWS Bedrock. What will you run? Kubernetes, Terraform and GitOps in the cloud, AIOps with LLMOps, one whole module on disaster recovery, testing, reliability and security, and one on enterprise architecture with AI system design. What will you do for a client? It starts by defining the FDE role and teaching you to scope GenAI use cases with no code; the FDE client delivery module later runs from discovery and scoping to prototypes in days, then delivery inside the client's environments, then handover. The frame around all this: 4 terms, twelve modules, 400+ instructor-led live hours, an optional bridge in Python and an optional track in DSA, a capstone presented at Demo Day, and a closing specialisation (Software and SaaS / Cloud and Enterprise / Data and Analytics).",
        diff: `What Pune readers should notice is that client work carries marks. The Client Pilot project is the clearest case: stakeholder discovery, an SOW you write yourself, a prototype demoed inside 48 hours, and a handover of runbooks and SLAs. Demo Day then scores the capstone on five counts (the demo, client handling, engineering quality, security and reliability, and business outcome). 80+ guided projects are spread over the four terms, and 8 of them are capstone and client-scenario projects written up as client engagements with the need, toolset and deliverable spelled out; capstone themes come from 5 industries; each learner puts in 350+ project hours. Add Bring Your Own Project, the 3-year Flexi Pass, and AI Co-Lab work with AI startups. ${LB_LOCAL}`,
        keep: "Entry assumes you code hands-on in an IT role today; an AI or ML background is not a prerequisite. Java, JavaScript, Go or C# people get a 4-week Python bridge before the core starts. The timetable is weekday evenings or weekends throughout the 12 months, built around a full-time job, and the 3-year Flexi Pass absorbs the months when deadlines at work win.",
        spec: {
            best: "Hands-on coders in backend, platform, cloud, data, software or full-stack roles",
            duration: "400+ live hours spread over 12 months",
            fee: "INR 1,59,000 plus 18% GST; spread it over 6, 9 or 12 months on no-cost EMI",
            placement: "Dedicated placement cell with assured job interviews; Career Desk for 3 years; 5+ mock interviews; referrals without limit across 350+ hiring partners",
        },
    }),
    ETHANS,
    SEVENMENTOR,
    TECHNOGEEKS,
    NOBLEPROG,
]);

const N = PROGRAMS.length;
const LB = PROGRAMS[0];
// all five name discovery and handover in their modules (NobleProg calls it knowledge transfer)
const DISCOVERY = 5;
/** the national online programs in the table (all of them: none has a Pune classroom for individuals) */
const NAT = NATIONAL.length;

/* ---------- headings (ids are built from these, so the jump links can't drift) ---------- */

const H_SIDE = `Best FDE Courses in Pune 2027: The ${N} Programs Side by Side`;
const H_READY = "Fee Against Job Readiness: Where Each Pune Program Lands";
const H_SYLLABUS = "Syllabus Check: Which Pune Options Teach Build, Deploy and Client Work";
const H_PLACEMENT = "Placement Help Across the Best FDE Courses in Pune, Compared";
const H_MARKET = "Pune's FDE Job Market Heading Into 2027";
const H_METHOD = "Our Scoring Method for the Pune Ranking";
const H_SALARY = "FDE Pay in Pune: Thin Local Data, Clearer National Bands";
const H_CLASSROOM = "Live Online, Hybrid or a Pune Classroom: Picking a Format";
const id = (h) => `#${slug(h)}`;

/* ---------- this blog's own tables (same Program facts as the kit's builders, own columns, order and captions) ---------- */

const sideBySideTable = (programs) => ({
    type: "table",
    head: ["#", "Program", "Provider", "Pune centre", "Duration", "Listed fee", "Placement", "Certificate"],
    rows: programs.map((pr, i) => [String(i + 1), pr.program, pr.provider, pr.classroom, pr.duration, pr.fee, pr.placement, pr.cert]),
    highlight: [0],
});

/* client, 8 Dec 2026: depth per skill instead of Yes or Partly; client work stays the first column */
const syllabusGrid = (programs) => depthGrid(programs, "Client work comes first in this grid because it is what separates an FDE course. Every cell is graded from the module list each program publishes, read on 8 Dec 2026.", [6, 0, 1, 2, 3, 4, 5]);

const placementTable = (programs) => ({
    type: "table",
    head: ["Program", "What the official page lists", "What the provider calls it"],
    rows: programs.map((pr) => [pr.short, pr.placementWhat, pr.placementCalled]),
    highlight: [0],
    caption: `Inclusions first, then the provider's own label for them, both copied from each official program page on ${READ}.`,
});

const ratingsTable = (programs) => ({
    type: "table",
    head: ["Provider", "Ratings found, with the reviews behind them"],
    rows: programs.map((pr) => [pr.provider, pr.rating]),
    highlight: [0],
    caption: `Pulled from SwitchUp, Trustpilot, Course Report and Google on ${DATE}. Weigh every score by its review count: a few reviews make a weak signal next to thousands.`,
});

const presenceTable = (programs) => ({
    type: "table",
    head: ["Provider", "How classes run", "Presence in Pune"],
    rows: programs.map((pr) => [pr.short, pr.format, pr.presence]),
    highlight: [0],
});

/* ---------- this blog's own versions of the kit's shared blocks (same facts, Pune wording) ---------- */

const COMPARE_CTA = {
    type: "demoCta",
    lead: "compare",
    title: "Got a university-branded FDE course on your list?",
    text: "One call, two programs: a counsellor lays it next to Learnbay's on placement support, EMI, fees, client projects and the syllabus, one module at a time.",
    points: ["Modules compared one by one", "Fee and EMI view, side by side", "Placement help weighed up"],
    cta: "Compare My Shortlist",
};

const SKILLGAP_CTA = (title) => ({
    type: "skillGapCta",
    title,
    text: "Ten minutes, one short online test: find out how far your AI skills are from what the FDE role asks.",
    cta: "Check Your AI Skill Gap",
    formLocation: "blog_review_skillgap",
});

const SYLLABUS_REPORT = {
    type: "report",
    kind: "PDF",
    title: "Download Learnbay's FDE syllabus in full",
    text: "One PDF, every module: the Forward Deployed AI Engineer Program's three specialisations, its capstones by industry and its client delivery module.",
    cta: "Download syllabus",
};

const SPECIALISATIONS = {
    type: "ul",
    items: [
        "<strong>Software and SaaS.</strong> Copilots embedded in products, multi-tenant AI, support automation and agents for developers.",
        "<strong>Data and Analytics.</strong> Text-to-SQL, data agents, BI you can talk to, and semantic layers.",
        "<strong>Cloud and Enterprise.</strong> Landing zones, air-gapped and private AI, and bringing legacy estates up to date.",
    ],
};

const BACKGROUND_TABLE = {
    type: "table",
    head: ["Your role today", "Strengths you bring", "Gaps to close first"],
    rows: [
        ["Backend or full-stack engineer", "Integration work, services and APIs", "Retrieval (RAG), agents and evaluation first, then deployment with cost control"],
        ["Solutions or support engineer", "Client calls and handovers", "Production-grade Python, deeper AI engineering and system design"],
        ["Data engineer or analyst", "SQL, pipelines and untidy client data", "Client-facing scoping, agents and LLM engineering"],
        ["Cloud, DevOps or SRE", "Monitoring, security and deployment", "Guardrails, retrieval and LLM applications"],
        ["Fresher", "Only the fundamentals", "Get programming and engineering basics right, land a job, then pick an FDE track"],
    ],
};

const FDE_DAY = {
    type: "checklist",
    twoCol: false,
    items: [
        { title: "Scope.", html: "Run discovery sessions with the business side and turn a vague ask into a priced AI solution.", cross: false },
        { title: "Build.", html: "Build agents, retrieval and integrations on top of the client's existing data and systems.", cross: false },
        { title: "Deploy.", html: "Get through security review and into production, with monitoring on and spending inside the budget.", cross: false },
        { title: "Hand over.", html: "Write the runbooks, train the team who will own it and track the business impact.", cross: false },
    ],
};

const ROLE_TABLE = {
    type: "table",
    head: ["Where you are", "Learnbay program", "Length"],
    rows: [
        ["An IT professional heading into AI delivery for clients", "Forward Deployed AI Engineer Program", "12 months"],
        ["Working professional, IT experience of 1+ years", "GenAI and Agentic AI Master Program", "9 months"],
        ["A software developer or SDE", "SDE Master Program, GenAI and Agentic AI", "7 to 8 months"],
        ["In a cloud, DevOps or SRE role", "GenAI and Agentic AI for Cloud and DevOps", "7 to 8 months"],
        ["A manager or team lead", "GenAI and Agentic AI for Managers and Leaders", "6 to 7 months"],
    ],
    highlight: [0],
};

const SALARY_TABLE = {
    type: "table",
    head: ["Where the figure comes from", "Pay figure", "What is measured"],
    rows: [
        ["Glassdoor Pune (Dec 2026)", "About ₹8.1 LPA, base range ₹6-14 LPA", "A self-reported average from only 3 salaries"],
        ["Glassdoor India (Dec 2026)", "₹12.6 LPA, range ₹9-18 LPA", "Average base pay, self-reported, from 50 salaries"],
        ["levels.fyi India (Dec 2026)", "About ₹31.7 LPA", "Median total pay across 15 salaries"],
        ["TeamLease Digital (2026)", "₹18-25 LPA", "FDEs at entry level"],
        ["TeamLease Digital (2026)", "As high as ₹85 LPA or more", "FDEs in senior roles"],
        ["Naukri, one Pune listing", "₹25-35 LPA", "HCLTech Forward Deployed Software Engineer, 8-12 years"],
    ],
};

/** the kit's lineup (cards, fee range and counts computed from PROGRAMS), with this blog's own card copy and labels */
const LINEUP_COPY = [
    {
        pitch: "Enterprise AI, carried by you from the design stage to deployment",
        points: ["Agentic engineering, enterprise AI and advanced RAG.", "Tracks: Cloud, Data & Analytics, Software & SaaS.", "An optional DSA track if product-company interviews are the goal."],
    },
    {
        pitch: "Engineers designing systems on GenAI and agentic AI",
        points: ["Role tracks: SDE, Data Analyst, or Cloud & DevOps.", "Electives by domain: manufacturing, retail and BFSI.", "Two months for domain electives and live project work."],
    },
    {
        pitch: "AI infrastructure at scale: building it and keeping it running",
        points: ["Specialise by role across DevOps and cloud.", "Cost, reliability, infrastructure and pipelines at scale.", "A certification track with Microsoft and IBM."],
    },
    {
        pitch: "Developers adding agents and GenAI to the code they already own",
        points: ["Bring GenAI into your current software stack.", "Build AI agents that act autonomously.", "DSA plus system design, pitched at top SDE roles."],
    },
];
const LINEUP_STATS = ["Published fee range, lowest to highest (INR)", "Yardsticks in our scorecard", "Syllabus skills checked per program", "Name both discovery and handover"];
const lineupBlock = (programs, discovery) => {
    const b = lineup(programs, discovery);
    if (b.type !== "lineup")
        return b;
    return {
        ...b,
        pills: [`${programs.length} Pune options weighed`, "One scorecard, seven criteria"],
        cards: b.cards.map((c, i) => ({ ...c, ...(LINEUP_COPY[i] ?? {}) })),
        stats: b.stats.map((s, i) => ({ ...s, label: LINEUP_STATS[i] ?? s.label })),
    };
};

/* ---------- blocks ---------- */

const intro = [
    h2(`${N} FDE Syllabi, One Pune Shortlist: What We Found`, "What we found"),
    p(`Pune employers are already advertising for the role. A count on ${DATE} found 110 forward deployed engineer openings in the city on ${ext(NAUKRI_PUNE, "Naukri")} and 89 on ${ext(GD_PUNE_JOBS, "Glassdoor")}, posted by Persistent Systems, Qualys, Dassault Systèmes, IFS, Google Cloud, EPAM, Wipro, Accenture and HCLTech, among others.`),
    p("The course side is messier. Type an FDE query from a desk in Hinjewadi or Kharadi and page one blends Pune institutes, national programs, and listings that put Pune in the headline while the only address they give is in some other city."),
    p(`So this guide reviews only what you can actually join in Pune: Learnbay, and the four institutes with an FDE classroom in the city. The ${NAT} national online programs get one short table further down, with links to their full reviews in our India comparison.`),
    p("We cut through that with a single question for each program: does its syllabus train you for what FDE interviewers probe, namely scoping a client's problem, getting AI running inside that client's systems, and handing the result over?"),
    // what an FDE is, in one answer (FDE ranking plan, 4 Dec 2026)
    { type: "note", html: "<p><strong>Quick definition:</strong> a forward deployed engineer sits with a client's team, works out what the business actually needs, builds the AI solution against that client's systems, ships it and trains the people who will run it. See <a href=\"/blogs/what-is-a-forward-deployed-engineer\">what a forward deployed engineer does</a> for the full picture.</p>" },
];

const overview = {
    type: "overview",
    title: "Honest Overview",
    sub: `The short version of what ${N} published syllabi showed us, ahead of the detailed comparison.`,
    featured: {
        need: "Top choice for Pune's working engineers",
        name: "Learnbay Forward Deployed AI Engineer Program",
        why: "Teaches every stage an FDE owns, from build and deploy to security and handover, and grades the client work as projects. Live online classes, with optional classroom labs and counselling visits at Viman Nagar.",
        href: `#${reviewId(LB)}`,
        facts: ["12 months, 400+ live hours", "Live online, weekday evenings or weekends", "No-cost EMI: 6, 9 or 12 months"],
        logos: [
            { src: `${ASSET}/images/figma/partner-iit-patna.webp`, alt: "IIT Patna Vishlesan I-Hub Foundation", width: 235, height: 68 },
            { src: `${ASSET}/images/figma/partner-ibm.webp`, alt: "IBM", width: 181, height: 68 },
            { src: `${ASSET}/images/figma/partner-microsoft.webp`, alt: "Microsoft", width: 306, height: 68 },
        ],
        cta: "Book Live Demo Session",
    },
    picks: [
        { need: "If you learn best in a Pune classroom", name: "Ethans Tech", why: "Six months of hybrid classes at Wakad, Kharadi and Shivajinagar. No fee is published, and fine-tuning and system design do not appear by name.", href: `#${reviewId(PROGRAMS[1])}` },
        { need: "If you want a published fee and a branch near you", name: "SevenMentor", why: "12 months from INR 1,20,000 (taxes not stated), in a classroom on FC Road or at four other Pune branches, or live online.", href: `#${reviewId(PROGRAMS[2])}` },
    ],
    found: [
        "Companies hire FDEs for one thing: AI that works inside the client's own stack. That makes the client modules the real test of a course.",
        `All ${N} name discovery and handover, but Learnbay is the only one that also teaches fine-tuning and gives AI system design a full module.`,
        "A number of FDE pages ranking for Pune show no Pune address, so we confirmed where each program is really taught; seven failed that check and are listed further down.",
    ],
    foot: `Based in Pune? Fees, EMI options and the Viman Nagar address are on ${a(CITY, "Learnbay's Pune page for the FDE program")}.`,
};

const roi = {
    type: "roiForm",
    eyebrow: "Forward Deployed Engineer · Salary & ROI",
    title: "How much could an FDE role pay you?",
    stats: [
        { value: "₹18-25 LPA", label: "Entry-level FDE band in India (TeamLease Digital)" },
        { value: "19x", label: "Rise in India's FDE job postings over twelve months" },
    ],
    source: { text: "Analytics India Magazine, citing Indeed (Oct 2026) and TeamLease Digital (Jul 2026)", href: id(H_SALARY) },
};

const sideBySide = [
    h2(H_SIDE, `Top ${N} compared`),
    quick("Learnbay heads the list, backed by a 4.7 learner rating on Google: build, deploy, secure and hand over sit in one track, its live hours are the highest published here, and client work is graded through projects. Pune learners can also join optional classroom labs, or meet a counsellor, at Viman Nagar. Want a Pune classroom? Ethans Tech (Wakad, Kharadi, Shivajinagar), SevenMentor (FC Road and four branches) and Technogeeks (Aundh) teach in one; NobleProg runs a 28-hour workshop for working engineers."),
    sideBySideTable(PROGRAMS),
    { type: "note", html: `<p><strong>How we scored:</strong> seven yardsticks, client work first and Pune access among them, each read off the official page on ${READ}. <a href="${id(H_METHOD)}">The method in full</a>.</p>` },
    h3(H_READY),
    p("A fee means little until you know what it buys, so this chart sets each program's fee order (lowest on the left, highest on the right, no figures) against a job readiness score out of 10 built from four things a Pune hiring panel tests: how deep the syllabus goes, how many hours are taught live, whether client work is practised and graded, and what career support stands behind it."),
    ...readinessCharts(PROGRAMS, {
        title: "Pune FDE programs: fee order against job readiness",
        caption: "Ethans Tech and Technogeeks publish no fee, so they sit in the right-hand lane. NobleProg's price is per participant for a 28-hour workshop, so its place on the fee order is not like-for-like with a 12-month program. Scores are worked out from each official page, read on 8 Dec 2026.",
    }),
    p("Learnbay is the only Pune option at 10 of 10: it reaches full depth in all seven skills, teaches 400+ hours live, grades client work through the Client Pilot and Demo Day, and backs it with a dedicated placement cell. Ethans Tech comes next on the strength of a capstone reviewed by mentors acting as the client; SevenMentor and Technogeeks build deep RAG and agents but publish no live hours, and NobleProg's short workshop leaves fine-tuning out by design."),
    {
        type: "topPick",
        badge: "#1 Pick 2027 · 4.7 Learner Rating",
        title: "Learnbay Forward Deployed AI Engineer Program",
        html: "For <strong>Pune IT professionals (1+ years of experience)</strong> aiming to own an AI system at a client from scoping to handover, with live classes, project grading on client work and placement support behind them.",
        points: ["One track: build, deploy, secure, hand over", "Live weekday & weekend classes", "Optional classroom labs at Viman Nagar", "80+ guided projects plus AI Co-Lab", "Dedicated placement cell, assured interviews"],
        primary: "Book Live Demo Session",
        secondary: { label: "Pune Fees & Viman Nagar Visit", href: CITY },
        rating: "4.7 on Google · 2,599 reviews",
        download: "Download syllabus",
    },
];

const syllabus = [
    h2(H_SYLLABUS, "Syllabus compared"),
    quick(`Only Learnbay reaches full depth in all seven skills. SevenMentor, Technogeeks and NobleProg reach it in four, Ethans Tech in three. All ${N} name discovery and handover, but fine-tuning is taught only at Learnbay, and only Learnbay gives AI system design a full module.`),
    p("A GenAI course with a new name tends to fill the RAG and agents columns and go no further. An FDE course must continue into production and then into the client's office, so each column below was graded from the published module list, not the marketing page: full depth, intermediate or beginner level, or not taught."),
    syllabusGrid(PROGRAMS),
    p("Three patterns emerge from the grid."),
    p("<strong>Client work is common ground in Pune.</strong> Every program here names discovery and handover. Ethans Tech runs from discovery calls to user training, SevenMentor ends on handover documents and a runbook, Technogeeks adds risk registers and UAT, and NobleProg closes on knowledge transfer to the client's team. The difference is whether that work is graded as a client project. Ethans Tech's capstone is reviewed by mentors acting as the client; the others teach the steps without saying how the project is assessed. Learnbay grades it twice, in the Client Pilot and at Demo Day."),
    p("<strong>System design thins the field.</strong> AI system design and enterprise architecture get a full module at Learnbay. NobleProg gives a topic of its own to deployment architecture inside client infrastructure (gateways, data residency). SevenMentor covers architecture inside its capstone walkthroughs, Technogeeks inside AWS cloud architecture and its client delivery module, and Ethans Tech inside the solution design documents of its client delivery module."),
    p("<strong>Fine-tuning and A2A narrow it further.</strong> Fine-tuning is a unit only at Learnbay (with LoRA and QLoRA); Ethans Tech, SevenMentor and Technogeeks do not name it, and NobleProg leaves it out on purpose. MCP depth varies: NobleProg builds and secures MCP servers, Technogeeks teaches MCP server concepts and writes an MCP contract into its capstone, and Ethans Tech uses MCP to connect agents to systems. A2A, which lets agents coordinate across a client's systems, appears only in Learnbay's."),
    { type: "note", html: "<p><strong>Quick tip:</strong> On the counselling call, ask: “Show me the graded project where I lead discovery with a client and later hand the system to their team.” If the reply is a lecture name, keep asking; a project brief with a named deliverable is the real answer.</p>" },
    SYLLABUS_REPORT,
];

/* ---------- teaching time (client, 8 Dec 2026: decode the hours for learners; facts in fde-hours.ts) ---------- */
const teaching = teachingTime(PROGRAMS, {
    heading: "Teaching Time in the Pune Programs: What the Hours Add Up To",
    quickHtml: "Learnbay teaches 400+ hours live over 12 months. Ethans Tech's headline \"700 hours\" is labelled student workload, an estimate of a typical learner's total effort, not hours taught; SevenMentor and Technogeeks publish no hour figure, and NobleProg's 28 hours are a 4-day workshop for engineers who already know the stack.",
    after: [
        p("Pune's institutes publish fewer timetables than any other city in this series, so ask each one for its live teaching hours in writing before you compare fees. Ethans Tech's page shows \"Student workload: 700 Hours\". Student workload is an estimate of the total effort a typical learner puts in (classes, assignments, projects and self-study added together), so your own figure would rise or fall with your pace; the page does not say how many of the 700 hours are taught live. Teaching hours are different: they are what the institute delivers, the same for every learner, and they are the figure to compare. SevenMentor's 12 months also come without a weekly schedule. Learnbay states its own: 400+ live hours over 12 months, on weekday evenings or weekend mornings, plus 350+ hours of project work."),
        p(`For a quick way to test any hours claim, use the ${a(`${INDIA_BLOG}#six-ways-to-read-an-hours-claim`, "six checks in our India comparison")}.`),
    ],
});

const placement = [
    h2(H_PLACEMENT, "Placement compared"),
    quick("Just two put a number on their hiring network: Learnbay (unlimited referrals, 350+ hiring partners) and Ethans Tech (500+ company tie-ups, per its page). Technogeeks states a 93% placement rate of its own. No program here publishes a job guarantee, and NobleProg's workshop offers no career support at all."),
    p("Every provider labels its placement help differently, so the table below shows what each official page actually promises."),
    placementTable(PROGRAMS),
    p("Two points are worth drawing out."),
    p("<strong>Mock interviews are standard; FDE-format rounds are rare.</strong> Resume help and mock interviews appear at every Pune institute that offers career support. Learnbay builds its 5+ mock interviews around FDE rounds (technical, AI system design and client simulation), SevenMentor adds scenario-based mocks and placement drives, and Ethans Tech offers eligible students an internship-integrated track."),
    p("<strong>One program offers no placement support.</strong> NobleProg sells a corporate workshop and lists no certificate or career service. Among the online programs in the national table, CEP, IIT Delhi also states it gives no placement assistance (Varsity separately offers a role-readiness layer)."),
    {
        type: "demoCta",
        title: "Walk through Learnbay's placement support",
        text: "In a live demo, a counsellor shows you how the FDE mock interviews, the referrals and the 350+ partner network work in practice.",
        cta: "Book a Demo Session",
        formLocation: "blog_placement",
    },
];

const byBackground = [
    h2("Matching a Pune FDE Program to Your Current Job", "By background"),
    quick("Many Pune engineers in backend, data, cloud and support roles already cover part of the FDE brief. Choose the program that fills in the missing half, and a specialisation that suits the clients you want."),
    p("Take two Pune engineers: a Java developer at a product company in Hinjewadi and a support engineer at a GCC in Kharadi. They come at the role from opposite sides. The developer is missing retrieval, agents and the experience of running discovery with a real stakeholder; the support engineer handles client calls every week but lacks the production engineering depth to back them up."),
    BACKGROUND_TABLE,
    p("<strong>Specialisations set the finish.</strong> Learnbay's FDE learners end on one of three, chosen by the sort of client work they are aiming at:"),
    SPECIALISATIONS,
    p("None of the four Pune institutes lists specialisation tracks in its FDE course; each runs a single syllabus for every learner."),
    {
        type: "band",
        label: "LEARNBAY · FORWARD DEPLOYED AI ENGINEER PROGRAM",
        title: "Scope it, ship it, hand it over,",
        accent: "taught live online for Pune learners.",
        text: "Keep your job and learn to carry AI from a demo into a client's live production systems. Built for IT professionals with 1+ years of work behind them.",
        tags: [
            "12 months and 400+ hours of live, instructor-led classes",
            "AIOps and LLMOps, enterprise RAG, agents that use MCP and A2A",
            "Graded client delivery: discovery, prototype and handover",
            "Pick a specialisation: Cloud & Enterprise, Data & Analytics, or Software & SaaS",
            "IIT Patna, IBM and Microsoft certificates; optional classroom labs at Viman Nagar",
        ],
        links: [{ label: "Forward Deployed AI Engineer Program details", href: PROGRAM_PAGE }],
        buttons: ["Book Live Demo Session"],
        stats: [
            { value: "12 months", label: "400+ live hours" },
            { value: "80+", label: "guided projects" },
            { value: "₹1,59,000", label: "+ 18% GST, No Cost EMI" },
        ],
    },
];

/** the kit's review labels and intro, in this blog's words */
const REVIEW_LABELS = [
    ["<strong>What is actually in it.</strong>", "<strong>The syllabus, module by module.</strong>"],
    ["<strong>The part that differentiates it.</strong>", "<strong>Where it stands out.</strong>"],
    ["<strong>Keep in mind.</strong>", "<strong>Caveats before you pay.</strong>"],
];
const ownReviews = (bs) => bs.map((b) => {
    if (b.type === "note" && b.html.includes("Each review covers"))
        return quick("For every program: what its syllabus holds, where it stands out from the rest, and the caveats worth weighing before you pay.");
    if (b.type === "chips")
        return { ...b, label: "Go straight to a review" };
    if (b.type === "takeaways")
        return { ...b, title: "Why Learnbay Heads This List" };
    if (b.type === "h2")
        return { ...b, toc: `All ${N} reviews` };
    if (b.type === "p")
        return { ...b, html: REVIEW_LABELS.reduce((h, [x, y]) => h.replace(x, y), b.html) };
    return b;
});

const reviewBlocks = ownReviews(reviews(PROGRAMS, `Forward Deployed Engineer Courses in Pune: All ${N} Reviewed in Depth`, {
    takeaways: [
        "Everything an FDE does, in one track: A2A and MCP agents, enterprise RAG, fine-tuning, security, system design, client delivery, and deployment with AIOps and LLMOps.",
        "Graded client work: stakeholder-panel discovery, a prototype built in a 48-hour sprint, and a handover package for the pilot.",
        "400+ instructor-led live hours (no program here publishes more), 80+ guided projects, and work with AI startups through AI Co-Lab.",
        "Pick one of three specialisations and point the last months at the kind of client you want.",
        "IIT Patna, IBM and Microsoft certification, plus optional classroom labs and counselling visits at the Viman Nagar centre.",
    ],
    afterFirst: {
        type: "cityCta",
        title: "Joining from Pune?",
        text: "Learnbay's Pune page lists this program's fees and EMI plans, plus the Viman Nagar centre's address if you would like to talk to a counsellor in person first.",
        points: ["Live online on weekday evenings or weekends", "No-cost EMI: 6, 9 or 12 months", "Optional classroom labs at the Viman Nagar centre"],
        href: CITY,
        cta: "Check Pune fees & Viman Nagar visit",
    },
    afterThird: COMPARE_CTA,
    afterSixth: SKILLGAP_CTA("Can't tell which of these fits your experience?"), // not shown with 5 reviews; placed under the national table
    afterLast: {
        type: "demoCta",
        lead: "emi",
        title: "Weighing up the fee?",
        text: "The listed fee is INR 1,59,000 + 18% GST, and no-cost EMI is available over 6, 9 or 12 months. One quick call with a counsellor gives you the instalment figures for your plan.",
        points: ["No-cost EMI", "Full fee breakdown", "Total with GST"],
        cta: "Get My EMI Plan",
    },
}));

const market = [
    h2(H_MARKET, "Pune FDE job market"),
    quick("Pune has 500+ GCCs, plus FDE vacancies at product companies and IT majors. Across India, FDE postings went up nearly 19x year on year. The gap employers want filled sits between an AI prototype and AI that runs in a client's production systems."),
    p("The Pune figures worth knowing:"),
    {
        type: "stats",
        cols: 2,
        items: [
            {
                value: "110",
                text: `forward deployed engineer jobs listed for Pune on Naukri on ${DATE}, compared with 89 on Glassdoor. Both are keyword searches, so a few related titles are counted too.`,
                source: `${ext(NAUKRI_PUNE, "Naukri")} and ${ext(GD_PUNE_JOBS, "Glassdoor")}, Dec 2026`,
            },
            {
                value: "500+",
                text: "global capability centres operate in Pune, and 130+ have entered or expanded in the city since 2024.",
                source: `${ext(KPMG_PUNE, "KPMG in India and AMCHAM")}, Jun 2026`,
            },
            {
                value: "12%",
                text: "of India's FDE talent pool sits in Pune, placing it after Bengaluru, Hyderabad and NCR.",
                source: `FDE Academy study, via ${ext(CXO_TALENT, "CXOToday")}, Nov 2026`,
            },
            {
                value: "19x",
                text: "jump in Forward Deployed Engineer postings across India from June 2025 to June 2026.",
                source: `Indeed data, via ${ext(AIM_POSTINGS, "Analytics India Magazine")}, Oct 2026`,
            },
        ],
    },
    p("The employers behind these listings vary widely. Persistent Systems had three Principal Forward Deployed Engineer openings, Qualys and EPAM were hiring at lead level, Dassault Systèmes wanted an AI/ML FDE for SIMULIA, and IFS a Forward Deployed AI Engineer for IFS Loops. Wipro listed an L1 role, Blitzy a senior position in Magarpatta, and Accenture on its own made up 17 of the Naukri results."),
    p(`Fresh AI investment is still landing in the city. During 2026, ${ext(WOLTERS, "Wolters Kluwer")} opened its largest global engineering hub here, ${ext(XEBIA, "Xebia")} moved from 40 seats to a new 250-seat Pune office built for AI-first delivery, and ${ext(QAD, "QAD and Redzone")} inaugurated a hub focused on AI. At the national level, TCS and Infosys are each planning for around 6,000 engineers in FDE-style roles (${ext(AIM_IT, "Analytics India Magazine")}, Jul 2026).`),
    p(`Roles the program prepares you for, AI Solutions Architect and Forward Deployed Engineer among them, are listed on ${a(CITY, "Learnbay's FDE program page for Pune")}.`),
    h3("Inside a Client Engagement: The Four Jobs of an FDE"),
    p("An FDE works on the client's side of the table, making an AI system function in the client's real setting: their data, their security rules, their users. Expect four stages:"),
    FDE_DAY,
    p("Plenty of AI courses cover the build stage well. An FDE course has to cover all four, and that one test removes most entries from any ranking of the <strong>best FDE courses in Pune</strong>."),
    SKILLGAP_CTA("Scope, build, deploy, hand over: where are you weakest?"),
];

/**
 * The 7 criteria, read off this article's own tables (syllabus, placement, Pune centre, fees and format).
 * Yes = fully met, Partly = some of it, No = none, Not stated = the official page does not say.
 *  Client work: "Discovery + handover". Build depth: RAG, agents + MCP and fine-tuning all "Yes". Production depth:
 *  deploy + monitor, security and system design all "Yes". Live teaching: the format and hours. Pune access: a centre
 *  in Pune you can walk into (AIIQ's Shivajinagar office takes classroom work for corporate teams only = Partly).
 *  Fee transparency: an INR price with taxes stated. Placement support: the placement table.
 */
const CRITERIA_HEAD = ["Program", "Client work", "Build depth", "Production depth", "Live teaching", "Pune access", "Fee transparency", "Placement support"];
const CRITERIA = {
    "Learnbay + IIT Patna + IBM": ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
    // no fine-tuning; system design not a module; fee not published
    "Ethans Tech": ["Yes", "Partly", "Partly", "Yes", "Yes", "No", "Yes"],
    // no fine-tuning; architecture only in capstones; "starts from" fee, taxes not stated
    SevenMentor: ["Yes", "Partly", "Partly", "Yes", "Yes", "Partly", "Yes"],
    // no fine-tuning; AWS solution architecture only; seat booking only
    Technogeeks: ["Yes", "Partly", "Partly", "Yes", "Yes", "No", "Yes"],
    // fine-tuning excluded; open Pune course needs 5+ participants; per-participant fee, taxes not stated; no career service
    "NobleProg India": ["Yes", "Partly", "Partly", "Yes", "Partly", "Partly", "No"],
};

/** the kit's criteria table (it checks that Learnbay is the only all-Yes row), with this blog's own heading, intro and key */
function scorecard() {
    const blocks = criteriaTable(PROGRAMS, CRITERIA_HEAD, CRITERIA, READ);
    const yes = (pr) => CRITERIA[pr.provider].filter((c) => c === "Yes").length;
    const next = Math.max(...PROGRAMS.slice(1).map(yes));
    const nearest = PROGRAMS.slice(1).filter((pr) => yes(pr) === next).map((pr) => pr.short);
    const names = nearest.length > 1 ? `${nearest.slice(0, -1).join(", ")} and ${nearest[nearest.length - 1]}` : nearest[0];
    const table = blocks.find((b) => b.type === "table");
    return [
        h3(`The Pune Scorecard: ${N} Programs Against ${CRITERIA_HEAD.length - 1} Criteria`),
        p(`Learnbay alone meets every criterion in full. The nearest rivals, ${names}, fully meet ${next}. Each verdict below comes from this article's own side-by-side, syllabus, placement and Pune centre tables:`),
        ...(table && table.type === "table"
            ? [{ ...table, caption: `Key: Yes means the criterion is met in full, Partly means only in part, No means not at all, and Not stated means the official page says nothing. Verified on each program's official page, ${READ}.` }]
            : blocks.slice(2)),
    ];
}

const method = [
    h2(H_METHOD, "How we scored"),
    quick(`Module lists decided the scores; marketing claims did not. Fees, duration, delivery format and placement wording all come from official pages as they read on ${READ}.`),
    p("The ranking rests on seven criteria:"),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: null, html: "Client work. Discovery, scoping, demos and handover, looked for in the module titles", cross: false },
            { title: null, html: "Build depth. Fine-tuning, MCP-based agents, and RAG that gets evaluated", cross: false },
            { title: null, html: "Production depth. Monitored deployment, guardrails with security, and AI system design", cross: false },
            { title: null, html: "Live teaching. Mentor-led live hours, not recorded lectures and exams", cross: false },
            { title: null, html: "Pune access. A real Pune address you can visit, not a city name in a page title", cross: false },
            { title: null, html: "Fee transparency. A rupee price with the tax treatment spelled out", cross: false },
            { title: null, html: "Projects and support. Deployed projects, capstones and the actual content of the placement help", cross: false },
        ],
    },
    ...scorecard(),
    p("Where a page contradicts itself on fees, hours or modules, we take its headline figure and point out the clash in the review."),
    {
        type: "note",
        html: "<p><strong>Note:</strong> Providers here use “placement assistance,” “career support” or “job assistance” for their help, and one offers none. Not one publishes a job guarantee. What each actually includes is in the placement comparison above.</p>",
    },
];

const others = [
    ...nationalTable("Pune"),
    p(`${AIIQ_PUNE} No other program in this table has a Pune classroom for individual learners.`),
    SKILLGAP_CTA("Can't tell which of these fits your experience?"),
    h3("Pages That Say Pune but Teach Elsewhere"),
    quick("Seven FDE pages that surface for Pune searches did not pass our address check, so they are not ranked here. Self-paced courses and exam-based certificates are a cheaper way to test your interest, but they will not build you a portfolio."),
    {
        type: "ul",
        items: [
            "<strong>360DigiTMG.</strong> There is a Pune FDE page, but teaching is entirely live online and the page's only address is in Hyderabad. Over 24 weeks it offers 72+ live hours out of 250 for INR 99,000 + GST, and it covers fine-tuning, discovery and handover.",
            "<strong>NareshIT.</strong> Live online; its course and Pune pages list only Hyderabad (Ameerpet, KPHB, JNTU) and USA addresses.",
            "<strong>AnalytixLabs.</strong> Classroom centres in Noida, Gurgaon and Bengaluru; Pune appears only in its enquiry form.",
            "<strong>Technomaster.</strong> Online one-to-one and batch training; the only address shown is in Kakkanad, Kerala.",
            "<strong>BuildAI Careers.</strong> Live online or a Bengaluru classroom, with no Pune address on its site.",
            "<strong>Independent trainers.</strong> At least one individual FDE trainer markets Pune sessions at client venues on a day rate, with no centre, fixed fee or published syllabus.",
        ],
    },
    p("Three more are self-paced or built around an exam:"),
    {
        type: "ul",
        items: [
            "<strong>School of Core AI.</strong> 20 weeks, live online, INR 65,000 (GST not mentioned), running from discovery through UAT to handoff.",
            "<strong>Udemy, AI FDE by Ed Donner.</strong> About 21.5 hours of video; topics include MCP, evals, agents and the handover conversation itself. Cheap enough to test whether the role suits you before a full program.",
            "<strong>GSDC Certified Forward Deployed Engineer.</strong> Self-paced study followed by a 40-question exam (65% to pass), priced in USD. The certificate is now listed with lifetime validity.",
        ],
    },
];

const ratings = [
    h2("Learner Ratings for the Pune Shortlist, With Review Counts", "Learner ratings"),
    quick("On Course Report, Learnbay holds 4.5; on Google, 4.7 across 2,599 reviews, with 4.6 from 177 reviews on its Viman Nagar listing. The FDE course is new at every provider, so most of these scores rate the company as a whole; read each one beside its review count."),
    p("Here is what we found for each provider, alongside how many reviews each figure rests on:"),
    ratingsTable(PROGRAMS),
];

const salaries = [
    h2(H_SALARY, "FDE salaries"),
    quick("Pune pay data is thin: Glassdoor's local average, about ₹8.1 LPA, rests on 3 salaries. Nationally, Glassdoor's average base is ₹12.6 LPA and TeamLease Digital's entry-level band is ₹18-25 LPA, while one live HCLTech listing in Pune (8-12 years) offers ₹25-35 LPA."),
    SALARY_TABLE,
    p(`Sources: ${ext(GD_PUNE_PAY, "Glassdoor Pune")}, ${ext(GD_INDIA_PAY, "Glassdoor India")}, ${ext(LEVELS, "levels.fyi")}, ${ext(AIM_IT, "Analytics India Magazine, Jul 2026")} (TeamLease Digital) and ${ext(NAUKRI_PUNE, "Naukri")}, all checked on ${DATE}. Treat them as market signals rather than course results.`),
    p("Treat the tiers as separate. Platform averages include everyone carrying the title, support roles renamed FDE among them, and the Pune sample is very small. Staffing-firm and listing figures relate to engineers hired specifically for client deployments, which is the work an FDE course ought to prepare you for."),
    p("So in an interview, proof of what you have deployed will count for more than any certificate."),
    {
        type: "demoCta",
        title: "Want a shot at these FDE salaries?",
        text: "A live demo shows which deployment and client-facing skills Learnbay's FDE program builds for roles paying in this range.",
        cta: "Book Live Demo Session",
    },
];

const classroom = [
    h2(H_CLASSROOM, "Online vs classroom"),
    quick("Four institutes teach FDE in a Pune classroom: Ethans Tech (hybrid, at Wakad, Kharadi and Shivajinagar), SevenMentor (FC Road, Chinchwad, Hadapsar, Kharadi and Baner), Technogeeks (Aundh) and NobleProg (an SB Road workshop that runs with 5 or more participants). Learnbay teaches live online and adds optional classroom labs for project sessions at its Viman Nagar centre, and AIIQ Labs runs its open classes online. Learners who have abandoned self-study before should lean towards a classroom; anyone with an unpredictable commute or travel schedule is better served live online."),
    presenceTable(PROGRAMS),
    p("Live online and recorded are different things. In a live session you can interrupt the mentor halfway through a deployment and ask why retrieval broke, which is exactly what most self-paced courses miss. There is also the commute: Hinjewadi to Viman Nagar at peak hour is a real cost for a weekday evening class, and that is why many Pune professionals opt for live online."),
    p(`Prefer to meet a counsellor face to face before deciding? The address and timings are listed with ${a(CITY, "the Viman Nagar centre details for Pune")}.`),
];

const byRole = [
    h2("FDE or Something Else? Learnbay's Program for Each Role", "Learnbay by role"),
    quick("Learnbay builds separate tracks for separate roles instead of one course for all. Choose the FDE program for client-facing AI delivery, and one of the others if you want to build AI without the client layer."),
    ROLE_TABLE,
    p(`Moving into FDE work from a Pune job? See fees, EMI and counselling options on ${a(CITY, "the Pune enrolment page for the FDE program")}.`),
    p(`If building AI interests you more than delivering it to clients, start with our ${a(AI_BLOG, "comparison of AI courses for Pune learners")}, or go to the ${a(AI_CITY, "AI course in Pune")}.`),
    lineupBlock(PROGRAMS, DISCOVERY),
];

const choose = [
    h2("Ten Checks to Run on Any Pune FDE Syllabus Before You Enrol", "What a good course includes"),
    quick("Three things mark a good FDE program for 2027: discovery, deployment and handover sit in its module list, it ends with projects you really deployed, and it matches where you are starting from. Use these ten checks."),
    p("Open each shortlisted module list in its own tab and you can rank the <strong>best FDE courses in Pune</strong> for yourself in about twenty minutes."),
    p("Look for a program that:"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: null, html: "Grades client scoping and discovery as a project, not a lecture slot.", cross: false },
            { title: null, html: "Ends with a handover pack for the client's team: runbooks, training, success metrics.", cross: false },
            { title: null, html: "Names RAG evaluation and access control instead of a generic “Generative AI” heading.", cross: false },
            { title: null, html: "Has you build agents that use MCP, tool calling and agent-to-agent patterns.", cross: false },
            { title: null, html: "Ships to the cloud with monitoring, rollback and a handle on cost.", cross: false },
            { title: null, html: "Gives AI security proper weight, covering access control, guardrails and prompt injection.", cross: false },
            { title: null, html: "Covers AI system design deeply enough for you to defend your architecture in an interview.", cross: false },
            { title: null, html: "Runs live classes with mentors who answer questions.", cross: false },
            { title: null, html: "Prints its INR fee and says how taxes apply.", cross: false },
            { title: null, html: "Spells out its placement help in specifics: mock interviews, referrals, partner companies.", cross: false },
        ],
    },
    p(`The ${a(PROGRAM_PAGE, "Learnbay Forward Deployed AI Engineer Program")} ticks all ten, and with the 3-year Flexi Pass the pace is yours to choose.`),
    {
        type: "demoCta",
        title: "Put Learnbay’s program through the ten checks",
        text: "Book a live demo session and test the Forward Deployed AI Engineer Program against each point yourself.",
        cta: "Book Live Demo Session",
    },
];

const mistakes = [
    h2("Five Traps That Catch Pune Learners Comparing FDE Programs", "Five mistakes"),
    quick("Most poor FDE course choices in Pune start the same way: the buyer trusts the page title and opens the module list last, if at all."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Believing “in Pune” in the page title.", html: "Some FDE pages that rank for Pune give no Pune address at all: one is taught online with classrooms in Delhi and Noida, one shows a Kochi address and another a Hyderabad one. Confirm where classes really take place.", cross: true },
            { title: "Paying for GenAI with a new label.", html: "No discovery, deployment or handover in the modules means the “FDE” label is cosmetic.", cross: true },
            { title: "Choosing a brand over a module list.", html: "A university name adds neither client work nor placement help; CEP, IIT Delhi says outright that it offers no placement assistance.", cross: true },
            { title: "Counting total hours, not live ones.", html: "IIT Delhi's program has 76 live hours out of 145, and some pages quote student workload instead of teaching time. A recorded video cannot review the deployment you built.", cross: true },
            { title: "Hoping for a job guarantee.", html: "Not one program in this guide publishes one. Judge placement support by what it contains: mock interviews, referrals and partner networks.", cross: true },
        ],
    },
];

const video = [
    h2("Watch: How the Pune Programs Were Scored", "Video guide"),
    VIDEO.type === "video" ? { ...VIDEO, caption: "Learnbay walks through India's FDE courses on video and says who each one is not meant for." } : VIDEO,
    p(`For the national view, see our ${a(INDIA_BLOG, "India-wide ranking of FDE programs")}.`),
];

const bottom = [
    h2("The Verdict for Pune Learners: Which Program Fits Where You Stand", "Bottom line"),
    p("Pune learners will find FDE courses sorting into three groups."),
    p("Group one is short: bootcamps, workshops and exam certificates that cover the role's vocabulary in 28 to 85 hours and stop at an exam or a lone capstone. Group two relies on a brand, a university name or a classroom close to home, and leaves gaps in the syllabus or the support. Group three, the smallest, teaches the whole job, from build through deploy and secure to handover, with the live hours and projects that give you real interview stories."),
    p("FDE hiring happens in that third group, since no client pays someone just to build a demo."),
    p(`For a working IT professional in Pune who wants the complete route, our recommendation is the ${a(PROGRAM_PAGE, "Learnbay Forward Deployed AI Engineer Program")}. It gives you 400+ live hours across system design, security, deployment, agents and RAG, with client work graded as projects: discovery, a prototype within 48 hours and a handover package.`),
    p(`You leave with IBM and Microsoft certificates, IIT Patna certification in collaboration with Vishlesan I-Hub Foundation, and a project certificate from AI Co-Lab. You finish on one of three specialisations, and through ${a(CO_LAB, "AI Co-Lab")} you also work with AI startups. The Viman Nagar centre, fees and EMI are all set out on ${a(CITY, "the Pune FDE fees and centre page")}.`),
    p("For Pune classroom time, Ethans Tech has hybrid classes in Wakad, Kharadi and Shivajinagar, SevenMentor publishes a starting fee across five branches, and Technogeeks teaches in Aundh with the most access-control depth. NobleProg suits an engineer or a company team that wants 28 hours of FDE delivery practice rather than a career program. If a university-branded certificate or an online-only route matters more, the national programs are compared in our India guide."),
    p(`For the module list, fee and placement terms, go back to ${a(`#${reviewId(LB)}`, "the best forward deployed engineer course for working professionals")} at the top of our ranking.`),
    p("<strong>Or start from your own situation:</strong>"),
    {
        type: "table",
        head: ["Your situation", "Start here", "Why"],
        rows: [
            ["1+ years in IT, and you are after client projects, interview prep and live classes", a(PROGRAM_PAGE, "Learnbay Forward Deployed AI Engineer Program"), "One track covering the full FDE job, live online, plus optional classroom labs at Viman Nagar"],
            ["You want hybrid classroom sessions in Pune", "Ethans Tech", "6 months at Wakad, Kharadi or Shivajinagar; fee not published"],
            ["You want a published fee and a branch close to home", "SevenMentor", "12 months from INR 1,20,000 (taxes not stated), five Pune branches or live online"],
            ["You live in west Pune and want a classroom in Aundh", "Technogeeks", "Bridge modules for beginners, then 15 core modules; fee not published"],
            ["Your company wants a short FDE workshop for a team", "NobleProg", "28 instructor-led hours at SB Road or onsite; no career support"],
            ["An IIT or IIIT name on your certificate is the priority", a(`${INDIA_BLOG}#${NATIONAL[0].anchor}`, "University-backed online programs"), "Taught online; compared in full in our India guide"],
        ],
        highlight: [0],
    },
    {
        type: "report",
        kind: "PDF",
        title: "Get the Learnbay FDE syllabus",
        text: "The complete Forward Deployed AI Engineer Program syllabus: client delivery module, all three specialisations, industry capstones.",
        cta: "Download syllabus",
    },
    p("Shortlisting from the <strong>best FDE courses in Pune</strong> is really an exercise in fit. The job is a client, that client's systems and a clean handover, and the right program makes you practise all three. Deploy something early in the course and start applying before the certificate arrives."),
];

/* ---------- FAQ: answer-first, comparison intent (the city page answers the enrol questions) ---------- */

const FAQ = [
    {
        q: "Which forward deployed engineer course in Pune ranks best for 2027?",
        a: "We rank Learnbay's Forward Deployed AI Engineer Program first for 2027. From enterprise RAG and MCP/A2A agents to LLMOps deployment, security and system design, and on to graded client delivery, it is all one track, taught over 400+ live hours, with certification from IBM, Microsoft and IIT Patna. Classes are online and live, with optional classroom labs and counselling visits at the Viman Nagar centre. Learners who want a Pune classroom should look at Ethans Tech (Wakad, Kharadi, Shivajinagar), SevenMentor (FC Road and four branches) or Technogeeks (Aundh).",
    },
    {
        q: "Which FDE program works best for working professionals in Pune?",
        a: "Learnbay's Forward Deployed AI Engineer Program, because it fits around a job: the weekday option meets on Monday-to-Thursday evenings, 8:00 to 10:30 PM IST, the weekend option meets in the mornings, and the 400+ live hours spread over 12 months with no commute. upGrad + IIIT Bangalore is shorter, at 120+ online hours across 25 weeks.",
    },
    {
        q: "Can I attend FDE classes in a Pune classroom?",
        a: "Yes, at four institutes. Ethans Tech teaches hybrid classroom sessions in Wakad, Kharadi and Shivajinagar; SevenMentor teaches at FC Road and branches in Chinchwad, Hadapsar, Kharadi and Baner; Technogeeks teaches in Aundh; and NobleProg runs a 28-hour workshop at SB Road when 5 or more people sign up. AIIQ Labs has an office in Shivajinagar, though its classroom training is only for corporate teams. Learnbay teaches live online and runs optional classroom labs at its Viman Nagar centre.",
    },
    {
        q: "What do FDE courses cost for Pune learners?",
        a: "A course is only cheap if it gets you job-ready; buying a short one and then another costs more fees and more months. Learnbay is the only Pune option at 10 of 10 on our job readiness score. Among Pune classroom options, SevenMentor starts from INR 1,20,000 (taxes not stated), NobleProg's 28-hour workshop is INR 3,37,322 online or INR 3,48,122 in a classroom per participant, and Ethans Tech and Technogeeks publish no fee. Learnbay is INR 1,59,000 + 18% GST, which you can spread over 6, 9 or 12 months on no-cost EMI. Online programs open to Pune learners range from INR 15,999 (ADaSci's self-paced CFDE) to INR 3,99,000 (Scaler); all are listed in our India comparison.",
    },
    {
        q: "Are there IIT or IIIT FDE programs that Pune learners can join?",
        a: "Yes, three, all taught online. IIIT Bangalore's is with upGrad: a 6-month Executive PG Programme with one campus day in Bangalore. IIT Delhi CEP's, with Varsity, is a 6-month Advanced Certificate; IIT Roorkee CEC's, with Futurense, is a 3-month PG Certificate. Both IIT options include an optional 2-day campus immersion. No Pune university had an FDE program when we checked.",
    },
    {
        q: "Does any FDE course in Pune promise a job?",
        a: "No. Not one program in this guide publishes a job guarantee, and the support on offer differs a lot. Learnbay gives placement assistance with unlimited referrals to 350+ hiring partners, Ethans Tech states 500+ company tie-ups for eligible students, SevenMentor runs placement drives, and NobleProg's workshop offers no career support.",
    },
    {
        q: "How many FDE job openings were listed in Pune?",
        a: "On 4 December 2026 we counted 110 forward deployed engineer listings for Pune on Naukri and 89 on Glassdoor. Both are keyword counts, so some neighbouring job titles are included. Separately, CXOToday reported an FDE Academy study in November 2026 that puts 12% of India's FDE talent pool in Pune.",
    },
    {
        q: "Who is hiring forward deployed engineers in Pune?",
        a: "Pune listings on 4 December 2026 came from Persistent Systems, Qualys, EPAM, Dassault Systèmes, IFS, Google Cloud, Wipro, Accenture, HCLTech, Blitzy and Opus Technologies, on Glassdoor and Naukri. Large Indian IT firms, TCS, Infosys and Cognizant among them, are also building FDE teams at scale.",
    },
    {
        q: "What salary can an FDE expect in Pune?",
        a: "Data for Pune alone is limited. Glassdoor's Pune average of about ₹8.1 LPA comes from just 3 salaries. Nationally, Glassdoor reports an average base of ₹12.6 LPA from 50 salaries, and levels.fyi a median total compensation near ₹31.7 LPA from 15. TeamLease Digital sets entry-level FDE pay at ₹18-25 LPA, and an HCLTech listing in Pune for 8-12 years of experience states ₹25-35 LPA.",
    },
    {
        q: "What is a forward deployed engineer's job?",
        a: "They make AI work for a specific client, inside that client's environment. In practice that means four jobs: scoping the problem through discovery, wiring retrieval, agents and integrations into the client's data, clearing security review and going live, and finally handing the system over, training the client's team and leaving runbooks behind.",
    },
    {
        q: "Do FDE courses expect prior AI experience?",
        a: "Engineering experience, yes; AI experience, no. Learnbay's FDE program wants hands-on coders, and it builds up GenAI, LLMs and agents from first principles, so you need no AI or ML background. Elsewhere, Scaler expects you to be the owner of end-to-end production deployment already; Interview Kickstart suggests working Python plus a software engineering background; and Futurense + IIT Roorkee CEC wants basic Python.",
    },
    {
        q: "Can freshers move straight into FDE roles?",
        a: "It is a steep climb for a fresher. The FDE role joins engineering to client work, and most programs in this list are designed for people with a year or more of coding or IT work behind them. A better route is to get strong at programming and engineering basics, land a job, and then take an FDE track.",
    },
    {
        q: "Is three months long enough for an FDE course?",
        a: "Only as an entry point. Futurense + IIT Roorkee CEC is about 85 hours over 3 months and AIIQ Labs fits 50 live hours into 12 to 16 weeks, and neither covers fine-tuning or system design. Doing justice to client delivery, security, deployment, agents and RAG, with projects you can talk through in interviews, usually takes a working professional 6 to 12 months alongside the job.",
    },
    {
        q: "What belongs in an FDE syllabus in 2027?",
        a: "Seven things: client discovery and scoping; access-controlled RAG with evaluation; MCP-based agents; deployment that is monitored and cost-controlled; guardrails plus AI security; system design for AI; and a runbook-backed handover. Strip out discovery and handover, and you are left with a GenAI course wearing an FDE badge.",
    },
    {
        q: "How is a forward deployed engineer different from an AI engineer?",
        a: "Both write production code. The AI engineer's work mostly stays with a product team, building models and AI features for many users. The FDE carries one system into a single client's environment and owns the rest of the journey there: scoping it with the business, connecting it to the client's data and tools, clearing security review, running it in production and training the client's team to take it over.",
    },
    {
        q: "Is an FDE certification worth it?",
        a: "As a top-up, yes; as a substitute, no. An exam certificate such as GSDC's or ADaSci's CFDE shows you can talk the language. FDE interviewers dig into something else: the system you shipped, the client-side problem you hit and how the handover went. Build up those stories in a project-led program; a certificate can sit on top later.",
    },
];

/* ---------- the article ---------- */

const body = [
    ...intro,
    overview,
    { type: "mobileCover", src: COVER, alt: `Best Forward Deployed Engineer Courses in Pune, 2027: ${N} programs compared`, width: 1200, height: 470 },
    p(`Our method was simple, if slow: we went through the published syllabus of all ${N} programs one module at a time and ignored the marketing copy above it. We then confirmed where each one is taught, and checked Trustpilot, Course Report and Google for what learners said.`),
    roi,
    ...sideBySide,
    ...syllabus,
    ...teaching,
    ...placement,
    ...byBackground,
    ...reviewBlocks,
    ...market,
    ...method,
    ...others,
    ...ratings,
    ...salaries,
    ...classroom,
    ...byRole,
    ...choose,
    ...mistakes,
    ...video,
    ...bottom,
];

const built = buildFdeBlog({
    slug: FDE_PUNE_BLOG_SLUG,
    // 59 characters; "FDE" in the title (client, 9 Dec 2026)
    title: `${N} Best Forward Deployed Engineer (FDE) Courses in Pune 2027`,
    description: `The best FDE courses in Pune: ${N} forward deployed engineer programs ranked on client projects, syllabus, placement, fees and Pune access.`,
    canonical: URL,
    ogImage: OWN("/images/blog/best-fde-courses-pune-og.webp"),
    keywords: "best forward deployed engineer courses in pune, best fde course in pune, top fde courses in pune, fde courses in pune compared, forward deployed engineer institutes in pune, fde classroom course pune, forward deployed engineer certification pune",
    h1: `Best Forward Deployed Engineer Courses in Pune (2027): ${N} Compared`,
    h1Highlight: `${N} Compared`,
    eyebrow: "FDE careers · Pune · 2027",
    category: "AI careers, Course comparison",
    standfirst: `Placement terms, fees and the published syllabus of ${N} Forward Deployed Engineer programs you can join in Pune, read side by side: Learnbay and the four institutes with an FDE classroom in the city. All ${N} name client discovery and handover; only Learnbay teaches fine-tuning and AI system design as modules; none publishes a job guarantee.`,
    caption: null,
    facts: [
        { value: "110", label: "FDE job listings in Pune on Naukri", href: id(H_MARKET) },
        { value: "500+", label: "global capability centres in Pune", href: id(H_MARKET) },
        { value: `${DISCOVERY} of ${N}`, label: "syllabi teach discovery and handover", href: id(H_SYLLABUS) },
        { value: "₹18-25 LPA", label: "entry-level FDE pay in India", href: id(H_SALARY) },
    ],
    published: "2026-12-09T00:00:00+05:30",
    modified: "2026-12-09T00:00:00+05:30",
    cover: { src: COVER, alt: `Best Forward Deployed Engineer Courses in Pune, 2027: ${N} programs compared`, width: 1200, height: 470 },
    finalCta: {
        title: "Talk your Pune FDE shortlist through with a counsellor",
        text: "Name any two programs on your list, and in a 15-minute call a counsellor reads both against each other, module by module.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "Best FDE Courses in Pune",
    disclosure: `Who is behind this list: Learnbay, a Bengaluru-based AI training institute rated 4.7 on Google, with 35,000+ learners since 2015 and a record that runs from data science to GenAI and Agentic AI. All ${N} programs, ours included, faced the same 7 criteria.`,
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Fee vs readiness", href: id(H_READY) },
        { label: "Placement", href: id(H_PLACEMENT) },
        { label: "Syllabus", href: id(H_SYLLABUS) },
        { label: "Top pick", href: `#${reviewId(LB)}` },
    ],
    itemList: itemList(URL, `${N} Best Forward Deployed Engineer Courses in Pune (2027)`, PROGRAMS),
    related: ["best-forward-deployed-engineer-courses-in-india", "best-ai-courses-in-pune", "ai-jobs-in-india"],
    body,
    links: FDE_PUNE_BLOG_LINKS,
    panel: FDE_PUNE_BLOG_PANEL,
    faq: { heading: "Best FDE Courses in Pune: Questions Readers Ask", items: FAQ },
    compared: N,
});

/** the kit's program card and lead-form copy, in this blog's words (same facts) */
export const fdePuneBlog = {
    ...built,
    program: built.program && built.program.source === "live-card"
        ? { ...built.program, meta: "IIT Patna, IBM and Microsoft certified · 400+ live hours over 12 months · ₹1,59,000 + GST" }
        : built.program,
    leads: built.leads && {
        ...built.leads,
        emiLead: "Expect a counsellor's call covering your fee line by line, and no-cost EMI options of 6, 9 or 12 months.",
        roi: {
            ...built.leads.roi,
            title: "See your FDE salary band and course ROI",
            doneBody: "We will reach {phone} on WhatsApp shortly with two figures: the FDE salary band for someone with your experience, and the course's ROI.",
        },
    },
};
