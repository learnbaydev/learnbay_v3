import { ln } from "../blog-interlinks";
/**
 * "Advanced cyber security course" (and "ai security course", "ai governance course", "agentic ai security course"):
 * what a classic advanced course covers, the AI risks on top of it, and AI Security & Governance as the next step up.
 * Program facts from content/programs/program-2027/copy/security.ts and data/security.ts (31 Dec 2026).
 */
export const spec = {
    slug: "advanced-cyber-security-course-vs-ai-security-course",
    program: {
        key: "security",
        label: "AI Security & Governance",
        href: "/ai-security-and-governance-course",
        fee: "₹1,59,000 + GST",
        emi: "Pay at once, or in no-cost EMIs from ₹7,999/month.",
        adds: [
            "24 weeks, 100% live online, with 1:1 doubt sessions",
            "A Security or Governance track, chosen in Term 4, and a joint capstone as one team",
            "7 hands-on projects, from an AI inventory to a joint assurance review",
            "AI red teaming with garak and PyRIT, and the DPDP Act, EU AI Act, ISO/IEC 42001 and NIST AI RMF applied to real cases",
            "A Microsoft certification, plus guided preparation for IAPP AIGP, ISO/IEC 42001, Microsoft SC-500 and AWS Certified Security - Specialty topics",
        ],
    },
    ids: {
        fit: "which-course-should-you-choose",
        compare: "advanced-cyber-security-course-vs-ai-security-course-what-changes",
        syllabus: "what-will-you-learn-in-an-ai-security-course",
        demo: "what-projects-and-roles-can-an-ai-security-course-lead-to",
        cost: "how-much-does-an-ai-security-course-cost-and-how-long-does-it-take",
        course: "how-does-the-learnbay-ai-security-course-work",
    },
    heroTitle: "Is AI security your next step in cyber security?",
    skillGap: {
        title: "Where do your skills stand before you choose a track?",
        text: "Take a short online AI skill test, then a counsellor talks you through whether the Security or Governance track fits your experience.",
    },
    compare: {
        title: "Classic cyber security course or AI security?",
        text: "A counsellor lays out both paths for your experience: what you already know, what AI Security & Governance adds and which track suits your role.",
    },
    demo: {
        title: "See an AI security class before you decide",
        text: "Join a live demo class of AI Security & Governance and see how prompt injection, AI red teaming and AI audits are taught.",
    },
    reviews: [
        {
            quote: "The Cloud and DevOps Master program with Generative AI modules has been a very helpful skill upgradation for me.",
            by: "Kumod, graduate of the AI Powered Cloud and DevOps Engineering Masters Certification Program, on Course Report",
        },
        { quote: "It was a good experience in online class", by: "Yash Poojary, online class learner, on Trustpilot" },
    ],
    about: [
        { "@type": "Thing", name: "Cyber security", sameAs: "https://en.wikipedia.org/wiki/Computer_security" },
        { "@type": "Thing", name: "AI security" },
        { "@type": "Thing", name: "AI governance" },
    ],
    mentions: [
        { "@type": "EducationalOccupationalCredential", name: "IAPP Artificial Intelligence Governance Professional (AIGP)", sameAs: "https://iapp.org/certify/aigp/" },
        { "@type": "CreativeWork", name: "ISO/IEC 42001", sameAs: "https://www.iso.org/standard/81230.html" },
        { "@type": "CreativeWork", name: "NIST AI Risk Management Framework", sameAs: "https://www.nist.gov/itl/ai-risk-management-framework" },
        { "@type": "CreativeWork", name: "OWASP Top 10 for LLM Applications", sameAs: "https://genai.owasp.org/" },
    ],
    factLinks: {
        "100% live online, from AI basics to a joint capstone": "how-much-does-an-ai-security-course-cost-and-how-long-does-it-take",
        "Security or Governance, chosen in Term 4": "which-course-should-you-choose",
        "hands-on projects, plus a joint capstone": "what-projects-and-roles-can-an-ai-security-course-lead-to",
    },
    jump: [
        { label: "New AI risks", href: "#why-do-ai-systems-bring-new-security-risks" },
        { label: "Side by side", href: "#advanced-cyber-security-course-vs-ai-security-course-what-changes" },
        { label: "What you learn", href: "#what-will-you-learn-in-an-ai-security-course" },
        { label: "Fee and duration", href: "#how-much-does-an-ai-security-course-cost-and-how-long-does-it-take" },
    ],
    toc: {
        "what-is-an-advanced-cyber-security-course": "Advanced cyber security",
        "why-do-ai-systems-bring-new-security-risks": "New AI risks",
        "advanced-cyber-security-course-vs-ai-security-course-what-changes": "Side by side",
        "what-is-an-ai-governance-course": "AI governance",
        "which-course-should-you-choose": "Which one fits you",
        "what-will-you-learn-in-an-ai-security-course": "What you learn",
        "what-projects-and-roles-can-an-ai-security-course-lead-to": "Projects and roles",
        "how-much-does-an-ai-security-course-cost-and-how-long-does-it-take": "Fee and duration",
        "how-does-the-learnbay-ai-security-course-work": "The Learnbay course",
    },
    links: {
        "why-do-ai-systems-bring-new-security-risks": `Banks and insurers meet these risks first; the ${ln("/blogs/bfsi-analytics-vs-ai-course-for-banking-and-finance", "BFSI analytics or AI guide")} shows how AI is changing finance work.`,
        "what-will-you-learn-in-an-ai-security-course": `Want to build GenAI systems as well as secure them? The ${ln("/blogs/masters-in-generative-ai-vs-genai-master-certification", "guide to a masters in generative AI")} compares the ways to learn it.`,
        "what-projects-and-roles-can-an-ai-security-course-lead-to": `Aiming at AI engineering roles too? Read the ${ln("/blogs/best-dsa-course-for-ai-engineers-in-india", "DSA guide for AI engineering roles")}.`,
    },
};
