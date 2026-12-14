import { ln } from "./blog-interlinks";
import { LEADS, PAGES, PARTNER_LOGOS } from "./comparison-blog-kit";
/**
 * /blogs/best-ai-courses-in-delhi in the redesigned template (client, 4 Dec 2026). The published copy stays; every
 * line in the new blocks comes from the article itself (its quick answers, #1 pick, Learnbay review, ratings table,
 * syllabus findings and salary section), except the EMI card's fee, which is the program page's own
 * (₹1,59,000 + 18% GST, no-cost EMI over 6, 9 or 12 months). The city page owns "AI course in Delhi"; the headings
 * and FAQ questions that repeated it now read as comparisons.
 */
const CITY = PAGES.city.ai("delhi");
const R = {
    section: "the-10-best-ai-courses-in-delhi-ncr-reviewed",
    learnbay: "1-learnbay--ibm--iit-patna-genai-and-agentic-ai-master-program",
    analytix: "2-analytixlabs--tih-iit-patna-full-stack-applied-ai-course",
    iitd: "3-iit-delhi-cep--varsity-certificate-programme-in-generative-ai",
    upgrad: "4-upgrad--iiit-bangalore-executive-diploma-in-machine-learning-and-ai",
    bia: "5-boston-institute-of-analytics-data-science-and-ai-genai-and-agentic-ai-integrated",
    simplilearn: "6-simplilearn--eict-academy-iit-kanpur-professional-certificate-course-in-genai-and-ml",
    iiitd: "7-iiit-delhi--great-learning-pg-diploma-in-computer-science-and-ai",
    imarticus: "8-imarticus-learning--kpmg-in-india--nsdc-pg-program-in-data-science-and-analytics-with-genai",
    datamites: "9-datamites--iabac-artificial-intelligence-engineer-course",
    nielit: "10-nielit-delhi-certified-ai-associate-ai-300",
};
const H = {
    scenario: "pick-your-scenario-first",
    market: "why-is-delhi-ncrs-ai-job-market-different-in-2026",
    skillShift: "the-skill-shift-every-delhi-ncr-learner-should-know",
    trends: "which-ai-developments-should-learners-track-in-2026-and-beyond",
    good: "what-should-a-good-ai-course-in-delhi-offer",
    top10: "top-10-ai-courses-in-delhi-ncr-2026-side-by-side-comparison",
    syllabus: "syllabus-depth-which-ai-course-in-delhi-teaches-the-2026-stack",
    production: "production-depth-who-teaches-you-to-run-ai-in-production",
    fees: "ai-course-fees-in-delhi-ncr-2026",
    placement: "ai-courses-in-delhi-with-placement-support",
    genai: "generative-ai-vs-agentic-ai-vs-aiml-course-which-one-should-you-take",
    switch: "who-can-switch-to-ai-in-2026-and-what-is-the-roadmap",
    freshers: "best-ai-course-in-delhi-for-freshers",
    engineers: "best-ai-course-in-delhi-for-software-engineers",
    nonTech: "ai-courses-in-delhi-for-non-tech-professionals",
    domains: "domain-specific-ai-careers-in-delhi-ncr",
    budget: "budget-ai-courses-in-delhi-ncr-what-under-50000-buys",
    reviews: "what-do-learner-reviews-say-about-ai-institutes-in-delhi-ncr",
    pay: "ai-salaries-in-delhi-ncr-in-2026",
    payVsIt: "ai-vs-it-salaries-at-the-same-experience-level",
    format: "online-or-classroom-which-works-better-in-delhi-ncr",
    closest: "which-ai-course-is-closest-to-you-in-delhi-ncr",
    roles: "which-learnbay-program-fits-your-role-in-delhi-ncr",
    portfolio: "what-your-ai-portfolio-should-have-by-the-end-of-a-course",
    choose: "how-to-choose-the-right-ai-course-in-delhi",
    mistakes: "seven-mistakes-delhi-ncr-learners-keep-making",
    glossary: "glossary-2026-ai-terms-you-will-see-in-every-syllabus",
    video: "watch-best-ai-course-in-delhi-ranked-for-2026",
    bottom: "bottom-line-which-ai-course-in-delhi-should-you-pick",
};
const id = (x) => `#${x}`;
export const COMPARE_AI_DELHI = {
    slug: "best-ai-courses-in-delhi",
    leads: LEADS.ai(10),
    // the overview below carries the quick answer's picks (Learnbay, AnalytixLabs, IIT Delhi CEP)
    remove: [{ text: "For working professionals in Delhi NCR who want Generative AI", type: "note" }],
    inserts: [
        {
            at: { after: { text: "This blog will walk you through", type: "p" } },
            blocks: [
                {
                    type: "overview",
                    title: "Honest Overview",
                    sub: "Ten Delhi NCR syllabi, read module by module. Here is the short version.",
                    featured: {
                        need: "Best fit for working professionals",
                        name: "Learnbay GenAI and Agentic AI Master Program",
                        why: "GenAI, AI agents, LLMOps and production deployment in one live track, with capstones and interview prep at a project lab in Noida.",
                        href: id(R.learnbay),
                        facts: ["9 months, weekday or weekend batches", "Hybrid project lab in Noida, Sector 3", "₹1,59,000 + 18% GST, no-cost EMI"],
                        logos: [PARTNER_LOGOS.ibm, PARTNER_LOGOS.microsoft, PARTNER_LOGOS.iitPatna],
                        cta: "Book Live Demo Session",
                    },
                    picks: [
                        { need: "Classroom in Gurugram or Noida", name: "AnalytixLabs", why: "An agent and LLM security syllabus at a lower spend.", href: id(R.analytix) },
                        { need: "IIT Delhi credential", name: "IIT Delhi CEP", why: "Sunday live classes and an optional campus immersion.", href: id(R.iitd) },
                    ],
                    found: [
                        "Only Learnbay and AnalytixLabs name RAG, fine-tuning, AI agents and LLMOps together in their module lists.",
                        "IIIT-Delhi, NIELIT and DataMites teach ML and deep learning, but no RAG, agents or GenAI applications.",
                        "IIT Delhi CEP states that it gives no placement assistance, and no course here guarantees a job.",
                    ],
                    foot: `Live in Delhi, Noida or Gurugram? Fees, EMI and batch dates are on the page for the ${ln(CITY, "AI course in Delhi")}.`,
                },
                { type: "mobileCover", src: "", alt: "" },
            ],
        },
        {
            at: { endOf: H.market },
            blocks: [
                {
                    type: "roiForm",
                    eyebrow: "AI careers · Salary & ROI",
                    title: "What could an AI role pay you in Delhi NCR?",
                    stats: [
                        { value: "+38%", label: "AI pay over traditional IT at 10+ years of experience" },
                        { value: "₹11.2 LPA", label: "Average base pay for AI Engineers in Gurgaon" },
                    ],
                    source: { text: "1 Finance Research (Jul 2026), Glassdoor (Sep 2026)", href: id(H.pay) },
                },
            ],
        },
        {
            // end of the syllabus table's own part, before the production H3 (that section ends on the report card)
            at: { before: { heading: H.production } },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "How many of these 2027 skills do you already have?",
                    text: "Measure yourself against the syllabus table above with a 10-minute online skill gap test.",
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
                        ["2. AnalytixLabs", R.analytix],
                        ["3. IIT Delhi CEP", R.iitd],
                        ["4. upGrad + IIIT Bangalore", R.upgrad],
                        ["5. Boston Institute", R.bia],
                        ["6. Simplilearn + IIT Kanpur", R.simplilearn],
                        ["7. IIIT-Delhi", R.iiitd],
                        ["8. Imarticus", R.imarticus],
                        ["9. DataMites", R.datamites],
                        ["10. NIELIT Delhi", R.nielit],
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
                        "Six modules over 9 months, from Python for GenAI through to LLMOps and production deployment.",
                        "One of only two Delhi NCR syllabi naming RAG, fine-tuning, agents and LLMOps together, and the only one adding A2A on top of full ML foundations.",
                        "A 2-week module of its own on ethics, guardrails and Responsible AI.",
                        "Capstones and interview prep can run in hybrid mode at the Noida Sector 3 project lab.",
                        "IBM, Microsoft and IIT Patna certification, rated 4.53 on Course Report and 4.69 on SwitchUp.",
                    ],
                },
            ],
        },
        {
            at: { before: { heading: R.analytix } },
            blocks: [
                {
                    type: "cityCta",
                    title: "Learning from Delhi NCR?",
                    text: "See this program's fees, no-cost EMI and batch timings on the Delhi page, with project work at the Noida Sector 3 lab.",
                    points: ["Live online theory, hybrid capstone in Noida", "Weekday or weekend batches", "Live demo session"],
                    href: CITY,
                    cta: "See Delhi fees & batches",
                },
            ],
        },
        {
            at: { before: { heading: R.upgrad } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "compare",
                    title: "Torn between an IIT brand and a live program?",
                    text: "Bring your shortlist. A counsellor sets it against Learnbay on one call: modules, projects, fees and placement terms.",
                    points: ["Side-by-side syllabus check", "Fees and EMI compared", "About 15 minutes"],
                    cta: "Compare My Shortlist",
                },
            ],
        },
        {
            at: { before: { heading: R.iiitd } },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Which of these ten suits your current skills?",
                    text: "Take a short online test and see how your skills measure up to these Delhi NCR syllabi, in about 10 minutes.",
                    cta: "Check Your Skill Gap",
                    formLocation: "blog_review_skillgap",
                },
            ],
        },
        {
            at: { before: { heading: R.nielit } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "emi",
                    title: "Weighing the fee against what you get?",
                    text: "Learnbay's GenAI and Agentic AI Master Program costs ₹1,59,000 + 18% GST, payable on no-cost EMI over 6, 9 or 12 months. Ask for your exact plan on one call.",
                    points: ["6, 9 or 12-month no-cost EMI", "Full fee breakdown", "One short call"],
                    cta: "Get My EMI Plan",
                },
            ],
        },
        {
            at: { endOf: H.pay },
            blocks: [
                {
                    type: "demoCta",
                    title: "Planning a move into these NCR pay bands?",
                    text: "Watch a live class from the GenAI and Agentic AI Master Program and see how it teaches the skills behind the AI premium.",
                    cta: "Book Live Demo Session",
                },
            ],
        },
    ],
    topPick: { secondary: { label: "See Delhi Fees & Batches", href: CITY }, rating: "4.53 on Course Report · 161 reviews" },
    retitle: {
        [H.good]: "What Separates a Strong Delhi NCR AI Program From a Weak One?",
        [H.syllabus]: "Syllabus Depth: Which of the 10 Delhi NCR Programs Teaches the 2027 Stack?",
        [H.fees]: "AI Course Fees in Delhi NCR, Compared (2027)",
        [H.placement]: "Placement Support Compared Across the 10 Delhi NCR Programs",
        [H.nonTech]: "Which Delhi NCR AI Programs Suit Non-Tech Professionals?",
        [H.budget]: "Budget AI Programs in Delhi NCR Compared: What Under ₹50,000 Buys",
        [H.reviews]: "What Do Learner Reviews Say About These 10 Delhi NCR Programs?",
        [H.choose]: "How to Compare Your Delhi NCR Shortlist: 10 Checks",
        [H.bottom]: "Bottom Line: Which Delhi NCR Program on This List Fits You?",
    },
    toc: {
        [H.scenario]: "Your scenario",
        [H.market]: "Delhi NCR jobs",
        [H.trends]: "AI trends",
        [H.good]: "7 checks",
        [H.top10]: "Top 10 compared",
        [H.syllabus]: "Syllabus depth",
        [R.section]: "The 10 reviews",
        [H.fees]: "Fees",
        [H.placement]: "Placement support",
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
        "What is the fee for AI courses in Delhi?": "How do fees compare across the 10 Delhi NCR AI programs?",
        "Which AI course in Delhi offers placement support?": "Which of these Delhi NCR programs offer placement support?",
        "Is there an AI course in Delhi with a job guarantee?": "Do any of the compared Delhi NCR programs guarantee a job?",
        "Which AI course in Delhi is best for software developers in Gurugram or Noida?": "Which of these programs is best for software developers in Gurugram or Noida?",
        "Should I choose an online or classroom AI course in Delhi?": "Should I pick an online or a classroom program from this Delhi NCR list?",
        "How much can I earn after an AI course in Delhi NCR?": "How much can I earn in Delhi NCR after finishing one of these AI programs?",
        "Can I do an AI course in Delhi while working full-time?": "Can I take one of these Delhi NCR programs while working full-time?",
        "How do I check if an AI course in Delhi is genuine?": "How do I check whether a Delhi NCR AI program on my shortlist is genuine?",
    },
    factLinks: {
        "courses compared": H.top10,
        "of India’s AI jobs are in Delhi NCR": H.market,
        "GCCs operating in Gurugram": H.market,
    },
    jump: [
        { label: "Reviews", href: id(R.section) },
        { label: "Fees", href: id(H.fees) },
        { label: "Placement", href: id(H.placement) },
        { label: "Salaries", href: id(H.pay) },
    ],
    disclosure: "Disclosure: Learnbay runs the program ranked #1 here. Every course, ours included, is described from its own published module list and course page.",
    links: [
        {
            section: H.skillShift,
            html: `To see which roles sit behind this demand, read about the ${ln("/blogs/ai-jobs-in-india", "high-value AI jobs in India")}.`,
        },
        {
            section: H.genai,
            html: `Comparing GenAI and agent programs beyond Delhi NCR? See the ${ln(PAGES.blogs.ai.genai.href, "best generative AI and agentic AI courses")}.`,
        },
        {
            section: H.freshers,
            html: `More drawn to models or dashboards than to AI apps? See the ${ln(PAGES.city.ds("delhi"), "data science course in Delhi")} or the ${ln(PAGES.city.da("delhi"), "data analytics course in Delhi")}.`,
        },
        {
            section: H.engineers,
            html: `Rather build AI on site for clients? We rank the ${ln("/blogs/best-forward-deployed-engineer-courses-in-delhi", "best forward deployed engineer courses in Delhi")} in a separate guide, and Learnbay's ${ln("/artificial-intelligence/forward-deployed-engineer-course-in-delhi", "forward deployed engineer course in Delhi")} has its own page.`,
        },
        {
            section: H.domains,
            html: `Still choosing an industry for your first AI project? Our guide to the ${ln("/blogs/best-domains-for-data-science-and-ai", "best domains for data science and AI")} covers eight of them.`,
        },
        {
            section: H.payVsIt,
            html: `For fees and pay beyond NCR, read our ${ln(PAGES.blogs.ai.india.href, "India-wide AI course comparison")}.`,
        },
    ],
    panel: {
        type: "linkPanel",
        label: "More guides and courses",
        rows: [
            { title: "AI course comparisons", items: [PAGES.blogs.ai.bangalore, PAGES.blogs.ai.pune, PAGES.blogs.ai.india, PAGES.blogs.ai.genai] },
            {
                title: "More in Delhi NCR",
                items: [
                    { label: "Best FDE Courses in Delhi NCR", href: "/blogs/best-forward-deployed-engineer-courses-in-delhi" },
                    { label: "FDE Course in Delhi", href: "/artificial-intelligence/forward-deployed-engineer-course-in-delhi" },
                ],
            },
            {
                title: "Courses in Delhi",
                items: [
                    { label: "Data Science Course in Delhi", href: PAGES.city.ds("delhi") },
                    { label: "Data Analytics Course in Delhi", href: PAGES.city.da("delhi") },
                    { label: "Machine Learning Course in Delhi", href: PAGES.city.ml("delhi") },
                    { label: "Business Analytics Course in Delhi", href: PAGES.city.ba("delhi") },
                ],
            },
            { title: "Programs", items: [PAGES.programs.genaiMaster, PAGES.programs.aiEngineering, PAGES.programs.genaiProgram, PAGES.programs.sde, PAGES.programs.fde] },
        ],
    },
};
