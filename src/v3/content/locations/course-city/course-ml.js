import { artificialIntelligenceCertificationCourse as ML } from "@/v3/content/program-classic/artificial-intelligence-certification-course";
import { ALUMNI_COMPANIES, T } from "../pilot/bangalore-ai";
import { k } from "./kit";
import { ASSET } from "@/v3/lib/asset";
/**
 * The Machine Learning city pages sell the Generative AI and Machine Learning Program for Tech Professionals
 * (/datascience/artificial-intelligence-certification-course; client, 9 Dec 2026: "machine learning course" goes to
 * the AI ML program). Facts are that program page's: 9 months (about 275 hours, its FAQ), ₹1,59,000 + 18% GST,
 * no-cost EMI (no monthly figure published), minimum 1 year of IT or non-IT work experience, IBM and Microsoft
 * certificates plus a capstone project certificate, 100% live online classes with hybrid projects, 8-10 interview
 * calls, 1:1 doubt sessions, Flexi Pass "for a period of 2 years" (its FAQ; the live ML city pages say 1-3 years).
 */
export const ML_PROGRAM = "/datascience/artificial-intelligence-certification-course";
const syllabus = ML.sections.find((s) => s.kind === "syllabus");
const tidy = (t) => t
    .replace(/[–—]/g, "-")
    .replace(/^(Module \d+|TERM \d+|Topic \d+)\s*:-\s*/i, "")
    .replace(/An d Exceptional Handling/g, "and Exception Handling")
    .replace(/Exceptional Handling/g, "Exception Handling")
    .replace(/\babel Encoding/g, "Label Encoding")
    .replace(/Type o errors/g, "Type of errors")
    .replace(/^Means and Hierarchical Clustering$/, "K-Means Clustering")
    .replace(/^Hands-on:$/, "Spark Hands-on")
    .replace(/\s+/g, " ")
    .trim();
/** this course's own one-line summary per module (chapters and topics come from the program page) */
const BODIES = [
    "For non-programmers: install Python and write your first scripts.",
    "Python for data work, from clean code to NumPy, Pandas and charts.",
    "The statistics behind ML, then every core model from regression to XGBoost.",
    "Deep learning, transformers and LLMs, then agents with LangChain and CrewAI.",
    "SQL, MongoDB, Power BI, Hadoop, Spark and time series forecasting.",
    "TensorFlow, NLP, computer vision, reinforcement learning and cloud ML on AWS and Azure.",
];
export const ML_MODULES = (syllabus?.modules ?? []).map((m, i) => ({
    title: tidy(m.title),
    duration: m.duration || null,
    body: BODIES[i] ?? null,
    chapters: m.chapters.filter((c) => c.title !== "Assignments").map((c) => ({ title: tidy(c.title), topics: c.topics.map(tidy) })),
}));
const TOOL_GROUPS = [
    { label: "Python & analysis", items: [T("Python", "python"), T("Jupyter / Colab", "colab"), T("NumPy", "numpy"), T("Pandas", "pandas"), T("Matplotlib", "matplotlib.webp"), T("Seaborn", "seaborn.webp")] },
    { label: "Machine learning", items: [T("scikit-learn", "scikitlearn"), T("XGBoost", "xgboost.webp"), T("TensorFlow", "tensorflow"), T("PyTorch", "pytorch"), T("OpenCV", "opencv")] },
    { label: "GenAI & agents", items: [T("OpenAI GPT", "openai"), T("LangChain", "langchain"), T("CrewAI", "crewai"), T("AutoGPT", "autogpt.png", { fill: 1 }), T("Hugging Face", "huggingface")] },
    // learnbay_v3: SQL and MongoDB show text badges (the reference has no tools/postgresql.svg or tools/mongodb.svg)
    { label: "Data & BI", items: [T("SQL", "", { mono: "Sq" }), T("MongoDB", "", { mono: "Mg" }), T("Power BI", "", { mono: "BI" }), T("Hadoop", "", { mono: "Hd" }), T("Spark", "", { mono: "Sp" })] },
    { label: "Cloud ML", items: [T("AWS SageMaker", "", { mono: "SM" }), T("Azure Machine Learning", "azure")] },
];
export const ML_COURSE = {
    key: "ml",
    program: "Generative AI and Machine Learning Program for Tech Professionals",
    programHref: ML_PROGRAM,
    crumb: { name: "AI & ML Courses", href: ML_PROGRAM },
    hub: { href: `${ML_PROGRAM}#faq`, label: "AI and ML program page" },
    interest: "Data Science & AI Courses",
    skillJump: "artificial-intelligence-certification-course",
    feeBlock: "₹ 1,59,000",
    fee: "₹1,59,000",
    price: "159000",
    monthly: null,
    duration: "9 months",
    durationIso: "P9M",
    flexi: "2-year",
    liveHours: null,
    modules: ML_MODULES,
    modulesLink: { href: `${ML_PROGRAM}#curriculum`, label: "See all {n} topics in the full syllabus" },
    projects: null,
    tools: TOOL_GROUPS,
    certLines: [[k("IBM:"), " course completion certificate"], [k("Microsoft:"), " certification in collaboration with Microsoft"], [k("Capstone:"), " project certificate for your industry project"]],
    certs: [
        { src: `${ASSET}/images/certs/ibm.webp`, width: 440, height: 321, title: "IBM certificate", alt: "Sample IBM course completion certificate issued with Learnbay" },
        { src: `${ASSET}/images/certs/microsoft.webp`, width: 665, height: 440, title: "Microsoft certificate", alt: "Sample Microsoft Certified: Azure AI Fundamentals certificate" },
        { src: `${ASSET}/images/certs/capstone.webp`, width: 1200, height: 848, title: "Capstone project certificate", alt: "Sample capstone project certificate" },
    ],
    collab: ["ibm", "microsoft"],
    highlights: (c) => ["35,000+ learners since 2015", "8-10 interview calls", "IBM and Microsoft certificates", c.centre ? `Online + ${c.centre.area} hybrid projects` : "100% live online classes"],
    roles: ["Machine Learning Engineer", "Senior ML Engineer", "AI Engineer", "NLP Engineer", "Computer Vision Engineer", "Data Scientist"],
    alumniLogos: ALUMNI_COMPANIES,
    vs: {
        caption: "Learnbay's ML program vs self-paced videos vs a full-time degree",
        head: ["", "Learnbay", "Self-paced videos", "Full-time degree"],
        rows: [
            ["Live classes", "100% live online, 1:1 doubt sessions", "Recorded videos", "Campus"],
            ["Projects", "Industry capstones, hybrid project sessions", "Rarely", "Academic projects"],
            ["Keep your job", "Yes", "Yes", "Usually not"],
            ["Job assistance", "8-10 interview calls, mock interviews", "No", "Campus placement"],
            ["Certificates", "IBM, Microsoft, capstone", "Platform certificate", "Degree"],
            ["Time", "9 months", "Self-set", "2 years"],
        ],
    },
    salary: {
        // Taggd, "AI Engineer Salary in India (2026)", read 2 Dec 2026 for the Bangalore AI page
        caption: "ML and AI salaries in India by role, mid and senior level (Taggd, 2026; market figures, not Learnbay outcomes)",
        head: ["Role", "Mid-level (3-6 years)", "Senior (7-10 years)"],
        rows: [
            ["AI / ML Engineer", "₹12-25 LPA", "₹25-40 LPA"],
            ["MLOps Engineer", "₹16-30 LPA", "₹30-55 LPA"],
            ["NLP Specialist", "₹15-28 LPA", "₹28-45 LPA"],
            ["Generative AI / LLM Engineer", "₹18-35 LPA", "₹35-60 LPA"],
        ],
    },
    prerequisites: "At least 1 year of IT or non-IT work experience. Python starts from the basics, with a bootcamp for non-programmers.",
    credential: "IBM and Microsoft certificates, plus a capstone project certificate",
    nextRole: "Machine Learning Engineer",
    short: "Machine Learning",
    noun: "machine learning course",
    coreFaq: () => [],
};
