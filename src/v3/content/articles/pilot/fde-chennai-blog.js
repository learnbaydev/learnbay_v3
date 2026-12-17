import { depthGrid, readinessCharts } from "./fde-depth";
import { teachingTime } from "./fde-hours";
import { FDE_CHENNAI_BLOG_LINKS, FDE_CHENNAI_BLOG_PANEL } from "./fde-chennai-blog-links";
import { AIM_IT, AIM_POSTINGS, CO_LAB, INDIA_BLOG, LEARNBAY, NATIONAL, PROGRAM_PAGE, VIDEO, a, buildFdeBlog, criteriaTable, ext, h2, h3, itemList, lineup, nationalTable, note, numbered, p, quick, reviewId, reviews, slug, } from "./fde-blog-kit";
import { ASSET } from "@/v3/lib/asset";
const OWN = (p) => (/^https?:/.test(ASSET) ? `${ASSET}${p}` : `https://www.learnbay.co${ASSET}${p}`);
/**
 * /blogs/best-forward-deployed-engineer-courses-in-chennai (new, 4 Dec 2026), in the structure of the Bangalore FDE
 * blog (pilot/bangalore-fde-blog.ts), built with pilot/fde-blog-kit.ts. All prose, the program reviews included, is
 * written for this page only (uniqueness rewrite, 4 Dec 2026): the kit supplies the facts and tables, not the words.
 *
 * Second uniqueness pass (7 Dec 2026): every kit-originated line this page shows now has its own wording here. The
 * programs' table and spec fields are reworded with rw() (same facts), the tables are built locally with this
 * page's own column order, headers and captions (fees still sorted lowest to highest), the kit's constant blocks
 * (background, role, FDE day, specialisations, CTAs, syllabus report, video caption) are replaced by local blocks,
 * and the review, scorecard and lineup blocks the kit builds are relabelled after the fact.
 *
 * Keyword split (no cannibalisation): this blog owns "best FDE / forward deployed engineer courses in Chennai"
 * (research intent, a comparison). The city page (CITY) owns "forward deployed engineer course / FDE course / FDE
 * training in Chennai" (enrol intent), and its FAQ answers demand, Chennai salary and who hires; this blog's FAQ
 * stays on comparing programs. The exact city-page phrase is used as an anchor once (the bottom line); every other
 * anchor to the city page names Chennai and is used by no other blog. No H2 names India or another city.
 *
 * Learnbay is live online in Chennai, with optional classroom labs and counselling visits at the Nungambakkam centre
 * (client, 8 Dec 2026, replacing the 4 Dec "counselling only" rule). Local programs (Futurense + IITM Pravartak, Credo Systemz) and every
 * Chennai market figure were read at the source on 4 Dec 2026 (research/chennai.md); the national programs are the
 * kit's (read 3 Dec, re-checked 4 Dec 2026).
 *
 * Local-first rework (client, 8 Dec 2026, against doorway risk): the full reviews are Learnbay plus the programs with a
 * real Chennai base, re-checked on their official pages on 8 Dec 2026: Credo Systemz (Velachery, OMR), Futurense +
 * IITM Pravartak (IIT Madras Research Park, Taramani), SOTT Academy (Arumbakkam) and Arivu Skills (Nungambakkam,
 * Tambaram). The national online programs moved to one short table (kit nationalTable, IITM Pravartak excluded)
 * linking to their reviews in the India blog, so this list no longer repeats the India list.
 */
export const FDE_CHENNAI_BLOG_SLUG = "best-forward-deployed-engineer-courses-in-chennai";
const URL = `https://www.learnbay.co/blogs/${FDE_CHENNAI_BLOG_SLUG}`;
const CITY = "/artificial-intelligence/forward-deployed-engineer-course-in-chennai";
const AI_CITY = "/datascience/chennai/artificial-intelligence-ai-course-training-chennai";
const COVER = `${ASSET}/images/blog/best-fde-courses-chennai-cover-1200.webp`;
const DATE = "4 December 2026";
/** tables built from PROGRAMS: Learnbay facts read 4 Dec, the Chennai programs re-checked 8 Dec */
const READ = "4 December 2026 (the Chennai programs re-checked on 8 December 2026)";
// Sources, each read on 4 Dec 2026
// Analytics India Magazine, 30 Sep 2026: "more than 400 GCCs", "over 2.1 lakh professionals"; OMR, Porur, Airport Corridor, Pallikaranai
const AIM_GCC_CHN = "https://analyticsindiamag.com/gcc/chennais-gcc-boom-is-getting-bigger-but-is-there-room-for-smaller-occupiers";
// Naukri: 72 Chennai listings for the keyword (59 office, 12 hybrid, 1 remote; Accenture 9, Wipro 4, Infosys 2, HCLTech 2)
const NAUKRI_CHN = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// DT Next, 7 Sep 2026: three GCC corridors; GCCs were 55% of Chennai office leasing in Q1 2026 (Cushman & Wakefield)
const DTNEXT_CORRIDORS = "https://www.dtnext.in/news/business/tns-3-corridor-formula-to-make-chennai-gcc-hub";
// DT Next, 21 Sep 2026: Starbucks' first India GCC in Chennai, about 800 tech professionals
const DTNEXT_STARBUCKS = "https://www.dtnext.in/news/chennai/after-walgreens-starbucks-to-set-up-first-india-gcc-in-chennai-800-tech-jobs";
// Analytics India Magazine, 23 Oct 2026: LTM BlueVerse Industrial AI Lab in Chennai
const AIM_LTM = "https://analyticsindiamag.com/ai-news/ltm-launches-blueverse-industrial-ai-lab-in-chennai";
// BW People, 30 Nov 2026: FedEx Data & AI GCC office in Chennai
const BW_FEDEX = "https://www.bwpeople.in/article/fedex-opens-new-data-ai-gcc-office-in-chennai-635856";
// Glassdoor Chennai: average ₹12,39,563, 25th ₹11,63,391, 75th ₹12,97,735, 4 salaries, Dec 2026
const GD_CHN = "https://www.glassdoor.co.in/Salaries/chennai-forward-deployed-engineer-salary-SRCH_IL.0,7_IC2833209_KO8,33.htm";
// Glassdoor India: average base ₹12.6L, base range ₹9L-₹18L, 50 salaries
const GD_IND = "https://www.glassdoor.co.in/Salaries/forward-deployed-engineer-salary-SRCH_KO0,25.htm";
// levels.fyi India: median total compensation ₹31,71,632, 15 salaries, updated 4 Dec 2026
const LEVELS_IND = "https://www.levels.fyi/t/software-engineer/title/forward-deployed-engineer/locations/india";
/** lays this blog's wording over a kit program; facts (fees, hours, counts, names, verdicts) are unchanged */
const rw = (pr, o) => ({ ...pr, ...o, spec: { ...pr.spec, ...o.spec } });
/* ---------- the five programs: Learnbay and the four with a real Chennai base ----------
   Local-first rework (client, 8 Dec 2026): the national online programs are no longer reviewed here; they sit in one
   short table (nationalTable) that links to their full reviews in the India blog. Credo Systemz, Futurense + IITM
   Pravartak, SOTT Academy and Arivu Skills were re-checked on their official pages on 8 Dec 2026 (research
   chennai.json); ratings as read on 4 Dec 2026, except Arivu Skills' Google listings (8 Dec 2026). */
const CREDO = {
    title: "Credo Systemz: Forward Deployed Engineer (FDE) Course, Velachery and OMR",
    short: "Credo Systemz",
    program: "Forward Deployed Engineer (FDE) Course",
    provider: "Credo Systemz",
    page: { href: "https://www.credosystemz.com/courses/forward-deployed-engineer-training-in-chennai/", label: "credosystemz.com" },
    duration: "80+ hrs of practical training; weeks not given",
    fee: "Not published",
    total: "Not published",
    feeSort: null,
    classroom: "Yes, Velachery and OMR",
    presence: "Classrooms at Rajalakshmi Nagar, Velachery and on Rajiv Gandhi Salai (OMR) at Okkiampettai, both named in the page footer",
    format: "Classroom, live online, 1:1 or corporate training, in English or Tamil; weekday and weekend batches",
    cert: "Credo Systemz certificate in Forward Deployed Engineering",
    placement: "“Placement Assurance 100%”, terms not published",
    placementCalled: "Placement Assurance 100%",
    placementWhat: "Career mentoring, interview preparation and career guidance, as the page lists them; no terms or conditions for the assurance are published",
    grid: [
        "Covered: RAG knowledge agents, agentic RAG, hybrid search",
        "Covered: LangGraph multi-agent work, MCP servers, A2A",
        "Covered: LoRA, QLoRA, PEFT",
        "Covered: containers, CI/CD with eval gates, LangSmith",
        "Covered: guardrails, PII detection, RBAC, SSO",
        "Covered as solution architecture (with SoW and pricing), plus a capstone architecture review",
        "Covered from discovery workshops to handover runbooks",
    ],
    rating: "2,315 Google reviews averaging 4.8 (Velachery); 961 averaging 4.9 (OMR)",
    what: "Fifteen sections, sold as 80+ hours of hands-on training. The first half is the AI engineering base: agent foundations, knowledge agents built on RAG (LangChain LCEL, retrieval and generation metrics, agentic RAG), LangGraph multi-agent systems, voice and multimodal agents, the MCP and A2A protocols, hybrid search and retrieval, then observability, evaluation and safety with LangSmith, and fine-tuning through PEFT, LoRA, QLoRA and TRL. An enterprise multi-agent capstone and a pair-programming section with Claude Code sit in the middle. The second half turns to the client: customer discovery and scoping, a section on the SoW, pricing and solution architecture, production agents shipped in containers through CI/CD with evaluation gates, APIs and MCP servers secured with RBAC, OAuth2 and SSO, and a closing section on evals, observability and handover with runbooks and escalation paths.",
    diff: "It is one of two programs on this list with a regular FDE classroom in Chennai, and the only one with two centres, in Velachery and on OMR, taught in English or Tamil. Among the local institutes its syllabus is the most complete: the customer-facing half of the job gets sections of its own, from discovery workshops and statements of work to pricing models and a handover with runbooks, and fine-tuning, MCP and A2A all appear by name.",
    keep: "The page does not publish a fee. Duration is given only as 80+ hours of practical training, with no number of weeks. A stat strip shows “Placement Assurance 100%” with no published terms, while the help the page lists is career mentoring, interview preparation and career guidance. The FAQ we read on 4 December said freshers can join and that Python fundamentals are covered, next to a syllabus pitched at an advanced level, and Kubernetes is not named. Credo Systemz issues its own certificate, and its Google ratings cover every course the institute teaches, not this one alone.",
    spec: {
        best: "Developers who want a Chennai classroom in Velachery or on OMR, in English or Tamil, with a syllabus that runs from discovery to handover",
        duration: "80+ hours of practical training; weeks not stated",
        fee: "Not published",
        placement: "“Placement Assurance 100%” on the page; terms not published",
    },
};
const IITM = {
    title: "Futurense + IITM Pravartak: Advanced Executive Program in Forward Deployed AI Engineering",
    short: "Futurense + IITM Pravartak",
    program: "Advanced Executive Program in Forward Deployed AI Engineering",
    provider: "Futurense + IITM Pravartak",
    page: { href: "https://futurense.com/iitm-pravartak/advanced-executive-program-in-forward-deployed-ai-engineering", label: "futurense.com" },
    duration: "3 to 4 months; about 85 hrs",
    fee: "INR 49,999 + 18% GST",
    total: "INR 58,999 after GST (the page's FAQ says INR 59,000)",
    feeSort: 49999,
    classroom: "Optional 2-day immersion at IITM Pravartak, Taramani",
    presence: "No regular classroom. IITM Pravartak sits in IIT Madras Research Park, Taramani, where an optional 2-day campus immersion costs about INR 10,000 more (travel and stay extra) and runs only when enough learners sign up",
    format: "Live online at weekends, about 3 hrs on Saturday and on Sunday",
    cert: "Advanced Certificate from IITM Pravartak (75% attendance and project submissions required)",
    placement: "Career support, no employment guarantee",
    placementCalled: "Career support",
    placementWhat: "Resume and LinkedIn work, a curated job board, interview playbooks, mock interviews with mentors and referrals from Futurense; the page states it does not guarantee employment",
    grid: [
        "Covered: production RAG in Module 6, plus a RAG masterclass",
        "Masterclass on CrewAI and LangGraph agents; MCP not named",
        "Covered: transfer learning, fine-tuning",
        "Covered: FastAPI serving, drift monitoring, LLMOps",
        "Covered: an AI security masterclass, guardrail tools, governance",
        "Stops at architecture decisions",
        "Discovery plus scoping; handover missing",
    ],
    rating: "37 Trustpilot reviews averaging 3.7 (for Futurense as a company)",
    what: "Roughly 85 hours and 18 credits, taught live at weekends across seven modules. Problem articulation gets 16 hours, data foundations for FDEs 10, prototyping and prompt engineering 12, applied ML for deployment 12, applied deep learning and NLP 14, then Module 6, the 17-hour block where production RAG, solution discovery and scoping, architecture decisions, governance (the EU AI Act and NIST AI RMF), evaluation and LLMOps meet four practitioner masterclasses. Those masterclasses carry the newest material: advanced RAG, agentic AI with CrewAI and LangGraph, and AI security with red teaming, blue teaming and guardrails built on Guardrails AI, NeMo Guardrails and Llama Guard. Module 7, 4 hours on enterprise apps, has you pick a Salesforce, SAP or MuleSoft stack and finish with a GenAI-augmented mini-project.",
    diff: "No other program here sits as close to IIT Madras. IITM Pravartak, the Technology Innovation Hub of IIT Madras, is based at IIT Madras Research Park in Taramani, issues the Advanced Certificate and hosts the optional 2-day immersion. The final module ties FDE work to an enterprise stack you choose (Salesforce, SAP or MuleSoft), and entry asks for a bachelor's degree with 50% marks and a pre-screening test, so engineers early in their careers can get in.",
    keep: "Read the credential carefully: IITM Pravartak issues it, and it is neither an IIT Madras degree nor a department program. Classes are online; the only time on campus is the optional immersion, at extra cost and subject to minimum enrolment. Around 85 hours has to stretch across build, deploy and handover, MCP and handover go unnamed, and system design ends at architecture decisions. The fee appears two ways on the same page: the fee table shows INR 49,999 + 18% GST (INR 58,999 in all), and the FAQ says INR 50,000 + 18% GST (INR 59,000 in all), with an INR 9,000 registration fee adjusted into the final fee. The FAQ also says no-cost EMI is not available. Its fee, hours and module pattern mirror Futurense's IIT Roorkee program, which sits in the online table further down.",
    spec: {
        best: "Graduates and early-career engineers in Chennai who want a weekend program certified by IITM Pravartak, with an optional visit to its Taramani campus",
        duration: "3 to 4 months, about 85 hours on weekends",
        fee: "INR 49,999 and 18% GST, so INR 58,999 to pay (INR 50,000 + GST in the page's FAQ)",
        placement: "Career support from Futurense, with no employment guarantee",
    },
};
const SOTT = {
    title: "SOTT Academy: Forward Deployed Engineer Program, Arumbakkam",
    short: "SOTT Academy",
    program: "Forward Deployed Engineer Program (three levels, or a 6-month or 1-year diploma)",
    provider: "SOTT Academy",
    page: { href: "https://sottacademy.com/course/forward-deployed-engineer", label: "sottacademy.com" },
    duration: "16 weeks, about 98 hrs (FAQ); levels of 4, 8 and 8 weeks",
    fee: "From INR 25,999 incl. GST (Fundamentals level)",
    total: "Priced per level; 1-year diploma INR 1,46,999 incl. GST",
    feeSort: 25999,
    classroom: "Yes, Arumbakkam",
    presence: "Classroom on 100 Feet Road, Arumbakkam (Senthil Nagar), named on the course page; live online for learners elsewhere",
    format: "Classroom or live online, in English or Tamil; weekday, weekend and fast-track batches",
    cert: "SOTT certificate of completion; optional AWS or Databricks exams, booked separately",
    placement: "Placement assistance, no guarantee stated",
    placementCalled: "Placement assistance",
    placementWhat: "Resume reviews, mock interviews and referrals to openings where available, as the page says; the 1-year diploma adds a live-project internship and a placement drive. No placement guarantee is stated",
    grid: [
        "Covered: Module 06 on RAG, with answer evaluation",
        "Covered: Module 07 on agents, MCP, multi-agent patterns",
        "Not listed",
        "Partly: deployment, AWS, Docker; monitoring only in a project",
        "Partly: guardrails, human approval, auth and IAM",
        "Solution design at the Advanced level; no module",
        "Discovery plus scoping; handover not named",
    ],
    rating: "4.9 on Google (87 reviews)",
    what: "Ten modules. The first five lay the engineering base: Python fundamentals, Python for professionals, backend engineering, SQL and building with LLM APIs. Then come RAG, including how to evaluate its answers, AI agents with MCP and multi-agent patterns, AWS cloud foundations covering IAM users, roles and policies, Docker and containers, and a career launch module. The projects follow an engagement in order: customer discovery and solution design, integration with a customer system, then production deployment with value reporting.",
    diff: "It is the only program here sold level by level, each with its own published fee: Fundamentals (4 weeks), Associate (8 weeks) and Advanced (8 weeks), so you can stop after any level. Each level maps to an optional certification exam, from AWS (AIF-C01, SAA-C03, Generative AI Developer Professional) or Databricks (Generative AI Engineer Associate). The same content also runs as a 6-month or a 1-year SOTT Professional Diploma, and the 1-year route adds a live-project internship and a placement drive. Classes run in Arumbakkam or live online, in English or Tamil.",
    keep: "The page header says 16 weeks, while the three levels add up to 20. Fundamentals costs INR 25,999 including GST, but Associate (INR 64,999 and INR 77,999), Advanced (INR 83,999 and INR 1,00,999) and the 6-month diploma (INR 91,999 and INR 1,10,999, or 6 monthly payments of INR 16,499) each show two prices with no label saying which is current, and GST is not stated for the 6-month diploma. The 1-year diploma is INR 1,46,999 including GST (a list price of INR 1,68,999 is also shown), or 12 monthly payments of INR 12,999. Fine-tuning is not listed and handover is not named. AWS exam fees are paid to AWS separately, and the diploma page says the diploma is not a government-accredited academic qualification.",
    spec: {
        best: "Beginners in Chennai who want a staged path from Python to RAG and agents, in an Arumbakkam classroom or online, paying level by level",
        duration: "16 weeks (about 98 hours) per the FAQ; 4 + 8 + 8 weeks by level",
        fee: "From INR 25,999 incl. GST (Fundamentals); 1-year diploma INR 1,46,999 incl. GST",
        placement: "Placement assistance: resume reviews, mock interviews, referrals",
    },
};
const ARIVU = {
    title: "Arivu Skills: FDE Pro (Forward Deployed Engineer Course), Nungambakkam and Tambaram",
    short: "Arivu Skills",
    program: "Forward Deployed Engineer Course (FDE Pro)",
    provider: "Arivu Skills",
    page: { href: "https://arivuskills.com/forward-deployed-engineer-course-in-chennai/", label: "arivuskills.com" },
    duration: "Conflicting: about 12 weeks and 100 hrs (FAQ), 6 months (curriculum)",
    fee: "Not published",
    total: "Not published",
    feeSort: null,
    classroom: "Face to face offered at Nungambakkam and Tambaram; only FDE batch listed is in Bangalore",
    presence: "Branches at Tirumurthy Nagar, Nungambakkam and VOC Street, West Tambaram, from the Google listings (as ArivuPro Academy) that its FDE pages link to; the course page itself shows no Chennai street address",
    format: "Hybrid (live and recorded); the enquiry form also offers live online, face to face or recorded classes; 15-seat cohorts with eligibility gating",
    cert: "Arivu Skills certificate",
    placement: "“100% Placement Assistance”, not a guarantee",
    placementCalled: "100% Placement Assistance",
    placementWhat: "A 1-month career track with portfolio and case documentation, client engagement communication, a system design challenge and mock FDE interviews; the page also says the course is skill-readiness, not a placement guarantee",
    grid: [
        "Covered: Module 3 on production RAG and eval frameworks",
        "LangGraph and CrewAI agents; MCP not named",
        "Not listed",
        "Covered: deployment, infrastructure, observability",
        "Partly: guardrails, secrets management, a capstone security review",
        "A system design challenge in the career track; no module",
        "Client engagement and scoping; handover not named",
    ],
    rating: "4.8 on Google (452 reviews), Nungambakkam listing; 4.8 (10 reviews), Tambaram listing",
    what: "Eight modules: FDE foundations and mindset, applied LLM and agent engineering with LangGraph and CrewAI, production RAG with evaluation frameworks, enterprise integration, deployment and infrastructure, observability and reliability, client engagement and scoping, and an enterprise deployment capstone with a security review. A separate 1-month career track covers portfolio and case documentation, communication in client engagements, a system design challenge and mock FDE interviews.",
    diff: "Cohorts are capped at 15 seats, with eligibility checks before you join, according to the page. Observability and reliability get a module of their own, and Arivu Skills runs separate FDE pages for its Nungambakkam and Tambaram branches carrying the same eight-module syllabus.",
    keep: "The page gives conflicting durations: its FAQ says 100 hours delivered over roughly 12 weeks, the curriculum section says 6 months, and the career track adds a month. No fee is published. The only FDE batch the page lists is in Bangalore, with no Chennai batch shown, so confirm that a Chennai classroom batch is running before you enrol. The branch pages mention a Grant Thornton co-certified certificate in their introduction, while the certificate section names only Arivu Skills. MCP, fine-tuning and handover are not named.",
    spec: {
        best: "Learners near Nungambakkam or Tambaram who want a small-cohort hybrid FDE course",
        duration: "About 12 weeks and 100 hours per the FAQ; 6 months per the curriculum section",
        fee: "Not published",
        placement: "“100% Placement Assistance” on the page; not a guarantee",
    },
};
/** Learnbay's Chennai facts (the LEARNBAY factory's local line), reused in the rewritten review below */
const LB_LOCAL = "Chennai learners take the coursework live online; the Learnbay centre in Apeejay Business Centre, Haddows Road, Nungambakkam, runs optional classroom labs for project sessions and takes counselling visits Monday to Saturday.";
/** AIIQ Labs is in the national table; its delivery note (the AIIQ factory's local line, read 4 Dec 2026) stays under it */
const AIIQ_LOCAL = "AIIQ Labs' open batches for individuals meet online only; it keeps its Bangalore and Pune classroom delivery for corporate teams.";
const PROGRAMS = numbered([
    rw(LEARNBAY({
        classroom: "Optional classroom labs at Nungambakkam (project sessions); coursework live online",
        presence: "Apeejay Business Centre, Haddows Road, Nungambakkam: optional classroom labs and counselling visits; coursework live online",
    }, LB_LOCAL), {
        duration: "12 months; 400+ hrs taught live",
        fee: "INR 1,59,000 before GST",
        total: "INR 1,87,620 after GST",
        format: "Taught live online in weekday-evening or weekend batches",
        cert: "IIT Patna with IBM GenAI and Microsoft Azure AI, plus an AI Co-Lab project certificate",
        placement: "Dedicated placement cell, assured interviews, 350+ hiring partners",
        placementCalled: "Dedicated placement cell",
        placementWhat: "Dedicated placement cell with assured job interviews through Learnbay's hiring network. Referrals with no cap across 350+ hiring partners; 5+ mock rounds (technical, system design, client simulation); an ATS-ready resume via the AI Resume Lab; 3 years of Career Desk help",
        grid: ["Covered in a full module, with RAG evaluation", "Covered: MCP, ACP and A2A", "Covered: LoRA and QLoRA", "Covered: Kubernetes, LLMOps and AIOps", "Covered as a whole module (red-teaming, DR)", "Covered in a full module", "Covered in a full module ending in a handover package"],
        rating: "2,599 Google reviews averaging 4.7; 165 on Course Report averaging 4.5; 101 on SwitchUp averaging 4.69",
        what: "Read the syllabus in three layers. The build layer opens on the FDE role itself and on scoping GenAI use cases without writing code, then covers FastAPI, Git, SQL and NoSQL with auth and integration patterns; TypeScript, React and Next.js backed by a testing pyramid; LLM engineering on Azure OpenAI, including QLoRA and LoRA fine-tuning; enterprise RAG with permissions and its own evaluation; and agents across AutoGen, CrewAI, LangGraph, MCP, ACP, A2A, AWS Bedrock and voice. The production layer brings cloud on Kubernetes, Terraform and GitOps with LLMOps and AIOps, a module given wholly to disaster recovery, testing, reliability and security, and another to AI system design with enterprise architecture. The client layer is a dedicated FDE delivery module: discovery and scoping, prototypes inside days, delivery within the client's own environment, then handover. That makes twelve modules across 12 months and 4 terms, carrying 400+ live instructor-led hours. A Python bridge and an optional DSA track sit beside the core, a Demo Day capstone closes the program, and you finish by specialising in one of Cloud and Enterprise, Data and Analytics, or Software and SaaS.",
        diff: `Projects are where it pulls ahead. Across four terms it runs 80+ guided projects, and its 8 capstone and client-scenario projects are written as client engagements, each with its own need, deliverable and toolset. Capstones are drawn from 5 industries, and each learner logs 350+ project hours. Client skills are graded rather than lectured. The Client Pilot project has you run stakeholder discovery, write the SOW, show a working prototype inside 48 hours and leave behind runbooks and SLAs. Demo Day marks the capstone on five things: engineering quality, the business outcome, client handling, the demo, and security with reliability. Bring Your Own Project, AI Co-Lab projects with AI startups and 3 years on the Flexi Pass round it out. ${LB_LOCAL}`,
        keep: "Coding experience matters more than AI background here. The program is for IT professionals who already write code, and no earlier AI or ML study is expected. Java, JavaScript, C# and Go developers first take a Python bridge lasting 4 weeks. Weekday-evening and weekend batches keep the 12 months compatible with a full-time role, and the Flexi Pass runs for 3 years.",
        spec: {
            best: "Working coders: backend, full-stack, software, data, cloud and platform engineers",
            duration: "12 months, with 400+ hours taught live",
            fee: "18% GST on INR 1,59,000; no-cost EMIs across 6, 9 or 12 months",
            placement: "Dedicated placement cell with assured job interviews, 350+ hiring partners with unlimited referrals, 5+ mock interviews, career support for 3 years",
        },
    }),
    CREDO,
    IITM,
    SOTT,
    ARIVU,
]);
const N = PROGRAMS.length;
const LB = PROGRAMS[0];
const at = (provider) => PROGRAMS.find((pr) => pr.provider === provider);
/** programs whose syllabus names both discovery and handover (the grid's discovery column): Learnbay and Credo Systemz */
const DISCOVERY = 2;
/** the national online programs in the table (IITM Pravartak is reviewed here, so it is left out of the table) */
const NAT_EXCLUDE = ["iitm-pravartak"];
const NAT = NATIONAL.filter((n) => !NAT_EXCLUDE.includes(n.key)).length;
/* ---------- this page's tables, built from PROGRAMS (own column order, headers and captions) ---------- */
const table = (head, rows, caption, highlight = [0]) => ({
    type: "table",
    head,
    rows,
    ...(highlight ? { highlight } : {}),
    ...(caption ? { caption } : {}),
});
/** Chennai access straight after the name: the column every other city's table words differently */
const sideBySideTable = table(["#", "Provider", "Chennai access", "Certification", "Career help", "Fee as listed", "Length", "Program"], PROGRAMS.map((pr, i) => [String(i + 1), pr.short, pr.classroom, pr.cert, pr.placement, pr.fee, pr.duration, pr.program]));
/** worked backwards from the client: handover and system design first, fine-tuning last; graded for depth (fde-depth.ts, client 8 Dec 2026) */
const GRID_ORDER = [6, 5, 4, 3, 1, 0, 2];
const syllabusGrid = depthGrid(PROGRAMS, "Columns run backwards from the client: handover first, model tuning last. Every cell is graded from the module list each provider published, read on 8 Dec 2026.", GRID_ORDER);
const placementTable = table(["Program", "Label on the page", "What sits behind the label"], PROGRAMS.map((pr) => [pr.short, pr.placementCalled, pr.placementWhat]), `Career-help wording as each provider's own program page put it on ${READ}, next to what that page says you receive.`);
const ratingsTable = table(["Provider", "Reviews behind the score"], PROGRAMS.map((pr) => [pr.provider, pr.rating]), `Review counts and averages from Google, Course Report, Trustpilot and SwitchUp, noted on ${DATE}; Arivu Skills' two Google listings were read on 8 December 2026.`);
const presenceTable = table(["Provider", "Chennai presence", "How classes run"], PROGRAMS.map((pr) => [pr.short, pr.presence, pr.format]));
/* ---------- this page's versions of the kit's constant blocks ---------- */
const BACKGROUND = table(["Your current role", "Strengths you bring", "Gaps to close first"], [
    ["Data engineer or analyst", "Pipelines, SQL, experience with unclean client data", "Agents and LLM engineering, then scoping with clients in the room"],
    ["Backend or full-stack engineer", "Services, APIs and integration work", "Evaluation, agents and RAG to begin with; later, deployment and keeping costs down"],
    ["Cloud, DevOps or SRE", "Deployment, security and monitoring already in hand", "LLM applications, guardrails and retrieval"],
    ["Solutions or support engineer", "Client conversations and handovers, done many times", "Production Python, system design and deeper AI engineering"],
    ["Fresher", "Fundamentals and little else", "Learn to program and engineer properly, get a job, then take an FDE track"],
], undefined, null);
const FDE_JOBS = {
    type: "checklist",
    twoCol: false,
    items: [
        { title: "Scope it.", html: "Run discovery sessions with the client's business teams, then turn a vague brief into an AI solution with a price on it.", cross: false },
        { title: "Build it.", html: "Plug agents, retrieval and integrations into the client's live systems and data.", cross: false },
        { title: "Ship it.", html: "Clear security review, go live in production, then keep it monitored and on budget.", cross: false },
        { title: "Hand it over.", html: "Leave runbooks behind, train the client's people and measure what the business gained.", cross: false },
    ],
};
const SPECIALISATION_LIST = {
    type: "ul",
    items: [
        "<strong>Software and SaaS:</strong> think in-product copilots, agents that help developers, automated support desks and AI serving many tenants.",
        "<strong>Data and Analytics:</strong> think data agents, semantic layers, text-to-SQL and conversational BI.",
        "<strong>Cloud and Enterprise:</strong> think landing zones, modernising legacy estates, and AI kept private or air-gapped.",
    ],
};
const ROLES = table(["Where you want to go", "Learnbay program", "Length"], [
    ["Moving from IT into AI delivery at client sites", "Forward Deployed AI Engineer Program", "12 months"],
    ["Already 1+ years into an IT job", "GenAI and Agentic AI Master Program", "9 months"],
    ["SDEs and software developers", "SDE Master Program, GenAI and Agentic AI", "7-8 months"],
    ["Cloud, DevOps or SRE roles", "GenAI and Agentic AI for Cloud and DevOps", "7-8 months"],
    ["Team leads and managers", "GenAI and Agentic AI for Managers and Leaders", "6-7 months"],
]);
const SYLLABUS_PDF = {
    type: "report",
    kind: "PDF",
    title: "See every module behind the grid",
    text: "Learnbay's full FDE syllabus as a PDF, from the client delivery module to the three specialisations and the industry capstones.",
    cta: "Download syllabus",
};
const COMPARE = {
    type: "demoCta",
    lead: "compare",
    title: "Weighing a university-branded FDE course against Learnbay?",
    text: "One call with a counsellor, and your shortlisted program is set beside Learnbay's on syllabus, client projects, fees and EMI, and placement support.",
    points: ["Compared module by module", "Fee and EMI, side by side", "Placement support, side by side"],
    cta: "Compare My Shortlist",
};
const SKILL_GAP = {
    type: "skillGapCta",
    title: "Still unsure which program suits your profile?",
    text: "Spend 10 minutes on a short online test and find out where you stand against the skills the FDE role asks for.",
    cta: "Check Your AI Skill Gap",
    formLocation: "blog_review_skillgap",
};
/** the video's own title is kept (it is the YouTube title); the caption is this page's */
const VIDEO_BLOCK = VIDEO.type === "video" ? { ...VIDEO, caption: "A Learnbay walkthrough of India's FDE courses, including who each one does not suit." } : VIDEO;
/* ---------- headings (ids are reused by the in-page links, the facts strip and the links file) ---------- */
const H_READY = "Fee Against Job Readiness for the Chennai Shortlist";
const H_SYLLABUS = `Seven Skills Across ${N} Syllabi: Who Teaches the Client Half of the Job`;
const H_PLACEMENT = "Forward Deployed Engineer Courses in Chennai with Placement: Reading the Fine Print";
const H_MARKET = "GCCs, AI Labs and Live Openings: Chennai's FDE Job Market Going Into 2027";
const H_METHOD = "Our Scoring Method for the Chennai Shortlist";
const H_SALARY = "FDE Salaries in Chennai: Six Data Points From 2026";
const H_FORMAT = "Live Online or a Chennai Classroom: Picking the Format That Fits Your Week";
/* ---------- blocks ---------- */
const intro = [
    h2(`What Reading ${N} FDE Syllabi Showed Us About Chennai's Options`, "What we found"),
    p(`Analytics India Magazine counts ${ext(AIM_GCC_CHN, "more than 400 global capability centres")} in Chennai, and when we checked Naukri on ${DATE}, the city alone had 72 Forward Deployed Engineer openings.`),
    p("Training institutes have noticed. FDE courses now advertise from OMR and Velachery, and online programs carrying an IIT or IIIT name keep multiplying. A few are built for the role. Others are a Generative AI course from last year under a fresh label."),
    p(`So this guide reviews only what you can join in or from Chennai: Learnbay, three Chennai institutes with an FDE course and a local address (Credo Systemz, SOTT Academy and Arivu Skills), and the IITM Pravartak program from IIT Madras Research Park. The ${NAT} national online programs get one short table further down, each linked to its full review in our India comparison.`),
    p("We wanted one answer from each syllabus: does it teach what an FDE interview probes, from framing a client's problem to running AI inside their stack and passing it on to their team?"),
    // what an FDE is, in one answer (FDE ranking plan, 4 Dec 2026)
    { type: "note", html: "<p><strong>FDE, defined:</strong> part software engineer, part consultant, the forward deployed engineer works on the client side to scope a problem, build an AI fix on real company data, run it in production and pass it to the client's staff. Details are in <a href=\"/blogs/what-is-a-forward-deployed-engineer\">our guide to what an FDE is</a>.</p>" },
];
const overview = {
    type: "overview",
    title: "Honest Overview",
    sub: `${N} syllabi, boiled down before the detailed tables.`,
    featured: {
        need: "Top pick for working engineers",
        name: "Learnbay Forward Deployed AI Engineer Program",
        why: "Covers every stage of FDE work in a single track, from building and deploying to securing and handing over, and grades the client-facing work as projects. Classes are live online, with optional classroom labs and counselling visits at the Nungambakkam centre.",
        href: `#${reviewId(LB)}`,
        facts: ["12 months, 400+ live hours", "Weekday or weekend live batches", "EMI at no cost for 6, 9 or 12 months"],
        logos: [
            { src: `${ASSET}/images/figma/partner-iit-patna.webp`, alt: "IIT Patna Vishlesan I-Hub Foundation", width: 235, height: 68 },
            { src: `${ASSET}/images/figma/partner-ibm.webp`, alt: "IBM", width: 181, height: 68 },
            { src: `${ASSET}/images/figma/partner-microsoft.webp`, alt: "Microsoft", width: 306, height: 68 },
        ],
        cta: "Book Live Demo Session",
    },
    picks: [
        {
            need: "If you learn best in a Chennai classroom",
            name: "Credo Systemz",
            why: "80+ hours of practical training at Velachery or on OMR, in English or Tamil, with a syllabus that runs from discovery to handover. No fee is published.",
            href: `#${reviewId(at("Credo Systemz"))}`,
        },
        {
            need: "If you want a certificate from IIT Madras's innovation hub",
            name: "Futurense + IITM Pravartak",
            why: "Around 85 live hours over weekends, an IITM Pravartak Advanced Certificate and an optional 2-day immersion at IIT Madras Research Park. Futurense handles career support.",
            href: `#${reviewId(at("Futurense + IITM Pravartak"))}`,
        },
    ],
    found: [
        "FDE interviews check whether you can get AI running within a client's systems, which makes the client modules the deciding factor in any course.",
        `Only ${DISCOVERY} of the ${N} syllabi name both client discovery and handover: Learnbay's and Credo Systemz's.`,
        "Two run regular FDE classes in a Chennai classroom (Credo Systemz and SOTT Academy). We checked the address behind every FDE page that ranks for Chennai; the ones that teach elsewhere, or have no FDE course, are listed further down.",
    ],
    foot: `Learning from Chennai? Fees, EMI and the Nungambakkam lab and centre are listed on ${a(CITY, "Learnbay's Chennai FDE page")}.`,
};
const roi = {
    type: "roiForm",
    eyebrow: "Forward Deployed Engineer · Salary & ROI",
    title: "How much could you earn in an FDE role?",
    stats: [
        { value: "₹18-25 LPA", label: "Entry-level FDE pay across India (TeamLease Digital)" },
        { value: "72", label: "FDE openings in Chennai on Naukri, 4 Dec 2026" },
    ],
    source: { text: "Analytics India Magazine (Jul 2026, TeamLease Digital data); Naukri (Dec 2026)", href: `#${slug(H_SALARY)}` },
};
const sideBySide = [
    h2(`Best FDE Courses in Chennai for 2027: ${N} Programs in One Table`, `Top ${N} compared`),
    quick("Top spot: Learnbay, which learners rate 4.7 on Google. Its single track runs the whole FDE cycle (building, deploying, securing, handing over) with graded client projects and the largest count of published live hours in this comparison. For a Chennai classroom, Credo Systemz (Velachery and OMR) has the fullest local syllabus but no published fee, and SOTT Academy (Arumbakkam) prices each level on its page. Futurense + IITM Pravartak is the pick for a short certificate linked to IIT Madras's innovation hub. Arivu Skills runs 15-seat cohorts, though the only FDE batch on its page is in Bangalore."),
    sideBySideTable,
    note("How we scored", `seven criteria, client work first and Chennai access among them, each judged from the provider's own page as of ${READ}. <a href="#${slug(H_METHOD)}">Our method is explained below</a>.`),
    h3(H_READY),
    p("A lower fee is only good value if the course gets you ready for the job. This chart sets each program's fee order (lowest on the left, highest on the right, with no figures) against a job readiness score out of 10: depth across the seven FDE skills, live teaching time, graded client practice and career support."),
    ...readinessCharts(PROGRAMS, {
        title: "Chennai FDE programs: fee order against job readiness",
        caption: "Credo Systemz and Arivu Skills publish no fee, so they sit in the right-hand lane. SOTT Academy's place uses its first-level fee; its later levels and diplomas cost more, as its review sets out. Scores are worked out from each official page, read on 8 Dec 2026.",
    }),
    p("Learnbay is the only Chennai option at 10 of 10: full depth in all seven skills, 400+ live hours, client work graded in the Client Pilot and at Demo Day, and a dedicated placement cell with assured job interviews. Credo Systemz, Arivu Skills, SOTT Academy and Futurense + IITM Pravartak sit close together, each with 80 to 100 live hours and no graded client handover."),
    {
        type: "topPick",
        badge: "#1 for 2027 · Learner Rated 4.7",
        title: "Learnbay Forward Deployed AI Engineer Program",
        html: "Designed around <strong>IT professionals with 1+ years of experience</strong> ready to own AI at a client end to end (scoping, build, deployment, handover), with live teaching, graded client projects and placement support.",
        points: ["One track from build to handover, security included", "Live classes on weekdays or weekends", "AI Co-Lab work plus 80+ guided projects", "Dedicated placement cell, assured interviews", "Optional classroom labs at Nungambakkam"],
        primary: "Book Live Demo Session",
        secondary: { label: "Chennai Fees & Nungambakkam Centre", href: CITY },
        rating: "4.7 on Google · 2,599 reviews",
        download: "Download syllabus",
    },
];
const syllabus = [
    h2(H_SYLLABUS, "Syllabus compared"),
    quick(`Only Learnbay reaches full depth in all seven skills. Credo Systemz names all seven and reaches full depth in four (RAG, agents, fine-tuning and security); its deployment stops short of Kubernetes, and its nearest section to system design is solution architecture with SoW and pricing. ${DISCOVERY} of the ${N} name both client discovery and handover, and the other three stop at scoping.`),
    p("This grid is the quickest way to separate a genuine FDE course from relabelled GenAI training. Read it from the client's side: handover and system design on the left, model tuning on the right, and every cell graded from the module list rather than the sales copy: full depth, intermediate or beginner level, or not taught."),
    syllabusGrid,
    p("Three patterns came out of it."),
    p("<strong>Most courses stop before the handover.</strong> Only Learnbay and Credo Systemz name both ends of the engagement; Credo's last section is evals, observability and handover with runbooks and escalation paths. Futurense + IITM Pravartak teaches solution discovery and scoping in Module 6, SOTT Academy covers discovery and scoping at its Associate level with a customer discovery project, and Arivu Skills has a module on client engagement and scoping, yet none of the three names a handover, which leaves the client engagement ending at the demo."),
    p("<strong>Few teach system design as a module.</strong> AI system design with enterprise architecture is a full module at Learnbay and at no other program here. Credo Systemz comes closest, with a section on solution architecture, SoW and pricing and an architecture review in its capstone. Futurense + IITM Pravartak stops at architecture decisions, SOTT Academy at solution design inside its Advanced level, and Arivu Skills sets a system design challenge in its career track rather than in the syllabus."),
    p("<strong>Fine-tuning and agent protocols split the field.</strong> Learnbay, Credo Systemz (LoRA, QLoRA, PEFT) and Futurense + IITM Pravartak teach fine-tuning, and the first two take it to full depth; IITM Pravartak teaches it with Hugging Face but does not name parameter-efficient methods. SOTT Academy and Arivu Skills do not list it. MCP appears in three syllabi (Learnbay, Credo Systemz and SOTT Academy), and only Learnbay and Credo Systemz add A2A, the protocol that lets agents cooperate across a client's systems."),
    note("Quick tip", "Before enrolling anywhere, put one question to the provider: “In which graded module do I run client discovery, and in which do I hand the finished system to the client's people?” A reply that names a lecture instead of a graded project tells you the course ends at the demo stage."),
    SYLLABUS_PDF,
];
/* ---------- teaching time (client, 8 Dec 2026: decode the hours for learners; facts in fde-hours.ts) ---------- */
const teaching = teachingTime(PROGRAMS, {
    heading: "Classroom Hours in Chennai: How Much Is Taught Live?",
    quickHtml: "Learnbay teaches 400+ hours live over 12 months. The Chennai options sit between 80 and 100 hours: Credo Systemz states 80+ hours of practical training, SOTT Academy 98 live hours, IITM Pravartak about 85 and Arivu Skills 100 hours over about 12 weeks.",
    after: [
        p("That puts every Chennai option at about a quarter of Learnbay's live time or less. A shorter program can suit a learner who wants an overview of RAG, agents and deployment. The extra months are where deployments, security reviews and client handovers get practised until you can repeat them in an interview, and Learnbay adds 350+ hours of project work to its 400+ live hours for exactly that."),
        p(`Before you pay any Velachery, OMR or Arumbakkam institute, test its hours with the ${a(`${INDIA_BLOG}#six-ways-to-read-an-hours-claim`, "six checks in our India comparison")}.`),
    ],
});
const placement = [
    h2(H_PLACEMENT, "Placement compared"),
    quick("Learnbay runs a dedicated placement cell with assured job interviews, and it is the one program that quantifies its hiring network: 350+ partners for referrals and interview calls. Credo Systemz publishes no terms behind its “Placement Assurance 100%”, Arivu Skills says its “100% Placement Assistance” is not a placement guarantee, and a guaranteed offer is described nowhere in this list."),
    p("Every provider labels career help differently, so we went to what each official page lists:"),
    placementTable,
    p("Three points are worth noting."),
    p("<strong>Resume help and mock interviews are standard.</strong> Most programs offer both: SOTT Academy adds referrals, Futurense + IITM Pravartak a curated job board and referrals, and Arivu Skills a 1-month career track ending in mock FDE interviews. Learnbay's version is shaped around FDE rounds: 5+ mock interviews covering AI system design, deployment and client simulation, plus interview calls through 350+ hiring partners."),
    p("<strong>Check the small print behind the headline.</strong> Credo Systemz displays “Placement Assurance 100%” without published terms, and the help its page lists is career mentoring, interview preparation and career guidance. Arivu Skills describes its course as skill-readiness, not a placement guarantee, and Futurense + IITM Pravartak states that it does not guarantee employment."),
    p("<strong>The longer routes add more.</strong> SOTT Academy's 1-year diploma adds a live-project internship and a placement drive to the level-by-level course. Among the online programs in the table further down, the Varsity + IIT Delhi CEP page states that CEP gives no placement assistance (Varsity adds its own role-readiness layer), and ADaSci mentions no career service of any kind."),
    {
        type: "demoCta",
        title: "How does Learnbay's placement support work?",
        text: "In a live demo, a counsellor can show you the FDE-format mock interviews, how referrals run and what the 350+ partner network covers.",
        cta: "Book a Demo Session",
        formLocation: "blog_placement",
    },
];
const byBackground = [
    h2("Matching a Chennai FDE Program to the Work You Do Today", "By background"),
    quick("Chennai has a deep bench of backend, testing, data and cloud engineers, and each of those roles already covers part of FDE work. Pick the program that covers your missing half, then a specialisation that fits the clients you want to work for."),
    p("Picture a Java developer at an OMR services firm. Weeks of statistics will not help much. What that developer lacks is retrieval and agents built on client data, a safe route to production and the confidence to run a discovery meeting. A support or implementation engineer has the opposite gap: client conversations are routine, but production engineering depth is missing."),
    BACKGROUND,
    p("<strong>Specialisations set the programs apart.</strong> The Learnbay FDE track ends with three specialisations to choose from, so your last months point at the kind of clients you hope to serve:"),
    SPECIALISATION_LIST,
    p("In this comparison, specialisation tracks inside an FDE program are Learnbay's alone. The nearest thing elsewhere is the last module of the Futurense + IITM Pravartak program, where you pick a Salesforce, SAP or MuleSoft stack for a 4-hour enterprise apps unit."),
    {
        type: "band",
        label: "LEARNBAY · FORWARD DEPLOYED AI ENGINEER PROGRAM",
        title: "Scope, build, ship and hand over,",
        accent: "taught live online for Chennai.",
        text: "For IT professionals (1+ years of experience) who want AI out of the demo stage and running in a client's production systems, while keeping their job.",
        tags: [
            "12 months and 400+ live, instructor-led hours",
            "Agents on MCP and A2A, enterprise RAG, LLMOps and AIOps",
            "Graded client delivery: discovery, prototype and handover",
            "Pick one of three specialisations: Software & SaaS, Data & Analytics, Cloud & Enterprise",
            "IIT Patna, IBM and Microsoft certificates; optional classroom labs at Nungambakkam",
        ],
        links: [{ label: "See the Forward Deployed AI Engineer Program", href: PROGRAM_PAGE }],
        buttons: ["Book Live Demo Session"],
        stats: [
            { value: "12 months", label: "400+ live hours" },
            { value: "80+", label: "guided projects" },
            { value: "₹1,59,000", label: "+ 18% GST, No Cost EMI" },
        ],
    },
];
const EMI = {
    type: "demoCta",
    lead: "emi",
    title: "Weighing up the fee?",
    text: "At INR 1,59,000 (18% GST extra), the FDE program can be split into no-cost EMIs over 6, 9 or 12 months. One short call gives you the exact payable amount and an instalment plan.",
    points: ["No-cost EMI", "Itemised fee", "Total including 18% GST"],
    cta: "Get My EMI Plan",
};
/** this page's labels for the kit's review scaffolding (the facts inside each review are unchanged) */
const REVIEW_LABELS = [
    ["<strong>What is actually in it.</strong>", "<strong>On the syllabus.</strong>"],
    ["<strong>The part that differentiates it.</strong>", "<strong>Its edge.</strong>"],
    ["<strong>Keep in mind.</strong>", "<strong>Worth knowing first.</strong>"],
];
const SPEC_KEYS = { "Best for": "Who it suits", Duration: "Length", Fee: "Fee", Placement: "Career help" };
const relabel = (b) => {
    if (b.type === "p")
        return { ...b, html: REVIEW_LABELS.reduce((h, [from, to]) => h.replace(from, to), b.html) };
    if (b.type === "note" && b.html.includes("Each review covers")) {
        return quick("Every review follows one pattern: what the syllabus lists, the thing that sets the program apart, then the caveats worth checking first.");
    }
    if (b.type === "takeaways")
        return { ...b, title: "Why Learnbay comes first" };
    if (b.type === "chips")
        return { ...b, label: "Go straight to a review" };
    if (b.type === "spec")
        return { ...b, items: b.items.map((it) => ({ ...it, k: SPEC_KEYS[it.k] ?? it.k })) };
    return b;
};
const reviewBlocks = reviews(PROGRAMS, `Reviewed One by One: The ${N} Best Forward Deployed Engineer Courses in Chennai`, {
    takeaways: [
        "A single track covering the full FDE job: client delivery, system design, security, LLMOps and AIOps deployment, enterprise RAG, fine-tuning, and agents on MCP and A2A.",
        "Grades on the client work itself: discovery before a stakeholder panel, a prototype due in 48 hours and the handover package for a pilot.",
        "400+ instructor-led live hours, more than any other published figure here, plus AI Co-Lab projects with AI startups and 80+ guided projects.",
        "Three specialisations let you aim the last stretch at your target clients.",
        "IIT Patna, IBM and Microsoft certify it; teaching is live online, with optional classroom labs and counselling visits at the Nungambakkam centre.",
    ],
    afterFirst: {
        type: "cityCta",
        title: "Learning from Chennai?",
        text: "Fees, the EMI plan and placement details for this program are on the Chennai page, along with the Nungambakkam centre where a counsellor can meet you.",
        points: ["Live online classes on weekdays or weekends", "EMI with no added cost: 6, 9 or 12 months", "Optional classroom labs on Haddows Road"],
        href: CITY,
        cta: "Chennai fees, EMI & demo",
    },
    afterThird: COMPARE,
    afterSixth: SKILL_GAP, // not shown with 5 reviews; placed under the national table instead
    afterLast: EMI,
}).map(relabel);
const market = [
    h2(H_MARKET, "Chennai FDE job market"),
    quick("Chennai crossed 400 GCCs in 2026. Indeed data shows Indian FDE postings climbing nearly 19x within a year, and on 4 December 2026 Naukri carried 72 FDE openings in the city. Employers want engineers who can carry AI from a pilot into a client's production systems."),
    p("The numbers in detail:"),
    {
        type: "stats",
        cols: 2,
        items: [
            {
                value: "400+",
                text: "global capability centres operate in Chennai, with more than 2.1 lakh people on their rolls; new space is going up mainly along OMR, Porur, the Airport Corridor and Pallikaranai.",
                source: `${ext(AIM_GCC_CHN, "Analytics India Magazine")}, Sep 2026`,
            },
            {
                value: "72",
                text: "FDE openings for Chennai on Naukri, 59 of them office-based; Accenture, Wipro, Infosys and HCLTech were among the biggest posters.",
                source: `${ext(NAUKRI_CHN, "Naukri")}, read 4 Dec 2026`,
            },
            {
                value: "19x",
                text: "jump in Indian FDE postings between June 2025 and June 2026; Chennai is one of the cities with roles open.",
                source: `Indeed data, via ${ext(AIM_POSTINGS, "Analytics India Magazine")}, Oct 2026`,
            },
            {
                value: "55%",
                text: "share of Chennai's Q1 2026 office leasing taken by global capability centres, according to Cushman & Wakefield.",
                source: `${ext(DTNEXT_CORRIDORS, "DT Next")}, Sep 2026`,
            },
        ],
    },
    p(`AI work is following the centres in. In October 2026 LTM opened its ${ext(AIM_LTM, "BlueVerse Industrial AI Lab")} in Chennai, focused on vision AI, robotics, digital twins and industrial agents. FedEx added a ${ext(BW_FEDEX, "Data and AI GCC office")} in the city in November, and in September Starbucks picked Chennai for its ${ext(DTNEXT_STARBUCKS, "first India GCC")}, with about 800 tech roles.`),
    p("IT majors are not the only ones hiring. On 4 December 2026, FDE roles in Chennai were also posted by Pearson, Visteon, EPAM, Botminds and Blue Machines AI, with experience asks ranging from 1 to 4 years at Pearson to 14 to 18 years for an AI architect role at EPAM."),
    p(`For the current list of roles and the employers behind them, see ${a(`${CITY}#Job`, "open FDE jobs in Chennai")}.`),
    h3("The Four Jobs Inside One FDE Role"),
    p("An FDE sits with the client and keeps an AI system working where it actually has to live: on the client's data, under the client's security policies, in front of the client's users. The role splits four ways:"),
    FDE_JOBS,
    p("Plenty of AI courses handle the build step well. Hold the usual roundups of the <strong>best FDE courses in Chennai</strong> to all four, though, and most entries drop out."),
    {
        type: "skillGapCta",
        title: "Which of the four is your gap?",
        text: "A quick online test, 10 minutes long, measures your AI skills against the FDE role.",
        cta: "Check Your AI Skill Gap",
    },
];
/**
 * The 7 criteria, program by program. Every cell is read off this article's own tables (syllabus, placement,
 * Chennai access, fees and format). Yes = fully met, Partly = some of it, No = none, Not stated = the page does
 * not say. Client work: the "Discovery to handover" column. Build depth: RAG, agents + MCP and fine-tuning all
 * "Yes". Production depth: deploy + monitor, security and system design all "Yes". Live teaching: the format and
 * hours. Chennai access: a centre or campus in Chennai you can visit (an optional, paid immersion, or a branch with no
 * Chennai FDE batch listed = Partly). Fee transparency: an INR price with taxes stated (some levels priced two ways or
 * without tax = Partly). Placement support: interview preparation only, or a label with no published terms = Partly.
 */
const CRITERIA_HEAD = ["Program", "Client work", "Build depth", "Production depth", "Live teaching", "Chennai access", "Fee transparency", "Placement support"];
const CRITERIA = {
    "Learnbay + IIT Patna + IBM": ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
    // discovery to handover; RAG, MCP and fine-tuning; deployment, security and solution architecture all named;
    // classroom or live online; Velachery and OMR centres; no fee published; assurance with no published terms
    "Credo Systemz": ["Yes", "Yes", "Yes", "Yes", "Yes", "No", "Partly"],
    // handover not named; MCP not named; system design stops at architecture decisions; live weekend classes;
    // optional paid immersion in Taramani; INR 49,999 + 18% GST stated; job board, mocks and referrals
    "Futurense + IITM Pravartak": ["Partly", "Partly", "Partly", "Yes", "Partly", "Yes", "Yes"],
    // handover not named; fine-tuning not listed; deployment, security and design partly; classroom or live online;
    // Arumbakkam classroom; two unlabelled prices on later levels, GST not stated for the 6-month diploma;
    // resume reviews, mocks and referrals
    "SOTT Academy": ["Partly", "Partly", "Partly", "Yes", "Yes", "Partly", "Yes"],
    // handover not named; MCP and fine-tuning not named; security and design partly; hybrid live and recorded;
    // Chennai branches, but the only FDE batch listed is in Bangalore; no fee published; career track, not a guarantee
    "Arivu Skills": ["Partly", "Partly", "Partly", "Partly", "Partly", "No", "Partly"],
};
/** this page shows the criteria in its own order: client work, Chennai access and live teaching first */
const CRITERIA_ORDER = [0, 4, 3, 1, 2, 5, 6];
const CRITERIA_VIEW_HEAD = ["Program", ...CRITERIA_ORDER.map((i) => CRITERIA_HEAD[i + 1])];
const CRITERIA_VIEW = Object.fromEntries(Object.entries(CRITERIA).map(([k, r]) => [k, CRITERIA_ORDER.map((i) => r[i])]));
/** the most criteria any program other than #1 fully meets, and which programs reach it */
const yesCount = (pr) => CRITERIA[pr.provider].filter((c) => c === "Yes").length;
const NEXT_BEST = Math.max(...PROGRAMS.slice(1).map(yesCount));
const NEAREST = PROGRAMS.slice(1).filter((pr) => yesCount(pr) === NEXT_BEST).map((pr) => pr.short);
const NEAREST_NAMES = NEAREST.length > 1 ? `the nearest, ${NEAREST.slice(0, -1).join(", ")} and ${NEAREST[NEAREST.length - 1]}, fully meet` : `the nearest, ${NEAREST[0]}, fully meets`;
/** the kit's scorecard (it checks that Learnbay is the only all-Yes row), with this page's heading, intro and caption */
const scorecard = criteriaTable(PROGRAMS, CRITERIA_VIEW_HEAD, CRITERIA_VIEW, READ).map((b) => {
    if (b.type === "h3")
        return h3(`Scorecard: Where Each Chennai Option Lands on the Seven Tests`);
    if (b.type === "p") {
        return p(`Only Learnbay meets every one of the 7 criteria in full; ${NEAREST_NAMES} ${NEXT_BEST}. Each verdict below is taken from the syllabus, placement, fee and delivery tables earlier in this article:`);
    }
    if (b.type === "table") {
        return { ...b, caption: `How to read it: Yes, the criterion is fully met; Partly, only some of it; No, none of it; Not stated, the page gives no answer. All pages read on ${READ}; client work, Chennai access and live teaching come first because they matter most for a Chennai learner.` };
    }
    return b;
});
const method = [
    h2(H_METHOD, "How we scored"),
    quick(`We judged each program by the module list it publishes and set landing-page promises aside. Fees, duration, delivery and placement wording were all lifted from the official pages, checked on ${READ}.`),
    p("The ranking rests on seven criteria:"),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: null, html: "Client work. Discovery, scoping, demos and handover: are all four in the module list?", cross: false },
            { title: null, html: "Chennai access. Somewhere in Chennai you can physically walk into, a centre or a campus, rather than a city landing page alone", cross: false },
            { title: null, html: "Live teaching. Real-time hours with mentors, counted separately from recorded video and exams", cross: false },
            { title: null, html: "Build depth. Evaluated RAG, agents built on MCP, and fine-tuning", cross: false },
            { title: null, html: "Production depth. System design, security with guardrails, and deployment that is monitored", cross: false },
            { title: null, html: "Fee transparency. A stated INR price, with the tax treatment spelt out", cross: false },
            { title: null, html: "Projects and support. What you deploy, what the capstone asks of you and what the placement help actually consists of", cross: false },
        ],
    },
    ...scorecard,
    p("If a page contradicts itself on modules, fees or hours, we used the headline figure and flagged the conflict in that program's review."),
    note("Note", "Career help goes by several names here (“placement assistance”, “career support”, “placement assurance”), and the same words can cover very different help. Not one describes a guaranteed job offer; the placement section has the detail."),
];
const others = [
    ...nationalTable("Chennai", [...NAT_EXCLUDE]),
    p(`All ${NAT} are taught online; the in-person parts on offer are optional campus immersions at IIT Delhi and IIT Roorkee and upGrad's one campus day at IIIT Bangalore. ${AIIQ_LOCAL} The IITM Pravartak program from Futurense is reviewed in full above, because its home is IIT Madras Research Park in Chennai.`),
    SKILL_GAP,
    h3("FDE Pages That Rank for Chennai but Teach Elsewhere"),
    quick("Some FDE pages that surface in Chennai searches did not pass our address check, and several Chennai institutes turned out to have no FDE course at all, so none of them is ranked here. Self-paced courses are an inexpensive way to test your interest rather than a way to build a portfolio."),
    p("Two FDE courses whose pages mention Chennai but list classrooms in other cities (checked on 8 December 2026):"),
    {
        type: "ul",
        items: [
            "<strong>NareshIT.</strong> Both of its FDE pages (nareshit.in and nareshit.com) list only Hyderabad addresses, in Ameerpet, KPHB and JNTU, plus a USA office. Chennai appears only as a site-navigation link, with no Chennai centre or address for the FDE course.",
            "<strong>AnalytixLabs.</strong> Its FDE course lists classroom centres in Noida, Gurgaon and Bengaluru; Chennai appears only in a city dropdown.",
        ],
    },
    p("Institutes where we found no official FDE course page (searches on 8 December 2026, across Velachery, OMR, T Nagar, Anna Nagar and Tambaram):"),
    {
        type: "ul",
        items: [
            "<strong>Quality Thought.</strong> Hyderabad-based; we found no official FDE program page and no Chennai centre.",
            "<strong>Besant Technologies, Greens Technologies, FITA Academy, SLA Institute, Login360, Hope Tutors, Accord Info Matrix, ACTE and Qtree.</strong> Each comes up in Chennai course searches, but none had an official FDE program page when we looked.",
        ],
    },
    p("Three more that are online or exam-based:"),
    {
        type: "ul",
        items: [
            "<strong>School of Core AI.</strong> Twenty weeks of live online FDE classes that go from discovery through UAT to handoff, at INR 65,000; GST is not mentioned.",
            "<strong>Udemy, AI FDE by Ed Donner.</strong> Recorded video, about 21.5 hours, on agents, MCP, evals and how the handover conversation goes. Low-cost, and a sensible test of whether the role suits you.",
            "<strong>GSDC Certified Forward Deployed Engineer.</strong> Self-paced material, then an exam of 40 questions with a 65% pass mark. Priced in USD.",
        ],
    },
];
const ratings = [
    h2("Learner Ratings, Weighed Against Review Counts", "Learner ratings"),
    quick("Learnbay averages 4.7 over 2,599 Google reviews and 4.5 on Course Report, and the Chennai centre's own listing shows 4.5 from 43 reviews. Most scores below rate the whole provider, since the FDE course itself is new at every one of them."),
    p("Here is every provider's score next to the number of reviews behind it:"),
    ratingsTable,
    p("Always pair a rating with its review count. Credo Systemz's two Chennai listings score highly across thousands of reviews, and Arivu Skills' Nungambakkam listing across hundreds, but those reviews span every course each institute teaches, not the new FDE course alone. Arivu Skills' Tambaram listing rests on 10 reviews."),
];
const salaries = [
    h2(H_SALARY, "FDE salaries"),
    quick("On Glassdoor, the Chennai average for Forward Deployed Engineers is about ₹12.4 LPA, though only 4 salaries feed it. TeamLease Digital's national band for entry-level FDEs is ₹18-25 LPA, and two live Chennai listings on Naukri advertised ₹14-16 LPA and ₹15-30 LPA."),
    {
        type: "table",
        head: ["Source", "What it measures", "Figure"],
        rows: [
            ["Glassdoor, Chennai (Dec 2026)", "Average self-reported pay (4 salaries)", "About ₹12.4 LPA; typical range ₹11.6-13.0 LPA"],
            ["Glassdoor, India (Dec 2026)", "Average self-reported base pay (50 salaries)", "₹12.6 LPA approx.; base pay spans ₹9-18 LPA"],
            ["levels.fyi, India (Dec 2026)", "Median total compensation (15 salaries)", "About ₹31.7 LPA"],
            ["TeamLease Digital (2026)", "Entry-level FDE pay, India", "₹18-25 LPA"],
            ["TeamLease Digital (2026)", "Senior FDE pay, India", "Up to ₹85 LPA or more"],
            ["Naukri, Chennai listings (Dec 2026)", "Pay advertised on two live roles", "₹14-16 LPA (3-5 yrs, Eazymed); ₹15-30 LPA (6-11 yrs, Wipro)"],
        ],
    },
    p(`Where these come from (each checked on 4 December 2026): ${ext(GD_CHN, "Glassdoor Chennai")}, ${ext(LEVELS_IND, "levels.fyi")}, ${ext(GD_IND, "Glassdoor India")}, ${ext(NAUKRI_CHN, "Naukri")}, and ${ext(AIM_IT, "Analytics India Magazine, Jul 2026")} for the TeamLease Digital bands. These are market figures; none of them tracks what a course's learners earn.`),
    p("Treat each tier on its own terms. Platform averages include everyone carrying the title, renamed support roles among them. Staffing-firm and job-listing figures reflect engineers hired for client deployments, and levels.fyi counts total compensation, not base salary."),
    p("Whichever tier you look at, the deployments you can point to shape your offer more than the certificate on your profile."),
    {
        type: "demoCta",
        title: "Targeting one of these FDE pay bands?",
        text: "Book a live demo to see where the program trains the client-side and deployment skills these pay bands reward.",
        cta: "Book Live Demo Session",
    },
];
const classroom = [
    h2(H_FORMAT, "Online vs classroom"),
    quick("Two programs run regular FDE classes in a Chennai classroom: Credo Systemz at Velachery and on OMR, and SOTT Academy in Arumbakkam. Arivu Skills offers face-to-face classes at its Nungambakkam and Tambaram branches, but the only FDE batch on its page is in Bangalore. Futurense + IITM Pravartak offers a 2-day immersion at IIT Madras Research Park as an option, while Learnbay teaches live online and runs optional classroom labs at its Nungambakkam centre. A classroom suits you if self-study has stalled for you in the past; live online suits late shifts and evening client calls."),
    presenceTable,
    p(`Learnbay's Chennai centre is in Apeejay Business Centre on Haddows Road, roughly 1.1 km from Thousand Lights metro station on the Blue Line. It opens 10 AM to 6 PM from Monday to Friday and 10 AM to 3 PM on Saturday. The centre takes counselling visits and runs optional classroom labs for project sessions; the coursework itself is taught live online. Directions are on ${a(`${CITY}#Centre`, "the Nungambakkam centre section of our Chennai page")}.`),
];
/** the kit's lineup cards, with this page's pills, card copy and stat labels (same programs, facts and links) */
const CARD_COPY = [
    {
        pitch: "Enterprise AI taken from design through deployment, for working engineers",
        points: ["Agentic engineering, enterprise AI and advanced RAG.", "Pick a track: Software & SaaS, Data & Analytics or Cloud.", "An optional DSA track readies you for product-company interviews."],
    },
    {
        pitch: "Building GenAI and agentic AI systems as an engineer",
        points: ["Pick SDE, Data Analyst or Cloud & DevOps as your role track.", "Electives by domain: BFSI, retail, manufacturing.", "Two months given to live projects and domain electives."],
    },
    {
        pitch: "Running and building AI infrastructure at scale",
        points: ["Specialise by role across DevOps and cloud.", "Reliability, cost, pipelines and infrastructure at scale.", "A certification track with IBM and Microsoft."],
    },
    {
        pitch: "Adding agents and GenAI to a software developer's stack",
        points: ["Fold GenAI into the software stack you work in today.", "Build AI agents that act autonomously.", "Prep for top SDE roles with DSA and system design."],
    },
];
const LINEUP_STAT_LABELS = ["Range of published fees (INR)", "Scoring criteria", "Syllabus skills checked", "Name discovery and handover in the syllabus"];
const lineupBlock = (() => {
    const b = lineup(PROGRAMS, DISCOVERY);
    if (b.type !== "lineup")
        return b;
    return {
        ...b,
        pills: [`${N} Chennai options compared`, "7 criteria applied"],
        cards: b.cards.map((c, i) => ({ ...c, ...(CARD_COPY[i] ?? {}) })),
        stats: b.stats.map((s, i) => ({ ...s, label: LINEUP_STAT_LABELS[i] ?? s.label })),
    };
})();
const byRole = [
    h2("Where the FDE Track Sits Among Learnbay's Role-Based Programs", "Learnbay by role"),
    quick("Each Learnbay track is built for a different role. If client-facing AI delivery is the goal, the FDE program fits; the other tracks cover building AI without the client layer."),
    ROLES,
    p(`Mapping out the move from Chennai? See ${a(CITY, "Learnbay's FDE fees and EMI for Chennai")}.`),
    p(`More interested in building AI than in delivering it to clients? Look at the ${a(AI_CITY, "AI course in Chennai")} instead.`),
    lineupBlock,
];
const choose = [
    h2("A Ten-Point Test for Forward Deployed Engineer Courses in Chennai", "What a good course includes"),
    quick("Strong FDE programs in 2027 share three traits: client discovery, deployment and handover appear as named modules, the course ends in work you actually deployed, and the entry level suits your background. Ten checks follow."),
    p("Lay the module lists out side by side, and twenty minutes or so is enough to rank the <strong>best FDE courses in Chennai</strong> for your own situation."),
    p("Look for a program that:"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: null, html: "Turns client discovery and scoping into a graded project, not a one-off talk.", cross: false },
            { title: null, html: "Ends with you handing the system over, complete with runbooks, client team training and success metrics.", cross: false },
            { title: null, html: "Lists RAG with evaluation and access control by name; “Generative AI” alone is not enough.", cross: false },
            { title: null, html: "Has you build agents that call tools, use MCP and follow agent-to-agent patterns.", cross: false },
            { title: null, html: "Covers cloud deployment along with rollback, monitoring and keeping costs in check.", cross: false },
            { title: null, html: "Teaches AI security: prompt injection, guardrails, access control.", cross: false },
            { title: null, html: "Includes AI system design, so you can argue for an architecture.", cross: false },
            { title: null, html: "Is taught live by mentors who take questions.", cross: false },
            { title: null, html: "Shows its INR fee and states how taxes apply.", cross: false },
            { title: null, html: "Describes placement support precisely: mock interviews, referrals, partner companies.", cross: false },
        ],
    },
    p(`Learnbay's ${a(PROGRAM_PAGE, "Forward Deployed AI Engineer Program")} ticks every one of the ten, and the 3-year Flexi Pass lets you set your own speed.`),
    {
        type: "demoCta",
        title: "Test Learnbay’s program against the ten points",
        text: "In a live demo, we go through where each point sits inside the Forward Deployed AI Engineer Program.",
        cta: "Book Live Demo Session",
    },
];
const mistakes = [
    h2("Five Mistakes Chennai Learners Make When Comparing Programs", "Five mistakes"),
    quick("Most poor picks start the same way: the course title gets read first and the module list last."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Buying a relabelled GenAI course.", html: "No discovery, deployment or handover in the module list means the “FDE” is only on the cover.", cross: true },
            { title: "Trusting a city page without checking the address.", html: "Some pages ranking for Chennai searches belong to institutes whose classrooms are in Hyderabad, Noida, Gurgaon or Bengaluru, and one local FDE page lists its only batch in Bangalore.", cross: true },
            { title: "Treating an IIT-linked certificate like an IIT degree.", html: "IITM Pravartak issues the Futurense certificate, and the Varsity page records that CEP, IIT Delhi provides no placement help. A famous name does not put client work into a syllabus.", cross: true },
            { title: "Taking “placement assurance” to mean a job.", html: "None of these programs describes a guaranteed offer. Check what the support consists of: mock interviews, referrals, partner networks.", cross: true },
            { title: "Ignoring the entry requirements.", html: "Most FDE programs expect you to write code already. Find out what day one assumes before you pay.", cross: true },
        ],
    },
];
const video = [
    h2("Watch: The Scoring Method Behind This Chennai Ranking", "Video guide"),
    VIDEO_BLOCK,
    p(`For the all-India ranking, read our comparison of ${a(INDIA_BLOG, "forward deployed engineer courses across India")}.`),
];
const bottom = [
    h2(`So Which of the ${N} Should a Chennai Engineer Choose?`, "Bottom line"),
    p("Read past the titles and Chennai's FDE options sort into three groups."),
    p("First come exam badges and short courses: 28 to about 100 hours that cover the vocabulary and finish with one capstone or an exam. The second group leans on an institute's name; the credential gets you past resume screening, while live hours and support stay limited. The smallest group, the third, teaches the whole job (building, shipping, securing and handing over) with enough live teaching and project work to carry an interview."),
    p("FDE hiring happens in that third group. Clients pay engineers to put systems into production, not to build demos."),
    p(`For a working IT professional in Chennai who wants the complete path, our pick is ${a(PROGRAM_PAGE, "Learnbay's Forward Deployed AI Engineer Program")}. Across 400+ live hours you work through agents, RAG, deployment, security and system design, and the client side earns its own grades: a discovery round, a prototype inside 48 hours and the package you hand over.`),
    p(`The certificate set: IIT Patna (issued with Vishlesan I-Hub Foundation), IBM and Microsoft, with a project certificate for the AI Co-Lab work on top. You close with a specialisation chosen from three, while the ${a(CO_LAB, "AI Co-Lab")} puts you to work with AI startups. Fees, EMI and the Nungambakkam centre are covered on our ${a(CITY, "forward deployed engineer course in Chennai")} page.`),
    p("Need a Chennai classroom? Credo Systemz has the fullest local syllabus, from discovery to handover, at Velachery or on OMR, though it does not publish its fee. SOTT Academy in Arumbakkam prices each level on its page and suits beginners starting from Python. Want a short certificate linked to IIT Madras's innovation hub above all? Futurense + IITM Pravartak fits: around 85 live hours at weekends, with Futurense handling career support. Arivu Skills runs 15-seat cohorts near Nungambakkam and Tambaram, but confirm a Chennai batch first. If a university name on an online certificate matters more, the national programs are compared in our India guide."),
    p(`The complete review of ${a(`#${reviewId(LB)}`, "the strongest FDE course for working professionals")} sits first in our ranking: modules, live hours, fee and placement.`),
    p("<strong>Or start from your situation:</strong>"),
    {
        type: "table",
        head: ["Your situation", "Start here", "Why"],
        rows: [
            ["A year or more in IT; you are after live classes, interview prep and client projects", a(PROGRAM_PAGE, "Forward Deployed AI Engineer Program"), "One live online track for the entire FDE job; optional classroom labs at Nungambakkam"],
            ["You need regular classes in a Chennai classroom", "Credo Systemz", "Classes in Velachery or on OMR, in English or Tamil; discovery to handover in the syllabus; no published fee"],
            ["A short certificate tied to IIT Madras's innovation hub matters most", "Futurense + IITM Pravartak", "Around 85 live weekend hours, an IITM Pravartak certificate and career support from Futurense"],
            ["You are starting from Python and want to pay level by level", "SOTT Academy", "Arumbakkam classroom or live online; from INR 25,999 incl. GST for the Fundamentals level"],
            ["You want a small cohort near Nungambakkam or Tambaram", "Arivu Skills", "15-seat hybrid cohorts; no fee published, and the only FDE batch listed is in Bangalore"],
            ["An IIT or IIIT name on an online certificate is the priority", a(`${INDIA_BLOG}#${NATIONAL[0].anchor}`, "University-backed online programs"), "Taught online; compared in full in our India guide"],
        ],
        highlight: [0],
    },
    {
        type: "report",
        kind: "PDF",
        title: "Download the Learnbay FDE syllabus",
        text: "One PDF with every module of the Learnbay FDE program, including client delivery, all three specialisations and the industry capstones.",
        cta: "Download syllabus",
    },
    p("Ranking matters less than fit. The <strong>best FDE courses in Chennai</strong> for you are the ones whose syllabus mirrors the job: a client, that client's systems, a handover at the end. Choose one that puts you through all three, get a first project deployed early and start applying before the course ends."),
];
/* ---------- FAQ: comparison intent (the city page answers demand, Chennai salary and who hires) ---------- */
const FAQ = [
    {
        q: "Which is the best FDE course in Chennai in 2027?",
        a: "Learnbay's Forward Deployed AI Engineer Program ranks first in our 2027 comparison. Its one track takes in graded client delivery, system design, security, LLMOps-based deployment, MCP and A2A agents and enterprise RAG, over 400+ live hours and with IIT Patna, IBM and Microsoft certification. Teaching is live online, with optional classroom labs and counselling visits at the Nungambakkam centre. Futurense + IITM Pravartak suits anyone after a short certificate from IIT Madras's innovation hub, and Credo Systemz (Velachery and OMR) or SOTT Academy (Arumbakkam) suits anyone who needs a Chennai classroom.",
    },
    {
        q: "Which Chennai FDE course suits working professionals best?",
        a: "The Learnbay program. Pick Monday-to-Thursday evenings (8:00 PM to 10:30 PM IST) or weekend mornings; the 12 months add up to 400+ live hours and you never leave your job. The shorter weekend alternative is Futurense + IITM Pravartak, at about 85 live hours over 3 to 4 months.",
    },
    {
        q: "What do FDE courses in Chennai cost?",
        a: "The course that costs least is the one that gets you hired, since a cheap course you later have to repeat costs a second fee and months of your time. Learnbay is the only Chennai option at 10 of 10 on our job readiness score. Among the programs reviewed here, SOTT Academy starts lowest at INR 25,999 including GST for its 4-week Fundamentals level, rising to INR 1,46,999 including GST for its 1-year diploma. The IITM Pravartak program from Futurense is INR 49,999 + 18% GST, or INR 58,999 in all (the FAQ on its page says INR 50,000 + GST). Learnbay is INR 1,59,000 before 18% GST, with no-cost EMI available over 6, 9 or 12 months. Credo Systemz and Arivu Skills publish no fee. The online programs in our India comparison range from INR 15,999 (ADaSci's self-paced CFDE) to INR 3,99,000 (Scaler).",
    },
    {
        q: "Which FDE courses have a classroom in Chennai?",
        a: `Two of the ${N} ranked here run regular FDE classes in a Chennai classroom: Credo Systemz in Velachery and on OMR, and SOTT Academy in Arumbakkam. Arivu Skills lists face-to-face classes at its Nungambakkam and Tambaram branches, though the only FDE batch on its page is in Bangalore. Futurense + IITM Pravartak has an optional 2-day immersion at IIT Madras Research Park, while Learnbay teaches live online and runs optional classroom labs at its Nungambakkam centre.`,
    },
    {
        q: "Does IIT Madras offer a forward deployed engineer course?",
        a: "No IIT Madras department runs one. The nearest option is the Futurense + IITM Pravartak Advanced Executive Program in Forward Deployed AI Engineering, whose Advanced Certificate comes from IITM Pravartak, the Technology Innovation Hub of IIT Madras, based at IIT Madras Research Park in Taramani. Teaching is online at weekends for about 85 hours, with an optional 2-day immersion on campus. We did not find an FDE program at Anna University, SRM, VIT Chennai, Sathyabama or Saveetha.",
    },
    {
        q: "Does placement assistance mean a guaranteed job?",
        a: "No. Assistance improves your chances (referrals, mock interviews, resume work, career support), while a guarantee would promise an offer, and none of these programs does. At Learnbay it means referrals without a cap to 350+ hiring partners, five or more mock interviews, the AI Resume Lab and 3 years of Career Desk support.",
    },
    {
        q: "What is the day-to-day work of a forward deployed engineer?",
        a: "An FDE is the engineer who goes to the client's side to get an AI system working in the real world. The week can include a discovery session with business users, wiring retrieval and agents into the client's own data, steering the build through security review and into production, then writing runbooks and training the people who will run it after the FDE leaves.",
    },
    {
        q: "Can I study FDE in Tamil in Chennai?",
        a: "Yes, at two institutes. Credo Systemz and SOTT Academy both offer their FDE courses in English or Tamil, according to their pages. Learnbay and Futurense + IITM Pravartak teach in English.",
    },
    {
        q: "Can freshers take an FDE course in Chennai?",
        a: "A few programs accept them, but FDE is a hard role to enter straight from college. Futurense + IITM Pravartak takes graduates with 50% marks who clear a pre-screening test, Credo Systemz says its course suits freshers, and SOTT Academy's Fundamentals level starts from Python basics. Most programs here, Learnbay's included, assume at least a year of IT or coding experience. Most freshers are better off getting solid at programming first, then joining an FDE track once they are employed.",
    },
    {
        q: "Is any FDE certification worth having?",
        a: "Yes, as an addition to real work. An exam-based certificate such as ADaSci's CFDE or the GSDC credential proves you know the terms, but FDE interviewers dig into the deployments behind you: what went live, what failed at the client and how the handover played out. Collect those stories in a program first, then add a certificate.",
    },
    {
        q: "Can a course under 100 hours get me hired as an FDE?",
        a: "Seldom by itself. Credo Systemz gives 80+ practical hours, Futurense + IITM Pravartak about 85, SOTT Academy about 98 and Arivu Skills about 100, each by its own FAQ; among the online programs, ADaSci's standard track is 28 self-paced hours. You will pick up the vocabulary, but not the amount of deployed, secured and handed-over work interviewers ask about. These courses make most sense for engineers who already ship production systems.",
    },
    {
        q: "How long before I am job-ready as an FDE?",
        a: "Anything from about 80 hours of practical training (Credo Systemz) up to a full year (Learnbay's 12 months, or SOTT Academy's 48-week diploma). Alongside a full-time job, 6 to 12 months is the usual span for covering RAG, deployment, client delivery, agents and security, and for building the deployed projects that interviews focus on.",
    },
    {
        q: "What belongs in a 2027 FDE syllabus?",
        a: "Seven: discovery and scoping with a client, RAG with evaluation and access control, agents on MCP, deployment you monitor and keep within cost, AI security with guardrails, AI system design, and handover backed by runbooks. Without the first and the last, it is a GenAI course dressed up as FDE training.",
    },
    {
        q: "How does FDE pay in Chennai compare with national figures?",
        a: "Data for Chennai alone is limited. Glassdoor's Chennai average of about ₹12.4 LPA comes from just 4 salaries, close to its national base average of about ₹12.6 LPA from 50. TeamLease Digital puts entry-level FDE pay in India at ₹18-25 LPA, and in December 2026 two live Chennai listings on Naukri advertised ₹14-16 LPA (Eazymed) and ₹15-30 LPA (Wipro).",
    },
    {
        q: "AI engineer or forward deployed engineer: what separates the two?",
        a: "Where the system lives. An AI engineer builds it; an FDE builds it within a client's business, which adds discovery, security review, hooking into the client's systems, deployment and handover. That client-facing half is the part most AI courses leave untaught.",
    },
    {
        q: "Should I choose an online FDE course or a Chennai classroom?",
        a: "Go for a classroom if you have tried self-study and stalled, and can reach Velachery, OMR or Arumbakkam reliably after work. Late shifts or client calls point to live online instead; you can still question mentors in real time, which recorded video does not allow. Learnbay's live online batches run on weekday evenings or weekends, and its Nungambakkam centre runs optional classroom labs for project sessions.",
    },
];
/* ---------- the article ---------- */
const body = [
    ...intro,
    overview,
    { type: "mobileCover", src: COVER, alt: `Best Forward Deployed Engineer Courses in Chennai, 2027: ${N} programs compared`, width: 1200, height: 470 },
    p(`We went through the published syllabus of ${N} programs that Chennai learners can join, module by module, leaving the brochure claims aside. Then we confirmed where each one is actually taught and looked at what learners say about each provider on Google, Course Report and Trustpilot.`),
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
export const fdeChennaiBlog = buildFdeBlog({
    slug: FDE_CHENNAI_BLOG_SLUG,
    title: `${N} Best Forward Deployed Engineer (FDE) Courses in Chennai 2027`,
    description: `Comparing the best forward deployed engineer courses in Chennai: ${N} FDE programs weighed on syllabus, client projects, fees, placement support and Chennai access.`,
    canonical: URL,
    ogImage: OWN("/images/blog/best-fde-courses-chennai-og.webp"),
    keywords: "best forward deployed engineer courses in chennai, best fde course in chennai, top fde courses in chennai, fde course comparison chennai, forward deployed engineer institutes in chennai, fde courses in chennai with placement, iit madras fde course",
    h1: `Best Forward Deployed Engineer Courses in Chennai (2027): ${N} Compared`,
    h1Highlight: `${N} Compared`,
    eyebrow: "FDE careers · Chennai · 2027",
    category: "AI careers, Course comparison",
    standfirst: `We checked syllabus, fees and placement terms for ${N} Forward Deployed Engineer programs you can join in Chennai: Learnbay, three Chennai institutes and the IITM Pravartak program from IIT Madras Research Park. Only ${DISCOVERY} name both client discovery and handover, two run regular FDE classes in a Chennai classroom, and none describes a guaranteed job offer.`,
    caption: null,
    facts: [
        { value: "400+", label: "GCCs operating in Chennai", href: `#${slug(H_MARKET)}` },
        { value: "₹18-25 LPA", label: "entry-level FDE pay, India-wide", href: `#${slug(H_SALARY)}` },
        { value: `${DISCOVERY} of ${N}`, label: "syllabi name discovery and handover", href: `#${slug(H_SYLLABUS)}` },
        { value: `2 of ${N}`, label: "hold regular classes in a Chennai classroom", href: `#${slug(H_FORMAT)}` },
    ],
    published: "2026-12-11T00:00:00+05:30",
    modified: "2026-12-11T00:00:00+05:30",
    cover: { src: COVER, alt: `Best Forward Deployed Engineer Courses in Chennai, 2027: ${N} programs compared`, width: 1200, height: 470 },
    finalCta: {
        title: "Have a Learnbay counsellor check your FDE shortlist",
        text: "Name any two programs on your list; in 15 minutes a counsellor compares them module by module.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "Best FDE Courses in Chennai",
    disclosure: `This comparison comes from Learnbay, the Bengaluru institute that has trained 35,000+ learners since 2015, moving from data science into GenAI, Agentic AI and FDE work. Its program sits at #1 after the same 7 criteria applied to all ${N}.`,
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Fee vs readiness", href: `#${slug(H_READY)}` },
        { label: "Placement", href: `#${slug(H_PLACEMENT)}` },
        { label: "Syllabus", href: `#${slug(H_SYLLABUS)}` },
        { label: "Top pick", href: `#${reviewId(LB)}` },
    ],
    itemList: itemList(URL, `${N} Best Forward Deployed Engineer Courses in Chennai (2027)`, PROGRAMS),
    related: ["best-forward-deployed-engineer-courses-in-india", "best-forward-deployed-engineer-courses-in-bangalore", "ai-jobs-in-india"],
    body,
    links: FDE_CHENNAI_BLOG_LINKS,
    panel: FDE_CHENNAI_BLOG_PANEL,
    faq: { heading: "Comparing FDE Courses in Chennai: Your Questions", items: FAQ },
    compared: N,
});
