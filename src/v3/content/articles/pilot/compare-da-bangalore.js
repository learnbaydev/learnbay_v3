import { ln } from "./blog-interlinks";
import { LEADS, PAGES, PARTNER_LOGOS } from "./comparison-blog-kit";
/**
 * /blogs/best-data-analytics-course-in-bangalore in the redesigned template (client, 4 Dec 2026). The published copy
 * stays; every line in the new blocks comes from the article itself (its quick answers, #1 pick, Learnbay review,
 * ratings table and salary section), except the fee on the EMI card, which is the program page's own
 * (₹1,20,000 + 18% GST, no-cost EMI over 6, 9 or 12 months). The city page owns "data analyst/analytics course in
 * Bangalore"; four headings and two FAQ questions that repeated it now read as comparisons.
 */
const CITY = PAGES.city.da("bangalore");
const FDE_BLOG = "/blogs/best-forward-deployed-engineer-courses-in-bangalore";
const R = {
    section: "how-do-the-top-10-programs-in-bangalore-compare-in-detail",
    learnbay: "1-learnbay-with-iit-patna-and-ibm-data-analytics--business-analytics-with-genai",
    analytixlabs: "2-analytixlabs-with-tih-iit-bombay-or-iit-patna-data-analytics-course-with-ai-bengaluru",
    simplilearn: "3-simplilearn-with-microsoft-ai-powered-data-analyst-course",
    excelr: "4-excelr-ai-powered-data-analyst-course",
    intellipaat: "5-intellipaat-with-ihub-iit-roorkee-data-analytics-with-gen-ai--agentic-ai",
    imarticus: "6-imarticus-learning-pg-program-in-data-science-and-analytics-with-genai",
    upgrad: "7-upgrad-gen-ai-powered-data-analytics",
    iimb: "8-iim-bangalore-business-analytics--artificial-intelligence-baai",
    digitmg: "9-360digitmg-data-analyst-course",
    datamites: "10-datamites-certified-data-analyst-course",
};
const H = {
    market: "why-is-bengaluru-the-biggest-market-for-data-analysts-in-india",
    jobs: "which-analyst-jobs-are-open-in-bengaluru-and-who-is-hiring",
    demand: "what-skills-do-bengaluru-employers-want-from-analysts-in-2027",
    roles: "business-product-or-bi-analyst-which-bengaluru-role-fits-you",
    where: "where-do-analysts-work-in-bengaluru-and-where-are-the-classrooms",
    best: "what-is-the-best-data-analytics-course-in-bangalore-in-2027",
    value: "which-bangalore-data-analytics-course-gives-the-most-readiness-for-the-cost",
    learners: "what-do-learners-in-bengaluru-say-about-these-institutes",
    placement: "which-data-analyst-course-in-bangalore-has-the-best-placement-support",
    choose: "how-to-choose-a-data-analytics-course-in-bangalore-6-checks",
    skills: "which-skills-does-each-bangalore-program-teach",
    pay: "how-much-does-a-data-analyst-earn-in-bangalore-in-2027",
    switch: "can-you-switch-to-data-analytics-in-bengaluru-and-what-should-the-first-90-days-look-like",
    verdict: "final-verdict-which-data-analytics-course-in-bangalore-should-you-choose",
};
const id = (x) => `#${x}`;
export const COMPARE_DA_BANGALORE = {
    slug: "best-data-analytics-course-in-bangalore",
    leads: LEADS.da(10),
    // the quoted job title keeps a plain hyphen rather than the colon the dash pass would give it
    // and the forum line keeps its meaning without the word "free"
    swaps: [
        ["\"Manager – Growth (Analytics)\"", "\"Manager - Growth (Analytics)\""],
        ["say that free videos teach the tools", "say that no-cost videos teach the tools"],
    ],
    // the overview below carries the quick answer's picks (Learnbay, IIM Bangalore) and its fresher pick (AnalytixLabs)
    remove: [{ type: "callout", nth: 0 }],
    inserts: [
        {
            at: { after: { text: "This blog will walk you through", type: "p" } },
            blocks: [
                {
                    type: "overview",
                    title: "Honest Overview",
                    sub: "Our Bengaluru findings at a glance, ahead of the ten reviews.",
                    featured: {
                        need: "Our pick for GCC and product analyst roles",
                        name: "Learnbay Data Analytics & Business Analytics with GenAI",
                        why: "It opens with prompt engineering, RAG and agent workflows, then teaches the full analyst toolkit and A/B testing in live classes.",
                        href: id(R.learnbay),
                        facts: ["AI first, then Excel, SQL, Power BI and Tableau", "Statistics through A/B testing", "Optional project sessions in BTM Layout"],
                        logos: [PARTNER_LOGOS.ibm, PARTNER_LOGOS.microsoft, PARTNER_LOGOS.iitPatna],
                        cta: "Book Live Demo Session",
                    },
                    picks: [
                        { need: "IIM certificate", name: "IIM Bangalore BAAI", why: "A year of Python and machine learning for senior managers.", href: id(R.iimb) },
                        { need: "Classroom for freshers", name: "AnalytixLabs", why: "Weekday classes at HSR Layout with a strong statistics and AI layer.", href: id(R.analytixlabs) },
                    ],
                    found: [
                        "SQL is named in 84% of 81 live Bengaluru analyst posts, and Excel in only 28%.",
                        "27% of those posts ask for GenAI skills in the role itself.",
                        "The Outer Ring Road holds 44% of the city's Grade A office space, where most analyst employers sit.",
                    ],
                    foot: `Based in Bengaluru? See fees, batch timings and the BTM Layout sessions on the page for the ${ln(CITY, "data analytics course in Bangalore")}.`,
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
                    title: "What could analytics pay you in Bengaluru?",
                    stats: [
                        { value: "₹16.9 LPA", label: "Median total pay for Bengaluru data analysts" },
                        { value: "₹35.1 LPA", label: "Median for senior analysts in the city" },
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
                        ["2. AnalytixLabs", R.analytixlabs],
                        ["3. Simplilearn", R.simplilearn],
                        ["4. ExcelR", R.excelr],
                        ["5. Intellipaat", R.intellipaat],
                        ["6. Imarticus", R.imarticus],
                        ["7. upGrad", R.upgrad],
                        ["8. IIM Bangalore", R.iimb],
                        ["9. 360DigiTMG", R.digitmg],
                        ["10. DataMites", R.datamites],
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
                        "Prompt engineering, RAG, agents and automation come first, so the analyst tools are learned with AI help.",
                        "Statistics runs up to hypothesis and A/B tests, which two in three Bengaluru product analyst posts ask for.",
                        "All ten skill areas are full modules here, and each one ends in a build.",
                        "It is the only program in the best-value zone, at a mid cost band.",
                        "Classes are 100% live, with optional project sessions at the BTM Layout head office.",
                    ],
                },
            ],
        },
        {
            // after the "Data Science & GenAI Master Program suits..." line, so the card does not sit against the brochure card
            at: { after: { text: "suits learners who want machine learning better", type: "p", in: R.learnbay } },
            blocks: [
                {
                    type: "cityCta",
                    title: "Learning from Bengaluru?",
                    text: "The Bangalore page has this program's fees, EMI options and batch timings, and the project sessions at BTM Layout.",
                    points: ["100% live, instructor-led", "Optional project sessions in BTM Layout", "Fees and EMI options"],
                    href: CITY,
                    cta: "See Bangalore fees & batches",
                },
            ],
        },
        {
            at: { before: { heading: R.excelr } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "compare",
                    title: "Stuck between two or three of these?",
                    text: "Share your shortlist and a Learnbay counsellor compares each option with our program: modules, live hours, projects, fees and career terms.",
                    points: ["Program against program", "Fees and EMI side by side", "A plain view on fit"],
                    cta: "Compare My Shortlist",
                },
            ],
        },
        {
            at: { before: { heading: R.upgrad } },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Which program matches what you already know?",
                    text: "Find your skill gap against these Bengaluru syllabi with a short online test.",
                    cta: "Check Your Skill Gap",
                    formLocation: "blog_review_skillgap",
                },
            ],
        },
        {
            at: { before: { heading: R.datamites } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "emi",
                    title: "Working out what each option costs?",
                    text: "Learnbay's Data Analytics & Business Analytics with GenAI program is priced at ₹1,20,000 + 18% GST, and no-cost EMI is available. Ask for your exact plan on a call.",
                    points: ["No-cost EMI", "Plans over 6, 9 or 12 months", "Fee breakdown on one call"],
                    cta: "Get My EMI Plan",
                },
            ],
        },
        {
            at: { endOf: H.skills },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Where do you stand on AI, SQL and A/B testing?",
                    text: "See which of the ten skill areas you still need, with a quick online test.",
                    cta: "Check Your Skill Gap",
                },
            ],
        },
        {
            at: { after: { type: "stats", in: H.pay } },
            blocks: [
                {
                    type: "demoCta",
                    title: "Aiming for a GCC or product analyst salary?",
                    text: "See the SQL, Power BI, A/B testing and AI modules taught live in a demo session.",
                    cta: "Book Live Demo Session",
                },
            ],
        },
    ],
    topPick: { secondary: { label: "See Bangalore Fees & Batches", href: CITY }, rating: "4.7 on Google · 2,604 reviews" },
    retitle: {
        [H.value]: "Which Bangalore Analytics Program Gives the Most Readiness for the Cost?",
        [H.placement]: "Which of These Bangalore Programs Has the Best Placement Support?",
        [H.choose]: "How to Compare Bangalore Analytics Programs: 6 Checks",
        [H.verdict]: "Final Verdict: Which of the 10 Bangalore Programs Should You Choose?",
    },
    toc: {
        [H.market]: "Why Bengaluru",
        [H.jobs]: "Jobs and employers",
        [H.demand]: "Skills wanted",
        [H.roles]: "Pick a role",
        [H.where]: "Offices and classrooms",
        [H.best]: "The top 10",
        [H.value]: "Readiness vs cost",
        [R.section]: "Program reviews",
        [H.learners]: "What learners say",
        [H.placement]: "Career support",
        [H.choose]: "6 checks",
        [H.skills]: "Syllabus grid",
        [H.pay]: "Pay",
        [H.switch]: "First 90 days",
        [H.verdict]: "Verdict",
    },
    faqQuestions: {
        "Which data analyst course in Bangalore gives placement support?": "Which of these Bangalore programs gives placement support?",
        "Is an offline data analyst course in Bangalore worth the commute?": "Is learning data analytics offline in Bangalore worth the commute?",
    },
    factLinks: {
        "programs ranked": H.best,
        "metro data analyst posts": H.market,
        "median pay": H.pay,
        "formats, classroom, live online and hybrid": H.where,
    },
    jump: [
        { label: "Reviews", href: id(R.section) },
        { label: "Roles", href: id(H.roles) },
        { label: "Skills", href: id(H.skills) },
        { label: "Pay", href: id(H.pay) },
    ],
    disclosure: "Disclosure: Learnbay runs the #1 program. Each review, including ours, rests on the provider's published syllabus and course page.",
    links: [
        {
            section: H.market,
            html: `Weighing a move to Pune instead? Compare the ${ln(PAGES.blogs.da.pune.href, "best data analyst courses in Pune")}.`,
        },
        {
            section: H.demand,
            html: `If you would rather build the AI tools than use them, see the ${ln(PAGES.blogs.ai.bangalore.href, "best AI courses in Bangalore")}.`,
        },
        {
            section: H.where,
            html: `No time for a cross-city commute at all? The ${ln(PAGES.programs.daCert.href, "Data Analytics Certification Course")} is another option to check.`,
        },
        {
            section: H.pay,
            html: `Curious about the engineering roles that ship AI to clients? Compare the ${ln(FDE_BLOG, "best forward deployed engineer courses in Bangalore")}.`,
        },
        {
            section: H.switch,
            html: `Planning a later move into machine learning? Start with the ${ln(PAGES.city.ds("bangalore"), "data science course in Bangalore")} or the ${ln(PAGES.city.ml("bangalore"), "machine learning course in Bangalore")}.`,
        },
    ],
    panel: {
        type: "linkPanel",
        label: "More guides and courses",
        rows: [
            { title: "Data analytics comparisons", items: [PAGES.blogs.da.pune, PAGES.blogs.da.india] },
            {
                title: "More comparisons in Bangalore",
                items: [PAGES.blogs.ai.bangalore, { label: "Best FDE Courses in Bangalore", href: FDE_BLOG }],
            },
            {
                title: "Courses in Bangalore",
                items: [
                    { label: "AI Course in Bangalore", href: PAGES.city.ai("bangalore") },
                    { label: "Data Science Course in Bangalore", href: PAGES.city.ds("bangalore") },
                    { label: "Machine Learning Course in Bangalore", href: PAGES.city.ml("bangalore") },
                    { label: "Business Analytics Course in Bangalore", href: PAGES.city.ba("bangalore") },
                    { label: "Forward Deployed Engineer Course in Bangalore", href: "/artificial-intelligence/forward-deployed-engineer-course-in-bangalore" },
                ],
            },
            { title: "Programs", items: [PAGES.programs.daGenai, PAGES.programs.daCert, PAGES.programs.baCert, PAGES.programs.dsMaster] },
        ],
    },
};
