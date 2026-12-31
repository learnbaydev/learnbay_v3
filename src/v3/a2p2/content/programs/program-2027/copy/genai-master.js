import { Bot, BrainCircuit, Briefcase, Code2, FileText, Layers, Network, Rocket, Shield, Sparkles, Table2, Target, Wrench } from "@/v3/a2p2/components/icons";
/**
 * GenAI & Agentic AI Master Program (the 2027 page). Source of every fact: the client's updated brochure of 31 Dec 2026
 * ("Learnbay_GenAI_and_Agentic_AI_Master_Program_Brochure_2027_Final_v2.pdf", 60 pages), page numbers beside each part. The
 * syllabus, projects, capstones and specialisations are in ../data/genai-master.ts. The hero's title is the
 * client's (31 Dec 2026); the page's title and description are the live page's own; so are the FAQ answers the brochure says nothing against
 * (components/genai-master-v4/genai-master-v4-page.tsx). No IBM (client, 24 and 29 Dec 2026).
 */
export const GENAI_MASTER = "/genai-and-agentic-ai-master-program";
export const genaiMasterCopy = {
    key: "genai-master",
    interest: "Generative AI",
    keeps: GENAI_MASTER,
    name: "GenAI and Agentic AI Master Program",
    h1: "GenAI and Agentic AI Master Program",
    titleLines: ["GenAI and Agentic AI", "Master Program"],
    // cover
    intro: "Build GenAI apps and AI agents for your own industry",
    facts: "28 weeks, 12 hands-on projects, 5 specialisations",
    pill: { mark: "Live", text: "With AI Co-Lab experience and BYOP" },
    meta: {
        // SEO 31 Dec 2026: "Generative AI" spelled out for the live page's top query ("generative ai masters program"); the live page's
        // "working professionals", AI agents, RAG and LLMOps kept in the description
        title: "Generative AI & Agentic AI Master Program - Learnbay",
        description: "Learnbay's GenAI & Agentic AI Master Program for working professionals: build AI agents, RAG and LLMOps projects in 28 weeks, with Microsoft certification.",
    },
    partners: ["microsoft"],
    // from: p. 4; goal: the page's own (the brochure's roles are one list per specialisation); skills: pp. 7 and 28
    roadmap: {
        from: "Techno-Functional Professional",
        goal: "GenAI & Agentic AI Specialist",
        duration: "28 weeks",
        steps: ["Live classes", "Projects", "Mentorship"],
        heading: "GenAI and agent skills, built in 28 weeks",
        skills: ["Python for AI", "GenAI Foundations", "LLM Apps and RAG", "AI Agents", "LLMOps and Guardrails", "Business Automation"],
        terms: ["Term 1", "Term 2", "Term 3", "Term 4", "Term 5", "Terms 6-7"],
        icons: [Code2, BrainCircuit, FileText, Bot, Shield, Network],
    },
    // p. 3
    promise: "Start with what you know. Finish with AI you can show.",
    // the page's own question and definition; what the program teaches: pp. 1, 3 and 4
    answer: {
        tag: "What this program teaches",
        h2: "What Are Generative AI and Agentic AI?",
        lead: "Generative AI creates new text, code and images from a prompt, using large language models (LLMs). Agentic AI goes a step further: an AI agent plans a task, calls tools and APIs, and acts on the result with a person in control. Learnbay's GenAI and Agentic AI Master Program teaches working professionals to build both for their own industry in 28 weeks of live classes, starting with Python, through 12 hands-on projects and with Microsoft certification.",
        points: [
            { title: "Build GenAI apps", body: "Assistants that answer from company documents and show their source." },
            { title: "Design AI agents", body: "Agents that work across your business systems, with a person in control." },
            { title: "Launch and monitor", body: "Take your solution live, and keep it safe and affordable." },
        ],
    },
    // pp. 39, 42, 45, 48 and 51: one from each specialisation
    problems: {
        title: "Real Problems From Five Industries. You Build the Answer.",
        lede: "One from each specialisation. Every specialisation has three to choose from.",
        items: [
            { problem: "One wrong payroll entry can affect hundreds of people.", build: "The Payroll Error Catcher" },
            { problem: "Critical reports still depend on old macros that only one person understands.", build: "The Macro-to-Agent Makeover" },
            { problem: "When a machine stops, the answer is buried in manuals and old logs.", build: "The Machine Doctor" },
            { problem: "Leads sit in five tools and nobody knows whom to call first.", build: "The Pipeline Engine" },
            { problem: "Missed calls become missed appointments.", build: "The Patient Access Agent" },
        ],
    },
    // pp. 6, 10, 11, 52 and 53 (why), 4 and 5 (who), 4, 57 and 58 (is it for you)
    why: {
        tag: "Built for people who know their process",
        title: "Why Learn GenAI and Agentic AI With Learnbay?",
        lede: "Five reasons working professionals join this master program, and the career support behind it.",
        why: [
            { Icon: Briefcase, title: "AI for your own industry", body: "Your specialisation has its own topics, projects and capstones." },
            { Icon: Layers, title: "12 hands-on projects", body: "Then a capstone. Choose one of three in your specialisation." },
            { Icon: Rocket, title: "AI Co-Lab experience", body: "Work on a real problem with a startup team." },
            { Icon: Wrench, title: "Bring your own project", body: "Work on a problem you care about, with expert guidance and mentorship." },
            { Icon: Sparkles, title: "3-year flexible subscription", body: "Re-enter, upgrade and refresh your skills as AI evolves." },
            { Icon: Target, title: "Interview prep and job referrals", body: "5 mock interviews, resume help, and support until you are placed." },
        ],
        who: [
            { Icon: Layers, title: "Business systems", body: "You run or support HR, ERP, CRM or hospital systems." },
            { Icon: Network, title: "Automation", body: "You build bots and workflows, and want to add AI." },
            { Icon: FileText, title: "Reporting", body: "You prepare the reports your team works with." },
            { Icon: Table2, title: "Macros", body: "You know the macros and formulas nobody else understands." },
        ],
        yes: ["You have 1+ years with business systems, automation or reporting", "You are new to coding: Python is taught from the start", "You want to build AI agents for your own industry"],
        no: ["You want DSA practice: this program has no DSA", "You only want recorded videos: classes here are 100% live", "You have less than 1 year of work experience"],
        fitTitle: "Is this program right for you?",
    },
    // p. 2; the average hike is the page's own claim
    highlights: ["40,000+ professionals upskilled", "129%* average salary hike", "9,000+ career transitions", "350+ companies where our learners work"],
    // p. 3
    outcomes: {
        title: "Finish With AI You Can Show",
        lede: "Five things you can do by the end, and where the program teaches each one.",
        how: [
            { body: "Python, Pandas, REST APIs and Git", terms: "Term 1" },
            { body: "RAG, LangChain and Pinecone", terms: "Term 3" },
            { body: "LangGraph, CrewAI and MCP", terms: "Term 4" },
            { body: "UiPath, Power Automate and Copilot Studio", terms: "Term 6" },
            { body: "Monitoring, cost control and your capstone", terms: "Terms 5 and 8" },
        ],
    },
    // pp. 52 and 53
    placement: {
        h2Before: "Get Ready for Your AI ",
        h2Key: "Interviews",
        cards: [
            { title: "An industry AI portfolio", body: "Your projects and capstone, in one place.", icon: "briefcase" },
            { title: "Resume and LinkedIn positioning", body: "For techno-functional AI roles.", icon: "resume" },
            { title: "5 mock interviews", body: "With an industry expert, in your specialisation: technical and HR rounds, with detailed feedback.", icon: "interview" },
            { title: "Direct job referrals", body: "We refer you to hiring companies, including for roles not posted to job boards, with complete support until you are placed.", icon: "calls" },
        ],
    },
    // p. 9
    projects: {
        title: "12 Hands-on GenAI and AI Agent Projects, One or More in Every Term",
        lede: "Four of them come in your version, for the specialisation you choose.",
        groups: [
            { label: "Python and GenAI", terms: [1, 2, 3] },
            { label: "Agents and going live", terms: [4, 5] },
            { label: "Automation and your industry", terms: [6, 7, 8] },
        ],
    },
    // p. 10
    colab: {
        title: "Build Your Capstone With a Startup Team",
        line: "Solve one real problem in your industry, from first idea to final pitch.",
        steps: [
            { title: "Define it", body: "The user, the problem and the measure of success." },
            { title: "Build with a startup team", body: "Work on a real problem together." },
            { title: "Test with users", body: "Measure and improve." },
            { title: "Present to an industry panel", body: "Show your work and handle questions." },
        ],
        gains: ["2 Industry Project Certificates", "Something real to show in an interview or at work"],
    },
    // p. 11
    theme: {
        tag: "Bring your own project",
        title: "Bring Your Own Problem, Leave With a Solution",
        line: "Use a problem from your own work.",
        items: [
            { title: "You bring", body: "Your problem and your industry knowledge.", terms: "" },
            { title: "We bring", body: "Expert guidance and mentorship.", terms: "" },
            { title: "You build", body: "An AI solution for a problem you care about.", terms: "" },
        ],
    },
    // p. 8
    tools: {
        title: "23 Tools, From Python to AI Agents",
        lede: "What you use, and what you use it for.",
        groups: [
            { label: "Terms 1 and 6: Python, data and code", items: ["Python", "Pandas", "SQL", "REST APIs", "Git"], use: "Clean business data and connect your systems" },
            { label: "Terms 2 and 3: AI models", items: ["GPT", "Claude", "Gemini", "Hugging Face"], use: "Compare models and choose the right one" },
            { label: "Term 3: AI that knows your documents", items: ["LangChain", "LlamaIndex", "Pinecone"], use: "Answer from company documents, with the source" },
            { label: "Term 4: AI agents", items: ["LangGraph", "CrewAI", "MCP"], use: "Build agents that share the work and use real tools" },
            { label: "Terms 4 and 6: Automation platforms", items: ["UiPath", "Power Automate", "Copilot Studio", "n8n"], use: "Add agents to the workflows you already run" },
            { label: "Terms 3 to 5: Cloud and going live", items: ["Microsoft Foundry", "AWS", "FastAPI", "Docker"], use: "Put your assistant in front of real users" },
        ],
    },
    // p. 7
    syllabus: { title: "GenAI and Agentic AI Syllabus: 28 Weeks, Term by Term", lede: "Python taught from the start, no DSA, and three weeks on the industry you choose." },
    // pp. 4, 10 and 56
    certification: {
        h2: "Get Certified With Microsoft and AI Co-Lab",
        points: ["Certificates from Microsoft and AI Co-Lab", "12 projects, from Python to AI agents", "One capstone in your specialisation"],
        others: [
            { title: "Microsoft Certification", body: "Globally recognised credentials backed by Microsoft." },
            { title: "2 AI Co-Lab Project Certificates", body: "Work on real AI startup projects and earn 2 Industry Project Certificates." },
        ],
        deck: ["microsoft", "capstone", "colab"],
    },
    // p. 59
    fee: {
        amount: "₹1,59,000",
        gst: "+ GST",
        emi: "No-cost EMI available",
        detail: "One fee. Pay at once, or in no-cost EMIs over 6, 9 or 12 months.",
        covers: ["Live, instructor-led classes", "12 hands-on projects", "A capstone in your specialisation", "AI Co-Lab experience", "3-year flexible subscription", "5 mock interview sessions", "Resume help and job referrals", "Microsoft certification"],
        cta: "Check EMI Options",
    },
    // p. 58
    admission: {
        body: "Your Program Advisor checks that the program fits your background and goal before you join.",
        steps: [
            { title: "Attend a demo class", line: "Sit in a live class and see how it's taught. Then decide." },
            { title: "Talk to your Program Advisor", line: "Your background, your goal, and which specialisation fits you." },
            { title: "Get your offer", line: "Block your seat in the next batch." },
        ],
        before: [
            { title: "Bring your experience", body: "1+ years with business systems, automation or reporting." },
            { title: "Plan for 28 weeks", body: "Live classes, plus practice time on your projects." },
            { title: "You won't learn alone", body: "Live instructors and project mentorship." },
            { title: "Think about your industry", body: "You choose one of five specialisations." },
        ],
    },
    // p. 57, then pp. 3 to 11, 36 and 52 to 59
    faq: [
        {
            id: "course",
            label: "The program",
            items: [
                {
                    q: "Which is the right generative AI and agentic AI course for working professionals?",
                    a: "If you work with business systems, automation, reporting or macros, Learnbay's GenAI and Agentic AI Master Program is built for you: 28 weeks of 100% live classes, Python taught from the start, 12 hands-on projects, a specialisation in your own industry and Microsoft certification.",
                },
                { q: "What is the difference between generative AI and agentic AI?", a: "Generative AI creates new text, code and images from a prompt, using large language models (LLMs). Agentic AI goes a step further: an AI agent plans a task, calls tools and APIs, and acts on the result with a person in control. This program teaches both: Term 3 is Advanced Generative AI and Term 4 is Agentic AI & Automation." },
                { q: "Do I need coding experience to join?", a: "No. Python is taught from the start, and there is no DSA." },
                { q: "Who can join the GenAI and Agentic AI Master Program?", a: "Techno-functional professionals with 1+ years of experience who work with business systems, automation, reporting or macros. For example, HRIS analysts, RPA developers, SAP and ERP consultants, CRM and MarTech specialists, and hospital IT professionals." },
                { q: "What is the duration of the master program?", a: "28 weeks, in 8 terms. Plan for live classes, plus practice time on your projects." },
                { q: "Are the classes live or recorded?", a: "Live, by an instructor. All classes are 100% live and interactive. Attend a demo class to sit in one yourself." },
                { q: "Which AI agent and GenAI tools will I learn?", a: "23 tools, including Python, SQL, GPT, Claude, LangChain, LangGraph, CrewAI, MCP, UiPath, Power Automate, Copilot Studio, n8n, Microsoft Foundry and AWS." },
                { q: "What is the 3-year flexible subscription?", a: "It lets you keep learning after the program ends. You can join again when you need to, add new skills as AI moves and go over what you learned." },
            ],
        },
        {
            id: "domain",
            label: "Specialisations",
            items: [
                { q: "Which industry specialisation can I choose?", a: "One of five: HR, BFSI, Manufacturing & Supply Chain, Marketing or Healthcare. Pick the industry you know. Your Program Advisor can help you choose." },
                { q: "What do I do in my specialisation?", a: "In Term 7, weeks 24 to 26, you study your industry's own topics and solve one focused problem in a week with sample data. Four of the 12 projects also come in a version for your industry." },
                { q: "Which AI roles can I aim for after this program?", a: "It depends on your specialisation. Examples are HR AI Automation Specialist, Agentic Automation Developer, SAP and AI Solution Consultant, GTM Engineer and Healthcare AI Analyst." },
            ],
        },
        {
            id: "projects",
            label: "Projects and capstone",
            items: [
                { q: "Which agentic AI projects will I build?", a: "12 projects and a capstone. The projects run from your first automation in Python to an assistant for company documents, a team of AI agents and a voice agent you can call." },
                { q: "How many capstone projects are there?", a: "15 in total, three in each specialisation. You choose one from your specialisation and make it your own." },
                { q: "How does the AI Co-Lab capstone work?", a: "In weeks 27 and 28 you work on a real problem with a startup team. You define it, build it, test it with users and present it to an industry panel." },
                { q: "Can I bring my own project?", a: "Yes. Bring a problem you care about, and we bring expert guidance and mentorship to turn it into an AI solution." },
            ],
        },
        {
            id: "payments",
            label: "Fee and scholarships",
            items: [{ q: "What is the fee of the GenAI and Agentic AI Master Program, and can I pay in EMIs?", a: "The program fee is ₹1,59,000 + GST. You can pay at once, or in no-cost EMIs over 6, 9 or 12 months." }],
        },
        {
            id: "certifications",
            label: "Certificates",
            items: [{ q: "Which certification do I get after this course?", a: "Microsoft certification, globally recognised credentials backed by Microsoft, plus 2 Industry Project Certificates from AI Co-Lab." }],
        },
        {
            id: "jobs",
            label: "Career support",
            items: [
                { q: "Will the program help me prepare for AI job interviews?", a: "Yes. You practise scenario and project interviews, and take 5 mock sessions with an industry expert, in your chosen specialisation, with detailed feedback." },
                { q: "How do job referrals and placement support work?", a: "Learnbay refers you directly to hiring companies, with complete support until you are placed. The jobs match your profile and domain, and some are not posted to job boards." },
            ],
        },
    ],
    reviews: ["Shruti Agarwal", "Paul Anand", "aadityaaryann", "Divya Dev Singh", "Abhishek", "Noor Khan", "Kanika", "Laxmi Pathak"],
    schema: {
        audience: "Techno-functional professionals with 1+ years who work with business systems, automation, reporting or macros",
        prerequisites: "1+ years with business systems, automation or reporting. No coding needed: Python is taught from the start.",
        credential: "Microsoft certification and 2 AI Co-Lab project certificates",
    },
};
