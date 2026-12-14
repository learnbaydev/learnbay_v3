import { ln } from "./blog-interlinks";
import { LEADS, PAGES, PARTNER_LOGOS } from "./comparison-blog-kit";
/**
 * /blogs/best-data-analytics-course-in-india in the redesigned template (client, 4 Dec 2026). The published copy
 * stays; every line in the new blocks comes from the article itself (its quick answers, #1 pick, Learnbay review,
 * ratings table and salary section), except the fee on the EMI card, which is the program page's own
 * (₹1,20,000 + 18% GST, no-cost EMI over 6, 9 or 12 months). India-wide, so the city card and the #1 pick's second
 * link go to the program page. "Data analytics course in India" is a course page's phrase; two headings and two FAQ
 * questions that repeated it now read as comparisons.
 */
const PROGRAM = PAGES.programs.daGenai.href;
const R = {
    section: "how-do-the-top-10-data-analytics-programs-compare-in-detail",
    learnbay: "1-learnbay-with-iit-patna-and-ibm-data-analytics--business-analytics-with-genai",
    intellipaat: "2-intellipaat-with-ihub-iit-roorkee-executive-post-graduate-certification-in-data-analytics",
    simplilearn: "3-simplilearn-with-microsoft-ai-powered-data-analyst-course",
    codingNinjas: "4-coding-ninjas-with-ibm-and-microsoft-data-analytics-with-genai-job-bootcamp",
    analytixlabs: "5-analytixlabs-with-tih-iit-bombay-or-iit-patna-advanced-certification-in-data-analytics-with-ai",
    emeritus: "6-emeritus-with-iim-kozhikode-applied-data-analytics-and-ai-for-managers",
    excelr: "7-excelr-ai-powered-data-analyst-course",
    ibm: "8-coursera-with-ibm-ibm-data-analyst-professional-certificate",
    google: "9-coursera-with-google-google-data-analytics-professional-certificate",
    pl300: "10-microsoft-power-bi-data-analyst-associate-pl-300",
};
const H = {
    roles: "what-does-a-data-analyst-do-and-which-analyst-roles-exist-in-india",
    tools: "which-tools-does-a-data-analyst-need-in-2027",
    dsVsDa: "data-science-vs-data-analytics-which-should-you-start-with",
    daVsBa: "data-analytics-or-business-analytics-which-course-do-you-need",
    nonTech: "can-non-tech-professionals-become-data-analysts-in-india",
    cities: "which-city-has-the-most-data-analyst-jobs-in-india",
    format: "online-hybrid-or-classroom-which-data-analytics-format-works-best",
    best: "what-is-the-best-data-analytics-course-in-india-in-2027",
    value: "which-data-analytics-course-gives-the-most-job-readiness-for-the-cost",
    learners: "what-do-learners-say-about-these-data-analytics-programs",
    placement: "which-is-the-best-data-analyst-course-with-placement-support",
    choose: "how-to-choose-a-data-analytics-course-in-india-6-criteria",
    skills: "which-skills-does-each-program-actually-teach",
    pay: "how-much-can-a-data-analyst-earn-in-india-in-2027",
    switch: "who-can-switch-to-data-analytics-in-india-and-what-does-a-90-day-plan-look-like",
    verdict: "final-verdict-which-data-analytics-course-in-india-should-you-pick",
};
const id = (x) => `#${x}`;
export const COMPARE_DA_INDIA = {
    slug: "best-data-analytics-course-in-india",
    leads: LEADS.da(10),
    // the word "free" out of the copy, meaning kept (PL-300, NIELIT and NPTEL cost nothing to study; Google's certificate is low-cost)
    swaps: [
        ["Free learning path and a proctored exam", "No-cost learning path and a proctored exam"],
        ["Free and government options:", "No-cost and government options:"],
        ["A free self-paced learning path", "A no-cost self-paced learning path"],
        ["Are free data analytics courses, such as Google's certificate", "Are low-cost or no-cost data analytics courses, such as Google's certificate"],
        ["low-cost rather than free,", "low-cost rather than no-cost,"],
        ["with free lectures and a paid exam", "with lectures at no cost and a paid exam"],
    ],
    // the overview below carries the quick answer's picks (Learnbay, Coursera with Google) and the verdict's manager pick (Emeritus)
    remove: [{ type: "callout", nth: 0 }],
    inserts: [
        {
            at: { after: { text: "This blog will walk you through", type: "p" } },
            blocks: [
                {
                    type: "overview",
                    title: "Honest Overview",
                    sub: "Ten national programs, boiled down before the detail.",
                    featured: {
                        need: "Top pick for working professionals and switchers",
                        name: "Learnbay Data Analytics & Business Analytics with GenAI",
                        why: "The only program here that teaches all ten skill areas as full modules: AI first, then the core analyst tools, over six live months.",
                        href: id(R.learnbay),
                        facts: ["6 months of live classes", "Data and business analytics together", "Optional Python track"],
                        logos: [PARTNER_LOGOS.ibm, PARTNER_LOGOS.microsoft, PARTNER_LOGOS.iitPatna],
                        cta: "Book Live Demo Session",
                    },
                    picks: [
                        { need: "Managers", name: "Emeritus with IIM Kozhikode", why: "An IIM certificate and a decision-maker's view of analytics and AI.", href: id(R.emeritus) },
                        { need: "Tight budget", name: "Coursera with Google", why: "A low-cost, widely known first credential for complete beginners.", href: id(R.google) },
                    ],
                    found: [
                        "Business analyst makes up 48% of live analyst openings on Indeed India, against 16% for data analyst.",
                        "One in seven data analyst posts already asks for GenAI, AI agents or Copilot skills.",
                        "Bengaluru carries about a third of new data analyst postings across the six biggest metros.",
                    ],
                    foot: `For fees, EMI options and the next batch, see the ${ln(PROGRAM, "Data Analytics &amp; Business Analytics with GenAI")} page.`,
                },
                { type: "mobileCover", src: "", alt: "" },
            ],
        },
        {
            at: { endOf: H.roles },
            blocks: [
                {
                    type: "roiForm",
                    eyebrow: "Data Analytics · Salary & ROI",
                    title: "Where could an analyst salary take you?",
                    stats: [
                        { value: "₹14.6 LPA", label: "Median total pay for data analysts in India" },
                        { value: "₹32.8 LPA+", label: "What the top 10% of analysts earn" },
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
                        ["2. Intellipaat", R.intellipaat],
                        ["3. Simplilearn", R.simplilearn],
                        ["4. Coding Ninjas", R.codingNinjas],
                        ["5. AnalytixLabs", R.analytixlabs],
                        ["6. Emeritus", R.emeritus],
                        ["7. ExcelR", R.excelr],
                        ["8. IBM (Coursera)", R.ibm],
                        ["9. Google (Coursera)", R.google],
                        ["10. Microsoft PL-300", R.pl300],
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
                        "Data and business analytics in one course, which matters when business analyst is the most posted title.",
                        "AI first: prompt engineering, RAG, CrewAI agents and workflows in n8n, Zapier, Make and Power Automate.",
                        "The only program here with a full module on deploying and monitoring AI tools.",
                        "Furthest right on job readiness while staying in the mid cost band.",
                        "5 expert mock interviews, and 3 guaranteed interview calls after the placement readiness test.",
                    ],
                },
            ],
        },
        {
            // after the "look at the Data Science & GenAI Master Program" line, so the card does not sit against the brochure card
            at: { after: { text: "Learners who want machine learning and predictive models should look at", type: "p", in: R.learnbay } },
            blocks: [
                {
                    type: "cityCta",
                    title: "Studying from anywhere in India?",
                    text: "Classes are 100% live, so you can join from any city. The program page has the fees, EMI options and batch dates.",
                    points: ["100% live, instructor-led classes", "An optional Python track", "IIT Patna Vishlesan I-Hub and IBM certificates"],
                    href: PROGRAM,
                    cta: "See fees & batches",
                },
            ],
        },
        {
            at: { before: { heading: R.codingNinjas } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "compare",
                    title: "Can't split your shortlist?",
                    text: "A Learnbay counsellor puts your options next to ours, module by module, with fees and career terms, and says plainly where another fits better.",
                    points: ["Side-by-side syllabus check", "Fee and EMI comparison", "A straight answer on fit"],
                    cta: "Compare My Shortlist",
                },
            ],
        },
        {
            at: { before: { heading: R.excelr } },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Unsure where your skills stand today?",
                    text: "Measure your gap against the ten programs reviewed here with a short online test.",
                    cta: "Check Your Skill Gap",
                    formLocation: "blog_review_skillgap",
                },
            ],
        },
        {
            at: { before: { heading: R.pl300 } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "emi",
                    title: "Is cost the deciding factor?",
                    text: "The Data Analytics & Business Analytics with GenAI program from Learnbay is ₹1,20,000 + 18% GST. No-cost EMI is available, and a counsellor can share the exact monthly plan.",
                    points: ["No-cost EMI", "6, 9 or 12-month options", "Your exact monthly figure"],
                    cta: "Get My EMI Plan",
                },
            ],
        },
        {
            at: { endOf: H.skills },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Missing any of the ten skill areas?",
                    text: "Check your gap across the core tools and the AI side with a short online test.",
                    cta: "Check Your Skill Gap",
                },
            ],
        },
        {
            at: { after: { type: "stats", in: H.pay } },
            blocks: [
                {
                    type: "demoCta",
                    title: "Want a shot at GCC analyst pay?",
                    text: "A live demo session shows how the program builds the SQL, BI and AI skills these employers list.",
                    cta: "Book Live Demo Session",
                },
            ],
        },
    ],
    topPick: { secondary: { label: "See Fees & Syllabus", href: PROGRAM }, rating: "4.7 on Google · 2,604 reviews" },
    retitle: {
        [H.choose]: "How to Choose Among India's Data Analytics Programs: 6 Criteria",
        [H.verdict]: "Final Verdict: Which of These 10 Analytics Programs Should You Pick?",
    },
    toc: {
        [H.roles]: "Analyst roles",
        [H.tools]: "Tools to learn",
        [H.dsVsDa]: "DS vs DA",
        [H.daVsBa]: "DA vs BA",
        [H.nonTech]: "Non-tech switch",
        [H.cities]: "Jobs by city",
        [H.format]: "Formats",
        [H.best]: "Top 10 ranked",
        [H.value]: "Best value",
        [R.section]: "In-depth reviews",
        [H.learners]: "Ratings",
        [H.placement]: "Placement help",
        [H.choose]: "How to choose",
        [H.skills]: "Skill coverage",
        [H.pay]: "Salaries",
        [H.switch]: "90-day plan",
        [H.verdict]: "Final pick",
    },
    faqQuestions: {
        "Which tools should a data analytics course in India cover?": "Which tools should a good analytics program in India cover?",
        "Which data analyst course offers placement support in India?": "Which of these analytics programs offers placement support in India?",
    },
    factLinks: {
        "programs ranked": H.best,
        "new data analyst posts in a week": H.cities,
        "median data analyst pay": H.pay,
        "formats, live online, self-paced and classroom": H.format,
    },
    jump: [
        { label: "Reviews", href: id(R.section) },
        { label: "Tools", href: id(H.tools) },
        { label: "Skills", href: id(H.skills) },
        { label: "Salaries", href: id(H.pay) },
    ],
    disclosure: "Disclosure: Learnbay runs the #1 program. The other nine are judged on the same published facts as ours: syllabus, format, projects and career terms.",
    links: [
        {
            section: H.tools,
            html: `Interested in building AI tools rather than analysing with them? Compare the ${ln(PAGES.blogs.ai.india.href, "best AI courses in India")}.`,
        },
        {
            section: H.dsVsDa,
            html: `If modelling is your goal from day one, look at the ${ln("/datascience/data-science-course-training-in-india", "data science course in India")}.`,
        },
        {
            section: H.daVsBa,
            html: `Leaning towards the business side? Look at the ${ln(PAGES.programs.baCert.href, "Business Analytics Certification Course")} too.`,
        },
        {
            section: H.cities,
            html: `Want batch and fee details for one city? See the ${ln(PAGES.city.da("hyderabad"), "data analytics course in Hyderabad")}, ${ln(PAGES.city.da("delhi"), "data analytics course in Delhi")}, ${ln(PAGES.city.da("chennai"), "data analytics course in Chennai")} or ${ln(PAGES.city.da("mumbai"), "data analytics course in Mumbai")}.`,
        },
        {
            section: H.pay,
            html: `Roles that deploy AI inside client teams are another route; compare the ${ln(PAGES.blogs.fde.india.href, "best forward deployed engineer courses in India")}.`,
        },
    ],
    panel: {
        type: "linkPanel",
        label: "More guides and courses",
        rows: [
            { title: "Data analytics comparisons", items: [PAGES.blogs.da.bangalore, PAGES.blogs.da.pune] },
            { title: "More comparisons across India", items: [PAGES.blogs.ds.india, PAGES.blogs.ai.india, PAGES.blogs.fde.india] },
            {
                title: "Data analytics courses by city",
                items: [
                    { label: "Data Analytics Course in Bangalore", href: PAGES.city.da("bangalore") },
                    { label: "Data Analytics Course in Pune", href: PAGES.city.da("pune") },
                    { label: "Data Analytics Course in Hyderabad", href: PAGES.city.da("hyderabad") },
                    { label: "Data Analytics Course in Delhi", href: PAGES.city.da("delhi") },
                    { label: "Data Analytics Course in Chennai", href: PAGES.city.da("chennai") },
                    { label: "Data Analytics Course in Mumbai", href: PAGES.city.da("mumbai") },
                ],
            },
            { title: "Programs", items: [PAGES.programs.daGenai, PAGES.programs.daCert, PAGES.programs.baCert, PAGES.programs.dsMaster] },
        ],
    },
};
