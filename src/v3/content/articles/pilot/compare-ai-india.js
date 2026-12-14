import { ln } from "./blog-interlinks";
import { CITY_NAME, LEADS, PAGES, PARTNER_LOGOS } from "./comparison-blog-kit";
/**
 * /blogs/best-ai-courses-in-india-compared in the redesigned template (client, 4 Dec 2026). The published copy stays,
 * first-person voice included; every line in the new blocks is taken from the article itself (its quick summary,
 * side-by-side table, Learnbay review, curriculum table and salary section), except the fee and EMI terms on the
 * EMI card, which are the program page's own (₹1,59,000 + 18% GST, no-cost EMI over 6, 9 or 12 months).
 * The article ranks Learnbay #1 (review 1 of 9, row 1 of its table). It is a v1 article, so the #1 pick is new
 * and the page moves to the v2 layout. No India-wide AI course page exists, so the program page takes the city
 * card's place. Target: "best AI courses in India"; the GenAI blog owns "GenAI and agentic AI courses".
 */
const PROGRAM = PAGES.programs.genaiMaster.href;
const R = {
    learnbay: "1-learnbay---genai--agentic-ai-master-program",
    roorkee: "2-iit-roorkee-eict-academy---ai--ml-certification-program",
    upgrad: "3-upgrad---master-of-science-in-machine-learning--ai-ljmu--iiit-bangalore",
    simplilearn: "4-simplilearn-offers-a-professional-certificate-in-generative-ai--machine-learning",
    greatLearning: "5-great-learning---pgp-in-ai--machine-learning-ut-austin-mccombs",
    guvi: "6-guvi---zen-class-ai--ml-program",
    udacity: "7-udacity---ai-nanodegree-programs-agentic-ai-azure-genai-tracks",
    coursera: "8-coursera---generative-ai-for-everyone",
    pw: "9-pw-skills--data-science-with-generative-ai",
};
/** the H2s inside the Learnbay review */
const L = {
    differs: "the-part-that-actually-differentiates-it",
    colab: "ai-co-lab",
    take: "what-i-think-of-it",
    skip: "who-should-not-take-this",
};
const H = {
    scenario: "pick-your-scenario",
    why: "why-i-bothered-writing-this",
    market: "why-the-2026-decision-is-different-from-2025",
    method: "how-this-ranking-was-created",
    table: "top-ai-courses-in-india-2026-the-nine-most-notable-programs-side-by-side-comparison",
    credential: "first-determine-the-kind-of-credential-you-need",
    fees: "heres-a-clear-look-at-what-you-truly-receive-for-your-investment",
    value: "cost-vs-value-analysis",
    curriculum: "curriculum-depth-this-is-the-location-of-the-2026-topics",
    portfolio: "what-should-be-included-in-a-gen-ai-portfolio-by-the-year-2026",
    domains: "what-domain-specific-ai-operations-actually-look-like",
    pay: "ai-salaries-in-india-2026-stop-looking-at-averages",
    hiring: "how-ai-hiring-in-india-works-in-2026",
    iit: "is-an-iit-or-university-certificate-worth-more-than-a-live-industry-program",
    mtech: "ai-course-vs-mtech-vs-iit-executive-program-vs-self-learning",
    mistakes: "the-six-mistakes-i-observed-people-make",
    checklist: "the-14-point-checklist-id-use-before-paying-anyone",
    ckCurriculum: "curriculum",
    ckTraining: "training",
    ckCert: "certification",
    ckCareer: "career-support",
    ckCost: "cost-and-terms",
    select: "how-to-select-the-right-ai-course-in-india-for-you",
    decide: "how-id-actually-decide",
    glossary: "glossary-the-2026-terms-that-will-be-on-every-syllabus",
    takeaways: "key-takeaways",
    faq: "frequently-asked-questions",
    faqAgentic: "which-ai-course-focuses-on-agentic-ai-and-multi-agent-systems",
};
const id = (x) => `#${x}`;
const AI_CITIES = ["bangalore", "pune", "delhi", "hyderabad", "chennai", "mumbai"];
export const COMPARE_AI_INDIA = {
    slug: "best-ai-courses-in-india-compared",
    leads: LEADS.ai(9),
    layout: "v2",
    // "free" out (house style), and one fee range the dash pass would turn into a list
    swaps: [
        ["English is a barrier, weekends are my only free time", "English is a barrier, weekends are my only spare time"],
        ["Free – ₹60,000", "Up to ₹60,000"],
        ["Free – ₹5,000", "Up to ₹5,000"],
        ["Content itself is almost free now", "Content itself costs almost nothing now"],
        ["if it truly is free of additional charges", "if it truly has no additional charges"],
        ["And is no-cost EMI genuinely free of cost?", "And does no-cost EMI really cost nothing extra?"],
        ["₹99,000 (with scholarship) – ₹1,24,000", "₹99,000 (with scholarship) to ₹1,24,000"],
    ],
    inserts: [
        {
            // after the quick summary and the "no job guarantee" line, before "Pick your scenario"
            at: { after: { text: "none of the courses listed here will guarantee you a job", type: "p" } },
            blocks: [
                {
                    type: "overview",
                    title: "Honest Overview",
                    sub: "What comparing 50+ AI programs showed, before the nine reviews.",
                    featured: {
                        need: "Our pick for working professionals",
                        name: "Learnbay GenAI & Agentic AI Master Program",
                        why: "The most job-focused program of the nine: fully live classes, role and domain tracks, and projects with AI startups through AI Co-Lab.",
                        href: id(R.learnbay),
                        facts: ["9 months, 300+ hours of live sessions", "Weekday or weekend batches", "LangGraph, LangSmith, AutoGen and CrewAI"],
                        logos: [PARTNER_LOGOS.ibm, PARTNER_LOGOS.microsoft, PARTNER_LOGOS.iitPatna],
                        cta: "Book Live Demo Session",
                    },
                    picks: [
                        { need: "IIT certificate", name: "IIT Roorkee (E&ICT Academy)", why: "Six months online with an IIT-issued certificate, under ₹60,000.", href: id(R.roorkee) },
                        { need: "Accredited master's degree", name: "upGrad MS in ML & AI (LJMU + IIIT-B)", why: "An 18-month, WES-accredited degree, priced above ₹5,00,000.", href: id(R.upgrad) },
                    ],
                    found: [
                        "Multi-agent frameworks such as LangGraph, CrewAI and AutoGen are light or missing in most of the nine syllabi.",
                        "Listed fees run from ₹6,999 (PW Skills Basic) to above ₹5,00,000 (upGrad), a 70x gap.",
                        "None of the nine guarantees a job, so question any program that promises one.",
                    ],
                    foot: `Want the fees, batches and syllabus in one place? See the ${ln(PROGRAM, "GenAI and Agentic AI Master Program")}.`,
                },
                { type: "mobileCover", src: "", alt: "" },
            ],
        },
        {
            at: { endOf: H.market },
            blocks: [
                {
                    type: "roiForm",
                    eyebrow: "GenAI · Salary & ROI",
                    title: "What could a GenAI role pay you in India?",
                    stats: [
                        { value: "₹12-30 LPA", label: "GenAI Engineer pay at 3 to 8 years" },
                        { value: "₹30-60 LPA", label: "GenAI Engineer pay at 8+ years" },
                    ],
                    source: { text: "Glassdoor, AmbitionBox and Naukri ranges", href: id(H.pay) },
                },
            ],
        },
        {
            // the #1 pick under the side-by-side table, where the FDE blogs place theirs
            at: { endOf: H.table },
            blocks: [
                {
                    type: "topPick",
                    badge: "Our #1 Pick",
                    title: "Learnbay GenAI & Agentic AI Master Program",
                    html: "Built for <strong>working professionals with some coding</strong> who want an AI role in a field they already know, taught 100% live, with role tracks, domain capstones and AI Co-Lab projects with startups.",
                    points: [
                        "9 months, weekday or weekend batches",
                        "300+ hours of live sessions, none pre-recorded",
                        "SDE, QA and Forward Deployed Engineer tracks",
                        "Project certificates from AI startups",
                        "IBM, Microsoft and IIT Patna certification",
                    ],
                    primary: "Book Live Demo Session",
                    secondary: { label: "See Fees & Syllabus", href: PROGRAM },
                    download: "Download syllabus",
                },
            ],
        },
        {
            at: { before: { heading: R.learnbay } },
            blocks: [
                {
                    type: "chips",
                    label: "Jump to a review",
                    items: [
                        ["1. Learnbay", R.learnbay],
                        ["2. IIT Roorkee", R.roorkee],
                        ["3. upGrad", R.upgrad],
                        ["4. Simplilearn", R.simplilearn],
                        ["5. Great Learning", R.greatLearning],
                        ["6. GUVI", R.guvi],
                        ["7. Udacity", R.udacity],
                        ["8. Coursera", R.coursera],
                        ["9. PW Skills", R.pw],
                    ].map(([label, h]) => ({ label, href: id(h) })),
                },
            ],
        },
        {
            at: { after: { text: "most job-focused one I could find", type: "p", in: R.learnbay } },
            blocks: [
                {
                    type: "takeaways",
                    title: "Why Learnbay ranks #1",
                    items: [
                        "Over 300 hours of live sessions across 9 months, with no pre-recorded lectures.",
                        "LangGraph, LangSmith, AutoGen and CrewAI on the syllabus, tools most other courses have not added.",
                        "Role tracks (SDE, QA, Forward Deployed Engineer) and domain tracks such as BFSI, healthcare and retail.",
                        "AI Co-Lab: real problems from AI startups, with a project certificate from the company.",
                        "IBM, Microsoft and IIT Patna certification, with weekday or weekend batches.",
                    ],
                },
            ],
        },
        {
            at: { before: { heading: R.roorkee } },
            blocks: [
                {
                    type: "cityCta",
                    title: "Deciding from anywhere in India?",
                    text: "The program page has the fee, EMI options, batch timings and full syllabus of the GenAI and Agentic AI Master Program.",
                    points: ["100% live, weekday or weekend batches", "9 months, IBM and Microsoft certificates", "Live demo session"],
                    href: PROGRAM,
                    cta: "See Fees, Syllabus & Demo",
                },
            ],
        },
        {
            at: { before: { heading: R.simplilearn } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "compare",
                    title: "Torn between an IIT certificate and a live program?",
                    text: "Name the two or three programs you are weighing, and a counsellor puts each one next to Learnbay on a single call.",
                    points: ["Syllabus side by side", "Fees and EMI compared", "One short call"],
                    cta: "Compare My Shortlist",
                },
            ],
        },
        {
            at: { before: { heading: R.udacity } },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Not sure you meet the prerequisites?",
                    text: "A short online test shows which skills you already have and which of these programs suits your level.",
                    cta: "Check Your Skill Gap",
                    formLocation: "blog_review_skillgap",
                },
            ],
        },
        {
            at: { before: { heading: R.pw } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "emi",
                    title: "Comparing fees across the nine?",
                    text: "Learnbay's GenAI and Agentic AI Master Program is ₹1,59,000 + 18% GST, with no-cost EMI over 6, 9 or 12 months. Get your exact plan on one call.",
                    points: ["6, 9 or 12-month no-cost EMI", "Full fee breakdown", "One short call"],
                    cta: "Get My EMI Plan",
                },
            ],
        },
        {
            at: { endOf: H.curriculum },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Which of these 2026 topics are new to you?",
                    text: "Check where you stand on RAG, agentic AI and LLMOps with a short online test.",
                    cta: "Check Your Skill Gap",
                },
            ],
        },
        {
            at: { endOf: H.pay },
            blocks: [
                {
                    type: "demoCta",
                    title: "Aiming for a GenAI Engineer pay band?",
                    text: "See how the GenAI and Agentic AI Master Program builds the skills behind these roles, in a live demo session.",
                    cta: "Book Live Demo Session",
                },
            ],
        },
    ],
    retitle: {
        // the GenAI blog owns agentic AI courses; this FAQ now reads as a question about the nine programs here
        [H.faqAgentic]: "Which of these nine AI courses goes deepest on agentic AI and multi-agent systems?",
    },
    faqQuestions: {
        "Which AI course focuses on agentic AI and multi-agent systems?": "Which of these nine AI courses goes deepest on agentic AI and multi-agent systems?",
    },
    toc: {
        [H.scenario]: "Your scenario",
        [H.why]: "Why this guide",
        [H.market]: "Why 2026 differs",
        [H.method]: "How I ranked",
        [H.table]: "Top 9 compared",
        [H.credential]: "Credential type",
        [R.learnbay]: "1. Learnbay",
        [L.differs]: "Role & domain tracks",
        [L.colab]: "AI Co-Lab",
        [L.take]: "My take",
        [L.skip]: "Who should skip it",
        [R.roorkee]: "2. IIT Roorkee",
        [R.upgrad]: "3. upGrad",
        [R.simplilearn]: "4. Simplilearn",
        [R.greatLearning]: "5. Great Learning",
        [R.guvi]: "6. GUVI",
        [R.udacity]: "7. Udacity",
        [R.coursera]: "8. Coursera",
        [R.pw]: "9. PW Skills",
        [H.fees]: "Fees by band",
        [H.value]: "Cost vs value",
        [H.curriculum]: "Curriculum depth",
        [H.portfolio]: "Portfolio",
        [H.domains]: "AI by domain",
        [H.pay]: "Salaries",
        [H.hiring]: "How hiring works",
        [H.iit]: "IIT vs live",
        [H.mtech]: "Course vs M.Tech",
        [H.mistakes]: "Six mistakes",
        [H.checklist]: "14-point checklist",
        [H.ckCurriculum]: "Curriculum",
        [H.ckTraining]: "Training",
        [H.ckCert]: "Certification",
        [H.ckCareer]: "Career support",
        [H.ckCost]: "Cost and terms",
        [H.select]: "How to choose",
        [H.decide]: "How I'd decide",
        [H.glossary]: "Glossary",
        [H.takeaways]: "Key takeaways",
        [H.faq]: "FAQs",
    },
    jump: [
        { label: "Top 9", href: id(H.table) },
        { label: "Reviews", href: id(R.learnbay) },
        { label: "Curriculum", href: id(H.curriculum) },
        { label: "Salaries", href: id(H.pay) },
    ],
    disclosure: "Disclosure: Learnbay runs the #1 program in this guide. All nine, ours included, were judged on the same five criteria.",
    links: [
        {
            section: L.differs,
            html: `Drawn to the Forward Deployed Engineer track? See the ${ln(PAGES.blogs.fde.india.href, "best forward deployed engineer courses in India")}.`,
        },
        {
            section: H.curriculum,
            html: `For programs built around agents from the start, read our review of ${ln(PAGES.blogs.ai.genai.href, "GenAI and agentic AI courses")}.`,
        },
        {
            section: H.pay,
            html: `If the data scientist rows suit you better, compare the ${ln(PAGES.blogs.ds.india.href, "best data science courses in India")}.`,
        },
        {
            section: H.mtech,
            html: `Prefer a page for your own city? See the ${ln(PAGES.city.ai("bangalore"), "AI course in Bangalore")}, the ${ln(PAGES.city.ai("hyderabad"), "AI course in Hyderabad")} or the ${ln(PAGES.city.ai("pune"), "AI course in Pune")}.`,
        },
        {
            section: H.select,
            html: `If your target role is closer to reporting than to models, start with the ${ln(PAGES.blogs.da.india.href, "best data analytics courses in India")}.`,
        },
        {
            section: H.takeaways,
            html: `Shortlisting in one city? Read the ${ln(PAGES.blogs.ai.bangalore.href, "best AI courses in Bangalore")}, the ${ln(PAGES.blogs.ai.pune.href, "best AI courses in Pune")} or the ${ln(PAGES.blogs.ai.delhi.href, "best AI courses in Delhi NCR")}.`,
        },
    ],
    panel: {
        type: "linkPanel",
        label: "More guides and courses",
        rows: [
            { title: "AI course comparisons", items: [PAGES.blogs.ai.genai, PAGES.blogs.ai.bangalore, PAGES.blogs.ai.delhi, PAGES.blogs.ai.pune] },
            { title: "More comparisons in India", items: [PAGES.blogs.ds.india, PAGES.blogs.da.india, PAGES.blogs.fde.india] },
            { title: "AI courses by city", items: AI_CITIES.map((c) => ({ label: `AI Course in ${CITY_NAME[c]}`, href: PAGES.city.ai(c) })) },
            { title: "Programs", items: [PAGES.programs.genaiMaster, PAGES.programs.aiEngineering, PAGES.programs.genaiProgram, PAGES.programs.sde, PAGES.programs.fde] },
        ],
    },
};
