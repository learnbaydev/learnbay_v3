import { ln } from "./blog-interlinks";
import { LEADS, PAGES, PARTNER_LOGOS } from "./comparison-blog-kit";
/**
 * /blogs/best-data-analyst-course-in-pune in the redesigned template (client, 4 Dec 2026). The published copy stays;
 * every line in the new blocks comes from the article itself (its quick answers, #1 pick, Learnbay review, ratings
 * table and salary section), except the fee on the EMI card, which is the program page's own
 * (₹1,20,000 + 18% GST, no-cost EMI over 6, 9 or 12 months). The city page owns "data analyst/analytics course in
 * Pune"; four headings and one FAQ question that repeated it now read as comparisons.
 */
const CITY = PAGES.city.da("pune");
const R = {
    section: "how-do-the-top-10-data-analyst-programs-in-pune-compare-in-detail",
    learnbay: "1-learnbay-with-iit-patna-and-ibm-data-analytics--business-analytics-with-genai",
    ethans: "2-ethans-tech-with-tih-at-iit-bombay-data-analytics-course",
    simplilearn: "3-simplilearn-with-microsoft-ai-powered-data-analyst-course",
    excelr: "4-excelr-ai-powered-data-analyst-course",
    upgrad: "5-upgrad-gen-ai-powered-data-analytics",
    intellipaat: "6-intellipaat-with-ihub-iit-roorkee-executive-post-graduate-certification-in-data-analytics",
    ri3: "7-3ri-technologies-data-analytics-course",
    seven: "8-sevenmentor-data-analytics-course",
    datamites: "9-datamites-certified-data-analyst-course",
    scdl: "10-symbiosis-centre-for-distance-learning-post-graduate-certificate-in-business-analytics",
};
const H = {
    market: "why-is-pune-a-strong-place-to-start-a-data-analyst-career-in-2027",
    hiring: "who-is-hiring-data-analysts-in-pune",
    demand: "what-skills-do-pune-employers-want-from-data-analysts",
    format: "online-hybrid-or-classroom-which-format-suits-pune-learners",
    best: "what-are-the-best-data-analyst-courses-in-pune-in-2027",
    value: "which-data-analyst-course-in-pune-gives-the-most-job-readiness-for-the-cost",
    learners: "what-do-learners-say-about-pune-data-analyst-institutes",
    placement: "which-data-analyst-course-in-pune-has-the-most-useful-placement-support",
    choose: "how-to-choose-a-data-analyst-course-in-pune-6-criteria",
    skills: "which-skills-does-each-pune-program-teach",
    pay: "how-much-can-a-data-analyst-earn-in-pune-in-2027",
    functions: "which-functions-hire-the-most-analysts-in-pune",
    switch: "who-can-switch-to-data-analyst-in-pune-and-what-does-a-90-day-plan-look-like",
    verdict: "final-verdict-which-data-analyst-course-in-pune-should-you-pick",
};
const id = (x) => `#${x}`;
export const COMPARE_DA_PUNE = {
    slug: "best-data-analyst-course-in-pune",
    leads: LEADS.da(10),
    // the overview below carries the quick answer's picks (Learnbay, ExcelR, SCDL)
    remove: [{ type: "callout", nth: 0 }],
    inserts: [
        {
            at: { after: { text: "This blog will walk you through", type: "p" } },
            blocks: [
                {
                    type: "overview",
                    title: "Honest Overview",
                    sub: "The short version of what ten Pune syllabi told us.",
                    featured: {
                        need: "Best for MIS, finance and operations staff",
                        name: "Learnbay Data Analytics & Business Analytics with GenAI",
                        why: "AI and workflow automation come first, then Excel, SQL, Power BI, Tableau and statistics, taught live with in-person project sessions in Viman Nagar.",
                        href: id(R.learnbay),
                        facts: ["6 months, 100% live and instructor-led", "Project sessions at the Viman Nagar office", "3 interview calls after the readiness test"],
                        logos: [PARTNER_LOGOS.ibm, PARTNER_LOGOS.microsoft, PARTNER_LOGOS.iitPatna],
                        cta: "Book Live Demo Session",
                    },
                    picks: [
                        { need: "Low-cost classroom", name: "ExcelR", why: "Classrooms on Baner Road and in Viman Nagar, built for freshers.", href: id(R.excelr) },
                        { need: "Symbiosis credential", name: "Symbiosis Centre for Distance Learning", why: "A one-year business analytics certificate, studied at your own pace.", href: id(R.scdl) },
                    ],
                    found: [
                        "Nearly half of Pune analyst posts (48%) want the analyst to automate reports or workflows.",
                        "Operations and supply chain posts ask for SAP or ERP (69%) and Excel (62%) before SQL.",
                        "Business analyst is Pune's largest analyst title, with 162 live Indeed openings.",
                    ],
                    foot: `Live in Pune? Fees, batch timings and the Viman Nagar sessions are on the page for the ${ln(CITY, "data analytics course in Pune")}.`,
                },
                { type: "mobileCover", src: "", alt: "" },
            ],
        },
        {
            at: { endOf: H.market },
            blocks: [
                {
                    type: "roiForm",
                    eyebrow: "Data Analytics · Salary & ROI",
                    title: "What do analysts take home in Pune?",
                    stats: [
                        { value: "₹16.3 LPA", label: "Median total pay for data analysts in Pune" },
                        { value: "₹35.4 LPA", label: "Median for senior business analysts in Pune" },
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
                        ["2. Ethans Tech", R.ethans],
                        ["3. Simplilearn", R.simplilearn],
                        ["4. ExcelR", R.excelr],
                        ["5. upGrad", R.upgrad],
                        ["6. Intellipaat", R.intellipaat],
                        ["7. 3RI Technologies", R.ri3],
                        ["8. SevenMentor", R.seven],
                        ["9. DataMites", R.datamites],
                        ["10. SCDL", R.scdl],
                    ].map(([label, h]) => ({ label, href: id(h) })),
                },
            ],
        },
        {
            at: { after: { text: "learnbay.co/artificial-intelligence/generative-ai-analytics-course", type: "p", in: R.learnbay } },
            blocks: [
                {
                    type: "takeaways",
                    title: "Why Learnbay ranks #1",
                    items: [
                        "It opens with AI and workflow tools, so learners automate the reports they build in every later module.",
                        "The only Pune shortlist program that gives all ten skill areas a full module.",
                        "Alone in the best-value zone: the highest hands-on readiness at a mid cost band.",
                        "Excel, SQL, Power BI with PL-300 preparation, Tableau, and statistics up to A/B tests.",
                        "Live classes for 6 months, with in-person project and interview-prep sessions in Viman Nagar.",
                    ],
                },
            ],
        },
        {
            // after the "look at the Data Science & GenAI Master Program" line, so the card does not sit against the brochure card
            at: { after: { text: "Learners who want machine learning or predictive modelling should look at", type: "p", in: R.learnbay } },
            blocks: [
                {
                    type: "cityCta",
                    title: "Based in Pune?",
                    text: "See this program's Pune fees, EMI options and batch timings, plus the in-person sessions at the Viman Nagar office.",
                    points: ["Live online classes", "Project and interview-prep sessions in Viman Nagar", "Fee and EMI details"],
                    href: CITY,
                    cta: "See Pune fees & batches",
                },
            ],
        },
        {
            at: { before: { heading: R.excelr } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "compare",
                    title: "Torn between a classroom and a live course?",
                    text: "Bring your shortlist to a Learnbay counsellor. You go through syllabus, projects, fees and career terms together, program against program.",
                    points: ["Your shortlist, side by side", "Fees and EMI compared", "A single phone call"],
                    cta: "Compare My Shortlist",
                },
            ],
        },
        {
            at: { before: { heading: R.ri3 } },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Not sure which of these suits your current role?",
                    text: "Take a short online test and see your skill gap against the Pune syllabi in this list.",
                    cta: "Check Your Skill Gap",
                    formLocation: "blog_review_skillgap",
                },
            ],
        },
        {
            at: { before: { heading: R.scdl } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "emi",
                    title: "Comparing fees across Pune institutes?",
                    text: "Learnbay's Data Analytics & Business Analytics with GenAI program costs ₹1,20,000 + 18% GST, with no-cost EMI. A counsellor can walk you through the exact plan.",
                    points: ["No-cost EMI", "6, 9 or 12-month plans", "Full fee breakdown"],
                    cta: "Get My EMI Plan",
                },
            ],
        },
        {
            at: { endOf: H.skills },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Which of the ten skill areas do you still need?",
                    text: "A short online test shows where you stand on Excel, SQL, Power BI, automation and AI.",
                    cta: "Check Your Skill Gap",
                },
            ],
        },
        {
            at: { after: { type: "stats", in: H.pay } },
            blocks: [
                {
                    type: "demoCta",
                    title: "Want the skills behind BI and business analyst pay?",
                    text: "Watch how the program teaches Power BI, SQL and AI automation in a live demo session.",
                    cta: "Book Live Demo Session",
                },
            ],
        },
    ],
    topPick: { secondary: { label: "See Pune Fees & Batches", href: CITY }, rating: "4.7 on Google · 2,604 reviews" },
    retitle: {
        [H.value]: "Which Pune Analyst Program Gives the Most Job Readiness for the Cost?",
        [H.placement]: "Which of These Pune Programs Has the Most Useful Placement Support?",
        [H.choose]: "How to Pick Between Pune Data Analyst Programs: 6 Criteria",
        [H.verdict]: "Final Verdict: Which Pune Analyst Program Should You Pick?",
    },
    toc: {
        [H.market]: "Why Pune",
        [H.hiring]: "Who is hiring",
        [H.demand]: "Skills in demand",
        [H.format]: "Format",
        [H.best]: "Top 10 list",
        [H.value]: "Value for money",
        [R.section]: "Full reviews",
        [H.learners]: "Learner ratings",
        [H.placement]: "Placement support",
        [H.choose]: "6 criteria",
        [H.skills]: "Skills by program",
        [H.pay]: "Salaries",
        [H.functions]: "Functions hiring",
        [H.switch]: "90-day plan",
        [H.verdict]: "Final verdict",
    },
    faqQuestions: {
        "Should a data analyst course in Pune be classroom or online?": "Should you learn data analytics in Pune in a classroom or online?",
    },
    factLinks: {
        "programs compared": H.best,
        "new data analyst posts in a day": H.hiring,
        "median data analyst pay": H.pay,
        "formats, classroom, hybrid and live online": H.format,
    },
    jump: [
        { label: "Reviews", href: id(R.section) },
        { label: "Ratings", href: id(H.learners) },
        { label: "Skills", href: id(H.skills) },
        { label: "Salaries", href: id(H.pay) },
    ],
    disclosure: "Disclosure: Learnbay runs the #1 program. We read every Pune syllabus here, ours too, from the provider's own pages.",
    links: [
        {
            section: H.market,
            html: `Comparing Pune with the country's largest analyst market? See the ${ln(PAGES.blogs.da.bangalore.href, "best data analytics courses in Bangalore")}.`,
        },
        {
            section: H.hiring,
            html: `Eyeing model-building roles at these centres instead? Read our pick of the ${ln(PAGES.blogs.ds.pune.href, "best data science courses in Pune")}.`,
        },
        {
            section: H.format,
            html: `Would you rather study fully online? Look at the ${ln(PAGES.programs.daCert.href, "Data Analytics Certification Course")}.`,
        },
        {
            section: H.skills,
            html: `If building agents and GenAI apps appeals more than reporting, the ${ln(PAGES.city.ai("pune"), "AI course in Pune")} goes deeper on that side.`,
        },
        {
            section: H.switch,
            html: `Once reporting feels easy, the ${ln(PAGES.city.ds("pune"), "data science course in Pune")} is the usual next step into machine learning. For engineering roles that take AI to clients, compare the ${ln("/blogs/best-forward-deployed-engineer-courses-in-pune", "best forward deployed engineer courses in Pune")}.`,
        },
    ],
    panel: {
        type: "linkPanel",
        label: "More guides and courses",
        rows: [
            { title: "Data analytics comparisons", items: [PAGES.blogs.da.bangalore, PAGES.blogs.da.india] },
            {
                title: "More comparisons in Pune",
                items: [PAGES.blogs.ai.pune, PAGES.blogs.ds.pune, { label: "Best FDE Courses in Pune", href: "/blogs/best-forward-deployed-engineer-courses-in-pune" }],
            },
            {
                title: "Courses in Pune",
                items: [
                    { label: "AI Course in Pune", href: PAGES.city.ai("pune") },
                    { label: "Data Science Course in Pune", href: PAGES.city.ds("pune") },
                    { label: "Machine Learning Course in Pune", href: PAGES.city.ml("pune") },
                    { label: "Business Analytics Course in Pune", href: PAGES.city.ba("pune") },
                    { label: "Forward Deployed Engineer Course in Pune", href: "/artificial-intelligence/forward-deployed-engineer-course-in-pune" },
                ],
            },
            { title: "Programs", items: [PAGES.programs.daGenai, PAGES.programs.daCert, PAGES.programs.baCert, PAGES.programs.dsMaster] },
        ],
    },
};
