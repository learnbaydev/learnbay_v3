import { ASSET } from "@/v3/lib/asset";
// Private copy for the FDE Career Transition page (22 Dec 2026), from src/content/locations/pilot/bangalore-fde.ts: this branch's own copy serves its other pages unchanged.
import { HIKE_NOTE } from "@/v3/content/figma-home";
import { ASCI_LINE } from "@/v3/content/home";
import { FDE_BROCHURE_MODULES } from "@/v3/content/locations/pilot/fde-brochure-syllabus";
import { FDE_CITY_MODULE_BODIES, FDE_CITY_PROJECTS, FDE_CITY_PROJECT_NOTE } from "@/v3/content/locations/pilot/fde-city-syllabus";
import { mentorsLive, polaroids } from "@/v3/components/fde-10-month/kit/content/people";
import { LOGO, ORG_ID, ORG_NODE } from "@/v3/components/fde-10-month/kit/components/article-copy/json-ld";
import { BANGALORE_AI_PATH } from "@/v3/content/locations/pilot/bangalore-ai";
import { applyFdePack } from "@/v3/content/locations/pilot/fde-pack/apply";
import { PACK } from "@/v3/content/locations/pilot/fde-pack/bangalore";
import { LOCAL } from "@/v3/components/fde-10-month/kit/content/locations/pilot/fde-local/bangalore";
import { FDE_REVIEWS } from "@/v3/content/locations/pilot/fde-pack/reviews";
/**
 * The Bangalore Forward Deployed Engineer (FDE) city page (client, 3 Dec 2026): same design, writing style and
 * rules as the Bangalore AI page (pilot/bangalore-ai.ts). It is built on the AI page's live Bangalore base data
 * (areas list, lab, stories, support) and replaces every AI-specific part with FDE content.
 *
 * Facts, all checked on 3 Dec 2026:
 *  - Program facts are the live FDE course page's, word for word in meaning (content/programs/forward-deployed-
 *    engineer-course.ts, re-checked against learnbay.co on 3 Dec 2026): 12 months, 400+ hours of live classes,
 *    80+ guided projects, 3-year Flexi Pass, 1:1 mentor support, AI Co-Lab and BYOP, 1+ year of IT experience.
 *    Brochure facts (client PDF, 3 Dec 2026), which win where the two differ: 4 terms, 12 modules (Module 2 an optional
 *    Python bridge) + optional DSA + capstone with Demo Day, 15 FDE projects + 1 of 5 capstones, 350+ project hours,
 *    IBM Generative AI + Microsoft Azure AI Fundamentals + AI CoLab Project Certificate, no-cost EMI over 6, 9 or 12
 *    months, eligibility test > profile screening > admission, hands-on coding needed and no prior AI/ML, unlimited
 *    referrals, 5+ mock interviews, AI Resume Lab, Career Desk support for 3 years. Also: ₹1,59,000 + 18% GST, live online or hybrid (online coursework, offline
 *    projects), weekday and weekend batches, referrals across 350+ hiring partners.
 *  - Fee shown per month first, as on the AI page: from ₹7,999/month (client, 3 Dec 2026); total ₹1,59,000 + GST.
 *  - Batches & timings block as on the AI page, with the AI page's hours and seats left (client, 3 Dec 2026:
 *    "Use AI page's"). Not shown until Learnbay confirms them for FDE:
 *    a full BTM classroom batch (the page says hybrid project sessions at the BTM lab). IIT Patna certification
 *    (Vishlesan I-Hub Foundation) added on the client's word (3 Dec 2026: "Learnbay provider is Learnbay + IIT
 *    Patna + IBM"), with the wording and certificate image the AI page already uses.
 *  - Market figures, each read at its source on 3 Dec 2026: Indeed data via Analytics India Magazine (14 Oct 2026)
 *    and PTI / People Matters (15 Oct 2026): FDE job postings in India grew nearly 19x from June 2025 to June
 *    2026 (+1,807% year on year in June 2026), with roles across Bengaluru, Hyderabad, Chennai, Delhi, Mumbai and
 *    remote; Glassdoor (via AIM): about ₹12 lakh average base, ₹9-16 lakh range, 28 salaries (Jan 2026 update).
 *    Analytics India Magazine (24 Jul 2026): TCS about 6,000 "rapid build engineers", Infosys 6,000 "frontier
 *    engineers", LTIMindtree's AI1000 for 1,000 forward-deployed AI engineers, Cognizant 5,000 Frontier Certified
 *    Engineers; TeamLease Digital: entry-level FDEs ₹18-25 lakh, senior roles up to ₹85 lakh or more. Anthropic
 *    (7 Oct 2025): plans to open a Bengaluru office in early 2026.
 *  - Left out (could not be confirmed at a readable source): "Bengaluru is about half of India's FDE demand",
 *    Business Standard's open-role counts, and city-level salary averages.
 *
 * Keywords: no volume tool was connected (3 Dec 2026), so the targets are the terms Google ranks for this intent
 * (live SERP, gl=in, Bengaluru): forward deployed engineer course in Bangalore, FDE course in Bangalore, forward
 * deployed engineer training in Bangalore, FDE course fees, FDE course with placement, forward deployed AI engineer
 * course, FDE certification, FDE jobs and salary. Cannibalisation: the FDE program page owns "forward deployed
 * engineer course" (national), the FDE blog owns "best forward deployed engineer courses in India", the AI
 * Bangalore page owns "AI course in Bangalore"; this page owns the Bangalore FDE terms and links to all three.
 * URL (client, 3 Dec 2026): /artificial-intelligence/forward-deployed-engineer-course-in-bangalore, beside the FDE
 * program page; later cities follow the same pattern (-in-pune, -in-delhi, -in-chennai). The earlier preview URL
 * /datascience/bangalore/forward-deployed-engineer-course-in-bangalore 301-redirects here (next.config.ts).
 */
export const BANGALORE_FDE_SLUG = "forward-deployed-engineer-course-in-bangalore";
export const BANGALORE_FDE_PATH = `/artificial-intelligence/${BANGALORE_FDE_SLUG}`;
const URL = `https://www.learnbay.co${BANGALORE_FDE_PATH}`;
/** breadcrumb trail: shown above the hero and in the BreadcrumbList schema */
const CRUMBS = [
    { name: "Home", href: "/" },
    { name: "Forward Deployed Engineer Course", href: "/artificial-intelligence/forward-deployed-engineer-course" },
    { name: "FDE Course in Bangalore", href: BANGALORE_FDE_PATH },
];
const OG_IMAGE = "https://www.learnbay.co/images/btm/og-btm-classroom.jpg";
const FDE_PROGRAM = "/artificial-intelligence/forward-deployed-engineer-course";
const FDE_BLOG = "/blogs/best-forward-deployed-engineer-courses-in-india";
// the Bangalore FDE comparison: the video button, hero links and closing line point here, not to the India blog
// (client, 3 Dec 2026); the India blog stays in the guides block
const FDE_BLR_BLOG = "/blogs/best-forward-deployed-engineer-courses-in-bangalore";
const AI_BANGALORE = BANGALORE_AI_PATH;
const MASTER = "/genai-and-agentic-ai-master-program";
const CO_LAB = "/ai-co-lab";
const CDN = "https://d32and0ii3b8oy.cloudfront.net";
// Analytics India Magazine, 14 Oct 2026 (Indeed data): FDE postings in India grew nearly 19x, June 2025 to June 2026
const AIM_POSTINGS = "https://analyticsindiamag.com/ai-news/forward-deployed-engineer-job-postings-in-india-grew-nearly-19x-in-a-year-report";
// Analytics India Magazine, 24 Jul 2026: Indian IT's FDE hiring plans and TeamLease Digital pay bands
const AIM_IT = "https://analyticsindiamag.com/it-services/inside-indian-its-scramble-to-build-an-army-of-forward-deployed-engineers";
// Anthropic, 7 Oct 2025: plans to open an office in Bengaluru in early 2026
const ANTHROPIC_BLR = "https://www.anthropic.com/news/expanding-global-operations-to-india";
const k = (t) => ({ t, b: 1 });
const link = (t, href) => ({ t, href });
const src = (t, href) => ({ t, href, nofollow: 1 });
const STAR_NOTE = `*${HIKE_NOTE} ${ASCI_LINE}`;
export const FEE = "₹1,59,000 + 18% GST";
// the monthly figure Learnbay gave for this page (client, 3 Dec 2026: "make the fee 7999/month")
export const MONTHLY = "₹7,999";
export const PROGRAM = "Forward Deployed AI Engineer Program";
export const EXPERIENCE = ["Fresher", "1-3 years", "3-8 years", "8+ years"];
export const SKILLSNXT = "https://skillsnxt.learnbay.academy/";
/**
 * FDE batches & timings, shared by this page and the main FDE program page (one place to update seats).
 * Client, 3 Dec 2026: the AI page's timings ("Use AI page's"). FDE has no full classroom batch
 * (hybrid only), so the second tab keeps hybrid + the BTM lab. Rows show the seat cap only (client, 7 Dec 2026:
 * "Keep 25 seats per batch"); never a seats-left count that is not live ops data.
 */
export const FDE_SCHEDULE = {
    seats: 25,
    seatsNote: "batches filling",
    flexi: "Miss a class? Your 3-year Flexi Pass lets you rejoin any live batch.",
    online: {
        title: "Live Online",
        rows: [
            { label: "Weekday batch", detail: "Monday to Thursday, 8:00 - 10:30 PM IST", batch: true },
            { label: "Weekend batch", detail: "Saturday and Sunday, 8:00 AM - 12:00 PM IST", batch: true },
        ],
    },
    classroom: {
        title: "Hybrid at BTM",
        rows: [
            { label: "Hybrid batch", detail: "Coursework live online; project sessions face to face at the BTM Layout lab", batch: true },
            { label: "BTM Layout lab", detail: "2nd Floor, 6, Outer Ring Rd, BTM 1st Stage, Bengaluru 560068" },
        ],
    },
};
// the exact phrase "Forward Deployed Engineer Course in Bangalore" kept together, then "(FDE)" + brand; 62 characters
const TITLE = "Forward Deployed Engineer Course in Bangalore (FDE) | Learnbay";
const UPDATED = "2026-12-03";
const DESCRIPTION = "Learnbay's Forward Deployed Engineer course in Bangalore: 12-month live FDE training to build and deploy AI in client systems. Fees, syllabus, placement.";
const OG_DESCRIPTION = "Live FDE training in Bangalore for IT professionals: scope, build and deploy AI inside client systems. IIT Patna, IBM and Microsoft certified, with placement support.";
const KEYWORDS = [
    "forward deployed engineer course in Bangalore",
    "FDE course in Bangalore",
    "forward deployed engineer training in Bangalore",
    "FDE training in Bangalore",
    "forward deployed AI engineer course in Bangalore",
    "forward deployed engineer course with placement",
    "FDE course fees in Bangalore",
    "forward deployed engineer certification",
    "forward deployed engineer jobs in Bangalore",
    "forward deployed engineer salary in India",
];
/** Next batch dates, when Learnbay sends them (same format as the AI page). */
const BATCHES = [];
/* ---------- sections, top to bottom ---------- */
const about = [
    { k: "h2", t: "About the Forward Deployed Engineer Course in Bangalore" },
    {
        k: "p",
        r: [
            "Learnbay's ",
            k("Forward Deployed Engineer course in Bangalore"),
            " is a 12-month live program for IT professionals, taught as Learnbay's AI ",
            // anchor text set by the client (3 Dec 2026)
            link("Forward Deployed Engineer Program", FDE_PROGRAM),
            ". You learn to take AI from a demo to production inside a client's real systems, and you finish with three things to show:",
        ],
    },
    {
        k: "cards",
        items: [
            { icon: "rocket", title: "AI deployed in a client system", body: "Built, tested and running in production, with a handover." },
            { icon: "file", title: "A scoped, costed client proposal", body: "From a live discovery session with a stakeholder panel." },
            { icon: "zap", title: "A 48-hour prototype sprint", body: "Brief on day one, a working demo for a review panel." },
        ],
    },
    // answer-first summary with the figures search and AI answers quote (client, 3 Dec 2026); every figure is on this page
    {
        k: "p",
        r: [
            k("At a glance:"),
            ` 12 months, 400+ hours of live classes (about 10 hours a week on weekday batches, 8 on weekend batches), 12 modules over 4 terms plus a capstone with Demo Day, ${FEE} or from ${MONTHLY}/month on no-cost EMI, IIT Patna, IBM and Microsoft certificates, and optional project sessions at our BTM Layout lab.`,
        ],
    },
    {
        k: "note",
        r: [
            k("Why now:"),
            " Forward Deployed Engineer job postings in India grew nearly 19x between June 2025 and June 2026, with roles open across Bengaluru, Hyderabad, Chennai, Delhi and Mumbai (",
            src("Indeed data, via Analytics India Magazine", AIM_POSTINGS),
            ").",
        ],
    },
    { k: "h2", t: "What Does a Forward Deployed Engineer Do?" },
    {
        k: "p",
        r: [
            "A Forward Deployed Engineer (FDE), often called an FDE engineer, sits with the client and makes an AI system work in their real environment: their data, their security rules, their users. The role was made famous by Palantir, and companies rolling out AI now hire for it directly.",
        ],
    },
    {
        k: "ul",
        items: [
            [k("Scope:"), " run discovery with business users and turn a messy problem into a costed AI solution."],
            [k("Build:"), " retrieval, agents and integrations against the client's systems and data."],
            [k("Deploy:"), " get it past security review, into production, monitored and within budget."],
            [k("Hand over:"), " train the client's team, write the runbooks and measure business impact."],
        ],
    },
    { k: "h2", t: "Is Forward Deployed Engineering a Good Career in Bangalore in 2027?" },
    {
        k: "p",
        r: [
            "Yes, and the hiring is just starting. India's IT majors have made it an explicit plan: TCS is building about 6,000 such engineers, Infosys 6,000 \"frontier engineers\", LTIMindtree 1,000 forward-deployed AI engineers and Cognizant 5,000 (",
            src("Analytics India Magazine, Jul 2026", AIM_IT),
            "). AI labs are coming to the city too: Anthropic announced a Bengaluru office for 2026 (",
            src("Anthropic", ANTHROPIC_BLR),
            ").",
        ],
    },
    {
        k: "stats",
        items: [
            { value: "19x", label: "growth in FDE job postings in India, Jun 2025 to Jun 2026 (Indeed)" },
            { value: "₹18-25 LPA", label: "entry-level FDE pay in India (TeamLease Digital)" },
            { value: "6,000", label: "FDE-style engineers planned at each of TCS and Infosys" },
        ],
        note: "Market figures from the sources named above, not Learnbay outcomes.",
    },
    { k: "h3", t: "How You Can Learn: Live Online or Hybrid" },
    { k: "p", r: ["Pick the format of our FDE training in Bangalore that fits your week. All three follow the same course, mentors and projects."] },
    {
        k: "modes",
        items: [
            {
                icon: "online",
                title: "Weekday batch",
                when: "Live online classes on weekdays, built around a full-time job",
                points: ["100% live, mentor-led classes", "1:1 doubt sessions with mentors", "3-year Flexi Pass: miss a week, rejoin a later batch"],
            },
            {
                icon: "online",
                title: "Weekend batch",
                when: "Live online classes on weekends, for busy weekday schedules",
                points: ["Same live classes and mentors", "Projects alongside AI startups via AI Co-Lab", "Bring Your Own Project (BYOP) with a mentor"],
            },
            {
                icon: "hybrid",
                title: "Hybrid",
                when: "Coursework live online; project sessions offline at our BTM lab",
                points: ["Project work face to face at the BTM Layout lab", "2nd Floor, 6, Outer Ring Rd, BTM 1st Stage, Bengaluru 560068", "A short ride from Koramangala, HSR Layout, Jayanagar and JP Nagar"],
            },
        ],
        shared: ["Same mentors and syllabus", "Same projects and certificates", "3-year Flexi Pass"],
        gap: {
            title: "Not sure you're ready for an FDE role?",
            note: "Check your AI skill gap against the FDE role in 10 minutes now, with a short online test.",
            label: "Check Your AI Skill Gap",
        },
    },
    // SEO audit (client approved, 3 Dec 2026): ranking FDE pages have an admissions section. The steps are the
    // brochure's (eligibility test, profile screening, admission); hours come from the batch timings on this page.
    { k: "h2", t: "How to Join the FDE Course in Bangalore" },
    {
        k: "ol",
        items: [
            [k("Book a demo session:"), " meet a counsellor, see a live class and check the fees, EMI plans and batch timings."],
            [k("Take the eligibility test:"), " a short test that checks you are ready for the course."],
            [k("Profile screening:"), " we review your experience and goals. Scholarships of up to 25% are also awarded on a profile review."],
            [k("Admission:"), ` pick a weekday, weekend or hybrid batch and pay ${FEE}, or from ${MONTHLY}/month on no-cost EMI.`],
        ],
    },
    {
        k: "p",
        r: [
            "Plan for about 10 hours of live class a week on a weekday batch (Monday to Thursday, 8:00 to 10:30 PM IST) or 8 hours on a weekend batch (Saturday and Sunday, 8:00 AM to 12:00 PM IST), plus time for your projects.",
        ],
    },
];
/** Learnbay YouTube: "Best Forward Deployed Engineer Courses in India 2026 | FDE Course Ranked Honestly" (21 Oct 2026, 6:56) */
export const YT_ID = "vnizuXA8V08";
export const YT_TITLE = "Best Forward Deployed Engineer Courses in India 2026 | FDE Course Ranked Honestly";
const why = [
    { k: "h2", t: "Why Choose Learnbay's Forward Deployed Engineer Training in Bangalore?" },
    {
        k: "p",
        r: [
            "Because an FDE is hired for what they have deployed, not what they have watched. Learnbay's ",
            k("FDE training in Bangalore"),
            " ends every module in a project, and the last stretch is real client work: discovery, a prototype, a pilot and a handover.",
        ],
    },
    // differentiator from Learnbay's own syllabus comparison (the FDE Bangalore blog, 3 Dec 2026)
    {
        k: "p",
        r: [
            "We read the syllabus of ",
            link("9 FDE programs open to Bangalore learners", "/blogs/best-forward-deployed-engineer-courses-in-bangalore"),
            ": only 4 teach client discovery and handover by name. Learnbay's grades both, with a live discovery session, a 48-hour prototype and a handover package.",
        ],
    },
    {
        k: "cards",
        items: [
            { icon: "briefcase", title: "Client work, not just code", body: "Discovery, scoping, demos and handover, practised on real briefs." },
            { icon: "rocket", title: "80+ guided projects", body: "Plus AI Co-Lab work with AI startups and your own project (BYOP)." },
            { icon: "layers", title: "Deploy what you build", body: "Cloud, Kubernetes, LLMOps and AIOps, so it runs in production." },
            { icon: "users", title: "1:1 mentor support", body: "A dedicated project mentor and doubt sessions whenever you need them." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Unlimited access to classes and material for 3 years." },
            { icon: "award", title: "IIT Patna, IBM, Microsoft", body: "Three certificates recruiters recognise, plus an AI Co-Lab project certificate." },
        ],
    },
    { k: "h3", t: "Who Is This FDE Course in Bangalore For?" },
    {
        k: "cards",
        items: [
            { icon: "cpu", title: "Software developers", body: "Backend and full-stack engineers who want to build and ship AI for clients." },
            { icon: "layers", title: "Architects and admins", body: "Solution architects and system admins moving into AI deployment." },
            { icon: "chat", title: "Support engineers", body: "Support and implementation engineers who already work with clients." },
        ],
    },
    // interlinking (client, 3 Dec 2026): in-content links to related programs and blogs; anchors name the target
    // page and never reuse this page's own keywords ("FDE / forward deployed engineer course in Bangalore")
    {
        k: "p",
        r: [
            // the Full-Stack course link was removed: Learnbay stopped that program (client, 3 Dec 2026)
            "Want a wider software engineering path with GenAI? See the ",
            link("SDE Master Program in GenAI and Agentic AI", "/artificial-intelligence/sde-master-program-genai-agentic-ai"),
            ".",
        ],
    },
    { k: "h3", t: "Is this FDE course right for you?" },
    {
        k: "fit",
        yes: [
            "You have 1+ year of experience in IT",
            "You like working with clients as much as with code",
            "You want to deploy AI, not just prototype it",
            "You want a portfolio, not just a certificate",
        ],
        no: ["You have no IT experience yet", "You want a job promise in 3 months", "You only want recorded videos"],
    },
    {
        k: "p",
        r: ["No IT experience yet? Start with the ", link("AI Course in Bangalore", AI_BANGALORE), " or the no-code ", link("Applied AI Practitioner Program", "/artificial-intelligence/applied-ai-practitioner-program"), "."],
    },
    { k: "h3", t: "Forward Deployed Engineer vs Solutions Engineer vs AI Engineer" },
    {
        k: "table",
        caption: "How the forward deployed engineer role differs from two neighbouring roles",
        highlight: 1,
        head: ["", "Forward Deployed Engineer", "Solutions Engineer", "AI Engineer"],
        rows: [
            ["Main job", "Make AI work inside a client's systems", "Show a product fits a buyer's need", "Build AI models and features"],
            ["Works with", "Client teams, on their environment", "Sales and the buyer", "The product team"],
            ["Writes production code", "Yes, every day", "Mostly demos and prototypes", "Yes"],
            ["Owns deployment and handover", "Yes", "Rarely", "Sometimes"],
            ["Typical background", "Developer, architect, support engineer", "Pre-sales or consulting", "ML or software engineering"],
        ],
    },
    {
        k: "p",
        r: [
            "Leaning towards the AI engineer column? See the ",
            link("AI Engineering Master Program", "/ai-engineering-master-program"),
            " or the ",
            link("Generative AI and Machine Learning Program for Tech Professionals", "/datascience/artificial-intelligence-certification-course"),
            ".",
        ],
    },
    { k: "h3", t: "Learnbay vs Other FDE Programs" },
    {
        k: "table",
        caption: "Learnbay's FDE program against a typical program (from the live Learnbay FDE course page)",
        highlight: 1,
        head: ["", "Learnbay", "Typical program"],
        rows: [
            ["Access to live classes", "3-year Flexi Pass", "Usually 6-12 months"],
            ["Class type", "Live, mentor-led, interactive", "Mostly recorded sessions"],
            ["Specialisations", "Software & SaaS, Data & Analytics, Cloud & Enterprise", "Generic or none"],
            ["Learning mode", "Live online or hybrid with offline project sessions", "Mostly online, large batches"],
            ["Project mentorship", "Dedicated project mentor", "General doubt sessions or none"],
            ["Project certificates", "Issued with leading MNCs and startups", "No project certificate"],
        ],
    },
    { k: "h3", t: "Watch: FDE Courses in India, Ranked Honestly" },
    {
        k: "yt",
        id: YT_ID,
        title: YT_TITLE,
        duration: "6:56",
        caption: "Learnbay's look at 8 Forward Deployed Engineer courses in India, and who each one is not for.",
    },
    // the full written comparison on the FDE blog (an internal link between the two FDE pages)
    { k: "button", label: "Read More: 9 Forward Deployed Engineer Courses in Bangalore, Compared", href: FDE_BLR_BLOG },
];
const specialisation = [
    { k: "h2", t: "Which FDE Specialisation Fits Your Background?" },
    {
        k: "p",
        r: ["Every learner takes the core track, then specialises. Your mentor helps you pick the elective that matches the clients you want to work with in your ", k("forward deployed engineer training in Bangalore"), "."],
    },
    {
        k: "cards",
        items: [
            { icon: "cpu", title: "Software & SaaS", body: "In-product copilots, developer agents, support automation and multi-tenant AI." },
            { icon: "layers", title: "Data & Analytics", body: "Text-to-SQL, conversational BI, semantic layers and data agents." },
            { icon: "zap", title: "Cloud & Enterprise", body: "Landing zones, legacy modernisation, private and air-gapped AI." },
        ],
    },
    {
        k: "p",
        r: [
            "Want to go deeper in one track? Learnbay also runs ",
            link("GenAI and Agentic AI for Cloud and DevOps", "/genai-agentic-ai-for-cloud-devops"),
            " for cloud and enterprise work, and ",
            link("Data Analytics with Generative AI", "/artificial-intelligence/generative-ai-analytics-course"),
            " for data roles.",
        ],
    },
];
const certification = [
    { k: "h2", t: "Forward Deployed AI Engineer Certification in Bangalore: IIT Patna, IBM and Microsoft" },
    { k: "p", r: ["Four certificates on one forward deployed engineer program:"] },
    {
        k: "ul",
        items: [
            [k("IIT Patna:"), " certification in collaboration with Vishlesan I-Hub Foundation, IIT Patna"],
            [k("IBM:"), " Generative AI Certification, on course completion"],
            [k("Microsoft:"), " Azure AI Fundamentals certificate"],
            [k("AI Co-Lab:"), " project certificate for industry projects with partner AI startups"],
        ],
    },
    { k: "certs" },
];
/** a tool chip: `file` in public/images/tools (or an absolute path); `o.mono`: letters instead of a logo */
const T = (name, file, o = {}) => ({
    name,
    logo: o.mono ? null : /^(\/|https?:)/.test(file) ? file : `${ASSET}/images/tools/${file}${/\.(png|webp)$/.test(file) ? "" : ".svg"}`,
    ...(o.mono ? { mono: o.mono } : {}),
    ...(o.fill ? { fill: o.fill } : {}),
});
/** every tool below is named in the FDE syllabus (content/programs/forward-deployed-engineer-course.ts) */
export const TOOL_GROUPS = [
    { label: "Python & data", items: [T("Python", "python"), T("Google Colab", "colab"), T("NumPy", "numpy"), T("Pandas", "pandas"), T("Matplotlib", "matplotlib.webp"), T("Seaborn", "seaborn.webp")] },
    { label: "Engineering & data stores", items: [T("Git", "", { mono: "Git" }), T("FastAPI", "fastapi"), T("PostgreSQL + pgvector", "", { mono: "PG" }), T("MongoDB", "", { mono: "Mo" }), T("Redis", "", { mono: "Re" }), T("Elasticsearch", "", { mono: "ES" }), T("Neo4j", "", { mono: "N4" })] },
    { label: "LLMs & GenAI", items: [T("OpenAI GPT", "openai"), T("Claude", "claude"), T("Llama", "meta"), T("Hugging Face", "huggingface"), T("vLLM", "vllm"), T("Ollama", "", { mono: "Ol" }), T("Stable Diffusion", "stability"), T("Flux", "flux")] },
    { label: "RAG & vector DBs", items: [T("LangChain", "langchain"), T("LlamaIndex", "llamaindex"), T("FAISS", "meta"), T("Pinecone", "pinecone.webp"), T("Chroma", "chroma.webp"), T("Weaviate", "weaviate.webp"), T("Qdrant", "qdrant")] },
    { label: "Agents & protocols", items: [T("LangGraph", "langgraph"), T("CrewAI", "crewai"), T("AutoGen", "autogen.webp", { fill: 1 }), T("MCP", "mcp"), T("AWS Bedrock", "bedrock")] },
    { label: "Deployment & LLMOps", items: [T("Docker", "docker"), T("Kubernetes", "kubernetes"), T("Terraform", "", { mono: "Tf" }), T("Helm", "", { mono: "He" }), T("Ray Serve", "", { mono: "Ray" }), T("Triton", "nvidia"), T("Azure OpenAI", "azure")] },
    { label: "Prototypes & demos", items: [T("Streamlit", "", { mono: "St" }), T("Gradio", "", { mono: "Gr" }), T("Next.js", "", { mono: "N" })] },
];
const tools = [
    { k: "h2", t: "Forward Deployed Engineer Tools and Tech Stack" },
    { k: "p", r: [`${TOOL_GROUPS.reduce((n, g) => n + g.items.length, 0)}+ tools and frameworks from the FDE syllabus, from Python and APIs to agents running on Kubernetes and in client clouds.`] },
    { k: "tools", groups: TOOL_GROUPS },
];
const syllabus = [
    { k: "h2", t: "Forward Deployed Engineer Course Syllabus in Bangalore (2027)" },
    {
        k: "p",
        r: [
            "This FDE course in Bangalore runs 12 modules over 4 terms (one of them an optional Python bridge), an optional DSA track and a capstone with Demo Day, with 400+ hours of live classes. Each module opens to a summary written for this page and its chapter names, with a link to every topic. The complete brochure is on the main ",
            link("forward deployed engineer course", FDE_PROGRAM),
            " page.",
        ],
    },
    {
        k: "note",
        r: [k("Before you start:"), " the course is built for IT professionals with 1+ year of experience and hands-on coding in Python, Java or Node.js. No prior AI or ML experience is needed: GenAI is built up from the foundations, and an optional 4-week Python bridge helps if you come from Java, JavaScript, C# or Go."],
    },
    { k: "modules" },
    {
        k: "mentors",
        caption: "Taught by mentors from Walmart, PayPal, Paytm and Kyndryl",
        // the live FDE program page lists the same Learnbay mentors (real names, photos, companies)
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
                lead: "Sit in on a live FDE class before you enroll.",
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
 * One-line summary per module, written for this page, in the brochure's order (client, 3 Dec 2026: "This is a FD
 * brochure ... check the content from the brochure ... make corrections"): Induction, Modules 1-11, the optional
 * DSA track, Module 12 (specialisation) and the capstone. Chapters, topics and labs are the brochure's own.
 */
const MODULE_BODY = [
    "Learn what an FDE does, map your career path and set up your labs.",
    "Build AI intuition, ship no-code AI workflows and scope a use case like a consultant, before you write any code.",
    "Optional: a 4-week bridge for engineers coming from Java, JavaScript, C# or Go. Already fluent in Python? Skip ahead.",
    "Engineer like the client's own team: Git, SQL and NoSQL, FastAPI, auth, integration patterns and LLM SDKs.",
    "Ship the whole product: TypeScript, React and Next.js, AI-native UX and a complete testing pyramid.",
    "Work with LLMs hands-on: prompts, vector databases, LoRA and QLoRA fine-tuning, Azure OpenAI and multimodal models.",
    "Build retrieval that holds up on enterprise documents: ingestion, hybrid search, GraphRAG, permissions and evaluation.",
    "Build agents that plan and act through tools, MCP and voice channels, with guardrails and human control.",
    "Deploy wherever a client runs: Linux, Kubernetes, Terraform, GitOps, CI/CD, LLMOps and AIOps, from serverless to air-gapped.",
    "Clear the go-live review: application and LLM security, testing at scale, reliability and disaster recovery.",
    "Design enterprise AI systems and defend the architecture before a review board.",
    "The FDE core: run discovery, scope the solution, prototype in days and hand over to the client's team.",
    "Optional weekend track for product-company interviews: patterns, timed contests and mock screens.",
    "Go deep in one role area, Software & SaaS, Data & Analytics, or Cloud & Enterprise, and build its track project.",
    "Take one industry brief from cold start to go-live, then defend it at Demo Day before an industry panel.",
];
export const PROGRAM_MODULES = FDE_BROCHURE_MODULES.map((m, i) => ({
    title: m.title,
    duration: m.duration,
    body: MODULE_BODY[i] ?? null,
    chapters: m.chapters,
}));
/** this page's own module summaries (client, 7 Dec 2026, "Hybrid": fde-city-syllabus.ts); the India page keeps MODULE_BODY */
const BLR_MODULES = PROGRAM_MODULES.map((m, i) => ({ ...m, body: FDE_CITY_MODULE_BODIES.bangalore[i] ?? m.body }));
/** the live FDE program page's "Alumni in 350+ Companies" logos */
export const ALUMNI_COMPANIES = [
    ["micro_ss1", "Microsoft"], ["amaz-a", "Amazon"], ["meta-1", "Meta"], ["brillo-1", "Brillio"], ["frac-1", "Fractal"], ["genp-1", "Genpact"],
    ["razorpa", "Razorpay"], ["ey-1", "EY"], ["brid-2", "Bridgei2i"], ["ola-2", "Ola"], ["mu-2", "Mu Sigma"], ["well-1", "Wells Fargo"],
].map(([f, alt]) => ({ src: `${CDN}/web/s3_main/new-UI/${f}.webp`, alt }));
const placement = [
    { k: "h2", t: "Forward Deployed Engineer Course in Bangalore with Placement Assistance" },
    {
        k: "p",
        r: ["Placement support runs through your FDE training, not just after it. Learnbay's ", k("FDE course with placement"), " assistance includes:"],
    },
    {
        k: "ul",
        items: [
            ["Unlimited job referrals to hiring partners, across 350+ companies, matched to your skills and domain"],
            ["5+ mock interviews with industry experts: technical, system design and client simulation rounds, with feedback"],
            ["An ATS-ready resume from the AI Resume Lab, and a portfolio of deployed projects"],
            ["Career Desk support for 3 years"],
        ],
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
    { k: "h2", t: "Which Forward Deployed Engineer Jobs Can You Get in Bangalore?" },
    { k: "p", r: ["After this forward deployed engineer course, you can apply for ", k("forward deployed engineer jobs in Bangalore"), " such as:"] },
    {
        k: "ul",
        cols: 2,
        items: ["Forward Deployed Engineer", "Forward Deployed AI Engineer", "AI Solutions Engineer", "AI Deployment Engineer", "Applied AI Engineer", "AI Solutions Architect"].map((t) => [t]),
    },
    {
        k: "p",
        r: [
            "Who is hiring: India's IT majors are building FDE teams at scale, including TCS, Infosys, LTIMindtree and Cognizant (",
            src("Analytics India Magazine", AIM_IT),
            "). See more roles in ",
            link("high-value AI jobs in India", "/blogs/ai-jobs-in-india"),
            ".",
        ],
    },
    { k: "p", r: ["Before you apply, check the ", link("generative AI skills practitioners need", "/blogs/top-generative-ai-skills-for-genai-practitioners"), "."] },
    { k: "h3", t: "Forward Deployed Engineer Salary in India" },
    { k: "p", r: ["Pay depends on who is reporting it. Self-reported platform data sits lower; staffing firms quote more for engineers with client deployments behind them:"] },
    {
        k: "table",
        caption: "Forward deployed engineer salary in India, by source (as reported in 2026)",
        head: ["Source", "What it measures", "Figure"],
        rows: [
            ["Glassdoor (Jan 2026)", "Self-reported average base pay, 28 salaries", "About ₹12 LPA, range ₹9-16 LPA"],
            ["TeamLease Digital (2026)", "Entry-level FDEs", "₹18-25 LPA"],
            ["TeamLease Digital (2026)", "Senior FDE roles", "Up to ₹85 LPA or more"],
        ],
    },
    {
        k: "p",
        r: [
            "Sources: ",
            src("Analytics India Magazine, Oct 2026", AIM_POSTINGS),
            " (Glassdoor) and ",
            src("Analytics India Magazine, Jul 2026", AIM_IT),
            " (TeamLease Digital). These are market figures, not Learnbay outcomes: pay depends on your experience, company and skills.",
        ],
    },
];
/**
 * Project counts (client, 9 Dec 2026): pages say "80+ guided projects" and "8 capstone and client-scenario projects", never
 * 15 / 20 / 14, and the cards carry no "Project NN" or "Capstone NN" numbers.
 * Projects (client, 3 Dec 2026: "This is a FD brochure ... make corrections"): the brochure's own 15 FDE projects
 * (12 term projects, then 3 specialisation projects, one per track, of which a learner completes 1) and its 5
 * capstone briefs (a learner picks 1). `challenge` is the brochure's client need, `body` its "your role as the FDE"
 * steps, `result` its deliverable or targets, `uses` its tools. Industry logos are decorative, never clients or
 * partners (no public-sector logo exists in /images/industry-logos, so that card has none).
 */
const P = (kicker, tag, brands, title, challenge, body, result, tools) => ({ kicker, tag, brands, title, challenge, body, result, uses: tools.join(" · "), logo: null });
/** an AI engineering role ("Senior GenAI Engineer", "Lead AI Engineer"...), not a data role ("Data Scientist AI") */
export const AI_ROLE = /^(?!\s*data\b)(?=.*\b(ai|genai|generative ai)\b)/i;
export const FDE_PROJECTS = [
    P("Term 01", "Finance Ops", ["sap", `${ASSET}/images/figma/co-kpmg.webp`, `${ASSET}/images/figma/co-deloitte.webp`], "Accounts Payable Automation Portal", "A SaaS company processes 2,500 invoices a month; approval takes four days and duplicate payments slip through.", "Parse invoices and match them to POs, build a role-based approval portal, and gate every release with automated tests.", "Approval in under a day, with 95%+ extraction accuracy.", ["FastAPI", "PostgreSQL", "Celery", "Next.js", "Playwright"]),
    P("Term 01", "Logistics", ["dhl", "fedex", "ups"], "Delivery Operations Control Tower", "A quick-commerce network's ops leads spot rider delays across 40 stores only after customers complain.", "Model delivery events in SQL, build a live API with WebSockets and ship a dashboard with alerts.", "A live dashboard under 200 ms at 500 requests a second.", ["PostgreSQL", "Redis", "FastAPI", "Next.js", "k6"]),
    P("Term 01", "Fintech", ["razorpay", "paypal", "stripe", "visa"], "Merchant Reconciliation Service", "At a payment gateway, settlement files, gateway logs and the ledger disagree on thousands of transactions.", "Ingest three data sources reliably, build a transaction matching engine and expose a secure, audited API.", "1 million transactions matched in 10 minutes, at 99.5% accuracy.", ["Python", "FastAPI", "PostgreSQL", "OAuth 2.0", "pytest"]),
    P("Term 02", "Consulting", [`${ASSET}/images/figma/co-deloitte.webp`, `${ASSET}/images/figma/co-kpmg.webp`, `${ASSET}/images/figma/co-pwc.webp`], "Enterprise Deep Research Engine", "A strategy firm's analysts take two days per brief, and every claim must trace to a source.", "Build a plan-search-verify research agent, stream reports with inline citations, and measure accuracy and cost per brief.", "A cited brief in 10 minutes, with 90%+ citation accuracy.", ["LangGraph", "OpenAI / Claude", "Qdrant", "Next.js", "Ragas"]),
    P("Term 02", "BFSI", ["hsbc", "barclays", "goldmansachs", "visa"], "Permission-Aware Knowledge Copilot", "Four business units of a bank share one assistant, but documents and PII must never cross boundaries.", "Build hybrid RAG with access control, redact PII before every model call and pass an InfoSec review.", "Zero data leakage across 200 access tests.", ["Qdrant", "Elasticsearch", "Presidio", "Entra ID", "Ragas"]),
    P("Term 02", "E-Commerce", ["amazon", "flipkart", "walmart", "ikea"], "Order Exception Resolution Agent", "An online marketplace triages 300 failed orders a week by hand, and large refunds need human approval.", "Expose order systems as MCP tools, build an agent that diagnoses and fixes exceptions, and add a human-approval screen.", "70% of exceptions resolved within policy.", ["LangGraph", "MCP", "FastAPI", "Next.js", "Guardrails"]),
    P("Term 02", "E-Commerce", ["flipkart", "airtel", "phonepe", "paypal"], "Real-Time Voice AI Agent for Customer Support", "A growing e-commerce company takes 5,000+ calls a day and wants a multilingual voice agent for order tracking, returns, FAQs and complaints.", "Design the voice AI architecture, build real-time conversational workflows on backend APIs, run QA and latency tests, and deploy with production monitoring.", "A deployed voice agent handling live conversations, connected to the CRM, with automated testing and performance monitoring.", ["Pipecat", "Deepgram", "ElevenLabs", "OpenAI", "FastAPI", "WebRTC", "Twilio", "Langfuse"]),
    P("Term 03", "Logistics", ["dhl", "fedex", "ups"], "Zero-Downtime Go-Live in the Client's Cloud", "A national logistics firm's data can't leave its AWS account, and go-live must have zero downtime.", "Provision infrastructure with Terraform, ship through GitOps and CI/CD, and release by canary with auto-rollback.", "One-command deploy, with rollback in under 2 minutes.", ["AWS EKS", "Terraform", "Argo CD", "GitHub Actions", "Trivy"]),
    P("Term 03", "Capital Markets", ["goldmansachs", "barclays", "hsbc"], "High-Availability AI with Disaster Recovery", "A regional outage took a stock-broking platform's assistant down at market open; the regulator wants RTO and RPO.", "Agree RTO and RPO with the business, build multi-region failover and prove it in a timed DR drill.", "Recovery in 15 minutes, proven in a game day.", ["Kubernetes", "vLLM", "Terraform", "Route 53", "Chaos Mesh"]),
    P("Term 03", "Cloud / SaaS", ["netflix", "spotify", "sap"], "AIOps Incident Intelligence", "Engineers at a B2B SaaS platform read 40,000 log lines per incident, and fixes take three hours.", "Unify logs, metrics and traces, build a root-cause agent and automate the top runbooks.", "The right root cause in the top 3 for 75% of incidents.", ["OpenTelemetry", "Prometheus", "Grafana", "LangGraph", "PagerDuty"]),
    P("Term 03", "Fintech", ["phonepe", "razorpay", "paypal", "visa"], "AI Red-Team & Security Sign-Off", "A digital lending app's CISO won't approve go-live without a threat model, a pentest and data-protection proof.", "Threat-model the assistant, attack it and fix every finding, then add security gates to CI.", "Every critical finding fixed, and the CISO signs off.", ["OWASP LLM Top 10", "garak", "promptfoo", "Semgrep", "Vault"]),
    P("Term 03", "HR Shared Services", ["accenture", `${ASSET}/images/figma/co-pwc.webp`, `${ASSET}/images/figma/co-kpmg.webp`], "Client Pilot: Discovery to Handover", "A role-played CHRO brings a vague brief, a sceptical IT team and a two-week pilot window.", "Run discovery with stakeholders, write the SOW and demo a prototype in 48 hours, then hand over runbooks and SLAs.", "A signed SOW, a live prototype and a client-ready handover.", ["Discovery Canvas", "Streamlit", "LangGraph", "C4 Model"]),
    P("Term 04 · Track A", "Software & SaaS", ["sap", "stripe", "razorpay", "indeed"], "Multi-Tenant Product Copilot", "Forty client workspaces each need their own assistant, permissions and billing.", "Isolate data per tenant, add streaming UX and feature flags, meter usage and gate releases on evals.", "Live for many tenants, with zero cross-tenant leakage.", ["Next.js", "LangGraph", "PostgreSQL RLS", "Stripe", "Langfuse"]),
    P("Term 04 · Track B", "Retail", ["amazon", "walmart", "flipkart", "ikea"], "Conversational Analytics Platform", "140 store managers need daily answers, but only three analysts write queries.", "Model a semantic layer, build a self-correcting text-to-SQL agent and answer with charts and narratives.", "90%+ accurate answers, with row-level security.", ["Snowflake", "dbt", "Cube", "LangGraph", "Next.js"]),
    P("Term 04 · Track C", "Enterprise", ["shell", "siemens", "abb", "schneiderelectric"], "Private AI Platform", "Twelve teams want to ship AI, but data can't leave the private network.", "Build a self-service platform, serve models on-prem with private RAG, and add SSO, quotas and cost tracking.", "Any team deploys an AI service in under an hour.", ["Kubernetes", "Terraform", "Backstage", "vLLM", "Vault"]),
    P("Capstone · Insurance", "Insurance", [`${ASSET}/images/figma/co-axa.webp`, "metlife", "zurich", "aviva"], "Autonomous Claims Processing", "A general insurer handles 40,000 claims a month as photos, bills and scans; settlement takes 11 days and fraud leakage is rising.", "Build document AI intake and extraction, a policy-check agent with fraud signals, and an adjuster workbench with one-click approval.", "Settlement in 2 days, 60% straight-through claims and 100% audited decisions.", ["Document AI", "LangGraph", "FastAPI", "Next.js", "Presidio", "Terraform"]),
    P("Capstone · Healthcare", "Healthcare", ["pfizer", "medtronic", "abbvie", "gsk"], "Clinical Documentation Assistant", "In a 12-hospital network, 1,800 doctors lose two hours a day to notes, and coding errors trigger insurance rejections.", "Build consultation capture with PHI removal, fine-tuned note and code drafting, and clinician review with FHIR write-back.", "45 minutes of daily documentation, under 2% coding rejections and 100% clinician-approved notes.", ["Whisper", "Presidio", "LoRA", "vLLM", "FHIR", "Kubernetes"]),
    P("Capstone · Manufacturing", "Manufacturing", ["bosch", "siemens", "toyota", "generalelectric"], "Supply Chain Control Tower", "An auto-parts maker with 9 plants and 600 suppliers loses production when planners discover late parts too late.", "Build a live event stream from ERP and suppliers, an agent that simulates recovery options and a planner console with approvals.", "Delays detected within 4 hours, fewer than 5 line stops a quarter and ranked recovery options.", ["Kafka", "LangGraph", "MCP", "PostgreSQL", "Next.js", "Terraform"]),
    P("Capstone · Public Sector", "Public Sector", [], "Multilingual Citizen Assistant", "Citizens of a state department wait 25 minutes for answers on 200+ schemes in five languages, and data must stay on-prem.", "Build multilingual grounded RAG, voice and chat channels, and an officer handover with a case summary.", "Under 2 minutes of waiting, voice and chat in 5 languages and 95%+ grounded answers.", ["vLLM", "Qdrant", "Bhashini", "Whisper", "Guardrails", "Kubernetes"]),
    P("Capstone · Energy & Utilities", "Energy & Utilities", ["schneiderelectric", "abb", "siemens", "generalelectric"], "Grid Outage Response Copilot", "A power utility serving 4 million consumers sees calls spike 20x in storms while operators juggle alarms, meters and crews.", "Build real-time alarm and meter correlation, a restoration priority copilot and automated customer updates.", "Faults located in 45 minutes, customer updates every 30 minutes and a 20x call spike absorbed.", ["Kafka", "Flink", "PostGIS", "LangGraph", "Twilio", "Terraform"]),
];
const projects = {
    id: "Projects",
    label: "FDE Projects",
    blocks: [
        { k: "h2", t: "Real-Time Forward Deployed Engineer Projects in Bangalore" },
        {
            k: "p",
            r: [
                "An FDE portfolio has to show deployments, not notebooks. Every project below comes from the FDE program, which runs 80+ guided projects, 8 of them capstone and client-scenario projects, with a capstone you pick from 5 industries and 350+ project hours per learner. Each starts from a client need and ends in a deliverable you can show. Add ",
                link("AI Co-Lab", CO_LAB),
                " work with AI startups, or bring your own project.",
            ],
        },
        { k: "p", r: FDE_CITY_PROJECT_NOTE.bangalore },
        { k: "projects" },
        // the other briefs by name; every one in full on the main course page (client, 7 Dec 2026, "Hybrid"; no counts, client 9 Dec 2026)
        { k: "h3", t: "More FDE Project Briefs in the Program" },
        {
            k: "ul",
            cols: 2,
            items: FDE_PROJECTS.filter((_, i) => !FDE_CITY_PROJECTS.bangalore.includes(i)).map((p) => [k(p.title ?? ""), ` (${p.tag})`]),
        },
        { k: "p", r: ["Read the challenge, the build and the result to hit for every brief in the ", link("full list of FDE project briefs", `${FDE_PROGRAM}#projects`), "."] },
    ],
    projects: FDE_CITY_PROJECTS.bangalore.map((i) => FDE_PROJECTS[i]),
    projectsVisible: FDE_CITY_PROJECTS.bangalore.length,
};
const classroom = {
    id: "Classroom",
    label: "BTM Lab",
    blocks: [
        { k: "h2", t: "FDE Training in Bangalore: Project Sessions at Our BTM Layout Lab" },
        {
            k: "p",
            r: [
                "Choose hybrid and your coursework runs live online while your project work happens face to face at our ",
                k("Project Innovation Lab in BTM Layout"),
                ". A short ride from Koramangala, HSR Layout, Jayanagar and JP Nagar.",
            ],
        },
        // the centre's hours, as in Learnbay's Google listing and the LocalBusiness schema
        { k: "p", r: ["The BTM Layout centre is open ", k("Monday to Saturday, 7:00 AM - 10:30 PM"), "."] },
        // real photos only: the client's own BTM shots and Learnbay's own Google listing photos
        {
            k: "gallery",
            items: [
                { src: `${ASSET}/images/btm/btm-classroom-live-class.webp`, small: `${ASSET}/images/btm/btm-classroom-live-class-w640.webp`, w: 1280, h: 854, alt: "A mentor-led session at Learnbay's BTM Layout lab in Bangalore, with learners on laptops", caption: "Mentor session at the BTM lab" },
                { src: `${ASSET}/images/btm/btm-classroom-session.webp`, small: `${ASSET}/images/btm/btm-classroom-session-w640.webp`, w: 1280, h: 853, alt: "Learners working on laptops at Learnbay's BTM Layout lab, Bangalore", caption: "Project work at BTM Layout" },
                { src: `${ASSET}/images/btm/btm-classroom-focus.webp`, small: `${ASSET}/images/btm/btm-classroom-focus-w640.webp`, w: 1280, h: 853, alt: "A learner with headphones building a project at Learnbay's Bangalore lab", caption: "Hands-on builds" },
                { src: `${ASSET}/images/btm/btm-batch-photo.webp`, small: `${ASSET}/images/btm/btm-batch-photo-w640.webp`, w: 1280, h: 853, alt: "A batch of Learnbay learners together at the BTM Layout lab in Bangalore", caption: "A batch at the lab" },
                { src: `${ASSET}/images/btm/btm-classroom-learners.webp`, small: `${ASSET}/images/btm/btm-classroom-learners-w640.webp`, w: 1280, h: 960, alt: "A full room of learners building projects at Learnbay's lab in Bangalore", caption: "Full house" },
                { src: `${ASSET}/images/btm/btm-learnbay-building.webp`, small: `${ASSET}/images/btm/btm-learnbay-building-w640.webp`, w: 1280, h: 960, alt: "Learnbay's centre in Bengaluru, with its AI-first learning banner on the building", caption: "Learnbay, Bengaluru" },
            ],
            note: "Real photos from Learnbay's BTM Layout lab.",
        },
        { k: "slot", name: "visitForm" },
    ],
};
/* ---------- Related guides: the FDE blog and every relevant guide and program ---------- */
const B = (slug) => `/blogs/${slug}`;
const guides = {
    id: "Guides",
    label: "FDE Career Guides",
    blocks: [
        { k: "h2", t: "FDE Career Guides and Course Comparisons" },
        { k: "p", r: ["Still comparing options or planning your move into forward deployed engineering? These guides from Learnbay cover courses, careers and the skills employers test for."] },
        {
            k: "links",
            groups: [
                {
                    title: "Choose the right course",
                    items: [
                        // the Bangalore FDE comparison blog (3 Dec 2026): the research-intent page beside this enrol page
                        { label: "Best FDE Courses in Bangalore, Compared", href: B("best-forward-deployed-engineer-courses-in-bangalore") },
                        { label: "Forward Deployed Engineer Courses in India, Compared", href: FDE_BLOG },
                        { label: "Generative AI and Agentic AI Courses Compared", href: B("best-generative-ai-agentic-ai-courses") },
                        { label: "Best AI Courses in Bangalore, Compared", href: B("best-ai-courses-in-bangalore-with-placement-assistance") },
                        { label: "Best AI Courses in India, Compared", href: B("best-ai-courses-in-india-compared") },
                        { label: "How to Choose an AI Course with Placement", href: B("how-to-choose-best-ai-course-in-india-with-placement") },
                    ],
                },
                {
                    title: "AI careers and jobs",
                    items: [
                        { label: "High-Value AI Jobs in India", href: B("ai-jobs-in-india") },
                        { label: "How AI Is Changing India's Job Market", href: B("impact-of-ai-on-indias-job-market") },
                        { label: "Tech and Non-Tech Careers in Bangalore", href: B("tech-non-tech-careers-bangalore-guide") },
                        { label: "Future-Proof Skills to Survive Tech Layoffs", href: B("master-tech-layoffs-survival-skills") },
                        { label: "Best Domains for Data Science and AI", href: B("best-domains-for-data-science-and-ai") },
                    ],
                },
                {
                    title: "Skills and projects",
                    items: [
                        { label: "Agentic AI Projects That Get You Hired", href: B("agentic-ai-projects-that-get-you-hired") },
                        { label: "Agentic AI Frameworks and Use Cases", href: B("agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics") },
                        { label: "Generative AI Skills That Get You Hired", href: B("top-generative-ai-skills-to-get-hired") },
                        { label: "Generative AI Learning Path, Step by Step", href: B("step-by-step-generative-ai-learning-path") },
                        { label: "What Is Generative AI?", href: B("generative-ai-complete-guide") },
                        { label: "The Next Big Trends in AI", href: B("top-ai-trends") },
                    ],
                },
            ],
            // interlinking (client, 3 Dec 2026): every relevant course page on the site
            more: [
                {
                    lead: "Other AI programs",
                    items: [
                        { label: "AI Course in Bangalore", href: AI_BANGALORE },
                        { label: "GenAI and Agentic AI Master Program", href: MASTER },
                        { label: "Generative AI and Agentic AI Program", href: "/genai-agentic-ai-program" },
                        { label: "GenAI and Agentic AI for Software Developers", href: "/artificial-intelligence/genai-software-developers" },
                    ],
                },
                {
                    lead: "More in Bangalore",
                    items: [
                        { label: "Cloud Computing Course in Bangalore", href: "/cloud-and-devops/bangalore/online-cloud-computing-course-bangalore" },
                        { label: "Machine Learning Course in Bangalore", href: "/datascience/bangalore/machine-learning-course-training-in-bangalore" },
                        { label: "Data Science Course in Bangalore", href: "/datascience/bangalore/data-science-course-training-in-bangalore" },
                    ],
                },
                // the sibling FDE pages (client, 7 Dec 2026: internal links to the India page and the other cities); listed
                // here, not from fde-city-kit's FDE_CITY_PAGES, because the kit imports this file
                {
                    lead: "FDE course in other cities",
                    items: [
                        { label: "FDE Course in India", href: "/artificial-intelligence/forward-deployed-engineer-course-in-india" },
                        { label: "FDE Course in Hyderabad", href: "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad" },
                        { label: "FDE Course in Pune", href: "/artificial-intelligence/forward-deployed-engineer-course-in-pune" },
                        { label: "FDE Course in Delhi", href: "/artificial-intelligence/forward-deployed-engineer-course-in-delhi" },
                        { label: "FDE Course in Chennai", href: "/artificial-intelligence/forward-deployed-engineer-course-in-chennai" },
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
            { q: "What is a forward deployed engineer?", a: "An engineer who works with a client to make an AI system work in their real environment: scoping the problem, building against their data and systems, deploying it securely and handing it over to their team." },
            { q: "What does FDE stand for?", a: "FDE stands for Forward Deployed Engineer: an engineer who works inside a client's environment to build, deploy and hand over a working AI system." },
            { q: "Are FDE classes live or recorded?", a: "Live. Every class is mentor-led and live online, and hybrid learners also have project sessions at our BTM Layout lab. If you miss a class, your 3-year Flexi Pass lets you rejoin the topic with a later live batch." },
            { q: "How many hours a week does the FDE course take?", a: "About 10 hours of live class a week on a weekday batch (Monday to Thursday, 2.5 hours an evening) or 8 hours on a weekend batch (Saturday and Sunday, 4 hours a morning), plus time for your projects." },
            { q: "How do I join the FDE course in Bangalore?", a: `Book a demo session, take a short eligibility test, then a profile screening. Once you are admitted, pick a weekday, weekend or hybrid batch and pay ${FEE}, or from ${MONTHLY}/month on no-cost EMI.` },
            { q: "What does the FDE course in Bangalore cover?", a: "Software engineering, full-stack engineering and testing, generative AI and LLMs, enterprise RAG, agentic AI, cloud deployment with LLMOps and AIOps, security and disaster recovery, AI system design and client solution engineering, plus one specialisation: Software & SaaS, Data & Analytics, or Cloud & Enterprise. An optional Python bridge and an optional DSA track are included." },
            { q: "How long is the forward deployed engineer course?", a: "12 months, with 400+ hours of live, mentor-led classes. Online weekday batches run Monday to Thursday, 8:00 to 10:30 PM IST; weekend batches run Saturday and Sunday, 8:00 AM to 12:00 PM IST." },
            { q: "Who can join the FDE course in Bangalore?", a: "IT professionals with at least 1 year of experience and hands-on coding: software engineers, backend and full-stack developers, cloud and DevOps engineers, data and ML engineers, and solutions and platform engineers. Admission is a short eligibility test, then a profile screening." },
            { q: "Can freshers become forward deployed engineers?", a: "This course needs at least 1 year of IT experience, because the FDE role assumes you can already work on real systems. Freshers usually start with a programming or AI foundation course and an IT job first." },
            { q: "Do I need coding experience for the FDE course?", a: "Yes: hands-on coding in Python, Java or Node.js, and experience building software such as APIs, databases or cloud systems. No prior AI or ML experience is needed. If you come from Java, JavaScript, C# or Go, an optional 4-week Python bridge gets you production-ready in Python." },
            { q: "Can I learn FDE offline in Bangalore?", a: "Yes, in hybrid mode: coursework runs live online, and project work happens offline at our BTM Layout lab. You can also learn 100% live online." },
            { q: "Can I take the forward deployed engineer course online from Bangalore?", a: "Yes. Every class is live online with mentors: weekday batches run Monday to Thursday, 8:00 to 10:30 PM IST, and weekend batches run Saturday and Sunday, 8:00 AM to 12:00 PM IST. Choose hybrid if you also want project sessions at our BTM Layout lab." },
            { q: "Are there weekend FDE classes in Bangalore?", a: "Yes. Live online weekend batches run Saturday and Sunday, 8:00 AM to 12:00 PM IST, so you can keep your full-time job." },
            { q: "How many seats are there in each batch?", a: "25 seats per batch, so every learner gets time with mentors." },
            { q: "Can I visit the BTM lab before I enroll?", a: "Yes. Book a visit to meet the mentors, see the lab and hold your seat in the next batch." },
            { q: "What is the difference between a forward deployed engineer and a solutions engineer?", a: "A solutions engineer shows a buyer that a product fits their need, mostly through demos. A forward deployed engineer builds and deploys the working system inside the client's environment and hands it over." },
            { q: "Is forward deployed engineering a good career in India?", a: "Yes. FDE job postings in India grew nearly 19x between June 2025 and June 2026 (Indeed data, via Analytics India Magazine), and TCS, Infosys, LTIMindtree and Cognizant are building FDE teams." },
            { q: "Which companies hire forward deployed engineers in India?", a: "India's IT majors are hiring at scale: TCS plans about 6,000 such engineers, Infosys 6,000 frontier engineers, LTIMindtree 1,000 and Cognizant 5,000 (Analytics India Magazine, July 2026). AI product companies hire FDEs too." },
            { q: "Which certifications will I get after the FDE course?", a: "An IIT Patna certification in collaboration with Vishlesan I-Hub Foundation, an IBM Generative AI Certification on course completion, the Microsoft Azure AI Fundamentals certificate, and an AI Co-Lab project certificate for industry projects with partner AI startups." },
            { q: "What if I miss a few classes?", a: "Your 3-year Flexi Pass gives you unlimited access to classes and material, so you can catch up with a later batch." },
            { q: "Where is Learnbay's FDE training centre in Bangalore?", a: "Our Project Innovation Lab is at 2nd Floor, 6, Outer Ring Rd, BTM 1st Stage, Bengaluru 560068, a short ride from Koramangala, HSR Layout and Jayanagar." },
        ],
    },
    {
        id: "fees",
        label: "Fees & Scholarship",
        items: [
            { q: "What is the FDE course fee in Bangalore?", a: `${FEE} for Learnbay's Forward Deployed AI Engineer Program, with EMIs from ${MONTHLY} a month. Up to 25% scholarship on profile review.` },
            { q: "Can I pay the FDE course fee in EMI?", a: `Yes. EMIs start at ${MONTHLY} a month, and 6, 9 and 12-month no-cost EMI plans are available.` },
            { q: "Is there a scholarship for the FDE course?", a: "Scholarships are awarded on a profile review, up to 25% of the fee." },
            { q: "What is the 3-year Flexi Pass?", a: "Unlimited access to live classes and learning material for 3 years, so you can learn at your pace and repeat topics as the AI stack changes." },
            { q: "What is the refund policy?", a: "Refunds follow Learnbay's refund and cancellation policy, published at learnbay.co/refund-cancellation-policy." },
        ],
    },
    {
        id: "placement",
        label: "Placement",
        items: [
            { q: "Does the FDE course in Bangalore come with placement assistance?", a: "Yes: unlimited job referrals across 350+ hiring partners, 5+ mock interviews, an ATS-ready resume from the AI Resume Lab and Career Desk support for 3 years. No course can guarantee a job." },
            { q: "What is the forward deployed engineer salary in India?", a: "Glassdoor reports an average base of about ₹12 LPA (₹9-16 LPA, 28 salaries, January 2026). TeamLease Digital puts entry-level FDEs at ₹18-25 LPA and senior roles at up to ₹85 LPA or more. These are market figures, not Learnbay outcomes." },
            { q: "How many mock interviews will I get?", a: "5+ mock interview sessions with industry experts: technical, system design and client simulation rounds, each with feedback." },
            { q: "What salary hike do Learnbay alumni report?", a: "Learnbay alumni report a 129% average salary hike (self-reported and indicative; past record is no guarantee)." },
            { q: "How do job referrals work?", a: "Your profile goes straight to hiring companies, with unlimited referrals across 350+ hiring partners, matched to your skills and domain, including roles not posted on job boards." },
        ],
    },
    {
        id: "projects",
        label: "Projects & Specialisations",
        items: [
            { q: "How are FDE projects done in Bangalore?", a: "Live online with your mentors, or in hybrid mode with project sessions face to face at the BTM Layout lab." },
            { q: "What will I build in the FDE course?", a: "80+ guided projects across four terms, including 8 capstone and client-scenario projects such as a permission-aware knowledge copilot for a bank and a real-time voice AI agent for customer support. The capstone is defended at Demo Day. That is 350+ project hours, with hands-on labs in every module." },
            { q: "Can I choose my capstone project?", a: "Yes. You pick 1 of 5 industry briefs: insurance, healthcare, manufacturing, public sector, or energy and utilities. You can also work on AI startup projects through AI Co-Lab, or bring your own project (BYOP)." },
            { q: "What is AI Co-Lab?", a: "Learnbay's open learning platform where learners work on FDE and agentic AI projects in real time, collaborating with AI startups on real business problems." },
        ],
    },
];
/* ---------- schema ---------- */
/** "1.5 Months" -> "P1M15D", "2 Weeks" -> "P2W", "3 Days" -> "P3D" (ISO 8601 for schema). */
export function isoDuration(d) {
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
                    name: "Forward Deployed Engineer Course in Bangalore - Forward Deployed AI Engineer Program",
                    alternateName: ["FDE Course in Bangalore", "Forward Deployed Engineer Training in Bangalore", "Forward Deployed AI Engineer Course in Bangalore"],
                    keywords: KEYWORDS.join(", "),
                    description: "Live, project-led Forward Deployed Engineer training in Bangalore: scope, build and deploy AI inside client systems with GenAI, enterprise RAG, agentic AI, LLMOps and client solution engineering. IIT Patna, IBM and Microsoft certificates, placement assistance and hybrid project sessions at BTM Layout.",
                    url: URL,
                    inLanguage: "en",
                    image: OG_IMAGE,
                    provider: { "@id": org },
                    timeRequired: "P12M",
                    coursePrerequisites: "At least 1 year of IT experience with hands-on coding in Python, Java or Node.js. No prior AI or ML experience needed.",
                    educationalCredentialAwarded: "IIT Patna (Vishlesan I-Hub Foundation) certification, IBM Generative AI Certification, Microsoft Azure AI Fundamentals and an AI Co-Lab Project Certificate",
                    financialAidEligible: "Scholarship up to 25% on profile review; no-cost EMI over 6, 9 or 12 months",
                    offers: { "@type": "Offer", category: "Paid", price: "159000", priceCurrency: "INR" },
                    syllabusSections: BLR_MODULES.map((m) => ({
                        "@type": "Syllabus",
                        name: m.title,
                        ...(m.body ? { description: m.body } : {}),
                        ...(m.duration && isoDuration(m.duration) ? { timeRequired: isoDuration(m.duration) } : {}),
                    })),
                    hasCourseInstance: [
                        { "@type": "CourseInstance", name: "Live online, weekday batch", courseMode: "Online", courseWorkload: "PT400H", ...start("online") },
                        { "@type": "CourseInstance", name: "Live online, weekend batch", courseMode: "Online", courseWorkload: "PT400H" },
                        { "@type": "CourseInstance", name: "Hybrid: online classes, project sessions at BTM Layout", courseMode: "Blended", location: { "@id": org }, courseWorkload: "PT400H", ...start("onsite") },
                    ],
                },
                {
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
                    description: "Learnbay's honest look at 8 Forward Deployed Engineer courses in India, and who each one is not for.",
                    thumbnailUrl: [`https://i.ytimg.com/vi/${YT_ID}/hqdefault.jpg`],
                    uploadDate: "2026-10-21T05:22:46-07:00",
                    duration: "PT6M56S",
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
/**
 * The Bangalore localities list from the AI page's live data (real areas and PIN codes), relabelled for FDE and
 * tidied. The AI page's "Locations offered" keyword list is not carried over: it is AI-specific, and a list of
 * "FDE course in <area>" phrases would read as keyword stuffing.
 */
function fdeAreas(blocks) {
    const fix = (t) => t.replace(/\s*:\s*/g, ": ").replace(/(\S)\[/g, "$1 [").replace(/,(?=\S)/g, ", ").replace(/\s{2,}/g, " ");
    const areas = blocks[0];
    if (!areas || areas.k !== "p")
        return [];
    const body = areas.r.filter((x) => typeof x === "string").map((x) => fix(x)).join("");
    return [{ k: "p", r: [k("Forward deployed engineer training locations in Bangalore "), body] }];
}
/** The FDE page, built on the AI page's live Bangalore base (areas, lab, stories, support), with all FDE content. */
export function applyBangaloreFde(d) {
    const page = {
        ...d,
        path: BANGALORE_FDE_PATH,
        slug: BANGALORE_FDE_SLUG,
        meta: {
            ...d.meta,
            title: TITLE,
            description: DESCRIPTION,
            canonical: URL,
            ogTitle: TITLE,
            ogDescription: OG_DESCRIPTION,
            ogImage: OG_IMAGE,
            // no <meta name="keywords"> (client, 3 Dec 2026); KEYWORDS stays as the target list and in the Course schema
            keywords: null,
            robots: "index, follow",
        },
        hero: {
            ...d.hero,
            eyebrow: "FDE Program · Live Online + Hybrid in Bangalore",
            // SEO audit (client approved, 3 Dec 2026): "Course in Bangalore FDE Training" did not read as a sentence
            h1: "Forward Deployed Engineer (FDE) Course in Bangalore",
            h1Span: "for Working Professionals",
            lede: [
                "Live ",
                k("FDE training in Bangalore"),
                " for IT professionals. Learnbay's forward deployed engineer course teaches you to scope, build and deploy AI inside real client systems, with 80+ guided projects, IIT Patna, IBM and Microsoft certificates and placement support.",
            ],
            highlights: ["35,000+ learners since 2015", "129%* average salary hike", "400+ hours of live classes", "80+ guided projects"],
        },
        duration: { text: "12 months", q: "How long is the forward deployed engineer course?" },
        stories: d.stories && d.stories.kind === "quotes" ? { ...d.stories, sub: "Real career moves by Learnbay learners" } : d.stories,
        fee: d.fee
            ? {
                ...d.fee,
                h2: "FDE Course Fees in Bangalore & Batch Details",
                sub: "One transparent fee, with no-cost EMI",
                amount: "₹ 1,59,000",
                gst: "+ 18% GST",
                scholarship: { ...d.fee.scholarship, body: "Get up to 25% off the fee, based on a quick profile review." },
            }
            : null,
        nav: [
            { id: "Program", label: "About the Course" },
            { id: "Why", label: "Why Learnbay" },
            { id: "Domain", label: "Specialisations" },
            { id: "Certification", label: "Certification" },
            { id: "Module", label: "Syllabus" },
            { id: "Tools", label: "Tools" },
            { id: "Job", label: "Placement" },
            { id: "Projects", label: "Projects" },
            { id: "Classroom", label: "BTM Lab" },
            { id: "FAQ", label: "FAQs" },
        ],
        sections: [
            { id: "Program", label: "About the Course", blocks: about },
            { id: "Why", label: "Why Learnbay", blocks: why },
            { id: "Domain", label: "Specialisations", blocks: specialisation },
            {
                id: "Certification",
                label: "Certification",
                blocks: certification,
                // IIT Patna (the AI page's certificate) and the brochure's 3 certificates from its "Get Certified" page (client, 3 Dec 2026)
                certFrame: 1,
                certs: [
                    { src: `${ASSET}/images/certs/iit-patna.webp`, width: 1200, height: 848, title: "IIT Patna certificate", alt: "Sample IIT Patna Vishlesan I-Hub Foundation course completion certificate" },
                    { src: `${ASSET}/images/certs/fde-ibm-genai.webp`, width: 367, height: 283, title: "IBM Generative AI Certification", alt: "Sample IBM Generative AI Certificate Program certificate, issued with Learnbay" },
                    { src: `${ASSET}/images/certs/fde-microsoft-azure-ai.webp`, width: 415, height: 320, title: "Microsoft Azure AI Fundamentals", alt: "Sample Microsoft Certified: Azure AI Fundamentals certificate" },
                    { src: `${ASSET}/images/certs/fde-ai-colab.webp`, width: 615, height: 832, title: "AI Co-Lab Project Certificate", alt: "Sample AI Co-Lab project certificate of achievement, issued by a partner AI startup and powered by Learnbay" },
                ],
            },
            {
                id: "Module",
                label: "Syllabus",
                blocks: syllabus,
                // the FDE program's syllabus entries (structure synced from the program page, summaries unique); compact:
                // chapter names here, every topic on the main course page (client, 7 Dec 2026, "Hybrid")
                modules: BLR_MODULES,
                modulesLink: { href: `${FDE_PROGRAM}#curriculum`, label: "See all {n} topics in the full FDE syllabus" },
            },
            { id: "Tools", label: "Tools & Tech Stack", blocks: tools },
            { id: "Job", label: "Placement", blocks: placement },
            projects,
            classroom,
            {
                id: "Alumni",
                label: "Reviews",
                bare: 1,
                head: {
                    tag: "Reviews",
                    title: "Learnbay Reviews: Rated 4.7 on Google",
                    lede: "35,000+ learners since 2015. Independent ratings on Course Report, SwitchUp and Google, and top rated on LinkedIn.",
                },
                blocks: [{ k: "moves", tiles: 1, items: [] }],
            },
            guides,
            { id: "FAQ", label: "FAQs", blocks: [] },
        ],
        faq: { ...d.faq, sub: "Quick answers about fees, eligibility, batches and placement", groups: FAQ },
        cityText: fdeAreas(d.cityText),
        extra: {
            interest: "Generative AI",
            whatsappLauncher: "https://api.whatsapp.com/send/?phone=%2B916366841343&text&type=phone_number&app_absent=0",
            heroCta: { label: null, introVideo: null },
            heroNote: [`From ${MONTHLY}/month`, "Up to 25% scholarship", "3-year Flexi Pass"],
            related: [
                { label: "Forward Deployed AI Engineer Program", href: FDE_PROGRAM },
                { label: "AI Course in Bangalore", href: AI_BANGALORE },
                { label: "FDE Courses in Bangalore, Ranked", href: FDE_BLR_BLOG },
                { label: "Student Projects", href: "/student-projects" },
                { label: "AI Co-Lab Startup Projects", href: CO_LAB },
            ],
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
                modeLabels: { online: "Live online", onlineSub: "From anywhere", offline: "Hybrid" },
                offlineWhere: "BTM Layout lab",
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
                title: "Visit the BTM lab",
                lead: "Meet the mentors and see the lab where hybrid learners do their FDE project sessions.",
                submit: "Book My Visit",
                program: PROGRAM,
                experience: [],
                formLocation: "city_classroom",
                intent: "campus-visit",
                modeDefault: "offline",
                done: { title: "Your visit request is in", body: "A counsellor will call {phone} on WhatsApp shortly to fix your visit." },
            },
            feeMonthly: { amount: MONTHLY, note: "+ GST. 6, 9 and 12-month no-cost EMI plans also available." },
            feeNote: null,
            // client, 3 Dec 2026: the same "Batches & timings" block as the AI page, with the AI page's timings and seats
            // left ("Use AI page's"). FDE has no full classroom batch (hybrid only), so the second tab keeps hybrid + lab.
            // Update the seat counts by hand as seats fill; never a random or made-up number.
            schedule: FDE_SCHEDULE,
            faqTitle: "FAQs: FDE Course in Bangalore",
            whatsappText: "Hi, I want details of the Forward Deployed Engineer course in Bangalore - fees and next batch.",
            stickyLabel: "Book a Demo Session",
            jsonLd: schema,
            batches: BATCHES,
            // certification partners (IIT Patna on the client's word, 3 Dec 2026), plus NASSCOM ("add nascom logo in hero")
            collab: ["iitPatna", "ibm", "microsoft", "nasscom"],
            skillJump: "loc-bangalore-fde",
            areasHead: { title: "FDE Training Near You in Bangalore", lede: "Learners join live online from across Bangalore, with hybrid project sessions at our BTM Layout lab." },
            breadcrumb: CRUMBS,
            // alumni strip: only learners now in AI engineering roles (client, 3 Dec 2026: content relevant to the FDE
            // role); data analyst / scientist / engineer moves stay on the AI page. No FDE alumni yet: the program is new.
            stripExclude: polaroids.filter((p) => !AI_ROLE.test(p.caption.split("→")[1]?.split("·")[0] ?? "")).map((p) => p.name),
            // the same real reviews as the AI page, in a different order (client, 3 Dec 2026)
            reviewShuffle: 7,
            stripCta: {
                title: "This could be you!",
                caption: "Your role today → Forward Deployed Engineer, next",
                button: "Check Your AI Skill Gap",
                redirect: SKILLSNXT,
            },
            closing: {
                title: "Still deciding? Check your AI skill gap in 10 minutes.",
                body: "Take a 10-minute online test and see where you stand against the forward deployed engineer role. Prefer to talk first? WhatsApp or call us.",
                related: ["Comparing FDE programs? See ", link("the 9 best forward deployed engineer courses in Bangalore, compared", FDE_BLR_BLOG), ". Want a broader AI path? Explore the ", link("AI Course in Bangalore", AI_BANGALORE), "."],
            },
            feeAfter: "Projects",
            menu: [
                { id: "Program", label: "About" },
                { id: "Module", label: "Syllabus" },
                { id: "Job", label: "Placement" },
                // same order as the sections on the page (Projects comes before Fees), so the active pill follows the scroll
                { id: "Projects", label: "Projects" },
                { id: "fees", label: "Fees & Batches" },
                // the AI page's "Classroom" tab; here the section is the BTM project lab (FDE has no full classroom batch)
                { id: "Classroom", label: "BTM Lab" },
                { id: "Alumni", label: "Reviews" },
                { id: "FAQ", label: "FAQs" },
            ],
        },
    };
    // this page's own wording, project briefs, list order and reviews (client, 7 Dec 2026: 70%+ unique)
    return applyFdePack(page, { pack: PACK, local: LOCAL, seed: 7, baseProjects: FDE_PROJECTS, reviews: FDE_REVIEWS.bangalore, programHref: FDE_PROGRAM,
        // this city's own questions; the rest are answered once on the India page (client, 9 Dec 2026)
        cityFaq: {
            label: "FDE Course in Bangalore",
            sub: "Local answers for Bangalore: the centre, classroom labs, fees and the FDE job market",
            keep: [
                "Can I learn FDE offline in Bangalore?",
                "Can I take the forward deployed engineer course online from Bangalore?",
                "Can I visit the BTM lab before I enroll?",
                "Where is Learnbay's FDE training centre in Bangalore?",
                "What is the FDE course fee in Bangalore?",
                "How are FDE projects done in Bangalore?",
            ],
        },
    });
}
