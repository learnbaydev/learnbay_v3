import { asset } from "@/v3/a2p2/lib/asset";
import { AudioLines, Bot, BrainCircuit, Briefcase, CalendarCheck, Cloud, Code2, Cpu, Infinity as InfinityIcon, Megaphone, Route, ScanEye, Sparkles, UserRound } from "@/v3/a2p2/components/icons";
/**
 * AI Practitioner Master Certification: V3 of the live Applied AI Practitioner Program page. Source of the program facts: the
 * client's updated brochure of 31 Dec 2026 (the second that day, folder "A2p2": 24 weeks, three certificates; 65 pages, page numbers beside each part); name and fee also from the client's fee
 * sheet of the same day. The sheet's "7 months" is not used: "use the duration according to the brochure". What the brochure does
 * not contradict stays from the live page (content/program-classic/applied-ai-practitioner-program.ts): batches, hybrid, the
 * 3-year subscription, mentor support, career support and who can apply. Never IBM (client, 29 Dec 2026).
 */
export const APPLIED_AI_V3 = "/artificial-intelligence/applied-ai-practitioner-program-v3";
export const appliedAiCopy = {
    key: "applied-ai",
    interest: "Generative AI",
    keeps: "/artificial-intelligence/applied-ai-practitioner-program",
    // the client's fee sheet
    name: "AI Practitioner Master Certification",
    h1: "AI Practitioner Master Certification",
    titleLines: ["AI Practitioner", "Master Certification"],
    // p. 1
    pill: { mark: "Live", text: "Led by industry mentors" },
    format: "Live, mentor-led",
    intro: "Build AI that does real work. You write no code by hand.",
    facts: "24 weeks, 8 terms, 6 career tracks",
    meta: {
        // SEO 31 Dec 2026: "applied ai course" first (GSC: the live page's top query family); IIT Patna kept from the live title
        title: "Applied AI Course, IIT Patna | AI Practitioner Certification",
        description: "Applied AI Practitioner Program: 24 weeks live, 6 career tracks, IIT Patna and Microsoft certificates and a project every term. You write no code by hand.",
    },
    partners: ["iitPatna", "microsoft"],
    // p. 7; the goal is p. 3's "from an AI learner to an AI practitioner"
    roadmap: {
        from: "Working Professional",
        goal: "AI Practitioner",
        duration: "24 weeks",
        heading: "Skills you'll build in 24 weeks",
        skills: ["LLM Workflows", "Multimodal AI", "Agentic AI", "Voice AI", "AI Deployment", "LLMOps"],
        terms: ["Term 1", "Term 2", "Term 3", "Term 4", "Term 5", "Term 6"],
        icons: [BrainCircuit, Sparkles, Bot, AudioLines, Cloud, ScanEye],
        steps: ["Live classes", "Projects", "Capstone"],
    },
    // p. 4
    promise: "Learn by building. Leave with proof.",
    // pp. 3 and 4
    answer: {
        tag: "The program in short",
        h2: "What Is the AI Practitioner Master Certification?",
        lead: "The AI Practitioner Master Certification, also called the Applied AI Practitioner Program, is Learnbay's 24-week live applied AI program for working professionals, led by industry mentors and offered in collaboration with Vishlesan i-Hub Foundation, IIT Patna. Across eight terms you go from LLM workflows and generative AI to agentic AI, voice AI, AI deployment and LLMOps. You choose one of six career tracks, build a project in every term without writing code by hand, and graduate with a complete, working AI product and three certificates: IIT Patna, Microsoft and the Industry Project Certification.",
        points: [
            { title: "Practical AI knowledge", body: "Go from AI learner to AI practitioner." },
            { title: "Domain awareness", body: "Apply AI to specific business challenges in marketing, HR, healthcare or operations." },
            { title: "Adaptive thinking", body: "Use AI for new and evolving goals." },
        ],
    },
    // p. 5; the last two cards and "Who can apply?" from the live page
    why: {
        tag: "What makes it different",
        title: "Why Choose This Program?",
        lede: "Built around your field, not a general course.",
        why: [
            { Icon: Route, title: "Projects for your track", body: "Leaders, marketing, HR, BFSI, healthcare or manufacturing. Each track has its own projects and capstone." },
            { Icon: Code2, title: "You write no code by hand", body: "You build by describing what you want to an AI coding tool." },
            { Icon: AudioLines, title: "Voice AI you can talk to", body: "You build a voice agent that people can speak with." },
            { Icon: UserRound, title: "A person in control", body: "Your AI agents do the work. A person takes the final step." },
            { Icon: CalendarCheck, title: "Learn without leaving your job", body: "Weekday and weekend batches, 100% live online or hybrid." },
            { Icon: InfinityIcon, title: "3-year flexible subscription", body: "Unlimited access to learning materials and resources, with mentor support." },
        ],
        whoTitle: "Who can apply?",
        who: [
            { Icon: Briefcase, title: "Leaders & Entrepreneurs", body: "Managers, founders and product owners with 5+ years of experience." },
            { Icon: Megaphone, title: "Non-Tech & Business Professionals", body: "Marketing, sales, HR, BFSI, healthcare, manufacturing and operations professionals, and trainers, with 1+ years of experience." },
            { Icon: Cpu, title: "Tech Professionals", body: "Developers, data/ML, QA and analysts with 1+ years of experience." },
        ],
        yes: ["You want to use AI in your own field", "You have never written code", "You want proof: a complete, working AI product"],
        no: ["You only want recorded videos: classes here are live", "You have less than 1 year of work experience", "You want theory only: here you build in every term"],
        fitTitle: "Is this program right for you?",
    },
    // p. 2 and the live page
    highlights: ["40,000+ professionals upskilled since 2015", "9,000+ career transitions", "350+ industry partners", "3 certificates to show for your work"],
    // p. 4, "By the end, you will"
    outcomes: {
        title: "By the End, You Will",
        lede: "Four things you can do, and the term that teaches each one.",
        how: [
            { body: "A chatbot that answers from your documents and shows the source.", terms: "Term 1" },
            { body: "Three AI agents do the task. A person takes the final step.", terms: "Term 4" },
            { body: "Describe what you want to an AI coding tool, then share it on a web link.", terms: "Term 5" },
            { body: "A second AI scores every answer and shows which ones are wrong.", terms: "Term 6" },
        ],
    },
    // the three "Outcome:" lines of the live "Who can apply?" cards
    roles: {
        title: "What it does for your role",
        items: [
            { title: "Leaders & Entrepreneurs", body: "Design AI strategies, evaluate tools, and lead AI implementation.", terms: "" },
            { title: "Non-Tech & Business Professionals", body: "Use AI to automate workflows, generate content, and improve decisions.", terms: "" },
            { title: "Tech Professionals", body: "Build AI-powered tools, copilots, and internal applications.", terms: "" },
        ],
    },
    // the live page
    placement: {
        h2Before: "Career Support for Your ",
        h2Key: "Next Role",
        cards: [
            { title: "Mock interview sessions", body: "Practise with your projects before the real interview.", icon: "interview" },
            { title: "Resume optimization", body: "Put your new AI skills and projects where recruiters look first.", icon: "resume" },
            { title: "1:1 doubt-clearing", body: "Reach your mentors during the course and in your projects.", icon: "briefcase" },
            { title: "Unlimited job calls", body: "From 350+ partner companies, once you score 70% or more in coursework and projects.", icon: "calls" },
        ],
    },
    // p. 9
    projects: {
        title: "How Your Projects Add Up",
        lede: "Every term adds a piece. The capstone is a full product.",
        groups: [{ label: "Projects", terms: [1, 2, 3, 4, 5, 6, 8] }],
    },
    // pp. 5 and 29
    colab: {
        tag: "Your capstone",
        title: "One Complete Product, Built by You",
        line: "One complete, working website with AI built into it: for your business, a D2C brand, hiring, an NBFC, a clinic or a manufacturer.",
        steps: [
            { title: "Choose the problem", body: "Think like a product owner: who will use it, and what it solves for them." },
            { title: "Cover every side yourself", body: "The business, technical and creative sides of the product." },
            { title: "Combine your tools", body: "The tools you have already learned, chosen for your type of project." },
            { title: "Present and pitch it", body: "Document your AI solution and show it from start to finish." },
        ],
        gains: ["Your own work or business can be the project", "You create every image, animation and voice asset yourself"],
    },
    // p. 7
    syllabus: { title: "Syllabus: Your 24 Weeks, Term by Term", lede: "Eight terms. Term 7 is only for the Managers & leaders track: the other tracks go straight from Term 6 to the capstone." },
    // p. 60
    certification: {
        h2: "Three Certificates: IIT Patna, Microsoft and Industry Project",
        points: ["One from IIT Patna", "One from Microsoft", "One for your practical AI experience"],
        others: [
            { title: "Certification from IIT Patna", body: "Vishlesan i-Hub Foundation, IIT Patna, enables hands-on innovation exposure and real-world AI problem-solving." },
            { title: "Microsoft Certification", body: "Globally recognised credentials backed by Microsoft." },
            { title: "Industry Project Certification", body: "Your practical experience credential: proof that you can use AI in the real world to solve actual problems." },
        ],
        deck: ["iit", "microsoft", "capstone"],
    },
    // p. 64
    fee: {
        amount: "₹1,20,000",
        gst: "+ GST",
        emi: "No-cost EMI",
        detail: "One fee. Pay at once, or in no-cost EMIs over 3, 6 or 9 months.",
        covers: ["24 weeks of live, mentor-led classes", "A project in every term, on your track", "Your complete capstone website", "IIT Patna, Microsoft and Industry Project certifications", "Career support and 1:1 doubt-clearing", "3-year flexible subscription"],
        cta: "Check EMI Options",
    },
    // the live page's three steps; "before you join" from pp. 5 and 6 and the live page
    admission: {
        body: "Three steps: check that the program fits you, choose your track with a Program Advisor, and join a batch.",
        steps: [
            { title: "Evaluation Call", line: "" },
            { title: "Screening Call", line: "" },
            { title: "Block your seat", line: "" },
        ],
        before: [
            { title: "You write no code by hand", body: "You describe what you want to an AI coding tool." },
            { title: "Check your experience", body: "1+ years for professionals, 5+ years for leaders and entrepreneurs." },
            { title: "Plan for 24 weeks", body: "Live classes in a weekday or weekend batch, plus project work." },
            { title: "Think about your track", body: "Pick the one closest to your work, or bring your own project." },
        ],
    },
    // the live page's questions that still hold, answered from the brochure
    faq: [
        {
            id: "program",
            label: "The program",
            items: [
                { q: "What is the Applied AI Practitioner Program (AI Practitioner Master Certification)?", a: "It is Learnbay's 24-week live applied AI program, led by industry mentors and offered in collaboration with Vishlesan i-Hub Foundation, IIT Patna. You build a project in every term on one of six career tracks and graduate with a complete, working AI product. Its full name is the AI Practitioner Master Certification." },
                { q: "Is this an IIT Patna AI course?", a: "It is offered in collaboration with Vishlesan i-Hub Foundation, IIT Patna, and you receive a certification from IIT Patna. You also receive a Microsoft certification and the Industry Project Certification." },
                { q: "Which applied AI course suits working professionals in India?", a: "One that is live, built around your own field and ends in proof of work. The AI Practitioner Master Certification runs for 24 weeks in weekday or weekend batches, has six career tracks from HR to manufacturing, and ends with a complete AI product that you build." },
                { q: "Who can join this applied AI course?", a: "Tech and non-tech professionals with 1 to 10+ years of experience, and leaders and entrepreneurs with 5 to 10+ years of experience." },
                { q: "Do I need coding experience to join?", a: "No. You write no code by hand. You build by describing what you want to an AI coding tool." },
                { q: "Is this program beginner-friendly?", a: "Yes. Term 1 starts with how AI models work and how to write prompts. The later terms build on it, up to AI agents, voice AI, live apps and quality checks." },
                { q: "Can I do this course while working?", a: "Yes. Classes are live in weekday or weekend batches, 100% online or hybrid, so you learn without leaving your job." },
                {
                    q: "What is the syllabus of the AI Practitioner Master Certification?",
                    a: "Eight terms, each with its own subject:",
                    list: [
                        "Term 1: Foundations of AI Reasoning & LLM Workflows",
                        "Term 2: Generative & Multimodal AI for Real-World Content",
                        "Term 3: Agentic AI & Intelligent Automation",
                        "Term 4: Multi-Agent Systems & Voice AI",
                        "Term 5: AI-Assisted App Development & AI Deployment",
                        "Term 6: LLMOps, Optimization & Observability",
                        "Term 7: AI Strategy, Readiness & Compliance, only for the Managers & leaders track",
                        "Term 8: Capstone Project",
                    ],
                },
                { q: "Which AI tools will I learn?", a: "You compare GPT, Claude, Gemini, Llama and Perplexity. You build your document assistant with LangChain, LangGraph, LangSmith, Google Colab, Hugging Face, Pinecone and Groq. Later terms use ChatGPT, Gemini and Stable Diffusion tools, Claude Code, Replit, FastAPI, MCP, Ultravox and BI dashboards." },
                { q: "What is the duration of the course?", a: "24 weeks of live classes in eight terms, with weekday and weekend batches. The capstone is in weeks 21 to 24." },
                { q: "Is the course online or offline?", a: "Yes. Choose 100% live online classes and projects, or the hybrid mode: online coursework with offline projects." },
                { q: "How long can I use the course materials?", a: "For 3 years, with your flexible subscription. It gives you unlimited access to learning materials and resources." },
            ],
        },
        {
            id: "tracks",
            label: "Career tracks",
            items: [
                { q: "Which career tracks can I choose from?", a: "Six. Pick the one closest to your work:", list: ["Managers & leaders", "Marketing", "HR", "BFSI", "Healthcare", "Manufacturing & supply chain"] },
                { q: "What changes with the track I choose?", a: "Your projects and your capstone. Every track covers the same topics in Terms 1 to 6, and each one applies them to its own field." },
                { q: "Who takes Term 7?", a: "Only the Managers & leaders track. It is a week on AI strategy, readiness and compliance, and its project is an AI pilot brief for your organisation. Learners in the other tracks go straight from Term 6 to the capstone." },
                { q: "Does the program cover the DPDP Act and RBI rules?", a: "Yes, in Term 7 for the Managers & leaders track. You learn what the Digital Personal Data Protection (DPDP) Act means when a team puts personal data into an AI tool, the duties that begin on 13 May 2027, and the penalties. You also cover RBI's 2026 guidance on responsible AI adoption in financial services, and how to find the rules for your own sector." },
            ],
        },
        {
            id: "projects",
            label: "Projects and capstone",
            items: [
                { q: "Which AI projects will I build?", a: "A chatbot for your documents, a set of pictures with a narrated animation, a web page with a database, a team of three AI agents, a voice agent, a live app and a quality review of your chatbot. Your capstone comes last." },
                { q: "What is the capstone?", a: "One complete, working business website with AI built into it. You build it on your own in weeks 21 to 24, and you create every image, animation and voice asset yourself." },
                { q: "Can I bring my own project?", a: "Yes. You can use a project from your own work or business for any term, and as your capstone." },
                { q: "Do I need my own data?", a: "No. Sample documents are provided for the Term 1 project, and the Term 3 database uses sample records." },
            ],
        },
        {
            id: "certificates",
            label: "Certificates",
            items: [
                { q: "Will I get a certificate from IIT Patna?", a: "Yes. You receive three certificates: a certification from Vishlesan i-Hub Foundation, IIT Patna, a Microsoft certification, and the Industry Project Certification." },
                { q: "Why does the Industry Project Certification matter?", a: "It is your practical experience credential. It shows that you can use AI in the real world to solve actual problems." },
            ],
        },
        {
            id: "fee",
            label: "Fee and EMI",
            items: [
                { q: "What is the fee of the AI Practitioner Master Certification?", a: "₹1,20,000 + GST. You can pay at once, or in no-cost EMIs over 3, 6 or 9 months." },
                { q: "Can I pay in EMIs?", a: "Yes. No-cost EMI is available over 3, 6 or 9 months." },
                { q: "Is there a scholarship?", a: "Talk to a Program Advisor. They will tell you about the fee, the EMI plans and any scholarship you qualify for." },
            ],
        },
        {
            id: "career",
            label: "Career support",
            items: [
                { q: "Does the program include placement support?", a: "Support for your next role, in four parts:", list: ["Mock interview sessions", "Resume optimization", "1:1 doubt-clearing", "Unlimited job calls from 350+ partner companies"] },
                { q: "Who can use the career support?", a: "Learners who score at least 70% in coursework and projects." },
                { q: "How many interview calls will I get?", a: "There is no limit. Once you complete the course with the required scores, you get job referrals to 350+ industry partners." },
            ],
        },
        {
            id: "mentors",
            label: "Mentors and support",
            items: [
                { q: "Are the classes live or recorded?", a: "Live. Your mentors take the sessions, and in the hybrid mode your coursework is still online with them." },
                { q: "Can I reach my mentors with doubts?", a: "Yes, during the course and in your projects. With the 3-year flexible subscription, mentorship covers training sessions, doubt-clearing, project work and placements." },
                { q: "Can I choose my mentors?", a: "Yes. You can choose the mentors you want, and ask for a change if you are not satisfied." },
                { q: "Where can I ask questions and get technical help?", a: "In Learnbay's learning app, where learners discuss coursework and projects. Technical support helps with login, sessions, projects, chat and course materials." },
            ],
        },
    ],
    schema: {
        audience: "Tech and non-tech professionals, managers, leaders and entrepreneurs",
        prerequisites: "1+ years of work experience, or 5+ years for leaders and entrepreneurs. You write no code by hand.",
        credential: "Certification from Vishlesan i-Hub Foundation, IIT Patna, Microsoft certification, and the Industry Project Certification",
    },
};
/** p. 8, by term, each with its mark where the site has one (public/images/tools); without one, the name stands alone */
const logo = (file) => asset(`/images/tools/${file}`);
export const appliedAiTools = {
    title: "The AI Tools You Use, Term by Term",
    lede: "Each tool belongs to a term, so you learn it on a real project.",
    groups: [
        { label: "Models you compare", use: "Term 1: one prompt, compared across models", items: [{ name: "GPT", src: logo("openai.svg") }, { name: "Claude", src: logo("claude.svg") }, { name: "Gemini", src: logo("gemini.svg") }, { name: "Llama", src: logo("meta.svg") }, { name: "Perplexity" }] },
        { label: "Your document assistant", use: "Term 1: the RAG pipeline behind your chatbot", items: [{ name: "LangChain", src: logo("langchain.svg") }, { name: "LangGraph", src: logo("langgraph.svg") }, { name: "LangSmith", src: logo("langsmith.svg") }, { name: "Google Colab", src: logo("colab.svg") }, { name: "Hugging Face", src: logo("huggingface.svg") }, { name: "Pinecone", src: logo("pinecone.webp") }, { name: "Groq" }] },
        { label: "Images and content", use: "Term 2: pictures and animation in one style", items: [{ name: "ChatGPT", src: logo("openai.svg") }, { name: "Gemini", src: logo("gemini.svg") }, { name: "Stable Diffusion tools", src: logo("stability.svg") }] },
        { label: "AI coding and connections", use: "Term 3: a web page, connected to your data", items: [{ name: "Claude Code", src: logo("claude.svg") }, { name: "Replit" }, { name: "FastAPI", src: logo("fastapi.svg") }, { name: "Model Context Protocol (MCP)", src: logo("mcp.svg") }] },
        { label: "Voice agent", use: "Term 4: an AI that people can speak with", items: [{ name: "Ultravox" }, { name: "Speech-to-text (STT)" }, { name: "Text-to-speech (TTS)" }] },
        { label: "Quality and cost", use: "Term 6: logs, metrics, traces, usage and cost", items: [{ name: "LangSmith", src: logo("langsmith.svg") }, { name: "BI dashboards" }] },
    ],
};
export const appliedAiComparison = {
    h2: "Others Vs Learnbay",
    columns: ["Feature", "Learnbay", "Other Programs"],
    rows: [
        { feature: "Class Type", ours: "100% live online, or hybrid", others: "Mostly recorded sessions" },
        { feature: "Access to Classes", ours: "3-year flexible subscription", others: "Usually limited (6-12 months)" },
        { feature: "Domain Specializations", ours: "6 career tracks, each with its own projects", others: "No domain specialization, only general courses" },
        { feature: "Projects", ours: "A project in every term, and a complete capstone", others: "Practice labs only" },
        { feature: "Project Certificates", ours: "Industry Project Certification", others: "No project certificate" },
        { feature: "Doubt Sessions", ours: "1:1 doubt-clearing with mentors", others: "General doubt sessions, or none at all" },
    ],
};
