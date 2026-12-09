import { ASSET } from "@/v3/lib/asset";
/** absolute URL of one of our own images (og:image needs an absolute URL) */
const OWN = (p) => (/^https?:/.test(ASSET) ? `${ASSET}${p}` : `https://www.learnbay.co${ASSET}${p}`);
import { depthGrid, readinessCharts } from "./fde-depth";
import { teachingTime } from "./fde-hours";
import { addInterlinks } from "./blog-interlinks";
import { FDE_BLOG_LINKS, FDE_BLOG_PANEL } from "./bangalore-fde-blog-links";
import { NATIONAL, nationalTable, numbered } from "./fde-blog-kit";

/**
 * /blogs/best-forward-deployed-engineer-courses-in-bangalore (new, 3 Dec 2026). Written for the redesigned blog
 * template (components/article-copy), in the structure and voice of the Bangalore AI blog
 * (best-ai-courses-in-bangalore-with-placement-assistance): honest overview, salary & ROI form, side-by-side table,
 * fees lowest to highest, syllabus grid, placement table, the reviews, market data, method, online programs,
 * learner ratings, salaries, online vs classroom, Learnbay by role, how to choose, mistakes, video, bottom line, FAQ.
 *
 * Keyword split (no cannibalisation): this blog owns "best FDE / forward deployed engineer courses in Bangalore"
 * (research intent, a comparison). The city page (CITY) owns "forward deployed engineer course / FDE course / FDE
 * training in Bangalore" (enrol intent) and the India blog owns the India comparison. This page links to the city
 * page with varied anchors and never uses its exact title phrase as a heading.
 *
 * Every program fact is from that program's official page, read 3 Dec 2026 (raw page text, not summaries), and
 * where a page contradicts itself the review says so. Learnbay's facts are from content/programs/
 * forward-deployed-engineer-course.ts (the live program page). Market figures come from the sources named beside
 * them. Every table, the fee order, the review list and the ItemList schema are built from PROGRAMS, so a figure
 * can't disagree between two sections.
 *
 * Local-first rework (client, 8 Dec 2026, against doorway risk): the full reviews are Learnbay, upGrad + IIIT
 * Bangalore (kept for its mandatory campus day in Electronics City) and the six Bangalore institutes with an FDE
 * classroom, all re-checked on their official pages on 8 Dec 2026. The other national online programs moved to one
 * short table (kit nationalTable) linking to their reviews in the India blog, so this list no longer repeats it.
 */
export const FDE_BLOG_SLUG = "best-forward-deployed-engineer-courses-in-bangalore";
const URL = `https://www.learnbay.co/blogs/${FDE_BLOG_SLUG}`;

const CITY = "/artificial-intelligence/forward-deployed-engineer-course-in-bangalore";
const PROGRAM_PAGE = "/artificial-intelligence/forward-deployed-engineer-course";
const INDIA_BLOG = "/blogs/best-forward-deployed-engineer-courses-in-india";
const AI_BLOG = "/blogs/best-ai-courses-in-bangalore-with-placement-assistance";
const AI_CITY = "/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore";
const CO_LAB = "/ai-co-lab";
const COVER = `${ASSET}/images/blog/best-fde-courses-bangalore-cover-1200.webp`;
/** when Learnbay's facts and the original comparison were read */
const DATE = "3 December 2026";
/** tables built from PROGRAMS: Learnbay facts as read for this blog, the Bangalore programs re-checked 8 Dec */
const READ = `${DATE} (Bangalore programs re-checked on 8 December 2026)`;

// Analytics India Magazine, 14 Oct 2026 (Indeed data; Glassdoor pay): FDE postings in India grew nearly 19x
const AIM_POSTINGS = "https://analyticsindiamag.com/ai-news/forward-deployed-engineer-job-postings-in-india-grew-nearly-19x-in-a-year-report";
// Analytics India Magazine, 24 Jul 2026: Indian IT's FDE hiring plans; TeamLease Digital pay bands
const AIM_IT = "https://analyticsindiamag.com/it-services/inside-indian-its-scramble-to-build-an-army-of-forward-deployed-engineers";
// Anthropic, 7 Oct 2025: a Bengaluru office planned for early 2026
const ANTHROPIC_BLR = "https://www.anthropic.com/news/expanding-global-operations-to-india";

const a = (href, text) => `<a href="${href}">${text}</a>`;
/** an outbound link: nofollow, new tab (site rule for every external link) */
const ext = (href, text) => `<a href="${href}" target="_blank" rel="nofollow noopener noreferrer">${text}</a>`;
const slug = (t) => t
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\+/g, " ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
const h2 = (text, toc) => ({ type: "h2", id: slug(text), text, live: "", toc });
const h3 = (text) => ({ type: "h3", id: slug(text), text, live: "" });
const p = (html) => ({ type: "p", html });
const quick = (html) => ({ type: "note", html: `<p><strong>Quick answer:</strong> ${html}</p>` });
const official = (href, label, internal = false) => p(`<span class="arc-official">${internal ? "Program page" : "Official page"}: ${internal ? a(href, label) : ext(href, label)}</span>`);

/** ordered by FDE fit: client work, build and production depth, Bangalore classroom, fee transparency */
const PROGRAMS = numbered([
    {
        title: "1. Learnbay + IIT Patna + IBM: Forward Deployed AI Engineer Program",
        short: "Learnbay",
        program: "Forward Deployed AI Engineer Program",
        provider: "Learnbay + IIT Patna + IBM",
        page: { href: PROGRAM_PAGE, label: "learnbay.co", internal: true },
        duration: "12 months, 400+ live hrs",
        fee: "INR 1,59,000 + GST",
        total: "INR 1,87,620",
        feeSort: 159000,
        classroom: "Yes, optional classroom labs at BTM Layout (hybrid project sessions)",
        presence: "Project Innovation Lab, Outer Ring Road, BTM 1st Stage: hybrid project sessions, max 25 per batch",
        format: "Live online, or online classes plus offline projects",
        cert: "IIT Patna + IBM GenAI + Microsoft Azure AI + AI Co-Lab project",
        placement: "Dedicated placement cell, assured interviews via 350+ partners",
        placementCalled: "Dedicated placement cell",
        placementWhat: "Dedicated placement cell with assured job interviews through Learnbay's hiring network. Unlimited referrals across 350+ hiring partners, 5+ mock interviews (technical, system design and client simulation rounds), an ATS-ready resume from the AI Resume Lab, and Career Desk support for 3 years",
        grid: ["Yes, full module with RAG evaluation", "Yes, with MCP, ACP and A2A", "Yes, LoRA and QLoRA", "Yes, Kubernetes, LLMOps, AIOps", "Yes, full module with red-teaming and DR", "Yes, full module", "Yes, full module with a handover package"],
        rating: "4.7 Google (2,599), 4.5 Course Report (165), 4.69 SwitchUp (101)",
        what: "Twelve modules over 4 terms and 12 months, with 400+ hours of live instructor-led classes, a Python bridge, an optional DSA track and a capstone with Demo Day. It opens with the FDE role and no-code GenAI use-case scoping, then software engineering (Git, SQL and NoSQL, FastAPI, auth and integration patterns), full-stack engineering with TypeScript, React, Next.js and a testing pyramid, LLM engineering with LoRA and QLoRA fine-tuning and Azure OpenAI, enterprise RAG with permissions and RAG evaluation, and agents with AutoGen, CrewAI, LangGraph, MCP, ACP and A2A, AWS Bedrock and voice. Then cloud, Kubernetes, Terraform, GitOps, LLMOps and AIOps, a full module on security, reliability, testing and disaster recovery, AI system design and enterprise architecture, and a full module on FDE client delivery: discovery and scoping, prototypes in days, delivery inside client environments and handover. Last, one of three specialisations: Software and SaaS, Data and Analytics, or Cloud and Enterprise.",
        diff: "Every project is a client engagement with a named need, a deliverable and a toolset: 80+ guided projects across four terms, 8 of them capstone and client-scenario projects, with the capstone picked from 5 industries and 350+ project hours per learner. The client half of the job is graded, not described: in the Client Pilot project you run discovery with stakeholders, write the SOW and demo a prototype in 48 hours, then hand over runbooks and SLAs, and the capstone is scored at Demo Day on business outcome, engineering quality, security and reliability, client handling and the demo itself. Add AI Co-Lab work with AI startups, Bring Your Own Project, and a 3-year Flexi Pass. In Bangalore, project sessions run face to face at its Project Innovation Lab on the Outer Ring Road in BTM 1st Stage, open Monday to Saturday, with batches capped at 25.",
        keep: "It is built for working IT professionals with hands-on coding experience, and no prior AI or ML is needed. Engineers coming from Java, JavaScript, C# or Go get a 4-week Python bridge, and the 12 months run in weekday-evening or weekend batches alongside a full-time job, with a 3-year Flexi Pass.",
        spec: {
            best: "IT professionals with hands-on coding: software, backend, full-stack, cloud, data and platform engineers",
            duration: "12 months, 400+ live hours",
            fee: "INR 1,59,000 + 18% GST, no-cost EMI over 6, 9 or 12 months",
            placement: "Dedicated placement cell, assured job interviews, unlimited referrals across 350+ hiring partners, 5+ mock interviews, 3 years of career support",
        },
    },
    {
        title: "upGrad + IIIT Bangalore: Executive PG Programme in Forward Deployed AI Engineering",
        short: "upGrad + IIIT Bangalore",
        program: "Executive PG Programme in Forward Deployed AI Engineering",
        provider: "upGrad + IIIT Bangalore",
        page: { href: "https://www.upgrad.com/forward-deployed-ai-engineering-executive-pg-certificate-iiit-bangalore/", label: "upgrad.com" },
        duration: "6 months, 120+ hrs",
        fee: "INR 1,45,000 incl. taxes",
        total: "INR 1,45,000",
        feeSort: 145000,
        classroom: "No, online with 1 mandatory day at IIIT Bangalore",
        presence: "Online, plus one mandatory campus day at IIIT Bangalore, Electronics City Phase 1, Hosur Road",
        format: "Primarily online, plus a 1-day campus immersion with Demo Day",
        cert: "IIIT Bangalore",
        placement: "Career support",
        placementCalled: "Career support",
        placementWhat: "Job portal access, 1:1 career coaching, mock interviews, interview prep, a resume builder and offline networking events",
        grid: [
            "Yes, embeddings, chunking and reranking",
            "Yes, multi-agent systems and securing MCP servers",
            "Partly, as a prompt, retrieve or fine-tune decision",
            "Yes, cloud and on-prem, rollback and drift",
            "Yes, prompt injection and red-teaming",
            "Partly, solution architecture plus a campus masterclass",
            "Yes, discovery, runbooks and handover",
        ],
        rating: "3.5 Trustpilot (687, upGrad as a company); the program page shows 4.5/5 (7,812 ratings), source not named",
        what: "Six blocks across 25 weeks and 120+ hours. Production engineering foundations come first, then applied generative AI: retrieval with embeddings, chunking and reranking, agents and multi-agent systems, securing MCP servers, and evaluation. The middle blocks cover client discovery and solution architecture, then enterprise deployment with security and compliance. The last two are solution demonstration and client delivery, with runbooks and handover, and a capstone worked against a client brief. Five projects lead up to that capstone, which is defended at Demo Day.",
        diff: "It is the one program on this list tied to a Bangalore university: the certificate is IIIT Bangalore's, and the mandatory campus day in Electronics City carries Demo Day and a system design masterclass. The deployment block also treats regulated industries in detail, naming RBI, IRDAI and TRAI alongside the DPDP Act.",
        keep: "Teaching is online, and the Bangalore part is a single mandatory day on the Electronics City campus; the upGrad page itself names no venue. That is 120+ hours over 25 weeks, against Learnbay's 400+ live hours. The fee table and FAQ give INR 1,45,000 including taxes, while the page also shows INR 1,60,000 in one place, and alumni status is an extra INR 5,500 per the FAQ. Fine-tuning appears only as a decision, not a module. Career support comes from upGrad, not IIIT Bangalore's campus placements, and no placement figures are given.",
        spec: {
            best: "Working engineers who want an IIIT Bangalore certificate and can attend one campus day",
            duration: "6 months, 120+ hours",
            fee: "INR 1,45,000 inclusive of taxes, EMI from INR 4,894 a month",
            placement: "Career support from upGrad: job portal, coaching, mock interviews",
        },
    },
    {
        title: "Arivu Skills: FDE Pro Program, Koramangala and Malleshwaram",
        short: "Arivu Skills",
        program: "Forward Deployed Engineer (FDE) Pro Course in Bangalore",
        provider: "Arivu Skills",
        page: { href: "https://arivuskills.com/forward-deployed-engineer-course-bangalore/", label: "arivuskills.com" },
        duration: "Stated variously, from 12 weeks to 6 months",
        fee: "Not published",
        total: "Not published",
        feeSort: null,
        classroom: "Yes, Koramangala and Malleshwaram",
        presence: "Branches in Koramangala (Christ Lane, Hosur Road) and Malleshwaram (5th Cross Road); classroom sessions run at the Bangalore branch",
        format: "Hybrid live and recorded, weekend batches",
        cert: "Arivu Skills certificate",
        placement: "Placement assistance, not a guarantee",
        placementCalled: "100% Placement Assistance",
        placementWhat: "A dedicated placement team, portfolio and case documentation support, LinkedIn optimisation, a client-communication masterclass, mock FDE interviews, an Enterprise Demo Day and referrals into the Arivu Skills network; stated as skill-readiness, not a placement guarantee",
        grid: [
            "Yes, production RAG with RAGAS and custom evals",
            "Partly, LangGraph and CrewAI agents; MCP not named",
            "No",
            "Yes, Docker, Kubernetes, CI/CD, tracing, drift",
            "Yes, guardrails, SSO and compliance",
            "Yes, architecture decisions and a System Design Challenge",
            "Partly, discovery and scoping; handover not named",
        ],
        rating: "4.8 Google (393), as read on 4 Dec 2026; not shown on the FDE pages",
        what: "Eight modules: FDE foundations; applied LLM and agent engineering with LangGraph and CrewAI; production RAG with evaluation through RAGAS and custom evals; enterprise integration covering SSO, identity, legacy data and compliance (GDPR, SOC 2 and DPDP); deployment and infrastructure with Docker, Kubernetes and CI/CD; observability and reliability, with monitoring, tracing and drift detection; client engagement and scoping; and an enterprise deployment capstone. A security review and a System Design Challenge sit inside the course.",
        diff: "Production work gets modules of its own: RAG evaluation, enterprise integration and observability each stand alone instead of hiding inside a GenAI unit, which is rare among the city's classroom courses. Cohorts are capped at 15 seats after a technical screening, and the course runs from two branches, in Koramangala and Malleshwaram.",
        keep: "No fee is published, and the Arivu pages disagree on length: 6 months, 12-week hybrid access, 100 hours over about 12 weeks, 120 weekend sessions and 200+ hours all appear. MCP, fine-tuning and handover are not named, and there is one capstone project. The page lists 85% placements and an 8 LPA average CTC without saying how either figure was calculated.",
        spec: {
            best: "Engineers who want a small-cohort FDE syllabus with a Koramangala or Malleshwaram classroom",
            duration: "Stated as anything from 12 weeks to 6 months",
            fee: "Not published",
            placement: "Placement assistance, stated as not a guarantee",
        },
    },
    {
        title: "ATAS (Alpha Tech Academy): Forward Deployed Engineer Course, Jayanagar",
        short: "ATAS",
        program: "Forward Deployed Engineer (FDE) Training in Bangalore",
        provider: "Alpha Tech Academy Solutions (ATAS)",
        page: { href: "https://atas.in/forward-deployed-engineer-course-bangalore.html", label: "atas.in" },
        duration: "6 months, including a 2-month internship",
        fee: "Not published (EMI offered)",
        total: "Not published",
        feeSort: null,
        classroom: "Yes, Jayanagar 3rd Block",
        presence: "Jayanagar 3rd Block centre on 10th B Main Road, with online and offline batches",
        format: "Online and offline; a weekend batch for working professionals",
        cert: "ATAS FDE certification, plus an internship completion certificate",
        placement: "Placement assistance with referrals",
        placementCalled: "100% placement assistance",
        placementWhat: "An ATS resume, 5+ technical and HR mock interviews, LinkedIn optimisation, interview prep, soft skills training and referrals to what the page calls 850+ hiring companies",
        grid: [
            "Yes, RAG on client data with vector databases",
            "Partly, agents for workflow automation; MCP not named",
            "No",
            "Yes, AWS, Docker, Kubernetes, CI/CD, monitoring",
            "Partly, API security, secrets and output guardrails",
            "Not stated",
            "Yes, discovery workshop to knowledge handoff",
        ],
        rating: "4.9 (162 reviews) on the course page, source not named",
        what: "Eight modules over six months: FDE foundations with Git and Linux, backend engineering in Python and FastAPI, data integration and pipelines, full-stack building with React, cloud infrastructure and deployment on AWS, applied AI and LLM integration (RAG with vector databases, embeddings, agents and output guardrails), client engagement and consulting, and a capstone that simulates a client deployment. Three projects are listed: a client onboarding platform, a real-time data pipeline and a RAG assistant. The final two months are an internship.",
        diff: "Six months of build-heavy modules end in a 2-month internship, and freshers and experienced engineers are put on separate tracks. The client module is spelled out from start to finish: a discovery workshop, requirements, documentation and a knowledge handoff to the client's team.",
        keep: "No fee is published; the page offers EMI and advertises a flat 20% off without a base price. AI is one module out of eight, MCP and fine-tuning are not named, and system design is not a listed topic. The 4.9 rating and the 850+ hiring companies figure are the page's own claims.",
        spec: {
            best: "Freshers and early-career developers who want a long classroom FDE track with an internship in south Bangalore",
            duration: "6 months, including a 2-month internship",
            fee: "Not published",
            placement: "Placement assistance with referrals",
        },
    },
    {
        title: "MNP Technologies: Forward Deployed Engineer Training, Marathahalli",
        short: "MNP Technologies",
        program: "Forward Deployed Engineer Training in Marathahalli, Bangalore",
        provider: "MNP Technologies",
        page: { href: "https://mnptechnologies.com/forward-deployed-engineer-training-bangalore/", label: "mnptechnologies.com" },
        duration: "6 to 7 weeks, or 8 to 9 weekends",
        fee: "INR 15,000 - INR 30,000",
        total: "Taxes not stated",
        feeSort: 15000,
        classroom: "Yes, Marathahalli, max 20 per batch",
        presence: "Marathahalli classroom at MKB Square, Outer Ring Road, near Marathahalli Bridge; max 20 per batch",
        format: "Classroom or live online, weekday or weekend",
        cert: "MNP course-completion certificate",
        placement: "Placement assistance, referrals, no job guarantee",
        placementCalled: "Placement assistance",
        placementWhat: "FDE resume templates, mock technical and client-scenario interviews, LinkedIn optimisation, direct referrals to hiring partners, weekly job alerts for FDE, Solutions Engineer and Technical Consultant roles, and offer and salary negotiation guidance; stated as not a job guarantee",
        grid: [
            "Yes, RAG with LangChain or LlamaIndex",
            "Partly, multi-agent workflows; MCP not named",
            "No",
            "Yes, Docker, Kubernetes, MLflow, latency and cost",
            "Yes, IAM, compliance and hallucination guardrails",
            "Partly, software architecture, not AI-specific",
            "Partly, scoping only; handover not named",
        ],
        rating: "4.7 Google (250+ reviews), as shown on MNP's homepage",
        what: "Four modules. Core engineering and systems architecture covers APIs, microservices, AWS, GCP or Azure, Docker, Kubernetes, security and compliance. Data engineering adds Spark, Databricks, Snowflake, vector databases and dbt. Applied AI covers RAG with LangChain or LlamaIndex, agentic and multi-agent workflows, MLOps with MLflow, latency and cost monitoring, and hallucination guardrails. Forward deployed operations closes on scoping, rapid prototypes, production debugging and stakeholder communication. Weekday batches meet 1 to 2 hours a day for 6 to 7 weeks; weekend batches meet 2 to 3 hours a session for 8 to 9 weekends.",
        diff: "A Marathahalli classroom with batches capped at 20, and a published fee range that starts lower than any other program here. For a short course, the syllabus is wide: it adds data engineering and compliance (SOC 2, GDPR, HIPAA and DPDP) to RAG and agents.",
        keep: "It is a short course: total hours are not published, and no project count is given beyond hands-on labs and case studies. The page says the final fee depends on the module and batch format, and taxes are not stated. MCP, fine-tuning and handover are not named. The page says 90%+ of students receive placement assistance, without saying how that is measured.",
        spec: {
            best: "Developers who want a short FDE introduction in a Bangalore classroom",
            duration: "6 to 7 weeks (weekday) or 8 to 9 weekends",
            fee: "INR 15,000 - INR 30,000, by module and batch format; taxes not stated",
            placement: "Placement assistance with referrals, not a job guarantee",
        },
    },
    {
        title: "Global IT Trainings: Forward Deployed Engineer Course, Marathahalli",
        short: "Global IT Trainings",
        program: "Forward Deployed Engineer (FDE) Course in Bangalore",
        provider: "Global IT Trainings",
        page: { href: "https://globalittrainings.in/forward-deployed-engineer-course-bangalore/", label: "globalittrainings.in" },
        duration: "Not stated (depends on the batch type)",
        fee: "Not published",
        total: "Not published",
        feeSort: null,
        classroom: "Yes, Marathahalli",
        presence: "Marathahalli classroom at Krishna Towers, Outer Ring Road, near Marathahalli Bridge",
        format: "Classroom or live online; weekday, weekend and fast-track batches",
        cert: "Institute FDE certificate on completion",
        placement: "Placement assistance",
        placementCalled: "100% placement assistance",
        placementWhat: "Resume building, mock interviews and interview support",
        grid: [
            "Yes, RAG with vector databases",
            "Partly, tool-using agents; MCP not named",
            "No",
            "Yes, Docker, AWS, CI/CD basics, logging",
            "Partly, cloud security basics and guardrails",
            "Not stated",
            "Yes, discovery, demos, documentation, handover",
        ],
        rating: "5.0 Google (2,394 ratings) in the page's review widget, for the institute as a whole",
        what: "Nine modules: FDE foundations; Python and SQL; APIs and system integration; data engineering; Linux, Git and containers; cloud deployment on AWS; applied AI and LLMs (prompting, RAG, evaluation and guardrails); AI solutions and agents (tool use, observability and cost control); and customer skills with a capstone. Five client-style projects are listed, among them a RAG assistant and an end-to-end capstone.",
        diff: "Its customer-skills module names the whole client loop, from discovery and requirements through demos and documentation to handover, which several longer courses leave out. You can take it in the Marathahalli classroom or live online, on weekday, weekend or fast-track batches.",
        keep: "No fee, hours or duration are published; the page says the length depends on the batch type. MCP and fine-tuning are not named, and security stays at cloud basics and responsible-AI guardrails. The 5.0 rating is for the institute as a whole, and the testimonials shown are for other courses, such as AWS DevOps.",
        spec: {
            best: "Beginners who want a classroom FDE outline in Marathahalli",
            duration: "Not stated",
            fee: "Not published",
            placement: "Placement assistance",
        },
    },
    {
        title: "Incrito: Forward Deployed Engineer (FDE) Program, HSR Layout",
        short: "Incrito",
        program: "Forward Deployed Engineer (FDE)",
        provider: "Incrito",
        page: { href: "https://incrito.com/courses/fde-forward-deployed-engineer-fundamentals/hsr-layout", label: "incrito.com" },
        duration: "3 months + 2-month internship",
        fee: "INR 50,000 (INR 80,000 also shown)",
        total: "Taxes not stated",
        feeSort: 50000,
        classroom: "Yes, HSR Layout",
        presence: "HSR Layout centre on 18th Main Road, Sector 3, near the HSR BDA Complex",
        format: "In-person classroom or live online, weekday and weekend batches",
        cert: "Internship certificate, letter of recommendation and an industry certification",
        placement: "Job assistance until placed",
        placementCalled: "Placement support until hired",
        placementWhat: "An ATS resume, LinkedIn optimisation, mock interviews with feedback, mock client scenarios, technical interview prep and learner community access",
        grid: [
            "Not stated",
            "Not stated (LangChain listed as a tool)",
            "Not stated",
            "Partly, cloud deployment on AWS or GCP",
            "Not stated",
            "Not stated (systems thinking only)",
            "Partly, discovery calls, scoping and demos",
        ],
        rating: "4.9 (21 reviews) on the page; Google 4.9 also shown, without a count",
        what: "Six modules are named: FDE foundations, core technical skills, AI integration and rapid prototyping, cloud deployment and production systems, client-facing engineering and solution delivery, and a capstone with career readiness. Only the first module lists its sub-topics on the page. The tools named include Python, SQL, PostgreSQL, the OpenAI and Claude APIs and LangChain, and a 2-month internship follows the 3 months of classes.",
        diff: "A short classroom course in HSR Layout with a price on the page, followed by a 2-month internship. The client work is simulated in class: discovery calls, scoping and demos to stakeholders.",
        keep: "Most modules publish no sub-topics, so RAG, agents, MCP, fine-tuning, monitoring and security cannot be confirmed from the page. INR 50,000 is shown next to INR 80,000 without saying which is the current price, and taxes are not stated. Incrito has location pages for other areas, such as Jayanagar, but its enquiry form lists only HSR Layout as a Bengaluru classroom. The placement record shown includes non-FDE roles such as SAP FICO and HR, and certification partners appear as logos only.",
        spec: {
            best: "Graduates who want a short classroom FDE course with an internship in south-east Bangalore",
            duration: "3 months + 2-month internship",
            fee: "INR 50,000 (shown next to INR 80,000), taxes not stated",
            placement: "Job assistance until placed",
        },
    },
    {
        title: "NobleProg: AI Forward Deployed Engineer Workshop, UB City",
        short: "NobleProg",
        program: "AI Forward Deployed Engineer: Scoping, Building and Shipping Production AI Systems",
        provider: "NobleProg",
        page: { href: "https://www.nobleprog.in/forward-deployed-engineer/training/bangalore", label: "nobleprog.in" },
        duration: "28 hours, instructor-led",
        fee: "INR 3,37,322 online / INR 3,97,322 classroom",
        total: "Taxes not stated",
        feeSort: 337322,
        classroom: "Yes, UB City venue, for open or corporate workshops",
        presence: "UB Tower, UB City, Vittal Mallya Road; also run at the client's own site",
        format: "Instructor-led workshop, live online or in the classroom",
        cert: "Not stated",
        placement: "None stated",
        placementCalled: "None stated",
        placementWhat: "No placement or career service is described; this is a corporate workshop",
        grid: [
            "Yes, hybrid search, reranking, retrieval evaluation",
            "Yes, agent SDKs and secured MCP servers",
            "No, excluded by the page",
            "Yes, in client infrastructure, with tracing and cost",
            "Yes, guardrails, human review, audit trails",
            "Partly, deployment architecture and model gateways",
            "Yes, discovery to knowledge transfer",
        ],
        rating: "No rating found",
        what: "Fifteen short units in 28 hours: the FDE role, enterprise discovery, problem prioritisation, acceptance criteria, model selection, context engineering, retrieval, agents and tools, MCP integration, evaluation as a release gate, guardrails, deployment architecture, observability and token cost, adoption, and packaging reusable playbooks for the client. The same page lists related 7-hour and 14-hour FDE courses.",
        diff: "A dense workshop for engineers already doing AI delivery: MCP, evaluation as a release gate, deployment inside the client's infrastructure and knowledge transfer to their team all fit into 28 hours, taught at UB City in central Bangalore or at a company's own site.",
        keep: "It is a corporate workshop, not a career program. The page says open courses need 5 or more participants, and the prerequisites include Python, cloud and prior LLM API experience. Fine-tuning is left out on purpose, no certificate, projects or placement are described, and the price is per participant with taxes not stated.",
        spec: {
            best: "Teams or working AI engineers who want a short in-person FDE workshop",
            duration: "28 hours",
            fee: "INR 3,37,322 online; INR 3,97,322 classroom, per participant",
            placement: "None stated",
        },
    },
]);

const N = PROGRAMS.length;
const reviewId = (pr) => slug(pr.title);
const LB = PROGRAMS[0];
const ck = (s) => s;
/** programs whose syllabus names both discovery and handover (the grid's last column reads "Yes"; NobleProg calls it knowledge transfer) */
const DISCOVERY = PROGRAMS.filter((pr) => pr.grid[6].startsWith("Yes")).length;
/** regular Bangalore classroom time: Learnbay's BTM Layout lab and the five institutes (not upGrad's one day or NobleProg's workshop) */
const CLASSROOM = PROGRAMS.filter((pr) => pr.classroom.startsWith("Yes") && pr.short !== "NobleProg").length;
/** the national online programs in the table (all but upGrad, reviewed here for its Bangalore campus day) */
const NAT = NATIONAL.filter((x) => x.key !== "upgrad").length;
const H_ONLINE = "Online FDE Programs You Can Join from Bangalore";
const lakh = (n) => (n >= 100000 ? `₹${(n / 100000).toFixed(2).replace(/0$/, "")}L` : `₹${Math.round(n / 1000)}K`);
const FEES = PROGRAMS.map((pr) => pr.feeSort).filter((x) => x !== null);

/* ---------- blocks ---------- */

const intro = [
    h2(`What We Found After Reading ${N} FDE Syllabi`, "What we found"),
    p(`Postings for forward deployed engineer jobs in India grew nearly 19x between June 2025 and June 2026, with roles open across Bengaluru, Hyderabad, Chennai, Delhi and Mumbai, according to Indeed data reported by ${ext(AIM_POSTINGS, "Analytics India Magazine")}.`),
    p("That is one number that explains why every institute in and around Bangalore now sells an FDE course, some of them last year's Generative AI syllabus with a new title."),
    p(`This guide reviews what you can actually attend in Bangalore: Learnbay, upGrad + IIIT Bangalore with its campus day in Electronics City, and the ${N - 2} institutes that teach FDE in a Bangalore classroom. The ${NAT} national online programs sit in one short table further down, each linked to its full review in our India comparison.`),
    p("But the question is, which of these courses actually teaches what an FDE interview tests: scoping a client's problem, deploying AI inside their systems and handing it over?"),
];

const overview = {
    type: "overview",
    title: "Honest Overview",
    sub: `What ${N} published syllabi told us, before you read the full comparison.`,
    featured: {
        need: "Our pick for working professionals",
        name: "Learnbay Forward Deployed AI Engineer Program",
        why: "The full FDE job in one track: build, deploy, secure and hand over, with the client work graded as projects. Live online, with hybrid project sessions at a Bangalore lab.",
        href: `#${reviewId(LB)}`,
        facts: ["12 months, 400+ live hours", "Live online or hybrid at the BTM Layout lab", "No-cost EMI over 6, 9 or 12 months"],
        logos: [
            { src: `${ASSET}/images/figma/partner-iit-patna.webp`, alt: "IIT Patna Vishlesan I-Hub Foundation", width: 235, height: 68 },
            { src: `${ASSET}/images/figma/partner-ibm.webp`, alt: "IBM", width: 181, height: 68 },
            { src: `${ASSET}/images/figma/partner-microsoft.webp`, alt: "Microsoft", width: 306, height: 68 },
        ],
        cta: "Book Live Demo Session",
    },
    picks: [
        { need: "If an IIIT Bangalore-branded certificate is your priority", name: "upGrad + IIIT Bangalore", why: "120+ hours online over 25 weeks, with one day on campus. Career support is upGrad's, not campus placement.", href: `#${reviewId(PROGRAMS[1])}` },
        { need: "If you want a small Bangalore classroom cohort", name: "Arivu Skills", why: "Koramangala or Malleshwaram, 15 seats a cohort, with separate modules for RAG evaluation and observability. No fee is published.", href: `#${reviewId(PROGRAMS[2])}` },
    ],
    found: [
        "FDE hiring is about making AI work inside a client's systems, so the client modules decide the course.",
        `${DISCOVERY} of the ${N} syllabi teach client discovery and handover by name; only Learnbay reaches full depth in all seven skills, fine-tuning and AI system design included.`,
        "Every program was scored on its published module list, and we confirmed where each one is actually taught.",
    ],
    foot: `Studying in Bangalore? See fees and the BTM Layout lab for the ${a(CITY, "FDE course in Bangalore")}.`,
};

const roi = {
    type: "roiForm",
    eyebrow: "Forward Deployed Engineer · Salary & ROI",
    title: "What could you earn as a Forward Deployed Engineer?",
    stats: [
        { value: "₹18-25 LPA", label: "Entry-level FDE pay in India, per TeamLease Digital" },
        { value: "19x", label: "Growth in FDE job postings in India in one year" },
    ],
    source: { text: "TeamLease Digital (Jul 2026), Indeed (Oct 2026), via Analytics India Magazine", href: "#forward-deployed-engineer-salaries-what-the-2026-data-shows" },
};

const sideBySide = [
    h2(`Top ${N} FDE Courses in Bangalore 2027: Side-by-Side Comparison`, `Top ${N} compared`),
    quick("Learnbay leads: learners rate it 4.7 on Google, and it teaches the full FDE job in one track (build, deploy, secure and hand over), with the most published live hours and optional classroom labs at BTM Layout. If an IIIT Bangalore-branded certificate is your priority, upGrad + IIIT Bangalore is the alternative, though it runs online with one day on campus and its career support is upGrad's, not campus placement. For a city classroom, Arivu Skills (Koramangala, Malleshwaram), ATAS (Jayanagar), MNP Technologies and Global IT Trainings (Marathahalli) and Incrito (HSR Layout) teach FDE in person, and NobleProg runs a 28-hour workshop at UB City."),
    {
        type: "table",
        head: ["#", "Program", "Provider", "Duration", "Listed fee", "Bangalore classroom", "Certification", "Placement"],
        rows: PROGRAMS.map((pr, i) => [String(i + 1), pr.program, pr.provider, pr.duration, pr.fee, pr.classroom, pr.cert, pr.placement]),
        highlight: [0],
    },
    { type: "note", html: `<p><strong>How we scored:</strong> seven criteria, from client work to Bangalore access, read from each official page on ${READ}. <a href="#how-this-comparison-was-built">See the full method</a>.</p>` },
    h3("Fee Against Job Readiness on the Bangalore Shortlist"),
    p("A fee only means something next to what it buys. This chart places each program by fee order (lowest on the left, highest on the right, with no figures) against a job readiness score out of 10: how deep the syllabus goes in the seven FDE skills, how many hours are taught live, whether client work is practised and graded, and what career support follows."),
    ...readinessCharts(PROGRAMS, {
        title: "Bangalore FDE programs: fee order against job readiness",
        caption: "Arivu Skills, ATAS and Global IT Trainings publish no fee, so they sit in the right-hand lane. MNP Technologies' fee depends on the module and batch format, Incrito shows two figures, and NobleProg's price is per participant for a 28-hour workshop, so those places on the fee order are approximate. Scores are worked out from each official page, read on 8 Dec 2026.",
    }),
    p("Learnbay is the only Bangalore option at 10 of 10: full depth in all seven skills, 400+ live hours, client work graded through the Client Pilot and Demo Day, and a dedicated placement cell with assured job interviews. upGrad + IIIT Bangalore and Arivu Skills follow, both strong on RAG, deployment and security; the classroom institutes lose most ground on fine-tuning, system design and unpublished live hours."),
    {
        type: "topPick",
        badge: "#1 Pick for 2027 · Rated 4.7 by Learners",
        title: "Learnbay Forward Deployed AI Engineer Program",
        html: "Best for <strong>IT professionals with 1+ years of experience</strong> who want to scope, build, deploy and hand over AI inside a client's systems, with live training, graded client projects and placement support.",
        points: ["Build, deploy, secure and hand over in one track", "Live weekday & weekend classes", "Optional classroom labs at BTM Layout", "80+ guided projects plus AI Co-Lab", "Dedicated placement cell, assured interviews"],
        primary: "Book Live Demo Session",
        secondary: { label: "See Bangalore Fees & Lab", href: CITY },
        rating: "4.7 on Google · 2,599 reviews",
        download: "Download syllabus",
    },
];

const syllabus = [
    h2("What Each Program Actually Teaches: Build, Deploy and Client Work", "Syllabus compared"),
    quick(`Only Learnbay reaches full depth in all seven skills. upGrad + IIIT Bangalore comes closest with five, NobleProg reaches four inside a 28-hour workshop, and Arivu Skills three. ${DISCOVERY} of the ${N} teach client discovery and handover by name, and only Learnbay takes fine-tuning to full depth.`),
    p("This is the table that separates an FDE course from a renamed GenAI course: the build layer, the production layer and the client layer in one view. Every entry was graded off the published module list, not the sales page: full depth, intermediate or beginner level, or not taught."),
    depthGrid(PROGRAMS, "Graded from each published syllabus, read on 8 Dec 2026."),
    p("Three findings stand out."),
    p("<strong>The client half is where courses split.</strong> Learnbay, upGrad + IIIT Bangalore, ATAS, Global IT Trainings and NobleProg teach discovery and handover by name (NobleProg calls it knowledge transfer). Arivu Skills and Incrito teach discovery and scoping but do not name handover, and MNP Technologies stops at scoping and requirement gathering. Grading is the next filter: upGrad + IIIT Bangalore's capstone grades a discovery brief at an expert-panel demo, and Learnbay grades the client half twice, in the Client Pilot and at Demo Day."),
    p("<strong>System design is rare.</strong> Only Learnbay runs AI system design and enterprise architecture as a full module. Arivu Skills tests architecture decisions in a System Design Challenge, upGrad + IIIT Bangalore pairs solution architecture with a system design masterclass on its campus day, NobleProg gives deployment architecture inside client infrastructure a topic of its own, and MNP teaches general software architecture. Global IT Trainings covers solution design inside its Module 8, Incrito stops at a systems-thinking mindset, and ATAS does not name it."),
    p(`<strong>Agent protocols and fine-tuning thin the list further.</strong> Only three of the ${N} name MCP (Learnbay, upGrad + IIIT Bangalore and NobleProg), and only Learnbay also names A2A, the protocol agents use to work with each other across a client's systems. Fine-tuning is a module only at Learnbay, with LoRA and QLoRA; upGrad treats it as a decision, NobleProg leaves it out on purpose, and none of the Bangalore classroom institutes lists it.`),
    { type: "note", html: "<p><strong>Quick tip:</strong> Ask any provider one question before you enrol: “Which module makes me run a discovery session with a client and hand the system over to their team?” If the answer is a lecture rather than a graded project, the course ends at the demo.</p>" },
    {
        type: "report",
        kind: "PDF",
        title: "Get the full Learnbay FDE syllabus",
        text: "The complete module list for the Forward Deployed AI Engineer Program, including the client delivery module, the three specialisations and the industry capstones.",
        cta: "Download syllabus",
    },
];

/* ---------- teaching time (client, 8 Dec 2026: decode the hours for learners; facts in fde-hours.ts) ---------- */
const teaching = teachingTime(PROGRAMS, {
    heading: "Live Teaching Hours on the Bangalore Shortlist, Checked",
    quickHtml: "Learnbay teaches 400+ hours live over 12 months. upGrad + IIIT Bangalore states 120+ hours of learning without a live share, Arivu Skills 100 hours over about 12 weeks, MNP's timetable gives at most about 70, and NobleProg's workshop runs 28 hours. ATAS, Global IT Trainings and Incrito publish no hour figure.",
    after: [
        p("Most Bangalore pages list the same topics as a 12-month program: Python, cloud, RAG, agents and client work. The difference is the time behind them. ATAS fits 8 modules, from Python basics to client delivery, into about 4 months before its internship, and Incrito's one listed slot runs at 9:30 in the morning. Learnbay gives the same ground 400+ live hours across 12 months, on weekday evenings or weekend mornings that fit around a full-time job, plus 350+ hours of project work."),
        p(`Before you compare fees, work out the live hours each fee buys. Our ${a(`${INDIA_BLOG}#six-ways-to-read-an-hours-claim`, "six checks for reading an hours claim")} show how.`),
    ],
});

const placement = [
    h2("Best FDE Courses in Bangalore with Placement: What Each One Actually Offers", "Placement compared"),
    quick(`Learnbay runs a dedicated placement cell with assured job interviews through its hiring network, with referrals and interview calls across 350+ partners. ATAS cites 850+ hiring companies and Incrito offers job assistance until placed, but none of the ${N} publishes a job guarantee, and NobleProg's workshop describes no career service.`),
    p("Every program on this list uses a different word for it. Here is what each official page includes."),
    {
        type: "table",
        head: ["Program", "What it is called", "What is included"],
        rows: PROGRAMS.map((pr) => [pr.short, pr.placementCalled, pr.placementWhat]),
        highlight: [0],
        caption: `Placement wording and inclusions as published on each official program page, ${READ}.`,
    },
    p("Two things stand out."),
    p("<strong>Most cover the basics.</strong> Mock interviews and resume help appear at every program that offers career support, and MNP Technologies, ATAS and Arivu Skills mention referrals. MNP adds client-scenario mocks and Arivu Skills mock FDE interviews. Learnbay adds 5+ mock interviews built on FDE rounds (AI system design, deployment and client discovery) and interview calls across 350+ hiring partners."),
    p("<strong>Placement figures are the institutes' own.</strong> ATAS cites 850+ hiring companies, Arivu Skills lists 85% placements and an 8 LPA average CTC, and MNP says 90%+ of students receive placement assistance; none of these pages says how its figure was measured. NobleProg describes no career service at all, and among the online programs, CEP, IIT Delhi states in writing that it provides no placement assistance."),
    {
        type: "demoCta",
        title: "See how Learnbay's placement support works",
        text: "Book a live demo session. A counsellor walks you through the mock interviews, referrals and the 350+ partner network.",
        cta: "Book a Demo Session",
        formLocation: "blog_placement",
    },
];

const byBackground = [
    h2("Best FDE Programs in Bangalore by Background", "By background"),
    quick("Backend, data, cloud and support engineers switch most easily, because each already does part of the job. Pick a program that adds the half you are missing, and a specialisation that matches the clients you want to work with."),
    p("A backend developer with 3 years of Java or Python does not need weeks of statistics. That developer needs to build retrieval and agents against client data, deploy them safely and run a discovery session. A support engineer needs the opposite: production engineering depth on top of the client skills they already have."),
    {
        type: "table",
        head: ["Where you are now", "What you already have", "What to add first"],
        rows: [
            ["Backend or full-stack engineer", "APIs, services, integration work", "RAG, agents, evaluation, then deployment and cost control"],
            ["Data engineer or analyst", "Pipelines, SQL, messy client data", "LLM engineering, agents, client-facing scoping"],
            ["Cloud, DevOps or SRE", "Deployment, monitoring, security", "LLM applications, retrieval, guardrails"],
            ["Solutions or support engineer", "Client conversations, handover", "Production Python, AI engineering depth, system design"],
            ["Fresher", "Fundamentals only", "Programming and engineering basics first, then an FDE track once you have a job"],
        ],
    },
    p("<strong>The specialisations are the differentiator.</strong> Learnbay's FDE track ends with one of three specialisations, so the last stretch matches the clients you want to serve:"),
    {
        type: "ul",
        items: [
            "<strong>Software and SaaS.</strong> In-product copilots, developer agents, support automation and multi-tenant AI.",
            "<strong>Data and Analytics.</strong> Text-to-SQL, conversational BI, semantic layers and data agents.",
            "<strong>Cloud and Enterprise.</strong> Landing zones, legacy modernisation, and private and air-gapped AI.",
        ],
    },
    p("No other program in this comparison offers specialisation tracks by the kind of client you want to serve. ATAS puts freshers and experienced engineers on separate tracks, and the rest run a single syllabus for every learner."),
    {
        type: "band",
        label: "LEARNBAY · FORWARD DEPLOYED AI ENGINEER PROGRAM",
        title: "Build it, deploy it, hand it over,",
        accent: "with a Bangalore project lab.",
        text: "Built for IT professionals with 1+ years of experience who want to take AI from a demo to production inside a client's systems, without leaving their job.",
        tags: [
            "12 months, 400+ hours of live instructor-led classes",
            "Enterprise RAG, agents with MCP and A2A, LLMOps and AIOps",
            "A graded client delivery module: discovery, prototype, handover",
            "Three specialisations: Software & SaaS, Data & Analytics, Cloud & Enterprise",
            "IIT Patna, IBM and Microsoft certification, hybrid project sessions at BTM Layout",
        ],
        links: [{ label: "Explore the FDE program", href: PROGRAM_PAGE }],
        buttons: ["Book Live Demo Session"],
        stats: [
            { value: "12 months", label: "400+ live hours" },
            { value: "80+", label: "guided projects" },
            { value: "₹1,59,000", label: "+ 18% GST, No Cost EMI" },
        ],
    },
];

/** the reviews, with lead cards at the same points as the AI blog (after #1, #3, #6 and the last) */
function reviews() {
    const last = N - 1;
    const out = [
        h2(`The ${N} Best Forward Deployed Engineer Courses in Bangalore, Reviewed`, `The ${N} reviews`),
        quick("Each review covers what is in the syllabus, what sets the program apart and what to keep in mind."),
        { type: "chips", label: "Jump to a review", items: PROGRAMS.map((pr, i) => ({ label: `${i + 1}. ${pr.short}`, href: `#${reviewId(pr)}` })) },
    ];
    PROGRAMS.forEach((pr, i) => {
        out.push(h3(pr.title), official(pr.page.href, pr.page.label, pr.page.internal));
        if (i === 0) {
            out.push({
                type: "takeaways",
                title: "Why Learnbay Leads This List",
                items: [
                    "The full FDE job in one track: enterprise RAG, agents with MCP and A2A, fine-tuning, deployment with LLMOps and AIOps, security, system design and client delivery.",
                    "Client work graded as projects: a discovery session with a stakeholder panel, a 48-hour prototype sprint and a pilot handover package.",
                    "The most published live hours on this list: 400+ hours of instructor-led classes, plus 80+ guided projects and AI Co-Lab work with AI startups.",
                    "Three specialisations, so the last stretch matches the clients you want to work with.",
                    "IIT Patna, IBM and Microsoft certification, with hybrid project sessions at the BTM Layout lab.",
                ],
            });
        }
        out.push(p(`<strong>What is actually in it.</strong> ${pr.what}`), p(`<strong>The part that differentiates it.</strong> ${pr.diff}`), p(`<strong>Keep in mind.</strong> ${pr.keep}`), {
            type: "spec",
            items: [
                { k: "Best for", v: pr.spec.best },
                { k: "Duration", v: pr.spec.duration },
                { k: "Fee", v: pr.spec.fee },
                { k: "Placement", v: pr.spec.placement },
            ],
        });
        if (i === 0) {
            out.push({
                type: "cityCta",
                title: "Learning in Bangalore?",
                text: "The Bangalore page has the fees, EMI and batches for this program, and the BTM Layout lab for project sessions.",
                points: ["Optional classroom labs at BTM Layout, or live online", "No-cost EMI over 6, 9 or 12 months", "Live demo session"],
                href: CITY,
                cta: "See fees, lab & demo",
            });
        }
        if (i === 2) {
            out.push({
                type: "demoCta",
                lead: "compare",
                title: "Shortlisted a university-branded FDE program?",
                text: "A counsellor compares it with Learnbay on one call: syllabus, client projects, fees, EMI and placement support, module by module.",
                points: ["Module-by-module comparison", "Fees and EMI side by side", "Placement support compared"],
                cta: "Compare My Shortlist",
            });
        }
        if (i === 5 && i !== last) {
            out.push({
                type: "skillGapCta",
                title: "Not sure which of these fits your profile?",
                text: "Check your AI skill gap against the FDE role in 10 minutes now, with a short online test.",
                cta: "Check Your AI Skill Gap",
                formLocation: "blog_review_skillgap",
            });
        }
        if (i === last) {
            out.push({
                type: "demoCta",
                lead: "emi",
                title: "Is the fee deciding your shortlist?",
                text: "Learnbay's FDE program is INR 1,59,000 + 18% GST, with no-cost EMI over 6, 9 or 12 months. Get your exact fee and EMI plan on a quick call.",
                points: ["No-cost EMI", "Full fee breakdown", "Batch dates"],
                cta: "Get My EMI Plan",
            });
        }
    });
    return out;
}

const market = [
    h2("Why Bangalore Is Hiring Forward Deployed Engineers in 2027", "Bangalore FDE job market"),
    quick("FDE postings in India grew nearly 19x in a year, and India's largest IT firms have announced FDE-style hiring in the thousands. Companies have AI prototypes; they are short of engineers who can put them into a client's production systems."),
    p("Here are the numbers that matter:"),
    {
        type: "stats",
        cols: 2,
        items: [
            {
                value: "19x",
                text: "growth in Forward Deployed Engineer job postings in India between June 2025 and June 2026, with roles open across Bengaluru, Hyderabad, Chennai, Delhi and Mumbai.",
                source: `Indeed data, via ${ext(AIM_POSTINGS, "Analytics India Magazine")}, Oct 2026`,
            },
            {
                value: "6,000",
                text: "FDE-style engineers planned at each of TCS and Infosys, alongside 1,000 at LTIMindtree and 5,000 at Cognizant.",
                source: `${ext(AIM_IT, "Analytics India Magazine")}, Jul 2026`,
            },
            {
                value: "₹18-25 LPA",
                text: "entry-level FDE pay in India, rising to ₹85 LPA or more for senior roles, per TeamLease Digital.",
                source: `${ext(AIM_IT, "Analytics India Magazine")}, Jul 2026`,
            },
            {
                value: "2026",
                text: "the year Anthropic planned to open its Bengaluru office, its first in India.",
                source: `${ext(ANTHROPIC_BLR, "Anthropic")}, Oct 2025`,
            },
        ],
    },
    p("Hence, the city is not short of AI demos. It is short of engineers who can make one work inside a bank's, an insurer's or a retailer's systems, and then hand it over."),
    p(`The roles you can apply for, from Forward Deployed Engineer to AI Solutions Architect, are listed under ${a(`${CITY}#Job`, "forward deployed engineer jobs in Bangalore")}.`),
    h3("What a Forward Deployed Engineer Actually Does"),
    p("A Forward Deployed Engineer sits with the client and makes an AI system work in their real environment: their data, their security rules, their users. The day-to-day looks like this:"),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: "Scope.", html: "Run discovery with business users and turn a messy problem into a costed AI solution.", cross: false },
            { title: "Build.", html: "Retrieval, agents and integrations against the client's systems and data.", cross: false },
            { title: "Deploy.", html: "Get it past security review, into production, monitored and within budget.", cross: false },
            { title: "Hand over.", html: "Train the client's team, write the runbooks and measure business impact.", cross: false },
        ],
    },
    p("Most AI courses teach the second line. An FDE course has to teach all four, and that single filter removes most of the <strong>best FDE courses in Bangalore</strong> lists you will find."),
    {
        type: "skillGapCta",
        title: "Not sure which of these four you are missing?",
        text: "Check your AI skill gap against the FDE role in 10 minutes now, with a short online test.",
        cta: "Check Your AI Skill Gap",
    },
];

/**
 * The 7 criteria, program by program (client, 3 Dec 2026: a scorecard, "we shall be best in it"). No invented
 * numbers: every cell is read off this article's own tables (syllabus, placement, classroom, fees and format).
 * Yes = fully met, Partly = some of it, No = none, Not stated = the official page does not say.
 *  Client work: the "Discovery + handover" column. Build depth: RAG, agents + MCP and fine-tuning all "Yes".
 *  Production depth: deploy + monitor, security and system design all "Yes". Live teaching: the format and hours.
 *  Bangalore access: the classroom table. Fee transparency: an INR price with taxes stated (a range or a price
 *  with taxes not stated = Partly). Placement support: the placement table (none described = No).
 */
const CRITERIA_HEAD = ["Program", "Client work", "Build depth", "Production depth", "Live teaching", "Bangalore access", "Fee transparency", "Placement support"];
const CRITERIA = {
    "Learnbay + IIT Patna + IBM": ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
    // fine-tuning only as a decision; system design as solution architecture; live/recorded split not stated; one campus day
    "upGrad + IIIT Bangalore": ["Yes", "Partly", "Partly", "Not stated", "Partly, 1 campus day", "Yes", "Yes"],
    // handover not named; MCP and fine-tuning not named; deploy, security and system design all named; hybrid live and recorded; fee not published
    "Arivu Skills": ["Partly", "Partly", "Yes", "Partly", "Yes", "No", "Yes"],
    // discovery to knowledge handoff; MCP and fine-tuning not named; security partly, system design not stated; fee not published
    "Alpha Tech Academy Solutions (ATAS)": ["Yes", "Partly", "Partly", "Yes", "Yes", "No", "Yes"],
    // scoping only; MCP and fine-tuning not named; architecture not AI-specific; a fee range, taxes not stated
    "MNP Technologies": ["Partly", "Partly", "Partly", "Yes", "Yes", "Partly", "Yes"],
    // discovery to handover; MCP and fine-tuning not named; security partly, system design not stated; fee not published
    "Global IT Trainings": ["Yes", "Partly", "Partly", "Yes", "Yes", "No", "Yes"],
    // handover not stated; RAG, agents and fine-tuning not stated; deployment only partly; INR 50,000 next to INR 80,000, taxes not stated
    Incrito: ["Partly", "Not stated", "Partly", "Yes", "Yes", "Partly", "Yes"],
    // fine-tuning excluded; deployment architecture only; workshop needs 5+ participants; per-participant fee, taxes not stated; no career service
    NobleProg: ["Yes", "Partly", "Partly", "Yes", "Partly", "Partly", "No"],
};
function criteriaTable() {
    const rows = PROGRAMS.map((pr) => {
        const r = CRITERIA[pr.provider];
        if (!r || r.length !== 7)
            throw new Error(`bangalore-fde-blog: no 7-criteria row for ${pr.provider}`);
        return [pr.provider, ...r];
    });
    const full = rows.filter((r) => r.slice(1).every((c) => c === "Yes")).map((r) => r[0]);
    if (full.length !== 1 || full[0] !== PROGRAMS[0].provider)
        throw new Error("bangalore-fde-blog: the criteria table no longer matches the ranking");
    const next = Math.max(...rows.slice(1).map((r) => r.slice(1).filter((c) => c === "Yes").length));
    return [
        h3(`How the ${N} Programs Score on the 7 Criteria`),
        p(`Learnbay is the only program here that fully meets all 7 criteria. No other program fully meets more than ${next}. Every cell is taken from the side-by-side, syllabus, placement and classroom tables in this article:`),
        {
            type: "table",
            head: CRITERIA_HEAD,
            rows,
            highlight: [0],
            caption: `Yes: fully met. Partly: some of it. No: none. Not stated: the official page does not say. Read from each official program page on ${READ}.`,
        },
    ];
}

const method = [
    h2("How This Comparison Was Built", "How we scored"),
    quick(`Every program was scored on its published module list, not its landing-page claims. Fees, duration, delivery format and placement wording were taken from official pages on ${READ}.`),
    p("Seven criteria decided the order:"),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: null, html: "Client work. Discovery, scoping, demos and handover named in the module list", cross: false },
            { title: null, html: "Build depth. RAG with evaluation, agents, MCP and A2A, fine-tuning", cross: false },
            { title: null, html: "Production depth. Deployment, monitoring, security, guardrails, system design", cross: false },
            { title: null, html: "Live teaching. Live, mentor-led hours versus recorded video and exams", cross: false },
            { title: null, html: "Real Bangalore access. A working classroom or campus time, not an SEO landing page", cross: false },
            { title: null, html: "Fee transparency. A price published in INR, with taxes stated", cross: false },
            { title: null, html: "Projects and support. Deployed projects, capstones and what placement support includes", cross: false },
        ],
    },
    ...criteriaTable(),
    p("Several pages contradict themselves on hours, fees or modules. Where they do, we quote the figure the page leads with and say so in the review."),
    {
        type: "note",
        html: "<p><strong>Note:</strong> Programs here call it “placement assistance,” “career support” or “job assistance,” and one describes none. None publishes a job guarantee; the placement section has what each one includes.</p>",
    },
];

/** national programs with a Bangalore address but no open classroom (Scaler, ADaSci and AIIQ re-checked 8 Dec 2026;
 *  Interview Kickstart's office as this blog read it on 3 Dec 2026) */
const BLR_NATIONAL = "Some of these have a Bangalore address, but none teaches individual learners in a classroom here. Scaler's site gives a company address in Electronic City, while its FAQ says the course is fully online. ADaSci India has an office in Bellandur, and its CFDE is self-paced with a remotely proctored exam (CFDE Pro is a live online incubator). AIIQ Labs runs its open batches online and offers onsite classroom training in Bangalore only to corporate teams. Interview Kickstart lists an office in BTM 1st Stage, and its classes are live online.";

const others = [
    ...nationalTable("Bangalore", ["upgrad"]),
    p(BLR_NATIONAL),
    h3("Bangalore FDE Pages We Did Not Rank"),
    quick("Three more pages come up in Bangalore FDE searches but did not fit this comparison, so they are not ranked. Self-paced courses and exam certificates are cheaper ways to test your interest, not to build a portfolio."),
    {
        type: "ul",
        items: [
            "<strong>Rest Coder Academy, Jayanagar.</strong> A full-time, in-person cohort of about eight weeks at INR 50,000, built around shipping one production product with CI/CD, integrations and monitoring. Its page uses the earlier, production-engineering meaning of FDE and says LLM, RAG and agent deployment is a different job that it does not teach, so it is not compared with the AI FDE programs here.",
            "<strong>Naresh i Technologies.</strong> Its FDE training page lists classrooms in Hyderabad (Ameerpet, KPHB and JNTU) and gives no Bangalore branch or address.",
            "<strong>Independent trainers.</strong> One individual trainer advertises FDE corporate training in Bengaluru, delivered on-site at client offices by travelling from Mumbai, with no Bangalore training address.",
        ],
    },
    p("And three self-paced or exam options:"),
    {
        type: "ul",
        items: [
            "<strong>School of Core AI.</strong> A 20-week live online FDE course at INR 65,000, from discovery to UAT and handoff. The page does not say whether GST is included.",
            "<strong>Udemy, AI FDE by Ed Donner.</strong> About 21.5 hours of recorded video, covering agents, MCP, evals and the handover conversation. A cheap way to decide whether you want the role at all.",
            "<strong>GSDC Certified Forward Deployed Engineer.</strong> Self-paced learning and a 40-question exam at a 65% pass mark, priced in USD. The page gives the certificate's validity as both lifetime and 5 years.",
        ],
    },
];

const ratings = [
    h2("What Learner Ratings Actually Say About These Providers", "Learner ratings"),
    quick("Learnbay holds 4.7 on Google across 2,599 reviews and 4.5 on Course Report. Most ratings below are for the provider as a whole, not the FDE course, which is new everywhere, and some are shown on the provider's own page without a named source. Read every rating with the review count behind it."),
    p("The ratings we found for each provider, with the number of reviews behind each:"),
    {
        type: "table",
        head: ["Provider", "Independent rating"],
        rows: PROGRAMS.map((pr) => [pr.provider, pr.rating]),
        highlight: [0],
        caption: `Ratings as shown on Google, Course Report, Trustpilot, SwitchUp and the providers' own pages, read ${READ}; Arivu Skills' Google rating as read on 4 December 2026. Review counts in brackets.`,
    },
];

const salaries = [
    h2("Forward Deployed Engineer Salaries: What the 2026 Data Shows", "FDE salaries"),
    quick("Self-reported pay for FDEs in India averages about ₹12 LPA (Glassdoor), while TeamLease Digital puts entry-level FDEs at ₹18-25 LPA and senior roles at ₹85 LPA or more. No source we found publishes a Bangalore-only FDE salary yet."),
    {
        type: "table",
        head: ["Source", "What it measures", "Figure"],
        rows: [
            ["Glassdoor (Jan 2026)", "Self-reported average base pay, 28 salaries", "About ₹12 LPA, range ₹9-16 LPA"],
            ["TeamLease Digital (2026)", "Entry-level FDEs", "₹18-25 LPA"],
            ["TeamLease Digital (2026)", "Senior FDE roles", "Up to ₹85 LPA or more"],
        ],
    },
    p(`Sources: ${ext(AIM_POSTINGS, "Analytics India Magazine, Oct 2026")} (Glassdoor) and ${ext(AIM_IT, "Analytics India Magazine, Jul 2026")} (TeamLease Digital). These are India-wide market figures, not course outcomes.`),
    p("Read those two tiers separately. The platform number covers everyone with the title, including people doing support work under a new label. The staffing number covers engineers placed for client deployments."),
    p("Hence, what you can show you deployed matters more than the certificate."),
    {
        type: "demoCta",
        title: "Want to move into an FDE role at these salaries?",
        text: "See how the Forward Deployed AI Engineer Program teaches the client and deployment skills behind them in a live demo session.",
        cta: "Book Live Demo Session",
    },
];

const classroom = [
    h2("Online or Classroom: Which Works Better for FDE Learners in Bangalore?", "Online vs classroom"),
    quick(`${CLASSROOM} of the ${N} run regular Bangalore classroom time: Learnbay (hybrid project sessions at BTM Layout), Arivu Skills (Koramangala, Malleshwaram), ATAS (Jayanagar), MNP Technologies and Global IT Trainings (both Marathahalli) and Incrito (HSR Layout). NobleProg runs its workshop at UB City, and upGrad + IIIT Bangalore adds one campus day in Electronics City. Choose classroom time if you have stalled on self-study before; choose online if your work travel is unpredictable.`),
    {
        type: "table",
        head: ["Provider", "Bangalore presence", "Format"],
        rows: PROGRAMS.map((pr) => [pr.short, pr.presence, pr.format]),
        highlight: [0],
    },
    p("The city's FDE classrooms sit in three belts: Marathahalli on the Outer Ring Road (MNP Technologies, Global IT Trainings), the south (BTM Layout, Koramangala, HSR Layout and Jayanagar) and the centre and north-west (UB City, Malleshwaram). Weigh the weekday commute before you pick a centre, since an evening class across town costs more time than a live online one."),
    p(`Learnbay's BTM Layout lab timings and address are on the ${a(`${CITY}#Classroom`, "FDE classes in Bangalore")} page.`),
];

const byRole = [
    h2("Which Learnbay Program Fits Your Role?", "Learnbay by role"),
    quick("Learnbay runs role-specific tracks rather than one course for everyone. The FDE program suits engineers who want client-facing AI delivery; the others suit building AI without the client layer."),
    {
        type: "table",
        head: ["Your current role or goal", "Program", "Duration"],
        rows: [
            ["IT professional moving into client-facing AI delivery", "Forward Deployed AI Engineer Program", "12 months"],
            ["Working professional, 1+ years IT", "GenAI and Agentic AI Master Program", "9 months"],
            ["Software developer or SDE", "SDE Master Program, GenAI and Agentic AI", "7 to 8 months"],
            ["Cloud, DevOps or SRE", "GenAI and Agentic AI for Cloud and DevOps", "7 to 8 months"],
            ["Manager or team lead", "GenAI and Agentic AI for Managers and Leaders", "6 to 7 months"],
        ],
        highlight: [0],
    },
    p(`Planning to study in Bangalore? Check fees, batches and the BTM lab for the ${a(CITY, "forward deployed engineer training in Bangalore")}.`),
    p(`If you want to build AI rather than deliver it to clients, compare the ${a(AI_BLOG, "best AI courses in Bangalore")} first, or see the ${a(AI_CITY, "AI course in Bangalore")}.`),
    {
        type: "lineup",
        pills: [`${N} programs compared`, "Scored on 7 criteria"],
        cards: [
            {
                href: PROGRAM_PAGE,
                cohort: "Live Cohort",
                name: "Forward Deployed AI Engineer",
                certified: "IIT PATNA, IBM & MICROSOFT CERTIFIED",
                meta: "12 MONTHS • LIVE + HYBRID",
                pitch: "For engineers delivering enterprise AI from design to deployment",
                points: ["Advanced RAG, enterprise AI and agentic engineering.", "Tracks in Software & SaaS, Data & Analytics, Cloud.", "Optional DSA track for product-company interviews."],
                cta: "View Program",
                accent: "#0f9788",
            },
            {
                href: "/genai-and-agentic-ai-master-program",
                cohort: "Live Cohort",
                name: "GenAI & Agentic AI Certification",
                certified: "IBM & MICROSOFT CERTIFIED",
                meta: "9 MONTHS • LIVE + HYBRID",
                pitch: "For engineers building GenAI & agentic AI systems",
                points: ["Role tracks for SDE, Cloud & DevOps or Data Analyst.", "Domain electives in BFSI, retail and manufacturing.", "Two months of domain electives and live projects."],
                cta: "View Program",
                accent: "#5b4ae8",
            },
            {
                href: "/cloud-and-devops/ai-powered-cloud-devops-masters-certification",
                cohort: "Live Cohort",
                name: "AI-Powered Cloud & DevOps",
                certified: "IBM & MICROSOFT CERTIFIED",
                meta: "9 MONTHS • LIVE + HYBRID",
                pitch: "For engineers building and operating AI infrastructure at scale",
                points: ["Role-based specialisation across cloud and DevOps.", "Pipelines, infrastructure, reliability and cost at scale.", "IBM and Microsoft certification track."],
                cta: "View Program",
                accent: "#048aca",
            },
            // 4th card so the 2-column grid has no empty slot (client, 3 Dec 2026: "Why these blanks?"); facts from
            // the SDE program page (content/programs/sde-master-program-genai-agentic-ai.ts): 8 months, live online /
            // hybrid, Microsoft and IBM, GenAI in your software stack, autonomous agents, DSA and system design
            {
                href: "/artificial-intelligence/sde-master-program-genai-agentic-ai",
                cohort: "Live Cohort",
                name: "SDE Master Program, GenAI & Agentic AI",
                certified: "IBM & MICROSOFT CERTIFIED",
                meta: "8 MONTHS • LIVE + HYBRID",
                pitch: "For software developers adding GenAI and agents to their stack",
                points: ["Integrate GenAI into your existing software stack.", "Build autonomous AI agents.", "DSA and system design for top SDE roles."],
                cta: "View Program",
                accent: "#0e7490",
            },
        ],
        stats: [
            { value: `${lakh(Math.min(...FEES))}-${lakh(Math.max(...FEES))}`, label: "Published fee range (INR)" },
            { value: "7", label: "Criteria scored" },
            { value: "7", label: "Skills checked per syllabus" },
            { value: `${DISCOVERY} of ${N}`, label: "Teach discovery and handover by name" },
        ],
    },
];

const choose = [
    h2("How to Choose Between Bangalore FDE Programs: What a Good One Includes", "What a good course includes"),
    quick("A good FDE program in 2027 names client discovery, deployment and handover in its module list, ends in projects you deployed and fits your background. These ten points cover it."),
    p("Ranking the <strong>best FDE courses in Bangalore</strong> for yourself takes about twenty minutes with the module list open in front of you."),
    p("A good program:"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: null, html: "Teaches client discovery and scoping as a graded project, not a lecture.", cross: false },
            { title: null, html: "Ends in a handover: runbooks, training and success metrics for the client's team.", cross: false },
            { title: null, html: "Names RAG with evaluation and access control, not just “Generative AI”.", cross: false },
            { title: null, html: "Builds agents with tool calling, MCP and agent-to-agent patterns.", cross: false },
            { title: null, html: "Deploys to the cloud with monitoring, rollback and cost control.", cross: false },
            { title: null, html: "Teaches AI security: prompt injection, guardrails and access control.", cross: false },
            { title: null, html: "Includes AI system design, so you can defend an architecture.", cross: false },
            { title: null, html: "Is taught live, by mentors you can question.", cross: false },
            { title: null, html: "Publishes its fee in INR, with taxes stated.", cross: false },
            { title: null, html: "Spells out placement support: mock interviews, referrals and partner companies.", cross: false },
        ],
    },
    p(`The ${a(PROGRAM_PAGE, "Learnbay Forward Deployed AI Engineer Program")} covers all ten, with a 3-year Flexi Pass to finish at your pace.`),
    {
        type: "demoCta",
        title: "See all ten in Learnbay’s program",
        text: "Book a live demo session and see how the Forward Deployed AI Engineer Program covers each point.",
        cta: "Book Live Demo Session",
    },
];

const mistakes = [
    h2("Five Mistakes Bangalore FDE Learners Keep Making", "Five mistakes"),
    quick("Most bad FDE course decisions come from reading the title first and the module list last."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Buying a renamed GenAI course.", html: "If discovery, deployment and handover are missing from the module list, “FDE” is only the title.", cross: true },
            { title: "Paying for a brand instead of a module list.", html: "A university name does not add client work or placement support; CEP, IIT Delhi states it provides no placement assistance.", cross: true },
            { title: "Counting hours without asking how many are live.", html: "At IIT Delhi, 76 of 145 hours are live. Recorded video cannot review your deployment or ask the follow-up question.", cross: true },
            { title: "Expecting a job guarantee.", html: "None of the programs in this guide publishes one, and the placement percentages some institute pages show do not say how they were measured. Look at what the placement support includes: mock interviews, referrals and partner networks.", cross: true },
            { title: "Skipping the prerequisites.", html: "Most FDE programs assume working code experience. Check what the course expects on day one before you pay.", cross: true },
        ],
    },
];

const video = [
    h2("Watch: How We Scored the Bangalore Shortlist", "Video guide"),
    {
        type: "video",
        id: "vnizuXA8V08",
        title: "Best Forward Deployed Engineer Courses in India 2026 | FDE Course Ranked Honestly",
        caption: "Learnbay's look at FDE courses in India, and who each one is not for.",
    },
    p(`The full India comparison is in our guide to the ${a(INDIA_BLOG, "best forward deployed engineer courses in India")}.`),
];

const bottom = [
    h2(`Bottom Line: Which of These ${N} Should You Pick?`, "Bottom line"),
    p("The FDE course market has split into three camps."),
    p("One camp sells short bootcamps, workshops and exam certificates: they teach the vocabulary of the role in a few weeks or a few dozen hours and end in an exam or a single capstone. A second camp is built on a university name or a classroom close to home: a credential or a short commute that helps, with gaps in the live hours, the syllabus or the support. A third camp, much smaller, teaches the whole job: build, deploy, secure and hand over, with enough live hours and projects to tell real stories in an interview."),
    p("That third camp is where FDE hiring actually happens, because clients do not hire people to build demos."),
    p(`If you are a working IT professional who wants that full path plus project sessions in Bangalore, pick the ${a(PROGRAM_PAGE, "Learnbay Forward Deployed AI Engineer Program")}. It runs 400+ live hours across RAG, agents, deployment, security and system design, and grades the client work itself: discovery, a 48-hour prototype and a handover package.`),
    p(`Certification comes from IIT Patna (in collaboration with Vishlesan I-Hub Foundation), IBM and Microsoft, plus an AI Co-Lab project certificate, the last stretch is one of three specialisations, and the ${a(CO_LAB, "AI Co-Lab")} adds work with AI startups. See fees, batches and the BTM lab for the ${a(CITY, "FDE training in Bangalore")}.`),
    p(`If an IIIT Bangalore-branded certificate is your priority, upGrad + IIIT Bangalore is the alternative: 120+ hours online, one day on the Electronics City campus, and career support from upGrad rather than campus placement. For a Bangalore classroom, Arivu Skills has the most production depth among the city institutes, ATAS a six-month track with an internship, MNP Technologies a published fee range for a short course, and Global IT Trainings and Incrito shorter options in Marathahalli and HSR Layout. NobleProg suits an engineer or a company team that wants 28 hours of FDE delivery practice. If you want an online-only route, the ${NAT} national programs are in the ${a(`#${slug(H_ONLINE)}`, "online programs table")} above.`),
    p(`Every module, the live hours and the placement terms of ${a(`#${reviewId(LB)}`, "the best FDE course for working professionals in Bangalore")} are set out in the first review of our ranking.`),
    p("<strong>Or pick by your situation:</strong>"),
    {
        type: "table",
        head: ["Your situation", "Start here", "Why"],
        rows: [
            ["IT professional, 1+ years, want live training, client projects and interview prep", a(PROGRAM_PAGE, "Learnbay Forward Deployed AI Engineer Program"), "The full FDE job in one track, with hybrid project sessions at BTM Layout"],
            ["You want an IIIT Bangalore-branded certificate", "upGrad + IIIT Bangalore", "120+ hours online over 25 weeks, one campus day; career support from upGrad"],
            ["You want a small classroom cohort with production depth", "Arivu Skills", "Koramangala or Malleshwaram, 15 seats, RAG evaluation and observability modules; fee not published"],
            ["Fresher or early-career, want a long classroom track with an internship", "ATAS", "6 months in Jayanagar, including a 2-month internship; fee not published"],
            ["Want a short classroom introduction in Bangalore", "MNP Technologies", "6 to 9 weeks in Marathahalli, batches of 20, INR 15,000 - INR 30,000"],
            ["Beginner who wants a classroom outline with handover in it", "Global IT Trainings", "Nine modules and five projects in Marathahalli; fee and duration not published"],
            ["Graduate who wants a short course and an internship near HSR Layout", "Incrito", "3 months plus a 2-month internship; INR 50,000 shown, most module topics not published"],
            ["Your company wants a short FDE workshop for a team", "NobleProg", "28 instructor-led hours at UB City or onsite; no career support"],
            ["You want an online-only route or an IIT certificate", a(`#${slug(H_ONLINE)}`, "Online programs table"), `${NAT} national programs, each linked to its full review in our India guide`],
        ],
        highlight: [0],
    },
    {
        type: "report",
        kind: "PDF",
        title: "Get the Learnbay FDE syllabus",
        text: "The full module list for the Forward Deployed AI Engineer Program, including the client delivery module, the specialisations and the industry capstones.",
        cta: "Download syllabus",
    },
    p("Choosing the <strong>best FDE courses in Bangalore</strong> is less about ranking and more about matching a syllabus to the job: a client, their systems and a handover. Pick the program that makes you do all three, ship your first deployed project early, and start applying while you learn."),
];

/* ---------- FAQ: answer-first, comparison intent (the city page answers the enrol questions) ---------- */

const FAQ = [
    {
        q: "Which is the best forward deployed engineer course in Bangalore in 2027?",
        a: "The Learnbay Forward Deployed AI Engineer Program is our #1 pick for 2027. It teaches the full FDE job in one track (enterprise RAG, agents with MCP and A2A, deployment with LLMOps, security, system design and graded client delivery), with 400+ live hours, IIT Patna, IBM and Microsoft certification and hybrid project sessions at BTM Layout. If an IIIT Bangalore-branded certificate is your priority, upGrad + IIIT Bangalore is the alternative, though it is online apart from one campus day and its career support is upGrad's, not campus placement. For a classroom in the city, Arivu Skills, ATAS, MNP Technologies, Global IT Trainings and Incrito teach FDE in person.",
    },
    // SEO audit (client approved, 3 Dec 2026): two questions the ranking FDE lists answer and this page did not
    {
        q: "Which FDE course in Bangalore is best for working professionals?",
        a: "Learnbay's Forward Deployed AI Engineer Program. It runs live on weekday evenings (Monday to Thursday, 8:00 to 10:30 PM IST) or weekend mornings, with 400+ live hours over 12 months and hybrid project sessions at its BTM Layout lab, so you keep your job while you train. upGrad + IIIT Bangalore is the shorter option: 120+ hours online over 25 weeks, with one campus day.",
    },
    {
        q: "Is placement assistance the same as a job guarantee?",
        a: "No. Placement assistance helps you get interviews and offers: referrals, mock interviews, resume work and career support. A job guarantee would promise an offer, and none of the programs in this guide publishes one. Learnbay's placement assistance includes unlimited referrals across 350+ hiring partners, 5+ mock interviews, the AI Resume Lab and 3 years of Career Desk support.",
    },
    {
        q: "How much do FDE courses in Bangalore cost?",
        a: "Read each fee against how job-ready the course makes you: a low price that leads to a second course later costs more in fees and in months. On that measure Learnbay gives the most for its fee, as the only Bangalore option at 10 of 10 on our job readiness score. Among the programs compared here, MNP Technologies lists INR 15,000 - INR 30,000 depending on the module and batch format, Incrito shows INR 50,000 next to INR 80,000, upGrad + IIIT Bangalore is INR 1,45,000 including taxes, and NobleProg's 28-hour workshop is INR 3,37,322 online or INR 3,97,322 in the classroom per participant; MNP, Incrito and NobleProg do not state taxes. Learnbay's FDE program is INR 1,59,000 plus 18% GST with no-cost EMI over 6, 9 or 12 months. Arivu Skills, ATAS and Global IT Trainings do not publish a fee. The online programs open to Bangalore learners run from INR 15,999 (ADaSci's self-paced CFDE) to INR 3,99,000 (Scaler).",
    },
    {
        q: "Which FDE courses have a classroom in Bangalore?",
        a: `${CLASSROOM === 6 ? "Six" : CLASSROOM} of the ${N === 8 ? "eight" : N} programs compared here run regular classroom time in Bangalore: Learnbay, with hybrid project sessions at its BTM Layout lab; Arivu Skills in Koramangala and Malleshwaram; ATAS in Jayanagar; MNP Technologies and Global IT Trainings in Marathahalli; and Incrito in HSR Layout. NobleProg runs its 28-hour workshop at UB City, and upGrad + IIIT Bangalore is online, with only a single day on the IIIT Bangalore campus. Scaler, ADaSci and AIIQ Labs have Bangalore offices but teach individual learners online.`,
    },
    {
        q: "Is there an IIT or IIIT forward deployed engineer course for Bangalore learners?",
        a: "Yes, three. upGrad + IIIT Bangalore runs a 6-month Executive PG Programme in Forward Deployed AI Engineering, delivered online with only one day on the IIIT Bangalore campus. Varsity + IIT Delhi CEP runs a 6-month Advanced Certificate, and Futurense + IIT Roorkee CEC a 3-month PG Certificate; both are online, with optional campus days in Delhi and Roorkee, and are listed in our online programs table.",
    },
    {
        q: "Do any FDE courses in Bangalore guarantee placement?",
        a: "No. None of the programs compared here publishes a job guarantee. Learnbay offers placement assistance with referrals across 350+ hiring partners, MNP Technologies and ATAS mention referrals, Incrito offers job assistance until placed, and NobleProg's workshop describes no career service. Among the online programs, CEP, IIT Delhi states that it provides no placement assistance.",
    },
    {
        q: "What does a forward deployed engineer do?",
        a: "A Forward Deployed Engineer works with a client to make an AI system work in their real environment. That means running discovery and scoping, building retrieval, agents and integrations against the client's data, getting it through security review into production, and handing it over with runbooks and training.",
    },
    {
        q: "What is the salary of a forward deployed engineer in Bangalore?",
        a: "No source we found publishes a Bangalore-only figure yet. Across India, Glassdoor shows self-reported FDE pay of about ₹12 LPA (₹9-16 LPA, 28 salaries), while TeamLease Digital puts entry-level FDEs at ₹18-25 LPA and senior roles at ₹85 LPA or more.",
    },
    {
        q: "Do I need AI experience to join an FDE course?",
        a: "Usually not, but you need engineering experience. Learnbay's FDE program asks for hands-on coding experience and builds GenAI, LLMs and agents from the foundations up, with no prior AI or ML needed. In Bangalore, NobleProg's workshop expects Python, cloud and prior LLM API experience, while ATAS runs a separate track for freshers. Among the online programs, Scaler is developed for engineers who own end-to-end deployment in production, Interview Kickstart recommends a software engineering background and working Python, and Futurense + IIT Roorkee CEC asks for basic Python.",
    },
    {
        q: "Can a fresher become a forward deployed engineer?",
        a: "It is hard to start there. The role sits between engineering and the client, and most FDE roles go to people with at least a year of coding or IT work. A few Bangalore institutes here, such as ATAS and Incrito, take freshers or graduates and add an internship, but freshers are better served by strong programming and engineering basics first, then an FDE track once they have a job.",
    },
    {
        q: "How long does it take to become job-ready as an FDE?",
        a: "Programs here run from a 28-hour workshop (NobleProg) and 6 to 9 weeks (MNP Technologies) to 12 months (Learnbay). Most working professionals need 6 to 12 months alongside a job to cover RAG, agents, deployment, security and client delivery, and to ship the deployed projects an interview asks about.",
    },
    {
        q: "What should an FDE syllabus cover in 2027?",
        a: "Look for client discovery and scoping, RAG with evaluation and access control, agents with MCP, deployment with monitoring and cost control, AI security and guardrails, AI system design, and a handover with runbooks. If discovery and handover are missing, it is a GenAI course with an FDE title.",
    },
    {
        q: "Which companies hire forward deployed engineers in India?",
        a: "India's IT majors have announced FDE-style hiring: TCS about 6,000 engineers, Infosys 6,000 frontier engineers, LTIMindtree 1,000 and Cognizant 5,000, as reported by Analytics India Magazine in July 2026. Indeed data shows FDE roles open across Bengaluru, Hyderabad, Chennai, Delhi and Mumbai.",
    },
    {
        q: "What is the difference between an AI engineer and a forward deployed engineer?",
        a: "An AI engineer builds the system. An FDE builds it inside someone else's business, which adds discovery, integration with the client's systems, security review, deployment and handover. The client-facing half is what most AI courses leave out.",
    },
    {
        q: "Is an FDE certification worth it?",
        a: "As a badge on top of real work, yes. An exam certificate such as ADaSci's CFDE or GSDC's proves you know the vocabulary, but an FDE interview asks what you deployed, what broke at the client and how you handed it over. Pick a program that gives you those stories, then add a certificate if you want one.",
    },
];

/* ---------- the article ---------- */

const ITEM_LIST = {
    "@type": "ItemList",
    "@id": `${URL}#ranking`,
    name: `${N} Best Forward Deployed Engineer Courses in Bangalore (2027)`,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: N,
    itemListElement: PROGRAMS.map((pr, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${pr.provider}: ${pr.program}`,
        url: `${URL}#${reviewId(pr)}`,
    })),
};

const blocks = [
    ...intro,
    overview,
    { type: "mobileCover", src: COVER, alt: "Best Forward Deployed Engineer Courses in Bangalore: learners at a project session in Learnbay's BTM Layout lab", width: 1200, height: 470 },
    p(`We read the published syllabus of ${N} programs, module by module, and ignored the brochure claims on the front fold. We confirmed where each one is actually taught, then checked what learners said on Google, Course Report and Trustpilot.`),
    roi,
    ...sideBySide,
    ...syllabus,
    ...teaching,
    ...placement,
    ...byBackground,
    ...reviews(),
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

/** minutes to read the prose (headings, paragraphs, lists, notes, checklists), at 238 words a minute (as the AI blog) */
const PROSE = new Set(["h2", "h3", "p", "ul", "ol", "note", "checklist", "verdict", "callout"]);
function readTime(bs) {
    let words = 0;
    const walk = (v) => {
        if (typeof v === "string")
            words += v.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
        else if (Array.isArray(v))
            v.forEach(walk);
        else if (v && typeof v === "object")
            Object.entries(v).forEach(([k, x]) => k !== "type" && k !== "id" && k !== "live" && walk(x));
    };
    for (const b of bs)
        if (PROSE.has(b.type))
            walk(b);
    return `${Math.round(words / 238)} min`;
}

export const fdeBangaloreBlog = {
    slug: FDE_BLOG_SLUG,
    layout: "v2",
    // 58 characters
    title: `${N} Best Forward Deployed Engineer (FDE) Courses in Bangalore 2027`,
    // leads with the blog's own keyword (client, 3 Dec 2026); "(FDE)" and "client projects" added (SEO audit, client
    // approved, 3 Dec 2026)
    description: `We compared the ${N} best forward deployed engineer (FDE) courses in Bangalore on syllabus, client projects, fees, placement and classroom access.`,
    canonical: URL,
    ogImage: OWN("/images/blog/best-fde-courses-bangalore-og.webp"),
    keywords: "best forward deployed engineer courses in bangalore, best fde course in bangalore, top fde courses in bangalore, fde course comparison bangalore, forward deployed engineer institutes in bangalore, fde course fees in bangalore, forward deployed engineer certification bangalore",
    h1: `Best Forward Deployed Engineer Courses in Bangalore (2027): ${N} Compared`,
    h1Highlight: `${N} Compared`,
    eyebrow: "FDE careers · Bangalore · 2027",
    category: "AI careers, Course comparison",
    standfirst: `We read the published syllabus, fees and placement terms of ${N} Forward Deployed Engineer programs taught in or around Bangalore. ${DISCOVERY} teach client discovery and handover by name, ${CLASSROOM} run regular Bangalore classroom time, only Learnbay names all seven skills we checked, and none publishes a job guarantee.`,
    caption: null,
    facts: [
        { value: "19x", label: "growth in FDE job postings in India", href: "#why-bangalore-is-hiring-forward-deployed-engineers-in-2027" },
        { value: "₹18-25 LPA", label: "entry-level FDE pay in India", href: "#forward-deployed-engineer-salaries-what-the-2026-data-shows" },
        { value: `${DISCOVERY} of ${N}`, label: "syllabi teach discovery and handover", href: "#what-each-program-actually-teaches-build-deploy-and-client-work" },
        { value: `${CLASSROOM} of ${N}`, label: "run Bangalore classroom time", href: "#online-or-classroom-which-works-better-for-fde-learners-in-bangalore" },
    ],
    // the same writer and reviewer as the Bangalore AI blog
    author: {
        name: "Sonalisha Mohanty",
        url: "/blogs/author/sonalisha-mohanty",
        initials: "SM",
        jobTitle: "Senior Content Writer",
        bio: "Writes Learnbay’s long-form course comparisons, reading published syllabi module by module against what hiring managers actually test for.",
        photo: `${ASSET}/images/authors/sonalisha-mohanty.webp`,
    },
    reviewer: {
        name: "Ravi Pradhan",
        jobTitle: "AI Expert",
        bio: "Worked in investment banking at Credit Suisse and Barclays, automating workflows, before moving into analytics, machine learning, NLP and generative AI.",
        initials: "RP",
        photo: `${ASSET}/images/authors/ravi-pradhan.webp`,
        sameAs: ["https://www.linkedin.com/in/ravipradhan01/"],
        url: "https://www.linkedin.com/in/ravipradhan01/",
    },
    published: "2026-12-03T00:00:00+05:30",
    modified: "2026-12-08T00:00:00+05:30",
    readTime: readTime(blocks),
    cover: { src: COVER, alt: "Best Forward Deployed Engineer Courses in Bangalore: learners at a project session in Learnbay's BTM Layout lab", width: 1200, height: 470 },
    program: {
        source: "live-card",
        label: "LEARNBAY PROGRAM",
        title: "Forward Deployed AI Engineer Program",
        meta: "12 months · 400+ live hours · IIT Patna, IBM and Microsoft certified · ₹1,59,000 + GST",
        cta: "Explore the program",
        href: PROGRAM_PAGE,
    },
    bodyProgramLinks: [{ href: PROGRAM_PAGE, count: 4 }],
    finalCta: {
        title: "Compare your FDE shortlist with a Learnbay counsellor",
        text: "Bring any two programs you are considering. In 15 minutes you will get a module-by-module read on both.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "Best FDE Courses in Bangalore",
    disclosure: `About this guide: it comes from Learnbay, the Bengaluru institute rated 4.7 on Google (2,599 reviews) that has trained 35,000+ learners since 2015, first in data science and now in GenAI, Agentic AI and FDE work. Its own program is listed first after facing the same 7 criteria as the other ${N - 1}.`,
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Fee vs readiness", href: "#fee-against-job-readiness-on-the-bangalore-shortlist" },
        { label: "Placement", href: "#best-fde-courses-in-bangalore-with-placement-what-each-one-actually-offers" },
        { label: "Syllabus", href: "#what-each-program-actually-teaches-build-deploy-and-client-work" },
        { label: "Top pick", href: `#${reviewId(LB)}` },
    ],
    itemList: ITEM_LIST,
    liveLdTypes: [],
    related: ["best-forward-deployed-engineer-courses-in-india", "best-ai-courses-in-bangalore-with-placement-assistance", "ai-jobs-in-india"],
    next: null,
    // interlinking (client, 3 Dec 2026): bangalore-fde-blog-links.ts; readTime above stays on the copy without it
    blocks: addInterlinks(blocks, FDE_BLOG_LINKS, FDE_BLOG_PANEL),
    leads: {
        program: "Forward Deployed AI Engineer Program",
        compared: N,
        emiLead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan over 6, 9 or 12 months.",
        roi: {
            submit: "Get My FDE Salary & ROI",
            intent: "fde-salary-roi",
            formLocation: "blog_fde_roi",
            doneBody: "A counsellor will call {phone} on WhatsApp shortly with the FDE salary band for your experience and the course ROI.",
            title: "Get your FDE salary band & course ROI",
        },
    },
    faq: { heading: "Questions About the Best FDE Courses in Bangalore", live: null, id: "faqs", items: FAQ, source: "written for this article, 3 Dec 2026", toc: "FAQs" },
};

void ck;
