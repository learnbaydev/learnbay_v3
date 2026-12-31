import { LEADS } from "../comparison-blog-kit";
import { a, at, checklist, cite, ext, h2, h3, p, quick, retargeted, scrub, table } from "./kit";
/**
 * /blogs/data-science-roadmap-beginner-to-specialist: 2027 refresh (Blogs sheet #10, client approval 9 Dec 2026; audit
 * pass 10 Dec 2026). Owns "data science roadmap", "data science syllabus" (about 1,900 a month, added here instead of
 * a new syllabus blog) and "is data science a good career". Never "ai roadmap" / "ai engineer roadmap": those belong to
 * /blogs/how-to-become-an-ai-engineer.
 * Every published block and FAQ stays; the generic "2026" in the published text becomes "2027" (dated facts in the new
 * opening keep their own dates). Partner naming (client, 10 Dec 2026): the DS program is IBM only; the published
 * "IITs" in the certificate list is dropped so nothing ties a data science program to an IIT.
 * Syllabus facts: /datascience/data-science-and-ai-master-certification-program (content/programs/data-science-genai-program.ts) and
 * content/locations/course-city/course-ds.ts, read 10 Dec 2026.
 * Sources read 10 Dec 2026: US BLS Occupational Outlook Handbook, data scientists (modified 30 Nov 2026); Naukri JobSpeak
 * October 2026 (as reported by Staffing Industry Analysts, 3 Nov 2026); Naukri World AI Day Report 2026 (PTI via
 * Telangana Today, 17 Jul 2026); Stack Overflow 2026 Developer Survey (6 Oct 2026); Gartner top strategic technology
 * trends for 2027 (CXOtoday, 21 Oct 2026). Kit sources (read 9 Dec 2026): World Economic Forum Future of Jobs 2025.
 */
const DS = "/datascience/data-science-and-ai-master-certification-program";
const SYLLABUS = "/datascience/data-science-and-ai-master-certification-program#curriculum";
const DS_HUB = "/datascience/data-science-course-training-in-india";
const MASTER = "/datascience/data-science-and-ai-master-certification-program";
const B = (s) => `/blogs/${s}`;
const src = (href, label) => `(${ext(href, label)})`;
const BLS = src("https://www.bls.gov/ooh/math/data-scientists.htm", "US BLS, Nov 2026");
const NAUKRI_OCT = src("https://www.staffingindustry.com/news/global-daily-news/indias-white-collar-hiring-jumps-14-in-october-auto-sector-leads", "Naukri JobSpeak via SIA, Nov 2026");
const NAUKRI_AI = src("https://telanganatoday.com/ai-skills-feature-in-15-4-per-cent-of-tech-job-descriptions-naukri-report", "Naukri via PTI, Jul 2026");
const SO = src("https://stackoverflow.blog/2026/10/06/the-results-of-the-2026-developer-survey-are-here/", "Stack Overflow, Oct 2026");
const GARTNER27 = src("https://cxotoday.com/others/gartner-identifies-the-top-strategic-technology-trends-for-2027/", "Gartner via CXOtoday, Oct 2026");
/** the generic "2026" of the published text becomes "2027" (never inside a URL) */
const YEAR = [[/(?<![\/\d-])2026(?![\/\d])/g, "2027"]];
/** readability (audit target: transition words in 25%+ of sentences): a linking word added to published sentences,
 *  with the wording otherwise unchanged */
const FLOW = [
    ["Here is a simplified <strong>data science roadmap</strong>", "So here is a simplified <strong>data science roadmap</strong>"],
    ["The modern data scientists work closely with", "Also, the modern data scientists work closely with"],
    ["Such industry shifts have led to revamping", "As a result, such industry shifts have led to revamping"],
    ["The data science roles are now more into", "Also, the data science roles are now more into"],
    ["There are many data science certificate programs for freshers", "Also, there are many data science certificate programs for freshers"],
];
const LEAD = [
    quick("A data science roadmap for 2027 has five phases: Python, SQL and statistics; machine learning and deep learning; GenAI, RAG and AI agents; MLOps and cloud deployment; then a domain, a portfolio and interviews. Then build one project in each phase. Also, a structured course such as Learnbay's 9-month program covers the full syllabus."),
    table(["Question", "Short answer"], [
        ["Phases in this roadmap", "Five: foundations, predictive modelling, AI-powered data science, production, specialisation"],
        ["What to learn first", "Python, then SQL, then statistics"],
        ["New for 2027", "GenAI, RAG, AI agents and MCP now sit inside the data science syllabus"],
        ["A full syllabus", `${a(SYLLABUS, "Learnbay's Data Science and GenAI Program")}: an induction plus 9 terms over 9 months, IBM certificate`],
        ["US job outlook", `35% growth for data scientists from 2025 to 2035; median pay $120,230 in May 2025 ${BLS}`],
        ["India hiring signal", `AI and ML job postings up 32% year on year in October 2026 ${NAUKRI_OCT}`],
    ], "Data science roadmap 2027 at a glance"),
    h2("Data Science Roadmap 2027 at a Glance", "Roadmap at a glance"),
    p("The data science roadmap runs in five phases, and each one ends with a project you can show. So you always know what to learn next, and you also build a portfolio as you go."),
    table(["Phase", "Focus", "What you can do at the end", "Milestone project"], [
        ["1. Foundations", "Python, SQL, statistics, prompting", "Clean, query and summarise a real dataset", "Exploratory analysis of a public dataset"],
        ["2. Predictive intelligence", "Machine learning, deep learning, NLP, feature engineering", "Train, validate and explain a model", "Sales or churn prediction"],
        ["3. AI-powered data science", "LLMs, RAG, LangChain, LangGraph, AI agents", "Build an LLM app on your own documents", "Support chatbot grounded with RAG"],
        ["4. Production", "MLOps, LLMOps, cloud platforms", "Ship, monitor and retrain a model", "Fraud detection with experiment tracking"],
        ["5. Specialisation", "Domain, portfolio, certificates, interviews", "Explain your work to a hiring manager", "A domain capstone, for example in BFSI or healthcare"],
    ], "The five phases of the data science roadmap"),
    p("First, finish phase 1 before you touch models. Most beginners stall because they rush into machine learning without clean data skills. Then move one phase at a time, and still revise the basics as you go."),
    h2("What Changed in the Data Science Roadmap for 2027?", "What changed"),
    p("Three things changed. GenAI moved into the core syllabus, AI agents became part of daily work, and deployment now matters as much as modelling."),
    p(`For example, in Stack Overflow's 2026 survey of more than 30,000 developers, 66% of AI users work with coding agents ${SO}. So data scientists now review and test code that an AI wrote, not only their own.`),
    p(`Also, Gartner's 2027 technology trends name large quantitative models, built for numbers, and AI context platforms that feed agents business knowledge ${GARTNER27}. Both are data problems at heart, so they reward people who know data well.`),
    p(`Meanwhile, the World Economic Forum lists AI and big data as the fastest-growing skill group up to 2030 ${cite("wef")}. In short, the classic basics still matter, but they are no longer enough on their own.`),
    h2("Data Science Syllabus: What a Complete Course Covers", "Data science syllabus"),
    p("A complete data science syllabus covers Python, statistics, SQL and databases, machine learning, deep learning and NLP, generative AI, agentic AI, visualisation and big data. The order can differ by course, but the coverage should not."),
    p("So the table below maps each stage to the topics, the tools and the matching term of one real syllabus. That way, you can hold any other course up against it."),
    table(["Stage", "Syllabus topics", "Key tools", "Learnbay term (duration)"], [
        ["Programming", "Core and advanced Python: loops, functions, OOP, regex, exception handling", "Python, NumPy, Pandas, Matplotlib, Seaborn", "Term 1: Python for GenAI (1.5 months)"],
        ["Foundations for AI", "Regression, classification, deep learning and NLP basics, transformers and BERT", "scikit-learn, TensorFlow, PyTorch", "Term 2: Foundation for GenAI (2 months)"],
        ["Generative AI", "Prompt engineering, LLMs, RAG, fine-tuning, GANs and VAEs, Stable Diffusion, LLMOps", "Hugging Face, LangChain, LlamaIndex, Azure OpenAI", "Term 3: Generative AI (1.5 months)"],
        ["Agentic AI", "Autonomous agents, MCP, ACP and A2A, low-code agents, ethics and safety", "AutoGen, CrewAI, LangGraph, AWS Bedrock", "Term 4: Agentic AI (15 days)"],
        ["Statistics and machine learning", "Probability, sampling, hypothesis testing, EDA, supervised and unsupervised learning, ensembles, SVMs, time series", "scikit-learn, XGBoost", "Term 5: Statistics and Machine Learning (2 months)"],
        ["Advanced ML for text", "Text preprocessing, word embeddings, sequence-to-sequence models, topic modelling, NLP metrics", "spaCy, transformers", "Term 6: Advanced Machine Learning (1 month)"],
        ["Analytics and BI", "Analytics essentials, dashboards, DAX, data preparation", "Power BI, Tableau", "Term 7: Data Analytics and Visualization Tools (1.5 months)"],
        ["Databases", "SQL fundamentals, advanced SQL for analytics, NoSQL", "SQL, MongoDB", "Term 8: Database Management Systems (1.5 months)"],
        ["Big data", "Hadoop ecosystem, Spark fundamentals and its wider ecosystem", "Hadoop, Spark", "Term 9: Big Data Analytics (1 month)"],
    ], "Data science syllabus by stage, mapped to the Data Science and GenAI Program (program page, read 10 Dec 2026)"),
    p(`The syllabus also opens with a 3-day induction. Also, you can see every chapter and topic in the ${a(SYLLABUS, "full Data Science and GenAI Program syllabus")}.`),
    h3("How to check any data science syllabus before you pay"),
    p("Check seven things. If a course misses two or more of them, then ask the counsellor how it covers the gap."),
    checklist([
        [null, "Python, SQL and statistics taught from scratch, with graded assignments."],
        [null, "Machine learning with validation and metrics, not only a list of algorithm names."],
        [null, "GenAI and RAG with evaluation, because employers test whether answers stay grounded."],
        [null, "Agentic AI: tool calling, MCP, memory and guardrails."],
        [null, "Deployment: MLOps, cloud and model monitoring."],
        [null, "Real projects on real datasets, plus a capstone you can demo."],
        [null, "Live classes and mentor reviews, so someone actually checks your work."],
    ]),
    p(`For reference, the ${a(DS, "Data Science and GenAI Program")} is ₹1,20,000 + GST with no-cost EMI over 6, 9 or 12 months. It also runs live classes with 25 seats per batch, 8 to 15 live industry projects, 2 to 3 capstones and a 3-year Flexi Pass. You also earn an IBM course completion certificate and a capstone project certificate.`),
    {
        type: "skillGapCta",
        title: "Which phase of the roadmap are you in?",
        text: "A short online test checks your Python, statistics and machine learning skills, so you know which syllabus stage to start from.",
        cta: "Check My Skill Gap",
        formLocation: "blog_ds_roadmap_skillgap",
    },
    h2("Is Data Science a Good Career in 2027?", "Is it a good career?"),
    p("Yes, for people who like solving problems with data and keep their skills current. Demand is still rising in the US and India, but employers now expect AI skills on top of the basics."),
    p(`In the US, the Bureau of Labor Statistics projects 35% job growth for data scientists from 2025 to 2035, much faster than average. It also lists median pay of $120,230 in May 2025 and about 24,800 openings a year ${BLS}.`),
    p(`In India, Naukri's JobSpeak index showed AI and ML postings up 32% year on year in October 2026, while all white-collar hiring rose 14% ${NAUKRI_OCT}. Also, AI skills now appear in 15.4% of tech job descriptions, up from 0.9% in 2020 ${NAUKRI_AI}.`),
    p(`However, a good career is not automatic. Employers now hire for depth, so the roadmap above puts GenAI, agents and deployment next to the basics. Also, for pay by role and experience, see our ${a(B("data-scientist-salary-in-india"), "data scientist salary guide")}.`),
    checklist([
        ["Good fit", "You enjoy numbers, asking why and explaining findings to people who are not technical."],
        ["Good fit", "You can study 10 or more hours a week for several months and build projects."],
        ["Think twice", "You want a role with no coding at all. Then data analytics may suit you better.", true],
        ["Think twice", "You expect a certificate alone to get you hired. Instead, projects and interviews decide it.", true],
    ]),
    p(`Not sure which side you are on? Then our ${a(B("data-science-vs-data-analytics"), "data science vs data analytics")} guide compares the two paths.`),
    h2("The Data Science Roadmap, Phase by Phase", "Phase by phase"),
    p("The rest of this guide walks through each phase step by step, with the skills and projects for each. It was first published in April 2026 and refreshed for 2027 in December 2026."),
];
const TAIL = [
    {
        type: "demoCta",
        lead: "emi",
        title: "Want the exact fee and EMI for your profile?",
        text: "The Data Science and GenAI Program is ₹1,20,000 + GST, with no-cost EMI over 6, 9 or 12 months. A counsellor shares the full breakdown on a short call.",
        points: ["No-cost EMI over 6, 9 or 12 months", "Total with GST", "Which syllabus term you start from"],
        cta: "Get My EMI Plan",
        formLocation: "blog_ds_roadmap_emi",
    },
    {
        type: "linkPanel",
        label: "More guides and courses",
        rows: [
            {
                title: "Data science guides",
                items: [
                    { label: "Data science projects", href: B("data-science-projects") },
                    { label: "Data science interview questions", href: B("data-science-interview-questions") },
                    { label: "Data scientist salary in India", href: B("data-scientist-salary-in-india") },
                    { label: "Data science course fees in India", href: B("data-science-course-fees-in-india") },
                    { label: "Data scientist tools", href: B("8-most-demanded-data-science-tools") },
                ],
            },
            {
                title: "Related roadmaps",
                items: [
                    { label: "Machine learning roadmap", href: B("machine-learning-roadmap") },
                    { label: "How to become an AI engineer", href: B("how-to-become-an-ai-engineer") },
                    { label: "Data science vs data analytics", href: B("data-science-vs-data-analytics") },
                ],
            },
            {
                title: "Courses",
                items: [
                    { label: "Data Science and GenAI Program", href: DS },
                    { label: "Data science course in India", href: DS_HUB },
                    { label: "DS and AI Master Program", href: MASTER },
                ],
            },
        ],
    },
];
const FAQ_ADD = [
    {
        q: "What is the data science syllabus?",
        a: "A full data science syllabus covers Python, statistics, SQL and databases, machine learning, deep learning and NLP, generative AI and RAG, agentic AI, visualisation with Power BI or Tableau, and big data with Hadoop and Spark. Good courses also add live projects and a capstone.",
    },
    {
        q: "What should I learn first in data science?",
        a: "Start with Python, then SQL, then statistics. That is because these three let you clean, query and summarise data, which every later phase needs. After that, move to machine learning.",
    },
    {
        q: "How long does it take to complete the data science roadmap?",
        a: "It depends on your starting point and weekly hours. For example, a structured course such as Learnbay's Data Science and GenAI Program runs for 9 months alongside a job, with a 3-year Flexi Pass to repeat live classes.",
    },
    {
        q: "Is data science a good career in 2027?",
        a: "Yes, if you keep your skills current. The US BLS projects 35% growth for data scientists from 2025 to 2035, and Naukri reported AI and ML postings in India up 32% year on year in October 2026. However, employers now expect GenAI and deployment skills too.",
    },
    {
        q: "Do I need strong maths for data science?",
        a: "You need working statistics and probability, plus basic linear algebra for machine learning. Also, you can learn these alongside Python. Advanced proofs only matter for research roles.",
    },
    {
        q: "Is generative AI part of the data science syllabus now?",
        a: "Yes. Current syllabi include prompt engineering, LLMs, RAG, fine-tuning and AI agents, because data scientists now build and test LLM features. For example, Learnbay's program teaches them in its Generative AI and Agentic AI terms.",
    },
];
export function retarget(art) {
    const body = scrub(art.blocks, YEAR);
    at(body, "phase-1-build-your-career-base-with-basics");
    const live = scrub(art.faq?.items ?? [], YEAR);
    const out = retargeted(art, {
        title: "Data Science Roadmap 2027: Stages and Full Syllabus",
        h1: "Data Science Roadmap 2027: Beginner to Specialist, With the Full Syllabus",
        description: "Data science roadmap 2027 in 5 phases, from Python and SQL to GenAI and MLOps, with a full data science syllabus table and whether it is a good career.",
        keywords: "data science roadmap, data science syllabus, is data science a good career, data scientist roadmap, roadmap for data science, data science syllabus 2027, data science course syllabus, data science roadmap for beginners",
        standfirst: "A five-phase data science roadmap for 2027, a stage-by-stage data science syllabus you can check any course against, and an honest look at whether data science is still a good career.",
        lead: LEAD,
        body: [...body, ...TAIL],
        faqLive: live,
        faqAdd: FAQ_ADD,
        fix: [["(IBM, Microsoft, IITs, NASSCOM, etc.)", "(IBM, Microsoft, NASSCOM and others)"], ...FLOW],
    });
    // the opening paragraph ran to 65 words: split before its "But it takes" sentence (same words, same order);
    // skipped, not thrown, if the published text ever changes
    const SPLIT_AT = " But it takes consistent learning";
    const blocks = out.blocks.flatMap((b) => {
        if (b.type !== "p" || !b.html.includes(SPLIT_AT))
            return [b];
        const k = b.html.indexOf(SPLIT_AT);
        return [{ ...b, html: b.html.slice(0, k) }, { ...b, html: b.html.slice(k + 1) }];
    });
    return {
        ...out,
        blocks,
        modified: "2026-12-10T00:00:00+05:30",
        cover: { ...out.cover, alt: "Data science roadmap banner: beginner to specialist, with a person in a VR headset" },
        leads: { ...LEADS.ds(1), program: "Data Science and GenAI Program", heroTitle: "Not sure which phase of the roadmap you are in?" },
    };
}
