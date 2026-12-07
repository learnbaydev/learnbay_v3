import { ADASCI, AIIQ, AIM_IT, AIM_POSTINGS, CO_LAB, COMPARE_CTA, EMI_CTA, FUTURENSE, IK, INDIA_BLOG, LEARNBAY, PROGRAM_PAGE, SCALER, SKILLGAP_CTA, UPGRAD, VARSITY, VIDEO, a, buildFdeBlog, criteriaTable, ext, h2, h3, itemList, lineup, numbered, p, quick, reviewId, reviews, slug, } from "./fde-blog-kit";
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
 * Learnbay runs live online in Hyderabad; its KPHB centre (NSL Centrum Mall) is for counselling visits only, never a
 * classroom. The two Hyderabad programs (IIT Hyderabad AI Launchpad, Cloud Soft Solutions) and every Hyderabad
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
 */
export const FDE_HYDERABAD_BLOG_SLUG = "best-forward-deployed-engineer-courses-in-hyderabad";
const URL = `https://www.learnbay.co/blogs/${FDE_HYDERABAD_BLOG_SLUG}`;

const CITY = "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad";
const AI_CITY = "/datascience/hyderabad/artificial-intelligence-ai-course-training-hyderabad";
// no Hyderabad AI comparison blog exists yet; the Hyderabad data science comparison stands in for Bangalore's AI_BLOG link
const DS_BLOG = "/blogs/best-data-science-course-in-hyderabad";
const COVER = `${ASSET}/images/blog/best-fde-courses-hyderabad-cover-1200.webp`;
const DATE = "4 December 2026";

// Sources, each read on 4 Dec 2026
// FICCI-Anarock report via People Matters (PTI), 14 Sep 2026: ~515 GCCs as of March 2026, 3 lakh+ employed, ~20% of India's GCCs
const GCC_HYD = "https://www.peoplematters.in/article/business/hyderabad-houses-515-global-capability-centres-to-add-50-70-in-next-1-year-ficci-anarock-report-52066";
// Deccan Chronicle, 22 Jul 2026 (Telangana IT department; Nasscom GCC Landscape Report 2026): >50% of new BFSI GCCs chose Hyderabad
const GCC_BFSI = "https://www.deccanchronicle.com/amp/southern-states/telangana/hyderabad-becomes-fastest-growing-gcc-hub-in-india-1973127";
// Analytics India Magazine, 4 Nov 2026, citing FDE Academy's talent study: Hyderabad 14%, second after Bengaluru 34%
const AIM_TALENT = "https://analyticsindiamag.com/ai-news/bengaluru-accounts-for-34-of-indias-fde-talent-report";
// Naukri: 151 Hyderabad listings for the keyword
const NAUKRI_HYD = "https://www.naukri.com/forward-deployed-engineer-jobs-in-hyderabad";
// Johnson & Johnson, two Manager FDE roles in Hyderabad posted 20 Nov 2026 (R-112263, R-112265)
const JNJ_FDE = "https://www.careers.jnj.com/en/jobs/r-112263/manager-forward-deployed-engineer-data-intelligence/";
// Workato release, Hyderabad, 30 Jul 2026: AI Collaboration Hub in HITEC City, co-building enterprise AI with customers
const WORKATO = "https://workato2024tf.q4web.com/news/news-details/2026/Workato-Opens-Hyderabad-AI-Collaboration-Hub-to-Co-Build-the-Future-of-Enterprise-AI-with-Customers-and-Partners/default.aspx";
// The Hans India, 30 Nov 2026: FDE Summit at IIT Hyderabad on 28 Nov 2026, 170+ attendees
const HANS_SUMMIT = "https://www.thehansindia.com/hans/young-hans/iit-hyderabad-focuses-on-practical-ai-skills-through-fde-summit-practitioner-programme-1147280";
// Glassdoor India, read 4 Dec 2026: average base ₹12.6L, base range ₹9L-₹18L, 50 salaries
const GLASSDOOR_IN = "https://www.glassdoor.co.in/Salaries/forward-deployed-engineer-salary-SRCH_KO0,25.htm";
// levels.fyi India, read 4 Dec 2026: median total compensation ₹31,71,632, 15 salaries
const LEVELS_IN = "https://www.levels.fyi/t/software-engineer/title/forward-deployed-engineer/locations/india";

/* ---------- the programs: Learnbay, the nationals from the kit, and the two Hyderabad programs ---------- */

const IITH = {
    title: "IIT Hyderabad AI Launchpad: Forward Deployed Engineering (FDE) Practitioner Program",
    short: "IIT Hyderabad",
    program: "Forward Deployed Engineering (FDE) Practitioner Program",
    provider: "IIT Hyderabad AI Launchpad",
    page: { href: "https://ailaunchpad.cse.iith.ac.in/programs/fde-practitioner/", label: "ailaunchpad.cse.iith.ac.in" },
    duration: "72 live hrs over 13 weeks",
    fee: "INR 1,00,000 + GST",
    total: "INR 1,18,000",
    feeSort: 100000,
    classroom: "Partly, 3 optional immersion days at IIT Hyderabad",
    presence: "IIT Hyderabad campus, Kandi: three optional immersion days; lectures and labs online",
    format: "Live online lectures and labs, about 9 hours a week",
    cert: "IIT Hyderabad (title still to be confirmed)",
    placement: "Not stated",
    placementCalled: "Not stated",
    placementWhat: "The program page describes no placement or career service",
    grid: ["Yes, retrieval and knowledge engineering", "Yes, with MCP and A2A", "A comparison with RAG, not a module", "Yes, Kubernetes, pilots and safe releases", "Security yes; guardrails as approvals and policy controls", "Not a module", "Yes, from discovery and scope to handover"],
    rating: "No independent rating found",
    what: "Twelve modules in 24 sessions over 13 weeks, each session a 90-minute lecture followed by a 90-minute lab, for 72 live hours. It starts with models and agent harnesses, retrieval and knowledge engineering, loop and graph engineering, and memory, evaluation and optimisation. The middle stretch covers enterprise context with governed data access, AI-native data engineering and storage, enterprise SQL agents and AI analytics, and capability integration with proactive AI workflows. The last four modules take in AI operations with controlled pilots and safe releases, identity, trusted execution and security, model serving, and distributed AI systems at scale. The team capstone is an enterprise AI workflow that retrieves evidence, waits for a human to approve and keeps an audit trail of each step.",
    diff: "It is run by IIT Hyderabad's Department of Computer Science and Engineering, with an industry lead beside the faculty, and it goes deep on enterprise plumbing that most FDE courses skip: governed data access, SQL agents, identity and trusted execution, and pilots released under control. Discovery, scope and handover are named, and A2A is taught alongside MCP.",
    keep: "IIT Hyderabad positions it for working practitioners rather than coding beginners: it expects 2 to 3+ years of experience with Python, APIs, SQL, Git and containers. At 72 live hours it is short, AI system design is not a module, fine-tuning appears only as a comparison with RAG, and guardrails are handled as human approvals and policy controls. The certificate section says the title, issuer details and assessment are still to be confirmed, the schedule is marked tentative, and no placement or career support is described.",
    spec: {
        best: "Engineers with 2+ years of Python, APIs and SQL who want a short practitioner course from IIT Hyderabad",
        duration: "13 weeks, 72 live hours",
        fee: "INR 1,00,000 + 18% GST (INR 1,18,000 in all), payable in three parts",
        placement: "None stated",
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
    presence: "Ameerpet classroom in Aditya Enclave, beside Ameerpet Metro, or live online",
    format: "Ameerpet classroom or live online, five 2-hour sessions a week",
    cert: "Issuer not stated",
    placement: "Placement assistance",
    placementCalled: "Placement assistance",
    placementWhat: "Resume, portfolio and mock interviews with placement assistance; its 5,500+ placed figure covers all its programs, not FDE alone",
    grid: ["Yes, with Ragas evaluation", "Yes, with MCP; no A2A", "One option in week 5, not a module", "Yes, Kubernetes (EKS, Helm)", "Yes, with a red-team test suite", "High-level design in week 4, not a module", "Yes, from SOW to handover"],
    rating: "4.4 Google (37)",
    what: "Twelve weeks and 120+ live hours in five 2-hour sessions a week: four engineering sessions and one Customer Engagement Lab. It moves from the FDE mindset, Linux, Git and a first LLM call, through production Python, APIs with FastAPI, PostgreSQL and Redis, and cloud and containers (AWS first, with Azure and GCP), to GenAI and LLM engineering, RAG with Ragas evaluation, agentic AI with LangGraph, and MCP with enterprise integration and identity. The final weeks cover Kubernetes, Terraform and CI/CD, AI security and guardrails with a red-team test suite, observability, cost and troubleshooting, and customer engineering with SOWs, ROI and demos. There are five projects, one an MCP-based ServiceNow agent, and a banking capstone.",
    diff: "A Customer Engagement Lab runs every week beside the engineering sessions, the course is about 70% hands-on with 60+ labs, and it is the only program in this list with a regular Hyderabad classroom, next to Ameerpet Metro.",
    keep: "Twelve weeks is a tight fit for this much, and it shows in the depth: fine-tuning is one option in week 5 rather than a module, A2A is not in the curriculum, and system design is a high-level design session in week 4 plus an interview round. The page does not say whether the fee includes tax, who issues the certificate or how large a batch is, and the 5,500+ placed figure is the institute's record across all its programs.",
    spec: {
        best: "Developers who want a short, hands-on FDE course in an Ameerpet classroom",
        duration: "12 weeks, 120+ live hours",
        fee: "INR 30,000, taxes not stated",
        placement: "Placement assistance, with resume, portfolio and mock interviews",
    },
};
const own = (pr, o) => ({ ...pr, ...o });

const LB_LOCAL = "Hyderabad learners attend every class live online and can drop in at the KPHB centre, NSL Centrum Mall, for counselling.";
const AIIQ_LOCAL = "Open batches for individuals run online; onsite delivery, in Pune and Bangalore, is limited to corporate teams.";

const PROGRAMS = numbered([
    own(LEARNBAY({ classroom: "No; live online, KPHB centre for counselling", presence: "KPHB centre, NSL Centrum Mall: counselling visits only; every class live online" }, LB_LOCAL), {
        duration: "400+ live hrs over 12 months",
        fee: "INR 1,59,000 plus GST",
        total: "INR 1,87,620 with GST",
        format: "Live online; weekday-evening or weekend slots",
        cert: "IIT Patna; Microsoft Azure AI; IBM GenAI; AI Co-Lab project certificate",
        placement: "Placement assistance through 350+ hiring partners",
        placementCalled: "Placement assistance",
        placementWhat: "3 years of Career Desk support; an ATS-ready resume out of the AI Resume Lab; 5+ mock interviews (client simulation, system design, technical); referrals into 350+ hiring partners, unlimited in number",
        grid: ["Yes; full module, RAG evaluation part of it", "Yes; A2A, ACP and MCP", "Yes; QLoRA and LoRA", "Yes; AIOps, LLMOps and Kubernetes", "Yes; full module, DR and red-teaming inside", "Yes; full module", "Yes; full module, closing on a handover package"],
        rating: "SwitchUp 4.69 (101), Course Report 4.5 (165), Google 4.7 (2,599)",
        what: "Across 12 months (4 terms) run twelve modules, taught live by instructors for 400+ hours. Think of them as three layers. Layer one, the groundwork: what an FDE does, scoping GenAI use cases without code, then the engineering basics (FastAPI, SQL and NoSQL, auth, integration patterns and Git) and full-stack work in Next.js, React and TypeScript, tested against a testing pyramid. Layer two, the AI: LLM engineering on Azure OpenAI with LoRA and QLoRA fine-tuning; enterprise RAG that respects permissions and is measured by RAG evaluation; agents in AutoGen, LangGraph and CrewAI that communicate over ACP, A2A and MCP, plus voice and AWS Bedrock. Layer three, production and the client: LLMOps and AIOps on Kubernetes, Terraform, GitOps and the cloud; one full module for security, reliability, testing and disaster recovery; one for enterprise architecture with AI system design; and a full FDE client delivery module, where you run discovery to scope the work, build prototypes in days, deliver inside the client's environment and hand it over. You finish in one of the three specialisations set out earlier in this guide, and the capstone goes up at Demo Day. Beside the core are two optional add-ons, the DSA track and the Python bridge.",
        diff: `Here the client half is marked, not merely taught. The Client Pilot project has you running stakeholder discovery, writing your own SOW, demoing a prototype 48 hours later and handing over SLAs and runbooks. Demo Day then scores the capstone on the business outcome, the demo, engineering quality, client handling, and security and reliability. Behind it: 15 FDE projects over four terms, each set up as a client engagement (a need, a deliverable, a toolset), a capstone from one of 5 industries, and 350+ project hours for each learner. Also included are Bring Your Own Project, work with AI startups via AI Co-Lab, and the 3-year Flexi Pass. ${LB_LOCAL}`,
        keep: "Entry assumes you write code in an IT job today; it does not assume any AI or ML. If Python is not your language (Java, Go, C# or JavaScript are), an optional Python bridge of 4 weeks comes first. Classes fall on weekday evenings or at weekends right through the 12 months, so a full-time job can continue, and the Flexi Pass stretches to 3 years if you need to go slower.",
        spec: {
            best: "Hands-on coders already in IT: backend, software, full-stack, data, cloud or platform engineers",
            duration: "12 months; 400+ hours live",
            fee: "INR 1,59,000, then 18% GST; EMI at no cost for 6, 9 or 12 months",
            placement: "Career help for 3 years, 5+ mock interviews, unlimited referrals into 350+ hiring partners",
        },
    }),
    IITH,
    own(UPGRAD({ classroom: "No; one campus day at IIIT Bangalore", presence: "Online, plus one day on the IIIT Bangalore campus" }), {
        duration: "120+ hrs over 6 months",
        fee: "INR 1,45,000, taxes included",
        total: "INR 1,45,000 all in",
        format: "Mostly online; how much is live versus recorded is not published",
        cert: "IIIT Bangalore",
        placement: "Career support from upGrad",
        placementCalled: "Career support",
        placementWhat: "Offline networking events, a resume builder, a job portal, 1:1 career coaching, plus mock interviews and interview prep",
        grid: ["Yes, a full unit", "Yes, MCP included", "A decision point, not a module", "Yes, with tracing and drift detection", "Yes, red-teaming included", "Solution architecture only, no system design module", "Yes, SOW through to handover"],
        rating: "3.5 on Trustpilot, 687 reviews, upGrad as a whole",
        what: "A capstone follows five modules, spread over 25 weeks and 120+ hours. Module one is engineering for production: Docker, CI, testing, observability, FastAPI and async Python. Module two, applied GenAI, is the broadest; it covers RAG together with the choice to prompt, retrieve or fine-tune, human-in-the-loop checkpoints in agent orchestration, MCP servers (building them and securing them), and cost, safety and evaluation. Module three puts scoping, SOWs and solution architecture beside client discovery. Module four, enterprise deployment, handles incident response, IAM, AI security and drift detection. Module five is adoption, demos and handover with runbooks.",
        diff: "Compliance for regulated sectors. The deployment module names the DPDP Act along with RBI, IRDAI and TRAI, a useful match for the banking and insurance GCCs clustering in Hyderabad. The capstone begins with a client brief, moves through discovery, and is shown to an expert panel as a demo.",
        keep: "The page promises 120+ hours across 25 weeks, set against Learnbay's 400+ live, and never says what share is live. Solution architecture is as close as it gets to system design. One campus day at IIIT Bangalore aside, it is an online course. The careers help is upGrad's own (coaching, mock interviews, a job portal), not IIIT Bangalore's campus placement, and no hiring partner network is listed.",
        spec: {
            best: "Software, AI/ML and solutions architecture professionals who value an IIIT Bangalore executive certificate",
            duration: "6 months; 120+ hours",
            fee: "INR 1,45,000 including taxes; monthly EMI from INR 4,894",
            placement: "Coaching, mock interviews and a job portal, all from upGrad",
        },
    }),
    own(SCALER({ classroom: "No; fully online", presence: "No Hyderabad site; fully online" }), {
        duration: "197 live sessions over 12 months",
        fee: "INR 3,99,000",
        total: "Page silent on taxes",
        format: "Live sessions; recordings stay available for life",
        cert: "Scaler's own",
        placement: "Placement assistance",
        placementCalled: "Placement assistance",
        placementWhat: "Placement assistance, with 1:1 mentor support, resume review and mock interviews",
        grid: ["Yes, a full module", "Yes, MCP included", "Not named", "Yes: AWS, Terraform and canary rollouts", "Yes: red-teaming and PII guardrails", "Yes, through a scale-redesign project", "Discovery named; handover not named"],
        rating: "Course Report 4.47 (146); no Trustpilot score shown",
        what: "One simulated client, Meridian Retail, ties all fourteen modules together. There are 197 live sessions, and inside them sit 18 classes on communication, 14 graded assessments and 10 labs. The work for Meridian goes in order: understand the FDE role while sorting out legacy data and SQL; ingest data with production Python; build a backend covering orders, payments and real-time systems; then the frontend; then production RAG that serves customer support, and LangGraph agents talking over MCP; and last, a redesign for Black Friday scale. The electives take in an AWS go-live run through Terraform, multi-region reliability with disaster recovery, and sign-off on enterprise security, while the capstone, presented at Demo Day, is built for a new client.",
        diff: "Engineering depth that FDE courses rarely reach. Scaler spends a whole module each on production RAG, the cloud go-live, the backend and the frontend, and the simulated client stays the same from the first project to the last.",
        keep: "Expect a heavy software engineering load. The page aims the program at engineers who already own deployment to production end to end; for anyone whose foundations are still forming, the infrastructure, frontend and backend load could feel steep. Its INR 3,99,000 is the top published fee among the ten, and tax goes unmentioned. Handover to the client is not named anywhere, and Scaler issues the certificate itself.",
        spec: {
            best: "Engineers who already run production deployments themselves",
            duration: "12 months; 197 live sessions",
            fee: "INR 3,99,000; monthly EMI from INR 9,791",
            placement: "Placement assistance with mock interviews and resume review",
        },
    }),
    own(IK({ classroom: "No; live online", presence: "No Hyderabad site; live online" }), {
        duration: "23 weeks at 10 to 12 hrs a week",
        fee: "Not published",
        total: "Not published",
        format: "Live classes, each one recorded",
        cert: "Thunderbird, Arizona State University (weeks 1 to 11 only)",
        placement: "Six weeks of FDE interview prep",
        placementCalled: "Interview preparation",
        placementWhat: "A six-week FDE interview block inside the program: agentic AI system design rounds first, then case study, behavioural and procurement-security rounds",
        grid: ["Yes, hybrid search too", "Yes, MCP and A2A both", "Yes, a week of it", "Yes, production agents with observability", "Yes, safety and guardrails", "Interview practice only, 4 weeks", "Yes, handover included"],
        rating: "Course Report 4.74 (342); Trustpilot 4.3 (545)",
        what: "Twenty-three weeks, four blocks, easiest to read from the end. The final stretch, weeks 18 to 23, is interview preparation: agentic AI system design practised for four weeks, then case-study, behavioural and procurement-security rounds. Weeks 13 to 17 are where the FDE content lives: customer discovery and scoping; solution architecture, pricing and the SOW; agents running in production on OpenAI's SDK as well as AWS Bedrock AgentCore; MCP servers behind role-based access; and evals, observability and handover. Week 12 is given to pair programming with Claude. Weeks 1 to 11 are AI engineering: agent foundations, then RAG-powered, conversational and multi-agent systems; protocols (ACP, MCP, A2A) and hybrid search; evaluation, observability, safety and fine-tuning; and a capstone on enterprise multi-agent systems.",
        diff: "Interview realism. The last six weeks copy the rounds FDE hiring panels run, and the FDE block ahead of them names every client stage: discovery, SOW, pricing and handover.",
        keep: "The page publishes no fee. Interview practice fills roughly a quarter of the course, so there is less build time than 23 weeks implies, and system design appears as interview practice rather than a module you build in. The certificate is Arizona State University's, issued via its Thunderbird School of Global Management, and it applies to weeks 1 to 11 only. Recommended background: working Python and software engineering experience.",
        spec: {
            best: "Practising software engineers who want structured FDE interview preparation",
            duration: "23 weeks; 10 to 12 hours weekly",
            fee: "Not published",
            placement: "Interview preparation inside the program",
        },
    }),
    CLOUDSOFT,
    own(VARSITY({ classroom: "No; optional 2-day IIT Delhi immersion", presence: "No Hyderabad site; a 2-day campus immersion at IIT Delhi is optional" }), {
        duration: "145 hrs (76 live) across 6 months",
        fee: "INR 1,80,000 plus GST",
        total: "INR 2,12,400 with GST",
        format: "Live online at weekends",
        cert: "IIT Delhi's CEP",
        placement: "Not offered by IIT Delhi",
        placementCalled: "CEP, IIT Delhi offers none",
        placementWhat: "From Varsity, separately: AI mock interviews, a job digest from its hiring partners, and resume reviews",
        grid: ["Yes, across two units", "Yes, MCP included", "Yes, a unit of it", "Yes, deployment plus observability", "Responsible AI and security", "Solution design only, no system design", "Discovery named; handover not named"],
        rating: "No independent rating located",
        what: "Start with the hours: 145 across 24 weeks, split into 38 self-paced hours of replays and reading, 31 hours of capstone and lab work, and 76 hours of live lectures at weekends. Four phases hold the content. Phase one: discovery, prompting, production Python, evaluation and AI foundations. Phase two: RAG architecture over two units, then agentic systems, LLM evaluation with observability, and quick prototyping for customers. Phase three: solution design, security with responsible AI, latency and cost, production deployment, enterprise integration and fine-tuning. Phase four is about the craft of demos, product sense and vertical playbooks.",
        diff: "Defending the work in person. Four mini-capstones lead to a final capstone defended live before subject-matter experts, and the certificate is issued by IIT Delhi's Continuing Education Programme (CEP).",
        keep: "The institute rules placement out in writing: the page says CEP, IIT Delhi does not provide it. Live teaching makes up 76 hours of the 145; Sundays carry 10 AM to 1 PM and Saturdays 10 AM to 3:30 PM. A2A goes unnamed, so does handover, and solution design stands in for system design.",
        spec: {
            best: "AI builders who want IIT Delhi CEP certification and are comfortable running their own job hunt",
            duration: "6 months, totalling 145 hours (live: 76)",
            fee: "INR 1,80,000 plus 18% GST (INR 2,12,400 all in)",
            placement: "IIT Delhi: none. Varsity: a role-readiness layer",
        },
    }),
    own(FUTURENSE({ classroom: "No; optional 2-day IIT Roorkee immersion", presence: "No Hyderabad site; optional 2-day IIT Roorkee campus immersion, about INR 10,000 extra" }), {
        duration: "About 85 hrs in 3 months",
        fee: "INR 49,999 plus GST",
        total: "Roughly INR 59,000",
        format: "Online, roughly 85 hours across 3 months",
        cert: "IIT Roorkee's CEC",
        placement: "Career support",
        placementCalled: "Career support",
        placementWhat: "Mentor referrals, mock interviews, LinkedIn and resume help, and the Futurense job board",
        grid: ["Learning outcome only, no module", "Agents as an outcome; MCP absent", "No", "Partly: ML pipelines and deployment", "Guardrails as an outcome only", "No", "Discovery and scoping; handover absent"],
        rating: "Trustpilot 3.7 from 37 reviews (Futurense overall)",
        what: "Three months, six modules. Client work comes last, in a module on consulting, deployment and prototyping that teaches discovery and scoping with clients and the step from proof of concept to deployment. Working backwards, the five before it are deep learning and NLP; ML foundations and the model lifecycle; LLM workflows with prompt engineering; data and pipeline thinking; and, at the very start, problem structuring and the FDE mindset. The page lists RAG, agentic workflows, guardrails and LLMOps among its learning outcomes, not as modules.",
        diff: "An ML-first route. Deep learning, NLP and the model lifecycle take up two of its six modules; the client side (discovery, scoping, and moving a proof of concept to deployment) is compressed into the closing module.",
        keep: "RAG, agents and guardrails arrive as outcomes rather than modules, and MCP, fine-tuning and handover are not mentioned. You leave with a single capstone. The admission bar: a short aptitude test, a degree with 50% marks, and basic Python.",
        spec: {
            best: "Early-career engineers wanting a brief, IIT-branded starting point",
            duration: "About 85 hours, 10 a week, over 3 months",
            fee: "INR 49,999 plus 18% GST",
            placement: "Futurense career support",
        },
    }),
    own(AIIQ({ classroom: "No; online for individual learners", presence: "No Hyderabad site; onsite delivery in Pune and Bangalore is for corporate teams" }, AIIQ_LOCAL), {
        duration: "12 to 16 weeks, with 50 hrs live",
        fee: "INR 40,500 with GST (offer price)",
        total: "INR 40,500; list price INR 64,888",
        format: "Online classes led by trainers",
        cert: "Completion certificate",
        placement: "Placement assistance (no guarantee)",
        placementCalled: "Placement assistance",
        placementWhat: "Interview preparation and job-search help; the page is explicit that this is no job guarantee",
        grid: ["Yes, built on customer data", "Yes, MCP gets a full module", "A decision point, not a module", "Yes: Docker and cloud, without Kubernetes", "Yes: guardrails and prompt injection", "Solution architecture only, no system design module", "Yes, all three named"],
        rating: "Google 5.0 (47)",
        what: "Over 12 to 16 weeks it packs 50 live hours into eleven modules. The client thread runs through the list: first the FDE role, then problem framing with customer discovery, then solution architecture with rapid prototyping. The technical middle is Python with data pipelines, LLM APIs in production, RAG built on customer data, agentic workflows that use tools, MCP for integrating enterprise systems, and deployment with Docker into air-gapped and VPC setups. Observability, scale and security follow, and pilot delivery, evaluation and handover close it. The capstone is one complete customer engagement.",
        diff: "A module for every client stage. Customer discovery, MCP integration, deployment into air-gapped or VPC setups and the pilot handover each get their own module, and a capstone engagement joins them up.",
        keep: `${AIIQ_LOCAL} Fifty live hours must stretch across build, deployment and handover, which is tight. Kubernetes, A2A and system design are not on the list. Nor is the certificate issuer, and the page contradicts itself on structure, giving both an 11-module and a 15-unit outline.`,
        spec: {
            best: "Developers wanting a compact online FDE syllabus that is current",
            duration: "12 to 16 weeks; 50 hours live",
            fee: "INR 40,500 incl. GST on offer; INR 64,888 at list",
            placement: "Placement assistance, explicitly not a job guarantee",
        },
    }),
    own(ADASCI({ classroom: "No; online", presence: "No Hyderabad site; India office in Bengaluru" }), {
        duration: "28 self-paced hrs, or a live 4-week Pro",
        fee: "INR 15,999; Pro INR 34,999",
        total: "Page silent on taxes",
        format: "Self-paced, or a live 4-week incubator",
        cert: "ADaSci, after an exam pass",
        placement: "None stated",
        placementCalled: "None stated",
        placementWhat: "Nothing on careers or placement is described",
        grid: ["Yes, hybrid search too", "Yes, MCP and A2A both", "A single lesson", "Yes: Kubernetes plus observability", "Yes, on the OWASP LLM Top 10", "Design documents in the C4 model", "Discovery named; handover not a lesson"],
        rating: "Google 2.3 (3), from a single office listing",
        what: "Two tiers. The standard CFDE packs five modules into 28 self-paced hours and ends in a proctored exam: 60 minutes, 50 questions, a 70% pass mark. Its modules: client work (scoping and a discovery workshop, with a solution design document as the deliverable); safety (guardrails, observability, CI-gated evals, and the OWASP LLM Top 10); cloud deployment on GCP and Bedrock; RAG and agents in AutoGen, CrewAI and LangGraph over A2A and MCP; and the FDE role alongside Kubernetes, Docker and Git. On top sits CFDE Pro, a live incubator of 4 weeks: four shipped projects and Saturday masterclasses.",
        diff: "A lot of ground for so few hours. The five modules reach OWASP-based safety with CI-gated evals, cloud deployment, agents over A2A and MCP, and a discovery workshop (deliverable: a solution design document). One proctored exam then tests the lot.",
        keep: "No pass, no credential: the exam after the 28 self-paced hours decides it, and a different section of the page mentions 7 modules and 30 hours. Placement services are not described, and handover is not a lesson. Twenty-eight hours, or four weeks of incubator, will not build up the deployed work an FDE interviewer wants you to talk through.",
        spec: {
            best: "Engineers who already ship production work and want an FDE credential anyone can verify",
            duration: "28 hours self-paced, or a live Pro track of 4 weeks",
            fee: "INR 15,999 (Pro: INR 34,999, founding price)",
            placement: "None stated",
        },
    }),
]);

const N = PROGRAMS.length;
const LB = PROGRAMS[0];
const byShort = (s) => PROGRAMS.find((pr) => pr.short === s);
/** discovery and handover both taught by name (the grid's last column starts "Yes") */
const CLIENT = PROGRAMS.filter((pr) => pr.grid[6].startsWith("Yes")).length;
/** a centre, campus or classroom in Hyderabad you can visit */
const LOCAL = 3;

/* ---------- this blog's own tables, built from PROGRAMS (own headings, captions and column order) ---------- */

const glanceTable = {
    type: "table",
    head: ["#", "Provider", "Program", "Fee as listed", "Length", "Classroom in Hyderabad?", "Placement offer", "Certificate from"],
    rows: PROGRAMS.map((pr, i) => [String(i + 1), pr.provider, pr.program, pr.fee, pr.duration, pr.classroom, pr.placement, pr.cert]),
    highlight: [0],
};

/** fee order kept lowest to highest, as the caption says; a program with no published fee goes last */
const feeRows = [...PROGRAMS].sort((x, y) => (x.feeSort ?? Infinity) - (y.feeSort ?? Infinity));
const costTable = {
    type: "table",
    head: ["Program", "Length", "Fee as listed", "All-in, with taxes"],
    rows: feeRows.map((pr) => [`${pr.short} (${pr.program})`, pr.duration, pr.fee, pr.total]),
    caption: `Ordered by published INR fee, lowest to highest, and programs without a published fee close the list. Figures from each official page, ${DATE}. GST is inside some fees and added at 18% on others; “Page silent on taxes” marks a page that says neither.`,
};

const skillsGrid = {
    type: "table",
    head: ["Program", "Client discovery & handover", "RAG", "Agents & MCP", "Fine-tuning", "Deployment & monitoring", "Security & guardrails", "System design"],
    rows: PROGRAMS.map((pr) => [pr.short, pr.grid[6], ...pr.grid.slice(0, 6)]),
    highlight: [0],
    caption: `Each cell summarises the module list a program published, as read on ${DATE}. Where a cell says “outcome”, the page names that skill among its learning outcomes without giving it a module.`,
};

const careerTable = {
    type: "table",
    head: ["Program", "What the page includes", "Label it uses"],
    rows: PROGRAMS.map((pr) => [pr.short, pr.placementWhat, pr.placementCalled]),
    highlight: [0],
    caption: `Copied from each official program page on ${DATE}: the services listed, then the name the provider gives them.`,
};

const ratingTable = {
    type: "table",
    head: ["Provider", "Ratings found, with review counts"],
    rows: PROGRAMS.map((pr) => [pr.provider, pr.rating]),
    highlight: [0],
    caption: `Collected on ${DATE} from Google, Course Report, Trustpilot and SwitchUp; the number in brackets is how many reviews sit behind each score.`,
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

const H_FEES = `What Each of the ${N} Costs, Cheapest First`;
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
        why: "The only single track here that takes you through build, deploy, secure and hand over, with client work scored as projects. Teaching is live online, and the KPHB centre in Hyderabad handles counselling visits.",
        href: `#${reviewId(LB)}`,
        facts: ["12 months, 400+ live hours", "Live online; counselling at KPHB", "EMI at no cost: 6, 9 or 12 months"],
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
            why: "72 live hours online across 13 weeks, with optional immersion days at Kandi. Entry needs 2+ years of experience; career support is not described.",
            href: `#${reviewId(byShort("IIT Hyderabad"))}`,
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
    quick("Learnbay, rated 4.7 by learners on Google, takes rank one: a single track spanning build, deploy, secure and hand over, the largest count of published live hours, and client work graded as projects. Want IIT Hyderabad instead? Its AI Launchpad course runs 13 weeks with 72 live hours for engineers with 2+ years behind them, and describes no career support."),
    glanceTable,
    { type: "note", html: `<p><strong>How we scored:</strong> seven criteria, running from client work to Hyderabad access, applied to each official page as published on ${DATE}. <a href="#${slug(H_METHOD)}">Method in full</a>.</p>` },
    h3(H_FEES),
    costTable,
    {
        type: "topPick",
        badge: "Top Rated by Learners · #1 for 2027",
        title: "Learnbay Forward Deployed AI Engineer Program",
        html: "Aimed at <strong>IT professionals with 1+ years in the industry</strong> who plan to take AI through scoping, building, deployment and handover inside a client's systems, taught live, with graded client projects and placement support.",
        points: ["Build, deploy, secure, hand over: one track", "Weekday or weekend live classes", "KPHB centre for counselling visits", "80+ guided projects, plus AI Co-Lab", "350+ hiring partners for placement support"],
        primary: "Book Live Demo Session",
        secondary: { label: "Hyderabad FDE Fees & KPHB Centre", href: CITY },
        rating: "4.7 on Google · 2,599 reviews",
        download: "Download syllabus",
    },
];

const syllabus = [
    h2(H_SYLLABUS, "Syllabus compared"),
    quick(`Seven layers, and only Learnbay teaches every one as a module. Discovery and handover are named in ${CLIENT} of ${N} syllabi; a full AI system design module exists only at Learnbay; fine-tuning gets more than a passing decision in just three.`),
    p("Brochures blur the difference; this grid does not. The client column comes first, because that is precisely where a real FDE course parts ways with a relabelled GenAI course; the build and production columns follow it. Every cell paraphrases a published module list."),
    skillsGrid,
    p("What the grid shows, in three points:"),
    p(`<strong>The client column splits the field.</strong> ${CLIENT} programs name both discovery and handover: Learnbay, IIT Hyderabad, upGrad + IIIT Bangalore, Interview Kickstart, Cloud Soft Solutions and AIIQ Labs. Three more stop at discovery with no handover module (ADaSci, Varsity + IIT Delhi CEP and Scaler); Futurense + IIT Roorkee CEC reaches discovery and scoping, no further.`),
    p("<strong>System design is thin almost everywhere.</strong> Learnbay is alone in running a full module on enterprise architecture and AI system design. Cloud Soft Solutions gets there through one high-level design session, Interview Kickstart through four weeks of interview drills and Scaler through a project that redesigns for scale. Varsity + IIT Delhi CEP, AIIQ Labs and upGrad + IIIT Bangalore get no further than solution design or solution architecture. IIT Hyderabad and Futurense + IIT Roorkee CEC have no such module, and ADaSci's ends at a design document."),
    p("<strong>Fine-tuning, mostly a footnote.</strong> Three programs teach it: Learnbay (LoRA and QLoRA), Interview Kickstart (a week) and Varsity + IIT Delhi CEP (a unit). The rest give it a lesson, frame it as a choice against RAG, or skip it; IIT Hyderabad mentions it only in comparison with RAG."),
    { type: "note", html: "<p><strong>Quick tip:</strong> One question for every provider: “Show me the module where I run discovery with a client and hand the system to their team, and tell me how it is marked.” A lecture for an answer means the course ends at the demo.</p>" },
    syllabusPdf,
];

const placement = [
    h2(H_PLACEMENT, "Placement compared"),
    quick("Learnbay alone sizes its hiring network: referrals through 350+ partners. IIT Hyderabad's page is silent on career support, CEP, IIT Delhi says it offers no placement assistance, and no program among the ten publishes a job guarantee."),
    p("“Placement” means something different on every page here. The table records only what each official page lists."),
    careerTable,
    p("Two takeaways."),
    p("<strong>Mock interviews and resume reviews are table stakes.</strong> Nearly every program has them. Cloud Soft Solutions layers on portfolio work and a 5,500+ placements figure, though that counts every program it runs, not just FDE. Learnbay layers on 5+ mock interviews shaped around FDE rounds (client discovery, deployment and AI system design) plus interview calls via 350+ hiring partners."),
    p("<strong>At three, the institute itself offers nothing.</strong> No career support appears on IIT Hyderabad's page; Varsity + IIT Delhi CEP states in writing that the institute provides none, though Varsity runs a role-readiness layer of its own; ADaSci describes no career service."),
    {
        type: "demoCta",
        title: "Walk through Learnbay's placement process live",
        text: "Book a demo; a counsellor then walks through the FDE mock interview rounds, how referrals work and the 350+ partner network.",
        cta: "Book a Demo Session",
        formLocation: "blog_placement",
    },
];

const byBackground = [
    h2("Matching an FDE Course to Your Background in Hyderabad", "By background"),
    quick("Backend, data, cloud and support engineers start closest, since each already does a share of the FDE job. Choose the course that covers the share you lack, and a specialisation pointed at the clients you want."),
    p("Consider two people in the same Gachibowli banking GCC. The data engineer already lives in SQL, messy data and access rules, and lacks LLM engineering, agents and practice running discovery calls. The support engineer two desks away has the client side covered and lacks production engineering depth."),
    backgroundTable,
    p("<strong>Where Learnbay's track splits.</strong> Its FDE program ends in one of three specialisations, so the final phase fits the clients you intend to work with:"),
    tracks,
    p("Specialisation tracks inside an FDE program are not offered by any other program here; Scaler's electives are a single track covering deployment, reliability and security."),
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
            "Certified by IIT Patna, IBM and Microsoft; meet counsellors at KPHB",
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
        "IIT Patna, IBM and Microsoft certify it; classes are live online, with counselling visits at KPHB in Hyderabad.",
    ],
    afterFirst: {
        type: "cityCta",
        title: "Joining from Hyderabad?",
        text: "This program's Hyderabad page carries fees, EMI and class timings, along with the KPHB centre where counsellors meet you in person.",
        points: ["Weekday or weekend live online classes", "Counselling at KPHB, NSL Centrum Mall", "EMI at no cost: 6, 9 or 12 months"],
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
    p(`The demand now has job titles attached. Johnson & Johnson posted a pair of Manager, Forward Deployed Engineer openings in Hyderabad on 20 November 2026 (${ext(JNJ_FDE, "J&J careers")}). Workato's AI Collaboration Hub opened in HITEC City in July 2026, set up to co-create enterprise AI with customers and partners (${ext(WORKATO, "Workato")}). IIT Hyderabad then hosted an FDE Summit on 28 November that drew 170+ practitioners, students and engineers (${ext(HANS_SUMMIT, "The Hans India")}).`),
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
 * campus or classroom in Hyderabad you can visit. Every cell is read off this article's own tables.
 *  IIT Hyderabad: placement "Not stated"; build and production "Partly" (fine-tuning a comparison, no system design).
 *  Cloud Soft Solutions: fee "Partly" (taxes not stated); build and production "Partly" (fine-tuning an option, HLD only).
 */
const CRITERIA_HEAD = ["Program", "Client work", "Build depth", "Production depth", "Live teaching", "Hyderabad access", "Fee transparency", "Placement support"];
const CRITERIA = {
    "Learnbay + IIT Patna + IBM": ["Yes", "Yes", "Yes", "Yes", "Yes", "Yes", "Yes"],
    "IIT Hyderabad AI Launchpad": ["Yes", "Partly", "Partly", "Yes", "Yes", "Yes", "Not stated"],
    "upGrad + IIIT Bangalore": ["Yes", "Partly", "Partly", "Not stated", "No", "Yes", "Yes"],
    Scaler: ["Partly", "Partly", "Yes", "Yes", "No", "Partly", "Yes"],
    "Interview Kickstart": ["Yes", "Yes", "Partly", "Yes", "No", "No", "Partly"],
    "Cloud Soft Solutions": ["Yes", "Partly", "Partly", "Yes", "Yes", "Partly", "Yes"],
    "Varsity + IIT Delhi CEP": ["Partly", "Yes", "Partly", "Partly", "No", "Yes", "Partly"],
    "Futurense + IIT Roorkee CEC": ["Partly", "Partly", "Partly", "Not stated", "No", "Yes", "Yes"],
    "AIIQ Labs": ["Yes", "Partly", "Partly", "Yes", "No", "Yes", "Yes"],
    ADaSci: ["Partly", "Partly", "Partly", "Partly", "No", "Partly", "No"],
};

/** the scorecard's column order on this page: Program, Client work, Hyderabad access, Live teaching, Build depth,
 *  Production depth, Placement support, Fee transparency (the CRITERIA rows above stay in CRITERIA_HEAD order) */
const SCORE_ORDER = [0, 1, 5, 4, 2, 3, 7, 6];
/** the most criteria any program other than Learnbay fully meets */
const NEXT_BEST = Math.max(...Object.entries(CRITERIA).filter(([k]) => k !== LB.provider).map(([, r]) => r.filter((c) => c === "Yes").length));

const scorecard = criteriaTable(PROGRAMS, CRITERIA_HEAD, CRITERIA, DATE).map((b) => {
    if (b.type === "h3")
        return h3("Scorecard: How the Hyderabad Shortlist Fares on Seven Criteria");
    if (b.type === "p")
        return p(`No other program fully meets more than ${NEXT_BEST}; Learnbay alone fully meets all ${CRITERIA_HEAD.length - 1}. The cells are read off this article's fee, access, placement and syllabus tables:`);
    if (b.type === "table")
        return {
            ...b,
            head: SCORE_ORDER.map((i) => b.head[i]),
            rows: b.rows.map((r) => SCORE_ORDER.map((i) => r[i])),
            caption: `Reading the cells: “Yes” is fully met, “Partly” is part met, “No” is unmet, and “Not stated” is a gap on the official page. All read on ${DATE}.`,
        };
    return b;
});

const method = [
    h2(H_METHOD, "How we scored"),
    quick(`Module lists decided the scores; marketing did not. Fee, length and placement terms were checked on each official page on ${DATE}.`),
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
        html: "<p><strong>Note:</strong> Every provider names it differently (“placement assistance,” “career support,” “interview preparation”), and three describe nothing at all. There is no job guarantee anywhere; for what each provider does offer, go to the placement section.</p>",
    },
];

const others = [
    h2(`Beyond These ${N}: Ameerpet and Kukatpally Institutes, Plus Online Picks`, "Other options"),
    quick("Ameerpet and Kukatpally are where Hyderabad's FDE classrooms cluster. Where fees are published they run from INR 28,000 to INR 2,00,000; several institutes publish none; none teaches fine-tuning as a module."),
    p("Five local institutes dominate any city search for FDE training:"),
    {
        type: "ul",
        items: [
            "<strong>NareshIT, Ameerpet (with KPHB and JNTU branches).</strong> Two separate FDE pages. The first advertises a 4-month live online course for INR 35,000 (tax not stated); the second lays out a 16-week syllabus in 16 sections, running from production Python to go-live and handoff, without a fee. MCP, Kubernetes fundamentals and handover are named, but fine-tuning and a system design module are not. The Ameerpet head office is rated 4.4 on Google from 7,787 reviews.",
            "<strong>Quality Thought, Ameerpet.</strong> The FDE page describes a 20-week part-time program run as a hybrid weekend cohort (Ameerpet or online), capped at 30 seats per cohort, with 10 modules running from the discovery call to adoption and handover; fees are given on request. A separate Quality Thought page quotes INR 2,00,000 for a 6-month track, but the curriculum it links to is titled Full-Stack Python with Gen AI. Google rating: 4.6 (2,358).",
            "<strong>Nexson IT Academy, Ameerpet and Kukatpally.</strong> Six months at roughly 3 hours a day, 6 days a week, with the final month given to system design, discovery, scoping, SOWs, demos and handover. Neither MCP nor fine-tuning is named, and no fee is published. Google rating: 4.7 (246).",
            "<strong>FDE Masters (by Brolly), near JNTU Metro, Kukatpally.</strong> Two tracks: an 18-week Career Program of about 180 live hours (INR 45,000 online, INR 55,000 in the classroom) and a 10-week Advanced Program (INR 40,000 or INR 45,000), plus a two-week live client deployment practicum. The page states that fine-tuning is not covered and is unclear on whether GST is included. Google shows 5.0 from 2 reviews.",
            "<strong>Next IT Career, Ameerpet.</strong> Ten modules and 96 live hours, taught in English and Telugu, starting with Python and SQL and moving through discovery and demo craft to an end-to-end deployment capstone. Fees begin at INR 28,000 (tax not stated). MCP, fine-tuning and Kubernetes are not named. Google rating: 4.9 (824).",
        ],
    },
    p("Google Maps also surfaces a group of near-identical FDE training listings inside Ameerpet's Aditya Enclave, whose websites give no fee, duration or address. We excluded them."),
    p("Three options that are online or self-paced:"),
    {
        type: "ul",
        items: [
            "<strong>Isha Training Solutions, Moula Ali.</strong> Based in Hyderabad, but the course itself is live online only: 12 weeks and 35+ hours, on Tuesday, Thursday and Saturday nights, for INR 14,900 (tax not stated). Topics include agents, RAG, MCP, evals and a client handover; it does not claim placement support.",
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
    p("We could not locate an independent rating for IIT Hyderabad's program. For the others, weigh the count: a perfect score from a handful of reviewers tells you less than a marginally lower one from thousands."),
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
    quick("Only three of the ten give you a Hyderabad address to visit: Cloud Soft Solutions' classroom in Ameerpet, IIT Hyderabad's three optional campus immersion days, and Learnbay's KPHB centre, which is for counselling visits while classes run live online. The other seven are online, some with campus days outside the city."),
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
    h2("Ten Checks Before You Pay for an FDE Course in Hyderabad", "What a good course includes"),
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
            { title: "Assuming a big institute name includes placement.", html: "IIT Hyderabad's page describes no career support; CEP, IIT Delhi states it gives no placement assistance.", cross: true },
            { title: "Totting up hours without asking which are live.", html: "IIT Delhi lists 145 hours, of which 76 are live. A recording cannot review your deployment or follow up with a question.", cross: true },
            { title: "Ignoring the entry requirements.", html: "IIT Hyderabad looks for 2 to 3+ years of experience, and most FDE programs assume you already write production code. Find out what day one expects before paying.", cross: true },
        ],
    },
];

const video = [
    h2("Watch: FDE Courses Ranked Honestly", "Video guide"),
    videoBlock,
    p(`Looking beyond Hyderabad? Our national list sets out the ${a(INDIA_BLOG, "best forward deployed engineer courses in India")}.`),
];

const bottom = [
    h2("Final Call: Which Hyderabad FDE Course Fits You?", "Bottom line"),
    p("Hyderabad's choices fall into three camps."),
    p("Camp one: short courses and exam certificates, from 28 self-paced hours up to a 12-week Ameerpet classroom, which give you the vocabulary and a few projects. Camp two: programs carried by an institution's name, IIT Hyderabad's among them, which look good on a resume but come with limited live hours and little or no career support. Camp three is far smaller: it teaches the complete job of building, deploying, securing and handing over, and backs it with enough live hours and graded client work to give you real interview stories."),
    p("Camp three is where FDE hiring happens. Clients pay for systems running in production; demos do not count."),
    p(`For working IT professionals who want that full path live from anywhere in Hyderabad, the pick is the ${a(PROGRAM_PAGE, "Learnbay Forward Deployed Engineer Program")}. Over 400+ live hours you learn RAG and agents, then deployment, security and system design; meanwhile the client work is marked, not just described: discovery, a prototype built in 48 hours, and a handover package.`),
    p(`Certification comes from three names, Microsoft, IIT Patna (in collaboration with Vishlesan I-Hub Foundation) and IBM, with an AI Co-Lab project certificate on top. The last stretch is spent in one of three specialisations, and the ${a(CO_LAB, "AI Co-Lab")} adds project work with AI startups. For fees, EMI and the KPHB centre, see ${a(CITY, "Hyderabad FDE fees and EMI")}.`),
    p("Other routes, by need. Set on IIT Hyderabad with 2+ years of engineering? Its AI Launchpad practitioner course, noting that no career support is described. A short classroom course in the city? Cloud Soft Solutions, Ameerpet. Already owning production deployments? Scaler's longer, engineering-heavy track. Only interview practice? Interview Kickstart. Only the vocabulary for now? ADaSci's 28-hour CFDE."),
    p("<strong>Or match your situation:</strong>"),
    {
        type: "table",
        head: ["Your situation", "Start here", "Why"],
        rows: [
            ["Live teaching, client projects and interview prep, with 1+ years in IT behind you", a(PROGRAM_PAGE, "Forward Deployed Engineer Program by Learnbay"), "The complete FDE job, one live online track, KPHB centre for counselling visits"],
            ["Engineer with 2+ years who wants the IIT Hyderabad name", "IIT Hyderabad AI Launchpad", "13 weeks, 72 live hours online, optional Kandi campus days; career support not described"],
            ["You want IIIT Bangalore on the certificate", "upGrad + IIIT Bangalore", "120+ hours online in 25 weeks, one campus day, upGrad career support"],
            ["You already own production deployments", "Scaler", "Highest fee here; 197 live sessions weighted towards cloud, backend and frontend"],
            ["Interview practice in FDE format is your main gap, and you already build software", "Interview Kickstart", "Six weeks of interview rounds in FDE format"],
            ["You want a short classroom course in the city", "Cloud Soft Solutions", "12 weeks, 120+ live hours, Ameerpet, INR 30,000 (taxes not stated)"],
            ["You want a brief self-paced start", "ADaSci", "An exam after 28 self-paced hours; placement support not described"],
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
        a: "First place here belongs to the Forward Deployed AI Engineer Program from Learnbay. It is the one track that teaches enterprise RAG, agents over MCP and A2A, LLMOps deployment, security and system design, and then grades client delivery, all across 400+ live hours with IIT Patna, IBM and Microsoft certification. Classes are live online; the KPHB centre in Hyderabad is for counselling visits. Engineers with 2+ years of experience who want IIT Hyderabad can take its AI Launchpad practitioner course instead, which describes no career support.",
    },
    {
        q: "Can I do an FDE course in Hyderabad while working full time?",
        a: "Yes. Learnbay's program is built for it: live classes on weekday evenings or weekend mornings, with 400+ live hours spread over 12 months. IIT Hyderabad's practitioner course is shorter, about 9 live hours a week across 13 weeks, and Cloud Soft Solutions runs 12 weeks either in its Ameerpet classroom or live online.",
    },
    {
        q: "Does IIT Hyderabad run an FDE program?",
        a: "It does, through the AI Launchpad in its Department of Computer Science and Engineering: the Forward Deployed Engineering (FDE) Practitioner Program. Expect 13 weeks and 72 live hours online, with three optional immersion days on campus, for INR 1,00,000 plus GST (INR 1,18,000 total). It asks for 2 to 3+ years of experience, has no AI system design module and describes no placement or career support.",
    },
    {
        q: "What is the fee range for FDE courses in Hyderabad?",
        a: "Across the ten compared, ADaSci's self-paced CFDE is the lowest at INR 15,999 (taxes not stated) and Scaler the highest at INR 3,99,000. Learnbay costs INR 1,59,000 with 18% GST on top, and no-cost EMI spreads that across 6, 9 or 12 months; IIT Hyderabad is INR 1,00,000 plus GST; Cloud Soft Solutions shows INR 30,000 with taxes not stated. Other local institutes that publish fees range from INR 28,000 (Next IT Career) to INR 2,00,000 (on one Quality Thought page).",
    },
    {
        q: "Where in Hyderabad can I take FDE classes in person?",
        a: "From our ten, Cloud Soft Solutions teaches in an Ameerpet classroom and IIT Hyderabad offers optional campus days. Learnbay teaches live online, and its KPHB centre is for counselling visits. Beyond the ten, classroom options come from Quality Thought (hybrid weekend cohort, Ameerpet), Nexson IT Academy (Ameerpet and Kukatpally), FDE Masters (Kukatpally) and Next IT Career (Ameerpet).",
    },
    {
        q: "Do FDE courses in Hyderabad promise a job?",
        a: "None of the ten publishes a job guarantee. Placement assistance opens doors to interviews through referrals, mock interviews and resume work; the offer is still yours to win. Learnbay's support runs 3 years through its Career Desk and takes in the AI Resume Lab, unlimited referrals through 350+ hiring partners and 5+ mock interviews.",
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
        a: "Not in AI, but you do need engineering. Learnbay's FDE program starts GenAI, LLMs and agents from zero, so you need hands-on coding but no earlier AI or ML. IIT Hyderabad wants 2 to 3+ years with Python, APIs, SQL and containers; Scaler targets engineers who own production deployments; for Futurense + IIT Roorkee CEC, basic Python is the entry requirement.",
    },
    {
        q: "Can freshers become forward deployed engineers?",
        a: "Seldom straight away. An FDE stands between the engineering and the client, and most programs listed here want a year or more of IT or coding work first. For a fresher the better order is: strong programming and engineering basics, a first job, then an FDE track.",
    },
    {
        q: "How many months before an FDE job becomes realistic?",
        a: "Lengths in this list span 12 months at Learnbay and Scaler down to 28 self-paced hours at ADaSci. Most working professionals should allow 6 to 12 months alongside the job to get through RAG, agents and deployment, then security and client delivery, while building deployed projects that stand up in FDE interviews.",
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

// the facts tiles count from the program data; LOCAL is the three rows with "Yes" for Hyderabad access
if (Object.values(CRITERIA).filter((r) => r[4] === "Yes").length !== LOCAL)
    throw new Error("fde-hyderabad-blog: the Hyderabad access count no longer matches");

const built = buildFdeBlog({
    slug: FDE_HYDERABAD_BLOG_SLUG,
    // 61 characters
    title: `${N} Best Forward Deployed Engineer Courses in Hyderabad (2027)`,
    description: `Ranking the ${N} best forward deployed engineer (FDE) courses in Hyderabad by syllabus, client projects, fees, placement and local campus access.`,
    canonical: URL,
    ogImage: OWN("/images/blog/best-fde-courses-hyderabad-og.webp"),
    keywords: "best forward deployed engineer courses in hyderabad, best fde course in hyderabad, top fde courses in hyderabad, fde course comparison hyderabad, forward deployed engineer institutes in hyderabad, iit hyderabad fde course, fde institutes in ameerpet",
    h1: `Best Forward Deployed Engineer Courses in Hyderabad (2027): ${N} Compared`,
    h1Highlight: `${N} Compared`,
    eyebrow: "FDE careers · Hyderabad · 2027",
    category: "AI careers, Course comparison",
    standfirst: `We examined syllabus, fees and placement terms for ${N} FDE programs available to Hyderabad learners, IIT Hyderabad's new practitioner course and an Ameerpet classroom among them. Just ${CLIENT} teach client discovery and handover by name, just ${LOCAL} have a centre, campus or classroom in the city, and none publishes a job guarantee.`,
    caption: null,
    facts: [
        { value: "515", label: "global capability centres in Hyderabad", href: `#${slug(H_MARKET)}` },
        { value: "₹22-26 LPA", label: "Hyderabad FDE pay at 1-3 years' experience", href: `#${slug(H_SALARY)}` },
        { value: `${CLIENT} of ${N}`, label: "syllabi name discovery and handover", href: `#${slug(H_SYLLABUS)}` },
        { value: `${LOCAL} of ${N}`, label: "offer somewhere to visit in Hyderabad", href: `#${slug(H_LOCAL)}` },
    ],
    published: "2026-12-07T00:00:00+05:30",
    modified: "2026-12-07T00:00:00+05:30",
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
        { label: "Fees", href: `#${slug(H_FEES)}` },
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
