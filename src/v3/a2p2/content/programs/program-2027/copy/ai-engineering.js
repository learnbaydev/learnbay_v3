import { Bot, BrainCircuit, Cloud, Code2, FileText, GitPullRequest, Layers, Network, Rocket, ScanEye, Shield, Sparkles, Target, Wrench } from "@/v3/a2p2/components/icons";
/**
 * AI Engineering with GenAI & Agentic AI. Source of every fact: "01 AI Engineering with GenAI and Agentic AI.pdf" (2027,
 * 50 pages), page numbers beside each part. The syllabus, projects and capstones are in ../data/ai-engineering.ts.
 */
export const aiEngineeringCopy = {
    key: "ai-engineering",
    interest: "Data Science & AI Courses",
    keeps: "/ai-engineering-master-program",
    name: "AI Engineering with GenAI & Agentic AI",
    // cover
    h1: "AI Engineering with GenAI & Agentic AI",
    titleLines: ["AI Engineering", "with GenAI & Agentic AI"],
    intro: "Go from writing code to engineering AI products",
    facts: "32 weeks, 12 hands-on projects, 3 career tracks",
    meta: {
        // SEO 31 Dec 2026: "ai engineer course" (Semrush IN 2,900, KD 17) first; the live title's "AI Engineering" stays in the description
        title: "AI Engineer Course with GenAI & Agentic AI | Learnbay",
        description: "Learnbay's AI engineering course: 32 weeks live, Python to RAG, AI agents, LLMOps, system design and DSA. 12 projects, 3 tracks, Microsoft certification.",
    },
    partners: ["microsoft"],
    // from: p. 5; goal: "Become an AI engineer in 32 weeks", p. 5 (the brochure has no roles page); skills: p. 10
    roadmap: {
        from: "Tech Professional",
        goal: "AI Engineer",
        duration: "32 weeks",
        heading: "Your AI engineer roadmap: skills you'll build in 32 weeks",
        skills: ["Python for AI", "ML and Transformers", "LLM Apps and RAG", "AI Agents", "LLMOps and Guardrails", "System Design and DSA"],
        terms: ["Term 1", "Term 2", "Term 3", "Term 4", "Term 5", "Terms 6-7"],
        icons: [Code2, BrainCircuit, FileText, Bot, Shield, Network],
    },
    // p. 8
    promise: "You already build software. Now build AI products.",
    // p. 5 and the three pillars on the cover
    answer: {
        tag: "The program in short",
        h2: "What Is AI Engineering with GenAI & Agentic AI?",
        lead: "AI Engineering with GenAI & Agentic AI is Learnbay's 32-week, 100% live AI engineering course that takes you from Python to a live AI product. It is for developers, Cloud, DevOps and QA professionals with 1+ years of experience and basic coding. You build 12 hands-on projects across 8 terms and specialise in one of three tracks. You finish with a capstone and get certified with Microsoft.",
        points: [
            { title: "Build", body: "LLM apps, RAG and AI agents." },
            { title: "Ship", body: "Docker, CI/CD and guardrails." },
            { title: "Scale", body: "AI system design and DSA." },
        ],
    },
    // p. 3
    problems: {
        title: "Real Engineering Problems. You Build the Answer.",
        lede: "Pick one of these, or another from the list, as your capstone. There are 12 to choose from.",
        items: [
            { problem: "Outages wake engineers at night and cost businesses money.", build: "The Self-Healing Cloud" },
            { problem: "Using one large model for every request is slow and expensive.", build: "The AI Traffic Controller" },
            { problem: "One bad AI release can damage customer trust.", build: "The Release Gatekeeper" },
            { problem: "Banks, factories and hospitals cannot send private data outside.", build: "The Offline AI Assistant" },
            { problem: "Testing takes longer than building, so bugs reach customers.", build: "The Bug Hunter Squad" },
        ],
    },
    // pp. 7, 42 and 43 (why), 8 (who, yes), 5, 8 and 47 (no)
    why: {
        tag: "Built for tech professionals",
        title: "Why Learn AI Engineering With Learnbay?",
        lede: "Five reasons to choose this AI engineer program, and the career support behind it.",
        why: [
            { Icon: Sparkles, title: "GenAI, agents, system design and DSA", body: "One program takes you from Python to a live AI product." },
            { Icon: Layers, title: "12 hands-on projects", body: "Then a capstone on your track. Choose one of 12 and make it your own." },
            { Icon: Rocket, title: "AI Co-Lab experience", body: "Work on real AI startup projects and earn 2 project certificates." },
            { Icon: Wrench, title: "Bring your own project", body: "Get 1:1 expert guidance to turn your own problem into an AI product." },
            { Icon: BrainCircuit, title: "3-year flexible subscription", body: "Re-enter, upgrade and refresh skills as AI evolves." },
            { Icon: Target, title: "Interview prep and job referrals", body: "5 mock interviews, resume help, and support until you are placed." },
        ],
        who: [
            { Icon: Code2, title: "Developers", body: "AI product back ends and developer copilots." },
            { Icon: Cloud, title: "Cloud professionals", body: "AI services that scale on AWS and Azure." },
            { Icon: GitPullRequest, title: "DevOps professionals", body: "AIOps agents, and AI inside CI/CD pipelines." },
            { Icon: ScanEye, title: "QA professionals", body: "LLM and agent testing, and test automation." },
        ],
        yes: ["You know basic coding and want to work on AI products", "You want to build and run agents, not only use chatbots", "You want system design and DSA practice for interviews"],
        no: ["You have never written code: you need basic coding to join", "You only want recorded videos: classes here are 100% live", "You have less than 1 year of experience in a tech role"],
        fitTitle: "Is this program right for you?",
    },
    // pp. 2 and 5
    highlights: ["40,000+ professionals upskilled", "9,000+ career transitions", "350+ companies where our learners work", "12 hands-on projects, plus a capstone"],
    // p. 4
    outcomes: {
        title: "Finish With Products You Can Show",
        lede: "Five things you can do by the end, and where the program teaches each one.",
        how: [
            { body: "Prompts, LLMs, RAG, LangGraph, CrewAI and MCP", terms: "Terms 3-4" },
            { body: "Gateways, fallbacks, caching, queues and event-driven AI", terms: "Term 6" },
            { body: "FastAPI, GitHub Actions, tracing and red teaming", terms: "Term 5" },
            { body: "Arrays to dynamic programming, plus design reviews", terms: "Terms 6-7" },
            { body: "Your projects on GitHub and one capstone on your track", terms: "Term 8" },
        ],
    },
    // pp. 6 and 34
    tracks: {
        tag: "Choose your track",
        title: "Three Tracks. Pick the One You Work In.",
        lede: "Seven terms are shared. In Term 8, you specialise in your own field.",
        items: [
            {
                title: "Developer Track",
                who: "For developers",
                body: "Your track project: write a product design.",
                points: ["AI product back ends and developer copilots", "Design reviews and trade-off documents", "System design interview practice"],
            },
            {
                title: "Cloud & DevOps Track",
                who: "For Cloud and DevOps professionals",
                body: "Your track project: auto-scale an AI service.",
                points: ["Kubernetes for AI workloads and GPU scaling", "AIOps agents that watch and repair systems", "AI inside CI/CD pipelines"],
            },
            {
                title: "QA Track",
                who: "For QA professionals",
                body: "Your track project: build an AI test suite.",
                points: ["LLM and agent testing", "Red teaming and safety testing", "AI-driven test automation"],
            },
        ],
    },
    // pp. 42 and 43
    placement: {
        h2Before: "Get Ready for AI Engineering ",
        h2Key: "Interviews",
        cards: [
            { title: "A GitHub portfolio", body: "Your projects and capstone, in one place.", icon: "briefcase" },
            { title: "Resume and LinkedIn reviews", body: "ATS-friendly, built around your skills and track.", icon: "resume" },
            { title: "5 mock interviews", body: "With an industry expert: technical and HR rounds, with detailed feedback.", icon: "interview" },
            { title: "Direct job referrals", body: "Your profile goes straight to decision makers at hiring companies, with complete support until you are placed.", icon: "calls" },
        ],
    },
    // pp. 12 and 5
    projects: {
        title: "12 Hands-on AI Engineering Projects, One or More in Every Term",
        lede: "Each project ends with something you can run and show.",
        groups: [
            { label: "Python, GenAI and agents", terms: [1, 2, 3, 4] },
            { label: "LLMOps and system design", terms: [5, 6] },
            { label: "DSA and your track", terms: [7, 8] },
        ],
    },
    // p. 35
    capstones: {
        title: "Pick the Product You Want to Be Known For",
        lede: "12 capstones. You choose one and make it your own.",
        areas: [
            { label: "Agents that run engineering work", items: ["The Self-Healing Cloud", "The AI Software Team", "The Cloud Bill Cutter"] },
            { label: "Platforms and infrastructure", items: ["The Enterprise Brain", "The AI Traffic Controller", "The Offline AI Assistant"] },
            { label: "Quality and code", items: ["The Release Gatekeeper", "The Bug Hunter Squad", "The Old Code Translator"] },
            { label: "Products for customers", items: ["The Voice Agent for Bharat", "The Prior-Approval Accelerator", "The Shopping Agent"] },
        ],
    },
    // p. 13
    colab: {
        title: "Build Your Capstone With a Startup Team",
        line: "Work on real AI startup projects in the last weeks of the program.",
        steps: [
            { title: "Scope it", body: "Define the problem, the users and the success measure." },
            { title: "Build with a startup team", body: "Plan the architecture, then build the app or agents." },
            { title: "Deploy and monitor", body: "Put your product live and watch how it performs." },
            { title: "Present to a panel", body: "Show your work and handle their questions." },
        ],
        gains: ["2 AI Co-Lab certificates", "Something real to show in an interview or at work"],
    },
    // p. 14
    theme: {
        tag: "Bring your own project",
        title: "Bring Your Own Problem, Leave With a Product",
        line: "It can be a work or a business problem.",
        items: [
            { title: "You bring", body: "Your problem and your engineering experience.", terms: "" },
            { title: "We bring", body: "1:1 expert guidance and mentorship.", terms: "" },
            { title: "You build", body: "An AI product for a problem you care about.", terms: "" },
        ],
    },
    // p. 11
    tools: {
        title: "17 Tools AI Engineers Use",
        lede: "What you use, and what you use it for.",
        groups: [
            { label: "Python and models", items: ["Python", "PyTorch", "Hugging Face"], use: "Write AI services, and train and tune models" },
            { label: "LLM apps and RAG", items: ["LangChain", "LlamaIndex", "Pinecone"], use: "Connect models to your documents and code" },
            { label: "AI agents", items: ["LangGraph", "CrewAI", "Microsoft Agent Framework", "MCP"], use: "Build agents that plan, act and use real tools" },
            { label: "Back end and data flow", items: ["FastAPI", "Kafka", "Redis"], use: "Keep AI services fast when traffic jumps" },
            { label: "Cloud and release", items: ["Docker", "GitHub Actions", "AWS", "Azure"], use: "Test, package and release AI to real users" },
        ],
    },
    // pp. 10 and 5
    syllabus: { title: "AI Engineering Syllabus: Your 32 Weeks, Term by Term", lede: "17 weeks of Python, GenAI and agents, 8 weeks of LLMOps and system design, then 7 weeks of DSA, your track and capstone." },
    // pp. 46, 5 and 7
    certification: {
        h2: "Get Certified With Microsoft",
        points: ["Certificates from Microsoft and AI Co-Lab", "12 projects, from Python to live AI products", "One capstone, live, on your track"],
        others: [
            { title: "Microsoft Certifications", body: "Globally recognised credentials backed by Microsoft." },
            { title: "2 AI Co-Lab Project Certificates", body: "They boost your credibility in the IT sector and enhance your career prospects." },
        ],
        deck: ["microsoft", "colab"],
    },
    // p. 49
    fee: {
        amount: "₹1,59,000",
        gst: "+ GST",
        emi: "No-cost EMI from ₹7,999/month",
        detail: "One fee, everything included. Pay at once, or in no-cost EMIs. Questions on fee or EMI? Call your Program Advisor.",
        covers: ["Live, instructor-led classes", "12 hands-on projects", "A capstone on your track", "AI Co-Lab experience", "3-year flexible subscription", "5 mock interviews", "Resume help and job referrals", "Microsoft certification"],
    },
    // p. 48
    admission: {
        body: "We check that the program fits your background and goal before you join.",
        steps: [
            { title: "Attend a demo class", line: "Sit in a live class and see how it's taught. Then decide." },
            { title: "Talk to your Program Advisor", line: "Your background, your goal, and which track fits you." },
            { title: "Get your offer", line: "Block your seat in the next batch." },
        ],
        before: [
            { title: "Bring basic coding", body: "Term 1 builds the Python you need for AI." },
            { title: "Plan for 32 weeks", body: "Live classes, plus practice time on your projects." },
            { title: "You won't learn alone", body: "Live instructors and 1:1 project guidance." },
            { title: "Think about your track", body: "You choose one of three in Term 8." },
        ],
    },
    // p. 47, then pp. 5, 6, 7, 8, 11, 13, 14, 35, 42, 43, 46 and 49
    faq: [
        {
            id: "program",
            label: "The program",
            items: [
                { q: "Which is the best AI engineer course for working tech professionals in India?", a: "Pick one that is live, builds real projects and ends with a product you can show. Learnbay's AI Engineering with GenAI & Agentic AI is 32 weeks of 100% live classes, with 12 hands-on projects, three career tracks, a capstone and Microsoft certification. Learnbay has trained working professionals since 2015, from its Bengaluru HQ." },
                { q: "How do I become an AI engineer if I already work in tech?", a: "Add GenAI, LLM systems and AI agents to the skills you have. This program does it in 32 weeks: Python for AI, machine learning and Transformers, LLM apps and RAG, AI agents, LLMOps and guardrails, then AI system design and DSA, with a project in every term." },
                { q: "Who can join this AI engineer program?", a: "Developers, Cloud, DevOps and QA professionals with 1+ years of experience and basic coding. Your Program Advisor checks your background and goal with you before you join." },
                { q: "Do I need to know coding?", a: "Yes, basic coding. Term 1 builds the Python you need for AI. The program is for developers, Cloud, DevOps and QA professionals with 1+ years of experience." },
                { q: "Which track is right for me?", a: "Pick the one you work in: Developer, Cloud & DevOps or QA. Seven terms are shared, and you choose your track in Term 8. Your Program Advisor can help you decide." },
                { q: "Are classes live or recorded?", a: "100% live, instructor-led classes. Attend a demo class to sit in one yourself." },
                { q: "How long is the AI engineering course?", a: "32 weeks, across 8 terms: 17 weeks of Python, GenAI and agents, 8 weeks of LLMOps and system design, then 7 weeks of DSA, your track and capstone. Plan for live classes, plus practice time on your projects." },
                { q: "Which tools will I use?", a: "17 tools, including Python, PyTorch, LangChain, LangGraph, CrewAI, MCP, FastAPI, Docker, AWS and Azure." },
                // the DSA searches now land here: the old DSA pages redirect to this program (redirect plan, 31 Dec 2026)
                { q: "Which is the best DSA course in India for AI engineering roles?", a: "Pick one that teaches DSA beside system design and real AI projects. In Learnbay's AI Engineering with GenAI & Agentic AI, Term 7 is Data Structures & Algorithms, after AI system design, and you solve DSA and system design problems the way interviews ask them, with 5 mock interviews." },
                { q: "What is the 3-year flexible subscription?", a: "It lets you keep learning after the program ends. You can join again when you need to, add new skills as AI moves and go over what you learned." },
            ],
        },
        {
            id: "projects",
            label: "Projects and capstone",
            items: [
                { q: "What will I actually build?", a: "12 projects and a capstone. The projects run from a clean error report made from raw server logs to an LLM API that stays fast when traffic jumps." },
                { q: "How does the capstone work?", a: "You choose one of 12 capstones and build it with a startup team in AI Co-Lab. You put your product live, watch how it performs and present it to a panel." },
                { q: "Can I bring my own project?", a: "Yes. Bring your own work or business problem and get 1:1 expert guidance to turn it into an AI product." },
            ],
        },
        {
            id: "career",
            label: "Certificate, career and fee",
            items: [
                { q: "Will it help with interviews?", a: "Yes. You practise DSA and system design, and take 5 mock interviews with an industry expert, with detailed feedback." },
                { q: "Does the program include placement support and job referrals?", a: "Yes. You get a GitHub portfolio, resume and LinkedIn reviews, 5 mock interviews and direct job referrals. Learnbay refers you directly to hiring companies, with complete support until you are placed. The jobs match your profile and track, and some are not posted to job boards." },
                { q: "Which AI engineering certification do I get?", a: "Microsoft certification, plus 2 AI Co-Lab project certificates." },
                { q: "What is the AI engineering course fee, and can I pay in EMIs?", a: "The program fee is ₹1,59,000 + GST, with everything included. You can pay at once, or in no-cost EMIs from ₹7,999/month." },
            ],
        },
    ],
    reviews: ["Gobind Gupta", "Rahul Anand", "Paul Anand", "Dogiparthi Haritha", "Vishal Verma", "Nikhil Goyal", "Abhishek", "Jitender Ratra"],
    schema: {
        audience: "Developers, Cloud, DevOps and QA professionals with 1+ years of experience",
        prerequisites: "1+ years of experience in a tech role, and basic coding.",
        credential: "Microsoft certification and 2 AI Co-Lab project certificates",
    },
};
