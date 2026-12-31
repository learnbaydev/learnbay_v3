import { Award, Bot, Briefcase, Cloud, Code2, Cpu, Infinity as InfinityIcon, Layers, Rocket, Shield, Sparkles, Users } from "@/v3/a2p2/components/icons";
/**
 * GenAI & Agentic AI Master Program V4 copy (client, 17 Dec 2026: "Make v4 ... in the same as
 * /genai-agentic-ai-for-cloud-devops-v3"). The words are the ones already on this program's V2 and V3
 * (components/genai-v2/genai-v2-page.tsx, where each fact's source is listed), unchanged:
 * - promise: left out, so the page shows the hero's second point ("Build Autonomous AI Agents"), as on V3;
 * - emiDetail: the client's own figure for this program (14 Dec 2026: "add 7999 ... because both FDE and genai and
 *   agentic ai master program have same price").
 */
export const masterCopy = {
    image: "master",
    emiDetail: "No-cost EMI from ₹7,999/month, with 6, 9 and 12-month plans available.",
    highlights: ["35,000+ learners since 2015", "129%* average salary hike", "300+ hours of live classes", "40+ guided projects"],
    answer: {
        tag: "What this program teaches",
        h2: "What Are Generative AI and Agentic AI?",
        lead: "Generative AI creates new text, code and images from a prompt, using large language models (LLMs). Agentic AI goes a step further: an AI agent plans a task, calls tools and APIs, and acts on the result with little human input. This program teaches working professionals to build both and run them in production.",
        points: [
            { title: "Build with LLMs and RAG", body: "Prompt engineering, vector databases and Retrieval-Augmented Generation, so answers come from your own data." },
            { title: "Create autonomous AI agents", body: "Agent architectures with LangGraph and MCP, so agents plan, call tools and automate real workflows." },
            { title: "Deploy it responsibly", body: "LLMOps, production deployment and guardrails, so what you build runs safely at work." },
        ],
        more: { label: "Read the full guide: generative AI explained", href: "/blogs/generative-ai-complete-guide" },
    },
    why: {
        lede: "Because GenAI skills are proven by what you build, not what you watch. This program pairs 300+ hours of live classes with 40+ guided projects, and you build with AI startups in the AI Co-Lab.",
        why: [
            { Icon: Briefcase, title: "Live, mentor-led classes", body: "300+ hours of live online classes, in weekday or weekend batches around your job." },
            { Icon: Rocket, title: "40+ guided projects", body: "Plus AI Co-Lab work with AI startups and your own project (BYOP)." },
            { Icon: Layers, title: "Two domain electives", body: "Pick any two, from BFSI, Healthcare and Retail to Cloud & DevOps and Manufacturing." },
            { Icon: Users, title: "1:1 mentor support", body: "A dedicated project mentor and doubt clearing whenever you need help." },
            { Icon: InfinityIcon, title: "3-year Flexi Pass", body: "Unlimited access to live classes for 3 years." },
            { Icon: Award, title: "IBM and Microsoft", body: "IBM Generative AI and Microsoft Azure certificates, plus AI Co-Lab startup certificates." },
        ],
        who: [
            { Icon: Cpu, title: "Software developers", body: "Developers who want to integrate GenAI into their existing software stack." },
            { Icon: Layers, title: "IT professionals", body: "Mid-career professionals with 1+ years of IT experience moving into GenAI and agentic AI." },
            { Icon: Briefcase, title: "Managers and leaders", body: "Managers who want to lead GenAI work, with the Managers & Leaders elective." },
        ],
        yes: ["You have 1+ year of experience in IT", "You want to build AI agents, not just use chatbots", "You want to learn live, around a full-time job", "You want a portfolio, not just a certificate"],
        no: ["You have no IT experience yet", "You want a job promise in 3 months", "You only want recorded videos"],
        fitTitle: "Is this GenAI course right for you?",
    },
    roadmap: {
        skills: ["Python for GenAI", "GenAI Foundations", "Advanced GenAI", "Agentic AI", "LLMOps & Deployment", "Responsible AI"],
        icons: [Code2, Sparkles, Layers, Bot, Cloud, Shield],
        from: "IT Professional",
        goal: "GenAI & Agentic AI Specialist",
        duration: "9 months",
    },
};
