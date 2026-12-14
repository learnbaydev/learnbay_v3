import { ln } from "./blog-interlinks";
import { LEADS, PAGES, PARTNER_LOGOS } from "./comparison-blog-kit";
/**
 * /blogs/best-ai-courses-in-pune in the redesigned template (client, 4 Dec 2026). The published copy stays; every
 * line in the new blocks comes from the article itself (its quick answers, #1 pick, Learnbay review, ratings table,
 * syllabus and fee findings and salary section), except the EMI card's fee, which is the program page's own
 * (₹1,59,000 + 18% GST, no-cost EMI over 6, 9 or 12 months). The city page owns "AI course in Pune"; the headings
 * and FAQ questions that repeated it now read as comparisons.
 */
const CITY = PAGES.city.ai("pune");
const R = {
    section: "the-10-best-ai-courses-in-pune-reviewed",
    learnbay: "1-learnbay--ibm--iit-patna-genai-and-agentic-ai-master-program",
    upgrad: "2-upgrad--iiit-bangalore-executive-diploma-in-machine-learning-and-ai",
    iisc: "3-iisc-cce--talentsprint-advanced-certification-in-agentic-and-generative-ai",
    excelr: "4-excelr-gen-ai-and-agentic-ai-course-in-pune",
    simplilearn: "5-simplilearn--eict-academy-iit-kanpur-professional-certificate-course-in-genai-and-ml",
    bia: "6-boston-institute-of-analytics-data-science-and-ai-genai-and-agentic-ai-integrated",
    cdac: "7-c-dac-acts-pune-pg-certificate-programme-in-ai-formerly-pg-dai",
    seven: "8-sevenmentor-agentic-ai-course-in-pune",
    datamites: "9-datamites--iabac--nasscom-futureskills-artificial-intelligence-engineer-course",
    imarticus: "10-imarticus-learning--nsdc-skill-india-pg-program-in-data-science-and-analytics-with-genai",
};
const H = {
    intro: "best-ai-courses-in-pune-in-2026-what-the-syllabus-actually-says",
    scenario: "pick-your-scenario-first",
    market: "why-is-punes-ai-job-market-different-in-2026",
    skillShift: "the-skill-shift-every-pune-learner-should-know",
    trends: "which-ai-developments-should-learners-track-in-2026-and-beyond",
    good: "what-should-a-good-ai-course-in-pune-offer",
    top10: "top-10-ai-courses-in-pune-2026-side-by-side-comparison",
    syllabus: "syllabus-depth-which-ai-course-in-pune-teaches-the-2026-stack",
    production: "production-depth-who-teaches-you-to-run-ai-in-production",
    fees: "ai-course-fees-in-pune-2026",
    placement: "ai-courses-in-pune-with-placement-support",
    genai: "generative-ai-vs-agentic-ai-vs-aiml-course-which-one-should-you-take",
    switch: "who-can-switch-to-ai-in-2026-and-what-is-the-roadmap",
    freshers: "best-ai-course-in-pune-for-freshers",
    engineers: "best-ai-course-in-pune-for-software-engineers",
    nonTech: "ai-courses-in-pune-for-non-tech-professionals",
    domains: "domain-specific-ai-careers-in-pune",
    budget: "budget-ai-courses-in-pune-what-under-50000-buys",
    reviews: "what-do-learner-reviews-say-about-ai-institutes-in-pune",
    pay: "ai-salaries-in-pune-in-2026",
    payVsIt: "ai-vs-it-salaries-at-the-same-experience-level",
    format: "online-or-classroom-which-works-better-in-pune",
    closest: "which-ai-course-is-closest-to-you-in-pune",
    roles: "which-learnbay-program-fits-your-role-in-pune",
    portfolio: "what-your-ai-portfolio-should-have-by-the-end-of-a-course",
    choose: "how-to-choose-the-right-ai-course-in-pune",
    mistakes: "seven-mistakes-pune-learners-keep-making",
    glossary: "glossary-2026-ai-terms-you-will-see-in-every-syllabus",
    video: "watch-best-ai-course-in-pune-ranked-for-2026",
    bottom: "bottom-line-which-ai-course-in-pune-should-you-pick",
};
const id = (x) => `#${x}`;
export const COMPARE_AI_PUNE = {
    slug: "best-ai-courses-in-pune",
    leads: LEADS.ai(10),
    // the video line read "I Ranked Them All, Top 5 ..." after the generic dash pass
    swaps: [["I Ranked Them All – Top 5 and Who Each Is NOT For (2026)", "I Ranked Them All: Top 5 and Who Each Is NOT For (2026)"]],
    // the overview below carries the quick answer's picks (Learnbay, upGrad + IIIT Bangalore, IISc + TalentSprint)
    remove: [{ type: "callout", nth: 0 }],
    inserts: [
        {
            at: { after: { text: "This blog will walk you through", type: "p" } },
            blocks: [
                {
                    type: "overview",
                    title: "Honest Overview",
                    sub: "What we learned from ten Pune module lists, in brief.",
                    featured: {
                        need: "Best overall for working professionals",
                        name: "Learnbay GenAI and Agentic AI Master Program",
                        why: "ML foundations, GenAI, agents and LLMOps in a single live program, with capstone work and interview prep at a Viman Nagar project lab.",
                        href: id(R.learnbay),
                        facts: ["300+ live hours across 9 months", "4.7 on Google at the Pune centre", "IBM, Microsoft and IIT Patna certified"],
                        logos: [PARTNER_LOGOS.ibm, PARTNER_LOGOS.microsoft, PARTNER_LOGOS.iitPatna],
                        cta: "Book Live Demo Session",
                    },
                    picks: [
                        { need: "Long diploma format", name: "upGrad + IIIT Bangalore", why: "A 12-month, WES-recognised diploma, mostly recorded.", href: id(R.upgrad) },
                        { need: "Research depth on agents", name: "IISc + TalentSprint", why: "Suits engineers who already know ML.", href: id(R.iisc) },
                    ],
                    found: [
                        "Learnbay is the only Pune syllabus that teaches A2A as a topic; IISc shows it only in a tools image.",
                        "DataMites and Imarticus, two popular classroom picks for freshers, teach classical ML but no AI agents.",
                        "C-DAC, DataMites and Simplilearn cost close to Learnbay, yet cover between 1 and 4 of the 2026 skills.",
                    ],
                    foot: `Studying from Pune? The page for the ${ln(CITY, "AI course in Pune")} has the fee, EMI options and next batches.`,
                },
                { type: "mobileCover", src: "", alt: "" },
            ],
        },
        {
            at: { endOf: H.market },
            blocks: [
                {
                    type: "roiForm",
                    eyebrow: "Pune · Salary & ROI",
                    title: "Where could an AI role take your pay in Pune?",
                    stats: [
                        { value: "₹22-35 LPA", label: "Mid-level prompt engineering and agent orchestration roles" },
                        { value: "₹8.5 LPA", label: "Average base pay reported by AI Engineers in Pune" },
                    ],
                    source: { text: "TeamLease Digital (FY2025-26), Glassdoor", href: id(H.pay) },
                },
            ],
        },
        {
            // end of the syllabus table's own part, before the production H3 (that section ends on the report card)
            at: { before: { heading: H.production } },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Which parts of the 2027 stack are you missing?",
                    text: "A short online test maps your skills against the topics in this table, in about 10 minutes.",
                    cta: "Check Your Skill Gap",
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
                        ["2. upGrad + IIIT Bangalore", R.upgrad],
                        ["3. IISc + TalentSprint", R.iisc],
                        ["4. ExcelR", R.excelr],
                        ["5. Simplilearn + IIT Kanpur", R.simplilearn],
                        ["6. Boston Institute", R.bia],
                        ["7. C-DAC ACTS Pune", R.cdac],
                        ["8. SevenMentor", R.seven],
                        ["9. DataMites", R.datamites],
                        ["10. Imarticus", R.imarticus],
                    ].map(([label, h]) => ({ label, href: id(h) })),
                },
            ],
        },
        {
            at: { after: { text: "learnbay.co/genai-and-agentic-ai-master-program", type: "p", in: R.learnbay } },
            blocks: [
                {
                    type: "takeaways",
                    title: "Why Learnbay ranks #1",
                    items: [
                        "The only Pune syllabus that teaches A2A as a topic, next to MCP and full ML foundations.",
                        "RAG, fine-tuning, AI agents and LLMOps each sit in named modules, a mix only ExcelR also covers in Pune.",
                        "Capstone work and interview preparation can move to the Viman Nagar project lab in hybrid mode.",
                        "AI Co-Lab startup problems, a Bring Your Own Project option and a 3-year flexible subscription.",
                        "Rated 4.7 on Google at the Pune centre across 169 reviews.",
                    ],
                },
            ],
        },
        {
            at: { before: { heading: R.upgrad } },
            blocks: [
                {
                    type: "cityCta",
                    title: "Based in Pune?",
                    text: "The Pune page lists this program's fee, EMI options and upcoming batches.",
                    points: ["Live online classes, capstones at Viman Nagar", "Weekday or weekend batches", "Live demo session"],
                    href: CITY,
                    cta: "Check Pune fees & demo",
                },
            ],
        },
        {
            at: { before: { heading: R.excelr } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "compare",
                    title: "Comparing a diploma, IISc and a live track?",
                    text: "A counsellor lines up your shortlist against Learnbay in one call, covering modules, lab access, fees and career support.",
                    points: ["Line-by-line module check", "Fee and EMI side by side", "Around 15 minutes"],
                    cta: "Compare My Shortlist",
                },
            ],
        },
        {
            at: { before: { heading: R.cdac } },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Still unsure which Pune program suits you?",
                    text: "Take a short online test and see which of these Pune syllabi your current skills already match.",
                    cta: "Check Your Skill Gap",
                    formLocation: "blog_review_skillgap",
                },
            ],
        },
        {
            at: { before: { heading: R.imarticus } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "emi",
                    title: "Is cost narrowing your Pune list?",
                    text: "The GenAI and Agentic AI Master Program is ₹1,59,000 + 18% GST, and you can split it into no-cost EMI instalments. A counsellor shares the plan that fits your budget.",
                    points: ["No-cost EMI on 6, 9 or 12 months", "Every fee item listed", "Quick call"],
                    cta: "Get My EMI Plan",
                },
            ],
        },
        {
            at: { endOf: H.pay },
            blocks: [
                {
                    type: "demoCta",
                    title: "Want a shot at these Pune AI salaries?",
                    text: "Join a live demo of the GenAI and Agentic AI Master Program and see which modules lead to these roles.",
                    cta: "Book Live Demo Session",
                },
            ],
        },
    ],
    topPick: { secondary: { label: "See Pune Fees & EMI", href: CITY }, rating: "4.7 on Google · 169 reviews" },
    retitle: {
        [H.good]: "Seven Checks to Compare Any Pune AI Program",
        [H.syllabus]: "Syllabus Depth: Which of These Pune Programs Covers the 2027 Stack?",
        [H.fees]: "Pune AI Course Fees Compared (2027)",
        [H.placement]: "Which Pune Programs Offer Placement Support, and What It Covers",
        [H.nonTech]: "Pune AI Programs Compared for Non-Tech Professionals",
        [H.budget]: "Budget Options Compared: What Under ₹50,000 Buys in Pune",
        [H.reviews]: "What Learners Say About Each of the 10 Pune Programs",
        [H.choose]: "Choosing Between Pune AI Programs: Run These 10 Checks",
        [H.bottom]: "Bottom Line: Which of the 10 Pune Programs Is Right for You?",
    },
    toc: {
        [H.intro]: "Why this guide",
        [H.scenario]: "Your scenario",
        [H.market]: "Pune job market",
        [H.trends]: "AI trends",
        [H.good]: "7 checks",
        [H.top10]: "Top 10 compared",
        [H.syllabus]: "Syllabus depth",
        [R.section]: "The 10 reviews",
        [H.fees]: "Fees",
        [H.placement]: "Placement",
        [H.genai]: "GenAI vs Agentic AI",
        [H.switch]: "Switch roadmap",
        [H.freshers]: "For freshers",
        [H.engineers]: "For engineers",
        [H.nonTech]: "For non-tech roles",
        [H.domains]: "Domain careers",
        [H.budget]: "Under ₹50,000",
        [H.reviews]: "Learner reviews",
        [H.pay]: "Salaries",
        [H.format]: "Online or classroom",
        [H.closest]: "Centres near you",
        [H.roles]: "Learnbay by role",
        [H.portfolio]: "Your portfolio",
        [H.choose]: "How to choose",
        [H.mistakes]: "Mistakes to avoid",
        [H.glossary]: "Glossary",
        [H.video]: "Video",
        [H.bottom]: "Bottom line",
    },
    faqQuestions: {
        "What is the fee for AI courses in Pune?": "What do the AI programs compared here cost in Pune?",
        "Which AI course in Pune offers placement support?": "Which of the 10 Pune programs offer placement support?",
        "Is there an AI course in Pune with a job guarantee?": "Does any program on this Pune list guarantee a job?",
        "Which AI course in Pune is best for software developers in Hinjewadi or Kharadi?": "Which Pune program here suits software developers in Hinjewadi or Kharadi?",
        "Should I choose an online or classroom AI course in Pune?": "Online or classroom: which format of these Pune programs should I choose?",
        "How much can I earn after an AI course in Pune?": "What can I earn in Pune after completing one of these programs?",
        "Can I do an AI course in Pune while working full-time?": "Can I study one of these Pune programs alongside a full-time job?",
        "How do I check if an AI course in Pune is genuine?": "How can I verify whether a Pune AI program is genuine before paying?",
    },
    factLinks: {
        "courses compared": H.top10,
        "of India’s AI jobs are in Pune": H.market,
        "GCCs operating in Pune": H.market,
    },
    jump: [
        { label: "Reviews", href: id(R.section) },
        { label: "Syllabus", href: id(H.syllabus) },
        { label: "Fees", href: id(H.fees) },
        { label: "Salaries", href: id(H.pay) },
    ],
    disclosure: "Disclosure: the #1 program on this list is Learnbay's own. We read all ten syllabi, ours too, from each provider's published pages.",
    links: [
        {
            section: H.skillShift,
            html: `Curious how AI is reshaping work beyond tech teams? Read about the ${ln("/blogs/impact-of-ai-on-indias-job-market", "impact of AI on India's job market")}.`,
        },
        {
            section: H.genai,
            html: `For a national view of programs in both tracks, see our ${ln(PAGES.blogs.ai.genai.href, "generative AI and agentic AI courses comparison")}.`,
        },
        {
            section: H.freshers,
            html: `Prefer models and analysis over building AI apps? Pune also has a ${ln(PAGES.city.ml("pune"), "machine learning course in Pune")} and a ${ln(PAGES.city.da("pune"), "data analytics course in Pune")} from Learnbay.`,
        },
        {
            section: H.engineers,
            html: `If you would like to deploy AI for clients on site, there is a separate list of the ${ln("/blogs/best-forward-deployed-engineer-courses-in-pune", "best forward deployed engineer courses in Pune")}, and fees for the ${ln("/artificial-intelligence/forward-deployed-engineer-course-in-pune", "forward deployed engineer course in Pune")} are on its page.`,
        },
        {
            section: H.domains,
            html: `Picking a sector for your capstone? Our guide to the ${ln("/blogs/best-domains-for-data-science-and-ai", "best domains for data science and AI")} walks through the options.`,
        },
        {
            section: H.payVsIt,
            html: `Pay and fees shift from city to city. For the national picture, see the ${ln(PAGES.blogs.ai.india.href, "AI course comparison across India")}.`,
        },
    ],
    panel: {
        type: "linkPanel",
        label: "More guides and courses",
        rows: [
            { title: "AI course comparisons", items: [PAGES.blogs.ai.bangalore, PAGES.blogs.ai.delhi, PAGES.blogs.ai.india, PAGES.blogs.ai.genai] },
            {
                title: "More comparisons in Pune",
                items: [PAGES.blogs.ds.pune, PAGES.blogs.da.pune, { label: "Best FDE Courses in Pune", href: "/blogs/best-forward-deployed-engineer-courses-in-pune" }],
            },
            {
                title: "Courses in Pune",
                items: [
                    { label: "Data Science Course in Pune", href: PAGES.city.ds("pune") },
                    { label: "Data Analytics Course in Pune", href: PAGES.city.da("pune") },
                    { label: "Machine Learning Course in Pune", href: PAGES.city.ml("pune") },
                    { label: "Business Analytics Course in Pune", href: PAGES.city.ba("pune") },
                    { label: "FDE Course in Pune", href: "/artificial-intelligence/forward-deployed-engineer-course-in-pune" },
                ],
            },
            { title: "Programs", items: [PAGES.programs.genaiMaster, PAGES.programs.aiEngineering, PAGES.programs.genaiProgram, PAGES.programs.sde, PAGES.programs.fde] },
        ],
    },
};
