import { ln } from "./blog-interlinks";
import { LEADS, PAGES, PARTNER_LOGOS } from "./comparison-blog-kit";
/**
 * /blogs/best-data-science-course-in-india in the redesigned template (client, 4 Dec 2026). The published copy
 * stays; every line in the new blocks comes from the article itself (its quick answers, #1 pick, Learnbay review,
 * ratings table, project counts and salary section), except the fee on the EMI card, which is the program page's own
 * (₹1,59,000 + 18% GST, No Cost EMI). India-wide, so the city card and the #1 pick's link go to the main program
 * page. The India course page (/datascience/data-science-course-training-in-india) owns "data science course in
 * India"; two headings and one FAQ question that repeated it now read as comparisons.
 */
const PROGRAM = PAGES.programs.dsMaster.href;
const R = {
    section: "how-do-the-top-10-data-science-programs-compare-in-detail",
    learnbay: "1-learnbay-with-iit-patna-and-ibm-data-science--genai-master-program",
    iitm: "2-iit-madras-bs-degree-in-data-science-and-applications",
    upgrad: "3-upgrad-with-iiit-bangalore-executive-diploma-in-data-science--ai",
    scaler: "4-scaler-modern-data-science-and-ml-with-specialisation-in-ai",
    bits: "5-bits-pilani-wilp-mtech-data-science--engineering",
    intellipaat: "6-intellipaat-with-ihub-divyasampark-iit-roorkee-executive-post-graduate-certification-in-data-science--ai",
    greatLearning: "7-great-learning-with-ut-austin-mccombs-pg-program-in-data-science-with-generative-ai",
    emeritus: "8-emeritus-with-iim-kozhikode-professional-certificate-programme-in-data-science-and-ai-for-business",
    analytixlabs: "9-analytixlabs-with-nasscom-futureskills-prime-data-science-360",
    coursera: "10-coursera-with-ibm-ibm-data-science-professional-certificate",
};
const H = {
    role: "what-does-a-data-scientist-do-in-2027-and-which-skills-matter-most",
    paths: "data-science-vs-ai-vs-machine-learning-which-career-path-fits-you",
    academic: "are-iit-iim-and-iisc-backed-programs-better-than-industry-programs",
    cities: "where-are-data-science-jobs-in-india-and-which-city-should-you-study-in",
    format: "online-hybrid-or-classroom-which-data-science-format-works-best-in-india",
    best: "what-is-the-best-data-science-course-in-india-in-2027",
    value: "which-data-science-course-gives-the-most-job-readiness-for-the-cost",
    learners: "what-do-learners-say-about-these-programs",
    choose: "how-to-choose-a-data-science-course-in-india-6-criteria",
    skills: "which-skills-does-each-program-actually-teach",
    pay: "how-much-can-a-data-scientist-earn-in-india-in-2027",
    switch: "who-can-switch-to-data-science-in-india-and-what-does-a-90-day-plan-look-like",
    verdict: "final-verdict-which-data-science-course-in-india-should-you-pick",
};
const id = (x) => `#${x}`;
export const COMPARE_DS_INDIA = {
    slug: "best-data-science-course-in-india",
    leads: LEADS.ds(10),
    // two dashes on one line would both turn into colons
    swaps: [
        [
            "<strong>Also on the radar</strong> – these near misses did not make the main list –",
            "<strong>Also on the radar</strong> (these near misses did not make the main list):",
        ],
    ],
    // the overview below carries the quick answer's picks (Learnbay, IIT Madras, Scaler)
    remove: [{ type: "callout", nth: 0 }],
    inserts: [
        {
            at: { after: { text: "This blog will walk you through", type: "p" } },
            blocks: [
                {
                    type: "overview",
                    title: "Honest Overview",
                    sub: "Our short read on ten national programs, ahead of the detail.",
                    featured: {
                        need: "Best for live depth while you work",
                        name: "Learnbay Data Science & GenAI Master Program",
                        why: "It ranks first here for live teaching and project volume, and teaches GenAI, agentic AI and MLOps as full modules.",
                        href: id(R.learnbay),
                        facts: ["13 months, 100% live", "170+ project hours, 32+ capstone hours", "Any 2 of 7 domain electives"],
                        logos: [PARTNER_LOGOS.ibm, PARTNER_LOGOS.microsoft, PARTNER_LOGOS.iitPatna],
                        cta: "Book Live Demo Session",
                    },
                    picks: [
                        { need: "University degree at your own pace", name: "IIT Madras", why: "A BS degree in Data Science and Applications, with up to 8 years to finish.", href: id(R.iitm) },
                        { need: "Long live track", name: "Scaler", why: "Three live classes a week, with 50+ projects and case studies.", href: id(R.scaler) },
                    ],
                    found: [
                        "Three programs publish 50 or more projects; five publish 10 or fewer.",
                        "Only three of the 10 teach MLOps as a core module.",
                        "An IIT or IIM name does not promise live teaching: two academic picks here run mostly on recorded video.",
                    ],
                    foot: `Ready for a closer look? The ${ln(PROGRAM, "Data Science &amp; GenAI Master Program")} page has the fees, batches and all 11 modules.`,
                },
                { type: "mobileCover", src: "", alt: "" },
            ],
        },
        {
            at: { endOf: H.role },
            blocks: [
                {
                    type: "roiForm",
                    eyebrow: "Data Science · Salary & ROI",
                    title: "What does data science pay in India right now?",
                    stats: [
                        { value: "₹29.9 LPA", label: "Median total pay at product firms, GCCs and MNCs" },
                        { value: "₹62 LPA", label: "Total pay for the top 10% in India" },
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
                        ["2. IIT Madras", R.iitm],
                        ["3. upGrad + IIIT Bangalore", R.upgrad],
                        ["4. Scaler", R.scaler],
                        ["5. BITS Pilani WILP", R.bits],
                        ["6. Intellipaat", R.intellipaat],
                        ["7. Great Learning", R.greatLearning],
                        ["8. Emeritus + IIM-K", R.emeritus],
                        ["9. AnalytixLabs", R.analytixlabs],
                        ["10. Coursera + IBM", R.coursera],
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
                        "Thirteen months of live classes across 11 modules, after a 3-day induction.",
                        "170+ hours of industrial projects and 32+ hours of capstone, with briefs like GenAI credit underwriting.",
                        "The only program on this list that teaches all eight skill areas as full core modules.",
                        "Highest on job readiness in the chart while staying in the mid cost band.",
                        "IBM, Microsoft and IIT Patna certifications, plus AI Co-Lab work with real AI startups.",
                    ],
                },
            ],
        },
        {
            // inside the Learnbay review, before its verdict: the review ends with the brochure card, so the program card
            // does not go straight after it
            at: { after: { text: "What you can show at the end.", type: "p", in: R.learnbay } },
            blocks: [
                {
                    type: "cityCta",
                    title: "Learning from any Indian city?",
                    text: "The program page has the full fee, EMI options and every module.",
                    points: ["100% live online", "Weekday or weekend batches", "Live demo session"],
                    href: PROGRAM,
                    cta: "See fees, modules & batches",
                },
            ],
        },
        {
            at: { before: { heading: R.scaler } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "compare",
                    title: "Stuck between a degree and a live program?",
                    text: "Share the programs you are weighing. A counsellor lines them up against Learnbay on syllabus, projects, fees and career support.",
                    points: ["Side-by-side syllabus check", "Fees and EMI compared", "About 15 minutes"],
                    cta: "Compare My Shortlist",
                },
            ],
        },
        {
            at: { before: { heading: R.greatLearning } },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Which of these ten matches your skills today?",
                    text: "Find your gaps against these syllabi with a short online test that takes 10 minutes.",
                    cta: "Check Your Skill Gap",
                    formLocation: "blog_review_skillgap",
                },
            ],
        },
        {
            at: { before: { heading: R.coursera } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "emi",
                    title: "Want the fee broken down before you decide?",
                    text: "The Data Science & GenAI Master Program from Learnbay is ₹1,59,000 + 18% GST, and No Cost EMI is available. One call gets you the exact fee and a monthly plan.",
                    points: ["No Cost EMI", "Exact fee with GST", "Monthly plan on one call"],
                    cta: "Get My EMI Plan",
                },
            ],
        },
        {
            at: { endOf: H.skills },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "How many of the eight skill areas do you have?",
                    text: "A 10-minute online test checks you against Python, machine learning, GenAI, MLOps and the rest.",
                    cta: "Check Your Skill Gap",
                },
            ],
        },
        {
            at: { after: { type: "stats", in: H.pay } },
            blocks: [
                {
                    type: "demoCta",
                    title: "Planning your climb up this pay ladder?",
                    text: "In a live demo session, watch the GenAI and deployment modules of the Data Science & GenAI Master Program at work.",
                    cta: "Book Live Demo Session",
                },
            ],
        },
    ],
    topPick: { secondary: { label: "See Program Fees & Modules", href: PROGRAM }, rating: "4.7 on Google · 2,604 reviews" },
    retitle: {
        [H.choose]: "How to Compare Data Science Programs Across India: 6 Criteria",
        [H.verdict]: "Final Verdict: Which of These 10 Data Science Programs Is Right for You?",
    },
    toc: {
        [H.role]: "Skills that matter",
        [H.paths]: "DS vs AI vs ML",
        [H.academic]: "IIT vs industry",
        [H.cities]: "Jobs by city",
        [H.format]: "Learning formats",
        [H.best]: "Top 10 ranked",
        [H.value]: "Value for cost",
        [R.section]: "The 10 reviews",
        [H.learners]: "Learner ratings",
        [H.choose]: "6 criteria",
        [H.skills]: "Skills by program",
        [H.pay]: "Salaries",
        [H.switch]: "90-day plan",
        [H.verdict]: "Final verdict",
    },
    faqQuestions: {
        "Is an online data science course in India as good as a classroom one?": "Are online data science programs in India as good as classroom ones?",
    },
    factLinks: {
        "programs compared": H.best,
        "median total pay": H.pay,
        "formats, online, hybrid and campus": H.format,
    },
    jump: [
        { label: "Reviews", href: id(R.section) },
        { label: "Value", href: id(H.value) },
        { label: "Skills", href: id(H.skills) },
        { label: "Salaries", href: id(H.pay) },
    ],
    disclosure: "Disclosure: Learnbay runs the #1 program. All ten, ours among them, are judged on what each provider publishes.",
    links: [
        {
            section: H.paths,
            html: `Leaning towards AI engineering? Compare the ${ln(PAGES.blogs.ai.india.href, "best AI courses in India")} or see the ${ln(PAGES.programs.genaiMaster.href, "GenAI and Agentic AI Master Program")}.`,
        },
        {
            section: H.cities,
            html: `Based in Chennai or Mumbai? See the ${ln(PAGES.city.ds("chennai"), "data science course in Chennai")} or the ${ln(PAGES.city.ds("mumbai"), "data science course in Mumbai")}.`,
        },
        {
            section: H.skills,
            html: `If dashboards and reporting appeal more than models, read about the ${ln(PAGES.blogs.da.india.href, "best data analytics courses in India")}.`,
        },
        {
            section: H.switch,
            html: `Already writing code for a living? The ${ln(PAGES.blogs.fde.india.href, "best forward deployed engineer courses in India")} are another way into AI work.`,
        },
    ],
    panel: {
        type: "linkPanel",
        label: "More guides and courses",
        rows: [
            { title: "Data science comparisons by city", items: [PAGES.blogs.ds.pune, PAGES.blogs.ds.hyderabad] },
            { title: "More India comparisons", items: [PAGES.blogs.da.india, PAGES.blogs.ai.india, PAGES.blogs.fde.india] },
            {
                title: "Data science courses by city",
                items: [
                    { label: "Data Science Course in Bangalore", href: PAGES.city.ds("bangalore") },
                    { label: "Data Science Course in Pune", href: PAGES.city.ds("pune") },
                    { label: "Data Science Course in Hyderabad", href: PAGES.city.ds("hyderabad") },
                    { label: "Data Science Course in Delhi", href: PAGES.city.ds("delhi") },
                    { label: "Data Science Course in Chennai", href: PAGES.city.ds("chennai") },
                    { label: "Data Science Course in Mumbai", href: PAGES.city.ds("mumbai") },
                ],
            },
            { title: "Programs", items: [PAGES.programs.dsMaster, PAGES.programs.dsProgram, PAGES.programs.daGenai, PAGES.programs.genaiMaster] },
        ],
    },
};
