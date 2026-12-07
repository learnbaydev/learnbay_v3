import { ASSET } from "@/v3/lib/asset";
/** absolute URL of one of our own images (og:image needs an absolute URL) */
const OWN = (p) => (/^https?:/.test(ASSET) ? `${ASSET}${p}` : `https://www.learnbay.co${ASSET}${p}`);
import { addInterlinks } from "./blog-interlinks";
import { FDE_BLOG_LINKS, FDE_BLOG_PANEL } from "./bangalore-fde-blog-links";

/**
 * /blogs/best-forward-deployed-engineer-courses-in-bangalore (new, 3 Dec 2026). Written for the redesigned blog
 * template (components/article-copy), in the structure and voice of the Bangalore AI blog
 * (best-ai-courses-in-bangalore-with-placement-assistance): honest overview, salary & ROI form, side-by-side table,
 * fees lowest to highest, syllabus grid, placement table, the nine reviews, market data, method, other options,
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

const PROGRAMS = [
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
        classroom: "Yes, hybrid project sessions at BTM Layout",
        presence: "Project Innovation Lab, Outer Ring Road, BTM 1st Stage: hybrid project sessions, max 25 per batch",
        format: "Live online, or online classes plus offline projects",
        cert: "IIT Patna + IBM GenAI + Microsoft Azure AI + AI Co-Lab project",
        placement: "Placement assistance, 350+ partners",
        placementCalled: "Placement assistance",
        placementWhat: "Unlimited referrals across 350+ hiring partners, 5+ mock interviews (technical, system design and client simulation rounds), an ATS-ready resume from the AI Resume Lab, and Career Desk support for 3 years",
        grid: ["Yes, full module with RAG evaluation", "Yes, with MCP, ACP and A2A", "Yes, LoRA and QLoRA", "Yes, Kubernetes, LLMOps, AIOps", "Yes, full module with red-teaming and DR", "Yes, full module", "Yes, full module with a handover package"],
        rating: "4.7 Google (2,599), 4.5 Course Report (165), 4.69 SwitchUp (101)",
        what: "Twelve modules over 4 terms and 12 months, with 400+ hours of live instructor-led classes, an optional Python bridge, an optional DSA track and a capstone with Demo Day. It opens with the FDE role and no-code GenAI use-case scoping, then software engineering (Git, SQL and NoSQL, FastAPI, auth and integration patterns), full-stack engineering with TypeScript, React, Next.js and a testing pyramid, LLM engineering with LoRA and QLoRA fine-tuning and Azure OpenAI, enterprise RAG with permissions and RAG evaluation, and agents with AutoGen, CrewAI, LangGraph, MCP, ACP and A2A, AWS Bedrock and voice. Then cloud, Kubernetes, Terraform, GitOps, LLMOps and AIOps, a full module on security, reliability, testing and disaster recovery, AI system design and enterprise architecture, and a full module on FDE client delivery: discovery and scoping, prototypes in days, delivery inside client environments and handover. Last, one of three specialisations: Software and SaaS, Data and Analytics, or Cloud and Enterprise.",
        diff: "Every project is a client engagement with a named need, a deliverable and a toolset: 15 FDE projects across four terms and a capstone picked from 5 industries, 350+ project hours per learner. The client half of the job is graded, not described: in the Client Pilot project you run discovery with stakeholders, write the SOW and demo a prototype in 48 hours, then hand over runbooks and SLAs, and the capstone is scored at Demo Day on business outcome, engineering quality, security and reliability, client handling and the demo itself. Add AI Co-Lab work with AI startups, Bring Your Own Project, and a 3-year Flexi Pass. In Bangalore, project sessions run face to face at its Project Innovation Lab on the Outer Ring Road in BTM 1st Stage, open Monday to Saturday, with batches capped at 25.",
        keep: "It is built for working IT professionals with hands-on coding experience, and no prior AI or ML is needed. Engineers coming from Java, JavaScript, C# or Go get an optional 4-week Python bridge, and the 12 months run in weekday-evening or weekend batches alongside a full-time job, with a 3-year Flexi Pass.",
        spec: {
            best: "IT professionals with hands-on coding: software, backend, full-stack, cloud, data and platform engineers",
            duration: "12 months, 400+ live hours",
            fee: "INR 1,59,000 + 18% GST, no-cost EMI over 6, 9 or 12 months",
            placement: "Unlimited referrals across 350+ hiring partners, 5+ mock interviews, 3 years of career support",
        },
    },
    {
        title: "2. upGrad + IIIT Bangalore: Executive PG Programme in Forward Deployed AI Engineering",
        short: "upGrad + IIIT Bangalore",
        program: "Executive PG Programme in Forward Deployed AI Engineering",
        provider: "upGrad + IIIT Bangalore",
        page: { href: "https://www.upgrad.com/forward-deployed-ai-engineering-executive-pg-certificate-iiit-bangalore/", label: "upgrad.com" },
        duration: "6 months, 120+ hrs",
        fee: "INR 1,45,000 incl. taxes",
        total: "INR 1,45,000",
        feeSort: 145000,
        classroom: "No, only 1 day on the IIIT Bangalore campus",
        presence: "Online, with a single 1-day visit to the IIIT Bangalore campus",
        format: "Primarily online; live/recorded split not published",
        cert: "IIIT Bangalore",
        placement: "Career support",
        placementCalled: "Career support",
        placementWhat: "Job portal, 1:1 career coaching, mock interviews, interview prep, resume builder and offline networking events",
        grid: ["Yes, full unit", "Yes, with MCP", "As a decision, not a module", "Yes, drift detection and tracing", "Yes, with red-teaming", "Solution architecture, not system design", "Yes, from SOW to handover"],
        rating: "3.5 Trustpilot (687, upGrad as a company)",
        what: "Five modules and a capstone across 25 weeks and 120+ hours. Production engineering foundations (async Python, FastAPI, testing, CI, Docker and observability), then applied GenAI: RAG with the prompt, retrieve or fine-tune decision, agentic orchestration with human-in-the-loop checkpoints, building and securing MCP servers, and evaluation, cost and safety. Then client discovery and solution architecture with scoping and statements of work, enterprise deployment with IAM, drift detection, incident response and AI security, and finally demos, adoption and handover with runbooks.",
        diff: "The deployment module covers regulated-industry compliance, naming RBI, IRDAI and TRAI alongside the DPDP Act. The capstone takes a client brief from discovery to a demo before an expert panel.",
        keep: "It is 120+ hours of learning over 25 weeks, against Learnbay's 400+ live hours. The split between live and recorded learning is not published. System design appears as solution architecture, not a full module. Apart from a single day on the IIIT Bangalore campus, it runs online. Career support comes from upGrad (a job portal, coaching and mock interviews), not from IIIT Bangalore's campus placements, and no hiring partner network is named.",
        spec: {
            best: "Software engineers, AI/ML engineers and solutions architects who want an IIIT Bangalore-branded executive certificate",
            duration: "6 months, 120+ hours",
            fee: "INR 1,45,000 inclusive of taxes, EMI from INR 4,894 a month",
            placement: "Career support: job portal, coaching, mock interviews",
        },
    },
    {
        title: "3. Scaler: AI Forward Deployed Engineer Program",
        short: "Scaler",
        program: "AI Forward Deployed Engineer Program",
        provider: "Scaler",
        page: { href: "https://www.scaler.com/ai-forward-deployed-engineer-course", label: "scaler.com" },
        duration: "12 months, 197 live sessions",
        fee: "INR 3,99,000",
        total: "Taxes not stated",
        feeSort: 399000,
        classroom: "No, online only",
        presence: "None (head office in Electronics City)",
        format: "Live sessions, with lifetime access to recordings",
        cert: "Scaler",
        placement: "Placement assistance",
        placementCalled: "Placement assistance",
        placementWhat: "Resume review, mock interviews, placement assistance and 1:1 mentor support",
        grid: ["Yes, full module", "Yes, with MCP", "Not named", "Yes, AWS, Terraform, canary rollouts", "Yes, PII guardrails and red-teaming", "Yes, a scale-redesign project", "Discovery yes, handover not named"],
        rating: "4.47 Course Report (146); Trustpilot score not shown",
        what: "Fourteen modules and 197 live sessions (including 14 graded assessments, 10 labs and 18 communication classes), all built around one simulated client, Meridian Retail. The modules run from the FDE role with SQL and legacy data, through production Python ingestion, a backend for orders, payments and real-time systems, and frontend engineering, to production RAG for customer support, agents with LangGraph and MCP, and a Black Friday scale redesign. The electives cover an AWS production go-live with Terraform, multi-region reliability and disaster recovery, an enterprise security sign-off, and a capstone with a new client presented at Demo Day.",
        diff: "Technical depth is its strength: backend, frontend, production RAG and cloud go-live each get full modules, and every project is built for the same simulated client.",
        keep: "It is heavy on software engineering. The page says it is developed for engineers who own end-to-end deployment in production, so it suits engineers who are already experienced; learners still building that base may find the backend, frontend and infrastructure load steep. At INR 3,99,000 it has the highest published fee here, and the page does not say whether taxes are included. Client handover is not named, and the certificate is Scaler's own.",
        spec: {
            best: "Experienced engineers who already own production deployments",
            duration: "12 months, 197 live sessions",
            fee: "INR 3,99,000, EMI from INR 9,791 a month",
            placement: "Placement assistance, resume review and mock interviews",
        },
    },
    {
        title: "4. Interview Kickstart: Forward Deployed AI Engineering Program",
        short: "Interview Kickstart",
        program: "Forward Deployed AI Engineering Program",
        provider: "Interview Kickstart",
        page: { href: "https://interviewkickstart.com/in/courses/forward-deployed-ai-engineering", label: "interviewkickstart.com" },
        duration: "23 weeks, 10 to 12 hrs a week",
        fee: "Not published",
        total: "Not published",
        feeSort: null,
        classroom: "No, live online",
        presence: "None (office in BTM 1st Stage)",
        format: "Live classes, all recorded",
        cert: "Arizona State University (Thunderbird), weeks 1 to 11 only",
        placement: "6 weeks of FDE interview prep",
        placementCalled: "Interview preparation",
        placementWhat: "Six weeks of FDE interview preparation inside the program: agentic AI system design, case study, behavioural and procurement-security rounds",
        grid: ["Yes, plus hybrid search", "Yes, with MCP and A2A", "Yes, one week", "Yes, observability and production agents", "Yes, guardrails and safety", "As 4 weeks of interview practice", "Yes, including handover"],
        rating: "4.74 Course Report (342), 4.3 Trustpilot (545)",
        what: "Twenty-three weeks in four blocks. Weeks 1 to 11 are an AI engineering spine: agent foundations, RAG-powered agents, multi-agent systems, conversational agents, agent protocols (MCP, A2A and ACP), hybrid search, observability, evaluation and safety, fine-tuning, and an enterprise multi-agent capstone. Week 12 is pair programming with Claude. Weeks 13 to 17 are the FDE spine: customer discovery and scoping, SOW, pricing and solution architecture, production agents on OpenAI's SDK and AWS Bedrock AgentCore, MCP servers with role-based access, and evals, observability and handover. Weeks 18 to 23 are interview preparation: four weeks of agentic AI system design practice, then case study, behavioural and procurement-security rounds.",
        diff: "The FDE block names the client cycle from discovery, SOW and pricing to handover, and the last six weeks are FDE-format interview rounds.",
        keep: "The fee is not published. About a quarter of the program is interview practice rather than build work, and system design is taught as interview practice, not a build module. The certificate, from Arizona State University's Thunderbird School of Global Management, covers only weeks 1 to 11. A software engineering background and working Python are recommended.",
        spec: {
            best: "Engineers who already build software and want FDE interview preparation",
            duration: "23 weeks, about 10 to 12 hours a week",
            fee: "Not published",
            placement: "Interview preparation built into the program",
        },
    },
    {
        title: "5. Varsity + IIT Delhi CEP: Advanced Certificate in AI Forward Deployed Engineering",
        short: "Varsity + IIT Delhi CEP",
        program: "Advanced Certificate in AI Forward Deployed Engineering",
        provider: "Varsity + IIT Delhi CEP",
        page: { href: "https://cepqip.iitd.ac.in/post/program/advanced-certificate-in-ai-forward-deployed-engineering-batch-2", label: "cepqip.iitd.ac.in" },
        duration: "6 months, 145 hrs (76 live)",
        fee: "INR 1,80,000 + GST",
        total: "INR 2,12,400",
        feeSort: 180000,
        classroom: "No, optional 2-day immersion in Delhi",
        presence: "None (optional 2-day campus immersion at IIT Delhi)",
        format: "Live online on weekends",
        cert: "CEP, IIT Delhi",
        placement: "None from IIT Delhi",
        placementCalled: "None from CEP, IIT Delhi",
        placementWhat: "Varsity runs a separate role-readiness layer: AI mock interviews, resume reviews and a job digest from its hiring partners",
        grid: ["Yes, two units", "Yes, with MCP", "Yes, one unit", "Yes, deployment and observability", "Security and responsible AI", "Solution design, not system design", "Discovery yes, handover not named"],
        rating: "No independent rating found",
        what: "Four phases across 24 weeks and 145 hours: 76 hours of live weekend lectures, 38 hours of self-paced replays and reading, and 31 hours of capstone and lab work. Phase one covers AI foundations, evaluation, production Python, prompting and discovery. Phase two covers two units of RAG architecture, agentic systems, LLM evaluation and observability, and rapid prototyping for customers. Phase three adds fine-tuning, production deployment, cost and latency, enterprise integration, security and responsible AI, and solution design. Phase four is vertical playbooks, product sense and demo craft.",
        diff: "Assessment is project-based: four mini-capstones and a final capstone defended live before a subject-matter-expert panel. The certificate is from the Continuing Education Programme, IIT Delhi.",
        keep: "The page states that CEP, IIT Delhi does not provide placement assistance. Only 76 of the 145 hours are live, on Saturdays (10 AM to 3:30 PM) and Sundays (10 AM to 1 PM). Handover and A2A are not named, and system design appears as solution design.",
        spec: {
            best: "Engineers already building AI who want an IIT credential and can run their own job search",
            duration: "6 months, 145 hours (76 live)",
            fee: "INR 1,80,000 + 18% GST (INR 2,12,400 in all)",
            placement: "None from IIT Delhi; a role-readiness layer from Varsity",
        },
    },
    {
        title: "6. Futurense + IIT Roorkee CEC: PG Certificate in Forward Deployed AI Engineering",
        short: "Futurense + IIT Roorkee CEC",
        program: "PG Certificate in Forward Deployed AI Engineering",
        provider: "Futurense + IIT Roorkee CEC",
        page: { href: "https://www.futurense.com/iit-roorkee/pg-certificate-in-forward-deployed-ai-engineering", label: "futurense.com" },
        duration: "3 months, about 85 hrs",
        fee: "INR 49,999 + GST",
        total: "About INR 59,000",
        feeSort: 49999,
        classroom: "No, optional 2-day immersion at Roorkee",
        presence: "None (optional 2-day campus immersion at IIT Roorkee, about INR 10,000 extra)",
        format: "Online, about 85 hours over 3 months",
        cert: "CEC, IIT Roorkee",
        placement: "Career support",
        placementCalled: "Career support",
        placementWhat: "Resume and LinkedIn help, the Futurense job board, mock interviews and mentor referrals",
        grid: ["In the outcomes, not a module", "Agents in the outcomes, no MCP", "No", "Partly, ML pipelines and deployment", "Guardrails in the outcomes", "No", "Discovery and scoping, no handover"],
        rating: "3.7 Trustpilot (37, Futurense as a company)",
        what: "Six modules over 3 months: the FDE mindset and problem structuring, data and pipeline thinking, prompt engineering and LLM workflows, ML foundations and the model lifecycle, deep learning and NLP, and a final module on prototyping, deployment and consulting that covers client discovery, scoping and moving from proof of concept to deployment. RAG, agentic workflows, guardrails and LLMOps are named in the learning outcomes rather than as modules.",
        diff: "The six modules lean toward ML foundations (model lifecycle, deep learning and NLP), with one final module on client discovery, scoping and taking a proof of concept to deployment.",
        keep: "RAG, agents and guardrails appear as learning outcomes rather than modules, MCP, fine-tuning and handover are not named, and you leave with one capstone. Admission needs a degree with 50% marks, basic Python and a short aptitude test.",
        spec: {
            best: "Early-career engineers who want a short IIT-branded certificate as a first step",
            duration: "3 months, about 85 hours (10 hours a week)",
            fee: "INR 49,999 + 18% GST",
            placement: "Career support from Futurense",
        },
    },
    {
        title: "7. AIIQ Labs: Forward Deployed Engineering",
        short: "AIIQ Labs",
        program: "Forward Deployed Engineering",
        provider: "AIIQ Labs",
        page: { href: "https://aiiqlabs.com/fde-training", label: "aiiqlabs.com" },
        duration: "12 to 16 weeks, 50 live hrs",
        fee: "INR 40,500 incl. GST (offer)",
        total: "INR 40,500 (INR 64,888 at list price)",
        feeSort: 40500,
        classroom: "No, online for individuals",
        presence: "None for open batches (onsite in Bangalore and Pune for corporate teams only)",
        format: "Trainer-led online classes",
        cert: "Certificate of completion",
        placement: "Placement assistance, not a guarantee",
        placementCalled: "Placement assistance",
        placementWhat: "Support for your job search and interview preparation, stated on the page as not a job guarantee",
        grid: ["Yes, on customer data", "Yes, with a full MCP module", "As a decision, not a module", "Yes, Docker and cloud, no Kubernetes", "Yes, prompt injection and guardrails", "Solution architecture, not system design", "Yes, all three named"],
        rating: "5.0 Google (47)",
        what: "Eleven modules and 50 hours of live teaching over 12 to 16 weeks: the FDE role, customer discovery and problem framing, solution architecture and rapid prototyping, Python and data pipelines, LLM APIs in production, RAG on customer data, agentic workflows and tool use, MCP and enterprise system integration, Docker and deployment (including VPC and air-gapped setups), observability, security and scale, and pilot delivery, evaluation and handover. A capstone runs a complete customer engagement end to end.",
        diff: "Each stage of the client cycle is a named module, from customer discovery and MCP integration to deployment in VPC and air-gapped setups and pilot handover, and the capstone runs one customer engagement end to end.",
        keep: "Despite the Bangalore page, open batches are online only; classroom delivery is for corporate teams. Fifty live hours is short for build, deploy and handover, Kubernetes, A2A and system design are not named, the certificate issuer is not named, and the page shows two different structures (11 modules and 15 units).",
        spec: {
            best: "Developers who want a short, current FDE syllabus online",
            duration: "12 to 16 weeks, 50 live hours",
            fee: "INR 40,500 including GST (offer); INR 64,888 at list price",
            placement: "Placement assistance, stated as not a job guarantee",
        },
    },
    {
        title: "8. ADaSci: Certified Forward Deployed Engineer (CFDE and CFDE Pro)",
        short: "ADaSci",
        program: "Certified Forward Deployed Engineer (CFDE and CFDE Pro)",
        provider: "ADaSci",
        page: { href: "https://adasci.org/certifications/certified-forward-deployed-engineer-cfde", label: "adasci.org" },
        duration: "28 hrs self-paced, or a 4-week live Pro",
        fee: "INR 15,999, or INR 34,999 (Pro)",
        total: "Taxes not stated",
        feeSort: 15999,
        classroom: "No, online",
        presence: "None (India office in Bellandur)",
        format: "Self-paced, or a 4-week live incubator",
        cert: "ADaSci, on passing an exam",
        placement: "None stated",
        placementCalled: "None stated",
        placementWhat: "No placement or career service is described",
        grid: ["Yes, with hybrid search", "Yes, with MCP and A2A", "One lesson", "Yes, Kubernetes and observability", "Yes, OWASP LLM Top 10", "Design documents (C4 model)", "Discovery yes, handover not a lesson"],
        rating: "2.3 Google (3), one office listing",
        what: "The standard CFDE is 28 self-paced hours in five modules, ending in a proctored exam: 50 questions in an hour, 70% to pass. The modules cover the FDE role with Git, Docker and Kubernetes; agents and RAG with LangGraph, AutoGen, CrewAI, MCP and A2A; cloud deployment on Bedrock and GCP; safety, with the OWASP LLM Top 10, guardrails, observability and evals as a CI gate; and client work, with a discovery workshop, scoping and a solution design document. CFDE Pro adds a 4-week live incubator with Saturday masterclasses and four shipped projects.",
        diff: "Five short modules name agents with MCP and A2A, cloud deployment, OWASP-based safety with evals in CI, and a discovery workshop ending in a solution design document, assessed by a proctored exam.",
        keep: "The standard track is 28 self-paced hours and ends in an exam; the credential is issued only on a pass. The page also describes 7 modules and 30 hours in another section. No placement service is described, handover is not a lesson, and four weeks or 28 hours cannot build the volume of deployed work an FDE interview asks about.",
        spec: {
            best: "Working engineers who want a verifiable FDE badge on top of work they already ship",
            duration: "28 self-paced hours, or a 4-week live Pro track",
            fee: "INR 15,999; Pro INR 34,999 (founding price)",
            placement: "None stated",
        },
    },
    {
        title: "9. MNP Technologies: Forward Deployed Engineer Training, Marathahalli",
        short: "MNP Technologies",
        program: "Forward Deployed Engineer Training",
        provider: "MNP Technologies",
        page: { href: "https://mnptechnologies.com/forward-deployed-engineer-training-bangalore/", label: "mnptechnologies.com" },
        duration: "6 to 9 weeks",
        fee: "Not published",
        total: "Not published",
        feeSort: null,
        classroom: "Yes, Marathahalli, max 20 per batch",
        presence: "Marathahalli classroom, max 20 per batch",
        format: "Classroom or live online, weekday or weekend",
        cert: "MNP course-completion certificate",
        placement: "Placement assistance, referrals",
        placementCalled: "Placement assistance",
        placementWhat: "Resume building, mock technical and client-scenario interviews, LinkedIn help, weekly job alerts and direct referrals to hiring partners",
        grid: ["Yes", "Agents, no MCP", "No", "Yes, Docker, Kubernetes, MLflow", "Yes, guardrails and compliance", "Software architecture, not AI-specific", "Scoping only"],
        rating: "4.7 Google (291)",
        what: "Four modules: core engineering and systems architecture, data engineering and analytics pipelines, AI deployments and applied AI engineering (RAG, multi-agent systems and guardrails), and forward deployed operations and technical consulting, including scoping and requirement gathering. The tools named include Docker, Kubernetes, Terraform, AWS, GCP, Azure and MLflow. Weekday batches run 1 to 2 hours a day for 6 to 7 weeks; weekend batches run 8 to 9 weekends.",
        diff: "A Bangalore classroom in Marathahalli with batches capped at 20, and a syllabus that adds data engineering (Spark, Databricks, Snowflake and dbt) and compliance (SOC2, GDPR and HIPAA) to RAG and agents.",
        keep: "This is a short course: the fee and total hours are not published, and there is no project count beyond hands-on labs and case studies. MCP, fine-tuning and handover are not named, and none of its testimonials are from FDE learners.",
        spec: {
            best: "Developers who want a short FDE introduction in a Bangalore classroom",
            duration: "6 to 7 weeks (weekday) or 8 to 9 weekends",
            fee: "Not published",
            placement: "Placement assistance with referrals",
        },
    },
];

const N = PROGRAMS.length;
const reviewId = (pr) => slug(pr.title);
const LB = PROGRAMS[0];
const ck = (s) => s;

/* ---------- blocks ---------- */

const intro = [
    h2(`What We Found After Reading ${N} FDE Syllabi`, "What we found"),
    p(`Postings for forward deployed engineer jobs in India grew nearly 19x between June 2025 and June 2026, with roles open across Bengaluru, Hyderabad, Chennai, Delhi and Mumbai, according to Indeed data reported by ${ext(AIM_POSTINGS, "Analytics India Magazine")}.`),
    p("That is one number that explains why every institute in and around Bangalore now sells an FDE course, some of them last year's Generative AI syllabus with a new title."),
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
    ],
    found: [
        "FDE hiring is about making AI work inside a client's systems, so the client modules decide the course.",
        `Only 4 of the ${N} syllabi teach client discovery and handover by name.`,
        "Every program was scored on its published module list, not on landing-page claims.",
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
    quick("Learnbay leads: learners rate it 4.7 on Google, and it teaches the full FDE job in one track (build, deploy, secure and hand over), with the most published live hours and hybrid project sessions in Bangalore. If an IIIT Bangalore-branded certificate is your priority, upGrad + IIIT Bangalore is the alternative, though it runs online with one day on campus and its career support is upGrad's, not campus placement."),
    {
        type: "table",
        head: ["#", "Program", "Provider", "Duration", "Listed fee", "Bangalore classroom", "Certification", "Placement"],
        rows: PROGRAMS.map((pr, i) => [String(i + 1), pr.program, pr.provider, pr.duration, pr.fee, pr.classroom, pr.cert, pr.placement]),
        highlight: [0],
    },
    { type: "note", html: `<p><strong>How we scored:</strong> seven criteria, from client work to Bangalore access, read from each official page on 3 December 2026. <a href="#how-this-comparison-was-built">See the full method</a>.</p>` },
    h3(`Fees Compared: All ${N} Programs, Lowest to Highest`),
    {
        type: "table",
        head: ["Program", "Listed fee", "In total, with taxes", "Duration"],
        rows: [...PROGRAMS]
            .sort((x, y) => (x.feeSort ?? Infinity) - (y.feeSort ?? Infinity))
            .map((pr) => [`${pr.short}: ${pr.program}`, pr.fee, pr.total, pr.duration]),
        caption: "INR fees lowest to highest, then the programs with no published fee. Fees as listed on each official page, 3 December 2026. Some include GST and some add 18% on top; “Taxes not stated” means the page does not say.",
    },
    {
        type: "topPick",
        badge: "#1 Pick for 2027 · Rated 4.7 by Learners",
        title: "Learnbay Forward Deployed AI Engineer Program",
        html: "Best for <strong>IT professionals with 1+ years of experience</strong> who want to scope, build, deploy and hand over AI inside a client's systems, with live training, graded client projects and placement support.",
        points: ["Build, deploy, secure and hand over in one track", "Live weekday & weekend classes", "Hybrid project sessions at BTM Layout", "80+ guided projects plus AI Co-Lab", "Placement support across 350+ partners"],
        primary: "Book Live Demo Session",
        secondary: { label: "See Bangalore Fees & Lab", href: CITY },
        rating: "4.7 on Google · 2,599 reviews",
        download: "Download syllabus",
    },
];

const syllabus = [
    h2("What Each Program Actually Teaches: Build, Deploy and Client Work", "Syllabus compared"),
    quick("Only Learnbay names all seven layers in this grid as taught modules. Four of the nine teach client discovery and handover by name, only Learnbay runs AI system design as a full module, and three teach fine-tuning as more than a passing decision."),
    p("This is the table that separates an FDE course from a renamed GenAI course: the build layer, the production layer and the client layer in one view. Every entry was read off the published module list, not the sales page."),
    {
        type: "table",
        head: ["Program", "RAG", "Agents + MCP", "Fine-tuning", "Deploy + monitor", "Security + guardrails", "System design", "Discovery + handover"],
        rows: PROGRAMS.map((pr) => [pr.short, ...pr.grid]),
        highlight: [0],
        caption: "Read from each published syllabus on 3 December 2026. “In the outcomes” means the page names the skill as a learning outcome but not as a module.",
    },
    p("Three findings stand out."),
    p("<strong>The client half is where courses split.</strong> Learnbay, upGrad + IIIT Bangalore, Interview Kickstart and AIIQ Labs teach discovery and handover by name. Scaler, Varsity + IIT Delhi CEP and ADaSci teach discovery but have no handover module, and Futurense + IIT Roorkee CEC and MNP stop at scoping."),
    p("<strong>System design is rare.</strong> Only Learnbay runs AI system design and enterprise architecture as a full module. Scaler teaches it through a scale-redesign project and Interview Kickstart as four weeks of interview practice. upGrad + IIIT Bangalore, Varsity + IIT Delhi CEP and AIIQ Labs stop at solution architecture, ADaSci at a design document and MNP at general software architecture, and Futurense + IIT Roorkee CEC does not name it."),
    p("<strong>Agent protocols are uneven.</strong> Seven of the nine name MCP, but only Learnbay, Interview Kickstart and ADaSci also name A2A, the protocol agents use to work with each other across a client's systems."),
    { type: "note", html: "<p><strong>Quick tip:</strong> Ask any provider one question before you enrol: “Which module makes me run a discovery session with a client and hand the system over to their team?” If the answer is a lecture rather than a graded project, the course ends at the demo.</p>" },
    {
        type: "report",
        kind: "PDF",
        title: "Get the full Learnbay FDE syllabus",
        text: "The complete module list for the Forward Deployed AI Engineer Program, including the client delivery module, the three specialisations and the industry capstones.",
        cta: "Download syllabus",
    },
];

const placement = [
    h2("Best FDE Courses in Bangalore with Placement: What Each One Actually Offers", "Placement compared"),
    quick("Learnbay is the only program here that names the size of its hiring network: referrals and interview calls across 350+ partners. CEP, IIT Delhi states that it provides no placement assistance, and none of the nine publishes a job guarantee."),
    p("Every program on this list uses a different word for it. Here is what each official page includes."),
    {
        type: "table",
        head: ["Program", "What it is called", "What is included"],
        rows: PROGRAMS.map((pr) => [pr.short, pr.placementCalled, pr.placementWhat]),
        highlight: [0],
        caption: "Placement wording and inclusions as published on each official program page, 3 December 2026.",
    },
    p("Two things stand out."),
    p("<strong>Most cover the basics.</strong> Mock interviews and resume help appear in most of these, and MNP mentions direct referrals. Learnbay adds 5+ mock interviews built on FDE rounds (AI system design, deployment and client discovery) and interview calls across 350+ hiring partners."),
    p("<strong>Two offer nothing on placement.</strong> Varsity + IIT Delhi CEP says so in writing (Varsity runs a separate role-readiness layer), and ADaSci describes no career service at all."),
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
    p("No other program in this comparison offers specialisation tracks inside the FDE program; Scaler's elective block is a single track of deployment, reliability and security modules."),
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

/** the nine reviews, with lead cards at the same points as the AI blog (after #1, #3, #6 and #9) */
function reviews() {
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
                points: ["Hybrid project sessions at BTM Layout, or live online", "No-cost EMI over 6, 9 or 12 months", "Live demo session"],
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
        if (i === 5) {
            out.push({
                type: "skillGapCta",
                title: "Not sure which of these fits your profile?",
                text: "Check your AI skill gap against the FDE role in 10 minutes now, with a short online test.",
                cta: "Check Your AI Skill Gap",
                formLocation: "blog_review_skillgap",
            });
        }
        if (i === 8) {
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
 *  Bangalore access: the classroom table. Fee transparency: an INR price with taxes stated. Placement support:
 *  the placement table (interview preparation only, or support not from the institute = Partly).
 */
const CRITERIA_HEAD = ["Program", "Client work", "Build depth", "Production depth", "Live teaching", "Bangalore access", "Fee transparency", "Placement support"];
const CRITERIA = {
    "Learnbay + IIT Patna + IBM": ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
    "upGrad + IIIT Bangalore": ["Yes", "Partly", "Partly", "Not stated", "Partly, 1 campus day", "Yes", "Yes"],
    Scaler: ["Partly", "Partly", "Yes", "Yes", "No", "Partly", "Yes"],
    "Interview Kickstart": ["Yes", "Yes", "Partly", "Yes", "No", "No", "Partly"],
    "Varsity + IIT Delhi CEP": ["Partly", "Yes", "Partly", "Partly", "No", "Yes", "Partly"],
    "Futurense + IIT Roorkee CEC": ["Partly", "Partly", "Partly", "Not stated", "No", "Yes", "Yes"],
    "AIIQ Labs": ["Yes", "Partly", "Partly", "Yes", "No", "Yes", "Yes"],
    ADaSci: ["Partly", "Partly", "Partly", "Partly", "No", "Partly", "No"],
    "MNP Technologies": ["Partly", "Partly", "Partly", "Yes", "Yes", "No", "Yes"],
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
        p(`Learnbay is the only program here that fully meets all 7 criteria. No other program fully meets more than ${next}. Every cell is taken from the syllabus, placement, classroom and fee tables in this article:`),
        {
            type: "table",
            head: CRITERIA_HEAD,
            rows,
            highlight: [0],
            caption: "Yes: fully met. Partly: some of it. No: none. Not stated: the official page does not say. Read from each official program page on 3 December 2026.",
        },
    ];
}

const method = [
    h2("How This Comparison Was Built", "How we scored"),
    quick("Every program was scored on its published module list, not its landing-page claims. Fees, duration and placement wording were taken from official pages on 3 December 2026."),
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
        html: "<p><strong>Note:</strong> Programs here call it “placement assistance,” “career support” or “interview preparation,” and two describe none. None publishes a job guarantee; the placement section has what each one includes.</p>",
    },
];

const others = [
    h2("Other FDE Options in Bangalore: Classroom Institutes and Self-Paced Courses", "Other options"),
    quick("Several Bangalore institutes run FDE pages with a classroom address, but most publish no fee. Self-paced courses and exam certificates are cheaper ways to test your interest, not to build a portfolio."),
    p("Four classroom names appear when you search for an FDE course in the city:"),
    {
        type: "ul",
        items: [
            "<strong>Arivu Skills, Koramangala and Malleshwaram.</strong> An 8-module FDE Pro syllabus with discovery, RAG, agents, deployment and observability, capped at 15 seats. No fee is published, and the page gives four different durations. It holds 4.8 on Google across 393 reviews.",
            "<strong>ATAS, Jayanagar 3rd Block.</strong> A 6-month, 8-module weekend course with three projects, a capstone and a 2-month internship. No fee is published.",
            "<strong>Global IT Trainings, Marathahalli.</strong> A 9-module outline from Python and SQL to agents and handover, with four client-style projects. Fee and hours are not published.",
            "<strong>NobleProg, UB City.</strong> Short corporate workshops rather than a career program: the 28-hour FDE course lists INR 3,37,322 online or INR 3,97,322 in the classroom per participant, and runs with 5 or more participants.",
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
    quick("Learnbay holds 4.7 on Google across 2,599 reviews and 4.5 on Course Report. Most ratings below are for the provider as a whole, not the FDE course, which is new everywhere. Read every rating with the review count behind it."),
    p("The ratings we found for each provider, with the number of reviews behind each:"),
    {
        type: "table",
        head: ["Provider", "Independent rating"],
        rows: PROGRAMS.map((pr) => [pr.provider, pr.rating]),
        highlight: [0],
        caption: "Ratings as shown on Google, Course Report, Trustpilot and SwitchUp on 3 December 2026, with review counts in brackets.",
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
    quick("Only two of the nine run regular Bangalore classroom time: Learnbay (hybrid project sessions at BTM Layout) and MNP Technologies (Marathahalli). Choose classroom time if you have stalled on self-study before; choose online if your work travel is unpredictable."),
    {
        type: "table",
        head: ["Provider", "Bangalore presence", "Format"],
        rows: PROGRAMS.map((pr) => [pr.short, pr.presence, pr.format]),
        highlight: [0],
    },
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
            { value: "₹16K-₹3.99L", label: "Published fee range (INR)" },
            { value: "7", label: "Criteria scored" },
            { value: "7", label: "Skills checked per syllabus" },
            { value: `4 of ${N}`, label: "Teach discovery and handover by name" },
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
            { title: "Expecting a job guarantee.", html: "None of these nine publishes one. Look at what the placement support includes: mock interviews, referrals and partner networks.", cross: true },
            { title: "Skipping the prerequisites.", html: "Most FDE programs assume working code experience. Check what the course expects on day one before you pay.", cross: true },
        ],
    },
];

const video = [
    h2("Watch: FDE Courses Ranked Honestly", "Video guide"),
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
    p("One camp sells short bootcamps and exam certificates: they teach the vocabulary of the role in 28 to 85 hours and end in an exam or a single capstone. A second camp is built on a university name: a credential that helps at the resume screen, with limited live hours and support. A third camp, much smaller, teaches the whole job: build, deploy, secure and hand over, with enough live hours and projects to tell real stories in an interview."),
    p("That third camp is where FDE hiring actually happens, because clients do not hire people to build demos."),
    p(`If you are a working IT professional who wants that full path plus project sessions in Bangalore, pick the ${a(PROGRAM_PAGE, "Learnbay Forward Deployed AI Engineer Program")}. It runs 400+ live hours across RAG, agents, deployment, security and system design, and grades the client work itself: discovery, a 48-hour prototype and a handover package.`),
    p(`Certification comes from IIT Patna (in collaboration with Vishlesan I-Hub Foundation), IBM and Microsoft, plus an AI Co-Lab project certificate, the last stretch is one of three specialisations, and the ${a(CO_LAB, "AI Co-Lab")} adds work with AI startups. See fees, batches and the BTM lab for the ${a(CITY, "FDE training in Bangalore")}.`),
    p("If an IIIT Bangalore-branded certificate is your priority, upGrad + IIIT Bangalore is the alternative: 120+ hours online, one day on campus, and career support from upGrad rather than campus placement. If you are already an experienced engineer who owns production deployments, Scaler's longer and more engineering-heavy track is the other option. If you only need FDE interview practice, Interview Kickstart, and if you only want the vocabulary before committing, ADaSci's 28-hour CFDE."),
    p("<strong>Or pick by your situation:</strong>"),
    {
        type: "table",
        head: ["Your situation", "Start here", "Why"],
        rows: [
            ["IT professional, 1+ years, want live training, client projects and interview prep", a(PROGRAM_PAGE, "Learnbay Forward Deployed AI Engineer Program"), "The full FDE job in one track, with hybrid project sessions at BTM Layout"],
            ["You want an IIIT Bangalore-branded certificate", "upGrad + IIIT Bangalore", "120+ hours online over 25 weeks, one campus day; career support from upGrad"],
            ["Experienced engineer who already owns production deployments", "Scaler", "197 live sessions with heavy backend, frontend and cloud work, at the highest fee here"],
            ["Already build software, need FDE interview practice", "Interview Kickstart", "Six weeks of FDE-format interview preparation"],
            ["Want an IIT certificate and can run your own job search", "Varsity + IIT Delhi CEP", "A CEP, IIT Delhi certificate; no placement assistance from IIT Delhi"],
            ["Want a short classroom introduction in Bangalore", "MNP Technologies", "6 to 9 weeks in Marathahalli, batches of 20; fee not published"],
            ["Want a short self-paced introduction", "ADaSci", "28 self-paced hours and an exam, with no placement support"],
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
        a: "The Learnbay Forward Deployed AI Engineer Program is our #1 pick for 2027. It teaches the full FDE job in one track (enterprise RAG, agents with MCP and A2A, deployment with LLMOps, security, system design and graded client delivery), with 400+ live hours, IIT Patna, IBM and Microsoft certification and hybrid project sessions at BTM Layout. If an IIIT Bangalore-branded certificate is your priority, upGrad + IIIT Bangalore is the alternative, though it is online apart from one campus day and its career support is upGrad's, not campus placement.",
    },
    // SEO audit (client approved, 3 Dec 2026): two questions the ranking FDE lists answer and this page did not
    {
        q: "Which FDE course in Bangalore is best for working professionals?",
        a: "Learnbay's Forward Deployed AI Engineer Program. It runs live on weekday evenings (Monday to Thursday, 8:00 to 10:30 PM IST) or weekend mornings, with 400+ live hours over 12 months and hybrid project sessions at its BTM Layout lab, so you keep your job while you train. upGrad + IIIT Bangalore is the shorter option: 120+ hours online over 25 weeks, with one campus day.",
    },
    {
        q: "Is placement assistance the same as a job guarantee?",
        a: "No. Placement assistance helps you get interviews and offers: referrals, mock interviews, resume work and career support. A job guarantee would promise an offer, and none of the nine programs here publishes one. Learnbay's placement assistance includes unlimited referrals across 350+ hiring partners, 5+ mock interviews, the AI Resume Lab and 3 years of Career Desk support.",
    },
    {
        q: "How much do FDE courses in Bangalore cost?",
        a: "Fees for the nine programs compared here run from INR 15,999 (ADaSci's self-paced CFDE, taxes not stated) to INR 3,99,000 (Scaler). Learnbay's FDE program is INR 1,59,000 plus 18% GST with no-cost EMI over 6, 9 or 12 months, upGrad + IIIT Bangalore is INR 1,45,000 including taxes, and Varsity + IIT Delhi CEP is INR 1,80,000 plus GST. Interview Kickstart and MNP Technologies do not publish a fee.",
    },
    {
        q: "Which FDE courses have a classroom in Bangalore?",
        a: "Two of the nine run regular classroom time in Bangalore: Learnbay, with hybrid project sessions at its BTM Layout lab, and MNP Technologies in Marathahalli. upGrad + IIIT Bangalore is online, with only a single day on the IIIT Bangalore campus. Arivu Skills, ATAS and Global IT Trainings also list Bangalore classrooms but publish no fee.",
    },
    {
        q: "Is there an IIT or IIIT forward deployed engineer course for Bangalore learners?",
        a: "Yes, three. upGrad + IIIT Bangalore runs a 6-month Executive PG Programme in Forward Deployed AI Engineering, delivered online with only one day on the IIIT Bangalore campus. Varsity + IIT Delhi CEP runs a 6-month Advanced Certificate, and Futurense + IIT Roorkee CEC a 3-month PG Certificate; both are online, with optional campus days in Delhi and Roorkee.",
    },
    {
        q: "Do any FDE courses in Bangalore guarantee placement?",
        a: "No. None of the nine programs compared here publishes a job guarantee. Learnbay offers placement assistance with referrals across 350+ hiring partners, MNP mentions direct referrals, and CEP, IIT Delhi states that it provides no placement assistance.",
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
        a: "Usually not, but you need engineering experience. Learnbay's FDE program asks for hands-on coding experience and builds GenAI, LLMs and agents from the foundations up, with no prior AI or ML needed. Scaler is developed for engineers who own end-to-end deployment in production, Interview Kickstart recommends a software engineering background and working Python, and Futurense + IIT Roorkee CEC asks for basic Python.",
    },
    {
        q: "Can a fresher become a forward deployed engineer?",
        a: "It is hard to start there. The role sits between engineering and the client, and most programs here are built for people with at least a year of coding or IT work. Freshers are better served by strong programming and engineering basics first, then an FDE track once they have a job.",
    },
    {
        q: "How long does it take to become job-ready as an FDE?",
        a: "Programs here run from 28 self-paced hours (ADaSci) to 12 months (Learnbay and Scaler). Most working professionals need 6 to 12 months alongside a job to cover RAG, agents, deployment, security and client delivery, and to ship the deployed projects an interview asks about.",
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
    p(`We read the published syllabus of ${N} programs, module by module, and ignored the brochure claims on the front fold. Then we checked what learners said on Google, Course Report and Trustpilot.`),
    roi,
    ...sideBySide,
    ...syllabus,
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
    title: `${N} Best Forward Deployed Engineer Courses in Bangalore (2027)`,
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
    standfirst: `We read the published syllabus, fees and placement terms of ${N} Forward Deployed Engineer programs open to Bangalore learners. Only 4 teach client discovery and handover by name, only 2 run regular Bangalore classroom time, and none publishes a job guarantee.`,
    caption: null,
    facts: [
        { value: "19x", label: "growth in FDE job postings in India", href: "#why-bangalore-is-hiring-forward-deployed-engineers-in-2027" },
        { value: "₹18-25 LPA", label: "entry-level FDE pay in India", href: "#forward-deployed-engineer-salaries-what-the-2026-data-shows" },
        { value: `4 of ${N}`, label: "syllabi teach discovery and handover", href: "#what-each-program-actually-teaches-build-deploy-and-client-work" },
        { value: `2 of ${N}`, label: "run Bangalore classroom time", href: "#online-or-classroom-which-works-better-for-fde-learners-in-bangalore" },
    ],
    // the same writer and reviewer as the Bangalore AI blog
    author: {
        name: "Sonalisha Mohanty",
        url: "/blogs/author/sonalisha-mohanty",
        initials: "SM",
        bio: "Writes Learnbay’s long-form course comparisons, reading published syllabi module by module against what hiring managers actually test for.",
        photo: `${ASSET}/images/authors/sonalisha-mohanty.webp`,
    },
    reviewer: {
        name: "Ravi Pradhan",
        jobTitle: "AI Expert",
        bio: "Worked in investment banking at Credit Suisse and Barclays, automating workflows, before moving into analytics, machine learning, NLP and generative AI.",
        initials: "RP",
        photo: `${ASSET}/images/authors/ravi-pradhan.webp`,
        sameAs: ["https://www.linkedin.com/in/ravipradhan01"],
    },
    published: "2026-12-03T00:00:00+05:30",
    modified: "2026-12-07T00:00:00+05:30",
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
        { label: "Fees", href: `#fees-compared-all-${N}-programs-lowest-to-highest` },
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
