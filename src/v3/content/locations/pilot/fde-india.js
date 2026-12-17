import { AIM_IT, AIM_POSTINGS, CO_LAB, FDE_CITY_PAGES, FDE_INDIA_BLOG, FDE_PROGRAM, FEE, MASTER, MONTHLY, ROLES_LIST, VIDEO, buildFdeCity, certification, k, link, placementCore, projects, salary, specialisation, src, syllabus, tools, } from "./fde-city-kit";
import { FDE_CENTRES } from "./fde-centres";
import { FDE_PROJECTS } from "./bangalore-fde";
import { applyFdePack } from "./fde-pack/apply";
import { PACK } from "./fde-pack/india";
import { LOCAL } from "./fde-local/india";
import { FDE_REVIEWS } from "./fde-pack/reviews";
import { ASSET } from "@/v3/lib/asset";
const OWN = (p) => (/^https?:/.test(ASSET) ? `${ASSET}${p}` : `https://www.learnbay.co${ASSET}${p}`);

/**
 * The India FDE page (client, 7 Dec 2026): /artificial-intelligence/forward-deployed-engineer-course-in-india, on the
 * FDE city page design (fde-city-kit.ts). Indexable at once (client, 7 Dec 2026).
 *
 * Keyword ownership (client, 7 Dec 2026: "India page owns 'in India'"): this page owns forward deployed engineer course
 * in India, FDE course in India, FDE training in India, forward deployed engineering India and FDE package in India.
 * The program page goes back to the head terms (forward deployed engineer course, FDE course online); the India blog
 * keeps "best / top / compare FDE courses in India"; the city pages keep their cities; the 3 guides keep "what is",
 * "salary" and "roadmap".
 *
 * People Also Ask: the India FAQs answer the question-style queries Google Search Console shows for learnbay.co
 * (7 Sep - 6 Dec 2026), e.g. "fde courses in india with emi or pay after placement option", "forward deployed engineer
 * course for qa and testing professionals in india", "fde course near me", "fde package in india", "forward deployed
 * engineer course iit", plus Semrush question data ("what does a forward deployed engineer do", "is forward deployed
 * engineer a good role", "how to become a forward deployed engineer").
 *
 * Every market figure is one already verified at source on 4 Dec 2026 for the India blog, city pages or salary guide,
 * written here in this page's own words. Base data: the Bangalore AI page (Learnbay's head office city).
 */

const BLR_PAGE = "/artificial-intelligence/forward-deployed-engineer-course-in-bangalore";
const CITY_PAGE = Object.fromEntries(FDE_CITY_PAGES.map((x) => [x.city, x.href]));
const GUIDE = {
    whatIs: "/blogs/what-is-a-forward-deployed-engineer",
    salary: "/blogs/forward-deployed-engineer-salary-in-india",
    roadmap: "/blogs/forward-deployed-engineer-roadmap",
};
const HQ_ADDRESS = "Learnbay, 2nd Floor, 6, Outer Ring Rd, Dollar Scheme Colony, 1st Phase, BTM 1st Stage, Bengaluru, Karnataka 560068";

export const INDIA = {
    city: "India",
    locality: "Bengaluru",
    region: "Karnataka",
    slug: "forward-deployed-engineer-course-in-india",
    blog: FDE_INDIA_BLOG,
    aiCity: "/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore",
    aiBlog: "/blogs/best-ai-courses-in-india-compared",
    // the Bengaluru Project Innovation Lab, at the head office (optional classroom labs, client 8 Dec 2026)
    lab: { area: "BTM Layout, Bengaluru", address: HQ_ADDRESS, sameAsCentre: true },
    centre: {
        area: "BTM Layout, Bengaluru",
        address: HQ_ADDRESS,
        street: "2nd Floor, 6, Outer Ring Rd, Dollar Scheme Colony, 1st Phase, BTM 1st Stage",
        postalCode: "560068",
        geo: null,
        map: "https://www.google.com/maps/search/?api=1&query=Learnbay%2C%20BTM%201st%20Stage%2C%20Bengaluru%20560068",
        reach: "Learnbay's head office and Project Innovation Lab on the Outer Ring Road in BTM 1st Stage, Bengaluru.",
    },
    // 57 characters: the exact phrase first, then (FDE) and the brand
    title: "Forward Deployed Engineer Course in India (FDE) | Learnbay",
    description: "FDE course in India for IT professionals: 12 months of live online classes, IIT Patna, IBM and Microsoft certificates, no-cost EMI and placement support.",
    ogDescription: "Learnbay's forward deployed engineer course in India: live online across the country, with centres in Bengaluru, Hyderabad, Pune, Delhi NCR and Chennai. Build, deploy and hand over AI in client systems.",
    ogImage: OWN("/images/blog/fde-hero-thumb-1200.webp"),
    keywords: [
        "forward deployed engineer course in India",
        "FDE course in India",
        "FDE training in India",
        "forward deployed engineering India",
        "forward deployed AI engineer course in India",
        "FDE course India online",
        "FDE package in India",
        "forward deployed engineer jobs in India",
        "FDE course fees in India",
        "forward deployed engineer course with placement in India",
    ],
    updated: "2026-12-07",
    areas: [],
    reviewShuffle: 5,
};

const C = INDIA;

// Sources (read at source on 4 Dec 2026 for the India blog, the city pages and the salary guide)
// Naukri "Forward Deployed Engineer" search: 896 India-wide (keyword matches), city counts in the city table
const NAUKRI = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// CXOToday, 4 Nov 2026, FDE Academy talent study: Hyderabad 14%, Delhi NCR 13%, Pune 12% of India's FDE talent
const CXO_TALENT = "https://cxotoday.com/media-coverage/bengaluru-leads-while-hyderabad-emerges-as-a-growing-fde-hub-study-by-fde-academy/";
// Analytics India Magazine, Nov 2026, same study: Bengaluru 34%
const AIM_TALENT = "https://analyticsindiamag.com/ai-news/bengaluru-accounts-for-34-of-indias-fde-talent-report";

/* ---------- sections ---------- */

const CITY_TABLE = {
    k: "table",
    caption: "Naukri search results for “Forward Deployed Engineer” on 4 December 2026 (keyword matches, so some are adjacent roles) and each city's share of India's FDE talent in an FDE Academy study (November 2026).",
    head: ["City", "FDE results on Naukri", "Share of India's FDE talent", "Learnbay FDE course page"],
    rows: [
        ["Bengaluru", "368", "34%", [link("FDE course in Bangalore", BLR_PAGE)]],
        ["Hyderabad", "151", "14%", [link("FDE course in Hyderabad", CITY_PAGE.Hyderabad)]],
        ["Pune", "110", "12%", [link("FDE course in Pune", CITY_PAGE.Pune)]],
        ["Delhi NCR", "87", "13%", [link("FDE course in Delhi NCR", CITY_PAGE.Delhi)]],
        ["Chennai", "72", "Not reported", [link("FDE course in Chennai", CITY_PAGE.Chennai)]],
    ],
    highlight: 0,
};

const about = [
    { k: "h2", t: "About Our Forward Deployed Engineer Course in India" },
    {
        k: "p",
        r: [
            "Learnbay's ",
            k("forward deployed engineer course in India"),
            " is one live online cohort for working IT professionals in every state, run on the ",
            link("Forward Deployed AI Engineer Program", FDE_PROGRAM),
            ". As an AI forward deployed engineer course, it trains you for the part of AI work most teams struggle with: taking a model or agent that works in a notebook and making it run, safely and on budget, inside a client's systems. By the end you hold three things a hiring panel can test:",
        ],
    },
    {
        k: "cards",
        items: [
            { icon: "rocket", title: "A system in production", body: "One AI application you deployed into a client-style environment, with monitoring, evals and a handover pack." },
            { icon: "file", title: "A scoped, priced proposal", body: "Built after you run discovery with a stakeholder panel and turn their problem into a plan with a cost." },
            { icon: "zap", title: "A 48-hour build", body: "A working prototype delivered against a fresh brief in two days, then demoed to reviewers." },
        ],
    },
    {
        k: "p",
        r: [
            k("At a glance:"),
            ` 12 months and 400+ hours of live classes; 12 modules in 4 terms with a capstone you defend at Demo Day; ${FEE}, or no-cost EMI from ${MONTHLY}/month over 6, 9 or 12 months; certificates from IIT Patna, IBM and Microsoft. You learn from home in any city, and you can meet a counsellor at Learnbay centres in Bengaluru, Hyderabad, Pune, Delhi NCR and Chennai.`,
        ],
    },
    { k: "h2", t: "What Is Forward Deployed Engineering in India?" },
    {
        k: "p",
        r: [
            "Forward deployed engineering is software engineering done at the client's end. A forward deployed engineer (FDE) is placed with one customer, learns how that business really runs, and builds an AI or software system on the customer's own data, cloud and security rules until it works in production. In India the role sits in three kinds of employer: AI and SaaS product companies that send engineers to enterprise clients, global capability centres rolling out AI for their parent firms, and IT services majors building FDE benches for client projects. Our ",
            link("guide to what a forward deployed engineer is", GUIDE.whatIs),
            " covers the role's origin and day-to-day work in depth.",
        ],
    },
    {
        k: "ul",
        items: [
            [k("Understand the business:"), " interview the people who own the problem and agree what a good result looks like, in rupees or hours saved."],
            [k("Wire AI into real systems:"), " connect RAG pipelines, agents and LLM calls to the client's databases, APIs and identity controls."],
            [k("Run it in production:"), " clear the security review, deploy on the client's cloud and keep cost, latency and quality in check."],
            [k("Leave it in good hands:"), " write the runbooks, train the client team and report the outcome to the business owner."],
        ],
    },
    { k: "h2", t: "Where Are Forward Deployed Engineer Jobs in India?" },
    {
        k: "p",
        r: [
            "Five metros hold most of the openings. A Naukri search on 4 December 2026 returned 896 forward deployed engineer results across India (",
            src("Naukri", NAUKRI),
            "), and an FDE Academy study puts a third of the country's FDE talent in Bengaluru (",
            src("Analytics India Magazine, Nov 2026", AIM_TALENT),
            "), with Hyderabad, Delhi NCR and Pune next (",
            src("CXOToday, Nov 2026", CXO_TALENT),
            "). Each city has its own Learnbay FDE page with local employers, centre details and demand figures:",
        ],
    },
    CITY_TABLE,
    {
        k: "stats",
        items: [
            { value: "19x", label: "growth in Indian FDE job postings, June 2025 to June 2026 (Indeed)" },
            { value: "896", label: "FDE results on Naukri across India, 4 Dec 2026" },
            { value: "2,800", label: "people in India's potential FDE talent pool, per Xpheno" },
        ],
        note: "Indeed figures via Analytics India Magazine (Oct 2026); Xpheno via Analytics India Magazine (Jul 2026). Market numbers, not Learnbay results.",
    },
    {
        k: "p",
        r: [
            "The gap is wide: TCS and Infosys each plan about 6,000 FDE-style engineers, Cognizant 5,000 and LTIMindtree 1,000 (",
            src("Analytics India Magazine, Jul 2026", AIM_IT),
            "), while the postings themselves grew nearly 19x in a year (",
            src("Indeed data, via Analytics India Magazine", AIM_POSTINGS),
            ").",
        ],
    },
    { k: "h3", t: "Learn From Any City: Weekday or Weekend Batches" },
    { k: "p", r: ["Every learner in India joins the same live classes, mentors and project reviews. Only the timing differs, so pick the batch that fits your working week."] },
    {
        k: "modes",
        items: [
            {
                icon: "online",
                title: "Weekday evenings",
                when: "Monday to Thursday, 8:00 - 10:30 PM IST, after office hours",
                points: ["Live, mentor-led sessions", "1:1 doubt clearing with mentors", "Rejoin a later batch with the 3-year Flexi Pass"],
            },
            {
                icon: "online",
                title: "Weekend mornings",
                when: "Saturday and Sunday, 8:00 AM - 12:00 PM IST",
                points: ["The same syllabus and mentors", "AI Co-Lab projects with AI startups", "Bring Your Own Project (BYOP)"],
            },
            {
                icon: "classroom",
                title: "Centres in 5 cities",
                when: "Classes stay online; visit a centre to meet a counsellor",
                points: ["Bengaluru, Hyderabad, Pune, Delhi NCR, Chennai", "Hybrid project sessions at the Bengaluru lab", "Book your visit before you go"],
                link: { label: "See centre addresses", href: "#Centre" },
            },
        ],
        shared: ["One syllabus, one mentor team", "Same projects and certificates", "3-year Flexi Pass"],
        gap: {
            title: "Wondering if you are ready for FDE work?",
            note: "A 10-minute online test maps your current skills against the forward deployed engineer role.",
            label: "Check Your AI Skill Gap",
        },
    },
    { k: "h2", t: "How to Join the FDE Course from Anywhere in India" },
    {
        k: "ol",
        items: [
            [k("Speak to a counsellor:"), " on a call, on WhatsApp or at a Learnbay centre, and sit in on a live demo class."],
            [k("Clear the eligibility test:"), " a short online test of the coding and problem-solving the course builds on."],
            [k("Profile screening:"), " a review of your experience and goals, which is also where scholarships of up to 25% are decided."],
            [k("Confirm your seat:"), ` choose weekday or weekend, then pay ${FEE} at once or on no-cost EMI from ${MONTHLY}/month.`],
        ],
    },
    {
        k: "p",
        r: ["Budget roughly 10 live hours a week on the weekday batch or 8 on the weekend batch, plus project time. Batches have 25 seats."],
    },
];

const why = [
    { k: "h2", t: "Why Learnbay for FDE Training in India?" },
    {
        k: "p",
        r: [
            "Indian FDE interviews test what you have deployed and how you handled the client, not which videos you finished. So every module of our ",
            k("FDE training in India"),
            " ends in a project, and the final term runs a complete client engagement: discovery, a priced proposal, a prototype, a pilot and a handover.",
        ],
    },
    {
        k: "p",
        r: [
            "We set the published syllabi of ten FDE programs sold in India side by side, module by module, in our ",
            link("comparison of forward deployed engineer courses in India", FDE_INDIA_BLOG),
            ". Learnbay's was the only one with a full module for each of the seven areas interviewers probe: client discovery to handover, AI system design, security, deployment and monitoring, fine-tuning, agents with MCP, and RAG.",
        ],
    },
    {
        k: "cards",
        items: [
            { icon: "briefcase", title: "Client delivery, graded", body: "Discovery calls, proposals, demos and handover are assessed, not left to chance." },
            { icon: "rocket", title: "80+ guided projects", body: "Term projects, AI Co-Lab startup work and an optional project of your own." },
            { icon: "layers", title: "Production stack", body: "Cloud, Kubernetes, LLMOps and AIOps, so what you build keeps running." },
            { icon: "users", title: "Mentors who review your work", body: "A project mentor for milestones and 1:1 doubt sessions when you are stuck." },
            { icon: "infinity", title: "3 years of access", body: "The Flexi Pass keeps every live class and resource open for three years." },
            { icon: "award", title: "Three recognised certificates", body: "IIT Patna, IBM and Microsoft, plus an AI Co-Lab project certificate." },
        ],
    },
    { k: "h3", t: "Who Takes the FDE Course in India?" },
    {
        k: "cards",
        items: [
            { icon: "cpu", title: "Developers and SDEs", body: "Backend, full-stack and platform engineers who want client-facing AI delivery work." },
            { icon: "layers", title: "Cloud and DevOps engineers", body: "Engineers who already run infrastructure and want to own AI deployments end to end." },
            { icon: "chat", title: "Support, QA and implementation", body: "Client-facing engineers who code and want to move into AI delivery." },
        ],
    },
    { k: "h3", t: "Can QA, Testing and Support Engineers Become FDEs?" },
    {
        k: "p",
        r: [
            "Yes, if you write code today. The course asks for 1+ year in IT with hands-on coding in Python, Java or Node.js, so a tester who builds automation suites or a support engineer who scripts fixes can apply; the eligibility test and profile screening confirm the fit. Testing habits carry over well, because evals, guardrails and regression checks are a large part of FDE work. If you do not code yet, start with the ",
            link("Applied AI Practitioner Program", "/artificial-intelligence/applied-ai-practitioner-program"),
            " or an ",
            link("AI course", C.aiCity),
            " first.",
        ],
    },
    {
        k: "fit",
        yes: ["You have worked in IT for a year or more", "You enjoy explaining technical choices to clients", "You want to ship AI to production, not stop at demos", "You want proof of work for interviews"],
        no: ["You are not yet working in IT", "You expect a job offer within 3 months", "You want a recorded-only course"],
    },
    { k: "h3", t: "FDE vs SDE vs AI Engineer in India" },
    {
        k: "table",
        caption: "How the forward deployed engineer role compares with two roles Indian engineers often move from",
        highlight: 1,
        head: ["", "Forward Deployed Engineer", "Software Development Engineer", "AI Engineer"],
        rows: [
            ["Builds for", "One client at a time, in their environment", "Many users of one product", "The product team's AI features"],
            ["Day-to-day", "Discovery, integration, deployment, handover", "Features, fixes and code reviews", "Models, prompts, pipelines and evals"],
            ["Client contact", "Daily", "Rare", "Occasional"],
            ["Owns go-live", "Yes, on the client's systems", "On the company's own platform", "Sometimes"],
            ["Comes from", "SDE, cloud, support or solutions roles", "CS degree or bootcamp", "ML or software engineering"],
        ],
    },
    {
        k: "p",
        r: ["Leaning toward building AI products rather than client work? See the ", link("GenAI and Agentic AI Master Program", MASTER), " or the ", link("SDE Master Program in GenAI and Agentic AI", "/artificial-intelligence/sde-master-program-genai-agentic-ai"), "."],
    },
    { k: "h3", t: "How Much Does an FDE Course Cost in India?" },
    {
        k: "p",
        r: [
            "Published fees for FDE programs in India ran from INR 15,999 for a self-paced exam course to INR 3,99,000 for the most expensive live program when we checked official pages on 4 December 2026. Learnbay's is ",
            k(`${FEE}`),
            `, with no-cost EMI from ${MONTHLY}/month over 6, 9 or 12 months and scholarships of up to 25% on a profile review. What each program includes for its fee, live hours, projects and placement help, is laid out in our `,
            link("FDE course comparison for India", FDE_INDIA_BLOG),
            ".",
        ],
    },
    { k: "h3", t: "Is There an IIT Forward Deployed Engineer Course in India?" },
    {
        k: "p",
        r: [
            "Several FDE programs in India carry an IIT or IIT-hub name, usually run with an edtech partner: Varsity with IIT Delhi CEP, Futurense with IIT Roorkee CEC and with IITM Pravartak (the IIT Madras technology hub), and Masai with iHUB DivyaSampark, IIT Roorkee. Learnbay's program carries an IIT Patna certification in collaboration with Vishlesan I-Hub Foundation, alongside IBM and Microsoft certificates. Compare hours, live teaching and placement terms before the brand: the ",
            link("India comparison", FDE_INDIA_BLOG),
            " covers each of them.",
        ],
    },
    { k: "h3", t: "Video: How the Programs Were Compared" },
    VIDEO("Learnbay reviews 8 forward deployed engineer courses in India and says plainly who should skip each one."),
    { k: "button", label: "Compare FDE Courses in India", href: FDE_INDIA_BLOG },
];

const placement = [
    ...placementCore(C, "FDE Course in India with Placement Assistance", [
        "Career support starts in the first term, not after the capstone. Every learner on the ",
        k("FDE course with placement"),
        " assistance gets:",
    ]),
    { k: "p", r: ["With the course behind you, you can apply for ", k("forward deployed engineer jobs in India"), " such as:"] },
    ROLES_LIST,
    {
        k: "p",
        r: [
            "On 4 December 2026, Google Cloud and Databricks were advertising FDE-titled roles in India on their own job sites, and HCLTech, Accenture and Infosys were among the employers on Naukri. Each city page names its local employers: Persistent Systems, Qualys and EPAM in ",
            link("Pune", CITY_PAGE.Pune),
            ", for example. Our guide to ",
            link("high-value AI jobs in India", "/blogs/ai-jobs-in-india"),
            " covers the wider market.",
        ],
    },
    ...salary("The FDE package in India depends heavily on who is counting. Salary platforms collect self-reported base pay; staffing firms quote the range they see in offers for engineers with client deployment experience:"),
    {
        k: "p",
        r: [
            "City-level pay is thin so far: the submissions Analytics India Magazine reported put total pay for engineers one to three years in at ₹23-27 lakh in Bengaluru and ₹22-26 lakh in Hyderabad. Our ",
            link("forward deployed engineer salary guide for India", GUIDE.salary),
            " breaks pay down by source, experience and city.",
        ],
    },
];

/* the centres across India (counselling visits; optional classroom labs in every city since 8 Dec 2026, Hyderabad's at HITEC City) */
const centreRow = (city, area, address, page, use) => [city, use, `${area}: ${address}`, [link(`FDE course in ${city}`, page)]];

const centre = {
    id: "Centre",
    label: "Centres in India",
    blocks: [
        { k: "h2", t: "Learnbay Centres Across India" },
        {
            k: "p",
            r: [
                "All FDE classes, project reviews and mentor sessions run live online, so where you live in India does not limit you. If you would rather talk face to face before enrolling, book a visit at one of these centres. Bengaluru learners can also take the ",
                link("hybrid route at the BTM Layout lab", BLR_PAGE),
                ".",
            ],
        },
        {
            k: "table",
            caption: "Learnbay centres for FDE learners. Please book a slot before visiting.",
            head: ["City", "What it offers FDE learners", "Address", "City page"],
            rows: [
                centreRow("Bengaluru", "BTM Layout", HQ_ADDRESS, BLR_PAGE, "Head office; hybrid project sessions and counselling"),
                centreRow("Hyderabad", FDE_CENTRES.hyderabad.area, FDE_CENTRES.hyderabad.address, CITY_PAGE.Hyderabad, "Counselling visits; optional classroom labs at HITEC City"),
                centreRow("Pune", FDE_CENTRES.pune.area, FDE_CENTRES.pune.address, CITY_PAGE.Pune, "Counselling visits and optional classroom labs"),
                centreRow("Delhi NCR", FDE_CENTRES.delhi.area, FDE_CENTRES.delhi.address, CITY_PAGE.Delhi, "Counselling visits and optional classroom labs"),
                centreRow("Chennai", FDE_CENTRES.chennai.area, FDE_CENTRES.chennai.address, CITY_PAGE.Chennai, "Counselling visits and optional classroom labs"),
            ],
        },
        { k: "p", r: ["Learnbay also has centres in Mumbai (Churchgate) and Kolkata (Sector 5). Use the form to book a visit at the centre nearest you."] },
        { k: "slot", name: "visitForm" },
    ],
};

const guides = {
    id: "Guides",
    label: "FDE Career Guides",
    blocks: [
        { k: "h2", t: "Forward Deployed Engineer Guides for Indian Engineers" },
        { k: "p", r: ["Read up on the role, the pay and the path before you choose. These Learnbay guides answer the questions Indian engineers ask most about FDE careers."] },
        {
            k: "links",
            groups: [
                {
                    title: "Understand the FDE role",
                    items: [
                        { label: "What Is a Forward Deployed Engineer?", href: GUIDE.whatIs },
                        { label: "Forward Deployed Engineer Salary in India", href: GUIDE.salary },
                        { label: "Forward Deployed Engineer Roadmap", href: GUIDE.roadmap },
                        { label: "High-Value AI Jobs in India", href: "/blogs/ai-jobs-in-india" },
                    ],
                },
                {
                    title: "Compare FDE courses",
                    items: [
                        { label: "FDE Courses in India, Compared", href: FDE_INDIA_BLOG },
                        { label: "FDE Courses in Bangalore, Compared", href: "/blogs/best-forward-deployed-engineer-courses-in-bangalore" },
                        { label: "FDE Courses in Hyderabad, Compared", href: "/blogs/best-forward-deployed-engineer-courses-in-hyderabad" },
                        { label: "FDE Courses in Pune, Compared", href: "/blogs/best-forward-deployed-engineer-courses-in-pune" },
                        { label: "FDE Courses in Delhi NCR, Compared", href: "/blogs/best-forward-deployed-engineer-courses-in-delhi" },
                        { label: "FDE Courses in Chennai, Compared", href: "/blogs/best-forward-deployed-engineer-courses-in-chennai" },
                    ],
                },
                {
                    title: "Build the skills",
                    items: [
                        { label: "Agentic AI Projects That Get You Hired", href: "/blogs/agentic-ai-projects-that-get-you-hired" },
                        { label: "Generative AI Skills That Get You Hired", href: "/blogs/top-generative-ai-skills-to-get-hired" },
                        { label: "Generative AI Learning Path, Step by Step", href: "/blogs/step-by-step-generative-ai-learning-path" },
                        { label: "How to Choose an AI Course with Placement", href: "/blogs/how-to-choose-best-ai-course-in-india-with-placement" },
                    ],
                },
            ],
            more: [
                { lead: "The full program", items: [{ label: "Forward Deployed AI Engineer Program", href: FDE_PROGRAM }] },
                {
                    lead: "FDE course by city",
                    items: FDE_CITY_PAGES.filter((x) => x.city !== "India").map((x) => ({ label: `FDE Course in ${x.city === "Delhi" ? "Delhi NCR" : x.city}`, href: x.href })),
                },
                {
                    lead: "Other AI programs",
                    items: [
                        { label: "GenAI and Agentic AI Master Program", href: MASTER },
                        { label: "GenAI and Agentic AI for Software Developers", href: "/artificial-intelligence/genai-software-developers" },
                        { label: "AI Engineering Master Program", href: "/ai-engineering-master-program" },
                    ],
                },
            ],
        },
    ],
};

/* ---------- FAQ: India questions first (People Also Ask style), then the course in this page's own words ---------- */

const INDIA_FAQ = [
    { q: "Is there a forward deployed engineer course in India for working professionals?", a: `Yes. Learnbay's Forward Deployed AI Engineer Program is built for IT professionals with 1+ year of experience. It runs live online for 12 months, on weekday evenings or weekend mornings, so you keep your job while you learn. The fee is ${FEE}, or ${MONTHLY}/month on no-cost EMI.` },
    { q: "What does forward deployed engineering mean?", a: "It means building and deploying software from the client's side. A forward deployed engineer works with one customer, understands their business problem, builds an AI or software system on their data and cloud, takes it to production and hands it over to their team." },
    { q: "What is a forward deployed software engineer?", a: "The same role under its longer title. Palantir, which created the job, advertises it as Forward Deployed Software Engineer (FDSE), and Indian employers use both names: in 2026 EY listed a Forward Deployed Software Engineer role for Hyderabad, Pune and Bengaluru, HCLTech one for Noida, Pune and Bengaluru, and Sarvam AI an FDSE role in Bengaluru. Search for both titles and judge each listing by its duties: client discovery, building on the client's systems, deployment and handover." },
    { q: "Can I join the course from any city in India?", a: "Yes. Every class, mentor session and project review is live online, so you can join from any city or town with a stable internet connection. For an in-person conversation, Learnbay has centres in Bengaluru, Hyderabad, Pune, Delhi NCR and Chennai." },
    { q: "Which Indian city has the most forward deployed engineer jobs?", a: "Bengaluru, by a distance. On 4 December 2026 Naukri showed 368 FDE results for Bengaluru, then Hyderabad (151), Pune (110), Delhi NCR (87) and Chennai (72), out of 896 across India. An FDE Academy study also places 34% of India's FDE talent in Bengaluru." },
    { q: "Are forward deployed engineers in demand in India?", a: "Yes. Indeed data showed Indian FDE postings growing nearly 19x between June 2025 and June 2026, TCS and Infosys each plan about 6,000 FDE-style engineers, and Xpheno estimates India's potential FDE talent pool at only about 2,800 people (all reported by Analytics India Magazine)." },
    { q: "What is the FDE package in India?", a: "It varies by source. Glassdoor's January 2026 figure is an average base of about ₹12 LPA from 28 salaries; TeamLease Digital quotes ₹18-25 LPA at entry level and up to ₹85 LPA or more for senior roles; single submissions show ₹23-27 lakh total pay in Bengaluru at one to three years. These are market figures, not Learnbay outcomes." },
    { q: "Who is hiring forward deployed engineers in India right now?", a: "Product and cloud firms such as Google Cloud and Databricks advertised FDE-titled roles in India on 4 December 2026, and HCLTech, Accenture and Infosys were posting on Naukri. On the services side, TCS, Infosys, Cognizant and LTIMindtree have announced large FDE-style hiring plans." },
    { q: "How much does a forward deployed engineer course cost in India?", a: `Published fees ran from INR 15,999 for a self-paced exam course to INR 3,99,000 for the costliest live program (official pages, 4 December 2026). Learnbay's program is ${FEE}, with no-cost EMI and up to 25% scholarship on a profile review.` },
    { q: "Is there an FDE course in India with EMI?", a: `Yes. Learnbay's FDE course can be paid as no-cost EMI from ${MONTHLY}/month, with 6, 9 and 12-month plans, or as a one-time payment of ${FEE}. Scholarships of up to 25% are awarded on a profile review.` },
    { q: "Can QA and testing professionals do the course in India?", a: "Yes, if they code. The course needs 1+ year in IT and hands-on coding in Python, Java or Node.js, so automation testers usually qualify, subject to the eligibility test and profile screening. Manual testers should build coding skills first." },
    { q: "Is there an IIT forward deployed engineer course in India?", a: "Several FDE programs carry an IIT or IIT-hub name with an edtech partner, including Varsity with IIT Delhi CEP, Futurense with IIT Roorkee CEC and IITM Pravartak, and Masai with iHUB DivyaSampark, IIT Roorkee. Learnbay's program includes an IIT Patna certification with Vishlesan I-Hub Foundation, plus IBM and Microsoft certificates." },
    { q: "Is FDE a good career for Indian engineers?", a: "For engineers who like client work as much as code, it is one of the fastest-growing roles in Indian tech: postings rose nearly 19x in a year and hiring plans far exceed the available talent. It suits people who enjoy owning a result end to end, including the conversations around it." },
    { q: "How can I become a forward deployed engineer in India?", a: "Start with at least a year of software work. Add generative AI, enterprise RAG and agents, then cloud deployment and AI security, and practise the client side of the job (discovery, scoping and handover) on projects you can demo. Learnbay's FDE course covers all of it in 12 months of live online classes, with mentor reviews and placement support." },
    { q: "What is the difference between a forward deployed engineer and a solutions engineer?", a: "A solutions engineer shows a buyer that a product fits their need, mostly through demos. A forward deployed engineer builds and deploys the working system inside the client's environment and hands it over." },
    { q: "FDE or SDE: which is better in India?", a: "Neither is better in general; they suit different people. An SDE builds a product for many users and rarely meets them. An FDE builds for one client at a time, inside that client's systems, and talks to the business every day. Many FDEs start as SDEs." },
];

const COURSE_FAQ = [
    { q: "What is FDE?", a: "FDE is short for Forward Deployed Engineer, the engineer who builds, deploys and hands over an AI system inside a client's own environment." },
    { q: "Is the course in India online or offline?", a: "Online and live. All classes, reviews and mentor sessions run online for every learner in India. Learnbay's centres in Bengaluru, Hyderabad, Pune, Delhi NCR and Chennai are open for counselling visits, and every one of those cities has optional classroom labs for face-to-face project sessions (in Hyderabad, at the HITEC City lab)." },
    { q: "How long is the course?", a: "12 months, with 400+ hours of live classes across 4 terms and a capstone presented at Demo Day." },
    { q: "What are the FDE class timings?", a: "Weekday batch: Monday to Thursday, 8:00 to 10:30 PM IST (about 10 hours a week). Weekend batch: Saturday and Sunday, 8:00 AM to 12:00 PM IST (about 8 hours). Project work is extra." },
    { q: "Who is eligible for the course in India?", a: "IT professionals with at least 1 year of experience who code hands-on, such as software, backend and full-stack developers, cloud and DevOps engineers, data and ML engineers, and solutions or platform engineers. Admission is through an eligibility test and a profile screening." },
    { q: "How do I join the FDE course?", a: `Book a demo session, take a short eligibility test, then a profile screening. Once you are admitted, pick a weekday or weekend batch and pay ${FEE}, or from ${MONTHLY}/month on no-cost EMI.` },
    { q: "Can freshers join the course?", a: "No. The course needs at least 1 year of IT experience, because FDEs work on live client systems from day one. Freshers are better served by a programming or AI foundation course and their first IT job." },
    { q: "Do I need AI or ML experience before the course?", a: "No. You need working code in Python, Java or Node.js and some experience with APIs, databases or cloud systems. GenAI is taught from the foundations, and an optional 4-week Python bridge helps Java, JavaScript, C# and Go developers." },
    { q: "What does the FDE syllabus cover?", a: "Software and full-stack engineering, generative AI and LLMs, enterprise RAG, agentic AI, cloud deployment with LLMOps and AIOps, security and disaster recovery, AI system design and client solution engineering, plus one specialisation (Software & SaaS, Data & Analytics, or Cloud & Enterprise) and an optional DSA track." },
    { q: "Which certificates do I get?", a: "Four: an IIT Patna certification in collaboration with Vishlesan I-Hub Foundation, the IBM Generative AI Certification, the Microsoft Azure AI Fundamentals certificate, and an AI Co-Lab project certificate for startup projects." },
    { q: "How many learners are in a batch?", a: "25, so mentors can review every learner's work." },
    { q: "What happens if I miss classes?", a: "Rejoin the same topics in a later live batch. The 3-year Flexi Pass keeps classes and materials open to you for three years." },
    { q: "Where is Learnbay's head office?", a: `${HQ_ADDRESS}. It also houses the Project Innovation Lab used for hybrid project sessions.` },
];

const FEES_FAQ = [
    { q: "What is the FDE course fee in India?", a: `${FEE} for the full 12-month program, with no-cost EMI from ${MONTHLY}/month and scholarships of up to 25% on a profile review.` },
    { q: "Which EMI plans are available?", a: `No-cost EMI over 6, 9 or 12 months, starting from ${MONTHLY}/month.` },
    { q: "How is the scholarship decided?", a: "Through the profile screening during admission. Scholarships go up to 25% of the fee." },
    { q: "What does the 3-year Flexi Pass include?", a: "Three years of unlimited access to the live classes and course material, so you can revisit topics as tools and models change." },
    { q: "Where can I read the refund policy?", a: "Learnbay's refund and cancellation policy is published at learnbay.co/refund-cancellation-policy." },
];

const PLACEMENT_FAQ = [
    { q: "Does the FDE course in India include placement assistance?", a: "Yes: unlimited referrals across 350+ hiring partners, 5+ mock interviews, an ATS-ready resume from the AI Resume Lab and 3 years of Career Desk support. No course can guarantee a job." },
    { q: "What do the mock interviews cover?", a: "Technical, system design and client simulation rounds, each run by an industry expert and followed by feedback. You get 5 or more." },
    { q: "What salary hike do Learnbay alumni report?", a: "An average of 129%, as reported by Learnbay alumni (self-reported and indicative; past results do not guarantee future ones)." },
    { q: "How do referrals work?", a: "Learnbay sends your profile to hiring partners whose openings match your skills and domain, with no limit on the number of referrals, including roles that are not advertised on job boards." },
];

const PROJECTS_FAQ = [
    { q: "How do online learners in India do FDE projects?", a: "Online, with a project mentor reviewing each milestone. Every brief starts from a client problem and ends in a deliverable you can demo; Bengaluru learners can also work on projects at the BTM Layout lab." },
    { q: "What projects are in the course?", a: "80+ guided projects across four terms, including 8 capstone and client-scenario projects such as a permission-aware knowledge copilot for a bank and a real-time voice AI agent for customer support; the capstone is defended at Demo Day. 350+ project hours in all." },
    { q: "Can I pick my capstone?", a: "Yes. Choose 1 of 5 industry briefs (insurance, healthcare, manufacturing, public sector, energy and utilities), an AI startup project through AI Co-Lab, or your own project (BYOP)." },
    { q: "What is AI Co-Lab?", a: "Learnbay's platform where learners work with AI startups on live business problems, building agentic AI and FDE projects in real time." },
];

const FAQ = [
    { id: "course", label: "Course", items: [...INDIA_FAQ, ...COURSE_FAQ] },
    { id: "fees", label: "Fees & Scholarship", items: FEES_FAQ },
    { id: "placement", label: "Placement", items: PLACEMENT_FAQ },
    { id: "projects", label: "Projects & Specialisations", items: PROJECTS_FAQ },
];

const COURSE_DESCRIPTION = "Forward Deployed Engineer course in India for IT professionals: 12 months of live online, mentor-led training in client solution engineering, enterprise RAG, agentic AI, LLMOps and AI security, with client-style projects and a Demo Day capstone. Certificates from IIT Patna, IBM and Microsoft; placement assistance included.";

/* the five centres as places of one organisation (schema); the Bengaluru head office is also the organisation's own
   address (SEO team, 8 Dec 2026: Rich Results Test warned "Missing field 'address'" on EducationalOrganization) */
const CENTRES = [
    { city: "Bengaluru", region: "Karnataka", street: INDIA.centre.street, postalCode: "560068" },
    { city: "Hyderabad", region: "Telangana", street: FDE_CENTRES.hyderabad.street, postalCode: FDE_CENTRES.hyderabad.postalCode },
    { city: "Pune", region: "Maharashtra", street: FDE_CENTRES.pune.street, postalCode: FDE_CENTRES.pune.postalCode },
    { city: "Noida", region: "Uttar Pradesh", street: FDE_CENTRES.delhi.street, postalCode: FDE_CENTRES.delhi.postalCode },
    { city: "Chennai", region: "Tamil Nadu", street: FDE_CENTRES.chennai.street, postalCode: FDE_CENTRES.chennai.postalCode },
];

const postal = (x) => ({ "@type": "PostalAddress", streetAddress: x.street, addressLocality: x.city, addressRegion: x.region, postalCode: x.postalCode, addressCountry: "IN" });

function indiaSchema(base) {
    return (next) => base(next).map((doc) => {
        const g = doc["@graph"];
        if (!g)
            return doc;
        return {
            ...doc,
            "@graph": g.map((n) => {
                const t = n["@type"];
                if (Array.isArray(t) && t.includes("LocalBusiness")) {
                    // one organisation serving India, with its five centres as locations
                    const { address: _a, geo: _g, hasMap: _m, priceRange: _p, ...rest } = n;
                    void _a;
                    void _g;
                    void _m;
                    void _p;
                    return {
                        ...rest,
                        "@type": "EducationalOrganization",
                        name: "Learnbay",
                        // head office (BTM 1st Stage, Bengaluru) as the organisation's address: Google's rich results test asks for one
                        address: { "@type": "PostalAddress", streetAddress: INDIA.centre.street, addressLocality: "Bengaluru", addressRegion: "Karnataka", postalCode: INDIA.centre.postalCode, addressCountry: "IN" },
                        areaServed: { "@type": "Country", name: "India" },
                        location: CENTRES.map((x) => ({
                            "@type": "Place",
                            // same centre name as the Delhi page and the contact page's "Delhi (NCR)"; the address stays Noida
                            name: `Learnbay - ${x.city === "Noida" ? "Delhi NCR" : x.city}`,
                            address: postal(x),
                        })),
                    };
                }
                if (n["@type"] === "Course")
                    return { ...n, name: "Forward Deployed Engineer Course in India - Forward Deployed AI Engineer Program", alternateName: ["FDE Course in India", "FDE Training in India", "Forward Deployed AI Engineer Course in India"] };
                return n;
            }),
        };
    });
}

export function applyFdeIndia(d) {
    const page = buildFdeCity(d, C, {
        hero: {
            eyebrow: "Live Online FDE Program · All India",
            lede: [
                "Our ",
                k("FDE course in India"),
                " is for engineers already working in IT, wherever they live. Over 80+ guided projects you learn to take AI from a working demo to a system running in a client's production stack, with IIT Patna, IBM and Microsoft certificates and placement support.",
            ],
        },
        sections: {
            about,
            why,
            specialisation: specialisation(C, [
                "Everyone completes the core first, then chooses an elective. Your mentor helps you pick the track that matches the clients and industries you want to work with after the ",
                k("forward deployed engineer course"),
                ".",
            ]),
            certification: certification("FDE Certificates You Earn: IIT Patna, IBM and Microsoft"),
            syllabus: syllabus(C, "FDE Course Syllabus for 2027", "The program runs 12 modules over 4 terms (including an optional Python bridge), an optional DSA track and a Demo Day capstone, for 400+ hours of live classes. Open any module to see its topics and labs."),
            tools: tools("tools on the forward deployed engineer stack, from Python and APIs to agents running on Kubernetes in a client's cloud."),
            placement,
            projects: projects("FDE Projects You Build", "FDE hiring panels in India ask what you have deployed, and a notebook does not answer that. The program gives each learner 80+ guided projects and 350+ project hours, including 8 capstone and client-scenario projects with a capstone in one of 5 industries, each starting from a client need and ending in something you can demo."),
            centre,
            guides,
        },
        faq: FAQ,
        courseDescription: COURSE_DESCRIPTION,
        related: [
            { label: "Forward Deployed AI Engineer Program", href: FDE_PROGRAM },
            { label: "FDE Courses in India, Compared", href: FDE_INDIA_BLOG },
            { label: "Forward Deployed Engineer Salary in India", href: GUIDE.salary },
            { label: "Projects by Learnbay Learners", href: "https://student-projects.lbayms.in/", external: true },
            { label: "Startup Projects on AI Co-Lab", href: CO_LAB },
        ],
        closing: {
            title: "Not sure yet? Measure your AI skill gap in 10 minutes.",
            body: "The online test checks your current skills against what forward deployed engineer roles in India ask for. Prefer to talk first? WhatsApp us, call us or visit a Learnbay centre in your city.",
            related: ["Weighing up programs? Read ", link("our comparison of FDE courses in India", FDE_INDIA_BLOG), ". New to the role? Start with ", link("what a forward deployed engineer does", GUIDE.whatIs), "."],
        },
        areasLede: "",
    });

    const x = page.extra;
    const patched = {
        ...page,
        hero: { ...page.hero, h1: "Forward Deployed Engineer (FDE) Course in India" },
        fee: page.fee ? { ...page.fee, h2: "FDE Course Fees in India & Batch Details" } : null,
        nav: page.nav.map((n) => (n.id === "Centre" ? { ...n, label: "Centres" } : n)),
        // live online for all of India: a short paragraph instead of a locality list
        cityText: [
            {
                k: "p",
                r: [
                    k("Forward deployed engineer training across India"),
                    ": live online classes for learners in every state, with Learnbay centres in Bengaluru, Hyderabad, Pune, Delhi NCR (Noida), Chennai, Mumbai and Kolkata.",
                ],
            },
        ],
        extra: {
            ...x,
            jsonLd: indiaSchema(x.jsonLd),
            faqTitle: "FAQs: Forward Deployed Engineer Course in India",
            whatsappText: "Hi, I want details of the Forward Deployed Engineer course in India - fees and next batch.",
            mapTitle: "Map: Learnbay head office, Bengaluru",
            centre: { label: "Learnbay head office and Project Innovation Lab", city: "Bengaluru, BTM Layout", address: HQ_ADDRESS, mapQuery: HQ_ADDRESS },
            visitForm: x.visitForm
                ? { ...x.visitForm, title: "Visit a Learnbay centre", lead: "Meet a counsellor in Bengaluru, Hyderabad, Pune, Delhi NCR or Chennai to go through the syllabus, fees and EMI." }
                : x.visitForm,
            areasHead: { title: "FDE Training Across India", lede: "One live online cohort for the whole country, with centres in seven cities." },
            schedule: x.schedule
                ? {
                    ...x.schedule,
                    classroom: {
                        title: "Centres in India",
                        rows: [
                            { label: "Counselling visits", detail: "Bengaluru, Hyderabad, Pune, Delhi NCR and Chennai; classes run live online, with optional classroom labs in each city" },
                            { label: "Hybrid project sessions", detail: "BTM Layout lab, Bengaluru" },
                        ],
                        cta: "Book a Centre Visit",
                    },
                }
                : x.schedule,
            menu: x.menu?.map((m) => (m.id === "Centre" ? { ...m, label: "Centres" } : m)),
        },
    };
    // this page's own wording, module summaries, project briefs, list order and reviews (client, 7 Dec 2026: 70%+ unique)
    return applyFdePack(patched, { pack: PACK, local: LOCAL, seed: C.reviewShuffle, baseProjects: FDE_PROJECTS, reviews: FDE_REVIEWS.india, programHref: FDE_PROGRAM });
}
