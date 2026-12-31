import { dataScienceGenaiProgram } from "@/v3/content/programs/data-science-genai-program";
import { ALUMNI_COMPANIES, T } from "../pilot/bangalore-ai";
import { k } from "./kit";
import { ASSET } from "@/v3/lib/asset";
/**
 * The Data Science city pages sell what they sell today: the Data Science and GenAI Program (₹1,20,000 + GST, the
 * live DS city pages' fee block; its modules are the program page's: Python for GenAI, Foundation for GenAI, ...).
 * Facts are the program page's (/datascience/data-science-and-ai-master-certification-program): 9 months, live online / hybrid, IBM course completion
 * certificate, capstone project certificate, no-cost EMI over 6, 9 or 12 months. Client, 10 Dec 2026: IIT Patna is not named on
 * data science pages (it belongs to the AI and data analytics programs); IBM is this program's certification partner.
 * No monthly EMI figure is published for this program, so the copy says "no-cost EMI" without a number.
 * The live DS city pages also claim "8 to 15 live industry projects and 2 to 3 capstone projects", hybrid project
 * sessions, domain electives and a 3-year Flexi subscription: kept.
 */
export const DS_HUB = "/datascience/data-science-course-training-in-india";
/** the program page's names, tidied for display (long dashes, typos) */
const tidy = (t) => t
    .replace(/[–—]/g, "-")
    .replace(/OOP[’']s/g, "OOP")
    .replace(/LLMOp[’']s/gi, "LLMOps")
    .replace(/Exceptional Handling/g, "Exception Handling")
    .replace(/Stable Defusion/g, "Stable Diffusion")
    .replace(/Langchain \/ Llama Index/g, "LangChain / LlamaIndex")
    .replace(/VisualizationTools/g, "Visualization Tools")
    .replace(/DATABASE MANAGEMENT SYSTEM/g, "Database Management Systems")
    .replace(/\s+/g, " ")
    .trim();
/** this course's own one-line summary per module (structure and topics come from the program page) */
const BODIES = [
    "Meet your mentors, map the data roles you can target and set up your tools.",
    "Python for data work: loops, functions, OOP, regex, then NumPy, Pandas and charts.",
    "How models learn: regression, classification, deep learning, NLP and BERT.",
    "LLMs in practice: prompting, RAG, LangChain, fine-tuning and image models.",
    "Agents that plan and act: AutoGen, CrewAI, LangGraph, MCP and AWS Bedrock.",
    "The statistics and machine learning every data scientist is tested on.",
    "Text data in depth: embeddings, transformers, topic models and evaluation.",
    "Turn analysis into decisions with Power BI and Tableau dashboards.",
    "Query and model data with SQL and MongoDB.",
    "Process data at scale with Hadoop and Spark.",
];
export const DS_MODULES = dataScienceGenaiProgram.syllabus.modules.map((m, i) => ({
    title: tidy(m.title.replace(/^Term \d+\s*[–—-]\s*/, "")),
    duration: m.duration.replace(/^1 Months$/, "1 Month"),
    body: BODIES[i] ?? null,
    chapters: m.chapters.map((c) => ({ title: tidy(c.title), topics: c.topics.map(tidy) })),
}));
const TOOL_GROUPS = [
    { label: "Python & analysis", items: [T("Python", "python"), T("Google Colab", "colab"), T("NumPy", "numpy"), T("Pandas", "pandas"), T("Matplotlib", "matplotlib.webp"), T("Seaborn", "seaborn.webp")] },
    { label: "Statistics & ML", items: [T("scikit-learn", "scikitlearn"), T("XGBoost", "xgboost.webp"), T("TensorFlow", "tensorflow"), T("PyTorch", "pytorch"), T("spaCy", "spacy")] },
    { label: "GenAI & agents", items: [T("OpenAI GPT", "openai"), T("Hugging Face", "huggingface"), T("LangChain", "langchain"), T("LlamaIndex", "llamaindex"), T("LangGraph", "langgraph"), T("CrewAI", "crewai"), T("AutoGen", "autogen.webp", { fill: 1 }), T("MCP", "mcp"), T("Stable Diffusion", "stability"), T("Flux", "flux")] },
    // learnbay_v3: SQL and MongoDB show text badges (the reference has no tools/postgresql.svg or tools/mongodb.svg)
    { label: "BI & databases", items: [T("Power BI", "", { mono: "BI" }), T("Tableau", "", { mono: "Tb" }), T("SQL", "", { mono: "Sq" }), T("MongoDB", "", { mono: "Mg" })] },
    { label: "Big data & cloud", items: [T("Hadoop", "", { mono: "Hd" }), T("Spark", "", { mono: "Sp" }), T("Azure OpenAI", "azure"), T("AWS Bedrock", "bedrock")] },
];
export const DS_COURSE = {
    key: "ds",
    program: "Data Science and GenAI Program",
    programHref: "/datascience/data-science-and-ai-master-certification-program",
    crumb: { name: "Data Science Courses", href: "/data-science-courses" },
    hub: { href: `${DS_HUB}#faq`, label: "data science course in India page" },
    interest: "Data Science & AI Courses",
    skillJump: "loc-datascience",
    feeBlock: "₹ 1,20,000",
    fee: "₹1,20,000",
    price: "120000",
    monthly: null,
    duration: "9 months",
    durationIso: "P9M",
    // the live DS city pages: "3-year Flexi subscription"
    flexi: "3-year",
    liveHours: null,
    modules: DS_MODULES,
    modulesLink: { href: "/datascience/data-science-and-ai-master-certification-program#curriculum", label: "See all {n} topics in the full syllabus" },
    projects: null,
    tools: TOOL_GROUPS,
    certLines: [
        [k("IBM:"), " course completion certificate"],
        [k("Capstone:"), " project certificate for your industry capstone"],
    ],
    certs: [
        { src: `${ASSET}/images/certs/ibm.webp`, width: 440, height: 321, title: "IBM certificate", alt: "Sample IBM course completion certificate issued with Learnbay" },
        { src: `${ASSET}/images/certs/capstone.webp`, width: 1200, height: 848, title: "Capstone project certificate", alt: "Sample capstone project certificate" },
    ],
    highlights: (c) => ["35,000+ learners since 2015", "129%* average salary hike", "IBM certification", c.centre ? `Online + ${c.centre.area} lab` : "Live online, weekday or weekend"],
    roles: ["Data Scientist", "Data Analyst", "Machine Learning Engineer", "Business Intelligence Analyst", "Data Engineer", "GenAI / AI Engineer"],
    alumniLogos: ALUMNI_COMPANIES,
    vs: {
        caption: "Learnbay's data science program against a typical program (from the program page)",
        head: ["", "Learnbay", "Typical program"],
        rows: [
            ["Access to live classes", "3-year Flexi Pass", "Usually 6-12 months"],
            ["Class type", "Live, mentor-led, interactive", "Mostly recorded sessions"],
            ["Domain specialisations", "BFSI, healthcare, supply chain, manufacturing, HR, project management", "Generic or none"],
            ["Project certificates", "Issued with leading MNCs and startups", "No project certificate"],
            ["Learning mode", "Live online, hybrid project sessions", "Mostly online, large batches"],
            ["Project mentorship", "Dedicated project mentor", "General doubt sessions or none"],
        ],
    },
    salary: {
        // Taggd, "Data Science Jobs in India 2026" (25 Nov 2025), read 9 Dec 2026; figures quoted as the page states them
        caption: "Data science salaries in India by role (Taggd, Nov 2025; market figures, not Learnbay outcomes)",
        head: ["Role", "Salary range in India"],
        rows: [
            ["Data Scientist", "₹4-28.9 LPA (average ₹10-15 LPA)"],
            ["Experienced Data Scientist", "₹30+ LPA"],
            ["Data Engineer", "₹4-22.5 LPA"],
            ["Machine Learning Engineer", "About ₹10 LPA base, plus about ₹2 LPA bonus"],
            ["Data Analyst", "₹2-14 LPA"],
        ],
    },
    prerequisites: "Graduates and working professionals; Python is taught from the basics, with extra coding classes for non-technical learners.",
    credential: "IBM course completion certificate and a capstone project certificate",
    nextRole: "Data Scientist",
    short: "Data Science",
    noun: "data science course",
    coreFaq: () => [],
};
