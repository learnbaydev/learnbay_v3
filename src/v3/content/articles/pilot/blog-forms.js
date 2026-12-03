
/**
 * Lead forms that only the Bangalore AI blog copy (-1) uses. Same form component and fields as the
 * city page; each has its own formLocation so blog leads are counted apart.
 */
const EXPERIENCE = ["Fresher", "1-3 years", "3-8 years", "8+ years"];

/** In the article, after the intro: the GenAI & Agentic AI salary & ROI check */
export const AI_ROI_FORM = {
    title: null,
    submit: "Get My AI Salary & ROI",
    program: "GenAI and Agentic AI Master Program",
    experience: EXPERIENCE,
    noMode: 1,
    formLocation: "blog_genai_roi",
    intent: "genai-salary-roi",
    done: {
        title: "Request received",
        body: "A counsellor will call {phone} on WhatsApp shortly with the GenAI and Agentic AI salary band for your experience and the course ROI.",
    },
};

/** The sticky form in the desktop sidebar (replaces the program card on the copy) */
export const SIDEBAR_FORM = {
    title: null,
    submit: "Book Live Demo Session",
    program: "GenAI and Agentic AI Master Program",
    experience: [],
    noMode: 1,
    formLocation: "blog_sidebar",
    intent: "demo",
    done: {
        title: "Demo request received",
        body: "A counsellor will call {phone} on WhatsApp shortly with the fees, batch dates and your demo session slot.",
    },
};

/* The demo and skill-gap forms below came from the city page's V2 working copy (removed 3 Dec 2026, when V1
   became the final city page). Copied unchanged so the blog's forms ask the same way as before. */
const PROGRAM = "GenAI and Agentic AI Master Program";
const SKILLSNXT = "https://skillsnxt.learnbay.academy/";

/** The demo form in the blog's popups and lead cards */
export const DEMO_FORM = {
    title: "Request a Demo Session",
    // what the call gets you, as three ticks (scans faster than a sentence)
    perks: ["Fees & EMI", "Batch dates", "Live demo"],
    submit: "Book Live Demo Session",
    program: PROGRAM,
    experience: [],
    formLocation: "city_hero",
    intent: "demo",
    done: { title: "Demo request received", body: "A counsellor will call {phone} on WhatsApp shortly with the fees, batch dates and your demo session slot." },
};

/** The skill-gap check (redirects to SkillsNxt) */
export const SKILL_GAP_FORM = {
    title: "Check Your AI Skill Gap",
    submit: "Start My 10-Minute Test",
    program: PROGRAM,
    experience: EXPERIENCE,
    formLocation: "city_hero",
    intent: "skill-gap",
    noMode: 1,
    redirect: SKILLSNXT,
    lead: "Take the test now and see how AI-ready you are, based on your background.",
    done: { title: "Opening your 10-minute test", body: "Taking you to your AI skill gap test on SkillsNxt now." },
};

/** Inside the reviews, after #3: compare a shortlisted program with Learnbay on a call */
export const COMPARE_FORM = {
    title: "Compare Your Shortlist",
    lead: "A counsellor calls you and compares your shortlist with Learnbay: syllabus, fees, EMI and placement support.",
    submit: "Compare My Shortlist",
    program: "GenAI and Agentic AI Master Program",
    experience: EXPERIENCE,
    noMode: 1,
    formLocation: "blog_review_compare",
    intent: "callback",
    done: {
        title: "Request received",
        body: "A counsellor will call {phone} on WhatsApp shortly to compare your shortlist with Learnbay, module by module.",
    },
};

/** Inside the reviews, after #9: the fee and no-cost EMI plan */
export const EMI_FORM = {
    title: "Get Your Fee & EMI Plan",
    lead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan, from ₹7,999 a month.",
    submit: "Get My EMI Plan",
    program: "GenAI and Agentic AI Master Program",
    experience: EXPERIENCE,
    noMode: 1,
    formLocation: "blog_review_emi",
    intent: "callback",
    done: {
        title: "Request received",
        body: "A counsellor will call {phone} on WhatsApp shortly with your fee and no-cost EMI plan.",
    },
};
