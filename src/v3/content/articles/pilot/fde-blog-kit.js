import { addInterlinks } from "./blog-interlinks";
import { ASSET } from "@/v3/lib/asset";

/**
 * Building blocks for the FDE comparison blogs after Bangalore (client, 4 Dec 2026: India, Pune, Delhi, Hyderabad,
 * Chennai), in the template, structure and voice of the Bangalore FDE blog (pilot/bangalore-fde-blog.ts).
 *
 * The kit holds what is data (program facts, the tables built from them, the reviews, the 7-criteria scorecard,
 * schema and assembly). Every blog writes its own prose around them, so no two read alike. Program facts are read
 * from each official page (dates in each blog's header); a table, the fee order, the review list and the ItemList
 * schema are all built from one PROGRAMS list, so a figure can't disagree between two sections.
 */

export const PROGRAM_PAGE = "/artificial-intelligence/forward-deployed-engineer-course";
export const INDIA_BLOG = "/blogs/best-forward-deployed-engineer-courses-in-india";
export const CO_LAB = "/ai-co-lab";
// Analytics India Magazine, 14 Oct 2026 (Indeed data; Glassdoor pay): FDE postings in India grew nearly 19x
export const AIM_POSTINGS = "https://analyticsindiamag.com/ai-news/forward-deployed-engineer-job-postings-in-india-grew-nearly-19x-in-a-year-report";
// Analytics India Magazine, 24 Jul 2026: Indian IT's FDE hiring plans; TeamLease Digital pay bands
export const AIM_IT = "https://analyticsindiamag.com/it-services/inside-indian-its-scramble-to-build-an-army-of-forward-deployed-engineers";

export const a = (href, text) => `<a href="${href}">${text}</a>`;
/** an outbound link: nofollow, new tab (site rule for every external link) */
export const ext = (href, text) => 
// an empty href names the source in plain text: job boards and job posts get no link (client, 17 Dec 2026)
!href ? text :
// a job-post citation points at our own screenshot of the post (client, 11 Dec 2026: no job-post links, they
// expire): it still opens in a new tab, but as an internal, followed link
href.startsWith("/images/job-posts/")
    ? `<a href="${ASSET}${href}" target="_blank" rel="noopener">${text}</a>`
    : `<a href="${href}" target="_blank" rel="nofollow noopener noreferrer">${text}</a>`;
export const slug = (t) => t
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/\+/g, " ")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
export const h2 = (text, toc) => ({ type: "h2", id: slug(text), text, live: "", toc });
export const h3 = (text) => ({ type: "h3", id: slug(text), text, live: "" });
export const p = (html) => ({ type: "p", html });
export const quick = (html) => ({ type: "note", html: `<p><strong>Quick answer:</strong> ${html}</p>` });
export const note = (label, html) => ({ type: "note", html: `<p><strong>${label}:</strong> ${html}</p>` });
// (no href: the site is named in plain text, for an official page that has gone offline: SEMrush, 23 Dec 2026)
const official = (href, label, internal = false) => p(`<span class="arc-official">${internal ? "Program page" : "Official page"}: ${!href ? label : internal ? a(href, label) : ext(href, label)}</span>`);

export const LEARNBAY = (local, diffLocal) => ({
    title: "1. Learnbay + IIT Patna + IBM: Forward Deployed AI Engineer Program",
    short: "Learnbay",
    program: "Forward Deployed AI Engineer Program",
    provider: "Learnbay + IIT Patna + IBM",
    page: { href: PROGRAM_PAGE, label: "learnbay.co", internal: true },
    duration: "12 months, 400+ live hrs",
    fee: "INR 1,59,000 + GST",
    total: "INR 1,87,620",
    feeSort: 159000,
    ...local,
    format: "Live online, weekday evenings or weekends",
    cert: "IIT Patna + IBM GenAI + Microsoft Azure AI + AI Co-Lab project",
    placement: "Dedicated placement cell, assured interviews via 350+ partners",
    placementCalled: "Dedicated placement cell",
    placementWhat: "Dedicated placement cell with assured job interviews through Learnbay's hiring network. Unlimited referrals across 350+ hiring partners, 5+ mock interviews (technical, system design and client simulation rounds), an ATS-ready resume from the AI Resume Lab, and Career Desk support for 3 years",
    grid: ["Yes, full module with RAG evaluation", "Yes, with MCP, ACP and A2A", "Yes, LoRA and QLoRA", "Yes, Kubernetes, LLMOps, AIOps", "Yes, full module with red-teaming and DR", "Yes, full module", "Yes, full module with a handover package"],
    rating: "4.7 Google (2,599), 4.5 Course Report (165), 4.69 SwitchUp (101)",
    what: "Twelve modules over 4 terms and 12 months, with 400+ hours of live instructor-led classes, a Python bridge, an optional DSA track and a capstone with Demo Day. It opens with the FDE role and no-code GenAI use-case scoping, then software engineering (Git, SQL and NoSQL, FastAPI, auth and integration patterns), full-stack engineering with TypeScript, React, Next.js and a testing pyramid, LLM engineering with LoRA and QLoRA fine-tuning and Azure OpenAI, enterprise RAG with permissions and RAG evaluation, and agents with AutoGen, CrewAI, LangGraph, MCP, ACP and A2A, AWS Bedrock and voice. Then cloud, Kubernetes, Terraform, GitOps, LLMOps and AIOps, a full module on security, reliability, testing and disaster recovery, AI system design and enterprise architecture, and a full module on FDE client delivery: discovery and scoping, prototypes in days, delivery inside client environments and handover. Last, one of three specialisations: Software and SaaS, Data and Analytics, or Cloud and Enterprise.",
    diff: `Every project is a client engagement with a named need, a deliverable and a toolset: 80+ guided projects across four terms, 8 of them capstone and client-scenario projects, with the capstone picked from 5 industries and 350+ project hours per learner. The client half of the job is graded, not described: in the Client Pilot project you run discovery with stakeholders, write the SOW and demo a prototype in 48 hours, then hand over runbooks and SLAs, and the capstone is scored at Demo Day on business outcome, engineering quality, security and reliability, client handling and the demo itself. Add AI Co-Lab work with AI startups, Bring Your Own Project, and a 3-year Flexi Pass. ${diffLocal}`,
    keep: "It is built for working IT professionals with hands-on coding experience, and no prior AI or ML is needed. Engineers coming from Java, JavaScript, C# or Go get a 4-week Python bridge, and the 12 months run on weekday evenings or weekends alongside a full-time job, with a 3-year Flexi Pass.",
    spec: {
        best: "IT professionals with hands-on coding: software, backend, full-stack, cloud, data and platform engineers",
        duration: "12 months, 400+ live hours",
        fee: "INR 1,59,000 + 18% GST, no-cost EMI over 6, 9 or 12 months",
        placement: "Dedicated placement cell, assured job interviews, unlimited referrals across 350+ hiring partners, 5+ mock interviews, 3 years of career support",
    },
});

export const UPGRAD = (local) => ({
    title: "upGrad + IIIT Bangalore: Executive PG Programme in Forward Deployed AI Engineering",
    short: "upGrad + IIIT Bangalore",
    program: "Executive PG Programme in Forward Deployed AI Engineering",
    provider: "upGrad + IIIT Bangalore",
    page: { href: "https://www.upgrad.com/forward-deployed-ai-engineering-executive-pg-certificate-iiit-bangalore/", label: "upgrad.com" },
    duration: "6 months, 120+ hrs",
    fee: "INR 1,45,000 incl. taxes",
    total: "INR 1,45,000",
    feeSort: 145000,
    ...local,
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
});

export const SCALER = (local) => ({
    title: "Scaler: AI Forward Deployed Engineer Program",
    short: "Scaler",
    program: "AI Forward Deployed Engineer Program",
    provider: "Scaler",
    page: { href: "https://www.scaler.com/ai-forward-deployed-engineer-course", label: "scaler.com" },
    duration: "12 months, 197 live sessions",
    fee: "INR 3,99,000",
    total: "Taxes not stated",
    feeSort: 399000,
    ...local,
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
});

export const IK = (local) => ({
    title: "Interview Kickstart: Forward Deployed AI Engineering Program",
    short: "Interview Kickstart",
    program: "Forward Deployed AI Engineering Program",
    provider: "Interview Kickstart",
    page: { href: "https://interviewkickstart.com/in/courses/forward-deployed-ai-engineering", label: "interviewkickstart.com" },
    duration: "23 weeks, 10 to 12 hrs a week",
    fee: "Not published",
    total: "Not published",
    feeSort: null,
    ...local,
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
});

export const VARSITY = (local) => ({
    title: "Varsity + IIT Delhi CEP: Advanced Certificate in AI Forward Deployed Engineering",
    short: "Varsity + IIT Delhi CEP",
    program: "Advanced Certificate in AI Forward Deployed Engineering",
    provider: "Varsity + IIT Delhi CEP",
    page: { href: "https://cepqip.iitd.ac.in/post/program/advanced-certificate-in-ai-forward-deployed-engineering-batch-2", label: "cepqip.iitd.ac.in" },
    duration: "6 months, 145 hrs (76 live)",
    fee: "INR 1,80,000 + GST",
    total: "INR 2,12,400",
    feeSort: 180000,
    ...local,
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
});

export const FUTURENSE = (local) => ({
    title: "Futurense + IIT Roorkee CEC: PG Certificate in Forward Deployed AI Engineering",
    short: "Futurense + IIT Roorkee CEC",
    program: "PG Certificate in Forward Deployed AI Engineering",
    provider: "Futurense + IIT Roorkee CEC",
    page: { href: "https://www.futurense.com/iit-roorkee/pg-certificate-in-forward-deployed-ai-engineering", label: "futurense.com" },
    duration: "3 months, about 85 hrs",
    fee: "INR 49,999 + GST",
    total: "About INR 59,000",
    feeSort: 49999,
    ...local,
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
});

export const AIIQ = (local, keepLocal) => ({
    title: "AIIQ Labs: Forward Deployed Engineering",
    short: "AIIQ Labs",
    program: "Forward Deployed Engineering",
    provider: "AIIQ Labs",
    page: { href: "https://aiiqlabs.com/fde-training", label: "aiiqlabs.com" },
    duration: "12 to 16 weeks, 50 live hrs",
    fee: "INR 40,500 incl. GST (offer)",
    total: "INR 40,500 (INR 64,888 at list price)",
    feeSort: 40500,
    ...local,
    format: "Trainer-led online classes",
    cert: "Certificate of completion",
    placement: "Placement assistance, not a guarantee",
    placementCalled: "Placement assistance",
    placementWhat: "Support for your job search and interview preparation, stated on the page as not a job guarantee",
    grid: ["Yes, on customer data", "Yes, with a full MCP module", "As a decision, not a module", "Yes, Docker and cloud, no Kubernetes", "Yes, prompt injection and guardrails", "Solution architecture, not system design", "Yes, all three named"],
    rating: "5.0 Google (47)",
    what: "Eleven modules and 50 hours of live teaching over 12 to 16 weeks: the FDE role, customer discovery and problem framing, solution architecture and rapid prototyping, Python and data pipelines, LLM APIs in production, RAG on customer data, agentic workflows and tool use, MCP and enterprise system integration, Docker and deployment (including VPC and air-gapped setups), observability, security and scale, and pilot delivery, evaluation and handover. A capstone runs a complete customer engagement end to end.",
    diff: "Each stage of the client cycle is a named module, from customer discovery and MCP integration to deployment in VPC and air-gapped setups and pilot handover, and the capstone runs one customer engagement end to end.",
    keep: `${keepLocal} Fifty live hours is short for build, deploy and handover, Kubernetes, A2A and system design are not named, the certificate issuer is not named, and the page shows two different structures (11 modules and 15 units).`,
    spec: {
        best: "Developers who want a short, current FDE syllabus online",
        duration: "12 to 16 weeks, 50 live hours",
        fee: "INR 40,500 including GST (offer); INR 64,888 at list price",
        placement: "Placement assistance, stated as not a job guarantee",
    },
});

export const ADASCI = (local) => ({
    title: "ADaSci: Certified Forward Deployed Engineer (CFDE and CFDE Pro)",
    short: "ADaSci",
    program: "Certified Forward Deployed Engineer (CFDE and CFDE Pro)",
    provider: "ADaSci",
    page: { href: "https://adasci.org/certifications/certified-forward-deployed-engineer-cfde", label: "adasci.org" },
    duration: "28 hrs self-paced, or a 4-week live Pro",
    fee: "INR 15,999, or INR 34,999 (Pro)",
    total: "Taxes not stated",
    feeSort: 15999,
    ...local,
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
});

/** numbers the review titles ("1. Learnbay + ...") in list order */
export function numbered(list) {
    return list.map((pr, i) => ({ ...pr, title: `${i + 1}. ${pr.title.replace(/^\d+\.\s*/, "")}` }));
}

export const reviewId = (pr) => slug(pr.title);

/* ---------- tables built from PROGRAMS ---------- */

export function sideBySideTable(programs, localHead) {
    return {
        type: "table",
        head: ["#", "Program", "Provider", "Duration", "Listed fee", localHead, "Certification", "Placement"],
        rows: programs.map((pr, i) => [String(i + 1), pr.program, pr.provider, pr.duration, pr.fee, pr.classroom, pr.cert, pr.placement]),
        highlight: [0],
    };
}

export function feeTable(programs, date) {
    return {
        type: "table",
        head: ["Program", "Listed fee", "In total, with taxes", "Duration"],
        rows: [...programs].sort((x, y) => (x.feeSort ?? Infinity) - (y.feeSort ?? Infinity)).map((pr) => [`${pr.short}: ${pr.program}`, pr.fee, pr.total, pr.duration]),
        caption: `INR fees lowest to highest, then the programs with no published fee. Fees as listed on each official page, ${date}. Some include GST and some add 18% on top; “Taxes not stated” means the page does not say.`,
    };
}

export function syllabusGrid(programs, date) {
    return {
        type: "table",
        head: ["Program", "RAG", "Agents + MCP", "Fine-tuning", "Deploy + monitor", "Security + guardrails", "System design", "Discovery + handover"],
        rows: programs.map((pr) => [pr.short, ...pr.grid]),
        highlight: [0],
        caption: `Read from each published syllabus on ${date}. “In the outcomes” means the page names the skill as a learning outcome but not as a module.`,
    };
}

export function placementTable(programs, date) {
    return {
        type: "table",
        head: ["Program", "What it is called", "What is included"],
        rows: programs.map((pr) => [pr.short, pr.placementCalled, pr.placementWhat]),
        highlight: [0],
        caption: `Placement wording and inclusions as published on each official program page, ${date}.`,
    };
}

export function ratingsTable(programs, date) {
    return {
        type: "table",
        head: ["Provider", "Independent rating"],
        rows: programs.map((pr) => [pr.provider, pr.rating]),
        highlight: [0],
        caption: `Ratings as shown on Google, Course Report, Trustpilot and SwitchUp on ${date}, with review counts in brackets.`,
    };
}

export function presenceTable(programs, localHead) {
    return { type: "table", head: ["Provider", localHead, "Format"], rows: programs.map((pr) => [pr.short, pr.presence, pr.format]), highlight: [0] };
}

export const NATIONAL = [
    { key: "upgrad", name: "upGrad + IIIT Bangalore, Executive PG Programme in Forward Deployed AI Engineering", duration: "6 months, 120+ hours", fee: "INR 1,45,000 (taxes included)", format: "Online, with 1 mandatory day on the IIIT Bangalore campus", anchor: "2-upgrad-iiit-bangalore-executive-pg-programme-in-forward-deployed-ai-engineering" },
    { key: "scaler", name: "Scaler, AI Forward Deployed Engineer Program", duration: "12 months, 197 live sessions", fee: "INR 3,99,000 (taxes not stated)", format: "Live online sessions, recordings kept", anchor: "3-scaler-ai-forward-deployed-engineer-program" },
    { key: "ik", name: "Interview Kickstart, Forward Deployed AI Engineering Program", duration: "23 weeks, 10 to 12 hours a week", fee: "Not published", format: "Live online classes, recorded", anchor: "4-interview-kickstart-forward-deployed-ai-engineering-program" },
    { key: "guvi", name: "HCL GUVI, Forward Deployed AI Agent Engineering Programme", duration: "About 70 live hours (months not stated)", fee: "INR 1,24,999, or INR 99,999 scholarship fee (taxes not stated)", format: "Live online, with one-to-one mentoring", anchor: "5-hcl-guvi-forward-deployed-ai-agent-engineering-programme" },
    { key: "varsity", name: "Varsity + IIT Delhi CEP, Advanced Certificate in AI Forward Deployed Engineering", duration: "6 months, 145 hours (76 live)", fee: "INR 1,80,000 + GST (INR 2,12,400)", format: "Live online on weekends, optional 2-day immersion at IIT Delhi", anchor: "6-varsity-iit-delhi-cep-advanced-certificate-in-ai-forward-deployed-engineering" },
    { key: "futurense-iitr", name: "Futurense + IIT Roorkee CEC, PG Certificate in Forward Deployed AI Engineering", duration: "3 months, about 85 hours", fee: "INR 49,999 + GST (about INR 59,000)", format: "Online, optional 2-day immersion at IIT Roorkee (about INR 10,000 extra)", anchor: "7-futurense-iit-roorkee-cec-pg-certificate-in-forward-deployed-ai-engineering" },
    { key: "iitm-pravartak", name: "Futurense + IITM Pravartak, Advanced Executive Program in Forward Deployed AI Engineering", duration: "3 to 4 months, about 85 live hours", fee: "INR 49,999 + GST (INR 58,999)", format: "Live online on weekends", anchor: "8-futurense-iitm-pravartak-advanced-executive-program-in-forward-deployed-ai-engineering" },
    { key: "aiiq", name: "AIIQ Labs, Forward Deployed Engineering", duration: "50 live hours over 12 to 16 weeks", fee: "INR 40,500 incl. GST offer (list INR 64,888)", format: "Trainer-led online", anchor: "9-aiiq-labs-forward-deployed-engineering" },
    { key: "adasci", name: "ADaSci, Certified Forward Deployed Engineer (CFDE and CFDE Pro)", duration: "28 self-paced hours, or a 4-week live Pro track", fee: "INR 15,999 (US$164.99); Pro INR 34,999", format: "Self-paced, or a live Pro incubator", anchor: "10-adasci-certified-forward-deployed-engineer-cfde-and-cfde-pro" },
];

/** One H2 + intro + short table of the online programs not reviewed in this city blog, each row linking to its full review in the India blog. */
export function nationalTable(city, exclude = []) {
    const rows = NATIONAL.filter((n) => !exclude.includes(n.key));
    return [
        h2(`Online FDE Programs You Can Join from ${city}`, "Online programs"),
        p(`These ${rows.length} programs are taught online for learners anywhere in India, so they are not reviewed again here. Each name links to its full review (syllabus, placement wording, fee and who it suits) in our ${a(INDIA_BLOG, "India-wide comparison of forward deployed engineer courses")}.`),
        {
            type: "table",
            head: ["Program", "Duration", "Listed fee", "Format"],
            rows: rows.map((n) => [a(`${INDIA_BLOG}#${n.anchor}`, n.name), n.duration, n.fee, n.format]),
            caption: "Facts as listed on each official program page, read 4 Dec 2026. Full reviews are in the India comparison.",
        },
    ];
}

export const SALARY_TABLE = {
    type: "table",
    head: ["Source", "What it measures", "Figure"],
    rows: [
        ["Glassdoor India (Dec 2026)", "Self-reported average base pay, 50 salaries", "About ₹12.6 LPA, base range ₹9-18 LPA"],
        ["levels.fyi India (Dec 2026)", "Median total pay, 15 salaries", "About ₹31.7 LPA"],
        ["TeamLease Digital (2026)", "Entry-level FDEs", "₹18-25 LPA"],
        ["TeamLease Digital (2026)", "Senior FDE roles", "Up to ₹85 LPA or more"],
    ],
};

const GD_INDIA = "https://www.glassdoor.co.in/Salaries/forward-deployed-engineer-salary-SRCH_KO0,25.htm";
const LEVELS_INDIA = "https://www.levels.fyi/t/software-engineer/title/forward-deployed-engineer/locations/india";
export const SALARY_SOURCES = p(`Sources: ${ext(GD_INDIA, "Glassdoor India")} and ${ext(LEVELS_INDIA, "levels.fyi")} (both read 4 Dec 2026), and ${ext(AIM_IT, "Analytics India Magazine, Jul 2026")} (TeamLease Digital). These are India-wide market figures, not course outcomes.`);

/**
 * The 7 criteria, program by program (client, 3 Dec 2026: a scorecard, "we shall be best in it"). No invented
 * numbers: every cell is read off the blog's own tables. Throws unless Learnbay is the only all-Yes row.
 */
export function criteriaTable(programs, head, rows, date) {
    const n = head.length - 1;
    const out = programs.map((pr) => {
        const r = rows[pr.provider];
        if (!r || r.length !== n)
            throw new Error(`fde-blog-kit: no ${n}-criteria row for ${pr.provider}`);
        return [pr.provider, ...r];
    });
    const full = out.filter((r) => r.slice(1).every((c) => c === "Yes")).map((r) => r[0]);
    if (full.length !== 1 || full[0] !== programs[0].provider)
        throw new Error("fde-blog-kit: the criteria table no longer matches the ranking");
    const next = Math.max(...out.slice(1).map((r) => r.slice(1).filter((c) => c === "Yes").length));
    return [
        h3(`How the ${programs.length} Programs Score on the ${n} Criteria`),
        p(`Learnbay is the only program here that fully meets all ${n} criteria. No other program fully meets more than ${next}. Every cell is taken from the side-by-side, syllabus, placement and delivery tables in this article:`),
        { type: "table", head: ["Program", ...head.slice(1)], rows: out, highlight: [0], caption: `Yes: fully met. Partly: some of it. No: none. Not stated: the official page does not say. Read from each official program page on ${date}.` },
    ];
}

export function reviews(programs, heading, ctas) {
    const out = [
        h2(heading, `The ${programs.length} reviews`),
        quick("Each review covers what is in the syllabus, what sets the program apart and what to keep in mind."),
        { type: "chips", label: "Jump to a review", items: programs.map((pr, i) => ({ label: `${i + 1}. ${pr.short}`, href: `#${reviewId(pr)}` })) },
    ];
    const last = programs.length - 1;
    programs.forEach((pr, i) => {
        out.push(h3(pr.title), official(pr.page.href, pr.page.label, pr.page.internal));
        if (i === 0)
            out.push({ type: "takeaways", title: "Why Learnbay ranks #1", items: ctas.takeaways });
        out.push(p(`<strong>What is actually in it.</strong> ${pr.what}`), p(`<strong>The part that differentiates it.</strong> ${pr.diff}`), p(`<strong>Keep in mind.</strong> ${pr.keep}`), {
            type: "spec",
            items: [
                { k: "Best for", v: pr.spec.best },
                { k: "Duration", v: pr.spec.duration },
                { k: "Fee", v: pr.spec.fee },
                { k: "Placement", v: pr.spec.placement },
            ],
        });
        if (i === 0)
            out.push(ctas.afterFirst);
        if (i === 2)
            out.push(ctas.afterThird);
        if (i === 5 && i !== last)
            out.push(ctas.afterSixth);
        if (i === last)
            out.push(ctas.afterLast);
    });
    return out;
}

/* ---------- shared CTA and program blocks ---------- */

export const COMPARE_CTA = {
    type: "demoCta",
    lead: "compare",
    title: "Shortlisted a university-branded FDE program?",
    text: "A counsellor compares it with Learnbay on one call: syllabus, client projects, fees, EMI and placement support, module by module.",
    points: ["Module-by-module comparison", "Fees and EMI side by side", "Placement support compared"],
    cta: "Compare My Shortlist",
};

export const EMI_CTA = {
    type: "demoCta",
    lead: "emi",
    title: "Is the fee deciding your shortlist?",
    text: "Learnbay's FDE program is INR 1,59,000 + 18% GST, with no-cost EMI over 6, 9 or 12 months. Get your exact fee and EMI plan on a quick call.",
    points: ["No-cost EMI", "Full fee breakdown", "Total with GST"],
    cta: "Get My EMI Plan",
};

export const SKILLGAP_CTA = (title) => ({
    type: "skillGapCta",
    title,
    text: "Check your AI skill gap against the FDE role in 10 minutes now, with a short online test.",
    cta: "Check Your AI Skill Gap",
    formLocation: "blog_review_skillgap",
});

export const SYLLABUS_REPORT = {
    type: "report",
    kind: "PDF",
    title: "Get the full Learnbay FDE syllabus",
    text: "The complete module list for the Forward Deployed AI Engineer Program, including the client delivery module, the three specialisations and the industry capstones.",
    cta: "Download syllabus",
};

export const SPECIALISATIONS = {
    type: "ul",
    items: [
        "<strong>Software and SaaS.</strong> In-product copilots, developer agents, support automation and multi-tenant AI.",
        "<strong>Data and Analytics.</strong> Text-to-SQL, conversational BI, semantic layers and data agents.",
        "<strong>Cloud and Enterprise.</strong> Landing zones, legacy modernisation, and private and air-gapped AI.",
    ],
};

export const BACKGROUND_TABLE = {
    type: "table",
    head: ["Where you are now", "What you already have", "What to add first"],
    rows: [
        ["Backend or full-stack engineer", "APIs, services, integration work", "RAG, agents, evaluation, then deployment and cost control"],
        ["Data engineer or analyst", "Pipelines, SQL, messy client data", "LLM engineering, agents, client-facing scoping"],
        ["Cloud, DevOps or SRE", "Deployment, monitoring, security", "LLM applications, retrieval, guardrails"],
        ["Solutions or support engineer", "Client conversations, handover", "Production Python, AI engineering depth, system design"],
        ["Fresher", "Fundamentals only", "Programming and engineering basics first, then an FDE track once you have a job"],
    ],
};

export const FDE_DAY = {
    type: "checklist",
    twoCol: false,
    items: [
        { title: "Scope.", html: "Run discovery with business users and turn a messy problem into a costed AI solution.", cross: false },
        { title: "Build.", html: "Retrieval, agents and integrations against the client's systems and data.", cross: false },
        { title: "Deploy.", html: "Get it past security review, into production, monitored and within budget.", cross: false },
        { title: "Hand over.", html: "Train the client's team, write the runbooks and measure business impact.", cross: false },
    ],
};

export const ROLE_TABLE = {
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
};

export function lineup(programs, discoveryCount) {
    const fees = programs.map((pr) => pr.feeSort).filter((x) => x !== null);
    const lakh = (n) => (n >= 100000 ? `₹${(n / 100000).toFixed(2).replace(/0$/, "")}L` : `₹${Math.round(n / 1000)}K`);
    return {
        type: "lineup",
        pills: [`${programs.length} programs compared`, "Scored on 7 criteria"],
        cards: [
            {
                href: PROGRAM_PAGE,
                cohort: "Live Cohort",
                name: "Forward Deployed AI Engineer",
                certified: "IIT PATNA, IBM & MICROSOFT CERTIFIED",
                meta: "12 MONTHS • LIVE ONLINE",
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
            { value: `${lakh(Math.min(...fees))}-${lakh(Math.max(...fees))}`, label: "Published fee range (INR)" },
            { value: "7", label: "Criteria scored" },
            { value: "7", label: "Skills checked per syllabus" },
            { value: `${discoveryCount} of ${programs.length}`, label: "Teach discovery and handover by name" },
        ],
    };
}

export const VIDEO = {
    type: "video",
    id: "vnizuXA8V08",
    title: "Best Forward Deployed Engineer Courses in India 2026 | FDE Course Ranked Honestly",
    caption: "Learnbay's look at FDE courses in India, and who each one is not for.",
};

/* ---------- assembly ---------- */

/** minutes to read the prose (headings, paragraphs, lists, notes, checklists), at 238 words a minute (as the AI blog) */
const PROSE = new Set(["h2", "h3", "p", "ul", "ol", "note", "checklist", "verdict", "callout"]);
export function readTime(bs) {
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

export function itemList(url, name, programs) {
    return {
        "@type": "ItemList",
        "@id": `${url}#ranking`,
        name,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        numberOfItems: programs.length,
        itemListElement: programs.map((pr, i) => ({ "@type": "ListItem", position: i + 1, name: `${pr.provider}: ${pr.program}`, url: `${url}#${reviewId(pr)}` })),
    };
}

export const AUTHOR = {
    name: "Sonalisha Mohanty",
    url: "/blogs/author/sonalisha-mohanty",
    initials: "SM",
    jobTitle: "Senior Content Writer",
    bio: "Writes Learnbay’s long-form course comparisons, reading published syllabi module by module against what hiring managers actually test for.",
    photo: `${ASSET}/images/authors/sonalisha-mohanty.webp`,
};

export const REVIEWER = {
    name: "Ravi Pradhan",
    jobTitle: "AI Expert",
    bio: "Worked in investment banking at Credit Suisse and Barclays, automating workflows, before moving into analytics, machine learning, NLP and generative AI.",
    initials: "RP",
    photo: `${ASSET}/images/authors/ravi-pradhan.webp`,
    sameAs: ["https://www.linkedin.com/in/ravipradhan01/"],
    url: "https://www.linkedin.com/in/ravipradhan01/",
};

export function buildFdeBlog(b) {
    const { body, links, panel, faq, compared, ...rest } = b;
    return {
        ...rest,
        layout: "v2",
        readTime: readTime(body),
        author: AUTHOR,
        reviewer: REVIEWER,
        program: {
            source: "live-card",
            label: "LEARNBAY PROGRAM",
            title: "Forward Deployed AI Engineer Program",
            meta: "12 months · 400+ live hours · IIT Patna, IBM and Microsoft certified · ₹1,59,000 + GST",
            cta: "Explore the program",
            href: PROGRAM_PAGE,
        },
        bodyProgramLinks: [{ href: PROGRAM_PAGE, count: 4 }],
        liveLdTypes: [],
        next: null,
        blocks: addInterlinks(body, links, panel),
        leads: {
            program: "Forward Deployed AI Engineer Program",
            compared,
            emiLead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan over 6, 9 or 12 months.",
            roi: {
                submit: "Get My FDE Salary & ROI",
                intent: "fde-salary-roi",
                formLocation: "blog_fde_roi",
                doneBody: "A counsellor will call {phone} on WhatsApp shortly with the FDE salary band for your experience and the course ROI.",
                title: "Get your FDE salary band & course ROI",
            },
            // live online only outside Bangalore (client, 4 Dec 2026): no Online / Offline toggle on the demo forms
            noMode: 1,
        },
        faq: { heading: faq.heading, live: null, id: "faqs", items: faq.items, source: "written for this article, 4 Dec 2026", toc: "FAQs" },
    };
}
