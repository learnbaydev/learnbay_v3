import { ln } from "./blog-interlinks";
import { LEADS, PAGES, PARTNER_LOGOS } from "./comparison-blog-kit";
/**
 * /blogs/best-data-science-course-in-pune in the redesigned template (client, 4 Dec 2026). The published copy stays;
 * every line in the new blocks is taken from the article itself (its quick answers, #1 pick, Learnbay review,
 * ratings table and salary section), except the fee on the EMI card, which is the program page's own
 * (₹1,59,000 + 18% GST, no-cost EMI). The city page owns "data science course in Pune"; three headings that
 * repeated it now read as comparisons.
 */
const CITY = PAGES.city.ds("pune");
const R = {
    section: "how-do-the-top-10-data-science-programs-in-pune-compare-in-detail",
    learnbay: "1-learnbay-with-iit-patna-and-ibm-data-science--genai-master-program",
    symbiosis: "2-symbiosis-institute-of-geoinformatics-msc-data-science--spatial-analytics",
    upgrad: "3-upgrad-with-iiit-bangalore-executive-diploma-in-data-science--ai",
    bia: "4-boston-institute-of-analytics-data-science-and-ai-genai--agentic-ai-integrated",
    ethans: "5-ethans-tech-with-tih-at-iit-palakkad-certified-data-science-course",
    imarticus: "6-imarticus-learning-postgraduate-program-in-data-science-and-analytics",
    ri3: "7-3ri-technologies-data-science-course",
    mitwpu: "8-mit-wpu-msc-data-science-and-big-data-analytics",
    seven: "9-sevenmentor-data-science-course",
    excelr: "10-excelr-with-iitm-pravartak-data-science-course",
};
const H = {
    market: "why-is-pune-a-strong-place-to-start-a-data-scientist-career-in-2027",
    hiring: "who-is-hiring-data-scientists-in-pune",
    format: "online-hybrid-or-classroom-which-format-suits-pune-learners",
    best: "what-is-the-best-data-science-course-in-pune-in-2027",
    projects: "which-data-science-course-in-pune-gives-the-most-hands-on-project-work",
    learners: "what-do-learners-say-about-pune-data-science-programs",
    choose: "how-to-choose-a-data-science-course-in-pune-6-criteria",
    skills: "which-skills-does-each-pune-program-teach-in-depth",
    pay: "how-much-can-a-data-scientist-earn-in-pune-in-2027",
    industries: "which-pune-industries-hire-data-scientists-the-most",
    switch: "can-you-switch-to-data-science-in-pune-and-what-should-your-first-90-days-look-like",
    verdict: "final-verdict-which-data-science-course-in-pune-should-you-pick",
};
const id = (x) => `#${x}`;
export const COMPARE_DS_PUNE = {
    slug: "best-data-science-course-in-pune",
    leads: LEADS.ds(10),
    swaps: [["<strong>Also on the radar</strong> – these did not make the main list –", "<strong>Also on the radar</strong>, though they did not make the main list:"]],
    // the overview below carries the quick answer's picks (Learnbay, Symbiosis, Boston Institute of Analytics)
    remove: [{ type: "callout", nth: 0 }],
    inserts: [
        {
            at: { after: { text: "This blog will walk you through", type: "p" } },
            blocks: [
                {
                    type: "overview",
                    title: "Honest Overview",
                    sub: "What ten Pune syllabi showed us, before the full comparison.",
                    featured: {
                        need: "Our pick for working professionals",
                        name: "Learnbay Data Science & GenAI Master Program",
                        why: "It has the most live build hours, the largest project list and full GenAI modules of any Pune program here. Classes also run live online, with project sessions in Viman Nagar.",
                        href: id(R.learnbay),
                        facts: ["13 months of live classes, 11 modules", "Project sessions at the Viman Nagar lab", "170+ project hours, 32+ capstone hours"],
                        // client, 10 Dec 2026: the DS and AI Master Program is Learnbay + IBM + Microsoft (no IIT Patna)
                        logos: [PARTNER_LOGOS.ibm, PARTNER_LOGOS.microsoft],
                        cta: "Book Live Demo Session",
                    },
                    picks: [
                        { need: "Full-time degree", name: "Symbiosis Institute of Geoinformatics", why: "The strongest Pune option for a two-year M.Sc.", href: id(R.symbiosis) },
                        { need: "Classroom near home", name: "Boston Institute of Analytics", why: "Centres at Shivaji Nagar, Kharadi and Wakad.", href: id(R.bia) },
                    ],
                    found: [
                        "BFSI capability centres in Pune grew from 20 to 46 between 2023 and 2026, the fastest rise of any sector.",
                        "Deployment is still the weakest area across Pune: only one program here teaches MLOps as a full core module.",
                        "No Pune institute here guarantees a job, so read the career-support terms in writing.",
                    ],
                    foot: `Studying in Pune? See fees and the Viman Nagar lab for the ${ln(CITY, "data science course in Pune")}.`,
                },
                { type: "mobileCover", src: "", alt: "" },
            ],
        },
        {
            at: { endOf: H.market },
            blocks: [
                {
                    type: "roiForm",
                    eyebrow: "Data Science · Salary & ROI",
                    title: "What could a data science role pay you in Pune?",
                    stats: [
                        { value: "₹24.9 LPA", label: "Median total pay for data scientists in Pune" },
                        { value: "₹51.2 LPA+", label: "What the top 10% earn in Pune" },
                    ],
                    source: { text: "levels.fyi (2026)", href: id(H.pay) },
                },
            ],
        },
        {
            at: { startOf: R.section },
            blocks: [
                {
                    type: "chips",
                    label: "Jump to a review",
                    items: [
                        ["1. Learnbay", R.learnbay],
                        ["2. Symbiosis (SIG)", R.symbiosis],
                        ["3. upGrad + IIIT Bangalore", R.upgrad],
                        ["4. Boston Institute", R.bia],
                        ["5. Ethans Tech", R.ethans],
                        ["6. Imarticus", R.imarticus],
                        ["7. 3RI Technologies", R.ri3],
                        ["8. MIT-WPU", R.mitwpu],
                        ["9. SevenMentor", R.seven],
                        ["10. ExcelR", R.excelr],
                    ].map(([label, h]) => ({ label, href: id(h) })),
                },
            ],
        },
        {
            at: { after: { text: "learnbay.co/datascience/data-science-and-ai-master-certification-program", type: "p", in: R.learnbay } },
            blocks: [
                {
                    type: "takeaways",
                    title: "Why Learnbay ranks #1",
                    items: [
                        "11 modules over 13 months of live classes, from Python and statistics to GenAI agents.",
                        "170+ project hours and 32+ capstone hours, the most project work named by any Pune program here.",
                        "The only program in Pune's top 10 that covers all eight skill areas as full modules.",
                        "GenAI agents, LLMOps and MLOps, deployed on AWS and Azure.",
                        "Offline project sessions at the Viman Nagar lab, with IBM and Microsoft certifications.",
                    ],
                },
            ],
        },
        {
            // beside the review's own "In Pune." line (the brochure strip already closes the review)
            at: { after: { text: "<strong>In Pune.</strong> Live classes run online", type: "p", in: R.learnbay } },
            blocks: [
                {
                    type: "cityCta",
                    title: "Studying in Pune?",
                    text: "The Pune page has the fees, EMI and batch timings for this program, plus the Viman Nagar project lab.",
                    points: ["Live online, project sessions in Viman Nagar", "Weekday or weekend batches", "Live demo session"],
                    href: CITY,
                    cta: "See Pune fees, lab & demo",
                },
            ],
        },
        {
            at: { before: { heading: R.bia } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "compare",
                    title: "Weighing a degree against a live program?",
                    text: "A counsellor compares your shortlist with Learnbay on one call: syllabus, projects, fees and career support, module by module.",
                    points: ["Module-by-module comparison", "Fees and EMI side by side", "About 15 minutes"],
                    cta: "Compare My Shortlist",
                },
            ],
        },
        {
            at: { before: { heading: R.ri3 } },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Unsure which of these fits your profile?",
                    text: "Check your skill gap against these Pune syllabi in 10 minutes, with a short online test.",
                    cta: "Check Your Skill Gap",
                    formLocation: "blog_review_skillgap",
                },
            ],
        },
        {
            at: { before: { heading: R.excelr } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "emi",
                    title: "Is the fee shaping your shortlist?",
                    text: "Learnbay's Data Science & GenAI Master Program is ₹1,59,000 + 18% GST, with no-cost EMI. Get your exact fee and EMI plan on one call.",
                    points: ["No-cost EMI", "Full fee breakdown", "One short call"],
                    cta: "Get My EMI Plan",
                },
            ],
        },
        {
            at: { endOf: H.skills },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Which of these skill areas are you missing?",
                    text: "Check your skill gap against the Pune syllabi above in 10 minutes, with a short online test.",
                    cta: "Check Your Skill Gap",
                },
            ],
        },
        {
            at: { after: { type: "stats", in: H.pay } },
            blocks: [
                {
                    type: "demoCta",
                    title: "Aiming for these Pune pay bands?",
                    text: "See how the Data Science & GenAI Master Program teaches the skills behind them in a live demo session.",
                    cta: "Book Live Demo Session",
                },
            ],
        },
    ],
    topPick: { secondary: { label: "See Pune Fees & Lab", href: CITY }, rating: "4.7 on Google · 2,604 reviews" },
    retitle: {
        [H.projects]: "Which Pune Data Science Program Gives the Most Hands-On Project Work?",
        [H.choose]: "How to Choose Between Pune Data Science Programs: 6 Criteria",
        [H.verdict]: "Final Verdict: Which of These 10 Pune Programs Should You Pick?",
    },
    toc: {
        [H.market]: "Why Pune",
        [H.hiring]: "Who is hiring",
        [H.format]: "Online or classroom",
        [H.best]: "Top 10 compared",
        [H.projects]: "Projects compared",
        [R.section]: "The 10 reviews",
        [H.learners]: "Learner ratings",
        [H.choose]: "How to choose",
        [H.skills]: "Skills by program",
        [H.pay]: "Salaries",
        [H.industries]: "Industries hiring",
        [H.switch]: "Switching in 90 days",
        [H.verdict]: "Final verdict",
    },
    factLinks: {
        "programs compared": H.best,
        "GCCs in Pune": H.market,
        "median total pay": H.pay,
        "formats, classroom, hybrid and online": H.format,
    },
    jump: [
        { label: "Reviews", href: id(R.section) },
        { label: "Projects", href: id(H.projects) },
        { label: "Skills", href: id(H.skills) },
        { label: "Salaries", href: id(H.pay) },
    ],
    disclosure: "Disclosure: Learnbay runs the #1 program. All 10, ours included, are described from their own published syllabus and course pages.",
    links: [
        {
            section: H.hiring,
            html: `Looking at analyst roles with these employers? Compare the ${ln(PAGES.blogs.da.pune.href, "best data analyst courses in Pune")}.`,
        },
        {
            section: H.skills,
            html: `Want to build GenAI products rather than models? See the ${ln(PAGES.blogs.ai.pune.href, "best AI courses in Pune")} or the ${ln(PAGES.programs.genaiMaster.href, "GenAI and Agentic AI Master Program")}.`,
        },
        {
            section: H.pay,
            html: `For programs and pay beyond Pune, read our ${ln(PAGES.blogs.ds.india.href, "comparison of data science courses across India")}.`,
        },
        {
            section: H.industries,
            html: `To see which sectors pay data scientists best, read our guide to the ${ln("/blogs/best-domains-for-data-science-and-ai", "best domains for data science and AI")}.`,
        },
        {
            section: H.switch,
            html: `Leaning towards models or towards reporting? See the ${ln(PAGES.city.ml("pune"), "machine learning course in Pune")} or the ${ln(PAGES.city.da("pune"), "data analytics course in Pune")}.`,
        },
    ],
    panel: {
        type: "linkPanel",
        label: "More guides and courses",
        rows: [
            { title: "Data science comparisons", items: [PAGES.blogs.ds.hyderabad, PAGES.blogs.ds.india] },
            {
                title: "More comparisons in Pune",
                items: [PAGES.blogs.ai.pune, PAGES.blogs.da.pune, { label: "Best FDE Courses in Pune", href: "/blogs/best-forward-deployed-engineer-courses-in-pune" }],
            },
            {
                title: "Courses in Pune",
                items: [
                    { label: "AI Course in Pune", href: PAGES.city.ai("pune") },
                    { label: "Data Analytics Course in Pune", href: PAGES.city.da("pune") },
                    { label: "Machine Learning Course in Pune", href: PAGES.city.ml("pune") },
                    { label: "Business Analytics Course in Pune", href: PAGES.city.ba("pune") },
                ],
            },
            { title: "Programs", items: [PAGES.programs.dsMaster, PAGES.programs.dsProgram, PAGES.programs.daGenai, PAGES.programs.genaiMaster] },
        ],
    },
};
