import { ASSET } from "@/v3/lib/asset";
import { HIKE_NOTE } from "@/v3/content/figma-home";
import { ASCI_LINE } from "@/v3/content/home";
import { genaiMasterProgram } from "@/v3/content/programs/genai-and-agentic-ai-master-program";
import { mentorsLive } from "@/v3/content/people";
import { LOGO, ORG_ID, ORG_NODE } from "@/v3/components/article-copy/json-ld";
/**
 * The final Bangalore AI city page (client, 3 Dec 2026: "just final is V1"; the earlier drafts and the
 * V2 working copies were removed). Written for mobile reading, answer engines and lead capture.
 *  - Every H2 opens with a 1-2 sentence direct answer; one idea per line; no paragraph over 40 words.
 *  - One course only: no "which track" table, no links out to other programs.
 *  - Proof from Learnbay's own published figures (home page): 35,000+ learners since 2015, 129%
 *    average salary hike (self-reported, with its disclaimer), 89% report career progress, 350+ hiring
 *    partners; plus the 3-year Flexi Pass, AI Co-Lab (30+ AI startups) and the Bengaluru Project
 *    Innovation Lab at BTM Layout.
 *  - Fee shown per month first: from ₹7,999/month (Learnbay, 3 Dec 2026); total ₹1,59,000 + GST (the
 *    program page also offers 6, 9 or 12-month no-cost EMI).
 *  - Batches: 25 seats per batch (Learnbay, 3 Dec 2026). Timings (Learnbay, 2 Dec 2026): online weekdays Mon-Thu 8:00-10:30 PM
 *    IST; online weekends Sat-Sun 8:00 AM-12:00 PM IST; classroom Mon-Thu 8:00-10:00 AM IST (confirmed by the client, 3 Dec 2026).
 *    Dates go in BATCHES when Learnbay sends them.
 *  - Leads: skill-gap check (hero), scholarship check (fees), BTM visit + hold your seat (classroom),
 *    syllabus download, WhatsApp.
 * Self-canonical. The Bangalore AI blog links here for the enrol-intent keywords (AI course / training in Bangalore).
 */
export const BANGALORE_AI_PATH = "/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore";

const URL = `https://www.learnbay.co${BANGALORE_AI_PATH}`;
/** share image (Open Graph / Twitter, 1200x630): a live class at the BTM Layout lab, from Learnbay's own Google listing */
// learnbay_v3: served with the page's other images (public/adlearnbay/v3, later the CDN)
const OG_IMAGE = /^https?:/.test(ASSET) ? `${ASSET}/images/btm/og-btm-classroom.webp` : `https://www.learnbay.co${ASSET}/images/btm/og-btm-classroom.webp`;
const BLOG = "/blogs/best-ai-courses-in-bangalore-with-placement-assistance";
const MASTER = "/genai-and-agentic-ai-master-program";
const DS_BANGALORE = "/datascience/bangalore/data-science-course-training-in-bangalore";
const CO_LAB = "/ai-co-lab";
// CBRE Research's analysis of 64,500+ AI-tagged Naukri listings, as reported by Business Today (18 Feb 2026)
const CBRE_SOURCE = "https://www.businesstoday.in/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18";
// PwC 2025 Global AI Jobs Barometer: AI-skilled workers saw an average 56% wage premium in 2024 (checked 2 Dec 2026)
const PWC_SOURCE = "https://www.pwc.com/gx/en/news-room/press-releases/2025/ai-linked-to-a-fourfold-increase-in-productivity-growth.html";
// Taggd (21 Apr 2026): Bengaluru pays INR 15-40 LPA for mid-senior AI engineer roles (checked 2 Dec 2026)
const TAGGD_SOURCE = "https://taggd.in/blogs/ai-engineer-salary/";
// Bain & Company, "Widening talent gap threatens executives' AI ambitions" (4 Mar 2025): India's AI job openings by 2027
const BAIN_SOURCE = "https://www.bain.com/about/media-center/press-releases/20252/widening-talent-gap-threatens-executives-ai-ambitions--bain--company/";
const CDN = "https://d32and0ii3b8oy.cloudfront.net";

const k = (t) => ({ t, b: 1 });
const link = (t, href) => ({ t, href });
const CLASSROOM_TIME = "8:00 - 10:00 AM IST";
const ONLINE_WEEKDAY = "Mon-Thu, 8:00 - 10:30 PM IST";
const ONLINE_WEEKEND = "Sat-Sun, 8:00 AM - 12:00 PM IST";
const MONTHLY = "₹7,999";
const SEATS = 25;
const STAR_NOTE = `*${HIKE_NOTE} ${ASCI_LINE}`;

/*
 * Keywords (Semrush, India, Dec 2026, monthly searches): ai courses in bangalore 4,400 · ai course in
 * bangalore 1,600 · ai training / artificial intelligence training in bangalore 720 each · artificial
 * intelligence course in bangalore 590 · ai ml courses in bangalore 480 · ai and ml courses in bangalore
 * 390 · best ai course in bangalore 320 · machine learning course in bangalore 170 · ai institute /
 * artificial intelligence institute in bangalore 140 each (KD 23) · llm course in bangalore 70 · ai course
 * fees in bangalore 50. "best ai courses in bangalore" (plural) is left to the comparison blog.
 * Title 56 chars (no truncation); description about 155 chars.
 */
// both head terms: "AI courses in Bangalore" (4,400/mo) and "AI training" (the live URL ranks #4 for "AI training in Bangalore")
const TITLE = "AI Courses & Training in Bangalore with Placement | Learnbay";
/** last content update: shown on the page and in the schema (dateModified) */
const UPDATED = "2026-12-02";
const UPDATED_TEXT = "2 December 2026";
// SEO audit (4 Dec 2026): kept under the 960 px SERP limit; text from the client's sheet
const DESCRIPTION = "Learnbay’s AI course in Bangalore offers live AI training, GenAI & Agentic AI projects, BTM classroom learning and placement support from ₹7,999/month.";
const OG_DESCRIPTION = "Live AI & ML training in Bangalore: ship GenAI and Agentic AI projects, learn online or at BTM Layout, get placement support. From ₹7,999/month + GST.";
const KEYWORDS = [
    "AI course in Bangalore",
    "AI courses in Bangalore",
    "AI training in Bangalore",
    "artificial intelligence course in Bangalore",
    "artificial intelligence training in Bangalore",
    "AI ML course in Bangalore",
    "AI and ML courses in Bangalore",
    "AI institute in Bangalore",
    "AI course fees in Bangalore",
    "AI classes in Bangalore",
    "LLM course in Bangalore",
    "AI course in Bangalore with placement",
];

/**
 * Next batch dates (to come from Learnbay). One line per batch, e.g.
 *   { start: "2027-01-12", kind: "weekday", mode: "Live online" },
 *   { start: "2027-01-18", kind: "weekday", mode: "Classroom", city: "Bengaluru (BTM Layout)", time: "8:00 AM - 10:00 AM" },
 * They show in the batch switcher, the hero line and the course schema.
 */
const BATCHES = [];

/* ---------- sections, top to bottom ---------- */

const about = [
    { k: "h2", t: "About the AI Course in Bangalore" },
    {
        k: "p",
        r: ["Learnbay's ", k("AI course in Bangalore"), " is a 9-month live AI and ML (artificial intelligence and machine learning) program for working professionals. We teach it as Learnbay's ", link("GenAI and Agentic AI Master Program", MASTER), ". So by the end, you have three things you built and shipped yourself:"],
    },
    {
        k: "cards",
        items: [
            { icon: "rocket", title: "Create Live GenAI App", body: "You build it, deploy it and then share it with a link." },
            { icon: "brain", title: "A RAG assistant", body: "It answers questions from real company documents." },
            { icon: "zap", title: "AI agents at work", body: "They run a business workflow end to end." },
        ],
    },
    {
        k: "note",
        r: [
            k("Why Bangalore, why now:"),
            " the city holds 25.4% of India's AI job openings. That is the most of any city (",
            { t: "CBRE Research, Feb 2026", href: CBRE_SOURCE, nofollow: 1 },
            ").",
        ],
    },
    { k: "h2", t: "Is Artificial Intelligence a Good Career in Bangalore in 2027?" },
    {
        k: "p",
        // Bain & Company press release, 4 Mar 2025 (checked 3 Dec 2026): India 2.3M+ AI job openings by 2027 vs a
        // ~1.2M talent pool; AI job postings +21% a year since 2019 and AI pay +11% a year (global)
        r: [
            "Yes, and demand is running ahead of supply. By 2027, India's AI sector could have more than 2.3 million job openings. Yet only about 1.2 million trained AI professionals are around to fill them (",
            { t: "Bain & Company", href: BAIN_SOURCE, nofollow: 1 },
            ").",
        ],
    },
    {
        k: "p",
        r: ["Worldwide, AI job postings have also grown 21% a year since 2019. AI pay, in turn, has grown 11% a year."],
    },
    // interlinking (client, 3 Dec 2026): in-content links to related blogs and programs; anchors name the target
    // page and never reuse this page's own keywords ("AI course / training in Bangalore")
    { k: "p", r: ["Curious where the field is heading? Then read about the ", link("next big trends in AI", "/blogs/top-ai-trends"), ". Or start with ", link("what generative AI is", "/blogs/generative-ai-complete-guide"), "."] },
    {
        k: "stats",
        items: [
            { value: "2.3M+", label: "AI job openings in India by 2027 (Bain)" },
            { value: "₹15-40 LPA", label: "mid-to-senior AI roles, Bengaluru (Taggd)" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        note: STAR_NOTE,
    },
    // how you can learn (from the V2 working copy), with every card built the same way so they line up
    { k: "h3", t: "How You Can Learn: Online, Classroom or Hybrid" },
    { k: "p", r: ["Choose the format of our artificial intelligence training in Bangalore that suits your week. All three teach the same course, so only the timing changes."] },
    {
        k: "modes",
        items: [
            {
                icon: "online",
                title: "Live online",
                when: "Weekday evenings (Mon-Thu, 8:00 - 10:30 PM) or weekends (Sat-Sun, 8:00 AM - 12:00 PM)",
                points: ["Weekend AI classes that sit around a full-time job", "Join live mentor sessions from anywhere in Bangalore", "3-year Flexi Pass: miss a week, then rejoin any live batch"],
            },
            {
                icon: "classroom",
                title: "Classroom at BTM",
                when: `Mon-Thu mornings, ${CLASSROOM_TIME}, before work`,
                points: ["2nd Floor, 6, Outer Ring Rd, BTM 1st Stage, Bengaluru 560068", "Learn face to face with mentors at our lab", "Come see the lab and meet the mentors first, then enroll"],
            },
            {
                icon: "hybrid",
                title: "Hybrid",
                when: "Theory live online; builds and interview prep at the BTM lab",
                points: ["Project builds at our BTM Project Innovation Lab", "Mock interviews and portfolio reviews in person", "A short ride from Koramangala, HSR Layout, Jayanagar and JP Nagar"],
            },
        ],
        shared: ["Same mentors and syllabus", "Same projects and certificates", `${SEATS} seats per batch`],
        gap: {
            title: "Not sure you're ready for an AI role?",
            note: "Then take a short online test and see your AI skill gap in 10 minutes.",
            label: "Check Your AI Skill Gap",
        },
    },
];

/** Learnbay YouTube: "Best AI Course in Bangalore (2026) | Honestly Ranked" (uploaded 6 Aug 2026, 5:33) */
const YT_ID = "Wose3RVr6PI";
const YT_TITLE = "Best AI Course in Bangalore (2026) | Honestly Ranked: IISc vs Learnbay vs Coursera";

const why = [
    { k: "h2", t: "Why Choose Learnbay's AI (Artificial Intelligence) Training in Bangalore?" },
    { k: "p", r: ["Because recruiters hire what you can show. So Learnbay's ", k("AI training in Bangalore"), " puts shipping first, not slides. In fact, each module of this artificial intelligence course ends with work you can show."] },
    {
        k: "cards",
        items: [
            { icon: "rocket", title: "Ship real projects", body: "Build with 30+ AI startups through AI Co-Lab." },
            { icon: "layers", title: "The stack companies hire for", body: "GenAI, Agentic AI, RAG and AI automation." },
            { icon: "users", title: "Mentors in the room", body: "At our BTM Project Innovation Lab, or live online." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Miss a week? Then rejoin any live batch." },
            { icon: "briefcase", title: "Assured AI job interviews", body: "You also get portfolio reviews and mock interviews." },
            { icon: "award", title: "IBM, Microsoft, IIT Patna", body: "Three certificates recruiters recognise." },
        ],
    },
    { k: "h3", t: "Who Is This AI Course in Bangalore For?" },
    {
        k: "cards",
        items: [
            { icon: "cpu", title: "IT professionals", body: "For developers, testers and support engineers who want to move into AI engineering roles." },
            { icon: "briefcase", title: "Non-IT professionals", body: "Python starts from the basics. Then your domain becomes your edge in AI." },
            { icon: "brain", title: "Freshers", body: "No prerequisites. You start with Python basics and also get extra mentor support." },
        ],
    },
    {
        k: "p",
        r: [
            "Already a software developer? Then see ",
            link("Generative AI and Agentic AI for Software Developers", "/artificial-intelligence/genai-software-developers"),
            " or the ",
            link("SDE Master Program in GenAI and Agentic AI", "/artificial-intelligence/sde-master-program-genai-agentic-ai"),
            ". Leading a team? Instead, try the ",
            link("GenAI and Agentic AI Program for Managers and Leaders", "/genai-agentic-ai-managers-leaders"),
            ". Working in cloud or DevOps? Then see ",
            link("GenAI and Agentic AI for Cloud and DevOps", "/genai-agentic-ai-for-cloud-devops"),
            ".",
        ],
    },
    { k: "h3", t: "Is this AI course right for you?" },
    {
        k: "fit",
        yes: [
            "You work in IT or another field and want an AI role",
            "You can give 8-10 hours a week",
            "You learn best by building, not watching",
            "You want a portfolio, not only a certificate",
        ],
        no: ["You want a job promise in 3 months", "You only want recorded videos", "You can't build a project every few weeks"],
    },
    { k: "h3", t: "Learnbay vs Recorded-Video Courses vs Campus Programs" },
    {
        k: "table",
        caption: "How Learnbay compares with self-paced videos and a full-time degree",
        highlight: 1,
        head: ["", "Learnbay", "Self-paced videos", "Full-time degree"],
        rows: [
            ["Live mentors", "Yes, MAANG mentors", "No", "Yes"],
            ["Real startup projects", "Yes, AI Co-Lab", "Rarely", "Academic projects"],
            ["Teaching Mode", "Online and BTM Classroom", "Recorded videos", "Campus"],
            ["Keep your job", "Yes", "Yes", "Usually not"],
            ["Placement support", "Assured AI job interviews", "No", "Campus placement"],
            ["Time", "9 months", "Self-set", "2 years"],
        ],
    },
    { k: "h3", t: "Still Deciding? Watch the Honest Comparison" },
    {
        k: "yt",
        id: YT_ID,
        title: YT_TITLE,
        duration: "5:33",
        caption: "Learnbay's ranked top 5 AI courses in Bangalore, from IISc to self-paced platforms: classroom, online and hybrid options compared.",
    },
    // the full written comparison on the blog (also an internal link between the two Bangalore AI pages)
    { k: "button", label: "Read More: Best AI Courses in Bangalore, Compared", href: BLOG },
];

const domain = (live) => {
    const list = live.find((b) => b.k === "ul");
    return [
        { k: "h2", t: "Why Does Domain Specialisation Matter in AI Training?" },
        {
            k: "p",
            r: [
                "Recruiters shortlist people who pair artificial intelligence with industry knowledge. So if you have 4+ years in a domain, that mix also makes your switch easier. Your mentors then help you pick the right elective in Learnbay's ",
                k("AI course in Bangalore"),
                ".",
            ],
        },
        {
            k: "ul",
            chips: 1,
            // click a domain: a short form pops up, then its brochure PDF opens
            gate: { title: null, submit: "Get the Brochure", program: PROGRAM, experience: EXPERIENCE, formLocation: "city_domain", intent: "domain-brochure", noMode: 1, done: { title: "", body: "" } },
            items: [
                ...(list?.k === "ul" ? list.items : []),
                [link("HR", "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/domain/Sales,+Marketing+and+HR+Domain.pdf")],
            ],
        },
        {
            k: "p",
            r: [
                "Want a program built around one domain instead? Learnbay also runs programs for ",
                link("BFSI professionals", "/datascience/data-science-for-bfsi-professional"),
                ", ",
                link("HR analytics", "/datascience/hr-analytics"),
                " and ",
                link("marketing analytics", "/datascience/marketing-analytics"),
                ".",
            ],
        },
    ];
};

const certification = [
    { k: "h2", t: "AI (Artificial Intelligence) Certification: IBM, Microsoft and IIT Patna" },
    { k: "p", r: ["In short, one artificial intelligence program gives you three names recruiters recognise:"] },
    {
        k: "ul",
        items: [[k("IBM"), " certificate"], [k("Microsoft"), " certificate"], [k("IIT Patna"), " certificate"], [k("Capstone:"), " real-time project certificate"]],
    },
    { k: "certs" },
];

/** the skill-gap check every "Check Your AI Skill Gap" form leads to */
const SKILLSNXT = "https://skillsnxt.learnbay.academy/";
/**
 * Tools & tech stack, checked against the program page syllabus and the program brochure
 * (2026_live/GenAI_and_Agentic_AI_Master_Program_for_Tech_Professionals.pdf, core modules 0-6 only;
 * elective-only tools such as Jira, Jenkins, Playwright and Streamlit are left out). AutoGPT and IBM
 * watsonx come from the program page. Logos: each project's own mark (Lobe Icons, Devicon, Simple
 * Icons in brand colours, or the project's GitHub logo), in public/images/tools. FAISS and Llama Guard
 * are Meta's and carry Meta's mark; NeMo Guardrails carries NVIDIA's.
 */
/** a tool chip: `file` in public/images/tools (or an absolute path); `o.mono`: letters instead of a wordmark logo that is
 *  unreadable at chip size; `o.fill`: an app-icon logo with its own background, drawn edge to edge in its tile */
export const T = (name, file, o = {}) => ({
    name,
    logo: o.mono ? null : /^(\/|https?:)/.test(file) ? file : `${ASSET}/images/tools/${file}${/\.(png|webp)$/.test(file) ? "" : ".svg"}`,
    ...(o.mono ? { mono: o.mono } : {}),
    ...(o.fill ? { fill: o.fill } : {}),
});
export const TOOL_GROUPS = [
    { label: "Python & ML", items: [T("Python", "python"), T("Google Colab", "colab"), T("NumPy", "numpy"), T("Pandas", "pandas"), T("Matplotlib", "matplotlib.webp"), T("Seaborn", "seaborn.webp"), T("scikit-learn", "", { mono: "sk" }), T("XGBoost", "", { mono: "XG" })] },
    { label: "Deep learning & NLP", items: [T("TensorFlow", "tensorflow"), T("PyTorch", "pytorch"), T("Hugging Face", "huggingface"), T("spaCy", "", { mono: "sp" }), T("OpenCV", "opencv")] },
    { label: "LLMs & GenAI", items: [T("OpenAI GPT", "openai"), T("Gemini", "gemini"), T("Claude", "claude"), T("Llama", "meta"), T("Mistral", "mistral"), T("Stable Diffusion", "stability"), T("Flux", "flux")] },
    { label: "RAG & vector DBs", items: [T("LangChain", "langchain"), T("LlamaIndex", "llamaindex"), T("Pinecone", "pinecone.webp"), T("FAISS", "meta"), T("Chroma", "chroma.webp"), T("Weaviate", "weaviate.webp"), T("Qdrant", "qdrant")] },
    { label: "Agents & automation", items: [T("LangGraph", "langgraph"), T("CrewAI", "crewai"), T("AutoGen", "autogen.webp", { fill: 1 }), T("AutoGPT", "autogpt.png", { fill: 1 }), T("MCP", "mcp"), T("n8n", "n8n"), T("Make", "make")] },
    { label: "LLMOps & deployment", items: [T("FastAPI", "fastapi"), T("Docker", "docker"), T("Kubernetes", "kubernetes"), T("vLLM", "vllm"), T("LangSmith", "langsmith"), T("Langfuse", "langfuse"), T("Arize Phoenix", "arize-phoenix.png", { fill: 1 })] },
    { label: "Cloud & guardrails", items: [T("Azure OpenAI", "azure"), T("AWS Bedrock", "bedrock"), T("IBM watsonx", "", { mono: "wx" }), T("NeMo Guardrails", "nvidia"), T("Llama Guard", "meta")] },
];

const tools = [
    { k: "h2", t: "Artificial Intelligence Tools and Tech Stack You'll Learn" },
    { k: "p", r: [`${TOOL_GROUPS.reduce((n, g) => n + g.items.length, 0)}+ tools and frameworks from the artificial intelligence syllabus. You start in your first Python notebook. Finally, you run AI agents on Azure and AWS.`] },
    { k: "tools", groups: TOOL_GROUPS },
];

const EXPERIENCE = ["Fresher", "1-3 years", "3-8 years", "8+ years"];
const PROGRAM = "GenAI and Agentic AI Master Program";

const syllabus = [
    { k: "h2", t: "Artificial Intelligence Course Syllabus in Bangalore (2027)" },
    {
        k: "p",
        r: [
            "This artificial intelligence course in Bangalore has 7 modules and 400+ live hours. It starts with your first line of Python. In the end, you have AI agents running in production. Open any module to see each chapter and topic inside it.",
            " Also, the full brochure sits on the ",
            link("GenAI and Agentic AI Master Program page", MASTER),
            ".",
        ],
    },
    { k: "modules" },
    {
        k: "mentors",
        caption: "Taught by mentors from Walmart, PayPal, Paytm and Kyndryl",
        // the live program page's mentors only (real names, photos, companies); never the Figma placeholder people
        items: mentorsLive,
    },
    {
        k: "button",
        label: "Download Syllabus",
        href: null,
        demo: {
            label: "Book a Demo Class",
            form: {
                title: "Book a Demo Class",
                lead: "Sit in on a live AI class, online or at our BTM Layout centre, before you enroll.",
                submit: "Book Now",
                program: PROGRAM,
                experience: EXPERIENCE,
                formLocation: "city_syllabus",
                intent: "demo-class",
                done: { title: "Your demo class request is in", body: "A counsellor will call {phone} on WhatsApp to confirm your demo slot." },
            },
        },
    },
];

/**
 * Syllabus structure (module names, order, durations) comes from the GenAI and Agentic AI Master
 * Program page, so the two pages never disagree. The summaries and topic chips are written for this
 * page (no copy is shared with the program page).
 */
const MODULE_COPY = [
    { body: "Map your target AI role and set up your tools from day one.", topics: ["AI career mapping", "Profile for AI hiring", "Colab setup"] },
    {
        body: "Write the Python every GenAI app runs on, from data handling to clean, reusable code.",
        topics: ["Core Python", "OOP", "Regex", "NumPy", "Pandas", "Matplotlib & Seaborn"],
    },
    {
        body: "See how models learn, from regression to transformers, so GenAI never feels like a black box.",
        topics: ["Regression", "Classification", "Deep learning basics", "NLP", "Transformers & BERT"],
    },
    {
        body: "Work with LLMs hands-on: prompt them, ground them in your data with RAG, fine-tune them and generate images.",
        topics: ["Prompt engineering", "GPT, LLaMA & Claude", "Hugging Face", "RAG & vector DBs", "LangChain & LlamaIndex", "LoRA & QLoRA fine-tuning", "Stable Diffusion", "Azure OpenAI"],
    },
    {
        body: "Build agents that plan, call tools and work as a team to automate real business workflows.",
        topics: ["Agent design", "AutoGen", "CrewAI", "LangGraph", "MCP, ACP & A2A", "No-code agents", "AWS Bedrock"],
    },
    { body: "Take your apps and agents live with APIs and containers, then keep them fast, reliable and affordable.", topics: ["FastAPI", "Containers", "RAG & agent pipelines", "Monitoring & cost control"] },
    { body: "Add guardrails, human checks and audit trails so what you ship is safe to use at work.", topics: ["Bias & hallucination risk", "Guardrails", "Human-in-the-loop", "Audit readiness"] },
];

/** the program page's chapter and topic names, tidied for display (typos fixed, long dashes to "-") */
const tidy = (t) => t
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\bOOP\u2019s\b|\bOOP's\b/g, "OOP")
    .replace(/LLMOp[\u2019']s/gi, "LLMOps")
    .replace(/Exceptional Handling/g, "Exception Handling")
    .replace(/Stable Defusion/g, "Stable Diffusion")
    .replace(/Renowened/g, "Renowned")
    .replace(/Langchain \/ Llama Index/g, "LangChain / LlamaIndex")
    .replace(/\.$/, "")
    .trim();
export const PROGRAM_MODULES = genaiMasterProgram.syllabus.modules.map((m, i) => ({
    title: m.title.replace(/^Module \d+\s*[–—-]\s*/, "").replace(/LLMOP['’]s/i, "LLMOps"),
    duration: m.duration.replace(/^1 Months$/, "1 Month"),
    body: MODULE_COPY[i]?.body ?? null,
    topics: MODULE_COPY[i]?.topics,
    chapters: m.chapters.map((c) => ({ title: tidy(c.title), topics: c.topics.map(tidy) })),
}));

/**
 * This page's own module summaries (readability pass, 10 Dec 2026): same meaning as MODULE_COPY, which the other
 * AI city pages share through PROGRAM_MODULES, written in shorter sentences so the Bangalore page reads as its own.
 */
const BLR_MODULE_BODY = [
    "First, map the AI role you want. Then set up your tools on day one.",
    "Next, write the Python every GenAI app needs. You then move from handling data to clean code you can reuse.",
    "Then see how models learn, from regression to transformers. So GenAI never feels like a black box.",
    "Now get hands-on with LLMs. First prompt them, then ground them in your data with RAG. After that, fine-tune them and generate images.",
    "Next, build agents that plan and call tools. They also work as a team to automate real business workflows.",
    "Put your apps and agents live with APIs and containers. Then keep them fast, reliable and cheap to run.",
    "Finally, add guardrails, human checks and audit trails. So what you ship is safe to use at work.",
];
const BLR_MODULES = PROGRAM_MODULES.map((m, i) => ({ ...m, body: BLR_MODULE_BODY[i] ?? m.body }));
/**
 * SEO audit (client approved, 3 Dec 2026): "generative ai course in bangalore" and "agentic ai course in bangalore"
 * had no heading of their own. Built only from this course's Modules 3 and 4 (names and durations read from the
 * program data, topics from MODULE_COPY), so it never drifts from the syllabus above it.
 */
const GENAI_M = PROGRAM_MODULES[3];
const AGENTIC_M = PROGRAM_MODULES[4];
const genaiAgentic = [
    { k: "h2", t: "Generative AI and Agentic AI Training in Bangalore" },
    {
        k: "p",
        r: [
            `Two modules give the course its GenAI and agentic depth. In ${GENAI_M.title} (${GENAI_M.duration.toLowerCase()}), you prompt LLMs such as GPT, LLaMA and Claude. Then you ground them in your own data with RAG and vector databases. You also fine-tune them with LoRA and QLoRA. After that, you build with LangChain, LlamaIndex, Hugging Face and Azure OpenAI.`,
        ],
    },
    {
        k: "p",
        r: [
            `Next comes ${AGENTIC_M.title} (${AGENTIC_M.duration.toLowerCase()}). Here you design agents that plan and call tools. You also build multi-agent systems with LangGraph, CrewAI and AutoGen. Then you connect them through MCP and run them on AWS Bedrock.`,
        ],
    },
    {
        k: "p",
        r: [
            "You can learn it live online. Or build your agent projects with mentors at our BTM Layout lab instead. The ",
            link("GenAI and Agentic AI Master Program", MASTER),
            " syllabus lists every topic.",
        ],
    },
];

/** the live GenAI Master Program page's "Alumni in 350+ Companies" logos */
export const ALUMNI_COMPANIES = [
    ["micro_ss1", "Microsoft"], ["amaz-a", "Amazon"], ["meta-1", "Meta"], ["razorpa", "Razorpay"], ["frac-1", "Fractal"], ["mu-2", "Mu Sigma"],
    ["brillo-1", "Brillio"], ["genp-1", "Genpact"], ["ey-1", "EY"], ["well-1", "Wells Fargo"], ["brid-2", "Bridgei2i"], ["ola-2", "Ola"],
].map(([f, alt]) => ({ src: `${CDN}/web/s3_main/new-UI/${f}.webp`, alt }));

const placement = [
    { k: "h2", t: "AI Course in Bangalore with Placement Assistance" },
    {
        k: "p",
        r: ["Placement support begins on day one of your artificial intelligence training. It does not wait for the last class. Also, Learnbay's ", k("AI course in Bangalore with placement"), " assistance includes ", k("assured AI job interviews"), "."],
    },
    {
        k: "ul",
        items: [["A portfolio of shipped projects that mentors review"], ["A resume rebuild, plus mock interviews based on MNC rounds"], ["Referrals to 350+ hiring partners"]],
    },
    {
        k: "stats",
        items: [
            { value: "129%*", label: "average salary hike" },
            { value: "89%", label: "report career progress" },
            { value: "350+", label: "hiring partners" },
            { value: "35,000+", label: "learners since 2015" },
        ],
        note: `${STAR_NOTE} No course can guarantee a job.`,
    },
    { k: "logos", caption: "Learnbay alumni work in 350+ companies, including", items: ALUMNI_COMPANIES },
    { k: "h2", t: "Which Artificial Intelligence Job Roles Can You Get in Bangalore in 2027?" },
    { k: "p", r: ["Once you finish this artificial intelligence course, you can apply for:"] },
    {
        k: "ul",
        cols: 2,
        items: ["AI Engineer", "Generative AI Engineer", "Agentic AI Engineer", "AI Automation Engineer", "Machine Learning Engineer", "MLOps / LLMOps Engineer"].map((t) => [t]),
    },
    { k: "p", r: ["Want to know which of these roles employers hire for most? See ", link("high-value AI jobs in India", "/blogs/ai-jobs-in-india"), ". Also read how AI is reshaping work in ", link("India's job market", "/blogs/impact-of-ai-on-indias-job-market"), "."] },
    {
        k: "p",
        r: [
            "Before you apply, first check the ",
            link("generative AI skills practitioners need", "/blogs/top-generative-ai-skills-for-genai-practitioners"),
            ". Coming from data science? Then read whether ",
            link("AI agents are replacing data scientist jobs", "/blogs/will-ai-replace-data-scientists"),
            ".",
        ],
    },
    { k: "h3", t: "AI Salaries in Bangalore by Role" },
    {
        k: "p",
        r: [
            "No city in India pays more for artificial intelligence talent than Bengaluru. There, mid-level AI engineers earn ₹15-40 LPA. Here are typical ranges by role (",
            { t: "Taggd, 2026", href: TAGGD_SOURCE, nofollow: 1 },
            "):",
        ],
    },
    {
        k: "table",
        caption: "AI salaries in India by role, mid and senior level (Taggd, 2026)",
        head: ["Role", "Mid-level (3-6 years)", "Senior (7-10 years)"],
        rows: [
            ["Generative AI / LLM Engineer", "₹18-35 LPA", "₹35-60 LPA"],
            ["MLOps Engineer", "₹16-30 LPA", "₹30-55 LPA"],
            ["NLP Specialist", "₹15-28 LPA", "₹28-45 LPA"],
            ["AI Architect", "₹25-45 LPA", "₹45-75 LPA"],
            ["AI / ML Engineer", "₹12-25 LPA", "₹25-40 LPA"],
        ],
    },
    { k: "p", r: ["Freshers (0-2 years) usually start at ₹6-10 LPA. But these are market figures, not Learnbay outcomes. So your pay depends on your experience, company and skills."] },
];

/**
 * Capstone projects (client, 3 Dec 2026: "capstone like big projects that shows overall learning and
 * challenging situation based projects", result oriented, industry named, logos as before).
 *
 * Why new: the program pages' capstone lists (GenAI master and FDE "Industry Projects") are 8-hour
 * electives with one feature each, no situation and no result to prove, and one is not an AI project.
 * Each brief below drops the learner into a business situation, uses skills from several modules of the
 * GenAI and Agentic AI Master Program syllabus (Python, ML, NLP, GenAI, Agentic AI, LLMOps, Responsible AI)
 * and ends in a result the learner must prove. `result` is the project's acceptance target, not a claimed
 * outcome. These briefs are this page's own: Learnbay still has to confirm they run in this program.
 *
 * Industry logos are decorative (multinationals in that industry, never clients or partners), Simple Icons SVGs.
 * The first 6 show; the other 9 sit behind "View more", still in the HTML for search engines.
 */
export const DOMAIN_PROJECTS = [
    {
        tag: "BFSI",
        brands: ["hsbc", "barclays", "goldmansachs", "visa"],
        title: "Loan Underwriting Copilot",
        challenge: "Loan files are piling up, and every approval has to survive an audit.",
        body: "Train a credit-risk model on applicant data, then add a RAG copilot that explains each score against the lending policy and drafts the underwriter's note.",
        result: "An explainable score, a policy citation in every note and a bias check across applicant groups before go-live.",
        uses: "ML · RAG · LangChain · Guardrails",
    },
    {
        tag: "Insurance",
        brands: [`${ASSET}/images/figma/co-axa.webp`, "metlife", "zurich", "aviva"],
        title: "Claims Triage & Fraud Agent",
        challenge: "Thousands of claims arrive every week as photos, PDFs and forms, and a few of them are fraud.",
        body: "Build a multi-agent pipeline that reads every document, checks the claim against the policy, flags fraud patterns and fast-tracks the clean ones.",
        result: "Clean claims cleared end to end, and every flagged claim sent to a person with the reason attached.",
        uses: "Multimodal LLMs · CrewAI · Human-in-the-loop",
    },
    {
        tag: "Healthcare",
        brands: ["pfizer", "medtronic", "abbvie", "gsk"],
        title: "Clinical Discharge Assistant",
        challenge: "Doctors lose hours to paperwork, and patient data must never leave the hospital's control.",
        body: "Fine-tune an open model to turn clinical notes into discharge summaries, mask personal details and wait for a doctor's sign-off before saving.",
        result: "No personal details in any output on your test set, and a scored win over the base model.",
        uses: "Fine-tuning · Hugging Face · Evaluation",
    },
    {
        tag: "Retail & E-commerce",
        brands: ["amazon", "walmart", "flipkart", "ikea"],
        title: "Sale-Day Customer Service Agents",
        challenge: "During a festive sale, order, refund and delivery queries flood in at the same time.",
        body: "Build a team of agents for orders, refunds and delivery that share context, call store systems through MCP and hand over to a person when a customer is upset.",
        result: "Queries resolved without a handover on a replayed sale-day chat set, with no refund above its limit.",
        uses: "LangGraph · MCP · Tool calling · Guardrails",
    },
    {
        tag: "Manufacturing",
        brands: ["bosch", "siemens", "toyota", "generalelectric"],
        title: "Supply Chain Disruption Planner",
        challenge: "A key supplier misses a shipment, and the production line stops in 48 hours.",
        body: "Forecast demand with ML, then let planning agents weigh alternate suppliers, cost and lead time and recommend a recovery plan.",
        result: "A ranked recovery plan with the cost and delay of every option, ready for a manager to approve.",
        uses: "Forecasting · AutoGen · Multi-agent",
    },
    {
        tag: "Fintech & Payments",
        brands: ["paypal", "stripe", "razorpay", "phonepe"],
        title: "Real-Time Fraud Explainer",
        challenge: "A payments app must stop fraud in milliseconds without blocking genuine customers.",
        body: "Train a fraud classifier on transactions, serve it behind an API and add an LLM layer that writes a plain-English reason for every blocked payment.",
        result: "Precision and recall reported on held-out data, a reason for every block and latency on a live dashboard.",
        uses: "ML · Model serving · LLMs · Monitoring",
    },
    {
        tag: "IT Services & SaaS",
        brands: ["accenture", "infosys", "tcs", "wipro"],
        title: "Production LLMOps Platform",
        challenge: "Your GenAI app works in the demo. Now 5,000 employees need it, on a fixed budget.",
        body: "Containerise a RAG app, deploy it on the cloud with versioned prompts and models, and monitor quality, latency and token cost.",
        result: "A live dashboard that catches drift and cost spikes, and a rollback you can run in one step.",
        uses: "Docker · AWS Bedrock · Azure OpenAI · LLMOps",
    },
    {
        tag: "Telecom",
        brands: ["airtel", "jio", "vodafone", "verizon"],
        title: "Network Outage Root-Cause Agent",
        challenge: "A city-wide outage fires thousands of alarms, and engineers must find the one real cause.",
        body: "Build an agent that groups the alarms, reads logs and past incident reports, and proposes the likely root cause with the steps to fix it.",
        result: "The root cause named with its evidence trail, tested on replayed past incidents.",
        uses: "LangGraph · RAG · Log analytics",
    },
    {
        tag: "Logistics",
        brands: ["dhl", "fedex", "ups"],
        title: "Delivery Exception Agent",
        challenge: "Heavy rain floods three delivery zones an hour before peak dispatch.",
        body: "Build an agent that spots at-risk orders, re-plans routes, rebooks slots and messages customers, with a dispatcher approving each change.",
        result: "Every affected order re-planned or flagged, with a customer update for each, in one workflow.",
        uses: "Agentic AI · Tool calling · Human-in-the-loop",
    },
    {
        tag: "Consulting & Legal",
        brands: [`${ASSET}/images/figma/co-deloitte.webp`, `${ASSET}/images/figma/co-kpmg.webp`, `${ASSET}/images/figma/co-pwc.webp`],
        title: "Contract Review Agent",
        challenge: "A deal team has 300 vendor contracts to review before Friday.",
        body: "Build an agent that pulls out the key clauses, compares them with the firm's playbook and drafts a risk memo for each contract.",
        result: "Risky clauses flagged with page references, checked against a hand-labelled sample.",
        uses: "RAG · LlamaIndex · Structured outputs · Evaluation",
    },
    {
        tag: "HR & Talent",
        brands: ["indeed", "sap"],
        title: "Fair Hiring Screener",
        challenge: "One job post draws 2,000 resumes, and the shortlist has to be fair and explainable.",
        body: "Match resumes to the role with embeddings and a BERT model, rank the shortlist and audit it for bias before a recruiter sees it.",
        result: "A ranked shortlist with the reason for each pick, and a bias report the recruiter signs off.",
        uses: "NLP · BERT · Embeddings · Responsible AI",
    },
    {
        tag: "Media & Entertainment",
        brands: ["netflix", "spotify", "youtube", "sony"],
        title: "Content Localisation Studio",
        challenge: "A streaming launch needs descriptions and thumbnails in six Indian languages by next week.",
        body: "Build a GenAI pipeline that writes localised descriptions, generates on-brand thumbnails and checks every asset against brand and safety rules.",
        result: "Every asset passes an automated brand and safety check before an editor approves it.",
        uses: "LLMs · Stable Diffusion · Flux · Guardrails",
    },
    {
        tag: "Energy & Utilities",
        brands: ["shell", "schneiderelectric", "abb", "tesla"],
        title: "Field Maintenance Copilot",
        challenge: "A technician at a remote site faces an unknown fault code with no expert on call.",
        body: "Build a multimodal assistant that reads a photo of the equipment, finds the right step in thousands of manual pages and logs the fix.",
        result: "Answers grounded in the manual with the page shown, tested on a set of fault scenarios.",
        uses: "Multimodal RAG · Vector DB · Azure OpenAI",
    },
    {
        tag: "Travel & Hospitality",
        brands: ["airbnb", "bookingdotcom", "emirates", "marriott"],
        title: "Disruption Rebooking Agents",
        challenge: "Fog cancels 40 morning flights, and hundreds of travellers need new plans fast.",
        body: "Build agents that find each traveller's options, rebook within fare rules, move hotel stays and send updates, escalating the hard cases.",
        result: "Every traveller rebooked or escalated, with no booking that breaks a fare rule.",
        uses: "CrewAI · MCP · Multi-agent · Guardrails",
    },
    {
        tag: "Automotive",
        brands: ["bmw", "volkswagen", "hyundai", "ford"],
        title: "Connected-Car Diagnostics Assistant",
        challenge: "Service centres see the same warning lights again and again, and fixes vary by mechanic.",
        body: "Combine anomaly detection on sensor data with a RAG assistant over service manuals, so every mechanic gets the same diagnosis and repair steps.",
        result: "Faults caught from sensor data, matched to the right repair procedure and logged for the next visit.",
        uses: "ML · Anomaly detection · RAG · LLMOps",
    },
];
/**
 * This page's own wording of the 15 capstone briefs (readability pass, 10 Dec 2026), in DOMAIN_PROJECTS order. Same
 * situation, build and result as DOMAIN_PROJECTS (which the other AI city pages share), in shorter sentences.
 */
const BLR_PROJECT_COPY = [
    {
        challenge: "Loan files keep piling up. Yet every approval has to pass an audit.",
        body: "Train a credit-risk model on applicant data. Then add a RAG copilot that explains each score against the lending policy. It also drafts the underwriter's note.",
        result: "An explainable score and a policy citation in every note. Also, a bias check across applicant groups before go-live.",
    },
    {
        challenge: "Thousands of claims come in each week as photos, PDFs and forms. But a few of them are fraud.",
        body: "Build a multi-agent pipeline that reads every document and checks the claim against the policy. It then flags fraud patterns and fast-tracks the clean claims.",
        result: "Clean claims cleared end to end. Every flagged claim then goes to a person, with the reason attached.",
    },
    {
        challenge: "Doctors lose hours to paperwork. Still, patient data must never leave the hospital's control.",
        body: "Fine-tune an open model to turn clinical notes into discharge summaries. It also masks personal details. Then it waits for a doctor's sign-off before saving.",
        result: "No personal details in any output on your test set. Also, a scored win over the base model.",
    },
    {
        challenge: "During a festive sale, queries on orders, refunds and delivery all pour in at once.",
        body: "Build a team of agents for orders, refunds and delivery. They share context and call store systems through MCP. But when a customer is upset, they hand over to a person.",
        result: "Queries resolved with no handover on a replayed sale-day chat set. Also, no refund goes above its limit.",
    },
    {
        challenge: "A key supplier misses a shipment. As a result, the production line stops in 48 hours.",
        body: "First, forecast demand with ML. Then let planning agents weigh other suppliers, cost and lead time, and recommend a recovery plan.",
        result: "A ranked recovery plan that shows the cost and delay of each option. Then a manager can approve it.",
    },
    {
        challenge: "A payments app must stop fraud in milliseconds. But it can't block genuine customers.",
        body: "Train a fraud classifier on transactions and serve it behind an API. Then add an LLM layer that writes a plain-English reason for every blocked payment.",
        result: "Precision and recall reported on held-out data. Also, a reason for every block and latency on a live dashboard.",
    },
    {
        challenge: "Your GenAI app works in the demo. But now 5,000 employees need it, on a fixed budget.",
        body: "Containerise a RAG app and deploy it on the cloud with versioned prompts and models. Then monitor quality, latency and token cost.",
        result: "A live dashboard that catches drift and cost spikes. Also, a rollback you can run in one step.",
    },
    {
        challenge: "A city-wide outage sets off thousands of alarms. Yet engineers must find the one real cause.",
        body: "Build an agent that groups the alarms and reads logs and past incident reports. Then it proposes the likely root cause, with the steps to fix it.",
        result: "The root cause, named with its evidence trail. Then you test it on replayed past incidents.",
    },
    {
        challenge: "An hour before peak dispatch, heavy rain floods three delivery zones.",
        body: "Build an agent that spots at-risk orders, re-plans routes and rebooks slots. It also messages customers, while a dispatcher approves each change.",
        result: "Every affected order re-planned or flagged in one workflow. Also, an update for each customer.",
    },
    {
        challenge: "A deal team must review 300 vendor contracts before Friday.",
        body: "Build an agent that pulls out the key clauses and compares them with the firm's playbook. Then it drafts a risk memo for each contract.",
        result: "Risky clauses flagged with page references. You then check the flags against a hand-labelled sample.",
    },
    {
        challenge: "One job post draws 2,000 resumes. Still, the shortlist must be fair and explainable.",
        body: "Match resumes to the role with embeddings and a BERT model, then rank the shortlist. Next, audit it for bias before a recruiter sees it.",
        result: "A ranked shortlist with the reason for each pick. Also, a bias report the recruiter signs off.",
    },
    {
        challenge: "By next week, a streaming launch needs descriptions and thumbnails in six Indian languages.",
        body: "Build a GenAI pipeline that writes localised descriptions and makes on-brand thumbnails. Then it checks every asset against brand and safety rules.",
        result: "Every asset passes an automated brand and safety check. Only then does an editor approve it.",
    },
    {
        challenge: "A technician at a remote site faces an unknown fault code. But no expert is on call.",
        body: "Build a multimodal assistant that reads a photo of the equipment. Next, it finds the right step in thousands of manual pages and logs the fix.",
        result: "Answers grounded in the manual, with the page shown. You also test them on a set of fault scenarios.",
    },
    {
        challenge: "Fog cancels 40 morning flights. So hundreds of travellers need new plans, fast.",
        body: "Build agents that find each traveller's options and rebook within fare rules. They also move hotel stays, send updates and escalate the hard cases.",
        result: "Every traveller rebooked or escalated. Also, no booking breaks a fare rule.",
    },
    {
        challenge: "Warning lights repeat across service centres, and each mechanic fixes them a different way.",
        body: "Pair sensor-data anomaly detection with a RAG assistant built on the service manuals. Then every mechanic follows one diagnosis and one set of repair steps.",
        result: "Faults caught from sensor data and matched to the right repair procedure. Each fault then goes into the log for the next visit.",
    },
];
const projects = (live) => ({
    ...live,
    label: "Real-Time AI Projects",
    blocks: [
        { k: "h2", t: "Real-Time Artificial Intelligence Projects" },
        {
            k: "p",
            r: [
                "Don't just learn AI. Ship it. Each capstone puts you in a real business situation. You then use skills from across the course. In the end, you have to prove a clear result. Also add ",
                link("AI Co-Lab", CO_LAB),
                " work with 30+ AI startups, so you leave with proof recruiters can open.",
            ],
        },
        { k: "projects" },
    ],
    projects: DOMAIN_PROJECTS.map((p, i) => ({ ...p, ...BLR_PROJECT_COPY[i], logo: null })),
    projectsVisible: 6,
});

const classroom = {
    id: "Classroom",
    label: "Classroom at BTM",
    blocks: [
        { k: "h2", t: "AI Classes in Bangalore: Classroom at BTM Layout" },
        {
            k: "p",
            r: [
                "Learn artificial intelligence face to face at our Project Innovation Lab in BTM Layout. Classes run ",
                k(`Monday to Thursday, ${CLASSROOM_TIME}`),
                ", so you finish before work. Or go hybrid instead: theory online, then builds at the lab. The lab is a short ride from Koramangala, HSR Layout, Jayanagar and JP Nagar.",
            ],
        },
        // the centre's hours, as in Learnbay's Google listing and the LocalBusiness schema
        { k: "p", r: ["Also, the BTM Layout centre opens its doors ", k("Monday to Saturday, 7:00 AM - 10:30 PM"), "."] },
        // real photos only (never stock or AI): the client's own BTM classroom shots (3 Dec 2026) and photos
        // posted by Learnbay's own account on its BTM Layout Google listing
        {
            k: "gallery",
            items: [
                { src: `${ASSET}/images/btm/btm-classroom-live-class.webp`, small: `${ASSET}/images/btm/btm-classroom-live-class-w640.webp`, w: 1280, h: 854, alt: "A live AI class at Learnbay's BTM Layout classroom in Bangalore, with a mentor at the screen and learners on laptops", caption: "Live class at the BTM Layout lab" },
                { src: `${ASSET}/images/btm/btm-classroom-session.webp`, small: `${ASSET}/images/btm/btm-classroom-session-w640.webp`, w: 1280, h: 853, alt: "Learners on laptops during a session at Learnbay's AI classroom in BTM Layout, Bangalore", caption: "In session at BTM Layout" },
                { src: `${ASSET}/images/btm/btm-classroom-focus.webp`, small: `${ASSET}/images/btm/btm-classroom-focus-w640.webp`, w: 1280, h: 853, alt: "A learner with headphones working on an AI project at Learnbay's Bangalore classroom", caption: "Hands-on project work" },
                { src: `${ASSET}/images/btm/btm-batch-photo.webp`, small: `${ASSET}/images/btm/btm-batch-photo-w640.webp`, w: 1280, h: 853, alt: "A batch of Learnbay learners together at the BTM Layout classroom in Bangalore", caption: "A batch at the lab" },
                { src: `${ASSET}/images/btm/btm-classroom-learners.webp`, small: `${ASSET}/images/btm/btm-classroom-learners-w640.webp`, w: 1280, h: 960, alt: "A full room of learners building projects at Learnbay's classroom in Bangalore", caption: "Full house" },
                { src: `${ASSET}/images/btm/btm-learnbay-building.webp`, small: `${ASSET}/images/btm/btm-learnbay-building-w640.webp`, w: 1280, h: 960, alt: "Learnbay's centre in Bengaluru, with its AI-first learning banner on the building", caption: "Learnbay, Bengaluru" },
            ],
            note: "Real photos from Learnbay's BTM Layout classroom.",
        },
        // the visit form and the map, side by side
        { k: "slot", name: "visitForm" },
        // the online / classroom / hybrid cards now sit at the foot of "About the Course"
    ],
};

/* ---------- Related guides: every relevant blog and AI program on the site (client, 3 Dec 2026) ----------
   Internal links only (same tab, dofollow). Anchors describe the target page and never reuse "AI course in
   Bangalore" (this page's own keyword); the Bangalore blog is already linked from "Why Learnbay" and contact. */
const B = (slug) => `/blogs/${slug}`;
const guides = {
    id: "Guides",
    label: "AI Career Guides",
    blocks: [
        { k: "h2", t: "AI Career Guides and Course Comparisons" },
        { k: "p", r: ["Still comparing options or planning your move into AI? Then start with these Learnbay guides on courses, careers and the skills employers test for."] },
        {
            k: "links",
            groups: [
                {
                    title: "Choose the right course",
                    items: [
                        { label: "Best AI Courses in India, Compared", href: B("best-ai-courses-in-india-compared") },
                        { label: "How to Choose an AI Course with Placement", href: B("how-to-choose-best-ai-course-in-india-with-placement") },
                        { label: "Generative AI and Agentic AI Courses Compared", href: B("best-generative-ai-agentic-ai-courses") },
                        { label: "Best Forward Deployed Engineer Courses in India", href: B("best-forward-deployed-engineer-courses-in-india") },
                        { label: "Best Forward Deployed Engineer Courses in Bangalore", href: B("best-forward-deployed-engineer-courses-in-bangalore") },
                    ],
                },
                {
                    title: "AI careers and jobs",
                    items: [
                        { label: "High-Value AI Jobs in India", href: B("ai-jobs-in-india") },
                        { label: "How AI Is Changing India's Job Market", href: B("impact-of-ai-on-indias-job-market") },
                        { label: "Tech and Non-Tech Careers in Bangalore", href: B("tech-non-tech-careers-bangalore-guide") },
                        { label: "Best Domains for Data Science and AI", href: B("best-domains-for-data-science-and-ai") },
                        { label: "Data Science Careers in the Agentic AI Age", href: B("accelerate-data-science-careers-in-agentic-ai") },
                        { label: "Skills to Survive Tech Layoffs", href: B("master-tech-layoffs-survival-skills") },
                    ],
                },
                {
                    title: "Skills and projects",
                    items: [
                        { label: "Generative AI Learning Path, Step by Step", href: B("step-by-step-generative-ai-learning-path") },
                        { label: "Generative AI Skills That Get You Hired", href: B("top-generative-ai-skills-to-get-hired") },
                        { label: "Agentic AI Projects That Get You Hired", href: B("agentic-ai-projects-that-get-you-hired") },
                        { label: "Agentic AI Frameworks and Use Cases", href: B("agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics") },
                    ],
                },
            ],
            // interlinking (client, 3 Dec 2026): every relevant course page on the site; the software developers
            // program moved into "Who Is This For?" so it is linked once
            more: [
                {
                    lead: "Other AI programs",
                    items: [
                        { label: "Forward Deployed AI Engineer Course", href: "/artificial-intelligence/forward-deployed-engineer-course" },
                        // the sibling Bangalore city page for FDE (3 Dec 2026)
                        { label: "Forward Deployed Engineer Course in Bangalore", href: "/artificial-intelligence/forward-deployed-engineer-course-in-bangalore" },
                        { label: "Generative AI and Agentic AI Program", href: "/genai-agentic-ai-program" },
                        { label: "AI Engineering Master Program", href: "/ai-engineering-master-program" },
                        { label: "Generative AI and Machine Learning Program for Tech Professionals", href: "/datascience/artificial-intelligence-certification-course" },
                        { label: "Data Analytics with Generative AI", href: "/artificial-intelligence/generative-ai-analytics-course" },
                        { label: "Applied AI Practitioner Program (no coding)", href: "/artificial-intelligence/applied-ai-practitioner-program" },
                    ],
                },
                {
                    lead: "More in Bangalore",
                    items: [
                        { label: "Data Analytics Course in Bangalore", href: "/datascience/bangalore/data-analytics-course-training-in-bangalore" },
                        { label: "Business Analytics Course in Bangalore", href: "/datascience/bangalore/business-analytics-course-training-in-bangalore" },
                        { label: "Cloud Computing Course in Bangalore", href: "/cloud-and-devops/bangalore/online-cloud-computing-course-bangalore" },
                    ],
                },
                {
                    lead: "Course comparisons",
                    items: [
                        { label: "Best Data Analytics Courses in Bangalore", href: B("best-data-analytics-course-in-bangalore") },
                        { label: "Best AI Courses in Delhi NCR", href: B("best-ai-courses-in-delhi") },
                        { label: "Best AI Courses in Pune", href: B("best-ai-courses-in-pune") },
                    ],
                },
                {
                    lead: "Other cities",
                    items: [
                        { label: "AI Course in Hyderabad", href: "/datascience/hyderabad/artificial-intelligence-ai-course-training-hyderabad" },
                        { label: "AI Course in Chennai", href: "/datascience/chennai/artificial-intelligence-ai-course-training-chennai" },
                        { label: "AI Course in Delhi", href: "/datascience/delhi/artificial-intelligence-ai-course-training-delhi" },
                        { label: "AI Course in Mumbai", href: "/datascience/mumbai/artificial-intelligence-ai-course-training-mumbai" },
                        { label: "AI Course in Pune", href: "/datascience/pune/artificial-intelligence-ai-course-training-pune" },
                    ],
                },
            ],
        },
    ],
};
const FAQ = [
    {
        id: "course",
        label: "Course",
        items: [
            { q: "Why choose Learnbay for artificial intelligence in Bangalore?", a: "Look for live mentors, real projects, placement support and timings that fit your day. So Learnbay runs live online batches and a classroom at BTM Layout, with 25 seats per batch. You also earn IBM, Microsoft and IIT Patna certificates and get assured AI job interviews." },
            { q: "How does Learnbay's AI training in Bangalore compare with university and self-paced options?", a: "Bangalore has three kinds of options. First, university and executive programs, such as IISc, IIM Bangalore and IIIT Bangalore. Second, live job-focused institutes with classrooms, such as Learnbay at BTM Layout. Third, self-paced online platforms. So compare them on live mentoring, projects, placement support, fees and batch timings." },
            { q: "What is the best course in AI?", a: "For most working professionals in 2027, the best course teaches machine learning, generative AI and agentic AI through real projects. For example, Learnbay's GenAI and Agentic AI Master Program covers Python, ML, LLMs, RAG, AI agents and LLMOps in 9 months." },
            { q: "Is this AI course good for freshers?", a: "Yes. You need no prerequisites, because Module 1 starts with Python basics. Freshers also get extra mentor support. Just plan for 8-10 hours a week." },
            { q: "What is the AI course fee in Bangalore at Learnbay?", a: "The GenAI and Agentic AI Master Program costs ₹1,59,000 + 18% GST. But you can pay by EMI from ₹7,999 a month. Also, a profile review can get you up to 25% scholarship." },
            { q: "How long is the AI course in Bangalore?", a: "It runs for 9 months, with 400+ hours of live artificial intelligence classes. Online weekday batches meet Monday to Thursday, 8:00 to 10:30 PM IST. Weekend batches, on the other hand, meet Saturday and Sunday, 8:00 AM to 12:00 PM IST." },
            { q: "Can I attend AI classes offline in Bangalore?", a: "Yes. Our BTM Layout classroom meets Monday to Thursday, 8:00 to 10:00 AM IST. You can also learn live online. Or go hybrid: theory online, then builds and interview prep at the lab." },
            { q: "Are there weekend AI classes in Bangalore?", a: "Yes. Our live online weekend batches meet Saturday and Sunday, 8:00 AM to 12:00 PM IST. The BTM classroom, however, runs on Monday to Thursday mornings." },
            { q: "How many seats are there in each batch?", a: "25 seats per batch, so each learner gets time with the mentors." },
            { q: "Can I visit the BTM classroom before I enroll?", a: "Yes. Book a visit first. Then meet the mentors, see the lab and hold your seat in the next batch." },
            { q: "What will I build in the AI course?", a: "You build a deployed GenAI app, a RAG assistant and AI agents that automate a workflow. You also do 2 industry electives and AI Co-Lab projects with startups." },
            { q: "What is AI Co-Lab?", a: "It is Learnbay's program where you build real GenAI, Agentic AI and AI automation projects with 30+ AI startups. So your portfolio shows work that shipped." },
            { q: "Are there prerequisites for this AI course in Bangalore?", a: "No. Beginners are welcome, because Module 1 starts with Python basics. Freshers and non-IT learners also get extra support along the way." },
            { q: "Which certifications will I get after the AI course?", a: "You get certificates from IBM, Microsoft and IIT Patna. You also earn a capstone certificate for your real-time project." },
            { q: "What if I miss a few classes?", a: "Your 3-year Flexi Pass covers you. It lets you rejoin any live batch, so you never lose a topic." },
            { q: "Does this AI course in Bangalore cover machine learning?", a: "Yes. Module 2 covers machine learning, deep learning and NLP. Then you move on to LLMs, RAG and AI agents. So it works as a complete artificial intelligence and machine learning program." },
            { q: "Is Learnbay's AI course in Bangalore right for working professionals?", a: "Pick a course with live classes, real projects, placement support and timings that fit your job. Learnbay's AI training in Bangalore runs online on weekday evenings or weekends. Or you can attend weekday mornings at BTM Layout instead. Either way, each batch has 25 seats." },
            { q: "Where is Learnbay's AI institute in Bangalore?", a: "Our Project Innovation Lab is at 2nd Floor, 6, Outer Ring Rd, BTM 1st Stage, Bengaluru 560068. It is also a short ride from Koramangala, HSR Layout and Jayanagar." },
        ],
    },
    {
        id: "fees",
        label: "Fees & Scholarship",
        items: [
            { q: "What is the cost of an AI course in Bangalore?", a: "Short classroom AI courses in Bangalore start at about ₹16,000. University and executive programs, however, cost ₹1.4-2.25 lakh (institute websites, December 2026). Learnbay's 9-month AI course is ₹1,59,000 + GST. You can also pay by EMI from ₹7,999 a month and get up to 25% scholarship." },
            { q: "What is the cost of AI training?", a: "It depends on length and format. Short tool courses cost less. But 6-12 month programs with live mentors, projects and placement support cost more. For example, Learnbay's live AI training in Bangalore is ₹1,59,000 + GST, or from ₹7,999 a month on no-cost EMI." },
            { q: "Can I pay the AI course fee in instalments?", a: "Yes. No-cost EMI plans run for 6, 9 or 12 months, from ₹7,999 a month. You can also choose a zero-interest loan with your Aadhaar, PAN and last 3 months' salary slips." },
            { q: "Is there a scholarship or group discount?", a: "Yes. A profile review can earn you a scholarship of up to 25%. And if friends join with you, the group discount is 5% for 2 people, 8% for 3, and up to 10% for 4 or more." },
            { q: "What is the 3-year Flexi Pass?", a: "It gives you access to every live batch for 3 years. So you can repeat topics or switch batches. That makes it ideal for shift or weekend workers." },
            { q: "What is the refund policy?", a: "Refunds follow Learnbay's refund and cancellation policy. You can read it at learnbay.co/refund-cancellation-policy." },
        ],
    },
    {
        id: "placement",
        label: "Placement",
        items: [
            { q: "Does Learnbay's AI course in Bangalore come with placement assistance?", a: "Yes. You get a project portfolio that mentors review, a resume rebuild and mock interviews. You also get referrals to 350+ hiring partners and assured AI job interviews. Still, no course can guarantee a job." },
            { q: "Is AI a high paid job?", a: "Yes. In India, AI engineers earn about ₹6-10 LPA as freshers and ₹12-30 LPA at 3-6 years. Bengaluru also pays the most: ₹15-40 LPA for mid-level roles (Taggd, 2026). In addition, jobs that need AI skills pay 56% more on average than similar roles (PwC, 2025)." },
            { q: "What salary hike do Learnbay AI alumni report?", a: "It depends on your experience and role. Overall, Learnbay alumni report a 129% average salary hike (self-reported and indicative; past record is no guarantee)." },
            { q: "Who is eligible for job assistance?", a: "You qualify once you score at least 70% in assessments and finish the assignments and case studies. You also need to complete the recommended real-time projects." },
            { q: "How long does job assistance last?", a: "It lasts 1 year after you complete the course. In that year, you also get mock interviews, portfolio reviews and referrals." },
        ],
    },
    {
        id: "projects",
        label: "Projects & Domains",
        items: [
            { q: "How are projects done in Bangalore?", a: "You work in small groups at the BTM lab or live online. Also, each group has a dedicated project mentor." },
            { q: "Can I change my domain elective later?", a: "Yes. You can switch it any time within your course access period." },
        ],
    },
];

/** "1.5 Months" -> "P1M15D", "2 Weeks" -> "P2W", "3 Days" -> "P3D" (ISO 8601 for schema). */
function isoDuration(d) {
    const m = d.match(/([\d.]+)\s*(day|week|month)/i);
    if (!m)
        return undefined;
    const n = parseFloat(m[1]);
    const unit = m[2].toLowerCase();
    if (unit === "day")
        return `P${n}D`;
    if (unit === "week")
        return `P${n}W`;
    return Number.isInteger(n) ? `P${n}M` : `P${Math.floor(n)}M${Math.round((n % 1) * 30)}D`;
}

const DAYS = (names) => names.map((d) => `https://schema.org/${d}`);
/** weekly class time per batch type (Learnbay timings, 2 Dec 2026); 9 months is about 39 weeks */
const WEEKLY = (hours, byDay, start, end) => ({
    "@type": "Schedule",
    duration: hours,
    repeatFrequency: "Weekly",
    repeatCount: 39,
    byDay: DAYS(byDay),
    startTime: start,
    endTime: end,
    scheduleTimezone: "Asia/Kolkata",
});

/** breadcrumb trail: shown above the hero and in the BreadcrumbList schema */
const CRUMBS = [
    { name: "Home", href: "/" },
    { name: "AI Courses", href: "/datascience/artificial-intelligence-certification-course" },
    { name: "AI Course in Bangalore", href: BANGALORE_AI_PATH },
];

function schema(next = { onsite: null, online: null }) {
    const start = (m) => (next[m] ? { startDate: next[m] } : {});
    const org = `https://www.learnbay.co/#bangalore`;
    const course = `${URL}#course`;
    return [
        {
            "@context": "https://schema.org",
            "@graph": [
                {
                    "@type": "WebPage",
                    "@id": `${URL}#webpage`,
                    url: URL,
                    name: TITLE,
                    description: DESCRIPTION,
                    inLanguage: "en-IN",
                    dateModified: UPDATED,
                    video: { "@id": `${URL}#video` },
                    breadcrumb: { "@id": `${URL}#breadcrumb` },
                    mainEntity: { "@id": course },
                    isPartOf: { "@type": "WebSite", name: "Learnbay", url: "https://www.learnbay.co/" },
                },
                {
                    "@type": "Course",
                    "@id": course,
                    name: "AI Course in Bangalore - GenAI and Agentic AI Master Program",
                    alternateName: ["Artificial Intelligence Course in Bangalore", "AI Training in Bangalore", "AI and ML Course in Bangalore"],
                    keywords: KEYWORDS.join(", "),
                    description: "Live, project-first AI training in Bangalore covering GenAI, Agentic AI, RAG, AI automation and LLMOps, with IBM, Microsoft and IIT Patna certificates, placement assistance and a classroom at BTM Layout.",
                    url: URL,
                    inLanguage: "en",
                    image: OG_IMAGE,
                    provider: { "@id": org },
                    educationalCredentialAwarded: "IBM, Microsoft and IIT Patna certificates, plus a capstone project certificate",
                    financialAidEligible: "Scholarship up to 25% on profile review; no-cost EMI over 6, 9 or 12 months",
                    offers: { "@type": "Offer", category: "Paid", price: "159000", priceCurrency: "INR" },
                    syllabusSections: BLR_MODULES.map((m) => ({
                        "@type": "Syllabus",
                        name: m.title,
                        ...(m.body ? { description: m.body } : {}),
                        ...(m.duration && isoDuration(m.duration) ? { timeRequired: isoDuration(m.duration) } : {}),
                    })),
                    hasCourseInstance: [
                        {
                            "@type": "CourseInstance",
                            name: "Live online, weekday batch",
                            courseMode: "Online",
                            courseWorkload: "PT400H",
                            courseSchedule: WEEKLY("PT10H", ["Monday", "Tuesday", "Wednesday", "Thursday"], "20:00", "22:30"),
                            ...start("online"),
                        },
                        {
                            "@type": "CourseInstance",
                            name: "Live online, weekend batch",
                            courseMode: "Online",
                            courseWorkload: "PT400H",
                            courseSchedule: WEEKLY("PT8H", ["Saturday", "Sunday"], "08:00", "12:00"),
                        },
                        {
                            "@type": "CourseInstance",
                            name: "BTM Layout classroom",
                            courseMode: "Onsite",
                            location: { "@id": org },
                            courseWorkload: "PT400H",
                            courseSchedule: WEEKLY("PT8H", ["Monday", "Tuesday", "Wednesday", "Thursday"], "08:00", "10:00"),
                            ...start("onsite"),
                        },
                    ],
                },
                {
                    // also a LocalBusiness, as on the live page (same hours as its markup and Learnbay's Google listing:
                    // Mon-Sat 07:00-22:30; shown on the page in the classroom section)
                    "@type": ["EducationalOrganization", "LocalBusiness"],
                    "@id": org,
                    image: OG_IMAGE,
                    priceRange: "₹7,999/month EMI; ₹1,59,000 + GST",
                    openingHoursSpecification: [
                        { "@type": "OpeningHoursSpecification", dayOfWeek: DAYS(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"]), opens: "07:00", closes: "22:30" },
                    ],
                    name: "Learnbay - Bangalore",
                    url: "https://www.learnbay.co/",
                    // the brand logo on Learnbay's CDN (not a raw S3 URL), and the centre tied to the one Learnbay Organization
                    logo: LOGO,
                    parentOrganization: { "@id": ORG_ID },
                    telephone: "+91-7795687988",
                    email: "contacts@learnbay.co",
                    address: {
                        "@type": "PostalAddress",
                        streetAddress: "2nd Floor, 6, Outer Ring Rd, Dollar Scheme Colony, 1st Phase, BTM 1st Stage",
                        addressLocality: "Bengaluru",
                        addressRegion: "Karnataka",
                        postalCode: "560068",
                        addressCountry: "IN",
                    },
                    geo: { "@type": "GeoCoordinates", latitude: 12.9165465, longitude: 77.6183195 },
                    hasMap: "https://maps.app.goo.gl/Zoq3cu9uC1R9R6iz9",
                },
                {
                    "@type": "VideoObject",
                    "@id": `${URL}#video`,
                    name: YT_TITLE,
                    description: "Learnbay's honest, ranked top 5 AI courses in Bangalore: classroom, online and hybrid options compared.",
                    thumbnailUrl: [`https://i.ytimg.com/vi/${YT_ID}/hqdefault.jpg`],
                    uploadDate: "2026-08-06T05:41:16-07:00",
                    duration: "PT5M33S",
                    embedUrl: `https://www.youtube.com/embed/${YT_ID}`,
                    contentUrl: `https://www.youtube.com/watch?v=${YT_ID}`,
                    publisher: { "@id": ORG_ID },
                },
                ORG_NODE,
                {
                    "@type": "BreadcrumbList",
                    "@id": `${URL}#breadcrumb`,
                    // the same trail as the visible breadcrumb (CRUMBS)
                    itemListElement: CRUMBS.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `https://www.learnbay.co${c.href}` })),
                },
            ],
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            // every visible question and answer, word for word
            mainEntity: FAQ.flatMap((g) => g.items).map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
        },
    ];
}

/** The live page with the brief applied, V2 copy. */
/** The source list's spacing, tidied: "Agram[560007]" to "Agram [560007]", " :X" to ": X", "a,b" to "a, b". */
function tidyAreas(blocks) {
    const fix = (t) => t
        .replace(/\s*:\s*/g, ": ")
        .replace(/(\S)\[/g, "$1 [")
        .replace(/,(?=\S)/g, ", ")
        .replace(/\s{2,}/g, " ");
    return blocks.map((b) => b.k === "p" ? { ...b, r: b.r.map((x) => (typeof x === "string" ? fix(x) : { ...x, t: x.t.trimEnd() })) } : b);
}

export function applyBangaloreAi(d) {
    const sec = (id) => d.sections.find((s) => s.id === id);
    const live = sec("Domain");

    return {
        ...d,
        meta: { ...d.meta, title: TITLE, description: DESCRIPTION, ogTitle: TITLE, ogDescription: OG_DESCRIPTION, ogImage: OG_IMAGE, keywords: null, robots: "index, follow" },
        // no <meta name="keywords"> (client, 3 Dec 2026): Google ignores it and it shows competitors the targets;
        // KEYWORDS stays as the page's target list and in the Course schema
        hero: {
            ...d.hero,
            eyebrow: "AI & ML Program · Live Online + Classroom in Bangalore",
            // "artificial intelligence" back in the H1 (client, 3 Dec 2026): Search Console, Sep-Nov 2026, shows 276
            // impressions for "artificial intelligence course in bangalore" and 125 for "...institute in bangalore"
            // SEO audit (client approved, 3 Dec 2026): "Course in Bangalore Training" did not read as a sentence. The H1
            // keeps "AI course in Bangalore" and "Artificial Intelligence Course in Bangalore" unbroken; "AI training in
            // Bangalore" is in the title and the bold lede
            h1: "AI (Artificial Intelligence) Course in Bangalore",
            h1Span: "with Placement Assistance",
            // both head terms once each, right after the H1: "AI training in Bangalore" (bold) and "AI courses in Bangalore"
            lede: ["Live ", k("AI training in Bangalore"), " for working professionals. Learnbay's AI courses in Bangalore teach GenAI, Agentic AI and machine learning through real projects. Learn online or in our classroom. You also get mock interviews and placement support."],
            highlights: ["35,000+ learners since 2015", "129%* average salary hike", "400+ hours of live classes", "Online + BTM classroom"],
        },
        stories: d.stories && d.stories.kind === "quotes" ? { ...d.stories, sub: "Real career moves by Learnbay learners" } : d.stories,
        fee: d.fee
            ? {
                ...d.fee,
                h2: "AI Course Fees in Bangalore & Batch Details",
                sub: "One transparent fee, paid monthly with no-cost EMI",
                scholarship: { ...d.fee.scholarship, body: "A quick profile review can get you up to 25% off the fee." },
            }
            : null,
        nav: [
            { id: "Program", label: "About the Course" },
            { id: "Why", label: "Why Learnbay" },
            { id: "Domain", label: "Domains" },
            { id: "Certification", label: "Certification" },
            { id: "Module", label: "Syllabus" },
            { id: "Tools", label: "Tools" },
            { id: "Job", label: "Placement" },
            { id: "Projects", label: "Projects" },
            { id: "Classroom", label: "Classroom at BTM" },
            { id: "FAQ", label: "FAQs" },
        ],
        sections: [
            { id: "Program", label: "About the Course", blocks: about },
            { id: "Why", label: "Why Learnbay", blocks: why },
            { ...live, blocks: domain(live.blocks) },
            {
                ...sec("Certification"),
                blocks: certification,
                // the 4 certificates this course awards, as framed prints (files in public/images/certs)
                certFrame: 1,
                certs: [
                    { src: `${ASSET}/images/certs/ibm.webp`, width: 440, height: 321, title: "IBM certificate", alt: "Sample IBM certificate issued with Learnbay" },
                    { src: `${ASSET}/images/certs/microsoft.webp`, width: 665, height: 440, title: "Microsoft certificate", alt: "Sample Microsoft Certified: Azure AI Fundamentals certificate" },
                    { src: `${ASSET}/images/certs/iit-patna.webp`, width: 1200, height: 848, title: "IIT Patna certificate", alt: "Sample IIT Patna Vishlesan I-Hub Foundation course completion certificate" },
                    { src: `${ASSET}/images/certs/capstone.webp`, width: 1200, height: 848, title: "Capstone project certificate", alt: "Sample capstone real-time project certificate" },
                ],
            },
            {
                ...sec("Module"),
                // the syllabus intro and modules, then the GenAI and Agentic AI H2, then mentors and the syllabus buttons
                blocks: [...syllabus.slice(0, 3), ...genaiAgentic, ...syllabus.slice(3)],
                // all 7 modules of the GenAI and Agentic AI Master Program (structure synced, copy unique)
                modules: BLR_MODULES,
            },
            { id: "Tools", label: "Tools & Tech Stack", blocks: tools },
            { ...sec("Job"), blocks: placement },
            projects(sec("Projects")),
            classroom,
            // the ratings card on its own, as a standalone band (no section heading)
            {
                id: "Alumni",
                label: "Reviews",
                bare: 1,
                head: {
                    tag: "Reviews",
                    title: "Learnbay Reviews: Rated 4.7 by Learners",
                    lede: "35,000+ learners since 2015. Independent ratings on Course Report, SwitchUp and Google, and top rated on LinkedIn.",
                    // no "Read Learnbay Alumni Reviews" button: the reviews page is not finished (client, 3 Dec 2026)
                },
                blocks: [{ k: "moves", tiles: 1, items: [] }],
            },
            guides,
            sec("FAQ"),
        ],
        faq: { ...d.faq, sub: "Quick answers about fees, timings, seats and placement", groups: FAQ },
        // the live page's areas list (spacing tidied). It was shown as an "Areas we serve" section above the footer
        // (client, 3 Dec 2026: "don't remove - add all"); the section was removed (client, 7 Dec 2026), so this list
        // is no longer rendered
        cityText: tidyAreas(d.cityText),
        extra: {
            // this page is the GenAI and Agentic AI course: its counselling and brochure forms send "Generative AI"
            interest: "Generative AI",
            // the floating button is WhatsApp here (client link), not Ask Bayo
            whatsappLauncher: "https://api.whatsapp.com/send/?phone=%2B916366841343&text&type=phone_number&app_absent=0",
            heroCta: { label: null, introVideo: null },
            heroNote: [`From ${MONTHLY}/month`, "Up to 25% scholarship", `${SEATS} seats per batch`],
            heroFootnote: `Updated ${UPDATED_TEXT}. ${STAR_NOTE}`,
            // client, 3 Dec 2026: a few internal links after the hero (overrides "link only the master program page").
            // Anchors never reuse "AI course in Bangalore"; each is a real page on this site, same tab, dofollow.
            related: [
                { label: "GenAI & Agentic AI Master Program", href: MASTER },
                { label: "Machine Learning Course in Bangalore", href: "/datascience/bangalore/machine-learning-course-training-in-bangalore" },
                { label: "Data Science Course in Bangalore", href: DS_BANGALORE },
                // learnbay_v3: the student projects showcase lives on its own host here (same link as the AI Co-Lab page)
                { label: "Student Projects", href: "https://student-projects.lbayms.in/", external: true },
                // not /reviews: the reviews page is not finished (client, 3 Dec 2026)
                { label: "AI Co-Lab Startup Projects", href: CO_LAB },
            ],
            // hero proof bar: fee, placement, then the Google rating (linked to the BTM listing) and learner count
            heroFacts: [
                { title: `${MONTHLY}/month`, sub: "No-cost EMI" },
                { title: "350+ hiring partners", sub: "Placement assistance" },
            ],
            heroTrust: { rating: "4.7", source: "on Google", learners: "35,000+ learners since 2015", href: "https://maps.app.goo.gl/Zoq3cu9uC1R9R6iz9" },
            heroForm: {
                title: "Request a Demo Session",
                perks: ["Fees & EMI", "Batch dates", "Live demo"],
                submit: "Book Live Demo Session",
                program: PROGRAM,
                experience: [],
                formLocation: "city_hero",
                intent: "demo",
                modeLabels: { online: "Live online", onlineSub: "From anywhere", offline: "Classroom" },
                done: { title: "Demo request received", body: "A counsellor will call {phone} on WhatsApp shortly with the fees, batch dates and your demo session slot." },
            },
            demoForm: {
                title: "Check Your AI Skill Gap",
                submit: "Start My 10-Minute Test",
                program: PROGRAM,
                experience: EXPERIENCE,
                formLocation: "city_hero",
                intent: "skill-gap",
                noMode: 1,
                redirect: SKILLSNXT,
                lead: "Take the test now and see how AI-ready you are, based on your background.",
                done: { title: "Opening your 10-minute test", body: "Taking you to your AI skill gap test on SkillsNxt now." },
            },
            scholarshipForm: {
                title: null,
                submit: "Check Scholarship Eligibility",
                program: PROGRAM,
                experience: EXPERIENCE,
                formLocation: "city_fee",
                intent: "scholarship",
                done: { title: "Your profile is in for review", body: "A counsellor will call {phone} on WhatsApp shortly with your scholarship eligibility." },
            },
            visitForm: {
                title: "Visit the lab, hold your seat",
                lead: `Meet the mentors, see the BTM lab and keep a seat in the next ${SEATS}-seat batch.`,
                submit: "Book My Visit",
                program: PROGRAM,
                experience: [],
                formLocation: "city_classroom",
                intent: "campus-visit",
                modeDefault: "offline",
                done: { title: "Your visit request is in", body: "A counsellor will call {phone} on WhatsApp shortly to fix your visit and hold your seat." },
            },
            feeMonthly: { amount: MONTHLY, note: "+ GST. 6, 9 and 12-month no-cost EMI plans also available." },
            feeNote: null,
            // the seat cap per batch only (client, 7 Dec 2026: "Keep 25 seats per batch").
            // Never a random or made-up number (false urgency is a banned dark pattern under India's CCPA guidelines).
            schedule: {
                seats: SEATS,
                seatsNote: "batches filling",
                flexi: "Miss a class? Then use your 3-year Flexi Pass to rejoin any live batch.",
                online: {
                    title: "Live Online",
                    rows: [
                        { label: "Weekday batch", detail: "Monday to Thursday, 8:00 - 10:30 PM IST", batch: true },
                        { label: "Weekend batch", detail: "Saturday and Sunday, 8:00 AM - 12:00 PM IST", batch: true },
                    ],
                },
                classroom: {
                    title: "Classroom / Hybrid",
                    rows: [
                        { label: "Classroom batch", detail: `Monday to Thursday, ${CLASSROOM_TIME} at BTM Layout`, batch: true },
                        { label: "Hybrid", detail: "Theory live online; builds and interview prep at the BTM lab", batch: true },
                    ],
                },
            },
            faqTitle: "FAQs: AI Course in Bangalore",
            whatsappText: "Hi, I want details of the AI course in Bangalore - fees, next batch and seats.",
            stickyLabel: "Book a Demo Session",
            jsonLd: schema,
            batches: BATCHES,
            collab: ["ibm", "microsoft", "iitPatna", "nasscom"],
            skillJump: "loc-bangalore-ai",
            breadcrumb: CRUMBS,
            stripCta: {
                title: "This could be you!",
                caption: "Your role today → AI Engineer, next",
                button: "Check Your AI Skill Gap",
                redirect: SKILLSNXT,
            },
            closing: {
                title: "Still deciding? Check your AI skill gap in 10 minutes.",
                body: "Take a 10-minute online test. Then see where you stand against the AI roles hiring in Bangalore. Prefer to talk first? Just WhatsApp or call us.",
                related: ["Still comparing AI courses in Bangalore? See ", link("how 10 Bangalore AI programs compare", BLOG), ". Want data science instead? Explore the ", link("Data Science Course in Bangalore", DS_BANGALORE), "."],
            },
            feeAfter: "Projects",
            menu: [
                { id: "Program", label: "About" },
                { id: "Module", label: "Syllabus" },
                { id: "Job", label: "Placement" },
                // client, 3 Dec 2026: "add projects tab"; same place as on the page (after Placement, before Fees)
                { id: "Projects", label: "Projects" },
                { id: "fees", label: "Fees & Batches" },
                { id: "Classroom", label: "Classroom" },
                { id: "Alumni", label: "Reviews" },
                { id: "FAQ", label: "FAQs" },
            ],
        },
    };
}
