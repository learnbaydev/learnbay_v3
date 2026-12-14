import { ln } from "./blog-interlinks";
import { CITY_NAME, LEADS, PAGES } from "./comparison-blog-kit";
/**
 * /blogs/best-generative-ai-agentic-ai-courses in the redesigned template (client, 4 Dec 2026). The published copy
 * stays; every line in the new blocks is taken from the article itself (its intro, six criteria, Learnbay section
 * and decision table), except the fee and EMI terms on the EMI card, which are the program page's own
 * (₹1,59,000 + 18% GST, no-cost EMI over 6, 9 or 12 months).
 * The article does not rank its five courses ("Rather than ranking these 1 through 5..."): it groups them by
 * learner profile. So there is no "#1" wording here: no overview (its featured slot prints "#1 in this guide"),
 * no "Why Learnbay ranks #1" box, and the pick box is labelled by fit. It has no salary figures, so no salary
 * & ROI form either. It is a v1 article, so the pick box is new and the page moves to the v2 layout.
 * Target: "GenAI and agentic AI courses"; the India blog owns "best AI courses in India" (its old link to
 * /blogs/best-ai-courses-in-india, a slug this site does not have, now points to the India blog).
 */
const PROGRAM = PAGES.programs.genaiMaster.href;
const R = {
    learnbay: "1-for-working-professionals-eager-for-techno-functional-roles",
    coursera: "2-for-the-self-paced-budget-conscious-learner-general",
    udacity: "3-for-college-students-who-want-clarity-not-a-career-switch",
    udemy: "4for-data-analysts-and-bi-professionals-budget-path",
    iit: "5for-software-developers-going-deep",
};
const H = {
    intro: "5-best-genai--agentic-ai-certification-programs-reviewed",
    rankings: "why-are-most-genai-and-agentic-ai-course-rankings-unreliable",
    criteria: "the-6-criteria-framework-that-actually-matters-in-2026",
    deploy: "criteria-3-deployment-and-llmops--or-just-notebooks",
    courses: "the-5-courses-that-passed--matched-to-your-profile",
    decide: "how-to-choose-a-quick-decision-framework",
    verdict: "final-verdict-what-makes-a-gen-ai-course-go-stale--and-how-to-check",
};
const id = (x) => `#${x}`;
const AI_CITIES = ["bangalore", "pune", "delhi", "hyderabad", "chennai", "mumbai"];
export const COMPARE_AI_GENAI = {
    slug: "best-generative-ai-agentic-ai-courses",
    leads: LEADS.ai(5),
    layout: "v2",
    // its numbered headings are learner profiles, not a ranking
    noItemList: true,
    swaps: [
        // the closing link pointed at a slug this site does not have; the in-site page is the India comparison
        ['<a href="/blogs/best-ai-courses-in-india">', '<a href="/blogs/best-ai-courses-in-india-compared">'],
        // long dashes the generic pass would turn into commas that read badly
        ["certification programs – from bootcamps to self-paced ones – revealed", "certification programs (from bootcamps to self-paced ones) revealed"],
        ["of this course? – If the answer", "of this course? If the answer"],
        ["advanced concepts – RAG (Retrieval-Augmented Generation)", "advanced concepts: RAG (Retrieval-Augmented Generation)"],
        ["to placement services – everything should", "to placement services: everything should"],
        [
            "dual specialization model – you learn GenAI and also apply it across domains – manager/leader track, software development, BFSI, healthcare, or core data science.",
            "dual specialization model: you learn GenAI and also apply it across domains (manager/leader track, software development, BFSI, healthcare, or core data science).",
        ],
        ["current 2026 AI stack – RAG, MCP, A2A, and LLMOps, which", "current 2026 AI stack (RAG, MCP, A2A, and LLMOps), which"],
        ["flags major loopholes – no mentor", "flags major loopholes: no mentor"],
        ["criteria framework – no mentor, no live", "criteria framework: no mentor, no live"],
    ],
    inserts: [
        {
            // the cover on phones, after the intro (no overview: the article does not rank Learnbay #1)
            at: { after: { text: "provide a checklist with the", type: "p" } },
            blocks: [{ type: "mobileCover", src: "", alt: "" }],
        },
        {
            at: { endOf: H.criteria },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Which parts of the 2026 stack are new to you?",
                    text: "Take a short online test to see where you stand on RAG, agents and LLMOps before you pick a course.",
                    cta: "Check Your Skill Gap",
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
                        ["2. Coursera", R.coursera],
                        ["3. Udacity", R.udacity],
                        ["4. Udemy", R.udemy],
                        ["5. IIT Bhubaneswar", R.iit],
                    ].map(([label, h]) => ({ label, href: id(h) })),
                },
            ],
        },
        {
            at: { before: { heading: R.coursera } },
            blocks: [
                {
                    type: "cityCta",
                    title: "Deciding from anywhere in India?",
                    text: "Fees, no-cost EMI and every module of the GenAI and Agentic AI Master Program sit on one program page.",
                    points: ["Live training sessions with mentors", "9 months, projects included", "Live demo session"],
                    href: PROGRAM,
                    cta: "See Fees, Syllabus & Demo",
                },
            ],
        },
        {
            at: { before: { heading: R.udemy } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "compare",
                    title: "Weighing a short course against a full program?",
                    text: "A counsellor puts your shortlist next to Learnbay on one call: modules, mentoring, projects and fees.",
                    points: ["Module-by-module check", "Mentoring and projects compared", "One short call"],
                    cta: "Compare My Shortlist",
                },
            ],
        },
        {
            at: { before: { heading: R.iit } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "emi",
                    title: "Is the fee the deciding factor?",
                    text: "Learnbay's GenAI & Agentic AI Master Program costs ₹1,59,000 + 18% GST. No-cost EMI runs over 6, 9 or 12 months, and one call gets you the exact plan.",
                    points: ["No-cost EMI: 6, 9 or 12 months", "Full fee breakdown", "One short call"],
                    cta: "Get My EMI Plan",
                },
            ],
        },
        {
            // under the decision table, which sends working professionals to Learnbay
            at: { endOf: H.decide },
            blocks: [
                {
                    type: "topPick",
                    badge: "Best fit for working professionals",
                    title: "Learnbay GenAI & Agentic AI Master Program",
                    html: "For <strong>professionals with 1+ years of experience</strong> who want to build and deploy AI agents, with live mentor-led classes and real projects for a portfolio.",
                    points: [
                        "9 months, projects included",
                        "Live training sessions",
                        "RAG, MCP, A2A and LLMOps on the syllabus",
                        "AI Co-Lab projects for your portfolio",
                        "Tracks for BFSI, healthcare, software and more",
                    ],
                    primary: "Book Live Demo Session",
                    secondary: { label: "See Fees & Syllabus", href: PROGRAM },
                    download: "Download syllabus",
                },
            ],
        },
    ],
    toc: {
        [H.intro]: "The 5 reviewed",
        [H.rankings]: "Why rankings mislead",
        [H.criteria]: "The 6 criteria",
        [H.courses]: "The 5 courses",
        [R.learnbay]: "1. Learnbay",
        [R.coursera]: "2. Coursera",
        [H.decide]: "Quick decision",
        [H.verdict]: "Final verdict",
    },
    jump: [
        { label: "Criteria", href: id(H.criteria) },
        { label: "Courses", href: id(H.courses) },
        { label: "Decide", href: id(H.decide) },
        { label: "Verdict", href: id(H.verdict) },
    ],
    disclosure: "Disclosure: Learnbay runs one of the five programs reviewed here. The guide groups all five by learner profile rather than ranking them.",
    links: [
        {
            section: H.deploy,
            html: `If deploying AI inside a client's systems is the job you want, see the ${ln(PAGES.blogs.fde.india.href, "best forward deployed engineer courses in India")}.`,
        },
        {
            section: R.udacity,
            html: `Leaning towards data science as a first step? Compare the ${ln(PAGES.blogs.ds.india.href, "best data science courses in India")}.`,
        },
        {
            section: R.udemy,
            html: `Planning to stay in analytics a while longer? See the ${ln(PAGES.blogs.da.india.href, "best data analytics courses in India")}.`,
        },
        {
            section: H.decide,
            html: `Want a program page for your city? See the ${ln(PAGES.city.ai("mumbai"), "AI course in Mumbai")}, the ${ln(PAGES.city.ai("chennai"), "AI course in Chennai")} or the ${ln(PAGES.city.ai("delhi"), "AI course in Delhi")}.`,
        },
        {
            section: H.verdict,
            html: `Want a classroom near you? Our city guides rank the ${ln(PAGES.blogs.ai.delhi.href, "best AI courses in Delhi NCR")}, ${ln(PAGES.blogs.ai.pune.href, "best AI courses in Pune")} and ${ln(PAGES.blogs.ai.bangalore.href, "best AI courses in Bangalore")} one by one.`,
        },
    ],
    panel: {
        type: "linkPanel",
        label: "More guides and courses",
        rows: [
            { title: "AI course comparisons", items: [PAGES.blogs.ai.india, PAGES.blogs.ai.bangalore, PAGES.blogs.ai.delhi, PAGES.blogs.ai.pune] },
            { title: "More comparisons in India", items: [PAGES.blogs.ds.india, PAGES.blogs.da.india, PAGES.blogs.fde.india] },
            { title: "AI courses by city", items: AI_CITIES.map((c) => ({ label: `AI Course in ${CITY_NAME[c]}`, href: PAGES.city.ai(c) })) },
            { title: "Programs", items: [PAGES.programs.genaiMaster, PAGES.programs.aiEngineering, PAGES.programs.genaiProgram, PAGES.programs.sde, PAGES.programs.fde] },
        ],
    },
};
