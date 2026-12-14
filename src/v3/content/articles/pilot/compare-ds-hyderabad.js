import { ln } from "./blog-interlinks";
import { LEADS, PAGES, PARTNER_LOGOS } from "./comparison-blog-kit";
/**
 * /blogs/best-data-science-course-in-hyderabad in the redesigned template (client, 4 Dec 2026). The published copy
 * stays; every line in the new blocks comes from the article itself (its quick answers, #1 pick, Learnbay review,
 * ratings table and salary section), except the fee on the EMI card, which is the program page's own
 * (₹1,59,000 + 18% GST, No Cost EMI). Learnbay's Hyderabad presence is the one the article names: capstone work at
 * the HITEC City office (HUDA Techno Enclave). The city page owns "data science course in Hyderabad"; the final
 * verdict heading and one FAQ question that repeated it now read as comparisons.
 */
const CITY = PAGES.city.ds("hyderabad");
const R = {
    section: "best-data-science-training-in-hyderabad-the-10-programs-reviewed",
    learnbay: "1-learnbay-with-iit-patna-and-ibm-data-science--genai-master-program",
    tsIiit: "2-talentsprint-with-iiit-hyderabad-pg-certification-program-in-ai-and-machine-learning",
    tsIit: "3-talentsprint-with-iit-hyderabad-professional-certification-program-in-artificial-intelligence",
    upgrad: "4-upgrad-with-iiit-bangalore-executive-diploma-in-data-science--ai",
    innomatics: "5-innomatics-advanced-data-science-with-gen-ai",
    bia: "6-boston-institute-of-analytics-data-science-and-ai-genai--agentic-ai-integrated",
    codegnan: "7-codegnan-data-science-with-agentic-ai",
    digi: "8-360digitmg-data-science-course-in-hyderabad",
    naresh: "9-nareshit-full-stack-data-science--ai",
    teks: "10-teks-academy-data-science-with-ai",
};
const H = {
    market: "why-are-hyderabads-gccs-hiring-so-many-data-scientists-in-2027",
    employers: "which-hyderabad-employers-hire-data-scientists-and-where-are-their-offices",
    pharma: "how-big-is-pharma-and-life-sciences-analytics-in-hyderabad",
    format: "which-learning-format-fits-a-hyderabad-work-week",
    best: "what-is-the-best-data-science-course-in-hyderabad-in-2027",
    value: "which-hyderabad-data-science-program-offers-the-most-job-readiness-for-the-cost",
    ratings: "how-do-learners-rate-hyderabad-data-science-institutes",
    placements: "is-there-a-best-data-science-course-in-hyderabad-with-placements",
    choose: "how-to-choose-the-best-data-science-training-institute-in-hyderabad-6-checks",
    skills: "which-hyderabad-programs-teach-genai-agents-and-mlops-in-depth",
    pay: "what-is-the-data-scientist-salary-in-hyderabad-in-2027",
    switch: "moving-into-data-science-in-hyderabad-who-fits-and-a-90-day-plan",
    verdict: "final-verdict-which-data-science-course-in-hyderabad-should-you-choose",
};
const id = (x) => `#${x}`;
export const COMPARE_DS_HYDERABAD = {
    slug: "best-data-science-course-in-hyderabad",
    leads: LEADS.ds(10),
    // the overview below carries the quick answer's picks (Learnbay, TalentSprint with IIIT Hyderabad, Innomatics)
    remove: [{ type: "callout", nth: 0 }],
    inserts: [
        {
            at: { after: { text: "This blog will walk you through", type: "p" } },
            blocks: [
                {
                    type: "overview",
                    title: "Honest Overview",
                    sub: "The short version, drawn from ten Hyderabad course pages.",
                    featured: {
                        need: "Top pick for GCC-bound professionals",
                        name: "Learnbay Data Science & GenAI Master Program",
                        why: "It gives the most live building time of the 10 and teaches GenAI, agents and MLOps as full modules. You can also do capstone work at its HITEC City office.",
                        href: id(R.learnbay),
                        facts: ["11 modules, all live, over 13 months", "Capstone sessions in HITEC City", "170+ project hours, 32+ capstone hours"],
                        // client, 10 Dec 2026: the DS and AI Master Program is Learnbay + IBM + Microsoft (no IIT Patna)
                        logos: [PARTNER_LOGOS.ibm, PARTNER_LOGOS.microsoft],
                        cta: "Book Live Demo Session",
                    },
                    picks: [
                        { need: "IIIT certificate for coders", name: "TalentSprint with IIIT Hyderabad", why: "Weekend live classes and 2 visits to the Gachibowli campus.", href: id(R.tsIiit) },
                        { need: "Classroom for freshers", name: "Innomatics", why: "Centres in Kukatpally and Dilsukhnagar, near Metro stations.", href: id(R.innomatics) },
                    ],
                    found: [
                        "Healthcare and life sciences make up 30% of Hyderabad's GCCs, more than any other sector.",
                        "Just four of the 10 programs are built mainly for working professionals.",
                        "None of the 10 promises a job outright, but support runs from CV reviews to internships.",
                    ],
                    foot: `Live in Hyderabad? Fees and batch timings are on the ${ln(CITY, "data science course in Hyderabad")} page.`,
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
                    title: "What could you earn as a data scientist in Hyderabad?",
                    stats: [
                        { value: "₹32.2 LPA", label: "Median total pay for Hyderabad data scientists" },
                        { value: "₹60.9 LPA+", label: "Pay for the top 10% in the city" },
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
                        ["2. TalentSprint + IIIT-H", R.tsIiit],
                        ["3. TalentSprint + IIT-H", R.tsIit],
                        ["4. upGrad + IIIT Bangalore", R.upgrad],
                        ["5. Innomatics", R.innomatics],
                        ["6. Boston Institute", R.bia],
                        ["7. Codegnan", R.codegnan],
                        ["8. 360DigiTMG", R.digi],
                        ["9. NareshIT", R.naresh],
                        ["10. Teks Academy", R.teks],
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
                        "Eleven live modules over 13 months, covering Python, machine learning, NLP, GenAI and agentic AI.",
                        "More than 170 project hours and 32+ capstone hours, plus AI Co-Lab startup projects.",
                        "Of these 10 programs, the only one that covers all eight skill areas as full modules.",
                        "The only Hyderabad program in the best-value zone: the most hands-on readiness in the mid cost band.",
                        "Capstone work in person at the HITEC City office, with certificates from IBM and Microsoft.",
                    ],
                },
            ],
        },
        {
            // inside the Learnbay review, under its Hyderabad line: the review ends with the brochure card, so the city
            // card does not go straight after it
            at: { after: { text: "HUDA Techno Enclave", type: "p", in: R.learnbay } },
            blocks: [
                {
                    type: "cityCta",
                    title: "Learning from Hyderabad?",
                    text: "The Hyderabad page lists the fees, EMI options and batch timings for this program.",
                    points: ["Live online classes", "Capstone sessions in HITEC City", "Weekday or weekend batches"],
                    href: CITY,
                    cta: "See Hyderabad fees & batches",
                },
            ],
        },
        {
            at: { before: { heading: R.upgrad } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "compare",
                    title: "Torn between an IIT or IIIT name and a live program?",
                    text: "Bring your shortlist to one call. A counsellor sets it against Learnbay on modules, project hours, fees and career help.",
                    points: ["Your shortlist, module by module", "Fees and EMI side by side", "About 15 minutes"],
                    cta: "Compare My Shortlist",
                },
            ],
        },
        {
            at: { before: { heading: R.codegnan } },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Not sure which of these suits your background?",
                    text: "A 10-minute online test shows where your skills fall short of these Hyderabad syllabi.",
                    cta: "Check Your Skill Gap",
                    formLocation: "blog_review_skillgap",
                },
            ],
        },
        {
            at: { before: { heading: R.teks } },
            blocks: [
                {
                    type: "demoCta",
                    lead: "emi",
                    title: "Weighing fees across these programs?",
                    text: "Learnbay's Data Science & GenAI Master Program costs ₹1,59,000 + 18% GST, with No Cost EMI. A counsellor shares your exact fee and monthly plan.",
                    points: ["No Cost EMI", "Full fee breakdown", "A monthly plan for your budget"],
                    cta: "Get My EMI Plan",
                },
            ],
        },
        {
            at: { endOf: H.skills },
            blocks: [
                {
                    type: "skillGapCta",
                    title: "Missing any of these eight skill areas?",
                    text: "Map what you know today against GenAI, agents, MLOps and the rest, in a 10-minute online test.",
                    cta: "Check Your Skill Gap",
                },
            ],
        },
        {
            at: { after: { type: "stats", in: H.pay } },
            blocks: [
                {
                    type: "demoCta",
                    title: "Want a shot at Hyderabad's GCC pay bands?",
                    text: "Join a live demo session and see how the Data Science & GenAI Master Program builds the skills these roles ask for.",
                    cta: "Book Live Demo Session",
                },
            ],
        },
    ],
    topPick: { secondary: { label: "See Hyderabad Fees & Batches", href: CITY }, rating: "4.7 on Google · 2,604 reviews" },
    retitle: {
        [H.verdict]: "Final Verdict: Which of These 10 Hyderabad Programs Should You Choose?",
    },
    toc: {
        [H.market]: "Why GCCs hire",
        [H.employers]: "Who is hiring",
        [H.pharma]: "Pharma analytics",
        [H.format]: "Learning formats",
        [H.best]: "Top 10 compared",
        [H.value]: "Value for cost",
        [R.section]: "The 10 reviews",
        [H.ratings]: "Learner ratings",
        [H.placements]: "Placement support",
        [H.choose]: "6 checks",
        [H.skills]: "GenAI and MLOps",
        [H.pay]: "Salaries",
        [H.switch]: "90-day plan",
        [H.verdict]: "Final verdict",
    },
    faqQuestions: {
        "Which data science course in Hyderabad offers the most placement support?": "Which of these Hyderabad data science programs offers the most placement support?",
    },
    factLinks: {
        "programs compared": H.best,
        "GCCs in Hyderabad": H.market,
        "median data scientist pay": H.pay,
        "formats, classroom, hybrid and live online": H.format,
    },
    jump: [
        { label: "Reviews", href: id(R.section) },
        { label: "Ratings", href: id(H.ratings) },
        { label: "Skills", href: id(H.skills) },
        { label: "Salaries", href: id(H.pay) },
    ],
    disclosure: "Disclosure: Learnbay runs the #1 program. Each of the 10, ours too, is described from its own published syllabus and course page.",
    links: [
        {
            section: H.employers,
            html: `Eyeing analyst roles at these firms rather than data scientist ones? See the ${ln(PAGES.city.da("hyderabad"), "data analytics course in Hyderabad")}.`,
        },
        {
            section: H.pharma,
            html: `For the reporting side of pharma and banking teams, see the ${ln(PAGES.city.ba("hyderabad"), "business analytics course in Hyderabad")}.`,
        },
        {
            section: H.skills,
            html: `Want GenAI products to be the whole job? Look at the ${ln(PAGES.city.ai("hyderabad"), "AI course in Hyderabad")} or the ${ln(PAGES.programs.genaiMaster.href, "GenAI and Agentic AI Master Program")}.`,
        },
        {
            section: H.pay,
            html: `Weighing a move? Set these figures against the programs in our guide to the ${ln(PAGES.blogs.ds.pune.href, "best data science courses in Pune")}.`,
        },
        {
            section: H.switch,
            html: `More drawn to models than to reports? See the ${ln(PAGES.city.ml("hyderabad"), "machine learning course in Hyderabad")}. Developers aiming for client-facing AI roles can compare the ${ln("/blogs/best-forward-deployed-engineer-courses-in-hyderabad", "best forward deployed engineer courses in Hyderabad")}.`,
        },
    ],
    panel: {
        type: "linkPanel",
        label: "More guides and courses",
        rows: [
            { title: "Data science comparisons", items: [PAGES.blogs.ds.pune, PAGES.blogs.ds.india] },
            {
                title: "More comparisons in Hyderabad",
                items: [{ label: "Best FDE Courses in Hyderabad", href: "/blogs/best-forward-deployed-engineer-courses-in-hyderabad" }],
            },
            {
                title: "Courses in Hyderabad",
                items: [
                    { label: "AI Course in Hyderabad", href: PAGES.city.ai("hyderabad") },
                    { label: "Data Analytics Course in Hyderabad", href: PAGES.city.da("hyderabad") },
                    { label: "Machine Learning Course in Hyderabad", href: PAGES.city.ml("hyderabad") },
                    { label: "Business Analytics Course in Hyderabad", href: PAGES.city.ba("hyderabad") },
                ],
            },
            { title: "Programs", items: [PAGES.programs.dsMaster, PAGES.programs.dsProgram, PAGES.programs.daGenai, PAGES.programs.genaiMaster] },
        ],
    },
};
