import { HIKE_NOTE } from "@/v3/content/figma-home";
import { ASCI_LINE } from "@/v3/content/home";
import { mentorsLive, polaroids } from "@/v3/content/people";
import { LOGO, ORG_ID } from "@/v3/components/article-copy/json-ld";
import { AI_ROLE, ALUMNI_COMPANIES, EXPERIENCE, FDE_PROJECTS, FEE, MONTHLY, PROGRAM, PROGRAM_MODULES, SKILLSNXT, TOOL_GROUPS, YT_ID, YT_TITLE, isoDuration, } from "./bangalore-fde";
import { ASSET } from "@/v3/lib/asset";

/**
 * The FDE city pages after Bangalore (client, 4 Dec 2026: Pune, Delhi, Hyderabad, Chennai). Same design, sections,
 * writing style and rules as the Bangalore FDE page (pilot/bangalore-fde.ts), with one difference the client set on
 * 4 Dec 2026: in these cities the program is taught live online, and the city's Learnbay centre (labsSection,
 * content/contact.ts) takes counselling visits. 8 Dec 2026 (client): optional classroom labs added in every city
 * (`lab`): project sessions face to face at the city's Project Innovation Lab, coursework still live online.
 *
 * What is shared (boilerplate, the same course): the brochure syllabus and its module summaries, the 20 brochure
 * projects, the tools, certificates, fee, placement terms, comparison tables and the core FAQs. Every city file
 * writes its own hero, about, career / market, why, jobs, centre, areas and city FAQs, so no two pages read alike.
 * Each city page is built on that city's live AI page data (stories, support, fee block, lab id), as Bangalore FDE is.
 */

export const FDE_PROGRAM = "/artificial-intelligence/forward-deployed-engineer-course";
export const FDE_INDIA_BLOG = "/blogs/best-forward-deployed-engineer-courses-in-india";
export const MASTER = "/genai-and-agentic-ai-master-program";
export const CO_LAB = "/ai-co-lab";
// Analytics India Magazine, 14 Oct 2026 (Indeed data): FDE postings in India grew nearly 19x, June 2025 to June 2026
export const AIM_POSTINGS = "https://analyticsindiamag.com/ai-news/forward-deployed-engineer-job-postings-in-india-grew-nearly-19x-in-a-year-report";
// Analytics India Magazine, 24 Jul 2026: Indian IT's FDE hiring plans and TeamLease Digital pay bands
export const AIM_IT = "https://analyticsindiamag.com/it-services/inside-indian-its-scramble-to-build-an-army-of-forward-deployed-engineers";

export { FEE, MONTHLY, PROGRAM, EXPERIENCE, SKILLSNXT };

export const k = (t) => ({ t, b: 1 });
export const link = (t, href) => ({ t, href });
export const src = (t, href) => ({ t, href, nofollow: 1 });
const STAR_NOTE = `*${HIKE_NOTE} ${ASCI_LINE}`;

export const pathOf = (c) => `/artificial-intelligence/${c.slug}`;
export const urlOf = (c) => `https://www.learnbay.co${pathOf(c)}`;
export const crumbsOf = (c) => [
    { name: "Home", href: "/" },
    { name: "Forward Deployed Engineer Course", href: FDE_PROGRAM },
    { name: `FDE Course in ${c.city}`, href: pathOf(c) },
];

/* ---------- shared blocks ---------- */

/** the three "how you can learn" cards: two live online batches and the optional classroom lab (with counselling) */
export function modes(c, intro) {
    return [
        { k: "h3", t: "How You Learn: Live Online, Weekday or Weekend" },
        { k: "p", r: [intro] },
        {
            k: "modes",
            items: [
                {
                    icon: "online",
                    title: "Weekday batch",
                    when: "Live online classes on weekday evenings, built around a full-time job",
                    points: ["100% live, mentor-led classes", "1:1 doubt sessions with mentors", "3-year Flexi Pass: miss a week, rejoin a later batch"],
                },
                {
                    icon: "online",
                    title: "Weekend batch",
                    when: "Live online classes on weekend mornings, for busy weekday schedules",
                    points: ["Same live classes and mentors", "Projects alongside AI startups via AI Co-Lab", "Bring Your Own Project (BYOP) with a mentor"],
                },
                {
                    icon: "classroom",
                    title: `Optional classroom labs in ${c.lab.area}`,
                    when: `Coursework stays live online; project sessions can run face to face at our ${c.city} lab`,
                    points: ["Project sessions with mentors, if you choose", c.lab.address, c.lab.sameAsCentre ? "Counselling visits at the same centre" : `Counselling visits at our ${c.centre.area} centre`],
                    link: { label: "Book a lab or centre visit", href: "#Centre" },
                },
            ],
            shared: ["Same mentors and syllabus", "Same projects and certificates", "3-year Flexi Pass"],
            gap: {
                title: "Not sure you're ready for an FDE role?",
                note: "Check your AI skill gap against the FDE role in 10 minutes now, with a short online test.",
                label: "Check Your AI Skill Gap",
            },
        },
    ];
}

/** admission steps (the brochure's: eligibility test, profile screening, admission) and weekly hours */
export function join(c) {
    return [
        { k: "h2", t: `How to Join the FDE Course in ${c.city}` },
        {
            k: "ol",
            items: [
                [k("Book a demo session:"), " meet a counsellor online or at our centre, see a live class and check the fees, EMI plans and batch timings."],
                [k("Take the eligibility test:"), " a short test that checks you are ready for the course."],
                [k("Profile screening:"), " we review your experience and goals. Scholarships of up to 25% are also awarded on a profile review."],
                [k("Admission:"), ` pick a weekday or weekend batch and pay ${FEE}, or from ${MONTHLY}/month on no-cost EMI.`],
            ],
        },
        {
            k: "p",
            r: [
                "Plan for about 10 hours of live class a week on a weekday batch (Monday to Thursday, 8:00 to 10:30 PM IST) or 8 hours on a weekend batch (Saturday and Sunday, 8:00 AM to 12:00 PM IST), plus time for your projects.",
            ],
        },
    ];
}

export const WHY_CARDS = {
    k: "cards",
    items: [
        { icon: "briefcase", title: "Client work, not just code", body: "Discovery, scoping, demos and handover, practised on real briefs." },
        { icon: "rocket", title: "80+ guided projects", body: "Plus AI Co-Lab work with AI startups and your own project (BYOP)." },
        { icon: "layers", title: "Deploy what you build", body: "Cloud, Kubernetes, LLMOps and AIOps, so it runs in production." },
        { icon: "users", title: "1:1 mentor support", body: "A dedicated project mentor and doubt sessions whenever you need them." },
        { icon: "infinity", title: "3-year Flexi Pass", body: "Unlimited access to classes and material for 3 years." },
        { icon: "award", title: "IIT Patna, IBM, Microsoft", body: "Three certificates recruiters recognise, plus an AI Co-Lab project certificate." },
    ],
};

export const WHO_CARDS = {
    k: "cards",
    items: [
        { icon: "cpu", title: "Software developers", body: "Backend and full-stack engineers who want to build and ship AI for clients." },
        { icon: "layers", title: "Architects and admins", body: "Solution architects and system admins moving into AI deployment." },
        { icon: "chat", title: "Support engineers", body: "Support and implementation engineers who already work with clients." },
    ],
};

export const FIT = {
    k: "fit",
    yes: ["You have 1+ year of experience in IT", "You like working with clients as much as with code", "You want to deploy AI, not just prototype it", "You want a portfolio, not just a certificate"],
    no: ["You have no IT experience yet", "You want a job promise in 3 months", "You only want recorded videos"],
};

export const ROLES_TABLE = {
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
};

export const VS_TABLE = {
    k: "table",
    caption: "Learnbay's FDE program against a typical program (from the live Learnbay FDE course page)",
    highlight: 1,
    head: ["", "Learnbay", "Typical program"],
    rows: [
        ["Access to live classes", "3-year Flexi Pass", "Usually 6-12 months"],
        ["Class type", "Live, mentor-led, interactive", "Mostly recorded sessions"],
        ["Specialisations", "Software & SaaS, Data & Analytics, Cloud & Enterprise", "Generic or none"],
        ["Batch size", "25 seats per batch", "Large batches"],
        ["Project mentorship", "Dedicated project mentor", "General doubt sessions or none"],
        ["Project certificates", "Issued with leading MNCs and startups", "No project certificate"],
    ],
};

export const VIDEO = (caption) => ({ k: "yt", id: YT_ID, title: YT_TITLE, duration: "6:56", caption });

export function specialisation(c, intro) {
    return [
        { k: "h2", t: "Which FDE Specialisation Fits Your Background?" },
        { k: "p", r: intro },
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
                ` for data roles${c.city ? "" : ""}.`,
            ],
        },
    ];
}

export function certification(h2) {
    return [
        { k: "h2", t: h2 },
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
}

export const CERTS = [
    { src: `${ASSET}/images/certs/iit-patna.webp`, width: 1200, height: 848, title: "IIT Patna certificate", alt: "Sample IIT Patna Vishlesan I-Hub Foundation course completion certificate" },
    { src: `${ASSET}/images/certs/fde-ibm-genai.webp`, width: 367, height: 283, title: "IBM Generative AI Certification", alt: "Sample IBM Generative AI Certificate Program certificate, issued with Learnbay" },
    { src: `${ASSET}/images/certs/fde-microsoft-azure-ai.webp`, width: 415, height: 320, title: "Microsoft Azure AI Fundamentals", alt: "Sample Microsoft Certified: Azure AI Fundamentals certificate" },
    { src: `${ASSET}/images/certs/fde-ai-colab.webp`, width: 615, height: 832, title: "AI Co-Lab Project Certificate", alt: "Sample AI Co-Lab project certificate of achievement, issued by a partner AI startup and powered by Learnbay" },
];

export function tools(lead) {
    return [
        { k: "h2", t: "Forward Deployed Engineer Tools and Tech Stack" },
        { k: "p", r: [`${TOOL_GROUPS.reduce((n, g) => n + g.items.length, 0)}+ ${lead}`] },
        { k: "tools", groups: TOOL_GROUPS },
    ];
}

export function syllabus(c, h2, intro) {
    return [
        { k: "h2", t: h2 },
        { k: "p", r: [intro, " The complete brochure is on the ", link("Forward Deployed AI Engineer Program page", FDE_PROGRAM), "."] },
        {
            k: "note",
            r: [
                k("Before you start:"),
                " the course is built for IT professionals with 1+ year of experience and hands-on coding in Python, Java or Node.js. No prior AI or ML experience is needed: GenAI is built up from the foundations, and an optional 4-week Python bridge helps if you come from Java, JavaScript, C# or Go.",
            ],
        },
        { k: "modules" },
        { k: "mentors", caption: "Taught by mentors from Walmart, PayPal, Paytm and Kyndryl", items: mentorsLive },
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
                    noMode: 1,
                    formLocation: "city_syllabus",
                    intent: "demo-class",
                    done: { title: "Your demo class request is in", body: "A counsellor will call {phone} on WhatsApp to confirm your demo slot." },
                },
            },
        },
    ];
}

/** placement support, proof, alumni logos (the program's own terms; same on every city page) */
export function placementCore(c, h2, lead) {
    return [
        { k: "h2", t: h2 },
        { k: "p", r: lead },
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
        { k: "h2", t: `Which Forward Deployed Engineer Jobs Can You Get in ${c.city}?` },
    ];
}

export const ROLES_LIST = {
    k: "ul",
    cols: 2,
    items: ["Forward Deployed Engineer", "Forward Deployed AI Engineer", "AI Solutions Engineer", "AI Deployment Engineer", "Applied AI Engineer", "AI Solutions Architect"].map((t) => [t]),
};

/** India-wide pay by source (no city-level FDE salary is published by a source we could read) */
export function salary(lead) {
    return [
        { k: "h3", t: "Forward Deployed Engineer Salary in India" },
        { k: "p", r: [lead] },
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
}

/**
 * `pick` (city pages, client 7 Dec 2026, "Hybrid"): show these 6 briefs in full (indexes into FDE_PROJECTS, see
 * fde-city-syllabus.ts), list the rest by name and link to all of them on the main course page. Without `pick`
 * (the India page) every brief shows, 6 before "View more", as before.
 */
export function projects(h2, intro, pick) {
    if (!pick)
        return {
            id: "Projects",
            label: "FDE Projects",
            blocks: [
                { k: "h2", t: h2 },
                { k: "p", r: [intro, " Add ", link("AI Co-Lab", CO_LAB), " work with AI startups, or bring your own project."] },
                { k: "projects" },
            ],
            projects: FDE_PROJECTS,
            projectsVisible: 6,
        };
    const shown = pick.ids.map((i) => FDE_PROJECTS[i]);
    const rest = FDE_PROJECTS.filter((_, i) => !pick.ids.includes(i));
    return {
        id: "Projects",
        label: "FDE Projects",
        blocks: [
            { k: "h2", t: h2 },
            { k: "p", r: [intro, " Add ", link("AI Co-Lab", CO_LAB), " work with AI startups, or bring your own project."] },
            { k: "p", r: pick.note },
            { k: "projects" },
            { k: "h3", t: "More FDE Project Briefs in the Program" },
            { k: "ul", cols: 2, items: rest.map((p) => [k(p.title ?? ""), ` (${p.tag})`]) },
            { k: "p", r: ["Read the challenge, the build and the result to hit for every brief in the ", link("full list of FDE project briefs", `${FDE_PROGRAM}#projects`), "."] },
        ],
        projects: shown,
        projectsVisible: shown.length,
    };
}

/** the city's own module summaries on the brochure modules (chapters and topics unchanged) */
export const cityModules = (bodies) => bodies ? PROGRAM_MODULES.map((m, i) => ({ ...m, body: bodies[i] ?? m.body })) : PROGRAM_MODULES;

/** compact syllabus link: every topic of the module, on the main course page */
export const MODULES_LINK = { href: `${FDE_PROGRAM}#curriculum`, label: "See all {n} topics in the full FDE syllabus" };

/** the centre section: optional classroom labs and counselling visits (client, 8 Dec 2026), with the visit form and a map */
export function centre(c, h2, body) {
    return {
        id: "Centre",
        label: `${c.city} Centre`,
        blocks: [
            { k: "h2", t: h2 },
            { k: "p", r: body },
            { k: "p", r: [k(c.lab.sameAsCentre ? "Address: " : "Centre address: "), c.centre.address] },
            { k: "p", r: [k("Getting there: "), c.centre.reach] },
            ...(c.lab.sameAsCentre ? [] : [{ k: "p", r: [k(`Classroom lab (${c.lab.area}): `), c.lab.address] }]),
            { k: "slot", name: "visitForm" },
        ],
    };
}

const B = (slug) => `/blogs/${slug}`;

/** the FDE city pages, for the sibling-city row (plan SEO-08: city pages link to their sibling cities) */
export const FDE_CITY_PAGES = [
    // the all-India page (client, 7 Dec 2026) heads the row on every city page
    { city: "India", href: "/artificial-intelligence/forward-deployed-engineer-course-in-india" },
    { city: "Bangalore", href: "/artificial-intelligence/forward-deployed-engineer-course-in-bangalore" },
    { city: "Hyderabad", href: "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad" },
    { city: "Pune", href: "/artificial-intelligence/forward-deployed-engineer-course-in-pune" },
    { city: "Delhi", href: "/artificial-intelligence/forward-deployed-engineer-course-in-delhi" },
    { city: "Chennai", href: "/artificial-intelligence/forward-deployed-engineer-course-in-chennai" },
];

/** related guides and programs; `more` lists the other Learnbay pages in this city */
export function guides(c, intro, moreInCity) {
    return {
        id: "Guides",
        label: "FDE Career Guides",
        blocks: [
            { k: "h2", t: "FDE Career Guides and Course Comparisons" },
            { k: "p", r: [intro] },
            {
                k: "links",
                groups: [
                    {
                        title: "Choose the right course",
                        items: [
                            { label: `Best FDE Courses in ${c.city}, Compared`, href: c.blog },
                            { label: "Forward Deployed Engineer Courses in India, Compared", href: FDE_INDIA_BLOG },
                            { label: "Generative AI and Agentic AI Courses Compared", href: B("best-generative-ai-agentic-ai-courses") },
                            ...(c.aiBlog ? [{ label: `Best AI Courses in ${c.city}, Compared`, href: c.aiBlog }] : []),
                            { label: "Best AI Courses in India, Compared", href: B("best-ai-courses-in-india-compared") },
                            { label: "How to Choose an AI Course with Placement", href: B("how-to-choose-best-ai-course-in-india-with-placement") },
                        ],
                    },
                    {
                        title: "AI careers and jobs",
                        items: [
                            { label: "High-Value AI Jobs in India", href: B("ai-jobs-in-india") },
                            { label: "How AI Is Changing India's Job Market", href: B("impact-of-ai-on-indias-job-market") },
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
                more: [
                    {
                        lead: "Other AI programs",
                        items: [
                            { label: `AI Course in ${c.city}`, href: c.aiCity },
                            { label: "GenAI and Agentic AI Master Program", href: MASTER },
                            { label: "Generative AI and Agentic AI Program", href: "/genai-agentic-ai-program" },
                            { label: "GenAI and Agentic AI for Software Developers", href: "/artificial-intelligence/genai-software-developers" },
                        ],
                    },
                    { lead: `More in ${c.city}`, items: moreInCity },
                    {
                        lead: "FDE course in other cities",
                        items: FDE_CITY_PAGES.filter((x) => x.city !== c.city).map((x) => ({ label: `FDE Course in ${x.city}`, href: x.href })),
                    },
                ],
            },
        ],
    };
}

/* ---------- FAQ: the core questions every FDE city page answers (city in the wording where it reads naturally) ---------- */

export function coreFaq(c) {
    const city = c.city;
    return {
        course: [
            { q: "What does FDE stand for?", a: "FDE stands for Forward Deployed Engineer: an engineer who works inside a client's environment to build, deploy and hand over a working AI system." },
            { q: `Are the FDE classes in ${city} live or recorded?`, a: `Live. Every class is mentor-led and live online, so you learn from anywhere in the city, and optional classroom labs at our ${c.lab.area} lab add face-to-face project sessions. If you miss a class, your 3-year Flexi Pass lets you rejoin the topic with a later live batch.` }, ,
            { q: "How many hours a week does the FDE course take?", a: "About 10 hours of live class a week on a weekday batch (Monday to Thursday, 2.5 hours an evening) or 8 hours on a weekend batch (Saturday and Sunday, 4 hours a morning), plus time for your projects." },
            { q: `How do I join the FDE course in ${city}?`, a: `Book a demo session, take a short eligibility test, then a profile screening. Once you are admitted, pick a weekday or weekend batch and pay ${FEE}, or from ${MONTHLY}/month on no-cost EMI.` },
            { q: "What does the forward deployed engineer course cover?", a: "Software engineering, full-stack engineering and testing, generative AI and LLMs, enterprise RAG, agentic AI, cloud deployment with LLMOps and AIOps, security and disaster recovery, AI system design and client solution engineering, plus one specialisation: Software & SaaS, Data & Analytics, or Cloud & Enterprise. An optional Python bridge and an optional DSA track are included." },
            { q: "How long is the forward deployed engineer course?", a: "12 months, with 400+ hours of live, mentor-led classes. Weekday batches run Monday to Thursday, 8:00 to 10:30 PM IST; weekend batches run Saturday and Sunday, 8:00 AM to 12:00 PM IST." },
            { q: `Who can join the FDE course in ${city}?`, a: "IT professionals with at least 1 year of experience and hands-on coding: software engineers, backend and full-stack developers, cloud and DevOps engineers, data and ML engineers, and solutions and platform engineers. Admission is a short eligibility test, then a profile screening." },
            { q: "Can freshers become forward deployed engineers?", a: "This course needs at least 1 year of IT experience, because the FDE role assumes you can already work on real systems. Freshers usually start with a programming or AI foundation course and an IT job first." },
            { q: "Do I need coding experience for the FDE course?", a: "Yes: hands-on coding in Python, Java or Node.js, and experience building software such as APIs, databases or cloud systems. No prior AI or ML experience is needed. If you come from Java, JavaScript, C# or Go, an optional 4-week Python bridge gets you production-ready in Python." },
            { q: `Is the FDE course in ${city} online or offline?`, a: `Live online, with optional classroom labs. Every class runs live online, so you can join from anywhere in ${city}, and you can choose to work on projects face to face at our ${c.lab.area} lab. ${c.lab.sameAsCentre ? "The same centre takes counselling visits" : `Our ${c.centre.area} centre takes counselling visits`}: meet a counsellor, see the syllabus and plan your fees before you enroll.` },
            { q: `Are there weekend FDE classes in ${city}?`, a: "Yes. Live online weekend batches run Saturday and Sunday, 8:00 AM to 12:00 PM IST, so you can keep your full-time job." },
            { q: "How many seats are there in each batch?", a: "25 seats per batch, so every learner gets time with mentors." },
            { q: "What is the difference between a forward deployed engineer and a solutions engineer?", a: "A solutions engineer shows a buyer that a product fits their need, mostly through demos. A forward deployed engineer builds and deploys the working system inside the client's environment and hands it over." },
            { q: "Which certifications will I get after the FDE course?", a: "An IIT Patna certification in collaboration with Vishlesan I-Hub Foundation, an IBM Generative AI Certification on course completion, the Microsoft Azure AI Fundamentals certificate, and an AI Co-Lab project certificate for industry projects with partner AI startups." },
            { q: "What if I miss a few classes?", a: "Your 3-year Flexi Pass gives you unlimited access to classes and material, so you can catch up with a later batch." },
            { q: `Where is Learnbay's centre in ${city}?`, a: `${c.centre.address}. ${c.centre.reach} Classes run live online; the centre takes counselling visits${c.lab.sameAsCentre ? " and hosts the optional classroom labs" : `, and the optional classroom labs run at our ${c.lab.area} lab (${c.lab.address})`}, so book a slot before you come.` },
        ],
        fees: [
            { q: `What is the FDE course fee in ${city}?`, a: `${FEE} for Learnbay's Forward Deployed AI Engineer Program, with EMIs from ${MONTHLY} a month. Up to 25% scholarship on profile review.` },
            { q: "Can I pay the FDE course fee in EMI?", a: `Yes. EMIs start at ${MONTHLY} a month, and 6, 9 and 12-month no-cost EMI plans are available.` },
            { q: "Is there a scholarship for the FDE course?", a: "Scholarships are awarded on a profile review, up to 25% of the fee." },
            { q: "What is the 3-year Flexi Pass?", a: "Unlimited access to live classes and learning material for 3 years, so you can learn at your pace and repeat topics as the AI stack changes." },
            { q: "What is the refund policy?", a: "Refunds follow Learnbay's refund and cancellation policy, published at learnbay.co/refund-cancellation-policy." },
        ],
        placement: [
            { q: `Does the FDE course in ${city} come with placement assistance?`, a: "Yes: unlimited job referrals across 350+ hiring partners, 5+ mock interviews, an ATS-ready resume from the AI Resume Lab and Career Desk support for 3 years. No course can guarantee a job." },
            { q: "What is the forward deployed engineer salary in India?", a: "Glassdoor reports an average base of about ₹12 LPA (₹9-16 LPA, 28 salaries, January 2026). TeamLease Digital puts entry-level FDEs at ₹18-25 LPA and senior roles at up to ₹85 LPA or more. These are market figures, not Learnbay outcomes." },
            { q: "How many mock interviews will I get?", a: "5+ mock interview sessions with industry experts: technical, system design and client simulation rounds, each with feedback." },
            { q: "What salary hike do Learnbay alumni report?", a: "Learnbay alumni report a 129% average salary hike (self-reported and indicative; past record is no guarantee)." },
            { q: "How do job referrals work?", a: "Your profile goes straight to hiring companies, with unlimited referrals across 350+ hiring partners, matched to your skills and domain, including roles not posted on job boards." },
        ],
        projects: [
            { q: `How are FDE projects done in ${city}?`, a: "Live online, with a dedicated project mentor reviewing each milestone. Every project starts from a client need and ends in a deliverable you can show." },
            { q: "What will I build in the FDE course?", a: "80+ guided projects across four terms, including 8 capstone and client-scenario projects such as a permission-aware knowledge copilot for a bank and a real-time voice AI agent for customer support. The capstone is defended at Demo Day. That is 350+ project hours, with hands-on labs in every module." },
            { q: "Can I choose my capstone project?", a: "Yes. You pick 1 of 5 industry briefs: insurance, healthcare, manufacturing, public sector, or energy and utilities. You can also work on AI startup projects through AI Co-Lab, or bring your own project (BYOP)." },
            { q: "What is AI Co-Lab?", a: "Learnbay's open learning platform where learners work on FDE and agentic AI projects in real time, collaborating with AI startups on real business problems." },
        ],
    };
}

/* ---------- schema ---------- */

const DAYS = (names) => names.map((d) => `https://schema.org/${d}`);
void DAYS;

export function schema(c, faq, courseDescription, modules = PROGRAM_MODULES) {
    const URL = urlOf(c);
    return (next = { onsite: null, online: null }) => {
        const org = `https://www.learnbay.co/#${c.slug.replace("forward-deployed-engineer-course-in-", "")}`;
        const course = `${URL}#course`;
        return [
            {
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "WebPage",
                        "@id": `${URL}#webpage`,
                        url: URL,
                        name: c.title,
                        description: c.description,
                        inLanguage: "en-IN",
                        dateModified: c.updated,
                        video: { "@id": `${URL}#video` },
                        breadcrumb: { "@id": `${URL}#breadcrumb` },
                        mainEntity: { "@id": course },
                        isPartOf: { "@type": "WebSite", name: "Learnbay", url: "https://www.learnbay.co/" },
                    },
                    {
                        "@type": "Course",
                        "@id": course,
                        name: `Forward Deployed Engineer Course in ${c.city} - Forward Deployed AI Engineer Program`,
                        alternateName: [`FDE Course in ${c.city}`, `Forward Deployed Engineer Training in ${c.city}`, `Forward Deployed AI Engineer Course in ${c.city}`],
                        keywords: c.keywords.join(", "),
                        description: courseDescription,
                        url: URL,
                        inLanguage: "en",
                        image: c.ogImage,
                        provider: { "@id": org },
                        timeRequired: "P12M",
                        coursePrerequisites: "At least 1 year of IT experience with hands-on coding in Python, Java or Node.js. No prior AI or ML experience needed.",
                        educationalCredentialAwarded: "IIT Patna (Vishlesan I-Hub Foundation) certification, IBM Generative AI Certification, Microsoft Azure AI Fundamentals and an AI Co-Lab Project Certificate",
                        financialAidEligible: "Scholarship up to 25% on profile review; no-cost EMI over 6, 9 or 12 months",
                        offers: { "@type": "Offer", category: "Paid", price: "159000", priceCurrency: "INR" },
                        syllabusSections: modules.map((m) => ({
                            "@type": "Syllabus",
                            name: m.title,
                            ...(m.body ? { description: m.body } : {}),
                            ...(m.duration && isoDuration(m.duration) ? { timeRequired: isoDuration(m.duration) } : {}),
                        })),
                        hasCourseInstance: [
                            { "@type": "CourseInstance", name: "Live online, weekday batch", courseMode: "Online", courseWorkload: "PT400H", ...(next.online ? { startDate: next.online } : {}) },
                            { "@type": "CourseInstance", name: "Live online, weekend batch", courseMode: "Online", courseWorkload: "PT400H" },
                            { "@type": "CourseInstance", name: `Live online with optional classroom labs at ${c.lab.area}`, courseMode: "Blended", courseWorkload: "PT400H", location: { "@type": "Place", name: `Learnbay ${c.city} classroom lab`, address: c.lab.address } },
                        ],
                    },
                    {
                        "@type": ["EducationalOrganization", "LocalBusiness"],
                        "@id": org,
                        image: c.ogImage,
                        priceRange: "₹7,999/month EMI; ₹1,59,000 + GST",
                        // the Noida centre is "Delhi NCR" everywhere (India page, contact page), never plain "Delhi"
                        name: `Learnbay - ${c.city === "Delhi" ? "Delhi NCR" : c.city}`,
                        url: "https://www.learnbay.co/",
                        logo: LOGO,
                        parentOrganization: { "@id": ORG_ID },
                        telephone: "+91-7795687988",
                        email: "contacts@learnbay.co",
                        address: {
                            "@type": "PostalAddress",
                            streetAddress: c.centre.street,
                            addressLocality: c.locality,
                            addressRegion: c.region,
                            postalCode: c.centre.postalCode,
                            addressCountry: "IN",
                        },
                        ...(c.centre.geo ? { geo: { "@type": "GeoCoordinates", ...c.centre.geo } } : {}),
                        hasMap: c.centre.map,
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
                    { "@type": "Organization", "@id": ORG_ID, name: "Learnbay", url: "https://www.learnbay.co/", logo: { "@type": "ImageObject", url: LOGO } },
                    {
                        "@type": "BreadcrumbList",
                        "@id": `${URL}#breadcrumb`,
                        itemListElement: crumbsOf(c).map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: `https://www.learnbay.co${x.href}` })),
                    },
                ],
            },
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: faq.flatMap((g) => g.items).map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
            },
        ];
    };
}

export function buildFdeCity(d, c, p) {
    const URL = urlOf(c);
    const s = p.sections;
    const modules = cityModules(p.moduleBodies);
    return {
        ...d,
        path: pathOf(c),
        slug: c.slug,
        meta: {
            ...d.meta,
            title: c.title,
            description: c.description,
            canonical: URL,
            ogTitle: c.title,
            ogDescription: c.ogDescription,
            ogImage: c.ogImage,
            keywords: null,
            robots: "index, follow",
        },
        hero: {
            ...d.hero,
            eyebrow: p.hero.eyebrow,
            h1: `Forward Deployed Engineer (FDE) Course in ${c.h1City ?? c.city}`,
            h1Span: c.h1Span ?? "with Placement Assistance",
            lede: p.hero.lede,
            highlights: ["35,000+ learners since 2015", "129%* average salary hike", "400+ hours of live classes", "80+ guided projects"],
        },
        duration: { text: "12 months", q: "How long is the forward deployed engineer course?" },
        stories: d.stories && d.stories.kind === "quotes" ? { ...d.stories, sub: "Real career moves by Learnbay learners" } : d.stories,
        fee: d.fee
            ? {
                ...d.fee,
                h2: `FDE Course Fees in ${c.city} & Batch Details`,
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
            { id: "Centre", label: `${c.city} Centre` },
            { id: "FAQ", label: "FAQs" },
        ],
        sections: [
            { id: "Program", label: "About the Course", blocks: s.about },
            { id: "Why", label: "Why Learnbay", blocks: s.why },
            { id: "Domain", label: "Specialisations", blocks: s.specialisation },
            { id: "Certification", label: "Certification", blocks: s.certification, certFrame: 1, certs: CERTS },
            { id: "Module", label: "Syllabus", blocks: s.syllabus, modules, ...(p.moduleBodies ? { modulesLink: MODULES_LINK } : {}) },
            { id: "Tools", label: "Tools & Tech Stack", blocks: s.tools },
            { id: "Job", label: "Placement", blocks: s.placement },
            s.projects,
            s.centre,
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
            s.guides,
            { id: "FAQ", label: "FAQs", blocks: [] },
        ],
        faq: { ...d.faq, sub: "Quick answers about fees, eligibility, batches and placement", groups: p.faq },
        cityText: [{ k: "p", r: [k(`Forward deployed engineer training locations in ${c.city} `), `: ${c.areas.join(", ")}.`] }],
        extra: {
            interest: "Generative AI",
            whatsappLauncher: "https://api.whatsapp.com/send/?phone=%2B916366841343&text&type=phone_number&app_absent=0",
            heroCta: { label: null, introVideo: null },
            heroNote: [`From ${MONTHLY}/month`, "Up to 25% scholarship", "3-year Flexi Pass"],
            related: p.related,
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
                // classes are live online (labs are optional, booked with a counsellor), so no Online / Offline toggle
                noMode: 1,
                formLocation: "city_hero",
                intent: "demo",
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
                noMode: 1,
                formLocation: "city_fee",
                intent: "scholarship",
                done: { title: "Your profile is in for review", body: "A counsellor will call {phone} on WhatsApp shortly with your scholarship eligibility." },
            },
            visitForm: {
                title: `Visit our ${c.city} centre`,
                lead: `Meet a counsellor at ${c.centre.area}${c.lab.sameAsCentre ? " and see the classroom lab" : ""}: talk through the syllabus, fees and EMI before you enroll.`,
                submit: "Book My Visit",
                program: PROGRAM,
                experience: [],
                noMode: 1,
                formLocation: "city_centre",
                intent: "centre-visit",
                done: { title: "Your visit request is in", body: "A counsellor will call {phone} on WhatsApp shortly to fix your visit." },
            },
            mapTitle: `Map: Learnbay centre in ${c.city}`,
            // the contact card and maps link show this centre (counselling visits; also the classroom lab where they share an address)
            centre: { label: c.lab.sameAsCentre ? "Learnbay centre: classroom lab and counselling visits" : "Learnbay centre, for counselling visits", city: `${c.city}, ${c.centre.area}`, address: c.centre.address, mapQuery: `Learnbay, ${c.centre.address}` },
            feeMonthly: { amount: MONTHLY, note: "+ GST. 6, 9 and 12-month no-cost EMI plans also available." },
            feeNote: null,
            // the AI page's timings and seat cap, as on the Bangalore FDE page (client, 3 Dec 2026: "Use AI page's");
            // the second tab is the optional classroom lab and the centre for counselling visits (client, 8 Dec 2026)
            schedule: {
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
                    title: `${c.city} Lab & Centre`,
                    rows: [
                        { label: "Optional classroom labs", detail: `Project sessions face to face at ${c.lab.area}; coursework stays live online` },
                        { label: "Counselling visits", detail: `Meet a counsellor in person at ${c.centre.area}` },
                        { label: `Learnbay ${c.city}`, detail: c.centre.address },
                        ...(c.lab.sameAsCentre ? [] : [{ label: `Learnbay ${c.city} lab`, detail: c.lab.address }]),
                    ],
                    cta: `Book a Visit in ${c.centre.area}`,
                },
            },
            faqTitle: `FAQs: FDE Course in ${c.city}`,
            whatsappText: `Hi, I want details of the Forward Deployed Engineer course in ${c.city} - fees and next batch.`,
            stickyLabel: "Book a Demo Session",
            jsonLd: schema(c, p.faq, p.courseDescription, modules),
            batches: p.batches ?? [],
            collab: ["iitPatna", "ibm", "microsoft", "nasscom"],
            skillJump: "loc-bangalore-fde",
            areasHead: { title: `FDE Training Near You in ${c.city}`, lede: p.areasLede },
            breadcrumb: crumbsOf(c),
            stripExclude: polaroids.filter((x) => !AI_ROLE.test(x.caption.split("→")[1]?.split("·")[0] ?? "")).map((x) => x.name),
            reviewShuffle: c.reviewShuffle,
            stripCta: {
                title: "This could be you!",
                caption: "Your role today → Forward Deployed Engineer, next",
                button: "Check Your AI Skill Gap",
                redirect: SKILLSNXT,
            },
            closing: p.closing,
            feeAfter: "Projects",
            menu: [
                { id: "Program", label: "About" },
                { id: "Module", label: "Syllabus" },
                { id: "Job", label: "Placement" },
                { id: "Projects", label: "Projects" },
                { id: "fees", label: "Fees & Batches" },
                { id: "Centre", label: `${c.city} Centre` },
                { id: "Alumni", label: "Reviews" },
                { id: "FAQ", label: "FAQs" },
            ],
        },
    };
}
