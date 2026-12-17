import { depthGrid, readinessCharts } from "./fde-depth";
import { teachingTime } from "./fde-hours";
import { AIM_IT, AIM_POSTINGS, CO_LAB, INDIA_BLOG, LEARNBAY, NATIONAL, PROGRAM_PAGE, VARSITY, a, buildFdeBlog, criteriaTable, ext, h2, h3, itemList, lineup, nationalTable, numbered, p, quick, reviewId, slug, } from "./fde-blog-kit";
import { FDE_DELHI_BLOG_LINKS, FDE_DELHI_BLOG_PANEL } from "./fde-delhi-blog-links";
import { ASSET } from "@/v3/lib/asset";
const OWN = (p) => (/^https?:/.test(ASSET) ? `${ASSET}${p}` : `https://www.learnbay.co${ASSET}${p}`);
/**
 * /blogs/best-forward-deployed-engineer-courses-in-delhi (new, 4 Dec 2026). The Delhi NCR edition of the Bangalore FDE
 * blog (pilot/bangalore-fde-blog.ts): same template, section order, CTA and card blocks and 7-criteria scorecard,
 * written fresh for Delhi, Noida and Gurugram. The review prose (what / diff / keep / best) is written for this blog
 * and overrides the kit's wording; every fact in it comes from the kit's program factories.
 *
 * Uniqueness pass (client, 7 Dec 2026): every kit-originated text this page shows is now its own. Each program's
 * table-facing fields (duration, fee, total, format, cert, placement, grid, rating, spec) are reworded with rw(),
 * facts unchanged; the tables are built here (own columns, order and captions; the fee sort stays lowest to highest);
 * the kit's constant blocks (background, role, FDE stages, specialisations, syllabus PDF, CTAs, video caption) are
 * local blocks saying the same thing; and the review labels, scorecard text and line-up card copy are this blog's.
 *
 * Keyword split (no cannibalisation): this blog owns "best FDE / forward deployed engineer courses in Delhi" (research
 * intent, a comparison). The city page (CITY) owns "forward deployed engineer course / FDE course / FDE training in
 * Delhi" (enrol intent) and the India blog owns the India comparison. This page links to the city page with
 * Delhi-specific anchors no other blog uses, and uses its exact keyword as an anchor once.
 *
 * Delhi facts: Learnbay is live online here, with optional classroom labs and counselling visits at the Noida Sector 3
 * centre (client, 8 Dec 2026, replacing the 4 Dec "counselling only" rule); no metro distance is given (not verified for building D13).
 * Learnbay and Varsity + IIT Delhi CEP facts come from the kit (official pages, read 3 Dec and re-checked 4 Dec 2026);
 * market and salary figures from the sources named beside them, all read 4 Dec 2026.
 *
 * Local-first rework (client, 8 Dec 2026, against doorway risk): the full reviews are Learnbay, the two IIT Delhi CEP
 * certificates (the FDE one stays a full review because of its optional Hauz Khas immersion) and the five NCR
 * institutes whose FDE page names an NCR centre (official pages and Google listings re-checked 8 Dec 2026). The other
 * national online programs moved to one short table (kit nationalTable) linking to their reviews in the India blog.
 * No batch numbers or cohort dates are shown (client rule).
 */
export const FDE_DELHI_BLOG_SLUG = "best-forward-deployed-engineer-courses-in-delhi";
const URL = `https://www.learnbay.co/blogs/${FDE_DELHI_BLOG_SLUG}`;
const CITY = "/artificial-intelligence/forward-deployed-engineer-course-in-delhi";
const AI_BLOG = "/blogs/best-ai-courses-in-delhi";
const AI_CITY = "/datascience/delhi/artificial-intelligence-ai-course-training-delhi";
const COVER = `${ASSET}/images/blog/best-fde-courses-delhi-cover-1200.webp`;
const DATE = "4 December 2026";
/** tables built from PROGRAMS: Learnbay and Varsity facts read 4 Dec, the NCR institutes and IIT Delhi re-checked 8 Dec */
const READ = "4 December 2026 (IIT Delhi and the NCR institutes re-checked on 8 December 2026)";
/* ---------- sources, each read on 4 Dec 2026 ---------- */
// Business Today, 18 Feb 2026, citing CBRE (64,500+ Naukri listings): Delhi-NCR 24.8% of India's AI job listings
const CBRE_AI_JOBS = "https://www.businesstoday.in/amp/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18";
// CXOToday, 3 Aug 2026, citing CIEL HR (52 hiring organisations): Delhi-NCR 2nd for FDE demand; demand up 130%;
// early-stage FDE roles INR 35-45 lakh
const CXO_CIEL = "https://cxotoday.com/ai/ai-boom-fuels-130-surge-in-demand-for-forward-deployed-engineers-ciel-hr/";
// CXOToday, 4 Nov 2026, citing FDE Academy's talent study: Delhi NCR 13% of India's FDE talent
const CXO_TALENT = "https://cxotoday.com/media-coverage/bengaluru-leads-while-hyderabad-emerges-as-a-growing-fde-hub-study-by-fde-academy/";
// OpenAI, 18 Feb 2026: "existing presence in New Delhi"
const OPENAI_INDIA = "https://openai.com/index/openai-for-india/";
// OpenAI careers, Applied AI Engineer (Delhi): lists forward-deployed engineering as a fitting background
const OPENAI_AAIE = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// The Week (PTI), 21 Jul 2025, citing Vestian: Delhi-NCR houses 272 GCCs
const GCC_NCR = "https://www.theweek.in/wire-updates/business/2025/07/21/dcm52-biz-realty-gcc.html";
// Naukri search "forward deployed engineer", 4 Dec 2026: 896 results in India, 87 with the Delhi/NCR filter
// (keyword match, includes some unrelated roles); HCLTech FDSE listing, Noida/Pune/Bengaluru, 25-35 LPA
const NAUKRI = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Live NCR FDE roles on 4 Dec 2026
const MONGODB_FDE = "/images/job-posts/mongodb-careers-job-gh-jid.webp";
const GLOBALLOGIC_FDE = "/images/job-posts/globallogic-careers-forward-deployed-engineer-irc300053.webp";
const SQUADSTACK_FDE = "/images/job-posts/squadrun-careers-jobdetails-33348.webp";
const SPYNE_FDE = "/images/job-posts/jobs-companies-spyne-2-jobs-manager-forward-deployed-engineer.webp";
// Salary sources
const SALARYCOM_DEL = "https://www.salary.com/research/in/forward-deployed-engineer-salary/new-delhi";
const GLASSDOOR_IN = "https://www.glassdoor.co.in/Salaries/forward-deployed-engineer-salary-SRCH_KO0,25.htm";
const AMBITIONBOX = "https://www.ambitionbox.com/profile/forward-deployed-software-engineer-salary";
const LEVELS_IN = "https://www.levels.fyi/t/software-engineer/title/forward-deployed-engineer/locations/india";
const MASAI_FDE = "https://www.masaischool.com/program/iit-roorkee/fde";
// pages that rank for Delhi but teach elsewhere, or no FDE page found (research, 8 Dec 2026)
const NOVELVISTA_FDE = "https://www.novelvista.com/forward-deployed-engineer-course";
const DIGI360_DELHI = "https://360digitmg.com/india/delhi/forward-deployed-engineer-course";
const COREAI_FDE = "https://schoolofcoreai.com/courses/forward-deployed-engineer-course";
const NARESHIT_FDE = "https://nareshit.com/courses/forward-deployed-engineer-training";
const XEBIA_FDE = "https://xebia.com/artificial-intelligence/forward-deployed-engineering/training/";
const CODINGNINJAS_FDE = "https://www.codingninjas.com/programs/forward-deployed-engineering-iit-mandi-advanced-certification";
/** this blog's wording of one program: review prose plus every field the tables print */
const rw = (pr, r, f) => ({
    ...pr,
    ...f,
    what: r.what,
    diff: r.diff,
    keep: r.keep,
    spec: { ...f.spec, best: r.best },
});
const LB_LOCAL = "Delhi NCR learners take every class live online, so nobody in Dwarka, Gurugram or Noida has to cross the region to attend; optional classroom labs for project sessions, and counselling visits, are at the centre in Noida Sector 3.";
/** AIIQ Labs is in the national table; its Delhi note stays as a sentence under it (read 4 Dec 2026) */
const AIIQ_LOCAL = "For individuals the course is online; onsite delivery exists only for corporate teams, in Pune and Bangalore.";
const IITD_GENAI = {
    title: "IIT Delhi CEP + Varsity: Advanced Certificate in Generative and Agentic AI with a Specialization in FDE",
    short: "IIT Delhi CEP Gen AI + FDE",
    program: "Advanced Certificate in Generative & Agentic AI with a Specialization in FDE",
    provider: "IIT Delhi CEP, Electrical Engineering + Varsity",
    page: { href: "https://cepqip.iitd.ac.in/post/program/advanced-certificate-in-generative-agentic-ai-with-a-specialization-in-fde-batch-4", label: "cepqip.iitd.ac.in" },
    duration: "Six months; 100+ live hours, 15 modules",
    fee: "INR 1,69,000, GST at 18% extra",
    total: "INR 1,99,420 once GST is added (application fee extra)",
    feeSort: 169000,
    classroom: "No; live online, with an optional campus immersion at IIT Delhi",
    presence: "An optional campus immersion at IIT Delhi's Hauz Khas campus, with travel and stay paid by the learner; all classes live online",
    format: "Live online on Sundays (10 AM to 1 PM), plus an optional campus immersion",
    cert: "E-certificate from CEP, IIT Delhi (60% marks and 80% attendance to complete)",
    placement: "Not stated on the page",
    placementCalled: "Not stated",
    placementWhat: "The program page gives no placement or career support details",
    grid: [
        "Yes. Augmented LLM module, plus a sprint on RAG over client data",
        "Yes. LangGraph, MCP and A2A",
        "Yes. Pretraining, fine-tuning and preference tuning",
        "Yes. Evals, tracing and a ship-and-monitor sprint",
        "Yes. Guardrails, injection defence, responsible LLMs",
        "Not stated",
        "Yes. A client discovery sprint and a handover sprint",
    ],
    rating: "None independent that we could find",
    what: "The core is the model side of generative AI, spread over 15 modules: maths for AI, NLP, neural language models and transformers, pretraining and fine-tuning, instruction and preference tuning, RAG with tool augmentation, vision, small language models, responsible LLMs and agentic AI. The FDE specialisation sits on top as a six-sprint FDE Studio: the role itself, client discovery, production prompting, RAG on a client's data, wiring AI into client systems, and a closing sprint to ship, monitor and hand over. Six hands-on builds run from a neural network to a combined RAG and agentic pipeline, and elective domain missions cover healthcare, fintech and edtech.",
    diff: "Professor Tanmoy Chakraborty (Electrical Engineering and the Yardi School of AI, IIT Delhi) coordinates it. Of the two IIT Delhi certificates, this one goes further into model internals and fine-tuning, and it is one of only two syllabi here, with Learnbay's, that name A2A. FDE is a specialisation layer rather than the whole program.",
    keep: "The page says nothing about placement or career support. Teaching is live online on Sunday mornings, and the campus immersion is optional, with travel and stay paid by the learner. Completion needs 80% attendance and 60% marks. System design is not named, and the FDE sprints refer to module numbers that do not match the module list, so the brochure is the place to confirm the structure. A non-refundable INR 1,000 application fee sits outside the program fee.",
    spec: {
        best: "Engineers who want GenAI model depth, an FDE specialisation and a CEP, IIT Delhi certificate",
        duration: "Six months, 100+ live hours",
        fee: "INR 1,69,000 + 18% GST, or INR 1,99,420 in total",
        placement: "Not stated on the page",
    },
};
const NEURAPATH = {
    title: "NeuraPath Academy: Forward Deployed Engineering with Applied AI, Noida Sector 4",
    short: "NeuraPath Academy",
    program: "Forward Deployed Engineering with Applied AI",
    provider: "NeuraPath Academy",
    page: { href: "https://neurapath.in/courses/fde", label: "neurapath.in" },
    duration: "Six months (26 weeks); 156 live hours",
    fee: "Not published (shared on application; 18% GST added)",
    total: "Not published",
    feeSort: null,
    classroom: "Optional classroom labs in Noida Sector 4; core classes live online",
    presence: "A-3, Block A, Sector 4, Noida: optional in-person labs alongside the live online weekend class",
    format: "Live online on Saturdays and Sundays, recorded, with optional labs in Noida; 15 to 20 learners per class",
    cert: "Not described on the page",
    placement: "Assured interviews and an internship, for eligible learners",
    placementCalled: "Assured job interviews through our hiring network, plus a post-course internship",
    placementWhat: "Interviews through the academy's hiring network and an internship after the course, both for learners who meet the attendance and capstone criteria; the page says employers make the final decision",
    grid: [
        "Yes. Retrieval weeks, with a retrieval benchmark",
        "Yes. Agent patterns, MCP and secure tools",
        "Not stated",
        "Yes. CI/CD, Kubernetes, IaC, observability",
        "Yes. AI security, governance, release gates",
        "Yes. Taught in weeks 10 to 12",
        "Yes. Discovery, then a build-to-handover phase",
    ],
    rating: "Google 4.9 (39 reviews)",
    what: "Seven phases across 26 weeks of three-hour weekend sessions. Engineering foundations come first (Python, Git, Linux), then data, SQL and APIs, then production engineering with system design. Discovery is taught next to LLM fundamentals and retrieval; agents follow, with MCP and TypeScript; then evaluation, security and operations on Kubernetes. The final phase runs from build to handover with customer enablement, and the capstone ends in an oral defence. Seven projects grow from a Python command-line tool to a Kubernetes release review pack and an end-to-end capstone that includes a customer workshop.",
    diff: "Its week plan names discovery, MCP, system design and a handover phase in the order an engagement runs, so the client half is spelled out rather than implied. The lead instructor, Ishaan Sharma, is named as leading the agentic AI and MCP modules, and the page says online and lab learners sit in the same class.",
    keep: "No fee is published; the page says fees are shared on application or WhatsApp, with 18% GST added. The Noida option is optional lab time inside the live online class, not a separate classroom batch. Fine-tuning is not listed and the certificate is not described. The assured interviews and internship apply only to learners who meet the attendance and capstone criteria.",
    spec: {
        best: "Learners near Noida who want weekend FDE classes with an in-person lab option",
        duration: "26 weeks, 156 live hours",
        fee: "Not published (18% GST added)",
        placement: "Assured interviews and an internship for eligible learners, per the page",
    },
};
const UNCODEMY = {
    title: "Uncodemy: AI Forward Deployed Engineer Training Course, Laxmi Nagar and Noida Sector 1",
    short: "Uncodemy",
    program: "AI Forward Deployed Engineer Training Course in Delhi",
    provider: "Uncodemy",
    page: { href: "https://uncodemy.com/course/ai-forward-deployed-engineer-training-course-in-delhi", label: "uncodemy.com" },
    duration: "Five to six months; 177 hours, 13 modules",
    fee: "INR 19,500, GST at 18% extra",
    total: "INR 23,010 all-inclusive, per the page",
    feeSort: 19500,
    classroom: "Yes, Laxmi Nagar and Noida Sector 1, plus live online",
    presence: "Laxmi Nagar (Maa Katyayni Complex, Madhuban Road) and Noida (Udhyog Marg, Sector 1); live online for Gurugram, Ghaziabad and Faridabad learners",
    format: "Classroom or live online, on weekdays or weekends",
    cert: "Uncodemy's own certificate, verifiable online (not a vendor credential)",
    placement: "Career and placement assistance, no guarantee",
    placementCalled: "Dedicated Career & Placement Assistance",
    placementWhat: "Resume and LinkedIn help, mock interviews, interview preparation, portfolio review and shared openings; the page says career support is not a guarantee of employment",
    grid: [
        "Yes. A 15-hour RAG module",
        "Yes. Agents, tool calling and MCP",
        "Not stated",
        "Yes. Evals and observability; Docker, CI/CD",
        "Yes. Guardrails and data privacy",
        "Partly. Solution architecture only",
        "Partly. Customer discovery; handover not named",
    ],
    rating: "Google 4.6 (539 reviews, Noida Sector 1); Google 5.0 (2, Laxmi Nagar)",
    what: "Thirteen modules over 177 hours. The opening stretch covers the FDE role and enterprise AI, then Python, SQL, Git and APIs, then LLMs and prompt engineering. The middle builds enterprise data pipelines, RAG over company knowledge, agents with tool calling and MCP, and AI app development. Later modules take in evaluation and observability, AI security, guardrails and data privacy, cloud deployment with Docker and CI/CD, and one module on customer discovery, solution architecture and AI consulting. A 25-hour capstone combines a RAG pipeline with an AI agent, deploys it with CI/CD and ends in a presentation and defence.",
    diff: "It has the lowest published fee among the programs here with a classroom in the region, and it names two centres, Laxmi Nagar in East Delhi and Sector 1 in Noida, with weekday and weekend timings. Named FDE trainers appear on the page, Irshad Khan among them.",
    keep: "The page shows 4.7/5 on Google from 500+ reviews; the individual Google listings read 4.6 from 539 reviews in Noida and 5.0 from 2 in Laxmi Nagar. Fine-tuning and system design are not modules, and handover is not named in the consulting module. The certificate is Uncodemy's own, the page says career support does not guarantee a job, and course-specific placement records are not yet published.",
    spec: {
        best: "Learners in East Delhi or Noida who want classroom FDE sessions at a low published fee",
        duration: "Five to six months, 177 hours",
        fee: "INR 19,500 + 18% GST (INR 23,010)",
        placement: "Career and placement assistance, no guarantee",
    },
};
const CODING_BLOCKS = {
    title: "Coding Blocks: AI Forward Deployed Engineer, Netaji Subhash Place and Noida",
    short: "Coding Blocks",
    program: "AI Forward Deployed Engineer",
    provider: "Coding Blocks",
    page: { href: "https://www.codingblocks.com/courses/ai-forward-deployed-engineer.html", label: "codingblocks.com" },
    duration: "Six to eight months; 76 modules (hours not stated)",
    fee: "Not published",
    total: "Not published",
    feeSort: null,
    classroom: "Offered at Netaji Subhash Place and Noida; no FDE classroom batch listed",
    presence: "PP Tower, Netaji Subhash Place, Pitampura, and A-73, Sector 2, Noida; the FDE page lists no classroom batch at either centre",
    format: "Classroom or live online, with weekday and weekend options",
    cert: "Coding Blocks certificate of completion (criteria confirmed by an advisor)",
    placement: "Not stated on the course page",
    placementCalled: "Not stated on the course page (a Google listing post mentions 100% placement assistance)",
    placementWhat: "No placement wording on the course page; mock interview inclusions are discussed with an advisor, and the page links to Hiring Blocks",
    grid: [
        "Yes. RAG modules and an enterprise RAG chatbot",
        "Partly. One agents module; MCP only in the takeaways",
        "Yes. An LLM fine-tuning module",
        "Yes. A DevOps and cloud track, with monitoring",
        "Partly. Backend security; guardrails only in the takeaways",
        "Yes. A high-level and low-level design module",
        "Partly. Discovery in the takeaways; no handover module",
    ],
    rating: "Google 4.7 (1,198 reviews, Netaji Subhash Place); Google 4.7 (969, Noida)",
    what: "Four tracks. Backend engineering covers JavaScript, Node.js, databases, Docker and high-level and low-level system design. Generative AI covers transformers, LLMs, fine-tuning, RAG, LangChain and agents. DevOps and cloud covers AWS, Kubernetes, CI/CD and monitoring with CloudWatch, Prometheus and Grafana. Six industry projects follow, among them a document Q&A assistant, a workflow automation agent, an LLM evaluation harness and a capstone that deploys a solution end to end for a client.",
    diff: "It is the only FDE course found with a centre in North Delhi (Netaji Subhash Place) as well as one in Noida, and it runs a full backend and DevOps track next to the generative AI modules, so the engineering base is broad.",
    keep: "No fee is published, and the FDE page lists no classroom batch at either centre; it calls the syllabus a suggested curriculum to confirm with an advisor. MCP, guardrails and customer discovery appear in the takeaway list rather than as modules, and there is no handover module. Mentors are not named. The page's statement that Coding Blocks learners have cracked packages above ₹30 LPA is the institute's own claim.",
    spec: {
        best: "Learners in North or West Delhi or Noida who want a long, engineering-heavy FDE track",
        duration: "Six to eight months",
        fee: "Not published",
        placement: "Not stated on the course page",
    },
};
const ANALYTIXLABS = {
    title: "AnalytixLabs: Forward Deployed Engineer Course, Taught Online (Centres in Gurugram and Noida)",
    short: "AnalytixLabs",
    program: "Forward Deployed Engineer Course (Advanced Certification in AI Forward Deployed Engineering)",
    provider: "AnalytixLabs",
    page: { href: "https://www.analytixlabs.co.in/forward-deployed-engineer-course/", label: "analytixlabs.co.in" },
    duration: "1.5 months; 72 hours over 12 classes",
    fee: "INR 20,000 + taxes live online; INR 15,000 + taxes blended",
    total: "Unclear: a banner says taxes included, the fee section says plus taxes",
    feeSort: 15000,
    classroom: "No; the FDE course is taught online (centres in Gurugram and Noida)",
    presence: "Centres in Sector 44, Gurugram (near HUDA City metro) and Sector 2, Noida; this FDE course runs online or blended, with no classroom batch",
    format: "Interactive live online, or blended eLearning",
    cert: "Advanced Certification in AI Forward Deployed Engineering, from AnalytixLabs",
    placement: "Dedicated Placement Support, per the page",
    placementCalled: "Dedicated Placement Support",
    placementWhat: "Resume building and profile review, mock interviews with one-to-one feedback, interview preparation and a placement readiness program; no placement outcome is stated for this course",
    grid: [
        "Partly. HIPAA-aware RAG design in one class",
        "Partly. Agents in a decision framework; MCP not named",
        "Partly. Only as a design choice",
        "Partly. Agent observability; capstone deployment",
        "Not stated",
        "Yes. Architecture and solution design classes",
        "Partly. Discovery sessions; handover not listed",
    ],
    rating: "Google 4.7 (736 reviews, Gurugram); Google 4.5 (199, Noida)",
    what: "Twelve classes on the delivery side of the role: the FDE job, architecture for a named customer and solution design documents, integration patterns and messaging adapters, compliance in fintech and other regulated sectors, troubleshooting and incident response, and executive demo craft. Retrieval, agents and fine-tuning come up inside one class on choosing between RAG, an agent, fine-tuning or a rules engine. The last two classes are a capstone build sprint, then hardening, a demo and a live defence before a panel of subject-matter experts.",
    diff: "It is a short course on delivery skills rather than a full AI build curriculum: architecture, solution documents, integration and client-facing demos each get whole classes. The institute has Google-listed centres in Gurugram and Noida, though this course itself is taught online or blended.",
    keep: "No classroom batch is listed for the FDE course even though the centres exist. The page states the fee as plus taxes in one place and as inclusive of taxes in another. MCP and AI security are not part of the syllabus, and retrieval, agents and fine-tuning are covered as design choices rather than built out module by module.",
    spec: {
        best: "Engineers who already build with LLMs and want a short course on FDE delivery and client communication",
        duration: "1.5 months, 72 hours",
        fee: "INR 15,000 to INR 20,000 + taxes, by mode",
        placement: "Dedicated Placement Support, per the page",
    },
};
const NOBLEPROG = {
    title: "NobleProg: AI Forward Deployed Engineer Workshop, Gurgaon DLF Phase IV",
    short: "NobleProg",
    program: "AI Forward Deployed Engineer: Scoping, Building and Shipping Production AI Systems",
    provider: "NobleProg India",
    page: { href: "https://www.nobleprog.in/cc/fdeai", label: "nobleprog.in" },
    duration: "28 hours, instructor-led",
    fee: "INR 3,37,322 online / INR 3,45,722 classroom, per participant",
    total: "Taxes not stated",
    feeSort: 337322,
    classroom: "Yes, a session in DLF Phase IV, Gurgaon; open courses need 5+ participants",
    presence: "Classroom session listed in DLF Phase IV, Gurgaon (no street address on the page); also run online or at company premises. Its Google listing is in Raj Nagar, Ghaziabad",
    format: "Live instructor-led, online or classroom, with a hands-on lab",
    cert: "Not stated",
    placement: "None stated",
    placementCalled: "Not stated",
    placementWhat: "None stated; this is a corporate training course with no career services listed",
    grid: [
        "Yes. Retrieval and knowledge grounding",
        "Yes. Agents, tools and MCP integration",
        "No. Left out on purpose",
        "Yes. In client infrastructure, with observability",
        "Yes. Guardrails and human oversight",
        "Partly. Model selection, deployment architecture",
        "Yes. Discovery to a reusable capability",
    ],
    rating: "Google 4.7 (15 reviews, Ghaziabad listing)",
    what: "A 28-hour short course for engineers already working with LLM APIs. It covers problem definition and acceptance criteria, discovery in complex enterprises, model selection and context engineering, retrieval and knowledge grounding, agents and tools, MCP and enterprise integration, evaluation, guardrails with human oversight, deployment inside the client's infrastructure, observability with cost and token economics, and adoption and change management. Model training and fine-tuning research are explicitly out of scope.",
    diff: "It is the only listing found with a scheduled FDE classroom session in Gurugram, and it treats the job purely as delivery inside a client's estate, closing on how one engagement becomes a capability the client can reuse.",
    keep: "This is corporate training priced per participant, not a career program: no certificate, placement or job support is stated, and taxes are not mentioned. Open sessions run only with 5 or more participants, the Gurgaon venue has no street address on the page, and NobleProg's course page and category page do not list the same Gurgaon session.",
    spec: {
        best: "Engineering teams, or engineers with employer sponsorship, wanting a short in-person FDE workshop in Gurugram",
        duration: "28 hours",
        fee: "INR 3,37,322 online / INR 3,45,722 classroom, per participant",
        placement: "None stated",
    },
};
const PROGRAMS = numbered([
    rw(LEARNBAY({ classroom: "Optional classroom labs at Noida Sector 3 (project sessions); coursework live online", presence: "Noida Sector 3 centre: optional classroom labs and counselling visits; all coursework live online" }, LB_LOCAL), {
        what: "Twelve modules are spread over four terms and 12 months, and all 400+ instructor-led hours are live. A Demo Day capstone ends the year; a Python bridge and an optional DSA track sit beside the core. Module one introduces the FDE job through no-code scoping of GenAI use cases. The engineering base follows (Git, FastAPI, SQL and NoSQL, auth and integration patterns), then full-stack builds with Next.js, React and TypeScript under a testing pyramid. LLM engineering uses Azure OpenAI and covers LoRA and QLoRA fine-tuning; enterprise RAG respects permissions and is measured with RAG evaluation; the agent module takes in CrewAI, AutoGen and LangGraph, the MCP, ACP and A2A protocols, voice and AWS Bedrock. The production stretch covers Kubernetes, Terraform, GitOps, LLMOps, AIOps and cloud, gives disaster recovery, reliability, testing and security a module of their own, and does the same for AI system design and enterprise architecture. A complete FDE client delivery module (discovery and scoping, prototypes within days, delivery in the client's environment, handover) then leads into one of three specialisations: Cloud and Enterprise, Software and SaaS, or Data and Analytics.",
        diff: `Think of each project as a mini client contract: one named need, one deliverable, one toolset. Over four terms that adds up to 80+ guided projects, 8 of them capstone and client-scenario projects, 350+ hours of project work per learner and a capstone set in any of 5 industries. The client side is examined, not just described. In the Client Pilot project, stakeholder discovery is yours to lead and the SOW yours to write; a prototype goes in front of the stakeholders 48 hours on, and you leave SLAs and runbooks behind. Demo Day marks the capstone for business outcome, the demo itself, security and reliability, client handling and engineering quality. A 3-year Flexi Pass, Bring Your Own Project and AI Co-Lab startup work round it off. ${LB_LOCAL}`,
        keep: "The entry bar is a current IT job with hands-on coding; nobody expects prior AI or ML. Coming from Go, C#, JavaScript or Java? A Python bridge runs 4 weeks. Classes sit on weekday evenings or weekends so a full-time job stays intact, and the Flexi Pass stretches access to 3 years if one year is not enough.",
        best: "IT professionals who code every day, from backend, full-stack and software roles to data, cloud and platform engineering",
    }, {
        duration: "Twelve months; 400+ hours, all live",
        fee: "INR 1,59,000, GST at 18% extra",
        total: "INR 1,87,620 once GST is added",
        format: "Live online, timed for working engineers (weekday evenings or weekends)",
        cert: "IIT Patna, plus IBM (GenAI) and Microsoft (Azure AI) certificates and an AI Co-Lab project certificate",
        placement: "Dedicated placement cell, with assured interviews across 350+ hiring partners",
        placementCalled: "Dedicated placement cell",
        placementWhat: "Dedicated placement cell with assured job interviews through Learnbay's hiring network. Referrals are unlimited across 350+ hiring partners; 5+ mock interviews cover technical, system design and client-simulation rounds; the AI Resume Lab produces an ATS-ready resume; 3 years of Career Desk access",
        grid: [
            "Yes. Its own module, with RAG evaluation graded",
            "Yes. A2A, ACP and MCP all taught",
            "Yes. QLoRA and LoRA",
            "Yes. Kubernetes, with LLMOps and AIOps",
            "Yes. Its own module; red-teaming, DR",
            "Yes. Its own module",
            "Yes. Its own module; ends in a handover package",
        ],
        rating: "Google 4.7 (2,599 reviews); Course Report 4.5 (165); SwitchUp 4.69 (101)",
        spec: {
            duration: "Twelve months of study, 400+ hours of it live",
            fee: "INR 1,59,000 + 18% GST; zero-cost EMI plans run 6, 9 or 12 months",
            placement: "Dedicated placement cell with assured job interviews, referrals to 350+ hiring partners without a cap, 5+ mock interviews, Career Desk for 3 years",
        },
    }),
    rw(VARSITY({ classroom: "No; an optional 2-day immersion at IIT Delhi", presence: "An optional 2-day immersion at IIT Delhi's Hauz Khas campus, with travel and stay paid by the learner" }), {
        what: "Across 24 weeks you put in 145 hours: 31 on capstone and lab work, 38 on reading and self-paced replays, and 76 in live lectures held at weekends. The content moves through four phases. The first is prompting, evaluation, production Python, discovery and AI foundations. The second gives RAG architecture two units and adds agentic systems, observability and LLM evaluation, and rapid prototyping with customers in mind. The third covers enterprise integration, latency and cost, fine-tuning, production deployment, responsible AI and security, and solution design. The fourth is about demo craft, product sense and playbooks for particular verticals.",
        diff: "What you build is what gets graded: four mini-capstones and then a final one, defended live before a panel of subject-matter experts. IIT Delhi's Continuing Education Programme awards the certificate itself, and it is the one Delhi NCR program found whose title is the FDE role and whose issuing institute is in Delhi; the optional immersion is held at the Hauz Khas campus.",
        keep: "There is no placement assistance: CEP, IIT Delhi puts that on record. Just 76 of the 145 hours are live, in sessions from 10 AM to 3:30 PM on Saturdays and 10 AM to 1 PM on Sundays. A2A and handover never appear by name, and system design shows up only as solution design. The immersion's travel and stay costs fall on you.",
        best: "AI builders who value an IIT credential and are ready to manage their own job search",
    }, {
        duration: "Six months: 145 hours, 76 live",
        fee: "INR 1,80,000, GST at 18% extra",
        total: "INR 2,12,400 once GST is added",
        format: "Weekends only, live online",
        cert: "Issued by CEP, IIT Delhi",
        placement: "None from IIT Delhi; role-readiness help comes from Varsity",
        placementCalled: "None, per CEP, IIT Delhi",
        placementWhat: "Only Varsity's separate role-readiness layer: a job digest sourced from Varsity's hiring partners, plus resume reviews and AI mock interviews",
        grid: [
            "Yes. Spread over two units",
            "Yes. MCP covered",
            "Yes. A single unit",
            "Yes. Deployment plus observability",
            "Security, with responsible AI",
            "Only as solution design",
            "Discovery only; handover not named",
        ],
        rating: "None independent that we could find",
        spec: {
            duration: "Six months; 76 of the 145 hours are live",
            fee: "INR 1,80,000 + 18% GST, or INR 2,12,400 in total",
            placement: "IIT Delhi provides none; Varsity offers a role-readiness layer",
        },
    }),
    IITD_GENAI,
    NEURAPATH,
    UNCODEMY,
    CODING_BLOCKS,
    ANALYTIXLABS,
    NOBLEPROG,
]);
const N = PROGRAMS.length;
const LB = PROGRAMS[0];
const IITD = PROGRAMS[1];
const UNCODEMY_R = PROGRAMS[4];
const LOCAL_HEAD = "Delhi NCR classroom";
// both discovery and handover named in the syllabus: Learnbay, IIT Delhi Gen AI + FDE, NeuraPath, NobleProg
const DISCOVERY = 4;
/** the national online programs in the table (Varsity is reviewed above, for its Hauz Khas immersion) */
const NAT_EXCLUDE = ["varsity"];
const NAT = NATIONAL.filter((n) => !NAT_EXCLUDE.includes(n.key)).length;
/* ---------- headings used by the jump links and facts, so an id can't drift from its heading ---------- */
const H_SIDE = `Best FDE Courses in Delhi NCR, 2027: All ${N} Programs Side by Side`;
const H_READY = "Fee Against Job Readiness: The Delhi NCR Programs Plotted";
const H_SYLLABUS = "Syllabus Check: Who Teaches the Build, the Deployment and the Client Half";
const H_PLACEMENT = "Best FDE Courses in Delhi with Placement Support: Reading the Fine Print";
const H_MARKET = "Delhi NCR's FDE Job Market in 2027: Demand, Employers and Openings";
const H_METHOD = "How We Ranked the Delhi FDE Courses: Method and Scorecard";
const H_SALARY = "FDE Pay in Delhi NCR: Six Salary Sources Compared";
const H_PRESENCE = "Online, Campus or Centre: How FDE Learners in Delhi NCR Study";
const id = (t) => `#${slug(t)}`;
/* ---------- this blog's tables, built from PROGRAMS (own columns, order and captions) ---------- */
const sideBySideTable = {
    type: "table",
    head: ["#", "Provider", "Program", LOCAL_HEAD, "Length", "Listed fee", "Job support", "Certificate"],
    rows: PROGRAMS.map((pr, i) => [String(i + 1), pr.provider, pr.program, pr.classroom, pr.duration, pr.fee, pr.placement, pr.cert]),
    highlight: [0],
};
/** the 7 skills graded for depth (fde-depth.ts, client 8 Dec 2026), client layer first:
 *  discovery + handover, system design, security, deploy, fine-tuning, agents, RAG */
const syllabusGrid = depthGrid(PROGRAMS, "Graded from each published syllabus, read on 8 Dec 2026; the client layer comes first.", [6, 5, 4, 3, 2, 1, 0]);
const placementTable = {
    type: "table",
    head: ["Program", "What you get", "Label the provider uses"],
    rows: PROGRAMS.map((pr) => [pr.short, pr.placementWhat, pr.placementCalled]),
    highlight: [0],
    caption: `Our summary of each provider's own page, read ${READ}. Where a provider has a name for its job help, the right-hand column uses it.`,
};
const ratingsTable = {
    type: "table",
    head: ["Provider", "What independent review sites show"],
    rows: PROGRAMS.map((pr) => [pr.provider, pr.rating]),
    highlight: [0],
    caption: `As displayed on ${READ} by Google, Course Report and SwitchUp; review counts sit beside each score, and where an institute has two centres, each Google listing is shown.`,
};
const presenceTable = {
    type: "table",
    head: ["Provider", "Mode of study", "Delhi NCR presence"],
    rows: PROGRAMS.map((pr) => [pr.short, pr.format, pr.presence]),
    highlight: [0],
};
/* ---------- this blog's versions of the shared blocks (same facts, own wording) ---------- */
const compareCta = {
    type: "demoCta",
    lead: "compare",
    title: "Considering an FDE program with a university's name on it?",
    text: "Book one call and a counsellor will lay it next to Learnbay, module against module, covering client projects, syllabus, EMI, fees and placement support.",
    points: ["Module against module", "EMI and fees in one view", "How placement help differs"],
    cta: "Compare My Shortlist",
};
const skillGapCta = (title) => ({
    type: "skillGapCta",
    title,
    text: "Take a 10-minute online test and see which AI skills stand between you and the FDE role.",
    cta: "Check Your AI Skill Gap",
    formLocation: "blog_review_skillgap",
});
const syllabusReport = {
    type: "report",
    kind: "PDF",
    title: "Download Learnbay's full FDE module list",
    text: "One document covering the Forward Deployed AI Engineer Program: twelve modules, three specialisations, the client delivery module and the industry capstones.",
    cta: "Download syllabus",
};
const specialisations = {
    type: "ul",
    items: [
        "<strong>Cloud and Enterprise</strong>, for clients modernising legacy systems: landing zones and private or air-gapped AI.",
        "<strong>Software and SaaS</strong>, for software and SaaS clients: multi-tenant AI, support automation, developer agents and copilots built into the product.",
        "<strong>Data and Analytics</strong>, for data-heavy clients: text-to-SQL, semantic layers, data agents and BI you can talk to.",
    ],
};
const backgroundTable = {
    type: "table",
    head: ["If you work as", "You still need", "You already bring"],
    rows: [
        ["A backend or full-stack engineer", "Agents, evals and retrieval (RAG); then cost control and deployment", "Integration work, services and APIs"],
        ["A data engineer or analyst", "Agents, LLM engineering and client-facing scoping", "Messy client data, SQL and pipelines"],
        ["An SRE, or in cloud or DevOps", "Guardrails, LLM applications and retrieval", "Deployment, security and monitoring"],
        ["A solutions or support engineer", "System design, deeper AI engineering and production-grade Python", "Client conversations and handover experience"],
        ["A fresher", "Programming and engineering basics now; an FDE track after your first job", "The fundamentals, nothing more yet"],
    ],
};
const fdeStages = {
    type: "checklist",
    twoCol: false,
    items: [
        { title: "Scope.", html: "Discovery sessions with business users; the output is a costed AI solution to a messy problem.", cross: false },
        { title: "Build.", html: "Retrieval, agents and integrations, all wired to what the client already runs: their data, their systems.", cross: false },
        { title: "Deploy.", html: "Security review passed, production reached, monitoring on, spend inside budget.", cross: false },
        { title: "Hand over.", html: "Runbooks written, the client's team trained, business impact measured.", cross: false },
    ],
};
const roleTable = {
    type: "table",
    head: ["Length", "Program", "Who it is for"],
    rows: [
        ["12 months", "Forward Deployed AI Engineer Program", "IT professionals shifting to client-facing AI delivery"],
        ["9 months", "GenAI and Agentic AI Master Program", "Anyone working in IT for 1+ years"],
        ["7 to 8 months", "SDE Master Program, GenAI and Agentic AI", "Developers and SDEs"],
        ["7 to 8 months", "GenAI and Agentic AI for Cloud and DevOps", "Cloud, DevOps and SRE engineers"],
        ["6 to 7 months", "GenAI and Agentic AI for Managers and Leaders", "Team leads and managers"],
    ],
    highlight: [0],
};
/** the kit's line-up cards (links, names, certificates, fee range) with this blog's pitch, points, pills and labels */
const LINEUP_COPY = [
    {
        pitch: "Delivering enterprise AI end to end, from design to deployment",
        points: ["Advanced RAG, agentic engineering, enterprise AI.", "Software & SaaS, Data & Analytics or Cloud tracks.", "DSA track (optional) aimed at product-company interviews."],
    },
    {
        pitch: "Engineering GenAI and agentic AI systems",
        points: ["Pick an SDE, Cloud & DevOps or Data Analyst role track.", "BFSI, retail or manufacturing domain electives.", "Live projects plus domain electives, two months."],
    },
    {
        pitch: "Operating and building AI infrastructure for scale",
        points: ["Cloud and DevOps specialisations by role.", "Infrastructure, pipelines, cost and reliability, at scale.", "Certified through IBM and Microsoft."],
    },
    {
        pitch: "Bringing GenAI and agents into a developer's existing stack",
        points: ["GenAI integrated into your current software stack.", "Autonomous AI agents, built by you.", "DSA plus system design for top SDE roles."],
    },
];
const LINEUP_LABELS = ["Range of published INR fees", "Criteria in our scorecard", "Syllabus skills checked", "Name discovery and handover"];
const lineupBlock = (() => {
    const base = lineup(PROGRAMS, DISCOVERY);
    return {
        ...base,
        pills: [`${N} programs on one scorecard`, "Seven criteria applied"],
        cards: base.cards.map((c, i) => ({ ...c, ...(LINEUP_COPY[i] ?? {}) })),
        stats: base.stats.map((s, i) => ({ ...s, label: LINEUP_LABELS[i] ?? s.label })),
    };
})();
const video = {
    type: "video",
    id: "vnizuXA8V08",
    // the video's own title on YouTube
    title: "Best Forward Deployed Engineer Courses in India 2026 | FDE Course Ranked Honestly",
    caption: "A Learnbay video ranking India's FDE courses, including who should skip each one.",
};
function reviewSection(programs, heading, ctas) {
    const out = [
        h2(heading, "In-depth reviews"),
        quick("Every review answers three things: what the syllabus covers, what makes the program different, and the catches."),
        { type: "chips", label: "Jump straight to", items: programs.map((pr, i) => ({ label: `${i + 1}. ${pr.short}`, href: `#${reviewId(pr)}` })) },
    ];
    const last = programs.length - 1;
    programs.forEach((pr, i) => {
        const link = pr.page.internal ? a(pr.page.href, pr.page.label) : ext(pr.page.href, pr.page.label);
        out.push(h3(pr.title), p(`<span class="arc-official">${pr.page.internal ? "Program page" : "Official page"}: ${link}</span>`));
        if (i === 0)
            out.push({ type: "takeaways", title: "Why Learnbay leads for Delhi NCR", items: ctas.takeaways });
        out.push(p(`<strong>Syllabus.</strong> ${pr.what}`), p(`<strong>Its edge.</strong> ${pr.diff}`), p(`<strong>The catches.</strong> ${pr.keep}`), {
            type: "spec",
            items: [
                { k: "Ideal for", v: pr.spec.best },
                { k: "Time", v: pr.spec.duration },
                { k: "Fee", v: pr.spec.fee },
                { k: "Job help", v: pr.spec.placement },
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
/* ---------- blocks ---------- */
const intro = [
    h2(`${N} FDE Syllabi Read Line by Line: What Delhi NCR Learners Should Know`, "What we found"),
    p(`CBRE research reported by ${ext(CBRE_AI_JOBS, "Business Today")} in February 2026 put Delhi-NCR's share of India's AI job listings on Naukri at 24.8%, within touching distance of Bengaluru at 25.4%.`),
    p("Forward Deployed Engineer openings sit at the sharp end of that demand. Employers in Gurugram and Noida now advertise the title by name, and almost every training brand selling into the capital has launched an FDE course to meet it."),
    p("The harder question is which of them trains you for what an FDE interview actually probes: working alongside a client, wiring AI into their systems and leaving their team able to run it."),
    p(`This guide keeps to programs with a real tie to the region: Learnbay, the two FDE certificates from IIT Delhi's Continuing Education Programme, and five institutes whose FDE page names a centre in Delhi, Noida or Gurugram. We checked each address as well as each syllabus. The ${NAT} national online programs are listed in one short table further down, linked to their full reviews in our India comparison.`),
    // what an FDE is, in one answer (FDE ranking plan, 4 Dec 2026)
    { type: "note", html: "<p><strong>Who is an FDE?</strong> A hands-on engineer who goes to the customer instead of waiting for tickets: discovery with stakeholders, integration with their data and software, a secure go-live and a clean handover. Our <a href=\"/blogs/what-is-a-forward-deployed-engineer\">FDE role explainer</a> goes deeper.</p>" },
];
const overview = {
    type: "overview",
    title: "Honest Overview",
    sub: `The short version of ${N} syllabi, ahead of the detailed tables.`,
    featured: {
        need: "Top choice if you already work in IT",
        name: "Learnbay Forward Deployed AI Engineer Program",
        why: "The entire FDE brief, build to deploy to secure to handover, sits in one track, and client engagements are graded as projects. Teaching is live online across NCR, with optional classroom labs and counselling visits at the Noida centre.",
        href: `#${reviewId(LB)}`,
        facts: ["400+ live hours over 12 months", "No-cost EMI on 6, 9 or 12-month plans", "Optional classroom labs at the Noida Sector 3 centre"],
        logos: [
            { src: `${ASSET}/images/figma/partner-iit-patna.webp`, alt: "IIT Patna Vishlesan I-Hub Foundation", width: 235, height: 68 },
            { src: `${ASSET}/images/figma/partner-ibm.webp`, alt: "IBM", width: 181, height: 68 },
            { src: `${ASSET}/images/figma/partner-microsoft.webp`, alt: "Microsoft", width: 306, height: 68 },
        ],
        cta: "Book Live Demo Session",
    },
    picks: [
        {
            need: "When the IIT Delhi name matters most",
            name: "Varsity + IIT Delhi CEP",
            why: "Weekend study across 145 hours, 76 of them live, plus an optional 2-day immersion at the Hauz Khas campus. CEP, IIT Delhi does not offer placement assistance.",
            href: `#${reviewId(IITD)}`,
        },
        {
            need: "If you want a classroom in Delhi NCR",
            name: "Uncodemy",
            why: "Classroom or live online batches at Laxmi Nagar and Noida Sector 1, at INR 19,500 + 18% GST. Fine-tuning and system design are not modules, and handover is not named.",
            href: `#${reviewId(UNCODEMY_R)}`,
        },
    ],
    found: [
        "FDEs are paid to make AI run inside a client's own systems, which makes the client-facing modules the real test of a course.",
        `Client discovery and handover are taught under those names in ${DISCOVERY} syllabi out of ${N}; only Learnbay's also fills every other skill column in full.`,
        "Several FDE pages that rank for Delhi teach online or give an address in another city, so we checked where each program is really taught; those that failed are listed further down.",
    ],
    foot: `Based in Delhi NCR? Fees, EMI options and the Noida centre are on the ${a(CITY, "Delhi FDE program page")}.`,
};
const roi = {
    type: "roiForm",
    eyebrow: "FDE pay and course ROI · Delhi NCR",
    title: "Where would your FDE salary land?",
    stats: [
        { value: "₹18-25 LPA", label: "Starting FDE pay band in India (TeamLease Digital)" },
        { value: "24.8%", label: "Delhi-NCR's slice of India's AI job listings (CBRE)" },
    ],
    source: { text: "Sources: TeamLease Digital, reported by Analytics India Magazine (Jul 2026); CBRE, reported by Business Today (Feb 2026)", href: id(H_SALARY) },
};
const sideBySide = [
    h2(H_SIDE, `Top ${N} compared`),
    quick("Learnbay takes the top spot, with a 4.7 learner rating on Google behind it. No other program here fills all seven syllabus columns, and none publishes as many live hours. If the IIT Delhi name is what you are after, Varsity + IIT Delhi CEP is the one to weigh, with two caveats: 76 of its 145 hours are live, and CEP, IIT Delhi gives no placement assistance. For a classroom in the region, Uncodemy teaches at Laxmi Nagar and Noida Sector 1, NeuraPath adds optional labs in Noida Sector 4, and NobleProg runs a 28-hour workshop in Gurgaon."),
    sideBySideTable,
    { type: "note", html: `<p><strong>Scoring in brief:</strong> each official page, as it read on ${READ}, was checked against seven tests, with client work weighted first and Delhi NCR access included. <a href="${id(H_METHOD)}">See the full method</a>.</p>` },
    h3(H_READY),
    p("Ranking NCR courses by fee alone rewards the shortest one. This chart sets each program's fee order (lowest on the left, highest on the right, no figures) against a job readiness score out of 10, built from what an FDE hiring panel checks: depth across the seven skills, live teaching time, graded client practice and career support."),
    ...readinessCharts(PROGRAMS, {
        title: "Delhi NCR FDE programs: fee order against job readiness",
        caption: "NeuraPath Academy and Coding Blocks publish no fee, so they sit in the right-hand lane. NobleProg's price is per participant for a 28-hour workshop, and AnalytixLabs' page is unclear on whether taxes are included, so treat those two places on the fee order as approximate. Scores are worked out from each official page, read on 8 Dec 2026.",
    }),
    p("Learnbay is the only NCR option at 10 of 10: full depth in all seven skills, 400+ live hours, client work graded in the Client Pilot and at Demo Day, and a dedicated placement cell with assured job interviews. NeuraPath Academy is the strongest local alternative, with 156 live hours and an orally defended capstone, but it leaves fine-tuning out. The IIT Delhi-certified programs sit mid-table because their live hours are short and CEP, IIT Delhi offers no placement assistance."),
    {
        type: "topPick",
        badge: "Top-Rated #1 Pick for Delhi NCR, 2027",
        title: "Learnbay Forward Deployed AI Engineer Program",
        html: "Aimed at <strong>Delhi NCR IT professionals (1+ years of experience)</strong> who mean to scope, build, ship and hand over AI in client systems, through live classes, graded client projects and placement support.",
        points: ["Security to handover, all inside one track", "Weekday or weekend live classes", "Optional classroom labs at Noida Sector 3", "AI Co-Lab and 80+ guided projects", "Dedicated placement cell, assured interviews"],
        primary: "Book Live Demo Session",
        secondary: { label: "Delhi NCR Fees & Noida Centre", href: CITY },
        rating: "Google rating 4.7 from 2,599 reviews",
        download: "Get the syllabus",
    },
];
const syllabus = [
    h2(H_SYLLABUS, "Seven skills checked"),
    quick(`Only Learnbay reaches full depth in all seven skills; NeuraPath Academy comes closest with five, but leaves fine-tuning out and keeps RAG at an intermediate level. Name-checks for both client discovery and handover come from ${DISCOVERY} programs out of ${N}; the FDE certificate from IIT Delhi, Uncodemy, AnalytixLabs and Coding Blocks reach discovery without naming handover, and only Learnbay gives AI system design and enterprise architecture a module.`),
    p("Every one of these courses calls itself FDE; their module lists tell different stories. Below, the client, production and build layers sit next to each other, each cell graded from a published syllabus rather than a brochure: full depth, intermediate or beginner level, or not taught."),
    syllabusGrid,
    p("Three patterns stand out."),
    p("<strong>Handover splits the field in two.</strong> Learnbay, NeuraPath, NobleProg and IIT Delhi's Gen AI certificate carry the client cycle through to handover: NeuraPath with a build-to-handover phase and customer enablement, NobleProg by turning one engagement into a capability the client reuses, and the IIT Delhi Gen AI track with a closing sprint to ship, monitor and hand over. Varsity + IIT Delhi CEP, Uncodemy and AnalytixLabs teach discovery and stop there, and Coding Blocks lists customer discovery only among its takeaways. On grading, NeuraPath's capstone is defended orally and handed to a team, and Learnbay grades the client half in the Client Pilot and at Demo Day."),
    p("<strong>Few teach you to defend an architecture.</strong> Learnbay is alone in teaching AI system design and enterprise architecture as a whole module. Coding Blocks teaches general high-level and low-level design and NeuraPath covers system design in weeks 10 to 12. AnalytixLabs gives architecture for a named customer and solution design documents a class each; Varsity + IIT Delhi CEP and Uncodemy teach solution design or solution architecture, NobleProg gives deployment architecture inside client infrastructure a topic of its own, and the topic goes unnamed in IIT Delhi's Gen AI certificate."),
    p("<strong>Fine-tuning and protocols are patchy.</strong> Fine-tuning is a unit at Learnbay (LoRA and QLoRA), Varsity + IIT Delhi CEP and Coding Blocks, and IIT Delhi's Gen AI certificate goes deepest into pretraining and preference tuning; NeuraPath and Uncodemy do not list it, AnalytixLabs treats it as a design choice, and NobleProg leaves it out on purpose. Six syllabi teach MCP as part of a module, and NobleProg is the only one besides Learnbay that has learners build and secure MCP servers. A2A, which lets agents coordinate with one another inside a client's systems, is named only by Learnbay and IIT Delhi's Gen AI certificate."),
    { type: "note", html: "<p><strong>One question for every provider:</strong> “Which module has me run a client discovery session, and which has me hand a working system to the client's team?” If the answers point to lectures rather than graded projects, the course ends at the demo.</p>" },
    syllabusReport,
];
/* ---------- teaching time (client, 8 Dec 2026: decode the hours for learners; facts in fde-hours.ts) ---------- */
const teaching = teachingTime(PROGRAMS, {
    heading: "Delhi NCR Programs by Live Hours: Do the Numbers Add Up?",
    quickHtml: "Learnbay teaches 400+ hours live over 12 months. In NCR, NeuraPath's 156 hours add up exactly, Uncodemy's 177 learning hours include work outside class, the IIT Delhi CEP Gen AI + FDE certificate states 100+ (its Sunday timetable gives about 78), Varsity + IIT Delhi CEP teaches 76 live hours of 145, AnalytixLabs 72 and NobleProg 28. Coding Blocks gives no hour figure.",
    after: [
        p("Delhi NCR is the one city where a local program's figures add up cleanly: NeuraPath's 156 hours are 52 three-hour weekend sessions. AnalytixLabs takes another route, 72 hours in 12 six-hour classes over six weeks, aimed at engineers who already deploy AI in production. Learnbay spreads 400+ live hours over 12 months at about 10 hours a week, with 350+ hours of project work, so a learner in a Gurugram or Noida job can keep pace for the whole year."),
        p(`Testing a Delhi institute's hours yourself? Run the ${a(`${INDIA_BLOG}#six-ways-to-read-an-hours-claim`, "six hours checks from our India guide")}.`),
    ],
});
const placement = [
    h2(H_PLACEMENT, "Job support compared"),
    quick(`Learnbay runs a dedicated placement cell that assures job interviews through its hiring network of 350+ partners, with referrals. CEP, IIT Delhi says on its FDE certificate page that it offers no placement assistance, NeuraPath promises interviews rather than jobs, and none of the ${N} offers a published job guarantee.`),
    p("Each provider labels its job help in its own way, so the table sets out what every official page says, in our words, beside the label the provider uses."),
    placementTable,
    p("For a Delhi shortlist, two findings matter most."),
    p("<strong>An IIT name does not come with placements.</strong> IIT Delhi's CEP page for the FDE certificate states that it provides neither placement assistance nor alumni status. Varsity layers its own role-readiness help on top (a job digest, AI mock interviews, resume reviews), yet the job search is yours to run. The Gen AI certificate's page says nothing about placement either way."),
    p("<strong>Mock rounds are common; named partner networks are not.</strong> Most programs here offer resume help and practice interviews: Uncodemy and AnalytixLabs list both, and NeuraPath offers interviews through its hiring network plus an internship for learners who meet its criteria. Learnbay adds 5+ mock interviews modelled on actual FDE rounds (client discovery, AI system design, deployment) plus referrals to 350+ hiring partners. NobleProg's workshop lists no career service, and Coding Blocks' course page has no placement wording."),
    {
        type: "demoCta",
        title: "Want to see Learnbay's placement support up close?",
        text: "Book a live demo and a counsellor will show you the 350+ partner network, how referrals work and what the FDE mock interviews involve.",
        cta: "Book a Demo Session",
        formLocation: "blog_placement",
    },
];
const byBackground = [
    h2("Which Program Suits Your Background? A Delhi NCR Guide", "Your starting point"),
    quick("Engineers from backend, data, cloud and support roles already do part of the FDE job, so they switch fastest. Choose a course that fills the half you are missing, then pick a specialisation that fits the clients you hope to serve."),
    p("Picture two NCR engineers: a Java developer at a Noida IT services company and a support engineer at a SaaS firm in Gurugram. The developer has to learn retrieval, agents and how to run a discovery session; the support engineer handles client calls every day but lacks the production engineering that should sit underneath them."),
    backgroundTable,
    p("<strong>A specialisation rounds off the track.</strong> The FDE program ends in one of three, matched to the kind of client you want to serve:"),
    specialisations,
    p("No other program here offers specialisation tracks inside its FDE course; the nearest is IIT Delhi's Gen AI certificate, whose elective domain missions (healthcare, fintech, edtech) sit inside one shared syllabus."),
    {
        type: "band",
        label: "LEARNBAY · FORWARD DEPLOYED AI ENGINEER PROGRAM",
        title: "From scoping to handover,",
        accent: "live online for all of Delhi NCR.",
        text: "Aimed at IT professionals with 1+ years of experience: keep your job and learn to take AI out of the demo stage and into production at client sites.",
        tags: [
            "Live: 400+ instructor hours across 12 months",
            "Enterprise RAG, LLMOps, AIOps, MCP and A2A agents",
            "Graded client delivery: discovery, a prototype, a handover",
            "Tracks: Software & SaaS, Cloud & Enterprise, Data & Analytics",
            "IIT Patna, IBM, Microsoft certification; optional classroom labs in Noida",
        ],
        links: [{ label: "See the program in full", href: PROGRAM_PAGE }],
        buttons: ["Book Live Demo Session"],
        stats: [
            { value: "12 months", label: "400+ hours taught live" },
            { value: "80+", label: "projects, each one guided" },
            { value: "₹1,59,000", label: "+ 18% GST; no-cost EMI" },
        ],
    },
];
const reviewBlocks = reviewSection(PROGRAMS, `Forward Deployed Engineer Courses in Delhi: All ${N} Reviewed in Depth`, {
    takeaways: [
        "A full module for each area FDE interviewers probe: AI system design, security, fine-tuning, RAG, MCP agents, deployment with monitoring, and the client cycle from discovery through handover.",
        "Client work is graded directly: a pilot handover package, a 48-hour prototype sprint and discovery run before a stakeholder panel.",
        "More live teaching than any other published figure here (400+ instructor-led hours), plus AI Co-Lab startup work and 80+ guided projects.",
        "Three specialisations let you aim the final stretch at the clients you want.",
        "Live online study from anywhere in Delhi NCR with IIT Patna, IBM and Microsoft certification, plus optional classroom labs and counselling visits at the Noida Sector 3 centre.",
    ],
    afterFirst: {
        type: "cityCta",
        title: "Studying from Delhi NCR?",
        text: "Fees, EMI plans and class timings for this program are on its Delhi NCR page, along with how to book a counselling visit at the Noida Sector 3 centre.",
        points: ["Live classes, weekdays or weekends", "Zero-cost EMI plans (6, 9, 12 months)", "Optional classroom labs in Noida"],
        href: CITY,
        cta: "Delhi NCR fees, EMI & demo",
    },
    afterThird: compareCta,
    afterSixth: skillGapCta("Unsure which program matches your profile?"),
    afterLast: {
        type: "demoCta",
        lead: "emi",
        title: "Is the fee shaping your shortlist?",
        text: "The fee, INR 1,59,000 + 18% GST, can be spread over 6, 9 or 12 months of no-cost EMI. One short call gives you the exact amount and a plan that fits.",
        points: ["No-cost EMI", "Itemised fee", "Your monthly instalment"],
        cta: "Get My EMI Plan",
    },
});
const market = [
    h2(H_MARKET, "Delhi NCR FDE job market"),
    quick("On FDE demand, Delhi-NCR is second only to Bengaluru, and FDE job postings across India rose nearly 19x in a year. AI pilots are plentiful in the region; engineers who can take one into a client's production systems are not."),
    p("Four data points explain why:"),
    {
        type: "stats",
        cols: 2,
        items: [
            {
                value: "2nd",
                text: "Delhi-NCR's position for FDE demand in India, behind only Bengaluru, in a survey of 52 hiring organisations that also recorded a 130% jump in FDE demand.",
                source: `CIEL HR, via ${ext(CXO_CIEL, "CXOToday")}, Aug 2026`,
            },
            {
                value: "24.8%",
                text: "Delhi-NCR's share of India's AI job listings on Naukri, close to Bengaluru's 25.4%, across 64,500+ listings.",
                source: `CBRE, via ${ext(CBRE_AI_JOBS, "Business Today")}, Feb 2026`,
            },
            {
                value: "19x",
                text: "Increase in FDE postings across India, June 2025 to June 2026; Delhi is among the cities hiring.",
                source: `Indeed data, via ${ext(AIM_POSTINGS, "Analytics India Magazine")}, Oct 2026`,
            },
            {
                value: "13%",
                text: "Delhi NCR's share of India's FDE talent, after Bengaluru (34%) and Hyderabad (14%), which keeps engineers with real client deployments in short supply.",
                source: `FDE Academy study, via ${ext(CXO_TALENT, "CXOToday")}, Nov 2026`,
            },
        ],
    },
    p(`The region stands apart for two reasons. Vestian data reported by ${ext(GCC_NCR, "The Week")} counts 272 global capability centres in Delhi-NCR; these in-house technology hubs of global enterprises are exactly the clients FDEs are hired to serve. And OpenAI's first Indian office sits in New Delhi (${ext(OPENAI_INDIA, "OpenAI")}), where its Applied AI Engineer listing counts forward-deployed engineering as a relevant background (${ext(OPENAI_AAIE, "OpenAI careers")}).`),
    p(`Live NCR openings, AI Solutions Architect through to Forward Deployed Engineer, are tracked under ${a(`${CITY}#Job`, "FDE openings across Delhi NCR")}.`),
    h3("Inside an FDE Engagement: Four Stages of Client Work"),
    p("The FDE is the engineer a client deals with directly. The brief is narrow and hard: get one AI system working in one client's environment, on their data, past their security team and with their users watching. A typical engagement has four stages:"),
    fdeStages,
    p("Most AI courses cover the build stage and stop there. A course that justifies its fee covers all four, and that single filter cuts down many of the FDE courses marketed to Delhi learners."),
    h3("Who Is Hiring FDEs in Gurugram, Noida and New Delhi"),
    p(`Roles open in the region on ${DATE}: MongoDB's Forward Deployed Engineer, Industry Solutions, based in Gurugram (${ext(MONGODB_FDE, "MongoDB careers")}); a senior GlobalLogic position covering Noida and Gurgaon (${ext(GLOBALLOGIC_FDE, "GlobalLogic careers")}); a SquadStack opening in Noida (${ext(SQUADSTACK_FDE, "SquadStack careers")}); and Spyne's Manager, Forward Deployed Engineer in Gurugram (${ext(SPYNE_FDE, "Spyne, via Accel")}).`),
    p(`Earlier in 2026, Credgenics, Leena AI, Salesforce and Google Cloud also advertised FDE roles in Gurugram or Noida. On the same day, Naukri returned 87 results for the title with its Delhi/NCR filter applied (${ext(NAUKRI, "Naukri")}); that is a keyword count, and it picks up some unrelated jobs.`),
    skillGapCta("Which of the four stages are you missing?"),
];
/**
 * The 7 criteria (as the Bangalore blog), read off this article's own tables, in this blog's column order: client
 * work, live teaching, Delhi NCR access, placement support, build depth, production depth, fee transparency.
 * Delhi NCR access: a centre or campus in Delhi NCR you can visit (Learnbay's Noida centre = Yes; IIT Delhi's optional
 * 2-day immersion = Partly; none = No). The rest as Bangalore: client work = discovery + handover; build depth = RAG,
 * agents + MCP, fine-tuning all Yes; production depth = deploy, security, system design all Yes; live teaching; fee
 * transparency = INR with taxes stated; placement support (interview prep only, or support not from the institute =
 * Partly; none stated = No or Not stated, as the page reads). Learnbay's and Varsity's verdicts are unchanged from the
 * first edition; the six local rows (8 Dec 2026) are read off the same grid, fee and placement fields.
 */
const CRITERIA_HEAD = ["Program", "Client work", "Live teaching", "Delhi NCR access", "Placement support", "Build depth", "Production depth", "Fee transparency"];
const CRITERIA = {
    "Learnbay + IIT Patna + IBM": ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
    "Varsity + IIT Delhi CEP": ["Partly", "Partly", "Partly, 2-day immersion", "Partly", "Yes", "Partly", "Yes"],
    // discovery and handover sprints; 100+ live hours; optional campus immersion; placement not stated; system design not named
    "IIT Delhi CEP, Electrical Engineering + Varsity": ["Yes", "Yes", "Partly, optional immersion", "Not stated", "Yes", "Partly", "Yes"],
    // discovery to handover; 156 live hours; Noida centre with optional labs; assured interviews + internship; no fine-tuning; fee not published
    "NeuraPath Academy": ["Yes", "Yes", "Yes", "Yes", "Partly", "Yes", "No"],
    // handover not named; classroom + live online; two NCR centres; career and placement assistance; no fine-tuning, system design only as architecture; INR + GST
    Uncodemy: ["Partly", "Yes", "Yes", "Yes", "Partly", "Partly", "Yes"],
    // discovery only in the takeaways; hours not stated; centres but no FDE batch listed; no placement wording; MCP and guardrails only in the takeaways; no fee
    "Coding Blocks": ["Partly", "Partly", "Partly", "Not stated", "Partly", "Partly", "No"],
    // handover not listed; 72 live online hours; centres, but the course is online; Dedicated Placement Support; RAG, agents and security partial; tax wording conflicts
    AnalytixLabs: ["Partly", "Yes", "Partly", "Yes", "Partly", "Partly", "Partly"],
    // discovery to reusable capability; 28 live hours; Gurgaon session needs 5+ participants; no career service; fine-tuning excluded; per-participant fee, taxes not stated
    "NobleProg India": ["Yes", "Yes", "Partly", "No", "Partly", "Partly", "Partly"],
};
/** the kit's scorecard table (it checks that Learnbay is the only all-Yes row), with this blog's heading, intro and caption */
const scorecard = (() => {
    const table = criteriaTable(PROGRAMS, CRITERIA_HEAD, CRITERIA, READ)[2];
    const n = CRITERIA_HEAD.length - 1;
    const runnerUp = Math.max(...PROGRAMS.slice(1).map((pr) => CRITERIA[pr.provider].filter((c) => c === "Yes").length));
    return [
        h3(`Delhi Scorecard: ${N} Programs Against ${n} Criteria`),
        p(`Learnbay alone meets all ${n} in full; no rival manages more than ${runnerUp}. Every verdict is drawn from the tables above (syllabus, job support, delivery, fees):`),
        {
            ...table,
            caption: `Key: Yes, met in full; Partly, met in part; No, not met; Not stated, the page does not say. Source: official program pages, ${READ}.`,
        },
    ];
})();
const method = [
    h2(H_METHOD, "Our scoring method"),
    quick(`Published module lists, not marketing pages, decided each score; fees, duration and placement terms were read from official pages on ${READ}.`),
    p("Seven criteria decide the ranking:"),
    {
        type: "checklist",
        twoCol: false,
        items: [
            { title: null, html: "Client work. Discovery, scoping, demos and handover taught as named modules", cross: false },
            { title: null, html: "Live teaching. Hours with a live mentor, set against recordings and exams", cross: false },
            { title: null, html: "Delhi NCR access. A centre or campus somewhere in Delhi NCR that learners can visit", cross: false },
            { title: null, html: "Projects and support. Capstones, projects actually deployed, and what the placement support contains", cross: false },
            { title: null, html: "Build depth. Fine-tuning, agents with MCP and A2A, and RAG that is evaluated", cross: false },
            { title: null, html: "Production depth. System design, guardrails and security, plus deployment with monitoring", cross: false },
            { title: null, html: "Fee transparency. A price in INR, with the tax position clear", cross: false },
        ],
    },
    ...scorecard,
    p("If a page contradicts itself on hours, fees or modules, we use the figure it leads with and point out the conflict in that program's review."),
    {
        type: "note",
        html: "<p><strong>Note:</strong> Expect several names for job help here (“placement assistance,” “placement support,” “assured job interviews”), one IIT Delhi page stating it offers none, and three pages that say nothing on it. A job guarantee appears nowhere; see the placement section for what each one includes.</p>",
    },
];
const others = [
    ...nationalTable("Delhi NCR", NAT_EXCLUDE),
    p(`Varsity + IIT Delhi CEP is not in this table: it is reviewed in full above, since its optional immersion is held on the Hauz Khas campus. AIIQ Labs, which is in the table, has no in-person option in Delhi NCR. ${AIIQ_LOCAL}`),
    h3("Pages That Say Delhi but Teach Elsewhere, and Institutes With No FDE Course"),
    quick("Some FDE pages that surface for Delhi searches teach online only or give an address in another city, and several well-known NCR institutes had no FDE course page when we searched on 8 December 2026. None of them is ranked here. Self-paced courses and exam certificates are a cheaper way to test your interest, though they will not build you a portfolio."),
    {
        type: "ul",
        items: [
            `<strong>360DigiTMG.</strong> Its Delhi FDE page says Delhi NCR learners attend live online; the only hybrid option is in Hyderabad, and no Delhi address is shown. (${ext(DIGI360_DELHI, "360DigiTMG")})`,
            `<strong>NovelVista, Forward Deployed Engineer Course and Certification (GSDC).</strong> Thirteen online modules with a self-paced option, assessed by a 60-minute exam, with GSDC accrediting the certification. The page shows no address, and directory listings place the company on Baner Road, Pune. INR 30,000 and INR 50,000 both appear on the page, with no explanation of which applies or whether tax is included, and there is no placement claim. (${ext(NOVELVISTA_FDE, "NovelVista")})`,
            `<strong>School of Core AI.</strong> Live online only, with no centre address on the course page: INR 65,000 for a 20-week course covering discovery, UAT and handoff; the page does not mention GST. (${ext(COREAI_FDE, "School of Core AI")})`,
            `<strong>Naresh i Technologies.</strong> Its FDE training lists classroom branches in Hyderabad (Ameerpet, KPHB, JNTU) and does not mention Delhi NCR. (${ext(NARESHIT_FDE, "NareshIT")})`,
            `<strong>Xebia Academy.</strong> The FDE training page lists no city, venue or fee, and no public classroom batch. (${ext(XEBIA_FDE, "Xebia")})`,
            `<strong>Coding Ninjas, with IIT Mandi.</strong> The company is based in Gurugram, but its FDE certification is listed as live online, and we found no NCR classroom for it. (${ext(CODINGNINJAS_FDE, "Coding Ninjas")})`,
            "<strong>Brolly Academy.</strong> Its FDE page did not load when we checked; search results mention a classroom option, but no Delhi NCR venue.",
            "<strong>No FDE course page found.</strong> Name and site searches turned up no forward deployed engineer course page for Delhi NCR from Ducat, CETPA, Croma Campus, APTRON, Techstack, Palin Analytics, DataMites, SevenMentor, Arivu Skills, Quality Thought or Grras.",
            "<strong>Other national online programs.</strong> Krish Naik, Intellipaat, Great Learning, MindMajix, Educative and Isha Training Solutions teach their FDE courses online; we found no Delhi NCR classroom or centre tied to any of them.",
        ],
    },
    p("Two more online routes, one long and one short:"),
    {
        type: "ul",
        items: [
            `<strong>Masai's Forward Deployed Engineer Program (iHUB DivyaSampark, IIT Roorkee).</strong> Seven months including the capstone, taught live online on weekday evenings from 8 to 10 PM, roughly 8 to 10 hours a week. There is no placement promise, and the page notes that the companies it shows are not hiring partners. Its fee appeared only in US dollars on the page we read, so we quote no INR figure. (${ext(MASAI_FDE, "Masai")})`,
            "<strong>Udemy, AI FDE by Ed Donner.</strong> Around 21.5 hours of recordings on MCP, evals, agents and how to handle the handover conversation; a low-cost way to sample the role ahead of any longer program.",
        ],
    },
];
const ratings = [
    h2("Ratings and Reviews: How Learners Score Each FDE Provider", "Provider ratings"),
    quick("Learnbay scores 4.7 on Google from 2,599 reviews and 4.5 on Course Report. Every provider's FDE course is recent, so these scores mostly reflect the company or a single centre rather than the course, and we found no independent rating for either IIT Delhi certificate."),
    p("Scores by provider, each next to its review count:"),
    ratingsTable,
    p("Weigh the sample size before the score: a 5.0 from 2 reviews, as on Uncodemy's Laxmi Nagar listing, is a thinner signal than a 4.7 from 2,599."),
];
const salaries = [
    h2(H_SALARY, "FDE salaries"),
    quick("Salary.com's New Delhi model, the only Delhi-specific estimate we found, puts average FDE pay at around ₹15 LPA. Across India, Glassdoor's self-reported base pay averages ₹12.6 LPA, while staffing and consultancy figures for engineers on client deployments range from ₹18-25 LPA at entry level up to ₹35-45 LPA for early-stage roles."),
    {
        type: "table",
        head: ["Source", "Figure", "Basis"],
        rows: [
            ["Salary.com (updated Apr 2025)", "Around ₹15 LPA; middle 50% ₹12.0-17.6 LPA", "Modelled average for New Delhi"],
            ["Glassdoor India (read Dec 2026)", "₹12.6 LPA; spread ₹9-18 LPA", "Average base pay from 50 self-reported salaries"],
            ["AmbitionBox (Dec 2026)", "Usually ₹19.4-22.9 LPA", "Forward Deployed Software Engineer title, 0-8 years' experience, 229 salaries"],
            ["TeamLease Digital (Jul 2026)", "₹18-25 LPA", "FDEs starting out (entry level)"],
            ["levels.fyi (Dec 2026)", "Around ₹31.7 LPA", "Median total compensation, 15 salaries reported"],
            ["CIEL HR (Aug 2026)", "₹35-45 LPA", "Early-stage FDE roles, from 52 hiring organisations"],
        ],
    },
    p(`Sources: ${ext(SALARYCOM_DEL, "Salary.com")}, ${ext(GLASSDOOR_IN, "Glassdoor")}, ${ext(AMBITIONBOX, "AmbitionBox")}, ${ext(AIM_IT, "Analytics India Magazine, Jul 2026")} (TeamLease Digital), ${ext(LEVELS_IN, "levels.fyi")} and ${ext(CXO_CIEL, "CXOToday, Aug 2026")} (CIEL HR). Except for Salary.com's New Delhi model, every figure is an India-wide market number, not a course outcome.`),
    p(`The range is wide because each source counts a different group. Platform averages take in everyone holding the title, including some doing support work under a new name, while staffing and consultancy bands track engineers placed on client deployments. One NCR listing shows how experience lifts pay: HCLTech advertised a Forward Deployed Software Engineer role needing 8 to 12 years of experience, across Noida, Pune and Bengaluru, at ₹25-35 LPA (${ext(NAUKRI, "Naukri")}).`),
    p("What lifts an offer, then, is the deployments you can point to, more than any certificate you list."),
    {
        type: "demoCta",
        title: "Aiming for pay in this range?",
        text: "In a live demo session, a counsellor maps these salary bands to the program modules that build client and deployment skills.",
        cta: "Book Live Demo Session",
    },
];
const presence = [
    h2(H_PRESENCE, "How classes run"),
    quick("Uncodemy runs classroom and live online batches at Laxmi Nagar and Noida Sector 1. NeuraPath adds optional classroom labs in Noida Sector 4 to its live online weekend class, NobleProg lists a 28-hour classroom session in Gurgaon's DLF Phase IV that runs with 5 or more participants, and Coding Blocks offers classrooms at Netaji Subhash Place and Noida but lists no FDE classroom batch. AnalytixLabs has centres in Gurugram and Noida, though its FDE course is taught online. Both IIT Delhi certificates are online with an optional immersion at Hauz Khas, and Learnbay teaches live online, with optional classroom labs at its Noida Sector 3 centre."),
    presenceTable,
    p("Which format suits you comes down to the commute and how you study. An 8 PM weekday class can be joined from Gurugram, Noida or East Delhi with no travel, which is the real case for live online teaching across a region this spread out; a classroom in Laxmi Nagar or Noida suits learners who live close by and work better in a room. Either way, check that the hours are live, with a mentor able to review your deployment and come back with a follow-up question."),
    p(`To book a counselling visit or find the Noida centre's address, see ${a(CITY, "Learnbay's FDE page for Delhi NCR")}.`),
];
const byRole = [
    h2("Not Sure the FDE Track Is Yours? Learnbay Programs by Role", "Other Learnbay tracks"),
    quick("Learnbay splits its programs by role instead of selling one course to everyone. Choose the FDE program if your goal is client-facing AI delivery; the other tracks suit engineers who want to build AI without working at the client layer."),
    roleTable,
    p(`Enrolling from Delhi NCR? The ${a(CITY, "forward deployed engineer course in Delhi")} page lists fees, EMI and class timings.`),
    p(`Would you rather build AI products than deliver them to clients? Start with our ranking of the ${a(AI_BLOG, "best AI courses in Delhi")}, or go straight to the ${a(AI_CITY, "AI course in Delhi")}.`),
    lineupBlock,
];
const choose = [
    h2("Ten Tests a Syllabus Must Pass Before You Enrol in Delhi NCR", "What a good course includes"),
    quick("Check three things in 2027: discovery, deployment and handover named as modules; projects you really deployed by the end; and a fit with your current background. The ten tests below go deeper."),
    p("Open the module list in one tab and keep these ten tests in the other. A program worth paying for:"),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: null, html: "Makes client discovery and scoping a graded project, never just a lecture topic.", cross: false },
            { title: null, html: "Ends with the client's team taking over, armed with runbooks, training and success metrics.", cross: false },
            { title: null, html: "Spells out RAG explicitly, access control and evaluation included, not tucked inside a “Generative AI” module.", cross: false },
            { title: null, html: "Puts you to work on agents: agent-to-agent patterns, tool calling and MCP.", cross: false },
            { title: null, html: "Ships to cloud with rollback, cost control and monitoring in place.", cross: false },
            { title: null, html: "Gives AI security real weight: guardrails, access control and prompt injection.", cross: false },
            { title: null, html: "Goes deep enough on AI system design for you to defend your architecture under interview questioning.", cross: false },
            { title: null, html: "Is taught live, and mentors review your work.", cross: false },
            { title: null, html: "Publishes the fee in INR and spells out the tax treatment.", cross: false },
            { title: null, html: "Names what placement support includes: referrals, partner companies, mock interviews.", cross: false },
        ],
    },
    p(`Learnbay's ${a(PROGRAM_PAGE, "Forward Deployed AI Engineer Program")} passes all ten, and its 3-year Flexi Pass lets learners set their own pace.`),
    {
        type: "demoCta",
        title: "Check the ten tests against Learnbay’s syllabus",
        text: "Book a live demo session and a counsellor will point to the module in the Forward Deployed AI Engineer Program that meets each test.",
        cta: "Book Live Demo Session",
    },
];
const mistakes = [
    h2("Five Shortlisting Errors Delhi FDE Learners Should Avoid", "Five mistakes"),
    quick("Poor FDE decisions usually start with the course title and the brand, leaving the module list for last."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Buying a relabelled GenAI course.", html: "Without discovery, deployment and handover in the modules, the FDE label is cosmetic.", cross: true },
            { title: "Letting the institute's name decide.", html: "A campus brand brings neither client work nor job support; IIT Delhi's CEP, by its own statement, gives no placement assistance.", cross: true },
            { title: "Totalling hours instead of live hours.", html: "IIT Delhi's certificate: 145 hours, 76 live. Recorded video cannot critique a deployment or follow up on your answer.", cross: true },
            { title: "Trusting the city in the page title.", html: "Some FDE pages that rank for Delhi teach online only or give an address in Hyderabad or Pune, and an NCR centre does not always mean an FDE classroom batch. Confirm where classes run, then check that live mentoring and graded projects come with them.", cross: true },
            { title: "Assuming a job is guaranteed.", html: `No program among the ${N} publishes a guarantee. Look at what placement support actually contains: mock interviews, referrals and a named partner network.`, cross: true },
        ],
    },
];
const videoSection = [
    h2("Watch: How the Delhi NCR Options Were Scored", "Video"),
    video,
    p(`Looking beyond Delhi NCR? The national picture is in our ranking of the ${a(INDIA_BLOG, "best forward deployed engineer courses in India")}.`),
];
const bottom = [
    h2(`Verdict: Matching the ${N} Delhi FDE Options to Your Situation`, "Bottom line"),
    p("Delhi learners choosing an FDE course are really choosing between three buckets."),
    p("Bucket one: short courses and exam certificates, 28 to 85 hours of FDE vocabulary capped by an exam or a lone capstone. Bucket two: programs sold on a university name, IIT Delhi's among them, which help a resume past the first screen but come with limited live hours and support, or on a classroom close to home, which helps only when the syllabus behind it covers the client half. Bucket three, the smallest: courses that teach build, deploy, secure and hand over end to end, with the live hours and projects to give you genuine interview material."),
    p("Job offers come out of the third bucket, because clients do not hire FDEs to make demos."),
    p(`Our recommendation for a working Delhi NCR IT professional who wants the full path is the ${a(PROGRAM_PAGE, "Learnbay Forward Deployed AI Engineer Program")}. It has 400+ live hours spanning security, system design, deployment, agents and RAG, and grades the client work three times: a discovery exercise, a 48-hour prototype build, and a final handover package.`),
    p(`IIT Patna's certificate, issued together with Vishlesan I-Hub Foundation, sits alongside IBM and Microsoft certificates and an AI Co-Lab project certificate. A specialisation of your choice, one of three, shapes the closing months, and the ${a(CO_LAB, "AI Co-Lab")} puts you on projects with AI startups. Fees, EMI and the Noida centre are set out in the ${a(CITY, "FDE enrolment details for Delhi NCR")}.`),
    p("If you want IIT Delhi on the certificate and will manage the job hunt yourself, take Varsity + IIT Delhi CEP: six months of weekends, 145 hours with 76 live, and an optional campus immersion. IIT Delhi's Gen AI certificate suits engineers who want model depth with an FDE specialisation on top. Near Noida, NeuraPath lays out discovery to handover over 26 weeks with optional labs; for a classroom at a low published fee, Uncodemy teaches in Laxmi Nagar and Noida Sector 1. AnalytixLabs suits engineers who only need a short online course on delivery, and NobleProg a team that wants 28 hours of workshop practice in Gurgaon. Online-only programs with other university names are compared in our India guide."),
    p(`The full write-up of ${a(`#${reviewId(LB)}`, "the FDE program we rate best for working engineers")} opens our ranking, with every module, live hour and placement term.`),
    p("<strong>Or start from where you are:</strong>"),
    {
        type: "table",
        head: ["Where you stand", "Our suggestion", "Reason"],
        rows: [
            ["1+ years in IT; you want interview prep, graded client projects and live teaching", a(PROGRAM_PAGE, "Learnbay Forward Deployed AI Engineer Program"), "The whole FDE job in one live online track, with optional classroom labs in Noida"],
            ["IIT Delhi on the certificate matters; you can handle the job search alone", "Varsity + IIT Delhi CEP", "145 weekend hours, 76 of them live; no placement assistance from IIT Delhi"],
            ["You want GenAI model depth with an FDE specialisation", "IIT Delhi CEP Gen AI + FDE", "100+ live Sunday hours over 6 months, INR 1,69,000 + GST; placement not stated"],
            ["You live near Noida and want weekend classes with a lab option", "NeuraPath Academy", "156 live hours from discovery to handover; fee not published"],
            ["You want a classroom in East Delhi or Noida at a low fee", "Uncodemy", "Laxmi Nagar or Noida Sector 1, INR 19,500 + GST; handover not named"],
            ["You already build with LLMs and want a short delivery course", "AnalytixLabs", "72 hours online over 1.5 months, from INR 15,000 + taxes"],
            ["Your company wants a short FDE workshop for a team in Gurgaon", "NobleProg", "28 instructor-led hours, priced per participant; no career support"],
            ["An IIIT or another IIT name on an online certificate is the priority", a(`${INDIA_BLOG}#${NATIONAL[0].anchor}`, "University-backed online programs"), "Taught online; compared in full in our India guide"],
        ],
        highlight: [0],
    },
    {
        type: "report",
        kind: "PDF",
        title: "Read the program module by module",
        text: "A PDF of the Forward Deployed AI Engineer Program: the industry capstones, client delivery and all three specialisations, laid out module by module.",
        cta: "Download syllabus",
    },
    p("Use any ranking of the <strong>best forward deployed engineer courses in Delhi</strong>, ours included, as a shortlist rather than a verdict. The test is whether the syllabus matches the job: one client, their systems and a handover that holds. Choose the course that makes you do all three, get something deployed early, and apply for roles before the course ends."),
];
/* ---------- FAQ: answer-first, comparison intent (the city page answers the enrol questions) ---------- */
const FAQ = [
    {
        q: "Which forward deployed engineer course in Delhi ranks first for 2027?",
        a: "Learnbay's program, the Forward Deployed AI Engineer Program, comes first in our 2027 ranking. It teaches the whole job in one track, from enterprise RAG and A2A and MCP agents to LLMOps deployment, security, system design and graded client work, with 400+ live hours, certification from IIT Patna, IBM and Microsoft, and live online classes across NCR. If the IIT Delhi name matters most, Varsity + IIT Delhi CEP is the alternative, though just 76 of its 145 hours are live and IIT Delhi offers no placement assistance. For a classroom in the region, Uncodemy teaches at Laxmi Nagar and Noida Sector 1.",
    },
    {
        q: "Does IIT Delhi offer a forward deployed engineer course?",
        a: "Yes, through Varsity and CEP, IIT Delhi: a 6-month Advanced Certificate in AI Forward Deployed Engineering with 145 hours, 76 taught live on weekends, priced at INR 1,80,000 + 18% GST and including an optional 2-day immersion at the Hauz Khas campus. Placement assistance is not provided by CEP, IIT Delhi, according to its page. IIT Delhi also has a Generative and Agentic AI certificate with an FDE specialisation: 100+ live hours online over 6 months, at INR 1,69,000 + GST.",
    },
    {
        q: "Is there an FDE course with a classroom in Delhi NCR?",
        a: "Yes, a few. Uncodemy runs classroom and live online batches at Laxmi Nagar and Noida Sector 1. NeuraPath Academy teaches live online at weekends with optional classroom labs in Noida Sector 4, and NobleProg lists a 28-hour classroom workshop in Gurgaon's DLF Phase IV that runs with 5 or more participants. Coding Blocks offers classrooms at Netaji Subhash Place and Noida, but its FDE page lists no classroom batch, and AnalytixLabs teaches its FDE course online despite centres in Gurugram and Noida. Both IIT Delhi certificates are online with an optional campus immersion, and Learnbay teaches live online, with optional classroom labs at its Noida Sector 3 centre.",
    },
    {
        q: "What do FDE courses in Delhi cost?",
        a: "What you pay per unit of job readiness matters more than the sticker price: a short course that leaves gaps means paying again later, and losing months. Learnbay scores 10 of 10 on our readiness measure, the only NCR program to do so. Among the programs reviewed here, AnalytixLabs lists the lowest figures, INR 15,000 blended or INR 20,000 live online, plus taxes, and Uncodemy's classroom course is INR 19,500 + 18% GST (INR 23,010). Learnbay is INR 1,59,000 + 18% GST (payable in no-cost EMIs over 6, 9 or 12 months), IIT Delhi's Gen AI certificate INR 1,69,000 + GST, and Varsity + IIT Delhi CEP INR 1,80,000 + GST (INR 2,12,400 all in). NobleProg's 28-hour workshop is INR 3,37,322 online or INR 3,45,722 in a classroom, per participant. NeuraPath and Coding Blocks publish no fee. The online programs in our India comparison run from INR 15,999 (ADaSci's self-paced CFDE) to INR 3,99,000 (Scaler).",
    },
    {
        q: "Which Delhi FDE course works best alongside a full-time job?",
        a: "Learnbay's. Choose weekend mornings or weekday evenings (Monday to Thursday evenings run 8:00 to 10:30 PM IST) and its 400+ live hours fit around a job in Noida, Gurugram or Delhi across 12 months. The shorter alternative is Varsity + IIT Delhi CEP: weekends only, 145 hours in 6 months.",
    },
    {
        q: "Will any FDE course in Delhi guarantee me a job?",
        a: `No. A job guarantee appears on none of the ${N} program pages. What exists instead: Learnbay's placement assistance (referrals across 350+ hiring partners); Uncodemy's career and placement assistance, which its page says is not a guarantee; NeuraPath's assured interviews and internship for eligible learners, with employers making the final decision; Varsity's role-readiness layer for IIT Delhi learners; and nothing from CEP, IIT Delhi, which states it gives no placement assistance.`,
    },
    {
        q: "How is placement assistance different from a job guarantee?",
        a: "A guarantee promises an offer; placement assistance only improves your odds of reaching one, through career support, resume work, mock interviews and referrals. Learnbay's version: 3 years of Career Desk support, unlimited referrals to 350+ hiring partners, 5+ mock interviews and the AI Resume Lab.",
    },
    {
        q: "What do forward deployed engineers earn in Delhi NCR?",
        a: "Salary.com's New Delhi model (last updated April 2025) estimates average FDE pay at about ₹15 LPA. Nationally, Glassdoor shows ₹12.6 LPA in self-reported base pay from 50 salaries, AmbitionBox ₹19.4-22.9 LPA for Forward Deployed Software Engineers, and TeamLease Digital ₹18-25 LPA for FDEs at entry level.",
    },
    {
        q: "Which Gurugram and Noida companies are hiring forward deployed engineers?",
        a: "As of 4 December 2026, open FDE roles were listed by MongoDB (Gurugram), GlobalLogic (Noida and Gurgaon), SquadStack (Noida) and Spyne (Gurugram). Earlier in 2026, Credgenics, Leena AI, Salesforce and Google Cloud posted FDE roles in the region, and HCLTech advertised a senior Forward Deployed Software Engineer position with Noida among its locations.",
    },
    {
        q: "Can I study FDE online from Gurugram or Noida without leaving my job?",
        a: "Yes. Every program reviewed here can be taken online, mostly on weekday evenings or weekends, and Uncodemy and NobleProg also have classroom options. The number to check is live hours: all 400+ of Learnbay's are live, NeuraPath's 156 are live, IIT Delhi's FDE certificate has 76 live out of 145, and AnalytixLabs also sells a blended eLearning version.",
    },
    {
        q: "What does a forward deployed engineer do on the job?",
        a: "Their job is to get one AI system working for one client inside that client's live environment. In order: discovery to scope the problem; retrieval, agents and integrations built on the client's data; a security review and the move to production; and a handover backed by training and runbooks.",
    },
    {
        q: "Do Delhi FDE courses expect prior AI experience?",
        a: "Most want engineering experience; few want AI experience. Learnbay asks for hands-on coding and builds up GenAI, LLMs and agents from scratch, so AI or ML experience is not required. Elsewhere, IIT Delhi's FDE certificate recommends coding experience and works in Python throughout, and NobleProg's workshop is written for engineers already working with LLM APIs.",
    },
    {
        q: "Is the FDE role open to freshers?",
        a: "Not usually as a first job. The role sits between engineering and the client, and Learnbay's program, for one, looks for 1+ years of IT or coding work. Freshers should get strong programming and engineering basics in place, land a job, and then take up an FDE track.",
    },
    {
        q: "How long until I am job-ready as an FDE?",
        a: "NobleProg's 28-hour workshop is the shortest program here and Learnbay's, at 12 months, the longest. Working full time, give it 6 to 12 months. That is the time it takes to get through client delivery, security, deployment, agents and RAG with care, and to deploy projects that hold up in an interview.",
    },
    {
        q: "How does a forward deployed engineer differ from an AI engineer?",
        a: "An AI engineer's output is the system. An FDE's output is that system working inside one client's business, so handover, deployment, security review, client-system integration and discovery all join the job. That client half is the part most AI courses skip.",
    },
    {
        q: "Is an FDE certification worth having?",
        a: "As a supplement, yes; as the main thing, no. An exam credential such as ADaSci's CFDE shows you know the vocabulary. FDE interviewers, though, ask what you shipped, what broke on the client side and how the handover went. Collect those stories through a program, and add a certificate afterwards only if it still seems worth it.",
    },
];
/* ---------- the article ---------- */
const body = [
    ...intro,
    overview,
    { type: "mobileCover", src: COVER, alt: `Best Forward Deployed Engineer Courses in Delhi 2027: ${N} programs compared`, width: 1200, height: 470 },
    p(`Our method: read the published syllabus of each of the ${N} programs, module by module, and ignore the brochure claims. Then confirm where each one is really taught, and read learner reviews on Course Report, SwitchUp and Google, including the Google listing of each NCR centre.`),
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
    ...presence,
    ...byRole,
    ...choose,
    ...mistakes,
    ...videoSection,
    ...bottom,
];
const fees = PROGRAMS.map((pr) => pr.feeSort).filter((x) => x !== null);
const lakh = (n) => (n >= 100000 ? `₹${(n / 100000).toFixed(2).replace(/0$/, "")}L` : `₹${Math.round(n / 1000)}K`);
export const fdeDelhiBlog = buildFdeBlog({
    slug: FDE_DELHI_BLOG_SLUG,
    // 56 characters
    title: `${N} Best Forward Deployed Engineer (FDE) Courses in Delhi 2027`,
    description: `Delhi NCR's ${N} best forward deployed engineer (FDE) courses, ranked on client projects, syllabus depth, fees, placement support and campus access.`,
    canonical: URL,
    ogImage: OWN("/images/blog/best-fde-courses-delhi-og.webp"),
    keywords: "best forward deployed engineer courses in delhi, best fde course in delhi, top fde courses in delhi ncr, fde course comparison delhi, forward deployed engineer institutes in delhi, fde course fees in delhi, iit delhi forward deployed engineer course",
    h1: `Best Forward Deployed Engineer Courses in Delhi (2027): ${N} Compared`,
    h1Highlight: `${N} Compared`,
    eyebrow: "FDE careers · Delhi NCR · 2027",
    category: "AI careers, Course comparison",
    standfirst: `We read the published syllabus, fees and placement terms of ${N} Forward Deployed Engineer programs with a real tie to Delhi NCR: Learnbay, IIT Delhi's two CEP certificates and five institutes with a centre in Delhi, Noida or Gurugram. Just ${DISCOVERY} name client discovery and handover as taught modules, only one lists regular FDE classroom batches in the region, and none publishes a job guarantee.`,
    caption: null,
    facts: [
        { value: "2nd", label: "Where Delhi-NCR ranks for FDE demand in India", href: id(H_MARKET) },
        { value: "24.8%", label: "Delhi-NCR's share of India's AI job listings", href: id(H_MARKET) },
        { value: `${DISCOVERY} of ${N}`, label: "syllabi name both discovery and handover", href: id(H_SYLLABUS) },
        { value: `${lakh(Math.min(...fees))}-${lakh(Math.max(...fees))}`, label: "range of published fees", href: id(H_READY) },
    ],
    published: "2026-12-10T00:00:00+05:30",
    modified: "2026-12-10T00:00:00+05:30",
    cover: { src: COVER, alt: `Best Forward Deployed Engineer Courses in Delhi 2027: ${N} programs compared`, width: 1200, height: 470 },
    finalCta: {
        title: "Walk a Learnbay counsellor through your FDE shortlist",
        text: "Bring two programs you are torn between, IIT Delhi's among them, and get a 15-minute, module-by-module comparison of the pair.",
        primaryCta: "Book Live Demo Session",
    },
    breadcrumbName: "Best FDE Courses in Delhi",
    disclosure: `Learnbay, a Bengaluru-headquartered institute known in India and abroad for GenAI, Agentic AI and FDE training, publishes this guide and runs the program ranked first. That program was scored on the same 7 criteria as the other ${N - 1}.`,
    kicker: { label: "Course guides", href: "/blogs?topic=course-guides" },
    jump: [
        { label: "Fee vs readiness", href: id(H_READY) },
        { label: "Placement", href: id(H_PLACEMENT) },
        { label: "Syllabus", href: id(H_SYLLABUS) },
        { label: "Top pick", href: `#${reviewId(LB)}` },
    ],
    itemList: itemList(URL, `${N} Best Forward Deployed Engineer Courses in Delhi (2027)`, PROGRAMS),
    related: ["best-forward-deployed-engineer-courses-in-india", "best-ai-courses-in-delhi", "ai-jobs-in-india"],
    body,
    links: FDE_DELHI_BLOG_LINKS,
    panel: FDE_DELHI_BLOG_PANEL,
    faq: { heading: "Questions About the Best FDE Courses in Delhi", items: FAQ },
    compared: N,
});
