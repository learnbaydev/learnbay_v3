import { depthGrid, readinessCharts } from "./fde-depth";
import { teachingTime } from "./fde-hours";
import { AIM_IT, AIM_POSTINGS, CO_LAB, COMPARE_CTA, EMI_CTA, INDIA_BLOG, LEARNBAY, NATIONAL, PROGRAM_PAGE, SKILLGAP_CTA, VIDEO, a, buildFdeBlog, criteriaTable, ext, h2, h3, itemList, lineup, nationalTable, numbered, p, quick, reviewId, reviews, slug, } from "./fde-blog-kit";
import { FDE_HYD_BLOG_LINKS, FDE_HYD_BLOG_PANEL } from "./fde-hyderabad-blog-links";
import { ASSET } from "@/v3/lib/asset";
const OWN = (p) => (/^https?:/.test(ASSET) ? `${ASSET}${p}` : `https://www.learnbay.co${ASSET}${p}`);

/**
 * /blogs/best-forward-deployed-engineer-courses-in-hyderabad (new, 4 Dec 2026). The Bangalore FDE blog's template,
 * section order and blocks (pilot/bangalore-fde-blog.ts), with its own prose, built from fde-blog-kit.ts.
 *
 * Keyword split: this blog owns "best FDE / forward deployed engineer courses in Hyderabad" (a comparison). The city
 * page (CITY) owns "forward deployed engineer course / FDE course / FDE training in Hyderabad" (enrol intent), and the
 * India blog owns the India comparison.
 *
 * Learnbay runs live online in Hyderabad, with optional classroom labs at HITEC City and counselling at the KPHB
 * centre, NSL Centrum Mall (client, 8 Dec 2026, replacing the 4 Dec "counselling only" rule). The two Hyderabad programs (IIT Hyderabad AI Launchpad, Cloud Soft Solutions) and every Hyderabad
 * market figure were read at source on 4 Dec 2026 (research/hyderabad.md); the national programs come from the kit.
 *
 * Uniqueness pass (client, 4 Dec 2026): the kit programs' review prose (what / diff / keep / best) is overridden here
 * in this blog's own words and order, every fact kept, so the reviews no longer repeat the other FDE blogs.
 *
 * Second uniqueness pass (client, 7 Dec 2026): every kit-originated text this page shows is now its own. Each kit
 * program's table-facing fields (duration, fee, total, format, cert, placement, grid, rating, spec) are reworded here
 * with own(), facts unchanged; the tables are built locally (own captions, own column order, fee sort kept lowest to
 * highest); the kit's constant blocks (background, role, FDE day, specialisations, syllabus PDF, CTAs, video caption)
 * are replaced by local blocks that say the same thing; and the kit's review labels, scorecard text and lineup copy
 * are rewritten after the kit builds them.
 *
 * Local-first rework (client, 8 Dec 2026, against doorway risk): the full reviews are Learnbay plus the programs you
 * can join in Hyderabad (IIT Hyderabad and ten institutes with a Hyderabad address and an FDE course page), each
 * re-checked at source on 8 Dec 2026 (scratchpad research hyderabad.json). The national online programs moved to one
 * short table (kit nationalTable, no exclusions: none has a Hyderabad campus) that links to their reviews in the India
 * blog. Ratings marked "read 4 Dec 2026" are the ones this blog already showed; no batch or cohort dates are shown.
 */
export const FDE_HYDERABAD_BLOG_SLUG = "best-forward-deployed-engineer-courses-in-hyderabad";
const URL = `https://www.learnbay.co/blogs/${FDE_HYDERABAD_BLOG_SLUG}`;

const CITY = "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad";
const AI_CITY = "/datascience/hyderabad/artificial-intelligence-ai-course-training-hyderabad";
// no Hyderabad AI comparison blog exists yet; the Hyderabad data science comparison stands in for Bangalore's AI_BLOG link
const DS_BLOG = "/blogs/best-data-science-course-in-hyderabad";
const COVER = `${ASSET}/images/blog/best-fde-courses-hyderabad-cover-1200.webp`;
const DATE = "4 December 2026";
/** tables built from PROGRAMS: Learnbay facts read 4 Dec, the Hyderabad programs re-checked 8 Dec */
const READ = "4 December 2026 (Hyderabad programs re-checked on 8 December 2026)";

// Sources, each read on 4 Dec 2026
// FICCI-Anarock report via People Matters (PTI), 14 Sep 2026: ~515 GCCs as of March 2026, 3 lakh+ employed, ~20% of India's GCCs
const GCC_HYD = "https://www.peoplematters.in/article/business/hyderabad-houses-515-global-capability-centres-to-add-50-70-in-next-1-year-ficci-anarock-report-52066";
// Deccan Chronicle, 22 Jul 2026 (Telangana IT department; Nasscom GCC Landscape Report 2026): >50% of new BFSI GCCs chose Hyderabad
const GCC_BFSI = "https://www.deccanchronicle.com/amp/southern-states/telangana/hyderabad-becomes-fastest-growing-gcc-hub-in-india-1973127";
// Analytics India Magazine, 4 Nov 2026, citing FDE Academy's talent study: Hyderabad 14%, second after Bengaluru 34%
const AIM_TALENT = "https://analyticsindiamag.com/ai-news/bengaluru-accounts-for-34-of-indias-fde-talent-report";
// Naukri: 151 Hyderabad listings for the keyword
const NAUKRI_HYD = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Johnson & Johnson, two Manager FDE roles in Hyderabad posted 20 Nov 2026 (R-112263, R-112265)
// the job post is gone (404, SEO check 17 Dec 2026), so the source is named without a link
// Workato release, Hyderabad, 30 Jul 2026: AI Collaboration Hub in HITEC City, co-building enterprise AI with customers
const WORKATO = "https://workato2024tf.q4web.com/news/news-details/2026/Workato-Opens-Hyderabad-AI-Collaboration-Hub-to-Co-Build-the-Future-of-Enterprise-AI-with-Customers-and-Partners/default.aspx";
// The Hans India, 30 Nov 2026: FDE Summit at IIT Hyderabad on 28 Nov 2026, 170+ attendees
const HANS_SUMMIT = "https://www.thehansindia.com/hans/young-hans/iit-hyderabad-focuses-on-practical-ai-skills-through-fde-summit-practitioner-programme-1147280";
// Glassdoor India, read 4 Dec 2026: average base ₹12.6L, base range ₹9L-₹18L, 50 salaries
const GLASSDOOR_IN = "https://www.glassdoor.co.in/Salaries/forward-deployed-engineer-salary-SRCH_KO0,25.htm";
// levels.fyi India, read 4 Dec 2026: median total compensation ₹31,71,632, 15 salaries
const LEVELS_IN = "https://www.levels.fyi/t/software-engineer/title/forward-deployed-engineer/locations/india";

/* ---------- the programs: Learnbay, then the programs you can join in Hyderabad ----------
   Local-first rework (client, 8 Dec 2026): IIT Hyderabad and ten Hyderabad institutes with an FDE course page, each
   re-checked at its official page on 8 Dec 2026. Ordered by fit for an FDE career: client work, depth, a classroom
   you can reach, then how openly the page states fee and terms. The national online programs are in nationalTable. */

const IITH = {
    title: "IIT Hyderabad AI Launchpad: Forward Deployed Engineering (FDE) Practitioner Program",
    short: "IIT Hyderabad",
    program: "Forward Deployed Engineering (FDE) Practitioner Program",
    provider: "IIT Hyderabad AI Launchpad",
    page: { href: "https://ailaunchpad.cse.iith.ac.in/programs/fde-practitioner", label: "ailaunchpad.cse.iith.ac.in" },
    duration: "72 live hrs over 13 weeks",
    fee: "Not published",
    total: "Not published",
    feeSort: null,
    classroom: "Partly, optional campus immersions at Kandi",
    presence: "IIT Hyderabad campus, Kandi: optional immersion days; lectures and labs online",
    format: "Live online lectures and labs, about 9 hours a week, plus optional campus days",
    cert: "IIT Hyderabad (title and issuer details still to be confirmed)",
    placement: "Not stated",
    placementCalled: "Not stated",
    placementWhat: "The program page describes no placement or career service",
    grid: [
        "Yes, hybrid search, reranking, citations and GraphRAG",
        "Yes, LangGraph agents plus MCP and enterprise connectors",
        "Partly, one session sets fine-tuning against RAG, with quantisation and vLLM serving",
        "Yes, OpenTelemetry observability, cost tracking and safe releases",
        "Yes, agent authorisation and OWASP LLM and MCP risks",
        "Partly, scaling and capacity engineering; no module named system design",
        "Yes, discovery and scope through handover and an executive readout",
    ],
    rating: "No independent rating found",
    what: "Twenty-four sessions across 13 weeks, each a 90-minute lecture followed by a 90-minute lab, for 72 live hours, in three phases the page calls Build, Connect and Ship. Build covers models and agent harnesses, retrieval and knowledge engineering (hybrid search, reranking, citations, knowledge graphs and GraphRAG) and LangGraph agents with checkpointing and human interrupts. Connect takes in governed enterprise data access, SQL agents, and enterprise APIs wired up through MCP and connectors. Ship covers AI operations with OpenTelemetry observability, cost tracking and safe releases, identity and agent authorisation against OWASP LLM and MCP risks, model serving (a RAG versus fine-tuning session, quantisation and vLLM), and scaling and isolating agent workloads. A team capstone starts in week 5 and applies each week's material to one enterprise AI workflow. The page marks the session mapping as still being finalised.",
    diff: "It is the only program here run by a university department: IIT Hyderabad's Department of Computer Science and Engineering, with faculty teaching alongside industry leads. The capstone is the most complete engagement among the local options, running from discovery and scope through a staged rollout and adoption measurement to handover and an executive readout.",
    keep: "No fee is published on the program page, and the course is written for working engineers: the page lists Python, FastAPI, SQL, Git and containers as prerequisites and aims at about 2 to 5 years of experience. At 72 live hours it is short. Fine-tuning appears as a comparison with RAG, and system design as scaling and capacity work rather than a named module. The certificate's title, issuer details and assessment are marked as still to be confirmed, no placement or career support is described, and the optional campus days are at Kandi, outside central Hyderabad.",
    spec: {
        best: "Engineers with about 2 to 5 years of experience who want a university-run, hybrid FDE course",
        duration: "13 weeks, 24 sessions, 72 live hours",
        fee: "Not published on the program page",
        placement: "None described",
    },
};

const CLOUDSOFT = {
    title: "Cloud Soft Solutions: FDE PRO (AI Forward Deployed Engineer Program), Ameerpet",
    short: "Cloud Soft Solutions",
    program: "FDE PRO (AI Forward Deployed Engineer Program)",
    provider: "Cloud Soft Solutions",
    page: { href: "https://cloudsoftsol.com/programs/fde-forward-deployed-engineer-course/", label: "cloudsoftsol.com" },
    duration: "120+ live hrs over 12 weeks",
    fee: "INR 30,000",
    total: "Page silent on taxes",
    feeSort: 30000,
    classroom: "Yes, Ameerpet, beside the metro station",
    presence: "Aditya Enclave, beside Ameerpet Metro Station: classroom batches, or live online",
    format: "Ameerpet classroom or live online, five 2-hour sessions a week",
    cert: "Not stated",
    placement: "Placement assistance",
    placementCalled: "Placement assistance",
    placementWhat: "An ATS-ready resume and LinkedIn profile, portfolio review and mock interviews (coding, system design, customer scenarios, behavioural); the institute states 5,500+ placed alumni across its programs",
    grid: [
        "Yes, week 6, with reranking, citations and Ragas evaluation",
        "Yes, LangGraph in week 7, MCP servers with OAuth and OIDC in week 8",
        "Partly, LoRA and PEFT as one option in week 5",
        "Yes, Docker, Kubernetes, Terraform and CI/CD; tracing and cost per request in week 11",
        "Yes, week 10: OWASP LLM risks, red teaming and PII masking",
        "Yes, week 12: HLDs, LLDs and trade-offs",
        "Yes, a weekly Customer Engagement Lab, a discovery sprint and a handover package",
    ],
    rating: "4.4 on Google (37), read 4 Dec 2026",
    what: "Twelve weeks and 120+ live hours in five 2-hour sessions a week, with about 70% of the time spent in 60+ labs. Week 1 sets out the FDE mindset and stakeholder vocabulary alongside a first LLM call. From there it runs through production Python, APIs with FastAPI, PostgreSQL and Redis, and cloud and containers; prompting, RAG, distillation and LoRA or PEFT as options in week 5; RAG with Ragas evaluation in week 6; LangGraph and multi-agent patterns in week 7; MCP servers and enterprise integration with OAuth and OIDC in week 8; Kubernetes, Terraform and CI/CD; LLM security with red teaming and PII masking in week 10; tracing, metrics, eval scores and cost per request in week 11; and HLDs, LLDs and trade-offs in week 12. Learners build a personal FDE Accelerator repository, five enterprise projects and a simulated capstone engagement for a fictional bank.",
    diff: "Every one of the seven skills in our grid maps to a named week, and a Customer Engagement Lab runs each week beside the engineering sessions, so client situations are rehearsed throughout rather than saved for the end. Its INR 30,000 is among the lowest published fees here, classes sit next to Ameerpet Metro, and the lead trainer is named on the page.",
    keep: "Twelve weeks is a tight fit for this much ground, and fine-tuning is one option in week 5 rather than a module. The page does not mention GST or a certificate, and the 5,500+ placed alumni figure is the institute's own, counted across its programs rather than for this course.",
    spec: {
        best: "Developers who want a short, hands-on FDE course in an Ameerpet classroom with a published fee",
        duration: "12 weeks, 120+ live hours",
        fee: "INR 30,000, taxes not stated",
        placement: "Placement assistance; no guarantee stated",
    },
};

const DIGITMG = {
    title: "360DigiTMG: Forward Deployed Engineer Course, with a Madhapur Hybrid Option",
    short: "360DigiTMG",
    program: "Forward Deployed Engineer Course (Professional Certificate in Forward Deployed AI Engineering)",
    provider: "360DigiTMG",
    page: { href: "https://360digitmg.com/india/hyderabad/forward-deployed-engineer-course", label: "360digitmg.com" },
    duration: "24 weeks plus a bridge; 72+ live of 250 hrs",
    fee: "INR 99,000 + GST (Professional plan)",
    total: "About INR 1,16,820 at 18% GST (the page gives no rate)",
    feeSort: 99000,
    classroom: "Optional, at the Madhapur centre",
    presence: "Madhapur centre, Vittal Rao Nagar: optional hybrid attendance; every session also live online with recordings",
    format: "Live online, with optional attendance in Madhapur",
    cert: "360DigiTMG Professional Certificate, with published pass marks",
    placement: "No placement wording",
    placementCalled: "Not stated",
    placementWhat: "No placement service is described; the page lists target roles, and its higher Bridge + Apprenticeship plan adds an apprenticeship",
    grid: [
        "Yes, weeks 5 to 10: embeddings, vector search, RAG and evaluation",
        "Yes, weeks 11 to 15: LangGraph and multi-agent; MCP servers over internal systems",
        "Yes, LoRA and QLoRA for private deployments",
        "Yes, cloud deployment, DevOps for AI and LLMOps with cost tracking",
        "Yes, guardrails, prompt-injection defence, PII and the DPDP Act",
        "Not stated",
        "Yes, discovery workshops in weeks 1 to 4; hand-off in week 24",
    ],
    rating: "No rating found",
    what: "A self-paced bridge in Python, SQL, APIs and Git comes first. Weeks 1 to 4 teach an engagement method with discovery workshops and solution documentation; weeks 5 to 10 cover embeddings, vector search, RAG and evaluating LLM applications; weeks 11 to 15 move to tool calling, LangGraph and multi-agent architectures, with MCP servers over internal systems; and weeks 16 to 18 deploy, secure and operate, taking in cloud deployment and DevOps for AI, LLMOps for observability, cost and performance, guardrails and safety for agents, and fine-tuning with LoRA and QLoRA for open-weight, private deployments. Weeks 19 to 24 are a client deployment that ends in a hand-off, alongside FDE interview preparation.",
    diff: "Fine-tuning gets a block of its own, which among the local options only Learnbay matches, and the last six weeks are a client deployment rather than a classroom capstone. The certificate has published thresholds: at least 70% on the client deployment, 60% on each of three artifacts, 60% on a proctored exam and a pass in Client Craft Lab role-plays. The page says Hyderabad is the one city where it offers a hybrid option.",
    keep: "Attendance in Madhapur is optional and the page does not say which sessions are held there; the FAQ says every session runs live online with recordings, and live teaching is 72+ of the 250 hours. The page gives two different weekly schedules (three times a week, and two days a week), system design is not named, and no placement service is described. Two other plans are listed: Bridge + Apprenticeship at INR 1,25,000 + GST, and an enterprise cohort at INR 75,000 to 90,000 per seat.",
    spec: {
        best: "Engineers who want a longer program with fine-tuning and a client deployment, with the option of Madhapur sessions",
        duration: "24 weeks plus a self-paced bridge",
        fee: "INR 99,000 + GST (Professional plan)",
        placement: "Not stated",
    },
};

const FDEMASTERS = {
    title: "FDE Masters (Brolly Group): FDE Career and FDE Advanced Programs, near JNTU Metro",
    short: "FDE Masters",
    program: "FDE Career Program and FDE Advanced Program",
    provider: "FDE Masters (Brolly Group)",
    page: { href: "https://fdemasters.com/", label: "fdemasters.com" },
    duration: "18 weeks (Career) or 10 weeks (Advanced)",
    fee: "Career INR 45,000 online / 55,000 classroom; Advanced INR 40,000 / 45,000",
    total: "Page silent on taxes",
    feeSort: 40000,
    classroom: "Yes, Nizampet X Roads, near JNTU Metro",
    presence: "Dr Atmaram Estates, Nizampet X Roads, near JNTU Metro: classroom, or the same cohort live online",
    format: "Classroom or live online; Career on weekdays, Advanced on three weekday evenings plus Saturday",
    cert: "FDE Masters institute certificate, with a verification ID",
    placement: "Placement assistance (Career); interview pipeline (Advanced); no guarantee",
    placementCalled: "Placement assistance until placed (Career); interview pipeline (Advanced)",
    placementWhat: "Resume, GitHub and LinkedIn reviews, mock interviews and a demo day before an employer council; the page says placement is not guaranteed and that no verified placement numbers are published yet",
    grid: [
        "Yes, pgvector, hybrid search, reranking and permission-aware retrieval",
        "Yes, LangGraph and the Claude Agent SDK; building MCP servers",
        "No, excluded in the FAQ",
        "Yes, AWS, Docker, Kubernetes, Terraform, observability and Langfuse",
        "Yes, OWASP LLM Top 10, PII, the DPDP Act 2023 and SOC 2",
        "Partly, a mock-interview topic; no module",
        "Partly, discovery and scoping (PRD, SOW), UAT and adoption; handover not named",
    ],
    rating: "5.0 on Google (2), read 4 Dec 2026",
    what: "The 18-week Career track (16 teaching weeks and a 2-week practicum, about 180 live and 200 lab hours) runs from Linux, Python, SQL and APIs through React, AWS, Docker, Kubernetes and Terraform to production RAG, evals, agents with MCP, enterprise integration, discovery and scoping, security and compliance, and delivery. The 10-week Advanced track (about 100 live and 120 lab hours) is for engineers with 2 to 7 years of experience, starts with an entry assessment and compresses the AI, integration, deployment and security weeks. Both tracks end with a two-week live forward deployment for a Brolly Group unit or a small business client, then a demo day.",
    diff: "A real deployment for a business client closes both tracks, and a single fictional lending client runs through every graded project before it. Security gets unusual weight, with a security review before each deployment, and separate online and classroom fees are published for both tracks. Executive demos are practised in English and in Telugu or Hindi.",
    keep: "The page does not say whether the fees include GST and asks you to confirm with admissions; it also says fees are non-refundable. Fine-tuning foundation models is excluded in the FAQ, system design has no module of its own, and handover is not named. Site navigation lists the tracks as 4 months and 2 months while the course pages say 18 and 10 weeks.",
    spec: {
        best: "Freshers (Career) or engineers with 2 to 7 years of experience (Advanced) near Kukatpally",
        duration: "18 weeks (Career) or 10 weeks (Advanced)",
        fee: "INR 40,000 (Advanced, online) to INR 55,000 (Career, classroom); taxes not stated",
        placement: "Assistance until placed (Career) or an interview pipeline (Advanced); no guarantee",
    },
};

const QUALITYTHOUGHT = {
    title: "Quality Thought: AI Forward Deployed Engineer Program, Ameerpet",
    short: "Quality Thought",
    program: "AI Forward Deployed Engineer Program",
    provider: "Quality Thought",
    // fde.qualitythought.in, read 8 Dec 2026, is offline now (a dead link, SEMrush 23 Dec 2026): named without a link, the
    // entry kept as read that day (client, 23 Dec 2026)
    page: { href: null, label: "fde.qualitythought.in" },
    duration: "20 weeks, part-time",
    fee: "Not on the FDE site (a separate page lists INR 2,00,000)",
    total: "Not published",
    feeSort: null,
    classroom: "Yes, weekend cohort at the Ameerpet campus",
    presence: "Nilgiri Block, Aditya Enclave, Ameerpet: weekend cohort in person or online; weekday-evening cohort online",
    format: "Weekend cohort (Ameerpet or online) or weekday-evening cohort (online); 30 seats per cohort",
    cert: "Quality Thought certificate, awarded on capstone defence",
    placement: "No job promise; no service listed",
    placementCalled: "Not stated (the page says it does not promise a job)",
    placementWhat: "The FDE site lists no placement service and says it does not promise a job or a salary; a separate Quality Thought FDE page mentions 100% Placement Support",
    grid: [
        "Yes, module 4, retrieval and RAG",
        "Yes, module 5, agents with MCP and tool interfaces",
        "Not stated",
        "Yes, module 8, deployment and operations with tracing",
        "Yes, module 7, guardrails, prompt injection and access control",
        "Partly, architecture inside scoping and the capstone",
        "Yes, the discovery call in module 1; handover in module 9",
    ],
    rating: "4.6 on Google (2,358), read 4 Dec 2026",
    what: "Ten modules across 20 part-time weeks, at about 6 live hours plus 6 to 10 hours of build work a week: the FDE mindset and the discovery call; production Python; LLM application engineering; retrieval and RAG; agents, tools and multi-step systems with MCP; scoping, estimating and a technical proposal; evaluation, guardrails and reliability, including prompt injection and access control; deployment, integration and operations with observability and tracing; adoption, enablement and handover; and a deployment capstone that ends on a demo day.",
    diff: "Both ends of an engagement get a module of their own: scoping a technical proposal, and adoption with handover. The certificate depends on defending the capstone rather than passing an exam, and the weekend cohort (Saturday and Sunday mornings) can be attended at the Ameerpet campus.",
    keep: "The FDE programme site publishes no fee and says fees are shared on the admission call. A separate Quality Thought page lists a Course Fee of INR 2,00,000 under an Exclusive Training tier, with a 6-month duration, a different 10-module list and 100% Placement Support, so ask which offering a quoted fee covers. Fine-tuning is not named, and system design appears only within the scoping module and the capstone.",
    spec: {
        best: "Working learners who want a weekend cohort with an Ameerpet classroom option",
        duration: "20 weeks, part-time",
        fee: "Not on the FDE site (INR 2,00,000 on a separate Quality Thought page)",
        placement: "No placement service on the FDE site; no job promise",
    },
};

const NEXSON = {
    title: "Nexson IT Academy: Forward Deployed Engineer (FDE) Course, Ameerpet and Kukatpally",
    short: "Nexson IT Academy",
    program: "Forward Deployed Engineer (FDE) Course",
    provider: "Nexson IT Academy",
    page: { href: "https://nexsonit.com/forward-deployed-engineer-training-in-hyderabad", label: "nexsonit.com" },
    duration: "6 months, about 18 hrs a week",
    fee: "Not published",
    total: "Not published",
    feeSort: null,
    classroom: "Yes, Ameerpet and Kukatpally",
    presence: "Ameerpet head office (KVR Enclave, beside Asian Satyam Mall) and a Kukatpally branch at Vivek Nagar",
    format: "Classroom, live online or weekend batches; a self-paced mode is also listed",
    cert: "Nexson FDE certificate, after assessments and the capstone",
    placement: "100% Placement Assistance (institute's wording)",
    placementCalled: "100% Placement Assistance",
    placementWhat: "FDE and solutions-engineering resume building, mock interviews and hiring partner referrals",
    grid: [
        "Yes, month 5: hybrid search, reranking, citations and pgvector",
        "Partly, LangGraph agents with tools, memory and human-in-the-loop; MCP not named",
        "Not stated",
        "Yes, Docker, CI/CD, Kubernetes and Terraform; Prometheus, Grafana and OpenTelemetry",
        "Partly, security basics (prompt injection, PII), secrets and TLS",
        "Yes, month 6: microservices, event-driven design, scale and cost",
        "Yes, month 6: discovery workshops and SOWs through handover",
    ],
    rating: "4.7 on Google (246), read 4 Dec 2026",
    what: "A month-by-month plan: Linux, Git and Python first; backend work with PostgreSQL and FastAPI; networking, AWS, Docker and CI/CD; Kubernetes, Terraform and data engineering with Spark, Kafka and Airflow; AI in month 5, with RAG (hybrid search, reranking, citations, evaluation and pgvector), LangGraph agents with state, memory and human-in-the-loop steps, and security basics; and architecture with customer engineering in month 6. Six projects lead into a three-week simulated client engagement as the capstone.",
    diff: "Customer engineering runs as a parallel track every month instead of waiting for a closing module, and month 6 brings discovery workshops, SOWs, executive demos, scope management and handover. Each deployed project comes with runbooks, incident reports and handover documents, and month 6 also covers system design trade-offs: monolith or microservices, event-driven design, scalability, security and cost.",
    keep: "No fee is published; the page says fees are flat and transparent and asks you to call for the latest figure. MCP and fine-tuning are not named. The recommended pace, three hours a day, six days a week for six months, is heavy alongside a full-time job. The Google rating of 4.7 from 246 reviews was read on 4 Dec 2026 and is not shown on the course page.",
    spec: {
        best: "Freshers who can commit to a 6-month, six-day classroom schedule",
        duration: "6 months",
        fee: "Not published",
        placement: "100% Placement Assistance (institute's wording)",
    },
};

const NEXTIT = {
    title: "Next IT Career: Forward Deployed Engineer Training, Ameerpet",
    short: "Next IT Career",
    program: "Forward Deployed Engineer Training",
    provider: "Next IT Career",
    page: { href: "https://www.nextitcareer.com/forward-deployed-engineer-training-in-hyderabad/", label: "nextitcareer.com" },
    duration: "96 live hrs over 120 days",
    fee: "From INR 28,000",
    total: "Page silent on taxes",
    feeSort: 28000,
    classroom: "Yes, Ameerpet",
    presence: "Nilgiri Block, Aditya Enclave, Ameerpet: classroom, or live online",
    format: "Ameerpet classroom or live online; weekday, evening and weekend batches; English and Telugu",
    cert: "Next IT Career completion certificate",
    placement: "Career support that continues after the course",
    placementCalled: "Support that “does not expire on the last day of class”",
    placementWhat: "Resume and portfolio help, mock interviews and recruiter introductions; the page claims 12,000+ placements and marks its recent-placement cards as placeholders pending verified records",
    grid: [
        "Yes, module 7, RAG and embeddings",
        "Partly, agents and function calling; MCP not named",
        "Not stated",
        "Yes, module 5: Docker, AWS or Azure, GitHub Actions, monitoring and alerting",
        "Partly, guardrails in module 7; roles and audit logging in module 4",
        "Partly, solution design documents in module 8",
        "Yes, discovery and pilot scoping in module 8; handover documents in module 9",
    ],
    rating: "4.9 on Google (824), read 4 Dec 2026; the institute's page shows 850+",
    what: "Ten modules over 120 days and 96 live hours, each closing on a graded build task. The engineering half covers Python, SQL and messy data, APIs and webhooks, backend services with roles and audit logging, containers and CI/CD with logging and alerting, and data pipelines. LLM application engineering then brings RAG, agents with function calling, evaluation, guardrails and cost control, followed by client discovery, pilot scoping and solution design, a module on demo craft, and a three-week capstone defended before a review panel, with handover documentation.",
    diff: "The lowest published starting fee in this list, INR 28,000, and teaching in both English and Telugu. Weekly communication drills and a demo-craft module sit beside the engineering, which suits learners whose gap is the client conversation.",
    keep: "INR 28,000 is a starting figure, with no tax stated. MCP, fine-tuning and Kubernetes are not named. The page marks its recent-placement package cards as a layout placeholder pending verified records, so those figures are not confirmed, and the 12,000+ placements figure is the institute's own claim.",
    spec: {
        best: "Learners who want an Ameerpet classroom batch taught in English and Telugu",
        duration: "120 days, 96 live hours",
        fee: "From INR 28,000, taxes not stated",
        placement: "Ongoing support after the course (institute's wording)",
    },
};

const CODEBEGUN = {
    title: "CodeBegun: Forward Deployed Engineer (FDE) & Applied AI Engineer, Madhapur",
    short: "CodeBegun",
    program: "Forward Deployed Engineer (FDE) & Applied AI Engineer",
    provider: "CodeBegun",
    page: { href: "https://www.codebegun.com/forward-deployed-ai-engineer", label: "codebegun.com" },
    duration: "24 weeks, live",
    fee: "Not published",
    total: "Not published",
    feeSort: null,
    classroom: "Yes, Madhapur centre",
    presence: "Madhapur (area-level address and a map link on the page): classroom, or online on the same curriculum",
    format: "Madhapur classroom or online; admission by test and interview",
    cert: "Not stated",
    placement: "Placement assistance; no job guarantee",
    placementCalled: "Placement assistance",
    placementWhat: "Resume and portfolio reviews, mock interviews and access to a hiring-company network",
    grid: [
        "Yes, RAG foundations, then advanced RAG",
        "Yes, MCP tools and policies; multi-agent design in LangGraph and CrewAI",
        "Partly, training and serving a small language model",
        "Yes, evaluation and monitoring; CI/CD deployment with rollback",
        "Partly, security and failure handling; guardrails not named",
        "Yes, basic system design early, architecture in later phases",
        "Partly, requirement discovery, PRDs and scope change; handover not named",
    ],
    rating: "No rating found",
    what: "Four phases over 24 weeks. Foundations (weeks 1 to 4): Python, Git, AI tooling, APIs, basic system design and problem framing. Core build (weeks 5 to 10): LLM workflows, context engineering, RAG, evaluation and PRDs. Deployment depth (weeks 11 to 16): advanced RAG, evaluation and monitoring, scale, security and failure handling, and consulting topics. Capstone (weeks 17 to 24): MCP tools and policies, multi-agent design with LangGraph and CrewAI, training and serving a small language model, production deployment with CI/CD and rollback, an engagement simulation and a live capstone demo.",
    diff: "Entry is selective: screening, an online proficiency test, then a technical and consulting interview. The output is concrete, with two full projects, five written case studies and a live capstone demo before a panel, and the syllabus covers MCP policies and small-model serving, which few local courses name.",
    keep: "No fee or certificate is stated, and the page gives only an area-level Madhapur address with a map link, so confirm the venue before you visit. Handover is not named among the client topics (requirement discovery, PRDs, design documents, stakeholder alignment and scope change), and guardrails are not named under security.",
    spec: {
        best: "Learners near Madhapur who are ready for a selective, 24-week program",
        duration: "24 weeks",
        fee: "Not published",
        placement: "Placement assistance; no job guarantee",
    },
};

const DATASCHOOL = {
    title: "The Data School: Forward Deployed Engineer (FDE) Course, KPHB",
    short: "The Data School",
    program: "Forward Deployed Engineer (FDE) Course in Hyderabad",
    provider: "The Data School",
    page: { href: "https://thedataschool.online/forward-deployed-engineer-course-in-hyderabad", label: "thedataschool.online" },
    duration: "Not stated",
    fee: "INR 35,000",
    total: "Page silent on taxes",
    feeSort: 35000,
    classroom: "Yes, KPHB Colony, Kukatpally",
    presence: "Above HDFC Bank, KPHB Colony Phase 2, Kukatpally: classroom, online or hybrid",
    format: "KPHB classroom, Monday to Saturday in two morning slots; online or hybrid too",
    cert: "Completion certificate (on the institute's main site)",
    placement: "None on the course page",
    placementCalled: "Not stated",
    placementWhat: "None on the course page; the institute's main site lists resume building, portfolio reviews, mock interviews and interview preparation, and says it does not guarantee jobs",
    grid: [
        "Yes, module 5: embeddings, vector search and RAG over customer documents",
        "Partly, tool calling, memory and human-in-the-loop; MCP not named",
        "Not stated",
        "Yes, Docker, cloud and CI/CD; monitoring of LLM and agent behaviour",
        "Partly, access control, data privacy and compliance basics; guardrails not named",
        "Partly, solution design and architecture diagrams in module 9",
        "Yes, discovery calls and scoping; handover documents and a capstone handover",
    ],
    rating: "No rating found",
    what: "Eleven modules and 66 topics, every one listed on the page: the FDE role, Python and Git, data integration and pipelines, backend APIs, LLM applications and RAG over customer documents with answer-quality checks, AI agents and workflow automation, Docker with cloud deployment and CI/CD, logging, observability, security and data privacy, customer discovery and solution design, communication and stakeholder management, and a capstone that takes a customer deployment through to a demo and handover.",
    diff: "A published classroom timetable (9:30 to 11:30 AM or 11:30 AM to 1:30 PM, Monday to Saturday) at a KPHB centre, a flat INR 35,000 fee, and a full topic list for every module. Communication and stakeholder management get a module of their own.",
    keep: "The course page states no duration, certificate or placement support; the certificate and career help appear only on the institute's main site. MCP and fine-tuning are not mentioned, guardrails are not named, and the page does not say whether tax is extra. Classroom slots are mornings only.",
    spec: {
        best: "Learners near KPHB who can attend morning classroom slots",
        duration: "Not stated",
        fee: "INR 35,000, taxes not stated",
        placement: "Not stated on the course page",
    },
};

const CODINGMASTERS = {
    title: "Coding Masters: Forward Deployed Engineer (FDE) Training, Ameerpet",
    short: "Coding Masters",
    program: "Forward Deployed Engineer (FDE) Training",
    provider: "Coding Masters",
    page: { href: "https://codingmasters.in/forward-deployed-engineer-training-hyderabad/", label: "codingmasters.in" },
    duration: "4 to 5 months",
    fee: "INR 50,000 + GST",
    total: "About INR 59,000 at 18% GST (the page gives no rate)",
    feeSort: 50000,
    classroom: "Yes, Ameerpet, weekday and weekend batches",
    presence: "Annapurna Block, Aditya Enclave, Ameerpet: classroom, or live online with recordings",
    format: "Ameerpet classroom or live online, weekday and weekend batches, with recordings",
    cert: "Coding Maasters certificate; no accrediting body named",
    placement: "Placement assistance; no job promise",
    placementCalled: "Placement assistance",
    placementWhat: "Resume and LinkedIn reviews, mock interviews, hiring partner referrals and 1:1 mentorship; the page says it does not promise a job",
    grid: [
        "Yes, a RAG and embeddings stage; vector search, BM25 and reranking in the tools list",
        "Partly, an agents and tool-calling stage; MCP in the tools list only",
        "Not stated",
        "Partly, Docker, CI/CD and cloud stages; LangSmith and OpenTelemetry in the tools list",
        "Partly, OWASP LLM security and guardrails in the tools list, not a stage",
        "Partly, a mock-interview topic only",
        "Partly, a customer communication stage; handover not named",
    ],
    rating: "No Google rating found; the institute's page claims 4.9/5",
    what: "Eleven stages over 4 to 5 months: Python, backend and REST APIs, PostgreSQL, data engineering, Docker and CI/CD, cloud deployment, LLMs and prompt engineering, RAG and embeddings, AI agents and tool calling, enterprise integration, and customer communication, adding up to 16 mini projects according to the page. A separate tools list adds vector search, BM25 and reranking, MCP, LangSmith and OpenTelemetry monitoring, and OWASP LLM security with guardrails and prompt-injection protection.",
    diff: "A base fee with its tax treatment stated, INR 50,000 + GST for the complete programme, which few local pages give, and Ameerpet classroom batches on both weekdays and weekends.",
    keep: "Security, MCP and monitoring sit in the tools list rather than in the syllabus stages, system design appears only as a mock-interview topic, and handover is not named. When we read the page it advertised a seasonal discount and said offers may change the fee, so confirm the final price on a call. The institute's pages differ on learner numbers (5,000+ on one, 2,00,000+ on another) and on the trainer's name.",
    spec: {
        best: "Learners near Ameerpet who want weekday or weekend classroom batches",
        duration: "4 to 5 months",
        fee: "INR 50,000 + GST (offers may change it)",
        placement: "Placement assistance; no job promise",
    },
};

const NARESHIT = {
    title: "NareshIT: Forward Deployed AI Engineer, Live Online from Ameerpet",
    short: "NareshIT",
    program: "Forward Deployed AI Engineer",
    provider: "NareshIT (Naresh i Technologies)",
    page: { href: "https://nareshit.com/courses/ai-forward-deployed-engineer-training", label: "nareshit.com" },
    duration: "4 months",
    fee: "INR 35,000 per batch",
    total: "Page silent on taxes",
    feeSort: 35000,
    classroom: "No; this course runs live online (branches in Ameerpet, KPHB and JNTU)",
    presence: "Ameerpet head office (Durga Bhavani Plaza) with KPHB and JNTU branches; the FDE batch itself runs live online",
    format: "Live online, run from the Ameerpet branch",
    cert: "Course completion certificate",
    placement: "Placement support",
    placementCalled: "Placement support",
    placementWhat: "Resume reviews, mock interviews and access to placement drives; the site header separately says 100% placement assistance",
    grid: [
        "Yes, module 5, production RAG",
        "Partly, agents for business workflows; MCP not named",
        "Not stated",
        "Yes, module 7, cloud deployment and operations",
        "Partly, securing AI and sensitive data; guardrails not named",
        "Not stated",
        "Partly, the engagement lifecycle from discovery to go-live; handover not named",
    ],
    rating: "4.4 on Google (7,787), Ameerpet head office, read 4 Dec 2026",
    what: "Nine modules and 44 topics over 4 months: the FDE role and engagement lifecycle, Python and SQL for client data, back ends and integrations, client-facing dashboards, production RAG, AI agents for business workflows, cloud deployment and operations, delivery and communication skills, and customer engagement projects. The description mentions FastAPI, React dashboards and Git, and deploying, monitoring and securing AI solutions. Only module 1 lists its topics on the page; the rest show a title and a topic count.",
    diff: "An established Ameerpet institute with three Hyderabad branches (Ameerpet, KPHB and JNTU), and the course page names its trainer, with 14 years of experience. Module 1 walks the engagement lifecycle from discovery to go-live, and a delivery and communication module follows the technical ones.",
    keep: "The course is listed as live online: although NareshIT teaches classroom batches at its branches, no classroom batch is shown for FDE. Topics for modules 2 to 9 are not listed, fine-tuning and system design are not stated, MCP, guardrails and handover are not named, and the page does not mention tax. A second NareshIT FDE page lays out a different, 16-week syllabus without a fee, so confirm which one you are joining.",
    spec: {
        best: "Learners who want a 4-month live online batch from an established Ameerpet institute",
        duration: "4 months",
        fee: "INR 35,000 per batch, taxes not stated",
        placement: "Placement support, with placement drives",
    },
};
const own = (pr, o) => ({ ...pr, ...o });

const LB_LOCAL = "Hyderabad learners take the coursework live online, can join optional classroom labs for project sessions at HITEC City, and can drop in at the KPHB centre, NSL Centrum Mall, for counselling.";

const PROGRAMS = numbered([
    own(LEARNBAY({ classroom: "Optional classroom labs at HITEC City (project sessions); coursework live online", presence: "Classroom lab at HUDA Techno Enclave, HITEC City; counselling at the KPHB centre, NSL Centrum Mall" }, LB_LOCAL), {
        duration: "400+ live hrs over 12 months",
        fee: "INR 1,59,000 plus GST",
        total: "INR 1,87,620 with GST",
        format: "Live online; weekday-evening or weekend slots",
        cert: "IIT Patna; Microsoft Azure AI; IBM GenAI; AI Co-Lab project certificate",
        placement: "Dedicated placement cell; assured interviews via 350+ hiring partners",
        placementCalled: "Dedicated placement cell",
        placementWhat: "Dedicated placement cell with assured job interviews through Learnbay's hiring network. 3 years of Career Desk support; an ATS-ready resume out of the AI Resume Lab; 5+ mock interviews (client simulation, system design, technical); referrals into 350+ hiring partners, unlimited in number",
        grid: ["Yes; full module, RAG evaluation part of it", "Yes; A2A, ACP and MCP", "Yes; QLoRA and LoRA", "Yes; AIOps, LLMOps and Kubernetes", "Yes; full module, DR and red-teaming inside", "Yes; full module", "Yes; full module, closing on a handover package"],
        rating: "SwitchUp 4.69 (101), Course Report 4.5 (165), Google 4.7 (2,599)",
        what: "Across 12 months (4 terms) run twelve modules, taught live by instructors for 400+ hours. Think of them as three layers. Layer one, the groundwork: what an FDE does, scoping GenAI use cases without code, then the engineering basics (FastAPI, SQL and NoSQL, auth, integration patterns and Git) and full-stack work in Next.js, React and TypeScript, tested against a testing pyramid. Layer two, the AI: LLM engineering on Azure OpenAI with LoRA and QLoRA fine-tuning; enterprise RAG that respects permissions and is measured by RAG evaluation; agents in AutoGen, LangGraph and CrewAI that communicate over ACP, A2A and MCP, plus voice and AWS Bedrock. Layer three, production and the client: LLMOps and AIOps on Kubernetes, Terraform, GitOps and the cloud; one full module for security, reliability, testing and disaster recovery; one for enterprise architecture with AI system design; and a full FDE client delivery module, where you run discovery to scope the work, build prototypes in days, deliver inside the client's environment and hand it over. You finish in one of the three specialisations set out earlier in this guide, and the capstone goes up at Demo Day. Beside the core sit a Python bridge and an optional DSA track.",
        diff: `Here the client half is marked, not merely taught. The Client Pilot project has you running stakeholder discovery, writing your own SOW, demoing a prototype 48 hours later and handing over SLAs and runbooks. Demo Day then scores the capstone on the business outcome, the demo, engineering quality, client handling, and security and reliability. Behind it: 80+ guided projects over four terms, 8 of them capstone and client-scenario projects set up as client engagements (a need, a deliverable, a toolset), a capstone from one of 5 industries, and 350+ project hours for each learner. Also included are Bring Your Own Project, work with AI startups via AI Co-Lab, and the 3-year Flexi Pass. ${LB_LOCAL}`,
        keep: "Entry assumes you write code in an IT job today; it does not assume any AI or ML. If Python is not your language (Java, Go, C# or JavaScript are), a Python bridge of 4 weeks comes first. Classes fall on weekday evenings or at weekends right through the 12 months, so a full-time job can continue, and the Flexi Pass stretches to 3 years if you need to go slower.",
        spec: {
            best: "Hands-on coders already in IT: backend, software, full-stack, data, cloud or platform engineers",
            duration: "12 months; 400+ hours live",
            fee: "INR 1,59,000, then 18% GST; EMI at no cost for 6, 9 or 12 months",
            placement: "Dedicated placement cell with assured job interviews, career help for 3 years, 5+ mock interviews, unlimited referrals into 350+ hiring partners",
        },
    }),
    IITH,
    CLOUDSOFT,
    DIGITMG,
    FDEMASTERS,
    QUALITYTHOUGHT,
    NEXSON,
    NEXTIT,
    CODEBEGUN,
    DATASCHOOL,
    CODINGMASTERS,
    NARESHIT,
]);

const N = PROGRAMS.length;
const LB = PROGRAMS[0];
const byShort = (s) => PROGRAMS.find((pr) => pr.short === s);
/** discovery and handover both taught by name (the grid's last column starts "Yes") */
const CLIENT = PROGRAMS.filter((pr) => pr.grid[6].startsWith("Yes")).length;
/** a centre or classroom in Hyderabad you can walk into ("Yes" for Hyderabad access in CRITERIA; checked below) */
const LOCAL = 9;
/** the national online programs in the table (all of them: none has a Hyderabad campus or classroom) */
const NAT = NATIONAL.length;

/* ---------- this blog's own tables, built from PROGRAMS (own headings, captions and column order) ---------- */

const glanceTable = {
    type: "table",
    head: ["#", "Provider", "Program", "Fee as listed", "Length", "Classroom in Hyderabad?", "Placement offer", "Certificate from"],
    rows: PROGRAMS.map((pr, i) => [String(i + 1), pr.provider, pr.program, pr.fee, pr.duration, pr.classroom, pr.placement, pr.cert]),
    highlight: [0],
};

/* client, 8 Dec 2026: depth per skill instead of Yes or Partly; the client column stays first */
const skillsGrid = depthGrid(PROGRAMS, "The client column comes first. Each cell is graded from the module list a program published, read on 8 Dec 2026; where a skill appears only in a tools list, it counts as named, not taught.", [6, 0, 1, 2, 3, 4, 5]);

const careerTable = {
    type: "table",
    head: ["Program", "What the page includes", "Label it uses"],
    rows: PROGRAMS.map((pr) => [pr.short, pr.placementWhat, pr.placementCalled]),
    highlight: [0],
    caption: `Copied from each official program page on ${READ}: the services listed, then the name the provider gives them.`,
};

const ratingTable = {
    type: "table",
    head: ["Provider", "Ratings found, with review counts"],
    rows: PROGRAMS.map((pr) => [pr.provider, pr.rating]),
    highlight: [0],
    caption: `Collected on ${DATE} from Google, Course Report, Trustpilot and SwitchUp, and kept as read that day where a Hyderabad institute's rating could not be re-read on 8 December 2026; a score an institute shows only on its own page is labelled as such. The number in brackets is how many reviews sit behind each score.`,
};

const accessTable = {
    type: "table",
    head: ["Provider", "How classes run", "Presence in Hyderabad"],
    rows: PROGRAMS.map((pr) => [pr.short, pr.format, pr.presence]),
    highlight: [0],
};

/* ---------- this blog's own versions of the kit's shared blocks (same facts, own words) ---------- */

const backgroundTable = {
    type: "table",
    head: ["If you work as", "Add these first", "Already in your kit"],
    rows: [
        ["Backend or full-stack engineer", "Evaluation, agents and RAG; cost control and deployment after that", "Integration work, services and APIs"],
        ["Data engineer or analyst", "LLM engineering, agents and scoping work with clients", "SQL, pipelines and untidy client data"],
        ["Cloud, DevOps or SRE engineer", "Retrieval, LLM applications and guardrails", "Security, monitoring and deployment"],
        ["Solutions or support engineer", "System design, AI engineering depth and Python fit for production", "Handover and conversations with clients"],
        ["Fresher", "Programming and engineering basics, then an FDE track after you land a job", "The fundamentals, nothing more yet"],
    ],
};

const tracks = {
    type: "ul",
    items: [
        "<strong>Software and SaaS.</strong> Copilots embedded in products, agents that help developers, automated support, and AI that serves many tenants.",
        "<strong>Data and Analytics.</strong> Agents that work over data, BI you can hold a conversation with, semantic layers, and SQL generated from plain text.",
        "<strong>Cloud and Enterprise.</strong> Landing zones, AI that runs privately or air-gapped, and the modernisation of legacy systems.",
    ],
};

const syllabusPdf = {
    type: "report",
    kind: "PDF",
    title: "Download the module-by-module Learnbay FDE syllabus",
    text: "The full module list as a PDF: client delivery, each of the three specialisations, and the capstones set in industry.",
    cta: "Download syllabus",
};

const engagement = {
    type: "checklist",
    twoCol: false,
    items: [
        { title: "Scope.", html: "Hear the problem out in discovery with business users, untangle it, and come back with an AI solution that has been costed.", cross: false },
        { title: "Build.", html: "Make retrieval, agents and integrations work against whatever data and systems the client has.", cross: false },
        { title: "Deploy.", html: "Pass security review, reach production, and stay monitored and inside the budget.", cross: false },
        { title: "Hand over.", html: "Train the people who will own it, write their runbooks, and put a number on the business impact.", cross: false },
    ],
};

const roleTable = {
    type: "table",
    head: ["Program", "Who it suits", "Length"],
    rows: [
        ["Forward Deployed AI Engineer Program", "IT professionals moving into AI delivery for clients", "12 months"],
        ["GenAI and Agentic AI Master Program", "Working professionals with 1+ years in IT", "9 months"],
        ["SDE Master Program, GenAI and Agentic AI", "Software developers and SDEs", "7 to 8 months"],
        ["GenAI and Agentic AI for Cloud and DevOps", "Cloud, DevOps and SRE engineers", "7 to 8 months"],
        ["GenAI and Agentic AI for Managers and Leaders", "Managers and team leads", "6 to 7 months"],
    ],
    highlight: [0],
};

const compareCta = {
    ...COMPARE_CTA,
    title: "Is a university-branded FDE program on your shortlist?",
    text: "One call with a counsellor puts it beside Learnbay, module by module: fees and EMI, placement support, client projects and the syllabus itself.",
    points: ["Modules compared one by one", "Fees and EMI, next to each other", "Placement support, side by side"],
};

const emiCta = {
    ...EMI_CTA,
    title: "Is the fee what is holding your shortlist back?",
    text: "Learnbay's FDE fee is INR 1,59,000 plus 18% GST, and no-cost EMI runs over 6, 9 or 12 months. A quick call gets you the exact fee and your EMI plan.",
    // no batch mentions in the blogs (client rule): the kit's "Batch dates" point is swapped out here
    points: ["No-cost EMI", "Fee broken down line by line", "6, 9 or 12 month plans"],
};

const skillGapCta = {
    ...SKILLGAP_CTA("Which review sounds most like your current skills?"),
    text: "Ten minutes, one online test, and a clear read of your AI skills set against the FDE role.",
};

/** the kit's program lineup (cards, pills, stat labels) with this blog's own copy; names, links, certification and
 *  meta lines unchanged, and the fee range and discovery count still computed by the kit */
const CARD_COPY = {
    [PROGRAM_PAGE]: {
        pitch: "For the engineer who designs enterprise AI and then deploys it",
        points: ["Enterprise AI, agentic engineering and advanced RAG.", "Tracks: Software & SaaS, Cloud, or Data & Analytics.", "DSA, optional, for product-company interview rounds."],
    },
    "/genai-and-agentic-ai-master-program": {
        pitch: "For engineers whose job is building GenAI and agentic AI systems",
        points: ["Role tracks: Data Analyst, Cloud & DevOps or SDE.", "BFSI, retail or manufacturing as domain electives.", "Live project work, beside a two-month block of domain electives."],
    },
    "/cloud-and-devops/ai-powered-cloud-devops-masters-certification": {
        pitch: "For engineers running and building AI infrastructure at scale",
        points: ["Specialisation by role, across DevOps and cloud.", "Infrastructure, pipelines, cost and reliability at scale.", "Track to IBM and Microsoft certification."],
    },
    "/artificial-intelligence/sde-master-program-genai-agentic-ai": {
        pitch: "For developers bringing GenAI and agents into their existing stack",
        points: ["GenAI, wired into the stack you work in today.", "Agents that run autonomously, built by you.", "DSA plus system design, tuned for top SDE roles."],
    },
};
const STAT_LABELS = ["Range of published fees (INR)", "Scoring criteria used", "Syllabus skills checked", "Name both discovery and handover"];
const programCards = ((b) => b.type === "lineup"
    ? {
        ...b,
        pills: [`${N} programs side by side`, "Seven-criteria scorecard"],
        cards: b.cards.map((c) => ({ ...c, ...CARD_COPY[c.href] })),
        stats: b.stats.map((s, i) => ({ ...s, label: STAT_LABELS[i] ?? s.label })),
    }
    : b)(lineup(PROGRAMS, CLIENT));

const videoBlock = { ...VIDEO, caption: "Learnbay's video walk-through of FDE courses in India, including who each one does not suit." };

/* ---------- headings used by the jump links, facts and interlinks ---------- */

const H_READY = "Fee Against Job Readiness Across the Hyderabad Programs";
const H_SYLLABUS = `Seven Skills Across ${N} Syllabi: Build, Deploy and Client Work`;
const H_PLACEMENT = "FDE Courses in Hyderabad with Placement: Reading the Fine Print";
const H_MARKET = "Hyderabad's FDE Hiring Picture for 2027: GCCs, Banks and Named Roles";
const H_SALARY = "FDE Pay in Hyderabad: Reading the 2026 Salary Data";
const H_LOCAL = "Commute or Log In? How Hyderabad FDE Learners Can Study";
const H_METHOD = "Our Scoring Method: Seven Criteria, Official Pages Only";

/* ---------- blocks ---------- */

const intro = [
    h2(`Hyderabad's FDE Shortlist: What ${N} Syllabi Revealed`, "What we found"),
    p(`Hyderabad already holds 14% of India's Forward Deployed Engineer talent, second to Bengaluru alone, per an FDE Academy study that ${ext(AIM_TALENT, "Analytics India Magazine")} reported. The national demand curve is steeper still: FDE postings grew almost 19-fold in the year to June 2026, going by Indeed numbers in ${ext(AIM_POSTINGS, "Analytics India Magazine")}.`),
    p("Training supply has chased that curve. IIT Hyderabad put out its own FDE practitioner program in November 2026, while an Ameerpet search for FDE classes now throws up a page of institutes, several of them listings you could swap for one another."),
    p(`So this guide reviews only what you can join in Hyderabad: Learnbay, IIT Hyderabad's practitioner course and ten institutes with a Hyderabad address and an FDE course page, most of them in Ameerpet, Kukatpally and Madhapur. The ${NAT} national online programs get one short table further down, linked to their full reviews in our India comparison.`),
    p("So skip the generic question. Ask instead which course rehearses what FDE interviewers probe for: framing a client's problem, deploying AI into that client's systems, and handing it over cleanly."),
    // what an FDE is, in one answer (FDE ranking plan, 4 Dec 2026)
    { type: "note", html: "<p><strong>The role in brief:</strong> forward deployed engineers carry an AI product from a client conversation to production. They map the client's workflow, connect models to its data and apps, deploy inside its cloud and leave its team able to own the result. Read <a href=\"/blogs/what-is-a-forward-deployed-engineer\">our full explainer on the FDE role</a>.</p>" },
];

const overview = {
    type: "overview",
    title: "Honest Overview",
    sub: `The headline findings from ${N} published syllabi, before the detail.`,
    featured: {
        need: "Best fit for people with a day job",
        name: "Learnbay Forward Deployed AI Engineer Program",
        why: "The only single track here that takes you through build, deploy, secure and hand over, with client work scored as projects. Teaching is live online, with optional classroom labs at HITEC City and counselling visits at the KPHB centre.",
        href: `#${reviewId(LB)}`,
        facts: ["12 months, 400+ live hours", "Live online; optional labs at HITEC City", "EMI at no cost: 6, 9 or 12 months"],
        logos: [
            { src: `${ASSET}/images/figma/partner-iit-patna.webp`, alt: "IIT Patna Vishlesan I-Hub Foundation", width: 235, height: 68 },
            { src: `${ASSET}/images/figma/partner-ibm.webp`, alt: "IBM", width: 181, height: 68 },
            { src: `${ASSET}/images/figma/partner-microsoft.webp`, alt: "Microsoft", width: 306, height: 68 },
        ],
        cta: "Book Live Demo Session",
    },
    picks: [
        {
            need: "If the IIT Hyderabad name matters most",
            name: "IIT Hyderabad AI Launchpad",
            why: "72 live hours online across 13 weeks, with optional immersion days at Kandi. It aims at engineers with about 2 to 5 years of experience; no fee or career support is published.",
            href: `#${reviewId(byShort("IIT Hyderabad"))}`,
        },
        {
            need: "If you want an Ameerpet classroom and a published fee",
            name: "Cloud Soft Solutions FDE PRO",
            why: "12 weeks and 120+ live hours beside Ameerpet Metro, or live online, for INR 30,000 (taxes not stated), with a Customer Engagement Lab every week.",
            href: `#${reviewId(byShort("Cloud Soft Solutions"))}`,
        },
    ],
    found: [
        "An FDE's job is getting AI to work inside someone else's systems, so the client modules are the real dividing line.",
        `Only ${CLIENT} of ${N} syllabi name discovery and handover together.`,
        "Scores rest on module lists as published, not on what a landing page claims.",
    ],
    foot: `Joining from Hyderabad? ${a(CITY, "Learnbay's Hyderabad FDE page")} lists fees, EMI and the KPHB centre.`,
};

const roi = {
    type: "roiForm",
    eyebrow: "Forward Deployed Engineer · Salary & ROI",
    title: "Forward Deployed Engineer pay in Hyderabad: where would you land?",
    stats: [
        { value: "₹22-26 LPA", label: "Total pay reported on Glassdoor by Hyderabad FDEs with 1-3 years' experience" },
        { value: "19x", label: "Increase in FDE postings across India in twelve months" },
    ],
    source: { text: "Glassdoor and Indeed data, via Analytics India Magazine (Oct 2026)", href: `#${slug(H_SALARY)}` },
};

const sideBySide = [
    h2(`Best FDE Courses in Hyderabad 2027: ${N} Programs at a Glance`, `Top ${N} compared`),
    quick("Learnbay, rated 4.7 by learners on Google, takes rank one: a single track spanning build, deploy, secure and hand over, the largest count of published live hours, and client work graded as projects. Want IIT Hyderabad instead? Its AI Launchpad course runs 13 weeks with 72 live hours for engineers with a few years behind them, and describes no career support. Want a classroom? Cloud Soft Solutions, Quality Thought, Nexson IT Academy, Next IT Career and Coding Masters teach in Ameerpet, FDE Masters and The Data School in Kukatpally, and CodeBegun in Madhapur."),
    glanceTable,
    { type: "note", html: `<p><strong>How we scored:</strong> seven criteria, running from client work to Hyderabad access, applied to each official page as published on ${READ}. <a href="#${slug(H_METHOD)}">Method in full</a>.</p>` },
    h3(H_READY),
    p("Ameerpet and Kukatpally fees vary widely, and the cheapest course is only a saving if it gets you hired. This chart sets each program's fee order (lowest on the left, highest on the right, no figures) against a job readiness score out of 10: depth across the seven FDE skills, live teaching time, graded client practice and career support."),
    ...readinessCharts(PROGRAMS, {
        title: "Hyderabad FDE programs: fee order against job readiness",
        caption: "IIT Hyderabad, Nexson IT Academy, CodeBegun and Quality Thought publish no FDE fee, so they sit in the right-hand lane. Next IT Career's fee is a starting figure, FDE Masters' depends on the track and on classroom or online, and Coding Masters advertised a seasonal discount when we read its page, so confirm every fee on a call. Scores are worked out from each official page, read on 8 Dec 2026.",
    }),
    p("Learnbay is the only Hyderabad option at 10 of 10: full depth in all seven skills, 400+ live hours, client work graded in the Client Pilot and at Demo Day, and a dedicated placement cell with assured job interviews. FDE Masters, Quality Thought and 360DigiTMG form the next group, each strong in RAG, deployment and security; Coding Masters and NareshIT sit lowest because their pages name most advanced topics only in a tools list or a module title."),
    {
        type: "topPick",
        badge: "Top Rated by Learners · #1 for 2027",
        title: "Learnbay Forward Deployed AI Engineer Program",
        html: "Aimed at <strong>IT professionals with 1+ years in the industry</strong> who plan to take AI through scoping, building, deployment and handover inside a client's systems, taught live, with graded client projects and placement support.",
        points: ["Build, deploy, secure, hand over: one track", "Weekday or weekend live classes", "Optional classroom labs at HITEC City", "80+ guided projects, plus AI Co-Lab", "Dedicated placement cell, assured interviews"],
        primary: "Book Live Demo Session",
        secondary: { label: "Hyderabad FDE Fees & KPHB Centre", href: CITY },
        rating: "4.7 on Google · 2,599 reviews",
        download: "Download syllabus",
    },
];

const syllabus = [
    h2(H_SYLLABUS, "Syllabus compared"),
    quick(`Only Learnbay reaches full depth in all seven skills. 360DigiTMG comes closest with six (all but system design), Cloud Soft Solutions has five. Discovery and handover are named in ${CLIENT} of ${N} syllabi, and fine-tuning reaches full depth only at Learnbay and 360DigiTMG.`),
    p("Brochures blur the difference; this grid does not. The client column comes first, because that is precisely where a real FDE course parts ways with a relabelled GenAI course; the build and production columns follow it. Every cell grades a published module list: full depth, intermediate or beginner level, or not taught."),
    skillsGrid,
    p("What the grid shows, in three points:"),
    p(`<strong>The client column splits the field.</strong> ${CLIENT} programs name both discovery and handover: Learnbay, IIT Hyderabad, Cloud Soft Solutions, 360DigiTMG, Quality Thought, Nexson IT Academy, Next IT Career and The Data School. Four stop short of naming handover: FDE Masters (discovery, scoping, UAT and adoption, then a two-week live client deployment), CodeBegun (requirement discovery, PRDs and scope change), NareshIT (an engagement lifecycle from discovery to go-live) and Coding Masters (a customer communication stage). Grading is the next filter: 360DigiTMG grades a client deployment, Quality Thought and Next IT Career have the capstone defended live, Nexson assesses a three-week client capstone, IIT Hyderabad says its capstone is assessed, and Learnbay grades the client half in the Client Pilot and at Demo Day.`),
    p("<strong>System design is thin almost everywhere.</strong> Three programs reach full depth: Learnbay, with a full module on enterprise architecture and AI system design; Cloud Soft Solutions, which gives week 12 to solution architecture (requirements, HLDs, LLDs and trade-offs); and Nexson IT Academy, which spends month 6 on architecture and system design practice. CodeBegun starts basic system design in its first phase. IIT Hyderabad reaches it through scaling and capacity engineering, Quality Thought through scoping and the capstone, Next IT Career and The Data School through solution design documents, and FDE Masters and Coding Masters only as a mock-interview topic. 360DigiTMG keeps architecture inside the solution documents of other modules, and NareshIT names only a solution design document."),
    p("<strong>Fine-tuning, mostly a footnote.</strong> Two programs teach it as a block: Learnbay (LoRA and QLoRA) and 360DigiTMG (LoRA and QLoRA for private deployments). IIT Hyderabad sets it against RAG in one session, Cloud Soft Solutions offers LoRA and PEFT as one option in week 5, and CodeBegun trains and serves a small language model. FDE Masters excludes it in its FAQ, and the other six do not name it."),
    { type: "note", html: "<p><strong>Quick tip:</strong> One question for every provider: “Show me the module where I run discovery with a client and hand the system to their team, and tell me how it is marked.” A lecture for an answer means the course ends at the demo.</p>" },
    syllabusPdf,
];

/* ---------- teaching time (client, 8 Dec 2026: decode the hours for learners; facts in fde-hours.ts) ---------- */
const teaching = teachingTime(PROGRAMS, {
    heading: "How Many Hours Does Each Hyderabad Program Actually Teach?",
    quickHtml: "Learnbay teaches 400+ hours live. The highest local figure is FDE Masters' Career program, about 160-184 taught hours by its timetable (it states about 180), then Cloud Soft and Quality Thought at about 120, Next IT Career at 96 and IIT Hyderabad at 72, half of it lab. Nexson, CodeBegun, The Data School, Coding Masters and NareshIT publish no live total.",
    after: [
        p("Hyderabad has the widest spread of timetables in this series, and the headline numbers need reading closely. FDE Masters' 200 lab hours are practice you do yourself, not teaching, and 360DigiTMG's 250 hours include about 178 of self-study. Nexson's 3 hours a day, six days a week, and The Data School's morning slots suit learners who are not in an office job. Learnbay's 400+ hours are all taught live, in evening or weekend slots built around a working week, with 350+ hours of project work on top."),
        p(`The ${a(`${INDIA_BLOG}#six-ways-to-read-an-hours-claim`, "six checks in our India guide")} help you test any Ameerpet or Kukatpally hours claim before you pay.`),
    ],
});

const placement = [
    h2(H_PLACEMENT, "Placement compared"),
    quick(`Learnbay alone runs a dedicated placement cell with assured job interviews and sizes its hiring network: referrals through 350+ partners. IIT Hyderabad and 360DigiTMG describe no placement service, Quality Thought's FDE site says it does not promise a job, and no program among the ${N} publishes a job guarantee.`),
    p("“Placement” means something different on every page here. The table records only what each official page lists."),
    careerTable,
    p("Two takeaways."),
    p("<strong>Mock interviews and resume reviews are table stakes.</strong> Nearly every Hyderabad institute lists them. Cloud Soft Solutions layers on portfolio review and mock rounds on customer scenarios, with a 5,500+ placed alumni figure that counts every program it runs, not just FDE. FDE Masters adds a demo day before an employer council, Nexson IT Academy and Coding Masters add hiring partner referrals, NareshIT adds placement drives, and Next IT Career claims 12,000+ placements while marking its recent-placement cards as placeholders. Learnbay layers on 5+ mock interviews shaped around FDE rounds (client discovery, deployment and AI system design) plus interview calls via 350+ hiring partners."),
    p("<strong>At four, the course page offers nothing.</strong> IIT Hyderabad's page has no placement or career wording; 360DigiTMG lists target roles but no service, though its higher plan adds an apprenticeship; Quality Thought's FDE site lists no service and says it does not promise a job, while a separate Quality Thought page mentions 100% Placement Support; and The Data School's course page is silent, with resume and interview help listed only on its main site."),
    {
        type: "demoCta",
        title: "Walk through Learnbay's placement process live",
        text: "Book a demo; a counsellor then walks through the FDE mock interview rounds, how referrals work and the 350+ partner network.",
        cta: "Book a Demo Session",
        formLocation: "blog_placement",
    },
];

const byBackground = [
    h2("Matching a Program to Your Background in Hyderabad", "By background"),
    quick("Backend, data, cloud and support engineers start closest, since each already does a share of the FDE job. Choose the course that covers the share you lack, and a specialisation pointed at the clients you want."),
    p("Consider two people in the same Gachibowli banking GCC. The data engineer already lives in SQL, messy data and access rules, and lacks LLM engineering, agents and practice running discovery calls. The support engineer two desks away has the client side covered and lacks production engineering depth."),
    backgroundTable,
    p("<strong>Where Learnbay's track splits.</strong> Its FDE program ends in one of three specialisations, so the final phase fits the clients you intend to work with:"),
    tracks,
    p("Specialisation tracks inside an FDE program are not offered by any other program here. FDE Masters splits its learners by experience instead (an 18-week Career track and a 10-week Advanced track), and the other Hyderabad institutes run one syllabus for everyone."),
    p(`<strong>New to coding?</strong> The Learnbay program reviewed here asks for IT experience. Its separate 10-month ${a("/artificial-intelligence/forward-deployed-engineer-course-fde-career-transition", "FDE Career Transition Program")} starts with Python from zero, then moves into the FDE track.`),
    {
        type: "band",
        label: "LEARNBAY · FORWARD DEPLOYED AI ENGINEER PROGRAM",
        title: "Discover, deploy, hand over,",
        accent: "live online, wherever you are in Hyderabad.",
        text: "Made for anyone with 1+ years in IT who wants to take AI beyond the demo, into production on a client's systems, without leaving the current job.",
        tags: [
            "400+ live hours with instructors across 12 months",
            "Enterprise RAG, MCP and A2A agents, LLMOps with AIOps",
            "Graded client delivery module: discovery, prototype, handover",
            "Three specialisations: Cloud & Enterprise, Data & Analytics, Software & SaaS",
            "Certified by IIT Patna, IBM and Microsoft; optional classroom labs at HITEC City",
        ],
        links: [{ label: "Forward Deployed Engineer Program details", href: PROGRAM_PAGE }],
        buttons: ["Book Live Demo Session"],
        stats: [
            { value: "12 months", label: "400+ live hours" },
            { value: "80+", label: "guided projects" },
            { value: "₹1,59,000", label: "+ 18% GST, No Cost EMI" },
        ],
    },
];

/** the kit's review labels and spec keys, in this blog's own words */
const REVIEW_LABELS = [
    ["<strong>What is actually in it.</strong>", "<strong>Syllabus, in brief.</strong>"],
    ["<strong>The part that differentiates it.</strong>", "<strong>Where it stands apart.</strong>"],
    ["<strong>Keep in mind.</strong>", "<strong>Check before you enrol.</strong>"],
];
const SPEC_KEYS = { "Best for": "Who it suits", Duration: "Length" };

const reviewBlocks = reviews(PROGRAMS, `Forward Deployed Engineer Courses in Hyderabad: All ${N} Reviewed`, {
    takeaways: [
        "Every part of the FDE job, one track: enterprise RAG and fine-tuning, A2A and MCP agents, AIOps and LLMOps deployment, security, system design, client delivery.",
        "Client work is scored: discovery before a stakeholder panel, a 48-hour prototype sprint, a pilot handover package.",
        "The most published live hours in this list (400+, instructor-led), with 80+ guided projects and AI Co-Lab work alongside AI startups.",
        "Three specialisations, so your last phase targets the clients you want.",
        "IIT Patna, IBM and Microsoft certify it; classes are live online, with optional classroom labs at HITEC City and counselling visits at KPHB.",
    ],
    afterFirst: {
        type: "cityCta",
        title: "Joining from Hyderabad?",
        text: "This program's Hyderabad page carries fees, EMI and class timings, along with the HITEC City classroom lab and the KPHB centre where counsellors meet you in person.",
        points: ["Weekday or weekend live online classes", "Optional classroom labs at HITEC City", "EMI at no cost: 6, 9 or 12 months"],
        href: CITY,
        cta: "Hyderabad fees, KPHB centre & demo",
    },
    afterThird: compareCta,
    afterSixth: skillGapCta,
    afterLast: emiCta,
}).map((b) => {
    if (b.type === "h2")
        return { ...b, toc: `All ${N} reviewed` };
    if (b.type === "note" && b.html.includes("Each review covers"))
        return quick("Every review below runs the same way: the syllabus in brief, where the program stands apart, and what to check before you enrol.");
    if (b.type === "chips")
        return { ...b, label: "Skip to a program" };
    if (b.type === "takeaways")
        return { ...b, title: "Why Learnbay tops this Hyderabad list" };
    if (b.type === "p")
        return { ...b, html: REVIEW_LABELS.reduce((h, [from, to]) => h.replace(from, to), b.html) };
    if (b.type === "spec")
        return { ...b, items: b.items.map((it) => ({ ...it, k: SPEC_KEYS[it.k] ?? it.k })) };
    return b;
});

const market = [
    h2(H_MARKET, "Hyderabad FDE job market"),
    quick("Roughly 515 GCCs, 14% of India's FDE talent (only Bengaluru has more), and more than half of the country's new banking and insurance GCCs: that is Hyderabad today. The pilots exist; engineers who can push one into regulated production are scarce."),
    p("Four numbers set the scene:"),
    {
        type: "stats",
        cols: 2,
        items: [
            {
                value: "515",
                text: "GCCs operating in Hyderabad as of March 2026: about 20% of India's total, employing over 3 lakh people.",
                source: `FICCI-Anarock, via ${ext(GCC_HYD, "People Matters")}, Sep 2026`,
            },
            {
                value: "14%",
                text: "of India's FDE talent sits in Hyderabad; Bengaluru leads with 34%.",
                source: `FDE Academy study, via ${ext(AIM_TALENT, "Analytics India Magazine")}, Nov 2026`,
            },
            {
                value: "151",
                text: "FDE listings on Naukri for Hyderabad as of 4 December 2026.",
                source: ext(NAUKRI_HYD, "Naukri"),
            },
            {
                value: "50%+",
                text: "of new BFSI GCCs in India have chosen Hyderabad, according to Nasscom's GCC Landscape Report 2026.",
                source: `${ext(GCC_BFSI, "Deccan Chronicle")}, Jul 2026`,
            },
        ],
    },
    p(`The demand now has job titles attached. Johnson & Johnson posted a pair of Manager, Forward Deployed Engineer openings in Hyderabad on 20 November 2026 (J&J careers). Workato's AI Collaboration Hub opened in HITEC City in July 2026, set up to co-create enterprise AI with customers and partners (${ext(WORKATO, "Workato")}). IIT Hyderabad then hosted an FDE Summit on 28 November that drew 170+ practitioners, students and engineers (${ext(HANS_SUMMIT, "The Hans India")}).`),
    p(`Post-training roles, from Forward Deployed Engineer through AI Solutions Architect, are on our page of ${a(`${CITY}#Job`, "FDE roles hiring in Hyderabad")}.`),
    h3("Scope, Build, Deploy, Hand Over: An FDE Engagement in Four Steps"),
    p("Picture the FDE as the engineer who goes to the client and gets an AI system running in that client's reality: its data, its security reviews, its users. The work tends to follow four stages:"),
    engagement,
    p("Most AI courses stop at stage two. A real FDE course teaches all four, and checking for that alone shortens most lists of the <strong>best FDE courses in Hyderabad</strong> considerably."),
    {
        type: "skillGapCta",
        title: "Unsure which stage you would struggle with?",
        text: "A short 10-minute online test measures your AI skills against what the FDE role demands.",
        cta: "Check Your AI Skill Gap",
    },
];

/**
 * The 7 criteria (the Bangalore blog's scorecard), with "Hyderabad access" in place of "Bangalore access": a centre,
 * campus or classroom in Hyderabad you can visit. Every cell is read off this article's own tables (Hyderabad programs
 * re-checked 8 Dec 2026). Client work: the "Discovery + handover" cell. Build depth: RAG, agents + MCP and fine-tuning
 * all "Yes". Production depth: deploy + monitor, security and system design all "Yes". Live teaching: the format and
 * hours. Hyderabad access: a centre or classroom in the city you can walk into ("Partly" for optional campus days or
 * optional hybrid attendance, or branches with no FDE classroom). Fee transparency: an INR fee with taxes stated.
 * Placement support: the placement table.
 */
const CRITERIA_HEAD = ["Program", "Client work", "Build depth", "Production depth", "Live teaching", "Hyderabad access", "Fee transparency", "Placement support"];
const CRITERIA = {
    "Learnbay + IIT Patna + IBM": ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
    // fine-tuning a comparison; no module named system design; optional Kandi campus days only; no fee; no career support described
    "IIT Hyderabad AI Launchpad": ["Yes", "Partly", "Partly", "Yes", "Partly", "No", "Not stated"],
    // fine-tuning one option in week 5; fee published, taxes not stated
    "Cloud Soft Solutions": ["Yes", "Partly", "Yes", "Yes", "Yes", "Partly", "Yes"],
    // system design not named; 72+ of 250 hours live; Madhapur attendance optional; fee + GST; no placement wording
    "360DigiTMG": ["Yes", "Yes", "Partly", "Partly", "Partly", "Yes", "Not stated"],
    // handover not named; fine-tuning excluded; system design not a module; GST not stated
    "FDE Masters (Brolly Group)": ["Partly", "Partly", "Partly", "Yes", "Yes", "Partly", "Yes"],
    // fine-tuning not named; architecture inside scoping only; no fee on the FDE site (INR 2,00,000 on a separate page); no service on the FDE site
    "Quality Thought": ["Yes", "Partly", "Partly", "Yes", "Yes", "Partly", "Not stated"],
    // MCP and fine-tuning not named; security basics only; no fee published
    "Nexson IT Academy": ["Yes", "Partly", "Partly", "Yes", "Yes", "No", "Yes"],
    // MCP and fine-tuning not named; guardrails and solution design only; "from" fee, taxes not stated
    "Next IT Career": ["Yes", "Partly", "Partly", "Yes", "Yes", "Partly", "Yes"],
    // handover not named; fine-tuning as SLM training only; guardrails not named; no fee published
    CodeBegun: ["Partly", "Partly", "Partly", "Yes", "Yes", "No", "Yes"],
    // MCP and fine-tuning not named; guardrails not named; taxes not stated; career help only on the main site
    "The Data School": ["Yes", "Partly", "Partly", "Yes", "Yes", "Partly", "Partly"],
    // handover not named; MCP and security in the tools list only; fee + GST stated
    "Coding Masters": ["Partly", "Partly", "Partly", "Yes", "Yes", "Yes", "Yes"],
    // handover not named; fine-tuning and system design not stated; live online only despite three branches; taxes not stated
    "NareshIT (Naresh i Technologies)": ["Partly", "Partly", "Partly", "Yes", "Partly", "Partly", "Yes"],
};

/** the scorecard's column order on this page: Program, Client work, Hyderabad access, Live teaching, Build depth,
 *  Production depth, Placement support, Fee transparency (the CRITERIA rows above stay in CRITERIA_HEAD order) */
const SCORE_ORDER = [0, 1, 5, 4, 2, 3, 7, 6];
/** the most criteria any program other than Learnbay fully meets */
const NEXT_BEST = Math.max(...Object.entries(CRITERIA).filter(([k]) => k !== LB.provider).map(([, r]) => r.filter((c) => c === "Yes").length));

const scorecard = criteriaTable(PROGRAMS, CRITERIA_HEAD, CRITERIA, READ).map((b) => {
    if (b.type === "h3")
        return h3("Scorecard: How the Hyderabad Shortlist Fares on Seven Criteria");
    if (b.type === "p")
        return p(`No other program fully meets more than ${NEXT_BEST}; Learnbay alone fully meets all ${CRITERIA_HEAD.length - 1}. The cells are read off this article's fee, access, placement and syllabus tables:`);
    if (b.type === "table")
        return {
            ...b,
            head: SCORE_ORDER.map((i) => b.head[i]),
            rows: b.rows.map((r) => SCORE_ORDER.map((i) => r[i])),
            caption: `Reading the cells: “Yes” is fully met, “Partly” is part met, “No” is unmet, and “Not stated” is a gap on the official page. All read on ${READ}.`,
        };
    return b;
});

const method = [
    h2(H_METHOD, "How we scored"),
    quick(`Module lists decided the scores; marketing did not. Fee, length and placement terms were checked on each official page on ${READ}.`),
    p("Seven criteria decide the order:"),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: null, html: "Client work. Do discovery, scoping, demos and handover appear by name in the modules?", cross: false },
            { title: null, html: "Hyderabad access. Is there a centre, campus or classroom in Hyderabad you can actually walk into, beyond the city's name on a page?", cross: false },
            { title: null, html: "Live teaching. Are the hours led live by mentors? Recorded video and exams do not count.", cross: false },
            { title: null, html: "Build depth. Is RAG evaluated, are agents built over MCP and A2A, and is fine-tuning taught?", cross: false },
            { title: null, html: "Production depth. Is there real coverage of system design, guardrails, security, monitoring and deployment?", cross: false },
            { title: null, html: "Placement support. What does the placement help really include, and are there deployed projects and capstones behind it?", cross: false },
            { title: null, html: "Fee transparency. Is an INR fee published, and are taxes stated?", cross: false },
        ],
    },
    ...scorecard,
    p("Some pages disagree with themselves on hours, fees or modules. In those cases the headline figure counts, and that program's review flags the conflict."),
    {
        type: "note",
        html: "<p><strong>Note:</strong> Every provider names it differently (“placement assistance,” “placement support,” “100% Placement Assistance”), and four course pages describe nothing at all. There is no job guarantee anywhere; for what each provider does offer, go to the placement section.</p>",
    },
];

const others = [
    ...nationalTable("Hyderabad"),
    p("None of these has a Hyderabad campus or classroom for individual learners. upGrad's one campus day is at IIIT Bangalore, and the optional immersions on the IIT Delhi CEP and IIT Roorkee CEC programs take place on those campuses."),
    h3("Pages That Say Hyderabad but Teach Elsewhere, or Could Not Be Checked"),
    quick("Four FDE listings that surface for Hyderabad searches did not pass our check on 8 December 2026, so they are not ranked here. Self-paced courses and exam certificates are a cheaper way to test your interest, but they will not build you a portfolio."),
    {
        type: "ul",
        items: [
            "<strong>Isha Training Solutions, Moula Ali.</strong> Every FDE program page we had found returned an error (HTTP 404) on 8 December 2026, and earlier listings described the programs as live online only. The Moula Ali address appears only on third-party directories.",
            "<strong>Forward Deployed Masters (forwarddeployedengineertraining.com).</strong> Lists an Ameerpet contact address, but its FAQ says every class is live and delivered online over 20 weeks; no classroom option or fee is stated.",
            "<strong>Visualpath, Ameerpet.</strong> We found only a classified ad describing live online sessions. No official FDE page could be read, and no Hyderabad classroom batch is shown.",
            "<strong>360 Digital Transformation (360DT).</strong> A separate provider from 360DigiTMG, which is reviewed above. Its FDE course is live online, and the addresses it lists are in Delhi and the USA.",
        ],
    },
    p("Google Maps also surfaces a group of near-identical FDE training listings inside Ameerpet's Aditya Enclave, beyond the institutes reviewed above, whose websites give no fee, duration or address. We excluded them."),
    p("Two options that are self-paced or built around an exam:"),
    {
        type: "ul",
        items: [
            "<strong>Udemy: AI FDE, taught by Ed Donner.</strong> Pre-recorded, roughly 21.5 hours, covering MCP, agents, evals and how to manage the handover conversation; 4.8 from 2,403 ratings. A low-cost first look at the role, before you commit to anything longer.",
            "<strong>GSDC Certified Forward Deployed Engineer.</strong> Self-study followed by a 40-question exam in 90 minutes, 65% to pass, priced in USD; the page lists the credential's validity as lifetime.",
        ],
    },
];

const ratings = [
    h2("Learner Ratings for Each Provider, and Why the Review Count Matters", "Learner ratings"),
    quick("On Google, Learnbay holds 4.7 from 2,599 reviews; on Course Report, 4.5. Most scores here rate a provider overall, not its FDE course (FDE courses are recent everywhere), and some rest on under 50 reviews."),
    p("All the ratings we found, review counts included:"),
    ratingTable,
    p("We could not locate an independent rating for IIT Hyderabad's program, 360DigiTMG, CodeBegun or The Data School, and Coding Masters' 4.9 appears only on its own page. For the others, weigh the count: a perfect score from a handful of reviewers, like FDE Masters' 5.0 from two, tells you less than a marginally lower one from thousands."),
];

const salaries = [
    h2(H_SALARY, "FDE salaries"),
    quick("Unusually, Hyderabad has a city-level FDE pay figure: individual pay submissions put total pay for FDEs with one to three years behind them at ₹22-26 LPA. India-wide, the average self-reported base sits near ₹12.6 LPA, and TeamLease Digital pegs entry-level FDEs at ₹18-25 LPA."),
    {
        type: "table",
        head: ["Figure", "Source", "What it measures"],
        rows: [
            ["₹22-26 LPA", "Glassdoor, via AIM (2026)", "Total pay for Hyderabad FDEs with 1-3 years' experience"],
            ["₹12.6 LPA average base (range ₹9-18 LPA)", "Glassdoor India (4 Dec 2026)", "Base pay across India, from 50 self-reported salaries"],
            ["About ₹31.7 LPA", "levels.fyi (4 Dec 2026)", "Median total compensation in India, from 15 salaries"],
            ["₹18-25 LPA", "TeamLease Digital (2026)", "Entry-level FDEs across India"],
            ["Up to ₹85 LPA or more", "TeamLease Digital (2026)", "Senior FDE roles across India"],
        ],
    },
    p(`Where the rows come from: ${ext(AIM_POSTINGS, "Analytics India Magazine, Oct 2026")} for the Hyderabad Glassdoor figure, ${ext(GLASSDOOR_IN, "Glassdoor India")}, ${ext(LEVELS_IN, "levels.fyi")}, and ${ext(AIM_IT, "Analytics India Magazine, Jul 2026")} for TeamLease Digital. All of them describe the market, not the results of any course.`),
    p("The rows are not measuring the same thing. Glassdoor's India average counts base pay only, for everyone holding the title, some of whom do support work under the new name. The Hyderabad figure and the levels.fyi median are total pay, so bonuses and the rest are added to base."),
    p("Moving up the band depends mostly on deployments you can demonstrate; the certificate matters less."),
    {
        type: "demoCta",
        title: "Aiming at these salary bands?",
        text: "A live demo walks through how the Forward Deployed AI Engineer Program builds the client-facing and deployment skills these pay bands reward.",
        cta: "Book Live Demo Session",
    },
];

const local = [
    h2(H_LOCAL, "Online vs classroom"),
    quick(`${LOCAL} of the ${N} give you a Hyderabad centre or classroom to walk into. Ameerpet holds the most (Cloud Soft Solutions, Quality Thought's weekend cohort, Nexson IT Academy, Next IT Career and Coding Masters), Kukatpally has FDE Masters near JNTU Metro, The Data School at KPHB and Nexson's second branch, and CodeBegun teaches in Madhapur. Learnbay runs classes live online, with optional classroom labs at HITEC City and counselling visits at its KPHB centre. 360DigiTMG offers optional attendance in Madhapur, IIT Hyderabad optional campus days at Kandi, and NareshIT runs this course live online despite its three branches.`),
    accessTable,
    p("If your office is in the HITEC City and Gachibowli stretch, the real choice is an evening commute versus a live session from your desk. Pick the classroom if solo study has stalled on you before; pick live online if client travel or shift rotations make weeks hard to predict."),
    p(`For the address and opening hours, see the ${a(`${CITY}#Centre`, "KPHB centre details for Hyderabad learners")}.`),
];

const byRole = [
    h2("Not Sure FDE Is Your Track? Learnbay Programs by Role", "Learnbay by role"),
    quick("Learnbay splits its catalogue by role. Client-facing AI delivery points to the FDE program; building AI without the client layer points to the others."),
    roleTable,
    p(`Based in Hyderabad? Fees, EMI options and the KPHB centre are covered on ${a(CITY, "the Forward Deployed Engineer page for Hyderabad")}.`),
    p(`Prefer building AI to delivering it for clients? Start with the ${a(AI_CITY, "AI course in Hyderabad")}, or weigh the data route first in our ${a(DS_BLOG, "Hyderabad data science course rankings")}.`),
    programCards,
];

const choose = [
    h2("Ten Checks Before You Pay Any Hyderabad Institute", "What a good course includes"),
    quick("For 2027, a good FDE program names client discovery, deployment and handover as modules, ends in projects you genuinely deployed, and matches your starting background. Use the ten checks below."),
    p("Put the module lists next to each other and you can narrow the <strong>best FDE courses in Hyderabad</strong> down to your own profile in around twenty minutes."),
    p("Look for a program that:"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: null, html: "Grades discovery and scoping as work you hand in, not talks you attend.", cross: false },
            { title: null, html: "Ends in a handover to the client's team, complete with runbooks, training and success measures.", cross: false },
            { title: null, html: "Names RAG with evaluation and permissions instead of a catch-all “Generative AI” unit.", cross: false },
            { title: null, html: "Has you build agents that call tools, over MCP and agent-to-agent patterns.", cross: false },
            { title: null, html: "Ships to the cloud with rollback, monitoring and cost limits in place.", cross: false },
            { title: null, html: "Covers AI security: guardrails, access control, prompt injection.", cross: false },
            { title: null, html: "Teaches AI system design deeply enough that you could argue for an architecture across an interview table.", cross: false },
            { title: null, html: "Is taught live, with mentors reviewing your work.", cross: false },
            { title: null, html: "Publishes an INR fee and says whether GST is extra.", cross: false },
            { title: null, html: "Lists what placement support contains: referrals, mock interviews, partner companies.", cross: false },
        ],
    },
    p(`The ${a(PROGRAM_PAGE, "Forward Deployed AI Engineer Program")} meets every one of the ten, and with its 3-year Flexi Pass you can complete it at your own speed.`),
    {
        type: "demoCta",
        title: "See the ten checks in Learnbay’s program",
        text: "Book a live demo session and watch each check mapped to the Forward Deployed AI Engineer Program.",
        cta: "Book Live Demo Session",
    },
];

const mistakes = [
    h2("Five Shortlisting Traps for Hyderabad FDE Aspirants", "Five mistakes"),
    quick("Most regrets trace back to one habit: studying the course title closely and the module list barely."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Paying for GenAI with an FDE label.", html: "If the module list skips discovery, deployment and handover, “FDE” is branding.", cross: true },
            { title: "Choosing on a Maps score.", html: "A number of Ameerpet FDE listings show 5.0 from just two or three reviews. Check how many reviews there are, then read the modules.", cross: true },
            { title: "Assuming a big institute name includes placement.", html: "IIT Hyderabad's page describes no career support; CEP, IIT Delhi, in the online table, states it gives no placement assistance.", cross: true },
            { title: "Totting up hours without asking which are live.", html: "360DigiTMG lists 250 hours, of which 72+ are live, and IIT Delhi's online program 145, of which 76 are. A recording cannot review your deployment or follow up with a question.", cross: true },
            { title: "Ignoring the entry requirements.", html: "IIT Hyderabad aims at about 2 to 5 years of experience, FDE Masters' Advanced track starts with an entry assessment, CodeBegun admits through a test and an interview, and most FDE programs assume you already write production code. Find out what day one expects before paying.", cross: true },
        ],
    },
];

const video = [
    h2("Watch: How the Hyderabad Programs Were Scored", "Video guide"),
    videoBlock,
    p(`Looking beyond Hyderabad? Our national list sets out the ${a(INDIA_BLOG, "best forward deployed engineer courses in India")}.`),
];

const bottom = [
    h2("Final Call: Which Hyderabad Program Fits You?", "Bottom line"),
    p("Hyderabad's choices fall into three camps."),
    p("Camp one: short courses and exam certificates, from self-paced videos up to 10- and 12-week classrooms in Kukatpally and Ameerpet, which give you the vocabulary and a few projects. Camp two: programs carried by an institution's name, IIT Hyderabad's among them, which look good on a resume but come with limited live hours and little or no career support. Camp three is far smaller: it teaches the complete job of building, deploying, securing and handing over, and backs it with enough live hours and graded client work to give you real interview stories."),
    p("Camp three is where FDE hiring happens. Clients pay for systems running in production; demos do not count."),
    p(`For working IT professionals who want that full path live from anywhere in Hyderabad, the pick is the ${a(PROGRAM_PAGE, "Learnbay Forward Deployed Engineer Program")}. Over 400+ live hours you learn RAG and agents, then deployment, security and system design; meanwhile the client work is marked, not just described: discovery, a prototype built in 48 hours, and a handover package.`),
    p(`Certification comes from three names, Microsoft, IIT Patna (in collaboration with Vishlesan I-Hub Foundation) and IBM, with an AI Co-Lab project certificate on top. The last stretch is spent in one of three specialisations, and the ${a(CO_LAB, "AI Co-Lab")} adds project work with AI startups. For fees, EMI and the KPHB centre, see ${a(CITY, "Hyderabad FDE fees and EMI")}.`),
    p("Other routes, by need. Set on IIT Hyderabad with a few years of engineering? Its AI Launchpad practitioner course, noting that no fee or career support is published. A short classroom course with a published fee? Cloud Soft Solutions, beside Ameerpet Metro. Fine-tuning and a six-week client deployment? 360DigiTMG, live online with optional Madhapur sessions. A Kukatpally classroom that ends in a real client deployment? FDE Masters. Teaching in Telugu as well as English? Next IT Career in Ameerpet. An IIT or IIIT name on an online certificate? The national programs in our India guide."),
    p(`The module list, live hours and placement terms are all in ${a(`#${reviewId(LB)}`, "our review of the top FDE course for working professionals")}, first in the ranking above.`),
    p("<strong>Or match your situation:</strong>"),
    {
        type: "table",
        head: ["Your situation", "Start here", "Why"],
        rows: [
            ["Live teaching, client projects and interview prep, with 1+ years in IT behind you", a(PROGRAM_PAGE, "Forward Deployed Engineer Program by Learnbay"), "The complete FDE job, one live online track, optional classroom labs at HITEC City"],
            ["Engineer with a few years' experience who wants the IIT Hyderabad name", "IIT Hyderabad AI Launchpad", "13 weeks, 72 live hours online, optional Kandi campus days; fee and career support not published"],
            ["You want a short classroom course in the city", "Cloud Soft Solutions", "12 weeks, 120+ live hours, Ameerpet, INR 30,000 (taxes not stated)"],
            ["You want fine-tuning and a client deployment in the syllabus", "360DigiTMG", "24 weeks plus a bridge, INR 99,000 + GST, live online with optional Madhapur attendance"],
            ["You live near Kukatpally and want a classroom", "FDE Masters", "18-week Career or 10-week Advanced track, INR 40,000 to 55,000, a two-week live client deployment"],
            ["You want an Ameerpet batch taught in English and Telugu", "Next IT Career", "120 days, 96 live hours, from INR 28,000 (taxes not stated)"],
            ["An IIT or IIIT name on your certificate matters more than a Hyderabad classroom", a(`${INDIA_BLOG}#${NATIONAL[0].anchor}`, "University-backed online programs"), "Taught online; compared in full in our India guide"],
        ],
        highlight: [0],
    },
    {
        type: "report",
        kind: "PDF",
        title: "Get the Learnbay FDE syllabus as a PDF",
        text: "See how the program runs from term one to Demo Day, including the industry capstones, the client delivery module and each specialisation.",
        cta: "Download syllabus",
    },
    p("So the <strong>best FDE courses in Hyderabad</strong> are the ones that pass a single test: does the syllabus put you with a client, inside their systems, through to handover? Choose a program that demands all three, deploy your first project early, and start applying before you finish."),
];

/* ---------- FAQ: comparison intent (the city page answers the enrol questions) ---------- */

const FAQ = [
    {
        q: "Which FDE course do you rank first for Hyderabad learners in 2027?",
        a: "First place here belongs to the Forward Deployed AI Engineer Program from Learnbay. It is the one track that teaches enterprise RAG, agents over MCP and A2A, LLMOps deployment, security and system design, and then grades client delivery, all across 400+ live hours with IIT Patna, IBM and Microsoft certification. Classes are live online, with optional classroom labs at HITEC City and counselling visits at the KPHB centre. Engineers with about 2 to 5 years of experience who want IIT Hyderabad can take its AI Launchpad practitioner course instead, which describes no career support; for a classroom in the city with a published fee, look at Cloud Soft Solutions (Ameerpet) or FDE Masters (Kukatpally).",
    },
    {
        q: "Can I do an FDE course in Hyderabad while working full time?",
        a: "Yes. Learnbay's program is built for it: live classes on weekday evenings or weekend mornings, with 400+ live hours spread over 12 months. IIT Hyderabad's practitioner course is shorter, about 9 live hours a week across 13 weeks. Locally, Quality Thought runs a weekend cohort (Ameerpet or online), FDE Masters' Advanced track meets on three weekday evenings plus a Saturday, and Coding Masters has weekend classroom batches in Ameerpet.",
    },
    {
        q: "Does IIT Hyderabad run an FDE program?",
        a: "It does, through the AI Launchpad in its Department of Computer Science and Engineering: the Forward Deployed Engineering (FDE) Practitioner Program. Expect 13 weeks, 24 sessions and 72 live hours online, with optional immersion days on the Kandi campus. The program page publishes no fee, aims at engineers with about 2 to 5 years of experience, has no module named system design and describes no placement or career support.",
    },
    {
        q: "What is the fee range for FDE courses in Hyderabad?",
        a: "Weigh each fee against job readiness rather than reading it alone; a low fee that needs a second course on top ends up costing more, in money and in months. Learnbay is the only Hyderabad option at 10 of 10 on our job readiness score. Among the twelve reviewed, published fees run from INR 28,000 (Next IT Career, a starting figure) and INR 30,000 (Cloud Soft Solutions) through INR 35,000 (NareshIT and The Data School), INR 40,000 to 55,000 (FDE Masters) and INR 50,000 + GST (Coding Masters) to INR 99,000 + GST (360DigiTMG). Learnbay costs INR 1,59,000 with 18% GST on top, and no-cost EMI spreads that across 6, 9 or 12 months. IIT Hyderabad, Nexson IT Academy and CodeBegun publish no fee; Quality Thought's FDE site gives none, while a separate Quality Thought page lists INR 2,00,000. The national online programs, from INR 15,999 to INR 3,99,000, are compared in our India guide.",
    },
    {
        q: "Where in Hyderabad can I take FDE classes in person?",
        a: "In Ameerpet: Cloud Soft Solutions (beside the metro station), Quality Thought (weekend cohort), Nexson IT Academy, Next IT Career and Coding Masters. In Kukatpally: FDE Masters near JNTU Metro, The Data School at KPHB and Nexson's second branch. In Madhapur: CodeBegun, with 360DigiTMG offering optional hybrid attendance. IIT Hyderabad adds optional campus days at Kandi, and NareshIT's FDE course runs live online despite its three branches. Learnbay teaches live online, with optional classroom labs at HITEC City and counselling visits at its KPHB centre.",
    },
    {
        q: "Do FDE courses in Hyderabad promise a job?",
        a: "None of the twelve publishes a job guarantee; Quality Thought and Coding Masters say in writing that they do not promise a job, and FDE Masters says placement is not guaranteed. Placement assistance opens doors to interviews through referrals, mock interviews and resume work; the offer is still yours to win. Learnbay's support runs 3 years through its Career Desk and takes in the AI Resume Lab, unlimited referrals through 350+ hiring partners and 5+ mock interviews.",
    },
    {
        q: "Is placement assistance the same thing as a job guarantee?",
        a: "They are different promises. Assistance is a set of services that improve your odds: referrals to employers, practice interviews, help with your resume and ongoing career guidance. A guarantee would commit the provider to an actual offer, and no program in this comparison makes that commitment in writing.",
    },
    {
        q: "What work does a forward deployed engineer do?",
        a: "Four jobs inside one client engagement. Discovery, to scope the work. Retrieval, agents and integrations, built against the client's data. Security review, and the push into production. A handover, with training and runbooks. The FDE owns every one of them.",
    },
    {
        q: "What do forward deployed engineers earn in Hyderabad?",
        a: "Analytics India Magazine (October 2026), citing individual pay submissions, puts total pay for Hyderabad FDEs at ₹22-26 LPA once they have one to three years behind them. Across India, Glassdoor's average base is about ₹12.6 LPA from 50 salaries, while TeamLease Digital's bands run from ₹18-25 LPA for entry-level FDEs up to ₹85 LPA or more in senior roles. Read all of these as market figures, not course outcomes.",
    },
    {
        q: "Which employers are hiring FDEs in Hyderabad?",
        a: "On 20 November 2026 Johnson & Johnson posted two Manager, Forward Deployed Engineer roles in Hyderabad. Naukri carried 151 FDE listings for the city on 4 December 2026, with TCS, Wipro and EPAM among the employers. At national scale, Analytics India Magazine reported in July 2026 that TCS and Infosys have each announced about 6,000 FDE-style engineers.",
    },
    {
        q: "Do I need an AI background before an FDE course?",
        a: "Not in AI, but you do need engineering. Learnbay's FDE program starts GenAI, LLMs and agents from zero, so you need hands-on coding but no earlier AI or ML. IIT Hyderabad lists Python, FastAPI, SQL, Git and containers and aims at about 2 to 5 years of experience; FDE Masters' Advanced track sets an entry assessment for engineers with 2 to 7 years; 360DigiTMG opens with a self-paced Python, SQL and API bridge.",
    },
    {
        q: "Can freshers become forward deployed engineers?",
        a: "Seldom straight away. An FDE stands between the engineering and the client, and most programs listed here assume coding experience; the local courses that take freshers, such as FDE Masters' Career track and Nexson's six-month schedule, spend months on engineering basics first. For a fresher the better order is: strong programming and engineering basics, a first job, then an FDE track.",
    },
    {
        q: "How many months before an FDE job becomes realistic?",
        a: "Lengths in this list run from 12 months at Learnbay and 6 months at Nexson IT Academy down to 12 weeks at Cloud Soft Solutions and 10 weeks on FDE Masters' Advanced track. Most working professionals should allow 6 to 12 months alongside the job to get through RAG, agents and deployment, then security and client delivery, while building deployed projects that stand up in FDE interviews.",
    },
    {
        q: "Which topics must a 2027 FDE syllabus cover?",
        a: "Seven, listed back to front: handover with runbooks; AI system design; AI security and guardrails; deployment that is monitored and cost-controlled; MCP-based agents; RAG with evaluation and access control; and, first of all, discovery and scoping with clients. Without discovery and handover, you are looking at a GenAI course with an FDE label stuck on.",
    },
    {
        q: "AI engineer or forward deployed engineer: what is the difference?",
        a: "The AI engineer's job ends at a working system; the FDE's job is making that system work inside a client's business. On top of the build come discovery, security review, integration with the client's systems, deployment and handover: the client-facing half that most AI courses skip.",
    },
    {
        q: "Are FDE certifications worth getting?",
        a: "As an extra on top of real work, yes; as a replacement for it, no. Exam credentials such as GSDC's or ADaSci's CFDE prove you know the vocabulary. FDE interviewers probe something else: what you shipped, what failed at the client, how the handover went. Build that story bank in a program first; a certificate is an optional extra afterwards.",
    },
];

/* ---------- the article ---------- */

const COVER_ALT = `${N} forward deployed engineer courses open to Hyderabad learners, compared on syllabus, fees and placement`;

const blocks = [
    ...intro,
    overview,
    { type: "mobileCover", src: COVER, alt: COVER_ALT, width: 1200, height: 470 },
    p("Method in one line: every published syllabus read module by module, brochure claims ignored, and learner reviews checked on Google, Course Report and Trustpilot."),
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
    ...local,
    ...byRole,
    ...choose,
    ...mistakes,
    ...video,
    ...bottom,
];

// the facts tiles count from the program data; LOCAL is the rows with "Yes" for Hyderabad access, CLIENT the named-handover rows
if (Object.values(CRITERIA).filter((r) => r[4] === "Yes").length !== LOCAL)
    throw new Error("fde-hyderabad-blog: the Hyderabad access count no longer matches");
if (CLIENT !== 8)
    throw new Error("fde-hyderabad-blog: the syllabus section names 8 programs with discovery and handover");

const built = buildFdeBlog({
    slug: FDE_HYDERABAD_BLOG_SLUG,
    title: `${N} Best FDE Courses in Hyderabad 2027: Fees and Placement`,
    description: `Ranking the ${N} best forward deployed engineer (FDE) courses in Hyderabad by syllabus, client projects, fees, placement and local campus access.`,
    canonical: URL,
    ogImage: OWN("/images/blog/best-fde-courses-hyderabad-og.webp"),
    keywords: "best forward deployed engineer courses in hyderabad, best fde course in hyderabad, top fde courses in hyderabad, fde course comparison hyderabad, forward deployed engineer institutes in hyderabad, iit hyderabad fde course, fde institutes in ameerpet",
    h1: `Best Forward Deployed Engineer Courses in Hyderabad (2027): ${N} Compared`,
    h1Highlight: `${N} Compared`,
    eyebrow: "FDE careers · Hyderabad · 2027",
    category: "AI careers, Course comparison",
    standfirst: `We examined syllabus, fees and placement terms for ${N} FDE programs you can join in Hyderabad: Learnbay, IIT Hyderabad's practitioner course and ten institutes in Ameerpet, Kukatpally and Madhapur. ${CLIENT} teach client discovery and handover by name, ${LOCAL} have a centre or classroom in the city you can walk into, and none publishes a job guarantee. The national online programs sit in one short table linked to our India comparison.`,
    caption: null,
    facts: [
        { value: "515", label: "global capability centres in Hyderabad", href: `#${slug(H_MARKET)}` },
        { value: "₹22-26 LPA", label: "Hyderabad FDE pay at 1-3 years' experience", href: `#${slug(H_SALARY)}` },
        { value: `${CLIENT} of ${N}`, label: "syllabi name discovery and handover", href: `#${slug(H_SYLLABUS)}` },
        { value: `${LOCAL} of ${N}`, label: "have a Hyderabad centre or classroom to visit", href: `#${slug(H_LOCAL)}` },
    ],
    published: "2026-12-07T00:00:00+05:30",
    modified: "2026-12-08T00:00:00+05:30",
    cover: { src: COVER, alt: COVER_ALT, width: 1200, height: 470 },
    finalCta: {
        title: "Get a counsellor's second opinion on your FDE shortlist",
        text: "Shortlisted two programs and cannot split them, IIT Hyderabad's included? In 15 minutes a counsellor gives you a module-by-module read on each.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "Best FDE Courses in Hyderabad",
    disclosure: `Learnbay publishes this guide. Training learners from its Bengaluru base since 2015, it is known for GenAI, Agentic AI and FDE training and for learner results that began in data science; its program ranks first here only after the same 7-criteria test as the other ${N - 1}.`,
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Fee vs readiness", href: `#${slug(H_READY)}` },
        { label: "Placement", href: `#${slug(H_PLACEMENT)}` },
        { label: "Syllabus", href: `#${slug(H_SYLLABUS)}` },
        { label: "Top pick", href: `#${reviewId(LB)}` },
    ],
    itemList: itemList(URL, `${N} Best Forward Deployed Engineer Courses in Hyderabad (2027)`, PROGRAMS),
    related: ["best-forward-deployed-engineer-courses-in-india", "best-data-science-course-in-hyderabad", "ai-jobs-in-india"],
    body: blocks,
    links: FDE_HYD_BLOG_LINKS,
    panel: FDE_HYD_BLOG_PANEL,
    faq: { heading: "Hyderabad FDE Course Comparison: Your Questions Answered", items: FAQ },
    compared: N,
});

/** the kit's program card line and lead-form wording, in this blog's own words (same facts; form keys unchanged) */
export const fdeHyderabadBlog = {
    ...built,
    program: built.program?.source === "live-card" ? { ...built.program, meta: "IIT Patna, IBM & Microsoft certification · 12 months, 400+ hours live · ₹1,59,000 + GST" } : built.program,
    leads: built.leads && {
        ...built.leads,
        emiLead: "A counsellor rings you with the fee broken down in full and a no-cost EMI plan across 6, 9 or 12 months.",
        roi: { ...built.leads.roi, title: "See your FDE salary band and the course ROI", doneBody: "Expect a WhatsApp call on {phone} shortly: a counsellor will share the ROI of the course and the FDE salary band that matches your experience." },
    },
};
