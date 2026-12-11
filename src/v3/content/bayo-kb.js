
export const BAYO_GREETING = "Hi! I'm Bayo. Tell me where you are in your career and I'll point you to the right program, or hand you to a human counsellor.";

export const BAYO_DISCLAIMER = "Bayo gives general guidance. For fees and eligibility specific to you, a counsellor confirms.";

const human = { id: "human", label: "Talk to a human" };

export const START_CHIPS = [
    { id: "fit", label: "Which program fits me?" },
    { id: "fees", label: "Fees & EMI" },
    { id: "job", label: "Can I do this with a job?" },
    { id: "colab", label: "What's the AI Co-Lab?" },
    human,
];

const more = [
    { id: "fees", label: "Fees & EMI" },
    { id: "job", label: "Can I do this with a job?" },
    human,
];

export const REPLIES = {
    fit: {
        text: "Tell me your years of experience and I'll narrow it: 2–5 yrs usually start with Data Science & AI, 5–10 yrs go for GenAI & Agentic AI.",
        chips: [
            { id: "exp-0", label: "0–2 yrs" },
            { id: "exp-2", label: "2–5 yrs" },
            { id: "exp-5", label: "5–10 yrs" },
            { id: "exp-10", label: "10+ yrs" },
        ],
    },
    "exp-0": {
        text: "Early in your career? A good place to start is the Applied AI Practitioner Program: 4 months, built for non-programmers, with certification from IIT Patna. A counsellor can check your eligibility for the bigger tracks too.",
        link: { label: "Applied AI Practitioner Program", href: "/artificial-intelligence/applied-ai-practitioner-program" },
        chips: more,
    },
    "exp-2": {
        text: "With 2–5 years, most professionals start with Data Science & AI. Take a look at the Advanced Data Science & GenAI Master Program.",
        link: { label: "Advanced Data Science & GenAI Master Program", href: "/datascience/advance-data-science-certification-courses" },
        chips: more,
    },
    "exp-5": {
        text: "With 5–10 years, the GenAI & Agentic AI Master Program is the usual fit: you build AI agents, RAG and LLMOps projects alongside your job.",
        link: { label: "GenAI & Agentic AI Master Program", href: "/genai-and-agentic-ai-master-program" },
        chips: more,
    },
    "exp-10": {
        text: "With 10+ years, many leaders choose GenAI & Agentic AI for Managers & Leaders, designed for senior managers who lead AI adoption in their function.",
        link: { label: "GenAI & Agentic AI for Managers & Leaders", href: "/genai-agentic-ai-managers-leaders" },
        chips: more,
    },
    fees: {
        text: "Fees depend on the program. For example, the GenAI & Agentic AI Master Program is ₹1,59,000 + 18% GST. You can pay with no-cost EMI over 6, 9 or 12 months, or use interest-free loans, credit cards or UPI. A counsellor confirms the exact fee for your track.",
        chips: [{ id: "fit", label: "Which program fits me?" }, human],
    },
    job: {
        text: "Yes. Weekend batches run at 3.5 hours a day, every session is recorded, and you get three years to switch batches or instructors when life shifts.",
        chips: [{ id: "fit", label: "Which program fits me?" }, { id: "colab", label: "What's the AI Co-Lab?" }, human],
    },
    colab: {
        text: "In the AI Co-Lab you work on real-time problem statements from AI-driven companies and earn certificates directly recognized by companies. It's part of the programs, so you graduate with startup-certified proof of work.",
        link: { label: "Visit AI Co-Lab", href: "/ai-co-lab" },
        chips: [{ id: "fit", label: "Which program fits me?" }, human],
    },
    human: {
        text: "Sure, I'll connect you with a counsellor. Share your number and they'll call you back.",
        action: "human",
    },
    fallback: {
        text: "I can help with programs, fees, schedules and the AI Co-Lab. For anything else, a counsellor is one tap away.",
        chips: START_CHIPS,
    },
};

/** Very small intent matcher for free-text questions. */
export function matchIntent(input) {
    const q = input.toLowerCase();
    if (/(human|counsel|call|talk|person|advisor|callback)/.test(q))
        return "human";
    if (/(fee|emi|price|cost|pay|loan|install)/.test(q))
        return "fees";
    if (/(job|work|weekend|time|schedule|batch|record|busy)/.test(q))
        return "job";
    if (/(co-?lab|startup|project|portfolio)/.test(q))
        return "colab";
    if (/\b(1[0-9]|[2-9][0-9])\s*\+?\s*(yrs?|years?)\b/.test(q))
        return "exp-10";
    if (/\b([5-9])\s*\+?\s*(yrs?|years?)\b/.test(q))
        return "exp-5";
    if (/\b([2-4])\s*\+?\s*(yrs?|years?)\b/.test(q))
        return "exp-2";
    if (/\b([0-1])\s*\+?\s*(yrs?|years?)\b|fresher/.test(q))
        return "exp-0";
    if (/(program|course|which|fit|data|genai|gen ai|agentic|cloud|devops|career|switch)/.test(q))
        return "fit";
    return "fallback";
}
