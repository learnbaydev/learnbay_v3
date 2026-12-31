import { ln } from "../blog-interlinks";
/**
 * "masters in generative ai" (also "agentic ai masters degree", "gen ai master program", "generative ai master program"):
 * what a university master's degree in generative AI involves, against a live master certification program for working
 * professionals. The Learnbay program is a master certification program (Microsoft certification + 2 AI Co-Lab Industry
 * Project Certificates), never a degree. Facts: content/programs/program-2027/copy/genai-master.ts and data/genai-master.ts.
 */
export const spec = {
    slug: "masters-in-generative-ai-vs-genai-master-certification",
    program: {
        key: "genai-master",
        label: "GenAI and Agentic AI Master Program",
        href: "/genai-and-agentic-ai-master-program",
        fee: "₹1,59,000 + GST",
        emi: "Pay at once, or in no-cost EMIs over 6, 9 or 12 months.",
        adds: [
            "28 weeks of 100% live, instructor-led classes, with Python taught from the start",
            "12 hands-on projects, from your first automation in Python to AI agents and a voice agent you can call",
            "A specialisation in HR, BFSI, Manufacturing & Supply Chain, Marketing or Healthcare, with a capstone from your industry",
            "An AI Co-Lab capstone with a startup team, Microsoft certification and 2 Industry Project Certificates",
            "5 mock interviews, resume help, job referrals and a 3-year flexible subscription",
        ],
    },
    ids: {
        fit: "which-one-should-you-choose",
        compare: "masters-degree-or-master-certification-how-do-they-compare",
        syllabus: "what-do-you-learn-in-a-generative-ai-master-program",
        demo: "which-projects-and-roles-can-a-genai-master-program-lead-to",
        cost: "how-much-does-a-masters-in-generative-ai-cost-and-how-long-does-it-take",
        course: "why-choose-the-learnbay-genai-and-agentic-ai-master-program",
    },
    heroTitle: "University master's or master certification: which fits your career?",
    skillGap: {
        title: "Where do your GenAI skills stand today?",
        text: "Take a quick online AI skill test, then a counsellor maps your result to the terms of the GenAI and Agentic AI Master Program.",
    },
    compare: {
        title: "Weighing a university master's against a master certification?",
        text: "A counsellor lays out both routes for your background: time away from work, the full cost, what you build and how soon you can use it in your job.",
    },
    demo: {
        title: "See a live GenAI and AI agents class before you decide",
        text: "Join a live demo class of the GenAI and Agentic AI Master Program and see how RAG assistants and AI agents are taught.",
    },
    reviews: [
        {
            quote: "I've recently completed the GenAI & Agentic AI Master Program at Learnbay, and looking back at my transition, I can confidently say it was one of the best career decisions I’ve made.",
            by: "Paul Anand, graduate of the Gen AI &amp; Agentic AI Master Program, on Course Report",
        },
        {
            quote: "I recently completed the GenAI and Agentic AI Master Course at Learnbay, and overall, I am highly satisfied with my learning journey and the hands-on project experience so far.",
            by: "Shruti Agarwal, graduate of the Gen AI &amp; Agentic AI Master Program, on Course Report",
        },
    ],
    about: [
        { "@type": "Thing", name: "Generative AI", sameAs: "https://en.wikipedia.org/wiki/Generative_artificial_intelligence" },
        { "@type": "Thing", name: "Agentic AI" },
    ],
    mentions: [{ "@type": "Organization", name: "Microsoft", url: "https://www.microsoft.com" }],
    factLinks: {
        "weeks of 100% live classes, alongside your job": "how-much-does-a-masters-in-generative-ai-cost-and-how-long-does-it-take",
        "hands-on projects, from Python to AI agents": "which-projects-and-roles-can-a-genai-master-program-lead-to",
        "industry specialisations to choose from": "what-do-you-learn-in-a-generative-ai-master-program",
    },
    jump: [
        { label: "Side by side", href: "#masters-degree-or-master-certification-how-do-they-compare" },
        { label: "Which to choose", href: "#which-one-should-you-choose" },
        { label: "What you learn", href: "#what-do-you-learn-in-a-generative-ai-master-program" },
        { label: "Cost and duration", href: "#how-much-does-a-masters-in-generative-ai-cost-and-how-long-does-it-take" },
    ],
    toc: {
        "what-is-a-masters-in-generative-ai": "What a GenAI master's is",
        "what-is-a-genai-master-certification-program": "What a master certification is",
        "masters-degree-or-master-certification-how-do-they-compare": "Side by side",
        "which-one-should-you-choose": "Which to choose",
        "what-do-you-learn-in-a-generative-ai-master-program": "What you learn",
        "what-does-agentic-ai-add-to-a-genai-master-program": "What agentic AI adds",
        "which-projects-and-roles-can-a-genai-master-program-lead-to": "Projects and roles",
        "how-much-does-a-masters-in-generative-ai-cost-and-how-long-does-it-take": "Cost and duration",
        "how-do-you-judge-a-generative-ai-master-program": "How to judge a program",
        "why-choose-the-learnbay-genai-and-agentic-ai-master-program": "The Learnbay program",
    },
    links: {
        "what-do-you-learn-in-a-generative-ai-master-program": `Preparing for engineering interviews with coding rounds as well? The ${ln("/blogs/best-dsa-course-for-ai-engineers-in-india", "DSA guide for AI engineering roles")} covers that side.`,
        "which-projects-and-roles-can-a-genai-master-program-lead-to": `Working in banking or HR? The ${ln("/blogs/bfsi-analytics-vs-ai-course-for-banking-and-finance", "BFSI analytics or AI guide")} and the ${ln("/blogs/hr-analytics-course-vs-ai-course-for-hr-professionals", "HR analytics or AI guide")} look at your field in more depth.`,
        "how-do-you-judge-a-generative-ai-master-program": `Comparing certificates from different partners? The ${ln("/blogs/iit-patna-ai-course-guide", "IIT Patna AI course guide")} explains what to check.`,
    },
};
