import { ASSET } from "@/v3/lib/asset";
import { AUTHOR, REVIEWER, a, ext, h2, h3, note, p, quick, readTime, slug } from "../fde-blog-kit";
/**
 * /blogs/how-to-become-an-ai-engineer (new, 9 Dec 2026; course-city plan, Blogs sheet row 30).
 * Owns: "how to become ai engineer" (2,400), "ai engineer roadmap" (1,900), "ai roadmap" (1,900). One blog for all three.
 * Does not target: "data science roadmap" (owned by /blogs/data-science-roadmap-beginner-to-specialist, linked),
 * "ai engineer salary in india" (the salary guide, linked), "ai engineer course" (/ai-engineering-master-program),
 * "generative ai learning path" (/blogs/step-by-step-generative-ai-learning-path, linked), or any city term.
 * Structure modelled on data/forward-deployed-engineer-roadmap.json, with its own stages, paths and prose.
 *
 * Sources, all read 9 Dec 2026:
 * - LinkedIn India job search pages ("11,000+ Ai Engineer Jobs in India") and seven job posts (below). Locations are
 *   as stated in each post; LinkedIn's page headings showed other cities for some posts.
 * - Michael Page India, AI Systems Engineer (Bangalore), ref JN-082026-7091342.
 * - Business Today, 21 Aug 2026 (LinkedIn India head: 311,000 AI-related jobs in India since 2023).
 * - Taggd, "AI engineer salary", 21 Apr 2026 (fresher and mid-level bands).
 * - AWS AI Practitioner and ML Engineer Associate pages; Microsoft Learn AI-103 and retired AI-102 pages; Google Cloud
 *   Professional ML Engineer; Databricks GenAI Engineer Associate; NVIDIA NCA-GENL.
 * - Model Context Protocol docs; OWASP Top 10 for LLM Applications (version 2025); Chip Huyen's AI Engineering repo.
 * Program facts: src/content/locations/course-city/course-ai.ts and programs/genai-and-agentic-ai-master-program.ts.
 */
const SLUG = "how-to-become-an-ai-engineer";
const URL = `https://www.learnbay.co/blogs/${SLUG}`;
const PROGRAM = "/genai-and-agentic-ai-master-program";
const AI_INDIA = "/datascience/india/artificial-intelligence-ai-course-training-india";
const B = (s) => `/blogs/${s}`;
// sources (read 9 Dec 2026)
const LI_AI = "/images/job-posts/linkedin-ai-engineer-jobs-india.webp"; // our own screenshot, no job-board link (client, 17 Dec 2026)
// job post, no longer linked (client, 11 Dec 2026: no job-post links; the post is gone and no copy could be captured): LinkedIn, WonderBotz Junior AI Engineer
const JOB_DIGITALS = "/images/job-posts/in-jobs-view-generative-ai-engineer-freshers-2026-27-computer-science-or.webp";
const JOB_TARK = "/images/job-posts/in-jobs-view-ai-ml-engineer-at-tark-innovation-private-limited.webp";
const JOB_MP = "/images/job-posts/michaelpage-job-detail-ai-systems-engineer-ref-jn.webp";
const JOB_SIMFORM = "/images/job-posts/in-jobs-view-artificial-intelligence-engineer-at-simform.webp";
const JOB_LITMUS7 = "/images/job-posts/in-jobs-view-senior-engineer-ai-at-litmus7.webp";
const JOB_OPTUM = "/images/job-posts/in-jobs-view-senior-ai-ml-engineer-at-optum-india.webp";
const BT_LINKEDIN = "https://www.businesstoday.in/india-at-100/story/india-added-311000-ai-related-jobs-since-2023-linkedin-india-head-kumaresh-pattabiraman-550569-2026-08-21";
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";
const AWS_AIP = "https://aws.amazon.com/certification/certified-ai-practitioner/";
const AWS_MLA = "https://aws.amazon.com/certification/certified-machine-learning-engineer-associate/";
const MS_AI103 = "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-apps-and-agents-developer-associate/";
const MS_AI102 = "https://learn.microsoft.com/en-us/credentials/certifications/azure-ai-engineer/";
const GCP_PMLE = "https://cloud.google.com/learn/certification/machine-learning-engineer";
const DBX_GENAI = "https://www.databricks.com/learn/certification/genai-engineer-associate";
const NVIDIA_GENL = "https://www.nvidia.com/en-us/learn/certification/generative-ai-llm-associate/";
const MCP = "https://modelcontextprotocol.io/docs/getting-started/intro";
const OWASP_LLM = "https://owasp.org/www-project-top-10-for-large-language-model-applications/";
const HUYEN = "https://github.com/chiphuyen/aie-book";
const HF_COURSE = "https://huggingface.co/learn/llm-course/chapter1/1";
const H_ROLE = "What Does an AI Engineer Do in 2027?";
const H_GLANCE = "The AI Engineer Roadmap: 5 Stages at a Glance";
const H_JOBS = "What AI Engineer Job Posts Ask For: 7 Read on 9 Dec 2026";
const H_PATHS = "How to Become an AI Engineer From Your Starting Point";
const H_TIME = "How Long Does It Take to Become an AI Engineer?";
const H_DEGREE = "Do You Need a Degree or Advanced Maths for AI Engineering?";
const H_CERTS = "Which AI Certifications Are Worth Your Money?";
const H_90 = "Your 90-Day Plan to Start the AI Roadmap";
const H_PROGRAM = "Should You Learn Alone or Join a Program?";
const COVER = `${ASSET}/images/blog/how-to-become-an-ai-engineer-cover-1200.webp`;
const COVER_ALT = "AI engineer roadmap for 2027 in five stages: Python, machine learning, deep learning, RAG and agents, then LLMOps";
/* ---------- intro ---------- */
const intro = [
    quick("To become an AI engineer, learn Python and software basics, then core machine learning, then build LLM applications with RAG and evaluation, then AI agents, and finally deploy and monitor them in the cloud (LLMOps). From zero, plan on about 12 months of steady study; working developers often need 4 to 6."),
    p(`This guide on <strong>how to become an AI engineer</strong> is built as an <strong>AI engineer roadmap</strong>: five stages, each with months, skills, tools and a project that proves it. It suits learners in India, from freshers to non-tech professionals.`),
    p(`We also checked the skills list against seven AI engineer job posts we read on 9 Dec 2026, not against a course brochure.`),
    p(`For pay by experience, see our ${a(B("ai-engineer-salary-in-india"), "AI engineer salary guide for India")}. If client-facing delivery appeals, compare this with the ${a(B("forward-deployed-engineer-roadmap"), "forward deployed engineer roadmap")}.`),
    {
        type: "table",
        head: ["Quick fact", "Answer"],
        rows: [
            ["Core language", "Python, plus enough SQL and Git to work in a team codebase"],
            ["Stages", "5: software basics, machine learning, LLM apps and RAG, agents, LLMOps"],
            ["Time from zero", "About 12 months at 10-12 hours a week (our planning estimate)"],
            ["Time for a working developer", "About 4-6 months, starting at Stage 3"],
            ["Open roles", `11,000+ AI engineer jobs listed in India on ${ext(LI_AI, "LinkedIn, 9 Dec 2026")}`],
            ["Entry pay", `₹6-10 LPA for 0-2 years in AI roles (${ext(TAGGD, "Taggd, Apr 2026")}); market data, not a course outcome`],
            ["Degree", "Asked for in 4 of the 7 posts we read; one accepts equivalent experience"],
            ["Certification", "Optional; none of the 7 posts listed one as a requirement"],
        ],
        caption: "Time estimates are ours, for planning. Job and pay figures are sourced inline and read on 9 Dec 2026.",
    },
    { type: "mobileCover", src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
];
/* ---------- the role ---------- */
const role = [
    h2(H_ROLE, "The role in 2027"),
    p("An AI engineer builds software products on top of AI models. In 2027 that mostly means large language models: wiring them to company data, turning them into agents that take actions, and keeping them accurate, safe and affordable in use."),
    p("Training models from scratch is rare in this role. Instead, most of the work is application engineering: retrieval, prompts and structured outputs, tool integrations, evaluation suites, and the deployment and monitoring that keeps a system honest after launch."),
    h3("Three shifts that define the role now"),
    {
        type: "ul",
        items: [
            "<strong>GenAI is the default workload.</strong> LLMs, RAG and vector databases fill most AI engineer posts today; six of the seven posts we read mention RAG.",
            `<strong>Agents moved from demos to backlogs.</strong> Teams want systems that call tools, plan multi-step work and hand off to humans. Protocols such as ${ext(MCP, "the Model Context Protocol (MCP)")}, an open standard for connecting AI apps to data and tools, are now part of the toolkit.`,
            "<strong>LLMOps became a job skill.</strong> Tracing, cost per request, latency budgets, versioned prompts and evaluation gates in CI are what separate a prototype from something a business will run.",
        ],
    },
    {
        type: "table",
        head: ["Role", "Main output", "Day-to-day focus", "Typical first tools"],
        rows: [
            ["AI engineer", "AI features and agents inside products", "LLM apps, RAG, agents, evaluation, deployment", "Python, LLM APIs, LangGraph, vector DBs, Docker"],
            ["Machine learning engineer", "Trained models in production", "Training, features, serving, model monitoring", "PyTorch, scikit-learn, MLflow, Spark"],
            ["Data scientist", "Analyses, forecasts, experiments", "Statistics, modelling, business questions", "SQL, pandas, notebooks, BI tools"],
            ["Forward deployed engineer", "AI systems running at a client", "AI engineering plus discovery, integration, handover", "All of the above, in the client's stack"],
        ],
        caption: "How the four roles usually divide the work. Titles overlap, and many posts mix them.",
    },
    p(`Demand is real but uneven. LinkedIn's India head said India added about 311,000 AI-related jobs since 2023 (${ext(BT_LINKEDIN, "Business Today, Aug 2026")}).`),
    p(`Taggd also puts mid-level AI roles (3-6 years) at ₹12-30 LPA (${ext(TAGGD, "Taggd, Apr 2026")}); these are market figures, not Learnbay outcomes.`),
    p(`If you are still choosing between the two disciplines, our explainer on ${a(B("ai-vs-machine-learning"), "AI vs machine learning")} sets out where they split, and the ${a(B("machine-learning-roadmap"), "machine learning roadmap")} covers the model-building path in depth.`),
];
/* ---------- the roadmap ---------- */
const glance = [
    h2(H_GLANCE, "Roadmap at a glance"),
    p("The AI engineer roadmap has five stages: software basics, machine learning essentials, LLM applications with RAG, AI agents, and LLMOps. Do them in order; each stage ends with a project you can demo and explain in an interview."),
    {
        type: "table",
        head: ["Stage", "Months (from zero)", "Skills", "Tools", "Proof project"],
        rows: [
            ["1. Software basics", "1-2", "Python, Git, SQL, REST APIs, testing", "Python, FastAPI, PostgreSQL, pytest, GitHub", "A small API over a public dataset, with tests"],
            ["2. ML essentials", "3-4", "Supervised learning, validation, metrics, embeddings, transformer basics", "scikit-learn, pandas, PyTorch basics", "A classifier with an honest evaluation report"],
            ["3. LLM apps and RAG", "5-7", "Prompting, structured output, chunking, hybrid search, re-ranking, evaluation", "An LLM API, LangChain or LlamaIndex, a vector DB, RAGAS", "A document assistant with measured answer quality"],
            ["4. AI agents", "8-9", "Tool calling, planning loops, memory, MCP, guardrails, human approval", "LangGraph, CrewAI or AutoGen, MCP servers", "An agent that completes a real task with an approval step"],
            ["5. LLMOps", "10-12", "Containers, cloud AI services, CI with eval gates, tracing, cost control", "Docker, AWS Bedrock or Azure or Vertex AI, Langfuse or LangSmith", "Stages 3 and 4 deployed, monitored and costed"],
        ],
        caption: "Months assume 10-12 hours of study a week from zero; they are our planning estimate, not a sourced figure.",
        highlight: [2],
    },
    p(`Stage 3 is the centre of gravity: it is where most job posts focus and where portfolios are judged. Also, for project ideas at every stage, see our list of ${a(B("ai-projects"), "AI projects for your portfolio")}.`),
    {
        type: "skillGapCta",
        title: "Not sure which stage you are at?",
        text: "A 10-minute online test checks your Python, ML and GenAI skills against the AI engineer role and shows where to start.",
        cta: "Check Your AI Skill Gap",
        formLocation: "blog_ai_roadmap_skillgap",
    },
    h3("Stage 1 (Months 1-2): Python, Git, SQL and APIs"),
    p("AI engineering is software engineering first. In fact, every post we read asks for Python, and most add APIs, Git or databases. So skip this stage only if you already ship code that other people review."),
    {
        type: "ul",
        items: [
            "<strong>Python to a working level:</strong> functions, classes, typing, virtual environments, async basics and reading other people's code.",
            "<strong>Git as a habit:</strong> branches, pull requests and small commits with clear messages.",
            "<strong>SQL:</strong> joins, aggregations and window functions, because every AI system ends up reading business data.",
            "<strong>APIs:</strong> build one with FastAPI, call others, handle errors, timeouts and retries.",
            "<strong>Tests:</strong> pytest for your own functions, so later stages do not break silently.",
        ],
    },
    p("<strong>Proof project:</strong> a FastAPI service over an open dataset, such as a city's public transport schedule, with three endpoints, a database, tests and a README. It is done once a stranger can run it from your repository in ten minutes."),
    h3("Stage 2 (Months 3-4): The Machine Learning You Actually Need"),
    p("You need enough machine learning to reason about model behaviour, not to publish papers. In short, the goal is judgement: knowing when a model is overfitting, which metric matters, and why an embedding search returns the wrong document."),
    {
        type: "ul",
        items: [
            "<strong>Supervised learning:</strong> regression, classification, trees and gradient boosting in scikit-learn.",
            "<strong>Validation:</strong> train, validation and test splits, cross-validation and data leakage.",
            "<strong>Metrics:</strong> precision, recall, F1 and AUC, and when accuracy misleads.",
            "<strong>Neural network basics:</strong> what training, loss and gradients mean, with a small PyTorch model.",
            "<strong>Embeddings and transformers:</strong> what a vector represents and how attention works at a high level.",
        ],
    },
    p(`<strong>Proof project:</strong> a churn or loan-default classifier with a one-page report on the metric you chose and why. Also, the full model-building path, with maths, is in our ${a(B("machine-learning-roadmap"), "step-by-step ML learning plan")}.`),
    h3("Stage 3 (Months 5-7): LLM Applications, RAG and Evaluation"),
    p("This is the core of the job. You learn to make an LLM answer from your data, return output other software can trust, and prove with numbers that a change made it better rather than worse."),
    {
        type: "ul",
        items: [
            "<strong>LLM behaviour:</strong> tokens, context windows, temperature, hallucination, and the trade-off between cost, speed and quality.",
            "<strong>Structured output:</strong> JSON schemas and function calling, so answers feed code safely.",
            "<strong>RAG:</strong> parsing PDFs and tables, chunking, embeddings, hybrid search and re-ranking in a vector database.",
            "<strong>Evaluation:</strong> a test set of real questions, retrieval hit rate, faithfulness scores and regression checks with tools such as RAGAS or DeepEval.",
            "<strong>Fine-tuning judgement:</strong> when LoRA is worth the effort, and when better retrieval does the job.",
        ],
    },
    p(`<strong>Proof project:</strong> an assistant over 200+ real documents, with an evaluation table before and after each change. Chip Huyen's ${ext(HUYEN, "AI Engineering (O'Reilly, 2025)")} and the ${ext(HF_COURSE, "Hugging Face LLM course")} both cover this stage.`),
    h3("Stage 4 (Months 8-9): AI Agents, Tool Calling and MCP"),
    p("Agents turn an assistant into a system that does work: looking up an order, drafting a reply, filing a ticket. The hard part is not the framework but control, meaning limits, approvals and recovery when a step fails."),
    {
        type: "ul",
        items: [
            "<strong>Tool calling:</strong> defining tools, validating arguments and handling errors the model did not expect.",
            "<strong>Orchestration:</strong> state graphs and multi-agent patterns in LangGraph, CrewAI or AutoGen.",
            "<strong>MCP:</strong> exposing your own data and tools through an MCP server so any compatible client can use them.",
            "<strong>Human in the loop:</strong> approval steps before any action that spends money or touches customer data.",
            `<strong>Security:</strong> prompt injection and data leakage, using the ${ext(OWASP_LLM, "OWASP Top 10 for LLM Applications")} (version 2025) as a checklist.`,
        ],
    },
    p(`<strong>Proof project:</strong> a support agent that reads a ticket, searches your Stage 3 knowledge base, drafts a reply and waits for approval before sending. Our guide to ${a(B("agentic-ai-vs-generative-ai"), "agentic AI vs generative AI")} explains where agents differ from plain LLM apps.`),
    h3("Stage 5 (Months 10-12): LLMOps, Deployment and Cost"),
    p("A system nobody can run is not a portfolio piece. So this stage puts your Stage 3 and Stage 4 work into the cloud with monitoring, a release process and a cost you can state per thousand requests."),
    {
        type: "ul",
        items: [
            "<strong>Containers:</strong> Docker images for your API and workers, and a basic idea of Kubernetes.",
            "<strong>One cloud in depth:</strong> AWS Bedrock, Azure OpenAI in Microsoft Foundry, or Google Vertex AI, with secrets and access control done properly.",
            "<strong>CI with evaluation gates:</strong> a pipeline that blocks a release when answer quality drops.",
            "<strong>Tracing and cost:</strong> Langfuse, LangSmith or similar for per-request traces, token spend and latency.",
            "<strong>Serving tactics:</strong> caching, batching, model routing and a fallback provider.",
        ],
    },
    p("<strong>Proof project:</strong> both earlier projects deployed behind one API, with a dashboard for cost and latency, an evaluation gate in CI and a written rollback plan. This single repository is often the strongest item in an AI engineer portfolio."),
];
/* ---------- job posts ---------- */
const jobs = [
    h2(H_JOBS, "What hiring asks for"),
    p("Hiring asks for Python, RAG, agents and cloud far more often than for theory or certificates. We read seven AI engineer posts in India on 9 Dec 2026, from fresher roles to a 10-year senior post."),
    {
        type: "table",
        head: ["Role and employer", "Experience asked", "What the post asks for"],
        rows: [
            ["Junior AI Engineer, WonderBotz (Ahmedabad)", "0-3 years", "Python, LLM and prompt basics, RAG, REST APIs, AWS or Azure basics, Git and CI/CD"],
            [ext(JOB_DIGITALS, "Generative AI Engineer, Freshers 2026/27, Digitals AI (Hyderabad)"), "Freshers, 0-3 years", "Python, data structures, GenAI and ML basics, REST APIs, Git, databases; work uses FastAPI, LangGraph and RAG"],
            [ext(JOB_TARK, "AI/ML Engineer, Tark Innovation (Hyderabad)"), "Entry level", "Python, PyTorch, LLM APIs, RAG, vector databases, MLOps basics"],
            [ext(JOB_MP, "AI Systems Engineer, a Michael Page client (Bangalore)"), "3-5 years, 2 on production LLM apps", "LangChain, LangGraph or LlamaIndex, agents and tool use, RAG, evaluation, observability"],
            [ext(JOB_SIMFORM, "Artificial Intelligence Engineer, Simform (Ahmedabad)"), "3-7 years", "Python, ML fundamentals, RAG, LangGraph, agents, RAGAS or DeepEval, CI/CD, cloud"],
            [ext(JOB_LITMUS7, "Senior Engineer AI, Litmus7 (Trivandrum)"), "5+ years", "ML and deep learning, NLP, GenAI, LangGraph, ADK or AutoGen, MLOps, cloud, responsible AI"],
            [ext(JOB_OPTUM, "Senior AI/ML Engineer, Optum India (Noida)"), "10+ years, 3+ in GenAI", "PyTorch, TensorFlow, MLflow, RAG, agents, fine-tuning, Docker, Kubernetes, cloud"],
        ],
        caption: "Seven posts read on LinkedIn and Michael Page India, 9 Dec 2026. Locations are as stated in each post. A small sample, not a survey.",
    },
    {
        type: "bars",
        items: [
            { label: "Python", value: "7 of 7", pct: 100, hl: true },
            { label: "RAG named in the post", value: "6 of 7", pct: 86 },
            { label: "Agents or an agent framework", value: "6 of 7", pct: 86 },
            { label: "Cloud (AWS, Azure or GCP)", value: "5 of 7", pct: 71 },
            { label: "Machine learning basics or frameworks", value: "5 of 7", pct: 71 },
            { label: "A degree stated", value: "4 of 7", pct: 57 },
            { label: "LLM evaluation named", value: "2 of 7", pct: 29 },
        ],
    },
    p("Three patterns stand out. First, entry roles exist: three of the seven accept freshers or entry-level candidates. Second, employers measure seniority in shipped LLM systems, not years of coding alone. Third, no post listed a certification as a requirement."),
    note("What to take from this", "Build Stages 1 and 3 first: Python and RAG appear almost everywhere. Agents and cloud follow. Evaluation is named less often, but it answers the question every interviewer asks: how do you know it works?"),
    p(`For the wider hiring picture by role and sector, read our report on ${a(B("ai-jobs-in-india"), "AI jobs in India")}, and our list of ${a(B("top-generative-ai-skills-to-get-hired"), "GenAI skills recruiters screen for")}.`),
];
/* ---------- paths ---------- */
const paths = [
    h2(H_PATHS, "Paths by background"),
    p("Where you start decides which stages you can shorten. For example, a software engineer may begin at Stage 3; a non-tech learner should begin at Stage 1 and plan for the full year. Each path follows the table."),
    {
        type: "table",
        head: ["Starting point", "Already have", "Start at", "Months to job-ready", "First target role"],
        rows: [
            ["Fresher (CS, IT or engineering)", "Programming basics, time", "Stage 1, quickly", "9-12", "Junior AI or GenAI engineer"],
            ["Software engineer", "Code, Git, APIs, production habits", "Stage 3 (Stage 2 in parallel)", "4-6", "AI engineer on your current team"],
            ["Data analyst", "SQL, statistics, business context", "Stage 1 (APIs and Git only), then Stage 2", "6-9", "AI engineer for analytics or text-to-SQL"],
            ["Non-tech professional", "Domain knowledge, process sense", "Stage 1, from zero", "12-15", "AI automation or applied AI role in your domain"],
        ],
        caption: "Months are our planning estimate at 10-12 hours a week, not a sourced figure. Faster is possible; slower is common.",
    },
    h3("From Fresher to AI Engineer"),
    p("Freshers have one advantage: time. Use final year or the first months after college to finish Stages 1 to 3, because fresher posts such as Digitals AI's ask for Python, data structures, APIs and GenAI basics together."),
    {
        type: "ul",
        items: [
            "<strong>Keep DSA alive.</strong> Campus and fresher rounds still test data structures; the Digitals AI post lists them.",
            "<strong>Ship two projects, not ten.</strong> One RAG assistant with evaluation and one agent with an approval step beat a folder of tutorial copies.",
            "<strong>Apply to adjacent roles too.</strong> In practice, backend, data and automation jobs at AI-heavy companies are a common first step.",
        ],
    },
    h3("From Software Engineer to AI Engineer"),
    p("Developers move fastest, because Stage 1 is done and Stage 5 is half familiar. The gap, however, is Stage 3: thinking in probabilities, building evaluation sets, and accepting that the same input can give different outputs."),
    {
        type: "ul",
        items: [
            "<strong>Start inside your product.</strong> Add one AI feature at work, such as search over internal docs, and then measure it.",
            "<strong>Do Stage 2 lightly, in parallel.</strong> Learn metrics, embeddings and overfitting; skip deep theory for now.",
            `<strong>Pick a track.</strong> Developers can look at the ${a("/artificial-intelligence/sde-master-program-genai-agentic-ai", "SDE Master Program in GenAI and Agentic AI")} or the ${a("/ai-engineering-master-program", "Master Program in AI Engineering")}.`,
        ],
    },
    h3("From Data Analyst to AI Engineer"),
    p("Analysts bring SQL, statistics and an instinct for messy data, which covers half of Stage 2. Still, the gap is software: Git, APIs, tests and deployment, the parts analysts rarely touch in notebook-first work."),
    {
        type: "ul",
        items: [
            "<strong>Build where you are strong.</strong> A text-to-SQL assistant over a sales database plays to your domain and shows Stage 3 skills.",
            "<strong>Learn to package code.</strong> Move one notebook into a tested FastAPI service; that step changes how interviewers see you.",
            `<strong>Compare routes.</strong> If modelling appeals more than building apps, the ${a(B("data-science-roadmap-beginner-to-specialist"), "data science roadmap")} may suit you better.`,
        ],
    },
    h3("From a Non-Tech Background to AI Engineer"),
    p("It is possible, but plan for 12 to 15 months and treat Stage 1 seriously. Your edge is domain knowledge: a banker, nurse or supply-chain planner knows which problems are worth automating and what a wrong answer costs."),
    {
        type: "ul",
        items: [
            "<strong>Code daily from week one.</strong> Thirty minutes a day beats a weekend sprint each month.",
            "<strong>Aim for a bridge role first.</strong> AI automation, applied AI or analyst roles in your own industry are realistic first steps.",
            "<strong>Get feedback early.</strong> A mentor or study group that reviews your code saves months of silent mistakes.",
        ],
    },
    {
        type: "demoCta",
        title: "Want a stage plan for your background?",
        text: "Book a live demo; a counsellor maps your current skills to the five stages and shows how the GenAI and Agentic AI Master Program covers each one.",
        points: ["Starting stage for your profile", "Realistic months to job-ready", "Module-by-module walk-through"],
        cta: "Book a Live Demo",
        formLocation: "blog_ai_roadmap_paths",
    },
];
/* ---------- how long, degree ---------- */
const howLong = [
    h2(H_TIME, "How long it takes"),
    p("About 12 months from zero at 10-12 hours a week, and 4 to 6 months for a working developer. These are our planning estimates; we found no reliable study that tracks how long the switch usually takes."),
    p("What slows people down is rarely the content. Instead, it is switching resources every week, skipping evaluation, and building only in notebooks. So a fixed weekly schedule and one growing project usually matter more than extra hours."),
    {
        type: "table",
        head: ["Weekly hours", "From zero", "From a developer job"],
        rows: [
            ["5-6 hours", "18-24 months", "8-10 months"],
            ["10-12 hours", "About 12 months", "4-6 months"],
            ["20+ hours (full time)", "6-8 months", "2-3 months"],
        ],
        caption: "Our planning estimates, assuming steady weekly study and one portfolio project per stage.",
    },
];
const degree = [
    h2(H_DEGREE, "Degree and maths"),
    p("A degree helps but is not universal: four of the seven posts we read state one, and one accepts equivalent experience. Advanced maths is not needed to start; school algebra and basic statistics carry you through Stages 1 to 4."),
    p("Maths matters more if you later move toward training models, research or ML engineering. Then linear algebra, calculus and probability become daily tools, and the machine learning roadmap covers them in order."),
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Needed now.", html: "Percentages, averages, distributions, and reading a chart without being fooled by it.", cross: false },
            { title: "Needed by Stage 2.", html: "What a vector and a dot product are, and why cosine similarity ranks documents.", cross: false },
            { title: "Useful later.", html: "Gradients and loss functions, if you fine-tune models or debug training runs.", cross: false },
            { title: "Not needed to start.", html: "Proofs, advanced calculus or a maths degree.", cross: true },
        ],
    },
];
/* ---------- certifications ---------- */
const certs = [
    h2(H_CERTS, "Certifications"),
    p("Cloud AI certifications are worth it as a second signal on top of projects, not as a substitute. They show you know one platform's vocabulary; however, none of the seven job posts we read listed a certification as a requirement."),
    {
        type: "table",
        head: ["Certification", "Fee", "Format", "Best for", "Real value"],
        rows: [
            [ext(AWS_AIP, "AWS Certified AI Practitioner"), "US$100", "90 minutes, 65 questions", "Beginners and non-tech roles", "Proves foundations only; good first badge"],
            [ext(AWS_MLA, "AWS Certified ML Engineer - Associate"), "US$75 for the MLA-C02 beta", "170 minutes, 85 questions (beta)", "Engineers on SageMaker and Bedrock", "Strong if your target employers run on AWS"],
            [ext(MS_AI103, "Microsoft Azure AI Apps and Agents Developer Associate (AI-103)"), "Priced by country", "100 minutes, proctored", "Engineers building on Microsoft Foundry", "Covers GenAI and agents; replaces the retired AI-102"],
            [ext(GCP_PMLE, "Google Cloud Professional ML Engineer"), "US$200", "2 hours, 50-60 questions", "3+ years' experience recommended", "Respected, but aimed at experienced engineers"],
            [ext(DBX_GENAI, "Databricks Generative AI Engineer Associate"), "US$200", "90 minutes, 45 scored questions", "Engineers on the Databricks platform", "Niche; valid 2 years"],
            [ext(NVIDIA_GENL, "NVIDIA-Certified Associate: Generative AI LLMs"), "US$125", "1 hour, 50-60 questions", "Associate-level LLM developers", "Vendor-neutral LLM concepts; valid 2 years"],
        ],
        caption: "Fees and formats from each official page, read 9 Dec 2026. AWS's MLA-C01 exam was available in English through 28 Sep 2026.",
    },
    p(`Microsoft's ${ext(MS_AI102, "Azure AI Engineer Associate (AI-102)")} page now says the certification and its renewal are retired, so study plans naming AI-102 are out of date. So pick your target employers' cloud, and take one exam after your Stage 5 project.`),
    p("Program certificates work differently: they record that you completed a curriculum and its projects. Learnbay's GenAI and Agentic AI Master Program issues certificates from IBM, Microsoft and IIT Patna (Applied AI course completion certification), plus a capstone project certificate."),
];
/* ---------- 90 days ---------- */
const ninety = [
    h2(H_90, "90-day plan"),
    p("The first 90 days of the AI roadmap should end with a tested Python API and a first RAG prototype. That covers Stage 1, the core of Stage 2 and a start on Stage 3, at 10-12 hours a week."),
    {
        type: "table",
        head: ["Weeks", "Focus", "Output by the end"],
        rows: [
            ["1-2", "Python fundamentals, Git, a code editor and virtual environments", "Ten small scripts in a public repository"],
            ["3-4", "SQL and pandas on one real dataset", "A cleaned dataset and five answered business questions"],
            ["5-6", "FastAPI, tests and error handling", "A three-endpoint API with pytest coverage"],
            ["7-8", "scikit-learn: split, train, validate, compare metrics", "A classifier with a one-page metric report"],
            ["9-10", "LLM API basics, prompts, structured JSON output", "A script that extracts fields from 50 documents"],
            ["11-12", "Embeddings, a vector database and a first RAG pipeline", "A question-answering demo over your own documents"],
            ["13", "Evaluation and write-up", "A 20-question test set, scores and a short README"],
        ],
        caption: "A starting plan for learners beginning from Stage 1. Developers can compress weeks 1-6 into two weeks.",
    },
    {
        type: "checklist",
        twoCol: true,
        items: [
            { title: "Day 90 check:", html: "a stranger can run your API from the README.", cross: false },
            { title: "Day 90 check:", html: "your classifier report names the metric you chose and why.", cross: false },
            { title: "Day 90 check:", html: "your RAG demo answers from your documents and cites them.", cross: false },
            { title: "Day 90 check:", html: "you can say which questions it gets wrong, with numbers.", cross: false },
        ],
    },
    p(`After day 90, Stage 3 continues with better retrieval and evaluation, then agents and LLMOps. For a GenAI-only sequence, our ${a(B("step-by-step-generative-ai-learning-path"), "generative AI learning path")} sets the order of topics in more detail.`),
];
/* ---------- program ---------- */
const program = [
    h2(H_PROGRAM, "Self-study or a program"),
    p("Self-study works for Stages 1 to 3 if you are disciplined and can get your code reviewed. A program, however, earns its fee when it adds what is hard to find alone: live mentors, graded projects, deadlines and interview preparation."),
    {
        type: "table",
        head: ["", "Self-study", "Structured program"],
        rows: [
            ["Cost", "Low; books, courses and API credits", "A fee, often with EMI"],
            ["Order of topics", "You design it", "Set, and revised by the provider"],
            ["Code and project review", "Only if you find a reviewer", "Built in, with mentors"],
            ["Agents and LLMOps practice", "Harder; cloud bills and setup are on you", "Guided labs and capstones"],
            ["Job search", "On your own", "Mock interviews, referrals and partner networks vary by provider"],
        ],
    },
    p(`Learnbay's ${a(PROGRAM, "GenAI and Agentic AI Master Program")} (Learnbay + IIT Patna + IBM) follows the same order as this roadmap.`),
    p(`Module 1 covers Python for GenAI, Module 2 ML and NLP foundations, and Module 3 advanced generative AI with RAG and fine-tuning.`),
    p("Next, Module 4 covers agentic AI with MCP, Module 5 LLMOps and production deployment, and Module 6 guardrails and responsible AI. Finally, a capstone project closes the program."),
    p("It runs for 9 months with 400+ hours of live classes, 25 seats per batch and a 3-year Flexi Pass. There are no prerequisites: Module 1 starts with Python basics, and freshers and non-IT learners get extra mentor support."),
    p("The fee is ₹1,59,000 + GST, with no-cost EMI from ₹7,999 a month. For 400+ live hours, that works out to under ₹400 per live hour before GST."),
    p(`Beyond the modules, ${a("/ai-co-lab", "AI Co-Lab")} brings problem statements from 30+ AI startups. Certificates come from IBM, Microsoft and IIT Patna (Applied AI course completion certification), plus a capstone project certificate.`),
    p("Placement support runs for 1 year after the course: a reviewed project portfolio, resume rebuild, mock interviews, referrals to 350+ hiring partners and assured AI job interviews. Still, no course can guarantee a job."),
    p("Learnbay is rated 4.7 on Google, has trained 35,000+ learners since 2015, and works with 350+ hiring partners."),
    p(`Learnbay alumni also report a 129%* average salary hike. <em>*Self-reported and indicative; past results are no guarantee.</em>`),
    p("Who should skip it? If you already build LLM features at work and get code reviews there, this roadmap and self-study may be enough. However, the program fits if you want live classes, reviewed projects and placement support together."),
    p(`To compare it with other options, see our ${a(B("best-ai-courses-in-india-compared"), "comparison of AI courses in India")}, the ${a(AI_INDIA, "AI course in India")} page, and our ${a(B("ai-course-fees-in-india"), "breakdown of AI course fees")}.`),
    {
        type: "demoCta",
        lead: "emi",
        title: "Want the exact fee and EMI for your profile?",
        text: "The GenAI and Agentic AI Master Program is ₹1,59,000 + GST, with no-cost EMI from ₹7,999 a month. A counsellor shares the full breakdown on a short call.",
        points: ["No-cost EMI from ₹7,999 a month", "Total with GST", "Scholarship check on your profile"],
        cta: "Get My EMI Plan",
        formLocation: "blog_ai_roadmap_emi",
    },
];
/* ---------- link panel ---------- */
const panel = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "Roadmaps and careers",
            items: [
                { label: "Machine Learning Roadmap", href: B("machine-learning-roadmap") },
                { label: "Forward Deployed Engineer Roadmap", href: B("forward-deployed-engineer-roadmap") },
                { label: "Data Science Roadmap", href: B("data-science-roadmap-beginner-to-specialist") },
                { label: "AI Engineer Salary in India", href: B("ai-engineer-salary-in-india") },
                { label: "ML Engineer Salary in India", href: B("machine-learning-engineer-salary-in-india") },
                { label: "AI Projects for Your Portfolio", href: B("ai-projects") },
                { label: "Machine Learning Interview Questions", href: B("machine-learning-interview-questions") },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "GenAI and Agentic AI Master Program", href: PROGRAM },
                { label: "Master Program in AI Engineering", href: "/ai-engineering-master-program" },
                { label: "GenAI and ML for Tech Professionals", href: "/datascience/artificial-intelligence-certification-course" },
                { label: "Forward Deployed AI Engineer Program", href: "/artificial-intelligence/forward-deployed-engineer-course" },
                { label: "AI Course in India", href: AI_INDIA },
            ],
        },
    ],
};
/* ---------- FAQ ---------- */
const FAQ = [
    {
        q: "How do I become an AI engineer in India?",
        a: "Learn Python, Git, SQL and APIs, then core ML. Next, build RAG apps with evaluation, then agents. Finally, deploy and monitor them in the cloud. Prove each stage with a project, then apply for junior AI, GenAI or backend roles.",
    },
    {
        q: "What is the AI engineer roadmap for 2027?",
        a: "Five stages over about 12 months from zero: software basics (months 1-2), machine learning essentials (3-4), LLM apps and RAG (5-7), AI agents and MCP (8-9), then LLMOps and cost control (10-12). Developers, however, usually start at stage three.",
    },
    {
        q: "Can a fresher become an AI engineer?",
        a: "Yes. Three of the seven AI engineer posts we read on 9 Dec 2026 accepted freshers or entry-level candidates. They asked for Python, data structures, APIs and GenAI basics, so two solid projects give a fresher a realistic chance.",
    },
    {
        q: "Can a non-IT person become an AI engineer?",
        a: "Yes, with a longer plan of about 12 to 15 months, starting with Python from zero. Domain knowledge still helps. Many take a bridge role first, such as AI automation in their own industry, before an AI engineer title.",
    },
    {
        q: "Is coding required to become an AI engineer?",
        a: "Yes. AI engineering is software engineering with models inside. All seven job posts we read asked for Python, and most added APIs, Git, databases or CI/CD. No-code tools help with prototypes, but the job is writing and running code.",
    },
    {
        q: "How long does it take to become an AI engineer?",
        a: "About 12 months from zero at 10-12 hours a week, or 4 to 6 months for a working software engineer. These are planning estimates. Steady weekly practice and finished projects, however, matter more than the number of courses taken.",
    },
    {
        q: "Which certification is best for an AI engineer?",
        a: "Pick the cloud your target employers use: AWS's ML Engineer Associate, Microsoft's AI-103 (which replaced AI-102), or Google's Professional ML Engineer for experienced engineers. However, none replaces a deployed project, and none of the posts we read required one.",
    },
    {
        q: "What is the difference between the AI roadmap and the data science roadmap?",
        a: "The AI roadmap leads to building products on LLMs, RAG and agents, and puts software and deployment first. The data science roadmap instead leads to analysis, statistics and predictive modelling for business decisions. Both still share Python and core ML.",
    },
];
/* ---------- the article ---------- */
const blocks = [...intro, ...role, ...glance, ...jobs, ...paths, ...howLong, ...degree, ...certs, ...ninety, ...program, panel];
export const article = {
    slug: SLUG,
    layout: "v2",
    title: "How to Become an AI Engineer: AI Engineer Roadmap 2027",
    description: "How to become an AI engineer in 2027: a 5-stage AI engineer roadmap with months, skills, tools and projects, paths from any background and a 90-day plan.",
    canonical: URL,
    ogImage: COVER,
    keywords: "how to become ai engineer, how to become an ai engineer, ai engineer roadmap, ai roadmap, ai engineer roadmap 2027, ai engineer skills, ai engineer learning path, how to become ai engineer after 12th, ai engineer for freshers",
    h1: "How to Become an AI Engineer in 2027: A Stage-by-Stage AI Engineer Roadmap",
    h1Highlight: "AI Engineer Roadmap",
    eyebrow: "AI careers · Roadmap · 2027",
    category: "Skills & roadmaps",
    standfirst: "Five stages from Python to LLMOps, each with months, skills, tools and a proof project, checked against seven AI engineer job posts read on 9 Dec 2026. Plus paths for four starting points, certifications and a 90-day start plan.",
    caption: null,
    facts: [
        { value: "5", label: "stages, from Python to LLMOps", href: `#${slug(H_GLANCE)}` },
        { value: "11,000+", label: "AI engineer jobs listed in India on LinkedIn", href: `#${slug(H_JOBS)}` },
        { value: "7 of 7", label: "job posts we read ask for Python", href: `#${slug(H_JOBS)}` },
        { value: "90 days", label: "start plan with a weekly output", href: `#${slug(H_90)}` },
    ],
    author: AUTHOR,
    reviewer: REVIEWER,
    published: "2026-12-17T00:00:00+05:30",
    modified: "2026-12-17T00:00:00+05:30",
    readTime: readTime(blocks),
    cover: { src: COVER, alt: COVER_ALT, width: 1200, height: 400 },
    program: {
        source: "live-card",
        label: "LEARNBAY PROGRAM",
        title: "GenAI and Agentic AI Master Program",
        meta: "9 months · 400+ live hours · IBM, Microsoft and IIT Patna certificates · ₹1,59,000 + GST",
        cta: "Explore the program",
        href: PROGRAM,
    },
    bodyProgramLinks: [{ href: PROGRAM, count: 1 }],
    finalCta: {
        title: "Not sure which stage to start from?",
        text: "Tell a counsellor what you do today. You get a straight answer on your starting stage, the months it is likely to take, and where a program helps.",
        primaryCta: "Talk to a counsellor",
    },
    breadcrumbName: "How to Become an AI Engineer",
    kicker: { label: "Skills & roadmaps", href: "/blogs?topic=skills" },
    jump: [
        { label: "Roadmap", href: `#${slug(H_GLANCE)}` },
        { label: "Job posts", href: `#${slug(H_JOBS)}` },
        { label: "Your path", href: `#${slug(H_PATHS)}` },
        { label: "90-day plan", href: `#${slug(H_90)}` },
    ],
    itemList: null,
    liveLdTypes: [],
    related: ["machine-learning-roadmap", "forward-deployed-engineer-roadmap", "ai-engineer-salary-in-india"],
    next: null,
    blocks,
    leads: {
        program: "GenAI and Agentic AI Master Program",
        compared: 1,
        heroTitle: "Want a roadmap plan for your background?",
        emiLead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan from ₹7,999 a month.",
        roi: {
            submit: "Get My AI Salary & ROI",
            intent: "ai-salary-roi",
            formLocation: "blog_ai_roadmap_roi",
            doneBody: "A counsellor will call {phone} on WhatsApp shortly with the AI engineer salary band for your experience and the course ROI.",
            title: "Get your AI engineer salary band & course ROI",
        },
    },
    faq: { heading: "How to Become an AI Engineer: FAQs", live: null, id: "faqs", items: FAQ, source: "written for this article, 9 Dec 2026", toc: "FAQs" },
};
