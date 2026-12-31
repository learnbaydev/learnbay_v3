import { BadgeCheck, BarChart3, Briefcase, Building2, FileText, IndianRupee, LockKeyhole, MonitorPlay, ScanEye, Search, Shield, Sparkles, Target } from "@/v3/a2p2/components/icons";
/**
 * AI for Banking and Finance (the name on the client's sheet; its brochure calls it "AI for BFSI Professionals"). Source of
 * every fact: the client's updated brochure of 31 Dec 2026, "3 Learnbay_AI_for_BFSI_Brochure_2027_redesign_v7.pdf" (28 pages),
 * page numbers beside each part. The syllabus and projects are in ../data/finance.ts. The brochure has no roles page, tracks or
 * capstones, so those parts are left out.
 * Updated the same day from the client's second set (folder "A2p2"): 16 weeks, IIT Patna, 3 mock interviews and 1 year of job support.
 * Page numbers without a note are the first set's.
 */
export const financeCopy = {
    key: "finance",
    interest: "Data Science & AI Courses",
    keeps: "/datascience/data-science-for-bfsi-professional",
    live: "/ai-course-for-bfsi-professionals",
    name: "AI for Banking and Finance",
    unit: "Module",
    // the client's sheet; the line and the figures are the cover's
    h1: "AI for Banking and Finance",
    titleLines: ["AI for Banking", "and Finance"],
    intro: "Answer loan questions with the policy section beside every answer",
    facts: "16 weeks, 4 projects, no coding needed",
    meta: {
        title: "AI for Banking and Finance | AI Course for BFSI Professionals",
        description: "AI course for BFSI professionals: 16 weeks live online, no coding. Build a loan policy assistant and an underwriter brief agent team. IIT Patna certified.",
    },
    partners: ["iitPatna"],
    // p. 6; the brochure names no job title, so the goal is a plain one that fits p. 5
    roadmap: {
        steps: ["Live classes", "BFSI projects", "1:1 doubt sessions"],
        from: "BFSI Professional",
        goal: "AI-Ready BFSI Professional",
        duration: "16 weeks",
        heading: "AI skills for BFSI work, built in 16 weeks",
        skills: ["Lending Prompts", "Loan Policy Chatbots", "BFSI Pilot Planning", "Application Checks", "Underwriter Briefs", "Loan Answer Checks"],
        terms: ["Module 1", "Module 2", "Module 3", "Module 4", "Module 4", "Module 5"],
        icons: [IndianRupee, FileText, Target, Search, Building2, ScanEye],
    },
    // p. 5
    promise: "You know finance. Now add AI to it.",
    // p. 3 and the three pillars on the cover
    answer: {
        tag: "The program in short",
        h2: "What Is AI for Banking and Finance?",
        lead: "AI for Banking and Finance is Learnbay's 16-week, 100% live online AI course for banking, financial services and insurance (BFSI) professionals with 1+ years of experience. In 5 modules with 4 projects, you build a loan policy chat assistant, plan an AI pilot and create an agent team that briefs the underwriter. No coding is needed.",
        points: [
            { title: "Answer loan questions", body: "A chatbot that shows the policy section." },
            { title: "Plan an AI pilot", body: "Value, readiness and the rules that apply." },
            { title: "Brief the underwriter", body: "Three AI agents, one human decision." },
        ],
    },
    // p. 5, "What you will use it for"
    problems: {
        tag: "What you will use it for",
        title: "How You Will Use AI in Banking and Finance",
        lede: "Four uses, from loan rules to the underwriter's brief, and the project you build for each one.",
        items: [
            { problem: "Ask your policy documents and see the section behind every answer.", build: "Loan policy chat assistant" },
            { problem: "Choose one AI pilot and check the rules that apply to it.", build: "AI pilot brief for your organisation" },
            { problem: "Give the underwriter a brief, always worded as an estimate.", build: "Underwriter brief agent team" },
            { problem: "Score how often your loan policy assistant answers correctly.", build: "Quality review of your loan policy chat assistant" },
        ],
    },
    // pp. 3, 5, 8, 12, 15, 17, 22, 24 and 27
    why: {
        tag: "Built around BFSI work",
        title: "Why Learn AI for Banking and Finance With Learnbay?",
        lede: "Five reasons to join this program, and the career support behind it.",
        why: [
            { Icon: Building2, title: "Made for BFSI work", body: "You practise on loan policies, a loan application and an underwriter's brief." },
            { Icon: Sparkles, title: "No coding needed", body: "You work in natural language, and build AI agents in a no-code tool." },
            { Icon: LockKeyhole, title: "DPDP Act and RBI guidance", body: "Know the rules that apply before you take an AI pilot to your management." },
            { Icon: MonitorPlay, title: "Live online, with 1:1 support", body: "Instructor-led classes, 1:1 mentorship and doubt sessions." },
            { Icon: BadgeCheck, title: "IIT Patna certification", body: "From Vishlesan i-Hub Foundation, IIT Patna." },
            { Icon: Briefcase, title: "1 year of job support", body: "3 mock interviews, unlimited job access, resume and LinkedIn reviews, and 1:1 career counselling." },
        ],
        whoTitle: "Who Is This Program For?",
        who: [
            { Icon: IndianRupee, title: "Banking", body: "Answer questions about loan rules and show the policy section." },
            { Icon: BarChart3, title: "Financial services", body: "Plan an AI pilot with RBI's 2026 guidance in mind." },
            { Icon: Shield, title: "Insurance", body: "Score your own team's tasks and pick one for an AI pilot." },
        ],
        yes: ["You work in banking, financial services or insurance", "You want to use AI on loan policies, applications and briefs", "You have never written code. None is needed"],
        no: ["You want to learn to code: this program needs no coding", "You only want recorded videos: classes here are live", "You have less than 1 year of experience in banking, financial services or insurance"],
        fitTitle: "Is this program right for you?",
    },
    // pp. 2 and 8
    highlights: ["40,000+ professionals upskilled", "9,000+ career transitions", "350+ companies where our learners work", "4 projects, built around BFSI work"],
    // p. 4, with the topics and projects of pp. 10 to 21
    outcomes: {
        title: "Finish Ready to Use AI in BFSI Work",
        lede: "Five outcomes, one for each module.",
        // the program's own work first, then the brochure's line for the module (data file) under it (client, 31 Dec 2026: "domain wise")
        how: [
            { title: "Write prompts for everyday banking and lending tasks", terms: "Module 1" },
            { title: "Build a loan policy assistant that shows the policy section", terms: "Module 2" },
            { title: "Score your team's tasks, choose one AI pilot and write its compliance note", terms: "Module 3" },
            { title: "Set up three AI agents that check a loan application and brief the underwriter", terms: "Module 4" },
            { title: "Score how often your loan policy assistant answers correctly, and learn the KPIs: accuracy, latency, cost and drift", terms: "Module 5" },
        ],
    },
    // p. 22
    placement: {
        h2Before: "Show Your Work, at Work or in an ",
        h2Key: "Interview",
        cards: [
            { title: "A BFSI AI portfolio", body: "Your 4 projects in one place, with an AI pilot brief your management could approve. Use it to grow in your role or to move to a new one.", icon: "briefcase" },
            { title: "Resume and LinkedIn reviews", body: "Built around your BFSI experience and new skills.", icon: "resume" },
            { title: "Interview practice", body: "3 mock interviews with industry leaders.", icon: "interview" },
            { title: "1 year of job and placement support", body: "Unlimited job access, profile review and 1:1 career counselling.", icon: "calls" },
        ],
    },
    // pp. 8 and 11
    projects: {
        title: "4 Projects Built Around BFSI Work",
        lede: "Module 1 has hands-on prompt exercises in class. Each module after it has a project.",
        groups: [{ label: "Projects", terms: [2, 3, 4, 5] }],
    },
    // p. 19
    colab: {
        tag: "Your AI agent team",
        title: "Build an Underwriter Brief Team of Three AI Agents",
        line: "In a no-code tool, you first build one AI agent and give it one job. Then you grow it into a team of three.",
        steps: [
            { title: "Document checker", body: "Confirms a sample loan application is complete." },
            { title: "Eligibility analyst", body: "Works out an estimate from the loan policy." },
            { title: "Compliance reviewer", body: "Checks the wording." },
            { title: "Human underwriter", body: "Makes the decision." },
        ],
        gains: ["A brief for the underwriter, always worded as an estimate"],
    },
    // p. 9
    theme: {
        tag: "You stay in control",
        title: "AI Does the Groundwork. A Person Decides.",
        line: "From Module 2 on, every project keeps you in control.",
        items: [
            { title: "See the source", body: "The policy section is shown beside every answer.", terms: "Module 2" },
            { title: "Check the rules", body: "Your pilot plan checks personal data and sector rules first, such as RBI guidance.", terms: "Module 3" },
            { title: "Keep the final step", body: "A human underwriter makes the decision.", terms: "Module 4" },
            { title: "Measure the answers", body: "A second AI scores every answer your loan policy assistant gives.", terms: "Module 5" },
        ],
    },
    // p. 7
    tools: {
        title: "AI Tools for BFSI Work, Module by Module",
        lede: "What you use to build your loan policy assistant and underwriter brief agents.",
        groups: [
            { label: "Module 1: Models you compare", items: ["GPT", "Claude", "Gemini", "Llama", "Perplexity"], use: "Compare models, then write banking and lending prompts" },
            { label: "Module 2: Your loan policy assistant", items: ["LangChain", "LangGraph", "LangSmith", "Google Colab", "Hugging Face", "Pinecone", "Groq"], use: "The RAG pipeline behind your loan policy assistant" },
            { label: "Module 4: Your underwriter brief agents", items: ["No-code agent tool", "CRMs", "Spreadsheets"], use: "A document checker, an eligibility analyst and a compliance reviewer, connected to the tools you use" },
            { label: "Module 5: Quality and cost", items: ["LangSmith", "BI dashboards"], use: "Logs, metrics, traces, usage and cost, to keep AI like your loan policy assistant reliable" },
        ],
    },
    // p. 6
    syllabus: { title: "AI for BFSI Syllabus: 16 Weeks, Module by Module", lede: "From prompts for lending tasks to a loan policy assistant, an AI pilot brief and an underwriter brief agent team." },
    // p. 24
    certification: {
        h2: "Get Certified With IIT Patna",
        points: ["A certification from IIT Patna", "A portfolio of 4 projects to show employers", "Projects include a loan policy chat assistant and an underwriter brief agent team"],
        others: [
            { title: "IIT Patna Certification", body: "From Vishlesan i-Hub Foundation, IIT Patna." },
        ],
        deck: ["iit"],
    },
    // p. 27
    fee: {
        amount: "₹90,000",
        gst: "+ GST",
        emi: "No-cost EMI",
        detail: "One fee, everything included. Pay at once, or in no-cost EMIs over 6, 9 or 12 months. Ask your Program Advisor.",
        covers: ["Live, instructor-led classes", "5 modules in 16 weeks", "4 BFSI projects", "1:1 mentorship and doubt sessions", "Resume and LinkedIn reviews", "3 mock interviews", "1 year of job support", "IIT Patna certification"],
    },
    // p. 26
    admission: {
        body: "We check that the program fits your background and goal before you join.",
        steps: [
            { title: "Attend a demo class", line: "Sit in a live class and see how it's taught. Then decide." },
            { title: "Talk to your Program Advisor", line: "Your role, your goal, and what you want to improve at work." },
            { title: "Get your offer", line: "Block your seat in the next batch." },
        ],
        before: [
            { title: "No coding needed", body: "You can join without a coding background." },
            { title: "Plan for 16 weeks", body: "Live classes, plus practice time on your projects." },
            { title: "You won't learn alone", body: "1:1 mentorship and doubt sessions." },
            { title: "Think of one BFSI task", body: "The one you most want AI to help with." },
        ],
    },
    // p. 25, then pp. 3, 5, 7, 8, 13, 15, 16, 19, 22, 24, 26 and 27
    faq: [
        {
            id: "program",
            label: "The program",
            items: [
                { q: "Do I need to know coding?", a: "No coding is needed. You work in natural language, and you build your AI agents in a no-code tool." },
                { q: "Who can join AI for Banking and Finance?", a: "It is for banking, financial services and insurance professionals with 1+ years of experience who want to use AI in their daily work. We check your background and goal with you before you join." },
                { q: "Which is the best AI course for BFSI professionals in India?", a: "Look for live classes, real BFSI projects and a recognised certificate. Learnbay's AI for Banking and Finance gives you all three: 16 weeks of 100% live online classes, 4 BFSI projects and IIT Patna certification from Vishlesan i-Hub Foundation. No coding is needed." },
                { q: "Is it only for people who work in banks?", a: "No. It covers banking, financial services and insurance (BFSI). The assistant and the agent team use loan examples, and the AI pilot brief is about your own team." },
                { q: "Is the course online, and how are classes taught?", a: "Yes, 100% live online, by an instructor, with 1:1 doubt sessions. Attend a demo class to see one yourself." },
                { q: "How long is the AI for Banking and Finance course?", a: "16 weeks, in 5 modules. Plan for live classes, plus practice time on your projects." },
                { q: "What is the syllabus?", a: "5 modules: How AI Works and Prompting (weeks 1-2), AI on Your Own Documents (weeks 3-6), AI Strategy, Readiness & Compliance (weeks 7-8), AI Agents for Your Function (weeks 9-12) and AIOps: Keeping AI Reliable (weeks 13-16). Each module after the first ends with a project." },
                { q: "Is this a data science or data analytics course for BFSI?", a: "No. It teaches you to use AI in your banking, financial services or insurance work, with no coding. You build a loan policy chat assistant, an AI pilot brief, an underwriter brief agent team and a quality review. Not sure which program fits you? Ask your Program Advisor." },
                { q: "Which tools will I use?", a: "You compare GPT, Claude, Gemini, Llama and Perplexity. Your loan policy assistant uses LangChain, LangGraph, LangSmith, Google Colab, Hugging Face, Pinecone and Groq. You build your agents in a no-code tool, and BI dashboards show AI usage and cost." },
            ],
        },
        {
            id: "projects",
            label: "Projects",
            items: [
                { q: "What will I actually build?", a: "4 projects, one week each: a loan policy chat assistant, an AI pilot brief for your organisation, an underwriter brief agent team, and a quality review of your chat assistant." },
                { q: "How will I use AI in banking and finance work?", a: "On four everyday BFSI tasks. Ask your loan policy documents and see the section behind every answer. Choose one AI pilot and check the rules that apply. Give the underwriter a brief, always worded as an estimate. Then score how often your assistant answers correctly." },
                { q: "Does it cover generative AI and agentic AI?", a: "Yes. Module 4 shows how agentic AI goes beyond generative AI: from answering a prompt to completing a goal. You build your first AI agent in a no-code tool, then a team of three agents that briefs the underwriter. A human underwriter makes the decision." },
                { q: "Do I need documents from my own company?", a: "No. Sample loan policy documents are provided, and the agent team works on a sample loan application. For the pilot brief, you can use a sample company case if you cannot share details of your employer." },
                { q: "Does the AI decide on loan applications?", a: "No. The agent team prepares a brief for the underwriter, always worded as an estimate. A human underwriter makes the decision." },
                { q: "Does the program cover the DPDP Act and RBI rules?", a: "Yes, in Module 3. You learn what the Digital Personal Data Protection (DPDP) Act means when a team puts personal data into an AI tool, the duties that begin on 13 May 2027, and the penalties. You also cover RBI's 2026 guidance on responsible AI adoption in financial services, and how to find the rules for your own sector." },
            ],
        },
        {
            id: "career",
            label: "Certificate, career and fee",
            items: [
                { q: "Which certificate do I get?", a: "IIT Patna certification, from Vishlesan i-Hub Foundation, IIT Patna. You also leave with a portfolio of 4 projects to show employers." },
                { q: "Is there placement support after the course?", a: "Yes. You get 1 year of job and placement support with unlimited job access, profile review and 1:1 career counselling, plus resume and LinkedIn reviews and 3 mock interviews with industry leaders." },
                { q: "What is the fee for AI for Banking and Finance, and can I pay in EMIs?", a: "The program fee is ₹90,000 + GST. You can pay at once, or in no-cost EMIs over 6, 9 or 12 months. Ask your Program Advisor." },
                { q: "How do I join?", a: "Attend a demo class, talk to your Program Advisor, then block your seat in the next batch." },
            ],
        },
    ],
    reviews: ["Ram Gupta", "krishnakumar6987", "Altaf Husain Khan", "Yashoda Singh", "Udita Basak", "Prakash Muthukumar", "Sreelakshmi T M", "Md Sharjeel"],
    schema: {
        audience: "Banking, financial services and insurance professionals with 1+ years of experience",
        prerequisites: "1+ years of experience in banking, financial services or insurance. No coding is needed.",
        credential: "IIT Patna certification",
    },
};
