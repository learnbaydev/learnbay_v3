import { teachingTime } from "./fde-hours";
import { depthGrid, readinessCharts } from "./fde-depth";
import { FDE_INDIA_BLOG_LINKS, FDE_INDIA_BLOG_PANEL } from "./fde-india-blog-links";
import { ADASCI, AIIQ, AIM_IT, AIM_POSTINGS, CO_LAB, FUTURENSE, IK, LEARNBAY, PROGRAM_PAGE, SCALER, UPGRAD, VARSITY, a, buildFdeBlog, criteriaTable, ext, h2, h3, itemList, lineup, numbered, p, placementTable, presenceTable, quick, ratingsTable, reviewId, reviews, sideBySideTable, slug, } from "./fde-blog-kit";
import { ASSET } from "@/v3/lib/asset";
const OWN = (p) => (/^https?:/.test(ASSET) ? `${ASSET}${p}` : `https://www.learnbay.co${ASSET}${p}`);

/**
 * /blogs/best-forward-deployed-engineer-courses-in-india (published 20 Oct 2026 as JSON; redesigned 4 Dec 2026 into
 * the copy template, in the structure and voice of the Bangalore FDE blog). The URL, the published date and the
 * India keyword stay; the old 8-program ranking (Udemy and GSDC as reviews, unverified market figures) is replaced
 * by 10 programs read from their official pages on 4 Dec 2026.
 *
 * Keyword split (no cannibalisation): this blog owns the India comparison ("best forward deployed engineer courses
 * in India", "best FDE course in India"). Each city blog owns its city comparison and each city course page owns
 * "FDE course in <city>"; both are linked from the "by city" section. The program page owns the enrol intent.
 *
 * Uniqueness rewrite (4 Dec 2026): every review (what / diff / keep), the takeaways, the CTAs and all prose are
 * written for this blog only, so none of it repeats the kit or the city blogs. Facts are unchanged. Parity with the
 * Bangalore blog: the role section links the AI courses comparison and an AI program, the video section links the
 * Bangalore comparison, and the market and delivery sections link the city hub and a city course page.
 *
 * Second uniqueness pass (7 Dec 2026): everything the kit would print in identical words on every FDE blog is
 * written here for this blog only. rw() restates each Program's table-facing fields (format, cert, placement,
 * placementWhat, grid, rating, duration, spec) in this blog's words; the kit's tables are re-laid out (own column
 * order, headings and captions; the fee table keeps its lowest-to-highest sort); the review labels, the scorecard
 * lead-in and the lineup cards are reworded; and the kit's constant blocks (background and role tables, the FDE week,
 * specialisations, syllabus report, compare and skill-gap CTAs, video caption) are replaced by local blocks that say
 * the same thing. No fact, figure, date, verdict, section, CTA, card, FAQ or link was added or removed.
 *
 * Dropped as unverified (research, 4 Dec 2026): Business Standard's 250-270 open roles and Coforge, EPAM and
 * Bengaluru-share figures (paywalled, not visible), CIEL HR's "~1,200 fully equipped" and ₹35-90 lakh bands, and
 * TeamLease's ~₹40 lakh and 23.7% / 16% premiums. Krish Naik's bootcamp stays out (client, 3 Dec 2026: not
 * comparable). Corrected: Interview Kickstart's certificate (ASU Thunderbird, weeks 1-11), Scaler's program name,
 * ADaSci's hours (28) and USD-first price, GSDC's validity ("Lifetime Validity"), Glassdoor (₹12.6 LPA, 50
 * salaries) and levels.fyi (median ₹31.7 LPA, 15 salaries).
 */
export const FDE_INDIA_BLOG_SLUG = "best-forward-deployed-engineer-courses-in-india";
const URL = `https://www.learnbay.co/blogs/${FDE_INDIA_BLOG_SLUG}`;
const COVER = `${ASSET}/images/blog/best-fde-courses-india-cover-1200.webp`;
const DATE = "4 December 2026";

const CITY_BLOG = (city) => `/blogs/best-forward-deployed-engineer-courses-in-${city}`;
const CITY_PAGE = (city) => `/artificial-intelligence/forward-deployed-engineer-course-in-${city}`;
const AI_INDIA_BLOG = "/blogs/best-ai-courses-in-india-compared";
const GENAI_PROGRAM = "/genai-agentic-ai-program";

// salary platforms, read 4 Dec 2026
const GLASSDOOR = "https://www.glassdoor.co.in/Salaries/forward-deployed-engineer-salary-SRCH_KO0,25.htm";
const AMBITIONBOX = "https://www.ambitionbox.com/profile/forward-deployed-software-engineer-salary";
const LEVELS = "https://www.levels.fyi/t/software-engineer/title/forward-deployed-engineer/locations/india";
// Naukri, "896 Forward Deployed Engineer Job Vacancies", read 4 Dec 2026 (keyword matches)
const NAUKRI = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Salesforce News, 18 Mar 2026: FDE team tripled in six months
const SALESFORCE_FDE = "https://www.salesforce.com/news/stories/forward-deployed-engineers-making-ai-jobs-more-human/";
// OpenAI, 11 May 2026: the deployment company, about 150 FDEs and deployment specialists via an acquisition
const OPENAI_DEPLOY = "https://openai.com/index/openai-launches-the-deployment-company/";

/* ---------- headings used as anchors (ids come from slug()) ---------- */

const H_READY = "FDE Course Fees in India Against Job Readiness";
const H_SYLLABUS = "Inside the Syllabi: Build, Deploy and Client Work in India's FDE Programs";
const H_PLACEMENT = "Best FDE Courses in India with Placement: What the Support Covers";
const H_MARKET = "Who Is Hiring Forward Deployed Engineers in India, and How Fast";
const H_METHOD = "How We Ranked These Programs";
const H_SALARY = "Forward Deployed Engineer Salary in India: What Four Sources Show";
const H_CITY = "FDE Courses by City: Bangalore, Pune, Delhi NCR, Hyderabad and Chennai";
/** this blog's wording of a program's table-facing fields: the kit's facts, restated (never new ones) */
const rw = (base, f) => ({ ...base, ...f, spec: { ...base.spec, ...f.spec } });

/** Learnbay's national delivery, in this blog's words (the diffLocal facts) */
const LB_LOCAL = "Geography barely matters: the cohort meets live online, and optional classroom labs for face-to-face project sessions run in Bangalore (the Project Innovation Lab, BTM 1st Stage), Pune, Delhi NCR, Hyderabad and Chennai, where Learnbay centres also take counselling visits.";

/** the national version of the kit's `local` fields: how each one is delivered, and where you can attend */
const LEARNBAY_IN = rw(LEARNBAY({
    classroom: "Live online, plus optional classroom labs in five cities",
    presence: "Optional classroom labs in Bangalore (Project Innovation Lab, BTM 1st Stage), Pune, Delhi NCR, Hyderabad and Chennai; counselling visits at each city centre",
}, LB_LOCAL), {
    duration: "A 12-month course; 400+ hrs taught live",
    format: "Live online on weekday evenings, or live online at weekends",
    cert: "IIT Patna, IBM GenAI, Microsoft Azure AI; an AI Co-Lab project certificate on top",
    placement: "Dedicated placement cell; assured interviews via 350+ hiring partners",
    placementCalled: "Dedicated placement cell",
    placementWhat: "Dedicated placement cell with assured job interviews through Learnbay's hiring network. Referrals: unlimited, to 350+ hiring partners. Mock interviews: 5+, in technical, system design and client simulation formats. Also a resume the AI Resume Lab makes ATS-ready, and Career Desk support lasting 3 years",
    grid: [
        "Yes; whole module, evaluation of RAG included",
        "Yes; ACP, A2A and MCP all taught",
        "Yes; LoRA, QLoRA",
        "Yes; LLMOps, AIOps, Kubernetes",
        "Yes; dedicated module covering red-teaming and DR",
        "Yes; dedicated module",
        "Yes; dedicated module closing with a handover package",
    ],
    rating: "Google 4.7 on 2,599 reviews; Course Report 4.5 on 165; SwitchUp 4.69 on 101",
    what: "Start with the numbers: twelve modules in 4 terms over 12 months, 400+ hours of live classes with an instructor, a Python bridge and an optional DSA track. Grouped by theme, the modules look like this. Engineering foundations: Git, SQL and NoSQL databases, FastAPI, authentication and integration patterns, then a full-stack layer of TypeScript, React and Next.js with a testing pyramid for quality. Models: LoRA and QLoRA fine-tuning on Azure OpenAI, and permission-aware enterprise RAG with RAG evaluation of its own. Agents: LangGraph, CrewAI and AutoGen, the MCP, A2A and ACP protocols, voice, and AWS Bedrock. Operations: Terraform, Kubernetes, GitOps, LLMOps and AIOps on cloud; one module wholly on security, reliability, testing and disaster recovery; and one on AI system design and enterprise architecture. The first module is the FDE role itself, plus scoping GenAI use cases without code. Late in the year, a client delivery module teaches scoping and discovery, prototyping in a matter of days, working inside a client's environment and handing the system over. A Demo Day capstone and one specialisation (Software and SaaS, Cloud and Enterprise, or Data and Analytics) finish the course.",
    diff: `What sets it apart is how the work is marked. Across four terms there are 80+ guided projects, and 8 of them are capstone and client-scenario projects framed as client briefs with a stated need, a deliverable and a set of tools; the capstone is drawn from 5 industries, and each learner puts in 350+ project hours. The Client Pilot project shows the method: you hold discovery with stakeholders, draft the SOW, demo a working prototype within 48 hours and then hand over SLAs and runbooks. Five things decide the capstone's Demo Day score: client handling, the demo itself, engineering quality, the business outcome, and security and reliability. Around all this sit AI Co-Lab projects with AI startups, a Bring Your Own Project option and the 3-year Flexi Pass. ${LB_LOCAL}`,
    keep: "You need hands-on coding experience from an IT role; AI and ML are taught from first principles, so neither is expected on day one. A 4-week Python bridge is there for developers coming from Go, C#, Java or JavaScript. Batches run on weekday evenings or at weekends, so the 12 months fit around full-time work, and the 3-year Flexi Pass is the cushion if work gets in the way.",
    spec: {
        best: "Engineers in IT jobs who code every day (software, backend, full-stack, data, cloud, platform)",
        duration: "A year (12 months), with 400+ hours live",
        fee: "INR 1,59,000 + 18% GST, spread across 6, 9 or 12 no-cost EMI instalments",
        placement: "Dedicated placement cell with assured job interviews, three years of career support, 5+ mock interviews, unlimited referrals to 350+ hiring partners",
    },
});

const UPGRAD_IN = rw(UPGRAD({ classroom: "Primarily online, 1 mandatory campus day", presence: "One mandatory day on the IIIT Bangalore campus" }), {
    duration: "Half a year (6 months); 120+ hrs",
    fee: "INR 1,45,000, taxes in",
    format: "Online for the most part; how much is live versus recorded is unpublished",
    cert: "An executive certificate from IIIT Bangalore",
    placement: "Career support (run by upGrad)",
    placementWhat: "Run by upGrad: interview prep, a job portal, mock interviews, 1:1 career coaching, a resume builder and networking events held offline",
    grid: [
        "Yes; a complete unit",
        "Yes; you build MCP servers, then secure them",
        "Taught only as a prompt-retrieve-or-fine-tune call",
        "Yes; drift detection and tracing in production",
        "Yes; red-teaming is part of it",
        "Stops at solution architecture",
        "Yes; from the SOW right through handover",
    ],
    rating: "Trustpilot 3.5 on 687 reviews, which rate upGrad as a whole",
    what: "Five modules and a capstone, fitted into 25 weeks and 120+ hours. Production engineering comes first: Docker, CI, testing, FastAPI, async Python and observability. Applied GenAI follows, where you choose between prompting, retrieval and fine-tuning for RAG, orchestrate agents with human-in-the-loop checkpoints, build MCP servers and lock them down, and measure evaluation, cost and safety. The third module combines client discovery with solution architecture, scoping and statements of work. The fourth deploys into the enterprise: incident response, IAM, drift detection, AI security. The fifth covers demos, adoption and a handover built around runbooks.",
    diff: "Regulated India is part of the syllabus: the deployment module covers the DPDP Act and names RBI, IRDAI and TRAI. The capstone follows a client's path as well, starting from a brief, going through discovery and ending in a demo that an expert panel judges.",
    keep: "Hours are the first gap: 120+ over 25 weeks, where Learnbay has 400+ live, and upGrad publishes no live-versus-recorded breakdown. Solution architecture is taught, but no full module goes to system design. Other than one compulsory day at IIIT Bangalore, the course is online. upGrad, rather than IIIT Bangalore's campus placement process, provides the career help (a job portal, coaching, mock interviews), and no hiring partner is named anywhere on the page.",
    spec: {
        best: "Engineers and solutions architects (software, AI/ML) who value an IIIT Bangalore executive certificate",
        duration: "Six months; 120+ hours",
        fee: "INR 1,45,000 (taxes in), or EMI from INR 4,894 monthly",
        placement: "Job portal, coaching and mock interviews, all from upGrad",
    },
});

const SCALER_IN = rw(SCALER({ classroom: "Live online", presence: "None, online only" }), {
    duration: "A 12-month course of 197 live sessions",
    total: "Tax: the page does not say",
    format: "Live sessions, and you keep the recordings for life",
    cert: "Issued by Scaler itself",
    placement: "Placement assistance and a 1:1 mentor",
    placementWhat: "Placement assistance alongside resume review, mock interviews and one-to-one help from a mentor",
    grid: [
        "Yes; production RAG has its own module",
        "Yes; MCP-based agents in LangGraph",
        "Absent from the module list",
        "Yes; AWS go-live via Terraform, canary rollouts",
        "Yes; guardrails for PII, red-teaming",
        "Yes, in the form of a Black Friday scale redesign",
        "Discovery is there, handover is not",
    ],
    rating: "Course Report 4.47 on 146 reviews; Trustpilot shows no score",
    what: "Every module is about one invented client, Meridian Retail, and there are 14 of them, delivered over 197 live sessions (10 labs among them, plus 14 graded assessments and 18 classes on communicating). The opening modules cover the FDE role alongside legacy data and SQL, then ingestion in production Python. After that you write Meridian's frontend and its backend (payments, orders, real-time systems), build production RAG to support its customers, add LangGraph agents that speak MCP, and re-architect the lot to survive Black Friday traffic. Electives cover the go-live on AWS using Terraform, disaster recovery and reliability across regions, a security sign-off of the kind enterprises demand, and a Demo Day capstone for a fresh client.",
    diff: "Its weight sits in engineering. Production RAG, backend, frontend and the cloud go-live each fill a full module, and every project serves the same simulated client.",
    keep: "Scaler pitches this at engineers who already own production deployments end to end; without that grounding, the backend, frontend and infrastructure work may feel heavy. At INR 3,99,000 it is the priciest of the ten; whether tax is included, Scaler's page leaves unsaid. The syllabus does not name client handover, and the certificate carries Scaler's own name.",
    spec: {
        best: "Engineers with production deployments already under their belt",
        duration: "12 months, delivered as 197 live sessions",
        fee: "INR 3,99,000, or EMI from INR 9,791 monthly",
        placement: "Mock interviews, resume review, placement assistance",
    },
});

const IK_IN = rw(IK({ classroom: "Live online", presence: "None, online only" }), {
    duration: "23-week course at 10 to 12 hrs weekly",
    fee: "Fee not published",
    total: "Not on the page",
    format: "Live classes, each one recorded",
    cert: "Arizona State University (Thunderbird), for weeks 1 to 11 only",
    placement: "FDE interview prep, 6 weeks",
    placementWhat: "Six weeks inside the course given to FDE-format rounds on case studies, agentic AI system design, procurement-security and behavioural questions",
    grid: [
        "Yes; hybrid search is covered as well",
        "Yes; ACP, A2A and MCP protocols",
        "Yes; one week",
        "Yes; agents run in production with observability",
        "Yes; guardrails, safety",
        "Met only in four weeks of mock interviews",
        "Yes; handover is taught",
    ],
    rating: "Course Report 4.74 on 342 reviews; Trustpilot 4.3 on 545",
    what: "Picture four blocks across the 23 weeks. In the first eleven weeks you learn AI engineering: agent basics, RAG-powered and multi-agent systems, conversational agents, the three agent protocols (MCP, ACP, A2A), hybrid search, fine-tuning, observability, safety and evaluation, finishing with a multi-agent capstone for an enterprise. A single week, the twelfth, has you pair-programming with Claude. The five weeks after it are the FDE core: customer discovery and scoping, the SOW and pricing, solution architecture, agents in production (OpenAI's SDK, AWS Bedrock AgentCore), role-based access on MCP servers, then handover, evals and observability. The final six weeks are interview rounds, opening with four weeks of agentic AI system design and closing with procurement-security, behavioural and case study practice.",
    diff: "The FDE block covers the commercial end of a client engagement (pricing and the SOW) as well as discovery and handover, and the closing six weeks rehearse interview rounds in the FDE format.",
    keep: "The fee is not on the page. Roughly a quarter of the 23 weeks goes on interview rehearsal rather than building, and system design only comes up inside that rehearsal. The Arizona State University certificate, from its Thunderbird School of Global Management, covers weeks 1 to 11 alone. Interview Kickstart suggests a software engineering background and working Python before you join.",
    spec: {
        best: "Software engineers whose main goal is FDE interview readiness",
        duration: "23 weeks; plan on 10 to 12 hours each week",
        fee: "Not published on the page",
        placement: "Interview practice in the FDE format, built in",
    },
});

const GUVI = {
    title: "HCL GUVI: Forward Deployed AI Agent Engineering Programme",
    short: "HCL GUVI",
    program: "Forward Deployed AI Agent Engineering Programme",
    provider: "HCL GUVI",
    page: { href: "https://www.guvi.in/zen-class/fde-programme/", label: "guvi.in" },
    duration: "Months not given; 70 live hrs per the page's data",
    fee: "INR 1,24,999, or INR 99,999 (scholarship fee)",
    total: "Tax: the page does not say",
    feeSort: 99999,
    classroom: "Live online",
    presence: "None, online only",
    format: "Live online, with one-to-one mentoring",
    cert: "HCL GUVI certification",
    placement: "Placement support",
    placementCalled: "Placement support",
    placementWhat: "HCL GUVI's career and placement ecosystem, 1:1 mentorship, and interview and career preparation (discovery, integration, system design and behavioural rounds); the page lists no hiring partners",
    grid: ["Yes; RAG over enterprise knowledge, as a module", "Yes; tool-using agents with MCP", "No", "Yes; cloud deployment in customer environments, observability", "Yes; identity, API security, responsible AI", "Only within interview preparation", "Yes; a discovery module, then production handover"],
    rating: "114 Trustpilot reviews but no score shown; no Course Report rating yet",
    what: "Ten live modules, which group neatly into three clusters. Integration: FDE foundations and customer discovery, Python written for integration engineering, enterprise data integration and pipelines, enterprise identity with auth and API security, and cloud deployment into customer environments. AI: RAG over enterprise knowledge systems, tool-using AI agents with MCP, and LLM cost engineering alongside evals and observability. Delivery: compliance, responsible AI and production readiness, then stakeholder communication from proof of concept to production. Of the 8+ production-grade projects on the page, two are described: an AI agent built to production standard, and an end-to-end FDE deployment from discovery to production handover.",
    diff: "Integration is its signature, and it goes further than any other syllabus here: enterprise data integration gets a full module, so does enterprise identity, auth and API security, and LLM cost engineering is paired with evals and observability.",
    keep: "Hard numbers are thin. Months, start date and tax are not on the page, and the 70 live hours appear only in its structured data. A2A and fine-tuning are absent. System design is folded into interview preparation. The hiring-partners heading has no partners under it.",
    spec: {
        best: "Developers who want to learn FDE work through enterprise integration, live",
        duration: "About 70 live hours (from the page's data); months not stated",
        fee: "INR 1,24,999 standard or INR 99,999 scholarship fee, taxes not stated; EMI INR 11,585 a month for 12 months",
        placement: "Placement support with 1:1 mentorship",
    },
};

const VARSITY_IN = rw(VARSITY({ classroom: "Live online weekends, optional 2-day immersion", presence: "Optional 2-day immersion at IIT Delhi" }), {
    duration: "A 6-month course; 145 hrs, 76 taught live",
    fee: "INR 1,80,000 plus GST",
    format: "Saturday and Sunday classes, live online",
    cert: "IIT Delhi's Continuing Education Programme (CEP)",
    placement: "Nothing from IIT Delhi",
    placementWhat: "From Varsity, not IIT Delhi: a digest of jobs from Varsity's hiring partners, AI-run mock interviews and resume reviews",
    grid: [
        "Yes; RAG architecture spans two units",
        "Yes; MCP within agentic systems",
        "Yes; one unit",
        "Yes; production deployment, observability",
        "Taught as security and responsible AI",
        "Appears only as solution design",
        "Discovery is there, handover is not",
    ],
    rating: "None found on independent review sites",
    what: "24 weeks (six months) and 145 hours: 76 hours live, 38 self-paced in replays and reading, and 31 on labs and the capstone. Phase 1 covers AI foundations, prompting, evaluation, discovery and production Python. Phase 2 gives two units to RAG architecture, then moves through agentic systems, observability alongside LLM evaluation, and rapid prototyping for customers. Phase 3 brings fine-tuning, deployment to production, latency and cost, integration with enterprise systems, responsible AI and security, and solution design. Phase 4 closes with product sense, vertical playbooks and demo craft.",
    diff: "Grading rests on projects: four mini-capstones and a closing capstone that you defend live to subject-matter experts. The certificate bears the name of CEP, IIT Delhi.",
    keep: "No placement assistance: CEP, IIT Delhi puts this in writing. Weekends carry all the live teaching, 76 of the 145 hours (Saturday 10 AM to 3:30 PM, Sunday 10 AM to 1 PM). Neither A2A nor handover is named, and system design is covered only as solution design.",
    spec: {
        best: "AI practitioners who want an IIT credential and are happy to job-hunt on their own",
        duration: "Six months; 145 hours, of which 76 are live",
        fee: "INR 1,80,000, with 18% GST on top (INR 2,12,400)",
        placement: "None via IIT Delhi; a role-readiness layer via Varsity",
    },
});

const FUTURENSE_IN = rw(FUTURENSE({ classroom: "Online, optional 2-day immersion", presence: "Optional 2-day immersion at IIT Roorkee, about INR 10,000 extra" }), {
    duration: "A 3-month course; roughly 85 hrs",
    total: "Roughly INR 59,000",
    format: "Online, around 85 hours spread over 3 months",
    cert: "IIT Roorkee's CEC",
    placement: "Career support (run by Futurense)",
    placementWhat: "The Futurense job board, mentor referrals and mock interviews, with resume and LinkedIn help on top",
    grid: [
        "Promised as an outcome, no module",
        "Agents promised as an outcome; no MCP",
        "No",
        "Partly; ML pipelines, plus deployment",
        "Guardrails promised as an outcome",
        "No",
        "Discovery and scoping are there, handover is not",
    ],
    rating: "Trustpilot 3.7 on 37 reviews, rating Futurense the company",
    what: "Three months, six modules. Module one: problem structuring and the FDE mindset. Module two: thinking in pipelines and data. Module three: prompt engineering and LLM workflows. Module four: ML foundations and the model lifecycle. Module five: deep learning and NLP. Module six: prototyping, deployment and consulting, where client discovery and scoping lead into taking a proof of concept to deployment. The page names RAG, agentic workflows, guardrails and LLMOps as learning outcomes, not as modules of their own.",
    diff: "Its centre of gravity is ML fundamentals (deep learning, NLP, the model lifecycle). Client work is gathered into the sixth module, which runs from discovery and scoping to moving a proof of concept into deployment.",
    keep: "RAG, agents and guardrails are outcomes rather than taught modules. MCP, fine-tuning and handover do not appear, and there is a single capstone at the end. To be admitted you need basic Python, a degree with 50% marks and a pass in a short aptitude test.",
    spec: {
        best: "Early-career engineers after a short, IIT-branded first credential",
        duration: "3 months at 10 hours a week (about 85 hours)",
        fee: "INR 49,999, with 18% GST on top",
        placement: "Career support, run by Futurense",
    },
});

const IITM = {
    title: "Futurense + IITM Pravartak: Advanced Executive Program in Forward Deployed AI Engineering",
    short: "Futurense + IITM Pravartak",
    program: "Advanced Executive Program in Forward Deployed AI Engineering",
    provider: "Futurense + IITM Pravartak",
    page: { href: "https://futurense.com/iitm-pravartak/advanced-executive-program-in-forward-deployed-ai-engineering", label: "futurense.com" },
    duration: "3 to 4 months; roughly 85 hrs taught live",
    fee: "INR 49,999 + GST",
    total: "INR 58,999 (the FAQ says INR 59,000)",
    feeSort: 49999,
    classroom: "Live online weekends, optional 2-day immersion",
    presence: "A 2-day immersion at IITM Pravartak, optional, costing roughly INR 10,000 more",
    format: "Live online at weekends, roughly 3 hours a day",
    cert: "IITM Pravartak, the IIT Madras technology hub",
    placement: "Career assistance",
    placementCalled: "Career assistance",
    placementWhat: "Mock interviews, salary negotiation help, resume and profile work, mentor referrals and the Futurense job board; employment is not guaranteed, its FAQ adds",
    grid: ["Yes; production RAG taken to an MVP, plus a masterclass", "Agents get a masterclass only; no MCP", "Yes; transfer learning, fine-tuning", "Yes; MLflow, FastAPI serving, drift, LLMOps", "AI security only in a masterclass", "Covered as architecture decisions", "Discovery is there, handover is not"],
    rating: "Trustpilot 3.7 on 37 reviews, rating Futurense the company",
    what: "Seven modules over about 85 live hours, weighted toward the two ends. At the front, 16 hours of problem articulation built on design thinking and client deep-dives. At the back, 17 hours of deployment and consulting: production RAG taken to an MVP, solution discovery and scoping, LLMOps, governance against NIST AI RMF and the EU AI Act, and masterclasses in agentic AI, advanced RAG, AI security and production readiness. In the middle: 10 hours of data foundations, 12 of prompt engineering and prototyping, 12 of applied ML for deployment (drift detection, FastAPI serving, MLflow) and 14 of NLP and deep learning, fine-tuning and transfer learning included. A last 4-hour module offers one enterprise platform track: Salesforce, SAP or MuleSoft.",
    diff: "Its opening 16 hours teach you to find the problem a client actually has beneath the request, and its closing track lands on SAP, Salesforce or MuleSoft, the enterprise platforms that many FDE deployments plug into.",
    keep: "Agentic AI, AI security and advanced RAG are taught as masterclasses rather than modules; MCP and handover go unnamed. Expect some contradictions on the page: INR 49,999 against INR 50,000 + GST, 85 against 112 hours, and two answers on EMI. Admission requires a degree with 50% marks plus a 60-minute screening test.",
    spec: {
        best: "Recent graduates and early-career engineers on a budget who want the IIT Madras hub's name",
        duration: "3 to 4 months of weekends, roughly 85 live hours",
        fee: "INR 49,999, with 18% GST on top (INR 58,999)",
        placement: "Futurense career assistance; no guarantee, the FAQ says",
    },
};

/** AIIQ's onsite note, in this blog's words (the keepLocal fact) */
const AIIQ_LOCAL = "Onsite batches in Pune and Bangalore exist only for corporate teams; as an individual you join online.";
const AIIQ_IN = rw(AIIQ({ classroom: "Trainer-led online", presence: "None for individuals (onsite in Pune and Bangalore for corporate teams)" }, AIIQ_LOCAL), {
    duration: "50 live hrs, spread over 12 to 16 weeks",
    fee: "INR 40,500 with GST (offer price)",
    total: "INR 40,500 on offer; INR 64,888 at list",
    format: "Online, with trainers teaching live",
    cert: "Completion certificate; issuer not named",
    placement: "Placement assistance, no guarantee",
    placementWhat: "Interview preparation and help with the job search; the page adds that this is not a job guarantee",
    grid: [
        "Yes; RAG built on the customer's data",
        "Yes; MCP integration is a full module",
        "Taught only as a decision",
        "Yes; Docker and cloud, but no Kubernetes",
        "Yes; prompt injection, guardrails",
        "Stops at solution architecture",
        "Yes; discovery, pilot and handover modules",
    ],
    rating: "Google 5.0 on 47 reviews",
    what: "Over 12 to 16 weeks and 50 live hours, eleven modules follow the order a client engagement runs in: what an FDE does; customer discovery and problem framing; quick prototypes and solution architecture; pipelines for data in Python; production use of LLM APIs; RAG on the customer's data; agentic workflows and tool use; MCP integration with enterprise systems; deployment on Docker, including VPC and air-gapped environments; scale, security and observability; and, to finish, pilot delivery, evaluation and handover. The capstone then takes one customer engagement from start to finish.",
    diff: "In effect the syllabus is the client cycle in order. Discovery, MCP integration, deployment into VPC or air-gapped setups and the pilot handover are each a module, and the capstone is a single engagement, run from the first step to the last.",
    keep: `${AIIQ_LOCAL} Fifty live hours must cover building, deploying and handing over. The syllabus never names Kubernetes, A2A or system design, the page does not say who issues the certificate, and it describes the course in two shapes: 11 modules in one section, 15 units in a different one.`,
    spec: {
        best: "Developers wanting a compact, current FDE syllabus online",
        duration: "12 to 16 weeks, 50 hours of them live",
        fee: "Offer price INR 40,500 including GST (list price INR 64,888)",
        placement: "Placement assistance; not a job guarantee, the page says",
    },
});

const ADASCI_IN = rw(ADASCI({ classroom: "Self-paced, or a live online Pro", presence: "None, online only" }), {
    // the CFDE page now leads with the USD price (re-read 4 Dec 2026); the Pro page still shows INR 34,999
    fee: "US$164.99 (or INR 15,999); Pro INR 34,999",
    duration: "28 hrs at your own pace; Pro: 4 live weeks",
    total: "Tax: the page does not say",
    format: "At your own pace; the Pro version is a 4-week live incubator",
    cert: "ADaSci badge, issued after a passed exam",
    placement: "None described",
    placementWhat: "Nothing; no career service or placement help appears on the page",
    grid: [
        "Yes; hybrid search is covered as well",
        "Yes; MCP and A2A agents",
        "One lesson, no more",
        "Yes; Kubernetes, observability",
        "Yes; OWASP LLM Top 10 as the base",
        "Design documents using the C4 model",
        "Discovery is there; no lesson on handover",
    ],
    rating: "Google 2.3 on 3 reviews, from one office listing",
    what: "You can go two ways. The standard CFDE runs at your own pace through 28 hours and five modules, and ends in a proctored exam: one hour, 50 questions, a 70% pass mark. Module one sets out the FDE role and the tooling around it (Git, Docker, Kubernetes). Module two builds RAG and agents in CrewAI, LangGraph and AutoGen, with MCP and A2A. Module three is deployment, on GCP and Bedrock. Module four is safety: guardrails, the OWASP LLM Top 10, evals that gate CI, and observability. Module five is the client side: a discovery workshop, scoping, and a written solution design document. On top of that, CFDE Pro runs four live weeks as an incubator, with masterclasses on Saturdays and four projects shipped.",
    diff: "It covers a lot for its size. Agents use MCP and A2A, deployment targets the cloud, safety rests on OWASP with evals inside CI, and the client module produces a solution design document from a discovery workshop; a proctored exam then tests the lot.",
    keep: "The credential depends on the exam: no pass after the 28 hours, no badge. Another section of the page describes 7 modules and 30 hours. No placement service is described, nor any lesson on handover, and 28 hours or one month cannot build up the volume of deployed work that FDE interviewers probe.",
    spec: {
        best: "Engineers already shipping production work who want an FDE badge that can be verified",
        duration: "28 self-paced hours, or a one-month live Pro track",
        fee: "US$164.99 or INR 15,999; Pro INR 34,999 (founding price)",
        placement: "None stated",
    },
});

const PROGRAMS = numbered([LEARNBAY_IN, UPGRAD_IN, SCALER_IN, IK_IN, GUVI, VARSITY_IN, FUTURENSE_IN, IITM, AIIQ_IN, ADASCI_IN]);

const N = PROGRAMS.length;
const LB = PROGRAMS[0];
const byShort = (s) => {
    const pr = PROGRAMS.find((x) => x.short === s);
    if (!pr)
        throw new Error(`fde-india-blog: no program "${s}"`);
    return pr;
};
/** programs whose grid names both client discovery and handover */
const DISCOVERY = PROGRAMS.filter((pr) => /^Yes/.test(pr.grid[6])).length;
const asTable = (b) => {
    if (b.type !== "table")
        throw new Error("fde-india-blog: expected a table block");
    return b;
};
/** re-lays a kit table: `cols` picks each column by its index in the kit's row and gives it this blog's heading */
const relay = (b, cols, caption) => {
    const t = asTable(b);
    return { ...t, head: cols.map(([, h]) => h), rows: t.rows.map((r) => cols.map(([i]) => r[i])), ...(caption ? { caption } : {}) };
};

// kit row: #, program, provider, duration, fee, delivery, cert, placement
const SIDE_BY_SIDE = relay(sideBySideTable(PROGRAMS, "Delivery"), [[0, "Rank"], [2, "Provider"], [1, "Program"], [7, "Job support"], [6, "Certificate"], [3, "Time needed"], [5, "Delivery across India"], [4, "Fee as listed"]], `Rank 1 to ${N}, as scored in this guide. Facts in each row come from that program's official page, read on ${DATE}.`);
// depth grid (fde-depth.ts, client 8 Dec 2026): program, 7 skills in the kit's order, skills at full depth
const SYLLABUS_TABLE = relay(depthGrid(PROGRAMS, `Graded from each program's published module list, read on 8 Dec 2026.`), [[0, "Program"], [7, "Client discovery to handover"], [1, "Retrieval (RAG)"], [2, "Agents, MCP"], [4, "Deploying, monitoring"], [5, "Guardrails, security"], [3, "Fine-tuning"], [6, "AI system design"], [8, "Skills at full depth"]]);
// kit row: program, label, inclusions
const PLACEMENT_TABLE = relay(placementTable(PROGRAMS, DATE), [[0, "Program"], [2, "What you actually get"], [1, "The provider's term for it"]], `What each official program page listed on ${DATE}, in our summary; the provider's own term is kept word for word.`);
// kit row: provider, rating
const RATINGS_TABLE = relay(ratingsTable(PROGRAMS, DATE), [[0, "Provider"], [1, "Review-site scores, with how many reviews each rests on"]], `Google, Course Report, Trustpilot and SwitchUp, all checked ${DATE}. Weigh every score against its review count; three reviews prove little.`);
// kit row: program, in-person access, format
const DELIVERY_TABLE = relay(presenceTable(PROGRAMS, "In-person access"), [[0, "Program"], [2, "Teaching format"], [1, "Any in-person element"]], `Per each official page, ${DATE}.`);

/* ---------- this blog's own versions of the kit's shared blocks ---------- */

const BG_TABLE = {
    type: "table",
    head: ["If you are now a...", "You already know", "Learn these first"],
    rows: [
        ["Backend or full-stack developer", "How APIs, services and integrations fit together", "Retrieval, agents and evals first; deployment and cost control second"],
        ["Data engineer or data analyst", "SQL, pipelines, and how messy client data really is", "LLM engineering and agents, plus scoping conversations with clients"],
        ["Cloud, DevOps or SRE engineer", "Deploying, monitoring and securing systems", "LLM apps, retrieval and guardrails"],
        ["Solutions or support engineer", "Talking to clients and handing work over", "Production-grade Python, more depth in AI engineering, and system design"],
        ["Fresher", "Fundamentals, and little else yet", "Programming and engineering basics; once employed, an FDE track"],
    ],
};

const TRACKS = {
    type: "ul",
    items: [
        "<strong>Software and SaaS:</strong> copilots inside products, agents for developers, automated support and AI for multi-tenant platforms.",
        "<strong>Data and Analytics:</strong> text-to-SQL, semantic layers, BI you query in conversation, and agents that work on data.",
        "<strong>Cloud and Enterprise:</strong> legacy modernisation, landing zones, and AI that runs privately or air-gapped.",
    ],
};

const FDE_WEEK = {
    type: "checklist",
    twoCol: false,
    items: [
        { title: "Scope.", html: "Discovery meetings with the client's business teams, ending in a costed plan for an AI solution to a messy problem.", cross: false },
        { title: "Build.", html: "Wire retrieval, agents and integrations into the systems and data the client already has.", cross: false },
        { title: "Deploy.", html: "Take it through security review into production, with monitoring in place and spend kept inside budget.", cross: false },
        { title: "Hand over.", html: "Leave behind runbooks and a trained client team, and measure what the system did for the business.", cross: false },
    ],
};

const ROLES = {
    type: "table",
    head: ["Learnbay program", "Length", "Who it is for"],
    rows: [
        ["Forward Deployed AI Engineer Program", "12 months", "IT professionals heading into client-facing AI delivery"],
        ["GenAI and Agentic AI Master Program", "9 months", "Anyone working, with 1+ years of IT experience"],
        ["SDE Master Program, GenAI and Agentic AI", "7 to 8 months", "Software developers and SDEs"],
        ["GenAI and Agentic AI for Cloud and DevOps", "7 to 8 months", "Cloud, DevOps and SRE engineers"],
        ["GenAI and Agentic AI for Managers and Leaders", "6 to 7 months", "Managers and team leads"],
    ],
    highlight: [0],
};

const SYLLABUS_PDF = {
    type: "report",
    kind: "PDF",
    title: "Learnbay's FDE syllabus, module by module (PDF)",
    text: "One download holds the whole Forward Deployed AI Engineer Program: the client delivery module, the industry capstones, all three specialisations and each module in between.",
    cta: "Download syllabus",
};

const COMPARE = {
    type: "demoCta",
    lead: "compare",
    title: "Got an IIT- or IIIT-branded FDE course on your list?",
    text: "Bring it to a counsellor and see it held up against Learnbay's program on one call: modules, client projects, placement help, fees and EMI.",
    points: ["Every module, compared", "Fees and EMI next to each other", "Placement help, item by item"],
    cta: "Compare My Shortlist",
};

const SKILLGAP = (title) => ({
    type: "skillGapCta",
    title,
    text: "Take a short test online (about ten minutes) and find out which FDE skills you have and which you lack.",
    cta: "Check Your AI Skill Gap",
    formLocation: "blog_review_skillgap",
});

const WALKTHROUGH = {
    type: "video",
    id: "vnizuXA8V08",
    // the video's own YouTube title, kept as published
    title: "Best Forward Deployed Engineer Courses in India 2026 | FDE Course Ranked Honestly",
    caption: "Learnbay ranks India's FDE courses and says plainly who should skip each one.",
};

/** the reviews in this blog's wording: own lead-in, jump label, section labels and spec labels */
const REVIEW_LABELS = [
    ["<strong>What is actually in it.</strong>", "<strong>The modules.</strong>"],
    ["<strong>The part that differentiates it.</strong>", "<strong>The standout.</strong>"],
    ["<strong>Keep in mind.</strong>", "<strong>The fine print.</strong>"],
];
const SPEC_LABELS = { "Best for": "Right for", Duration: "Time needed", Fee: "Price", Placement: "Job support" };
const ownReviews = (bs) => bs.map((b) => {
    if (b.type === "note" && b.html.includes("Each review covers"))
        return quick("Three questions per review: what the modules teach, where the program is strongest, and what its fine print says.");
    if (b.type === "chips")
        return { ...b, label: "Skip to a program" };
    if (b.type === "takeaways")
        return { ...b, title: "What Puts Learnbay First" };
    if (b.type === "spec")
        return { ...b, items: b.items.map((it) => ({ ...it, k: SPEC_LABELS[it.k] ?? it.k })) };
    if (b.type === "p")
        return { ...b, html: REVIEW_LABELS.reduce((h, [from, to]) => h.replace(from, to), b.html) };
    return b;
});

/** the scorecard: the kit's check (Learnbay is the only all-Yes row) and rows, with this blog's heading and words */
const scorecard = () => {
    const kit = criteriaTable(PROGRAMS, CRITERIA_HEAD, CRITERIA, DATE);
    // this blog's column order: client work, then teaching, then the rest (verdicts unchanged)
    const order = [0, 1, 4, 2, 7, 3, 6, 5];
    const t = relay(kit[kit.length - 1], order.map((i) => [i, CRITERIA_HEAD[i]]), `Yes: the criterion is met in full. Partly: some of it is. No: none of it. Not stated: a page that says nothing on the point. Every verdict was checked against the official program page on ${DATE}.`);
    const yes = (r) => r.slice(1).filter((c) => c === "Yes").length;
    const next = Math.max(...t.rows.slice(1).map(yes));
    const k = CRITERIA_HEAD.length - 1;
    return [
        h3("The Scorecard: Every Program Against the Seven Tests"),
        p(`Learnbay alone earns a full Yes on all ${k}. Among the other ${N - 1}, the best manages ${next}. Each verdict traces back to the side-by-side, syllabus, placement or delivery table earlier in this guide:`),
        t,
    ];
};

/** the lineup cards in this blog's words (same programs, facts and links) */
const CARD_COPY = {
    [PROGRAM_PAGE]: {
        pitch: "For engineers who take an enterprise AI system all the way from design to live deployment",
        points: ["RAG at an advanced level, enterprise AI, agentic engineering.", "Your choice of track: Cloud, Data & Analytics, or Software & SaaS.", "DSA as an optional extra, useful for product-company interviews."],
    },
    "/genai-and-agentic-ai-master-program": {
        pitch: "Engineers designing and shipping GenAI and agentic AI systems start here",
        points: ["Tracks by role: Cloud & DevOps, SDE or Data Analyst.", "BFSI, manufacturing and retail domain electives.", "Two months given to domain electives; live projects too."],
    },
    "/cloud-and-devops/ai-powered-cloud-devops-masters-certification": {
        pitch: "Made for engineers responsible for AI infrastructure at scale, from build to operations",
        points: ["Specialisation by role, in DevOps or cloud.", "At scale: cost, reliability, infrastructure, pipelines.", "Certification track: IBM and Microsoft."],
    },
    "/artificial-intelligence/sde-master-program-genai-agentic-ai": {
        pitch: "Made for software developers who want agents and GenAI in their stack",
        points: ["GenAI, integrated into the stack you work in today.", "Autonomous AI agents you build yourself.", "For top SDE roles: DSA and system design."],
    },
};
const STAT_LABELS = {
    "Published fee range (INR)": "INR fees, cheapest to dearest",
    "Criteria scored": "Tests in our scorecard",
    "Skills checked per syllabus": "Skills looked for in each syllabus",
    "Teach discovery and handover by name": "Name discovery as well as handover",
};
const ownLineup = (b) => {
    if (b.type !== "lineup")
        throw new Error("fde-india-blog: expected the lineup block");
    return {
        ...b,
        pills: [`${N} FDE programs, one India-wide comparison`, "Seven tests per program"],
        cards: b.cards.map((c) => ({ ...c, ...(CARD_COPY[c.href] ?? {}) })),
        stats: b.stats.map((s) => ({ ...s, label: STAT_LABELS[s.label] ?? s.label })),
    };
};

/* ---------- blocks ---------- */

const intro = [
    h2(`What ${N} FDE Syllabi Reveal About India's Course Market`, "What we found"),
    p(`Between June 2025 and June 2026, Indeed data reported by ${ext(AIM_POSTINGS, "Analytics India Magazine")} put the rise in Indian forward deployed engineer postings at nearly 19x. The openings were spread across Bengaluru, Hyderabad, Chennai, Delhi and Mumbai.`),
    p("Training providers followed within months. A job title that a year ago lived on a few company careers pages now headlines IIT certificates, edtech cohorts, exam badges and more than forty Udemy courses."),
    p("Since every one of them borrows the same three words, the title tells you very little. We set the titles aside and put a single test to each syllabus: will it have you scope a client's problem, deploy AI inside that client's systems and hand the result over?"),
    // what an FDE is, in one answer (FDE ranking plan, 4 Dec 2026)
    { type: "note", html: "<p><strong>What is a forward deployed engineer?</strong> An engineer placed with a client until an AI system works on that client's own data, tools and cloud, with scoping, building, deploying and handover all part of the job. Our <a href=\"/blogs/what-is-a-forward-deployed-engineer\">guide to the FDE role</a> covers it in depth, and Learnbay's <a href=\"/artificial-intelligence/forward-deployed-engineer-course\">forward deployed engineer course</a> teaches each of those steps.</p>" },
];

const overview = {
    type: "overview",
    title: "Honest Overview",
    sub: `${N} published syllabi, boiled down.`,
    featured: {
        need: "Our pick for working professionals",
        name: "Learnbay Forward Deployed AI Engineer Program",
        why: "Scoping to handover sits in one curriculum, and the client work is graded like any other project. Live online for all of India; Bangalore learners also get a project lab.",
        href: `#${reviewId(LB)}`,
        facts: ["12 months, 400+ live hours", "Live online, with a Bangalore project lab", "EMI with no cost: 6, 9 or 12 months"],
        logos: [
            { src: `${ASSET}/images/figma/partner-iit-patna.webp`, alt: "IIT Patna Vishlesan I-Hub Foundation", width: 235, height: 68 },
            { src: `${ASSET}/images/figma/partner-ibm.webp`, alt: "IBM", width: 181, height: 68 },
            { src: `${ASSET}/images/figma/partner-microsoft.webp`, alt: "Microsoft", width: 306, height: 68 },
        ],
        cta: "Book Live Demo Session",
    },
    picks: [
        { need: "If a university-branded certificate comes first", name: "upGrad + IIIT Bangalore", why: "120+ hours across 25 weeks, taught mostly online plus one day on campus; upGrad runs the career support.", href: `#${reviewId(PROGRAMS[1])}` },
    ],
    found: [
        "An FDE's job is to make AI work inside a client's business, so we judged each course by its client modules first.",
        `Just ${DISCOVERY} of ${N} syllabi name client discovery and handover side by side.`,
        "Scores come from each program's published module list; landing-page promises did not count.",
    ],
    foot: `Choosing from a specific city? The ${a(`#${slug(H_CITY)}`, "city-by-city guides")} further down cover local options.`,
};

const roi = {
    type: "roiForm",
    eyebrow: "Forward Deployed Engineer · Salary & ROI",
    title: "What might an FDE role in India pay you?",
    stats: [
        { value: "₹18-25 LPA", label: "Starting FDE salary band in India (TeamLease Digital)" },
        { value: "19x", label: "Rise in Indian FDE postings over twelve months" },
    ],
    source: { text: "Analytics India Magazine, reporting TeamLease Digital (Jul 2026) and Indeed (Oct 2026) data", href: `#${slug(H_SALARY)}` },
};

const sideBySide = [
    h2(`Top ${N} FDE Courses in India 2027: Side-by-Side Comparison`, `Top ${N} compared`),
    quick("Rank one goes to Learnbay, the institute learners rate 4.7 on Google for AI training. Nobody else here teaches scoping, building, deploying, securing and handover inside one curriculum, its published live hours are the highest of the ten, and it reaches learners all over India live online, with optional classroom labs in Bangalore, Pune, Delhi NCR, Hyderabad and Chennai. Rank the IIIT name above everything else and upGrad + IIIT Bangalore is your alternative: an online course with one compulsory day on campus, and career support supplied by upGrad."),
    SIDE_BY_SIDE,
    { type: "note", html: `<p><strong>Scoring in brief:</strong> seven criteria, running from client work to in-person access, each checked against the official program page (${DATE}). <a href="#${slug(H_METHOD)}">See how we scored</a>.</p>` },
    h3(H_READY),
    p("A fee tells you little until you see what it buys. The chart below sets each program's fee order (lowest on the left, highest on the right, with no figures) against a job readiness score out of 10, built from what an FDE interview tests: depth across the seven skills, live teaching time, graded client practice and career support."),
    ...readinessCharts(PROGRAMS, {
        title: "FDE programs in India: fee order against job readiness",
        caption: "Interview Kickstart does not publish a fee, so it sits in the right-hand lane. ADaSci's place is for its self-paced CFDE. Scores are worked out from each official page, read on 8 Dec 2026.",
    }),
    p("Learnbay is the only program at 10 of 10: full depth in all seven skills, 400+ live hours, client work graded in the Client Pilot and at Demo Day, and a dedicated placement cell with assured job interviews. Scaler comes next on the strength of its system design modules and 197 live sessions. The lower-fee certificates sit lower because they compress the same topic list into 50 to 85 live hours and stop short of full depth in most skills."),
    {
        type: "topPick",
        badge: "Learners' Top-Rated Pick for 2027",
        title: "Learnbay Forward Deployed AI Engineer Program",
        html: "<strong>1+ years in IT?</strong> This is for professionals who want to own a client's AI deployment from scoping to handover, taught live, graded on real client-style projects, with placement support at the end.",
        points: ["One track: build, deploy, secure, hand over", "Live weekday & weekend classes", "Optional classroom labs in five cities", "80+ guided projects plus AI Co-Lab", "Dedicated placement cell, assured interviews"],
        primary: "Book Live Demo Session",
        secondary: { label: "See Fees & Syllabus", href: PROGRAM_PAGE },
        rating: "4.7 on Google · 2,599 reviews",
        download: "Download syllabus",
    },
];

const syllabus = [
    h2(H_SYLLABUS, "Syllabus compared"),
    quick(`Only Learnbay's syllabus reaches full depth in all seven skills below. upGrad + IIIT Bangalore, Scaler and Interview Kickstart come closest, with five each. Discovery and handover are both named in ${DISCOVERY} of the ${N}, and just three programs name A2A next to MCP.`),
    p("Read each row from left to right. The first column is the client work that turns a GenAI course into an FDE course; next come the build skills (RAG, agents) and the production skills (deployment, security), with fine-tuning and AI system design at the far right. Every cell is graded from the module list on the program's official page: full depth, intermediate or beginner level, or not taught."),
    SYLLABUS_TABLE,
    p("Four things stand out."),
    p("<strong>Handover is where most syllabi stop short.</strong> Learnbay, AIIQ Labs, HCL GUVI, Interview Kickstart and upGrad + IIIT Bangalore are the five that name discovery and handover together. ADaSci, both Futurense programs, Varsity + IIT Delhi CEP and Scaler cover discovery but stop before a handover module. Grading is rarer still: besides Learnbay's Client Pilot and Demo Day, only upGrad + IIIT Bangalore and AIIQ Labs say the client project is graded or reviewed."),
    p("<strong>System design separates the top three.</strong> Learnbay gives AI system design and enterprise architecture a full module. Scaler goes deep as well, with a system design module and an enterprise AI architecture module (26 sessions between them), and Interview Kickstart spends weeks 18 to 21 on agentic AI system design, run as interview practice. HCL GUVI keeps AI system design for interview preparation, and the others go no further than solution architecture, solution design, a design document or architecture decisions."),
    p("<strong>Nearly everyone teaches MCP; few teach A2A.</strong> MCP appears in eight of the ten syllabi, but only six have learners build MCP servers: Learnbay, upGrad + IIIT Bangalore, Scaler, Interview Kickstart, AIIQ Labs and ADaSci. A2A, which matters once a client's agents need to talk to one another, is named by only three: ADaSci, Interview Kickstart and Learnbay."),
    p("<strong>Fine-tuning divides the list.</strong> At least a week or a unit goes to it at Learnbay (LoRA and QLoRA), Interview Kickstart, Varsity + IIT Delhi CEP and Futurense + IITM Pravartak, and only Learnbay and Interview Kickstart take it to full depth, with parameter-efficient tuning and evaluation. ADaSci spends one short lesson on it, upGrad + IIIT Bangalore, Scaler and AIIQ Labs treat it only as a decision, and HCL GUVI and Futurense + IIT Roorkee CEC never name LLM fine-tuning."),
    { type: "note", html: "<p><strong>Quick tip:</strong> Before paying, ask to see what you hand in for the client module. If it is a discovery report, a statement of work or a handover pack, the course is teaching the job; if it is a slide deck about the role, it is not.</p>" },
    SYLLABUS_PDF,
];

/* ---------- teaching time (client, 8 Dec 2026: decode the hours for learners; facts in fde-hours.ts) ---------- */
const teaching = teachingTime(PROGRAMS, {
    heading: "How Much Live Teaching Does Each Program Give You?",
    quickHtml: "Learnbay's 400+ live hours over 12 months are the most published here. The next-highest live figures are the 100+ hours IIT Delhi CEP states for its Gen AI + FDE certificate (its Sunday timetable gives about 78) and about 85 at IITM Pravartak. Scaler publishes 197 live sessions but no session length, and ADaSci's CFDE has no live teaching at all.",
    after: [
        p("An FDE job asks for four skills at once: production engineering, applied AI (retrieval, agents and evaluation), cloud deployment with security, and client delivery from discovery to handover. Each is learned by building, breaking and fixing, and that takes hours a lecture cannot replace. Learnbay sizes its program for someone in a full-time job: about 10 live hours a week (8 on the weekend batch) for 12 months, 400+ live hours in all, plus 350+ hours of project work across 80+ guided projects, including 8 capstone and client-scenario projects with a Demo Day capstone. A program that lists the same topics in 50 to 85 live hours has a few hours for each, which suits an overview more than a deployment you can defend in an interview."),
        h3("Six Ways to Read an Hours Claim"),
        {
            type: "checklist",
            twoCol: true,
            items: [
                { title: "Lab, learning and workload hours are not teaching.", html: "\"200 lab hours\" is practice you do on your own, and \"700 hours of student workload\" is an estimate of a typical learner's total effort, which rises or falls with your pace. Count only the hours an instructor teaches live: those are the same for every learner.", cross: false },
                { title: "Multiply it out.", html: "Weeks x classes a week x hours a class. If the answer falls short of the headline figure, ask what fills the gap.", cross: false },
                { title: "Check what the cheaper option drops.", html: "A lower blended or self-paced price can swap live classes for videos. Ask which hours stay live.", cross: false },
                { title: "Internship months are not class months.", html: "A 6-month course that ends in a 2-month internship has about 4 months of teaching.", cross: false },
                { title: "Fit it to your working week.", html: "Morning slots and 6-hour classes are hard to keep alongside an office job. Look for evening or weekend batches you can hold for the whole course.", cross: false },
                { title: "Divide the hours by the topics.", html: "Seventy live hours across ten modules is about seven hours a module. Ask how many hours go to the topic you need most.", cross: false },
            ],
        },
    ],
});

const placement = [
    h2(H_PLACEMENT, "Placement compared"),
    quick("Learnbay alone runs a dedicated placement cell with assured job interviews, and it quantifies its network: 350+ hiring partners for referrals. IIT Delhi's CEP states on its page that no placement assistance is offered, ADaSci describes no career service at all, and not one of the ten publishes a job guarantee."),
    p("Four different labels cover broadly the same service on these pages. The table sets out what each official page lists under its own label."),
    PLACEMENT_TABLE,
    p("Two points are worth drawing out."),
    p("<strong>Resume help and mock interviews come as standard.</strong> Almost every program has them. What differs is what the interviews test and where the referrals go: Learnbay's 5+ mock interviews are modelled on FDE interview rounds, testing client discovery, AI system design and deployment, and its referrals reach 350+ hiring partners."),
    p("<strong>An IIT or IIIT certificate does not come with campus placement.</strong> In each university-certified program here, career support is handled by the edtech partner (upGrad, Varsity or Futurense), and CEP, IIT Delhi puts in writing that it provides none."),
    {
        type: "demoCta",
        title: "Placement support, shown live",
        text: "A counsellor demonstrates the FDE-style mock interviews, explains how referrals are made and walks through the 350+ partner network behind them.",
        cta: "Book a Demo Session",
        formLocation: "blog_placement",
    },
];

const byBackground = [
    h2("FDE Programs in India Matched to Your Background", "By background"),
    quick("If you already work in backend, data, cloud or support engineering, you hold one slice of the FDE job and have the shortest road in. Pick the program that fills your missing slice, and the specialisation that points at the clients you want."),
    p("Picture two learners. One writes Java at an IT services firm and is at home with integrations and production code, but has never built retrieval or agents or chaired a discovery call. The other is a support engineer who talks to clients daily and lacks production engineering depth. Same goal, opposite gaps, so they should not pick the same course for the same reasons."),
    BG_TABLE,
    p("<strong>A specialisation shapes the final months.</strong> The Learnbay FDE program closes with one of three tracks, so your last projects resemble the deployments you hope to be hired for:"),
    TRACKS,
    p("The other nine programs have no specialisation tracks within the FDE course; the nearest is the 4-hour platform module (Salesforce, SAP or MuleSoft) that ends Futurense + IITM Pravartak."),
    {
        type: "band",
        label: "LEARNBAY · FORWARD DEPLOYED AI ENGINEER PROGRAM",
        title: "Build it, deploy it, hand it over,",
        accent: "taught live wherever you are in India.",
        text: "Meant for IT professionals (1+ years) who are ready to carry AI from a demo to a client's production systems, and to do it without quitting.",
        tags: [
            "12 months of live, instructor-led classes (400+ hours)",
            "RAG for the enterprise; agents on MCP and A2A; AIOps and LLMOps",
            "Client delivery, graded: discovery, prototype and handover",
            "Tracks: Software & SaaS / Data & Analytics / Cloud & Enterprise",
            "Certified by IIT Patna, IBM and Microsoft; project lab in Bangalore",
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

const reviewBlocks = ownReviews(reviews(PROGRAMS, `${N} Best Forward Deployed Engineer Courses in India: Program-by-Program Reviews`, {
    takeaways: [
        "One curriculum from scoping to handover: enterprise RAG, MCP and A2A agents, fine-tuning, AIOps and LLMOps, security, system design and client delivery.",
        "Client work earns grades: a discovery session before a stakeholder panel, a 48-hour sprint to a prototype, and the pilot's handover package.",
        "400+ hours taught live by instructors, more than any other program here publishes, alongside 80+ guided projects and AI Co-Lab projects with AI startups.",
        "Three specialisations, so the last projects you build look like the work your target clients need.",
        "Certificates from IIT Patna, IBM and Microsoft; live classes for learners anywhere in India, and a Bangalore lab for project sessions.",
    ],
    afterFirst: {
        type: "cityCta",
        title: "Deciding from elsewhere in India?",
        text: "Full fee, EMI plans and the syllabus are on the program page. You can talk to a counsellor online or at a Learnbay centre in any of five cities.",
        points: ["Live online wherever you are in India", "Centres in Bangalore, Pune, Delhi NCR, Hyderabad and Chennai", "EMI at no cost over 6, 9 or 12 months"],
        href: PROGRAM_PAGE,
        cta: "Forward Deployed Engineer Program: fees & EMI",
    },
    afterThird: COMPARE,
    afterSixth: SKILLGAP("Unsure where your profile fits among these ten?"),
    afterLast: {
        type: "demoCta",
        lead: "emi",
        title: "Is cost narrowing your list?",
        text: "The fee for Learnbay's FDE program: INR 1,59,000 + 18% GST, which no-cost EMI splits across 6, 9 or 12 months. One counsellor call gets you your exact figure and plan.",
        points: ["No-cost EMI", "Full fee breakdown", "Answers on one call"],
        cta: "Get My EMI Plan",
    },
}));

const market = [
    h2(H_MARKET, "India FDE job market"),
    quick("Nearly 19x more FDE postings in twelve months, FDE-style hiring plans in the thousands from India's largest IT firms, and a potential talent pool Xpheno sizes at about 2,800: demand has outrun supply."),
    p("Four figures frame the market:"),
    {
        type: "stats",
        cols: 2,
        items: [
            {
                value: "19x",
                text: "rise in Indian postings for Forward Deployed Engineers from June 2025 to June 2026, with openings in Bengaluru, Hyderabad, Chennai, Delhi and Mumbai.",
                source: `${ext(AIM_POSTINGS, "Analytics India Magazine")} (Oct 2026), citing Indeed data`,
            },
            {
                value: "896",
                text: "results for Forward Deployed Engineer on Naukri India-wide; Bengaluru leads with 368, then Hyderabad (151), Pune (110) and Delhi NCR (87). They are keyword matches, so adjacent roles are included.",
                source: `${ext(NAUKRI, "Naukri")}, read 4 Dec 2026`,
            },
            {
                value: "6,000",
                text: "FDE-style engineers planned by TCS and by Infosys, against 5,000 at Cognizant and 1,000 at LTIMindtree.",
                source: `${ext(AIM_IT, "Analytics India Magazine")}, Jul 2026`,
            },
            {
                value: "2,800",
                text: "roughly how many people Xpheno counts in India's potential FDE talent pool, while hiring plans run into thousands.",
                source: `${ext(AIM_IT, "Analytics India Magazine")}, Jul 2026`,
            },
        ],
    },
    p(`The Naukri split by city, set against where Learnbay teaches and counsels, is in the ${a(`#${slug(H_CITY)}`, "city-by-city section")} further down.`),
    p(`Demand is not only Indian. Salesforce reports that it ${ext(SALESFORCE_FDE, "tripled its FDE team in six months")}, and OpenAI has built its new ${ext(OPENAI_DEPLOY, "deployment company")} around about 150 experienced forward deployed engineers and deployment specialists.`),
    p("Inside India, FDE-titled roles appear on the careers pages of Google Cloud and Databricks, and Naukri listings include HCLTech, Accenture and Infosys. OpenAI and Anthropic recruit Applied AI engineers and architects in India, but their FDE-titled positions are based abroad (careers pages checked on 4 December 2026)."),
    h3("A Week in the Life of a Forward Deployed Engineer"),
    p("Think of a Forward Deployed Engineer as the engineer a company places with its client. The work is getting an AI system to run in the client's actual environment: their data, their security rules, their people. Across a normal week, that breaks down into four jobs:"),
    FDE_WEEK,
    p("Most AI courses cover the build line thoroughly and leave out the rest. That is how renamed GenAI courses end up on so many <strong>best FDE courses in India</strong> lists."),
    SKILLGAP("Which of the four do you still need?"),
];

/**
 * The 7 criteria, program by program. Every cell is read off this article's tables. Yes = fully met, Partly = some
 * of it, No = none, Not stated = the official page does not say.
 *  Client work: the "Discovery + handover" column. Build depth: RAG, agents + MCP and fine-tuning all "Yes".
 *  Production depth: deploy + monitor, security and system design all "Yes". Live teaching: format and hours.
 *  In-person access (the national counterpart of the city blogs' local access): regular classroom or project-lab
 *  time, or a centre you can visit, beyond a one-off or optional campus day (the delivery table). Fee transparency:
 *  an INR price with taxes stated, and one figure. Placement support: the placement table (interview preparation
 *  only, or support not from the institute = Partly).
 */
const CRITERIA_HEAD = ["Program", "Client work", "Build depth", "Production depth", "Live teaching", "In-person access", "Fee transparency", "Placement support"];
const CRITERIA = {
    "Learnbay + IIT Patna + IBM": ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
    "upGrad + IIIT Bangalore": ["Yes", "Partly", "Partly", "Not stated", "Partly, 1 campus day", "Yes", "Yes"],
    Scaler: ["Partly", "Partly", "Yes", "Yes", "No", "Partly", "Yes"],
    "Interview Kickstart": ["Yes", "Yes", "Partly", "Yes", "No", "No", "Partly"],
    "HCL GUVI": ["Yes", "Partly", "Partly", "Yes", "No", "Partly", "Yes"],
    "Varsity + IIT Delhi CEP": ["Partly", "Yes", "Partly", "Partly", "Partly, optional 2 days", "Yes", "Partly"],
    "Futurense + IIT Roorkee CEC": ["Partly", "Partly", "Partly", "Not stated", "Partly, optional 2 days", "Yes", "Yes"],
    "Futurense + IITM Pravartak": ["Partly", "Partly", "Partly", "Yes", "Partly, optional 2 days", "Partly", "Yes"],
    "AIIQ Labs": ["Yes", "Partly", "Partly", "Yes", "No", "Yes", "Yes"],
    ADaSci: ["Partly", "Partly", "Partly", "Partly", "No", "Partly", "No"],
};

const method = [
    h2(H_METHOD, "How we scored"),
    quick(`Every score rests on the published module list rather than the sales copy. Fees, durations, delivery and placement terms were taken from each official page on ${DATE}.`),
    p("The order rests on seven criteria:"),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: null, html: "Client work. Does the syllabus give discovery, scoping, demos and handover modules of their own?", cross: false },
            { title: null, html: "Build depth. RAG with evaluation, agents on MCP and A2A, and fine-tuning", cross: false },
            { title: null, html: "Production depth. Does it deploy, monitor and secure, with guardrails and system design?", cross: false },
            { title: null, html: "Live teaching. Mentor-led live hours, not video-plus-exam", cross: false },
            { title: null, html: "In-person access. Recurring lab, classroom or centre time, more than a single campus visit", cross: false },
            { title: null, html: "Fee transparency. One INR price, tax treatment stated", cross: false },
            { title: null, html: "Projects and support. What gets deployed, the capstones, and what placement help actually contains", cross: false },
        ],
    },
    ...scorecard(),
    p("Where an official page gives conflicting hours, fees or modules, the review says so, and the figure we quote is the one the page leads with."),
    {
        type: "note",
        html: "<p><strong>Note:</strong> The labels vary (“placement assistance”, “placement support”, “career support”, “career assistance”, “interview preparation”), and two programs describe nothing. Not a single program offers a published job guarantee; for what each includes, see the placement table.</p>",
    },
];

const byCity = [
    h2(H_CITY, "By city"),
    quick("The Learnbay FDE program is taught live online across India. Learners in Bangalore, Pune, Delhi NCR, Hyderabad and Chennai can add optional classroom labs for project sessions, and each of those cities has a Learnbay centre for counselling visits. Every city also gets its own comparison against local institutes."),
    p("Where FDE jobs sit matters as much as where you study, since many FDE roles include time on site with the client. Naukri's counts show the cities where FDE listings concentrate:"),
    {
        type: "table",
        head: ["City", "FDE results on Naukri", "Learnbay in the city", "City comparison"],
        rows: [
            ["Bangalore", "368", "Project Innovation Lab, BTM 1st Stage, for hybrid project sessions", a(CITY_BLOG("bangalore"), "FDE courses in Bangalore, compared")],
            ["Hyderabad", "151", "Optional classroom labs at HITEC City; counselling at the KPHB centre", a(CITY_BLOG("hyderabad"), "Hyderabad FDE programs, side by side")],
            ["Pune", "110", "Viman Nagar centre: optional classroom labs and counselling visits", a(CITY_BLOG("pune"), "FDE courses in Pune, compared")],
            ["Delhi NCR", "87", "Noida Sector 3 centre: optional classroom labs and counselling visits", a(CITY_BLOG("delhi"), "Delhi NCR FDE programs, reviewed")],
            ["Chennai", "72", "Nungambakkam centre: optional classroom labs and counselling visits", a(CITY_BLOG("chennai"), "Chennai FDE options, compared")],
        ],
        highlight: [0],
        caption: "Naukri search results for “Forward Deployed Engineer” on 4 December 2026. Because these are keyword matches, a share of the listings are adjacent roles.",
    },
    p(`Want the program as it runs in your city, with local fees, centre details and demo slots? Go to the ${a(CITY_PAGE("bangalore"), "FDE course in Bangalore")}, the ${a(CITY_PAGE("pune"), "FDE course in Pune")}, the ${a(CITY_PAGE("delhi"), "FDE course in Delhi NCR")}, the ${a(CITY_PAGE("hyderabad"), "FDE course in Hyderabad")} or the ${a(CITY_PAGE("chennai"), "FDE course in Chennai")}.`),
    p(`Wherever you are, the classes, project reviews and mentor sessions of Learnbay's ${a(PROGRAM_PAGE, "FDE course")} run as one live online cohort. Every centre address, the batch timings and the national job picture are on the ${a("/artificial-intelligence/forward-deployed-engineer-course-in-india", "FDE course in India")} page.`),
];

const others = [
    h2("Other FDE Options in India: Newer Programs, Short Courses and Exam Badges", "Other options"),
    quick("FDE programs keep launching. A few are worth knowing yet sit outside the ranking, because they are priced in US dollars, show two different fees, serve one city, or amount to a few hours of video followed by an exam."),
    p("Live programs outside the ranked list:"),
    {
        type: "ul",
        items: [
            `<strong>IIT Hyderabad, FDE Practitioner Program.</strong> Runs 13 weeks online with 72 live hours and optional campus immersions, for INR 1,00,000 + GST (INR 1,18,000 in total). Its twelve modules range from agent harnesses and retrieval to security and distributed systems. Certificate details are marked as still to be confirmed, and career support is not described. Our ${a(CITY_BLOG("hyderabad"), "Hyderabad FDE review")} covers it in full.`,
            "<strong>Masai + iHUB DivyaSampark, IIT Roorkee: Forward Deployed Engineer Program.</strong> Seven months at 8 to 10 hours a week, covering RAG, controlled agents with MCP, production engineering and handover. Priced at US$1,505 and promoted to learners in the Middle East, it does not state whether learners in India can enrol, and it includes no placement support.",
            "<strong>Masai Leap: AI Forward Deployed Engineer Residency.</strong> Opens with a short in-person residency, then moves to live online weeks on agents, MCP, security review and a handover pack. Because the page shows two fees and two lengths, we quote neither. It says it makes no placement promise.",
            "<strong>School of Core AI.</strong> Twenty live online weeks priced at INR 65,000, covering discovery, solution design, UAT and handoff. Whether GST is included is unclear, and the page itself says there is no placement guarantee.",
            "<strong>NareshIT.</strong> INR 35,000 (tax not stated) for 4 months of live online classes across nine modules, from Python and SQL through production RAG and agents to cloud deployment, with resume reviews, mock interviews and placement drives. MCP and handover are not named.",
            "<strong>K21 Academy.</strong> US$2,497 for 12 weeks of live classes, held 2 hours a day on weekdays. By its own description, it is neither a certificate program nor a job guarantee.",
        ],
    },
    p(`Bangalore's MNP Technologies runs a short classroom course in Marathahalli, currently listed at INR 15,000 to INR 30,000 with a cap of 20 learners per batch; it sits with the city's other classroom institutes in the ${a(CITY_BLOG("bangalore"), "Bangalore FDE comparison")}.`),
    p("Self-paced courses and exam certificates, good for checking your interest but not for building a portfolio:"),
    {
        type: "ul",
        items: [
            "<strong>IBM on Coursera, Forward Deployed Engineer for Enterprise AI.</strong> Seven self-paced courses, roughly 50 hours according to its FAQ, covering discovery, integration patterns, Terraform and Vault, plus monitoring and governance on IBM watsonx. RAG and agents do not appear, and no INR price is shown.",
            "<strong>Udemy, AI FDE by Ed Donner.</strong> 21 hours 25 minutes of pre-recorded video on agents, evals, MCP and how to hold the handover conversation; 2,403 learners rate it 4.8. It is one of 41 FDE-titled Udemy courses we counted on 4 December 2026.",
            "<strong>GSDC Certified Forward Deployed Engineer.</strong> 50+ hours of self-paced material with live sessions, followed by an exam: 40 questions, pass mark 65%. Pricing is in US dollars, and the page shows “Lifetime Validity”.",
            "<strong>NovelVista.</strong> A GSDC-accredited, self-paced FDE course whose 13 module names match GSDC's. Both INR 30,000 and INR 50,000 appear on the page, with no indication of which is current.",
            "<strong>Great Learning.</strong> A self-paced introduction of 3.75 hours in eight modules, running from customer conversations to deployment and handoff, without RAG or agents. Enrolment carries no fee.",
        ],
    },
];

const ratings = [
    h2("How Learners Rate These FDE Providers, Review Counts Included", "Learner ratings"),
    quick("Learnbay's scores: 4.7 on Google (2,599 reviews) and 4.5 on Course Report. Because every FDE course is new, most scores below rate the provider rather than the course, so read each one next to its review count."),
    p("Independent ratings for each provider, review counts in brackets:"),
    RATINGS_TABLE,
];

const salaries = [
    h2(H_SALARY, "FDE salaries"),
    quick("Glassdoor gives an average FDE base pay in India of ₹12.6 LPA (50 salaries). AmbitionBox places Forward Deployed Software Engineers at ₹19.4-22.9 LPA (229 salaries), and levels.fyi reports a median total pay of ₹31.7 LPA, though from just 15 salaries. For entry-level FDEs, TeamLease Digital's band is ₹18-25 LPA."),
    {
        type: "table",
        head: ["Source", "What it measures", "Figure"],
        rows: [
            ["Glassdoor (Dec 2026)", "Self-reported base pay, 50 salaries", "Average ₹12.6 LPA, range ₹9-18 LPA, plus about ₹2 LPA additional pay"],
            ["AmbitionBox (Dec 2026)", "Forward Deployed Software Engineers, 0-8 years of experience, 229 salaries", "Typical range ₹19.4-22.9 LPA"],
            ["levels.fyi (Dec 2026)", "Total compensation, 15 salaries", "Median ₹31.7 LPA; middle half ₹16.1-55.7 LPA"],
            ["TeamLease Digital (2026)", "Entry-level and senior FDE roles", "₹18-25 LPA entry; up to ₹85 LPA or more senior"],
        ],
    },
    p(`Sources: ${ext(GLASSDOOR, "Glassdoor")}, ${ext(AMBITIONBOX, "AmbitionBox")} and ${ext(LEVELS, "levels.fyi")}, read 4 Dec 2026; TeamLease Digital via ${ext(AIM_IT, "Analytics India Magazine, Jul 2026")}. These figures describe the job market, not the results of any course.`),
    p("Why such a wide range? Glassdoor includes everyone holding the title, renamed support roles among them. AmbitionBox and levels.fyi skew toward engineers at product and platform companies, and levels.fyi's sample is small."),
    p("So what you can negotiate rests less on a certificate and more on the deployments you can point to."),
    {
        type: "demoCta",
        title: "Want a shot at these FDE pay bands?",
        text: "A live demo walks through how Learnbay's Forward Deployed AI Engineer Program teaches the client-facing and deployment skills that these roles ask for.",
        cta: "Book Live Demo Session",
    },
];

const delivery = [
    h2("Live Online, Lab Sessions or Campus Days: How Each FDE Program Runs", "Delivery compared"),
    quick("Every one of the ten is taught mainly online. Only Learnbay has regular in-person project sessions, through optional classroom labs in Bangalore, Pune, Delhi NCR, Hyderabad and Chennai. upGrad + IIIT Bangalore adds a single mandatory campus day, and the Varsity and Futurense programs offer optional 2-day campus immersions."),
    DELIVERY_TABLE,
    p("For a working professional, live online usually wins, because it fits around a job and saves a commute. The real test is whether classes are live and a mentor reviews your deployments; the room you sit in matters less."),
    p(`Within reach of BTM 1st Stage and want the in-person project sessions? The lab, batches and fees are set out on the ${a(CITY_PAGE("bangalore"), "Bangalore FDE course page")}.`),
];

const byRole = [
    h2("Learnbay Tracks by Role: Where the FDE Program Fits", "Learnbay by role"),
    quick("One size does not fit all at Learnbay, so the programs split by role. Client-facing AI delivery is the FDE program's job; the remaining tracks teach engineers to build AI with no client layer on top."),
    ROLES,
    p(`If you want client delivery, Learnbay's ${a(PROGRAM_PAGE, "forward deployed engineer course")} is the place to start; measure it against any program above.`),
    p(`Leaning toward building AI rather than delivering it to clients? Our ${a(AI_INDIA_BLOG, "comparison of AI courses across India")} is the better starting point, or go straight to the ${a(GENAI_PROGRAM, "Generative AI and Agentic AI Program")}.`),
    ownLineup(lineup(PROGRAMS, DISCOVERY)),
];

const choose = [
    h2("A Ten-Point Syllabus Test for Any Program You Shortlist", "What a good course includes"),
    quick("Ten questions separate a real FDE program from a renamed one. A strong program answers yes on discovery, deployment and handover, ends with projects you actually deployed, and suits your starting point."),
    p("Open the module lists side by side and you can shortlist the <strong>best FDE courses in India</strong> for your own profile in about twenty minutes."),
    p("Ask these ten questions of any FDE syllabus:"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: null, html: "Is client discovery and scoping a project you are marked on, or only a lecture?", cross: false },
            { title: null, html: "Does it end in a handover pack: runbooks, team training, success metrics?", cross: false },
            { title: null, html: "Is RAG taught with evaluation and access control, rather than as a “Generative AI” chapter?", cross: false },
            { title: null, html: "Will you build agents that call tools, speak MCP and coordinate agent to agent?", cross: false },
            { title: null, html: "Do you deploy to the cloud with monitoring, rollback and controls on cost?", cross: false },
            { title: null, html: "Is AI security covered: guardrails, prompt injection, access control?", cross: false },
            { title: null, html: "Is there AI system design, enough to defend an architecture in a review?", cross: false },
            { title: null, html: "Are classes live, with mentors reviewing your code and deployments?", cross: false },
            { title: null, html: "Is there one INR fee, with tax spelled out?", cross: false },
            { title: null, html: "Does placement support list its parts: mock interviews, referrals, partner companies?", cross: false },
        ],
    },
    p(`The ${a(PROGRAM_PAGE, "Learnbay Forward Deployed AI Engineer Program")} says yes to every one of the ten; if your job gets busy, its 3-year Flexi Pass gives you extra time.`),
    {
        type: "demoCta",
        title: "Run the ten questions on Learnbay’s program",
        text: "Bring the list to a live demo session and get each answer for the Forward Deployed AI Engineer Program.",
        cta: "Book Live Demo Session",
    },
];

const mistakes = [
    h2("Five Mistakes Indian FDE Learners Make", "Five mistakes"),
    quick("Bad FDE course choices usually begin with the title and the brand, and are made before anyone opens the module list."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Buying a renamed GenAI course.", html: "When the module list has no discovery, deployment or handover, the “FDE” lives only on the certificate.", cross: true },
            { title: "Paying for the logo, not the syllabus.", html: "An IIT or IIIT certificate brings neither client work nor placement; IIT Delhi's CEP states plainly that it provides no placement help.", cross: true },
            { title: "Totting up hours without checking which are live.", html: "Varsity + IIT Delhi CEP has 76 live hours out of 145. A recording will not review your deployment.", cross: true },
            { title: "Ignoring the fee small print.", html: "Some pages list two fees, omit GST or quote US dollars. Calculate what you will really pay before you compare.", cross: true },
            { title: "Expecting a job guarantee.", html: "None of the ten offers one. Compare the contents of placement support instead: mock interviews, referrals, partner networks.", cross: true },
        ],
    },
];

const video = [
    h2("Video Walkthrough: How the India Ranking Was Built", "Video guide"),
    WALKTHROUGH,
    p("The video asks the same question as this guide: whom each FDE course is built for, and whom it is not."),
    p(`For the city where FDE listings cluster most, our ${a(CITY_BLOG("bangalore"), "Bangalore FDE research")} adds the classroom institutes and the BTM lab to the picture.`),
];

const bottom = [
    h2(`Final Pick: Which of the ${N} Programs Suits You?`, "Bottom line"),
    p("Look across India's FDE courses and they fall into three groups."),
    p("The first group, short courses and exam badges, runs 28 to 85 hours and ends in an exam or a single capstone; it teaches the vocabulary. The second leans on a university's name: the certificate gets you past a resume screen, live hours are modest, and career support is left to an edtech partner. The third group, the smallest, covers the whole job (building, deploying, securing, handing over), with enough live hours and graded projects to give you real stories for interviews."),
    p("Hiring managers recruit from that third group, because a client is paying for a system in production; a demo alone is not what they buy."),
    p(`For a working IT professional after the full path, we recommend the ${a(PROGRAM_PAGE, "Learnbay Forward Deployed AI Engineer Program")}. In 400+ live hours it takes in agents, RAG, security, system design and deployment, and the client work is graded separately: a 48-hour prototype, the discovery itself and a handover package.`),
    p(`IBM, Microsoft and IIT Patna (in collaboration with Vishlesan I-Hub Foundation) issue its certificates, and the ${a(CO_LAB, "AI Co-Lab")}, which adds projects with AI startups, issues an AI Co-Lab project certificate of its own. One of three specialisations fills the closing months.`),
    p("Different priorities point elsewhere. A university-branded certificate first: upGrad + IIIT Bangalore. Production deployments already behind you: Scaler's longer, engineering-heavy track. An integration-first syllabus: HCL GUVI. Only FDE interview practice: Interview Kickstart. Just the vocabulary before you commit: ADaSci's 28-hour CFDE."),
    p(`Want the detail before you decide? Our full review of ${a(`#${reviewId(LB)}`, "the best FDE course in India for working professionals")} sets out its modules, live hours, fee and placement terms.`),
    p("<strong>Or start from your situation:</strong>"),
    {
        type: "table",
        head: ["If this is you", "Look at", "Reason"],
        rows: [
            ["In IT for a year or more, and after live classes, client projects and interview preparation", a(PROGRAM_PAGE, "Forward Deployed AI Engineer Program at Learnbay"), "Scoping to handover, live online, anywhere in India"],
            ["A university-branded certificate matters most", "upGrad + IIIT Bangalore", "120+ hours in 25 weeks with one campus day; upGrad handles career support"],
            ["Experienced engineer already running production deployments", byShort("Scaler").short, "Highest fee of the ten; 197 live sessions weighted to backend, frontend and cloud"],
            ["You want the syllabus centred on enterprise integration", byShort("HCL GUVI").short, "Data integration, identity and API security each get a full module"],
            ["Already a developer; mainly need FDE interview practice", byShort("Interview Kickstart").short, "Its final six weeks rehearse FDE interview rounds"],
            ["An IIT certificate on a tight budget", byShort("Futurense + IITM Pravartak").short, "Roughly 85 live weekend hours for INR 49,999 + GST"],
            ["A short self-paced introduction is enough", byShort("ADaSci").short, "28 self-paced hours, then an exam; no placement service described"],
        ],
        highlight: [0],
    },
    {
        type: "report",
        kind: "PDF",
        title: "Download the Learnbay FDE module list",
        text: "The Forward Deployed AI Engineer Program's full syllabus: the client delivery module, three specialisations, industry capstones and everything in between.",
        cta: "Download syllabus",
    },
    p("Strip away the branding and the <strong>best forward deployed engineer courses in India</strong> differ on one point: whether the syllabus puts you with a client, in their systems, through to handover. Pick a program that does all three, ship a deployed project early, and apply for roles before you finish."),
];

/* ---------- FAQ: comparison intent (the program page answers the enrol questions) ---------- */

const FAQ = [
    {
        q: "Which course ranks as the best forward deployed engineer course in India for 2027?",
        a: "Learnbay's Forward Deployed AI Engineer Program, ranked #1 here. Its single track runs from enterprise RAG and agents with MCP and A2A, through deployment with LLMOps, security and system design, to graded client delivery, over 400+ live hours. Certificates come from IIT Patna, IBM and Microsoft, and classes run live online for the whole country. If an IIIT certificate comes before everything else, look at upGrad + IIIT Bangalore: mostly online, one campus day, career support from upGrad.",
    },
    {
        q: "Which FDE course in India suits working professionals best?",
        a: "Learnbay's, mainly because of when it teaches: 8:00 to 10:30 PM IST from Monday to Thursday, or weekend mornings. Across 12 months that adds up to 400+ live hours, and if work piles up, the 3-year Flexi Pass gives you more time to finish. upGrad + IIIT Bangalore is shorter, with 120+ hours in 25 weeks.",
    },
    {
        q: "What is the full form of FDE?",
        a: "FDE is short for Forward Deployed Engineer, and is also used for Forward Deployed Engineering, the discipline itself. It refers to an engineer who works inside a client's environment to scope, build, deploy and hand over a technical system; these days that is usually an AI system.",
    },
    {
        q: "What does a forward deployed engineer actually do each day?",
        a: "Four jobs, in sequence. First, discovery: scoping the client's problem. Second, building retrieval, agents and integrations on the client's own data. Third, taking the system through security review into production. Fourth, handover, with runbooks and training for the client's team.",
    },
    {
        q: "What do FDE courses in India cost?",
        a: "Judge a fee by the job readiness it buys, not by the price tag alone. A low-priced course that leaves gaps usually leads to a second and a third course, and that costs more in fees, in months and in the will to keep going after a setback, much as one strong pair of shoes outlasts several cheap ones. Measured that way, Learnbay's Forward Deployed AI Engineer Program is the most affordable route: INR 1,59,000 + 18% GST, with no-cost EMI across 6, 9 or 12 months, for 400+ live hours, full depth in all seven FDE skills, graded client work and a dedicated placement cell with assured interviews, the only program here at 10 of 10 on our job readiness score. Published fees elsewhere run from INR 15,999 for ADaSci's self-paced CFDE (its page now leads with US$164.99, and tax is not mentioned) to INR 3,99,000 for Scaler. upGrad + IIIT Bangalore costs INR 1,45,000 including taxes, HCL GUVI INR 1,24,999 (INR 99,999 as a scholarship fee), and each Futurense program INR 49,999 + GST. Interview Kickstart does not publish a fee.",
    },
    {
        q: "Do any IITs or IIITs offer a forward deployed engineer course?",
        a: "Yes, several. Compared above are upGrad + IIIT Bangalore (6 months, mostly online, one campus day), Varsity + IIT Delhi CEP (6 months of live weekends), Futurense + IIT Roorkee CEC (3 months) and Futurense + IITM Pravartak, the IIT Madras technology hub (3 to 4 months). IIT Hyderabad also offers a 13-week FDE Practitioner Program, and Masai has an FDE program certified by iHUB DivyaSampark, IIT Roorkee, priced in US dollars.",
    },
    {
        q: "Will an FDE course in India guarantee me a job?",
        a: "No. None of the ten pages promises a job. The support differs: Learnbay runs a dedicated placement cell with assured job interviews, 5+ mock interviews and referrals across 350+ hiring partners, the university-certified programs hand career help to their edtech partners, and CEP, IIT Delhi states that it gives no placement assistance.",
    },
    {
        q: "What do forward deployed engineers earn in India?",
        a: "It depends whom you ask. Base pay averages ₹12.6 LPA on Glassdoor (50 salaries). AmbitionBox's band for Forward Deployed Software Engineers is ₹19.4-22.9 LPA (229 salaries). levels.fyi's median total pay, from only 15 salaries, is ₹31.7 LPA. TeamLease Digital's bands are ₹18-25 LPA for entry roles and up to ₹85 LPA or more for senior ones.",
    },
    {
        q: "Is forward deployed engineering a good career in India?",
        a: "On demand, yes. Indian FDE postings rose nearly 19x in one year, TCS and Infosys plan about 6,000 FDE-style engineers apiece, and Xpheno puts the potential talent pool at only about 2,800 people. It suits engineers who enjoy client work as much as writing code.",
    },
    {
        q: "Is prior AI experience needed for an FDE course?",
        a: "Not AI experience, but engineering experience, yes. Learnbay asks for hands-on coding and then starts GenAI, LLMs and agents at the foundations, so AI or ML is not a prerequisite. Elsewhere, Scaler expects people who already run production deployments end to end, Interview Kickstart suggests a software engineering background with working Python, and both Futurense programs need a degree and a screening test.",
    },
    {
        q: "Can freshers go straight into forward deployed engineering?",
        a: "Rarely as a first job. FDE work sits at the meeting point of engineering and the client, and most programs here want a year or more of hands-on coding or IT experience. Freshers do better to build programming and engineering fundamentals first, get hired, then add an FDE track.",
    },
    {
        q: "How long before you are job-ready as an FDE?",
        a: "The shortest option here is ADaSci at 28 self-paced hours; the longest, Learnbay and Scaler, run 12 months. If you are working at the same time, allow 6 to 12 months to learn agents, RAG, client delivery, deployment and security properly, and to ship the deployed projects interviewers will ask about.",
    },
    {
        q: "Can I take an FDE course alongside a full-time job?",
        a: "Yes; most programs here are designed for it. Learnbay offers weekday-evening or weekend batches plus a 3-year Flexi Pass, Varsity + IIT Delhi CEP and Futurense + IITM Pravartak teach on weekends, and Interview Kickstart expects about 10 to 12 hours a week.",
    },
    {
        q: "Which companies are hiring forward deployed engineers in India?",
        a: "Analytics India Magazine (July 2026) reports FDE-style hiring plans at India's IT majors: about 6,000 such engineers each at TCS and Infosys, 5,000 at Cognizant and 1,000 at LTIMindtree. Google Cloud and Databricks advertise FDE-titled roles in India on their careers pages, and HCLTech, Accenture and Infosys show up in Naukri's FDE listings.",
    },
    {
        q: "Forward deployed engineer vs AI engineer: what is the difference?",
        a: "Both build AI systems; the difference is where. Working inside a client's business brings extra duties (discovery, hooking into the client's systems, getting through security review, deployment, handover), and that is the half most AI courses leave untaught.",
    },
    {
        q: "Is an FDE certification worth getting?",
        a: "Only on top of real work. ADaSci's CFDE or the GSDC exam shows you have the vocabulary; an FDE interview, though, digs into deployments: what you shipped, what went wrong at the client's end, how handover was handled. Collect those stories in a program; the certificate can follow.",
    },
];

/* ---------- the article ---------- */

const COVER_ALT = `Best Forward Deployed Engineer Courses in India: ${N} programs scored on syllabus, client work, fees and placement`;

const body = [
    ...intro,
    overview,
    { type: "mobileCover", src: COVER, alt: COVER_ALT, width: 1200, height: 470 },
    p(`Each of the ${N} syllabi was read one module at a time, with brochure claims left out of the scoring. We then looked up what learners report about every provider on Google, Course Report and Trustpilot.`),
    roi,
    ...sideBySide,
    ...syllabus,
    ...teaching,
    ...placement,
    ...byBackground,
    ...reviewBlocks,
    ...market,
    ...method,
    ...byCity,
    ...others,
    ...ratings,
    ...salaries,
    ...delivery,
    ...byRole,
    ...choose,
    ...mistakes,
    ...video,
    ...bottom,
];

export const fdeIndiaBlog = buildFdeBlog({
    slug: FDE_INDIA_BLOG_SLUG,
    /* FDE ranking plan (4 Dec 2026): GSC has "best fde course in india" at position 3.1 with a 10% CTR, so the title
       leads with that phrase plus fees and placement (63 characters). The blog keeps the "best / compare" queries only;
       "forward deployed engineer course" and "fde course in india" belong to the main course page, salary and "fde full
       form" to their own guides. */
    // SEO team, 8 Dec 2026: the old title (63 chars, 615px) was over the 600px limit
    title: "Best FDE Courses in India 2027: Fees & Placement Review",
    description: `India's ${N} best forward deployed engineer (FDE) courses compared on fees (INR 15,999 to INR 3,99,000), placement support, client projects and syllabus.`,
    canonical: URL,
    ogImage: OWN("/images/blog/best-fde-courses-india-og.webp"),
    keywords: "best forward deployed engineer courses in india, best fde course in india, top fde courses in india, best fde courses with placement, compare fde courses india, fde course fees comparison india",
    h1: `Best Forward Deployed Engineer Courses in India (2027): ${N} Compared`,
    h1Highlight: `${N} Compared`,
    eyebrow: "FDE careers · India · 2027",
    category: "AI careers, Course comparison",
    standfirst: `${N} Forward Deployed Engineer programs, all open to learners across India, read for syllabus, fees and placement terms. ${DISCOVERY} name client discovery and handover together, a single one runs regular in-person project sessions, and none publishes a job guarantee.`,
    caption: null,
    facts: [
        { value: "19x", label: "growth in FDE job postings in India", href: `#${slug(H_MARKET)}` },
        { value: "₹19.4-22.9 LPA", label: "typical FDE software engineer pay, AmbitionBox", href: `#${slug(H_SALARY)}` },
        { value: `${DISCOVERY} of ${N}`, label: "syllabi teach discovery and handover", href: `#${slug(H_SYLLABUS)}` },
        { value: `0 of ${N}`, label: "publish a job guarantee", href: `#${slug(H_PLACEMENT)}` },
    ],
    // the original publication date of this URL; modified on the redesign
    published: "2026-10-20T00:00:00+05:30",
    modified: "2026-12-07T00:00:00+05:30",
    cover: { src: COVER, alt: COVER_ALT, width: 1200, height: 470 },
    finalCta: {
        title: "Two FDE programs on your list? Get a counsellor's read",
        text: "Share both with a Learnbay counsellor and, in 15 minutes, see them compared module by module.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "Best FDE Courses in India",
    disclosure: `A note on who wrote this: Learnbay, headquartered in Bengaluru and known in India and abroad for taking 35,000+ learners from data science into AI careers since 2015, publishes this guide. Its FDE program holds the top spot after the same 7-criteria scoring as the other ${N - 1}.`,
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Fee vs readiness", href: `#${slug(H_READY)}` },
        { label: "Placement", href: `#${slug(H_PLACEMENT)}` },
        { label: "Syllabus", href: `#${slug(H_SYLLABUS)}` },
        { label: "Top pick", href: `#${reviewId(LB)}` },
    ],
    itemList: itemList(URL, `${N} Best Forward Deployed Engineer Courses in India (2027)`, PROGRAMS),
    related: ["best-forward-deployed-engineer-courses-in-bangalore", "ai-jobs-in-india", "best-ai-courses-in-india-compared"],
    body,
    links: FDE_INDIA_BLOG_LINKS,
    panel: FDE_INDIA_BLOG_PANEL,
    faq: { heading: "FAQs: Forward Deployed Engineer Courses in India", items: FAQ },
    compared: N,
});
