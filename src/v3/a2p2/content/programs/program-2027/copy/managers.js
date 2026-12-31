import { BookOpen, Briefcase, Building2, FileText, MessagesSquare, MonitorPlay, ScanEye, Sparkles, Target, TrendingUp, Users } from "@/v3/a2p2/components/icons";
/**
 * AI for Managers & Leaders. Source of every fact: the client's updated brochure of 31 Dec 2026, "2
 * Learnbay_AI_for_Managers_and_Leaders_Brochure_2027_redesign_v7.pdf" (27 pages), page numbers beside each part. The syllabus
 * and projects are in ../data/managers.ts. The brochure has no roles page, tracks or capstones, so those parts are left out.
 * The certificate is IIT Patna's (p. 26).
 * Updated the same day from the client's second set (folder "A2p2"): 16 weeks, IIT Patna, 3 mock interviews and 1 year of job support.
 * Page numbers without a note are the first set's.
 */
export const managersCopy = {
    key: "managers",
    interest: "Data Science & AI Courses",
    keeps: "/genai-agentic-ai-managers-leaders",
    name: "AI for Managers & Leaders",
    unit: "Module",
    // cover
    h1: "AI for Managers & Leaders",
    titleLines: ["AI for Managers", "& Leaders"],
    intro: "Stop watching the AI wave. Start leading it.",
    facts: "16 weeks, 4 projects, no coding needed",
    meta: {
        // SEO 31 Dec 2026: keeps the live page's title phrase ("GenAI & Agentic AI Course for Managers & Leaders"), which ranks
        // for "generative ai course for managers" and "ai course for managers" (report: seo-plan/A2P2-SEO-managers-2026-12-31.md)
        title: "GenAI & Agentic AI Course for Managers & Leaders | IIT Patna",
        description: "AI for Managers & Leaders: Learnbay's 16-week live GenAI and agentic AI leadership program. No coding, 4 projects and IIT Patna certification.",
    },
    // cover and p. 26
    partners: ["iitPatna"],
    // p. 6; the goal is a plain title, from "Now lead AI too" (p. 5) and "Show your AI leadership clearly" (p. 22)
    roadmap: {
        steps: ["Live classes", "Leadership projects", "Doubt sessions"],
        from: "Manager",
        goal: "AI Leader",
        duration: "16 weeks",
        heading: "AI skills for leaders, built in 16 weeks",
        skills: ["Management Prompts", "Handbook Assistants", "AI Pilot Planning", "AI Agent Teams", "Weekly Summaries", "Handbook Checks"],
        terms: ["Module 1", "Module 2", "Module 3", "Module 4", "Module 4", "Module 5"],
        icons: [MessagesSquare, BookOpen, Target, Users, FileText, ScanEye],
    },
    // p. 5
    promise: "You lead people. Now lead AI too.",
    // p. 3 and the three pillars on the cover
    answer: {
        tag: "The program in short",
        h2: "What Is AI for Managers & Leaders?",
        lead: "AI for Managers & Leaders is Learnbay's 16-week live generative AI and agentic AI course for managers and leaders with 5+ years of experience, certified by IIT Patna. In 5 modules, you learn to use AI in your own work and your team's. You build 4 projects, including a one-page AI pilot brief for your organisation. No coding is needed, and the fee is ₹90,000 + GST.",
        points: [
            { title: "Ask your handbook", body: "A chatbot that shows the exact section." },
            { title: "Plan an AI pilot", body: "Value, readiness and the rules that apply." },
            { title: "Get a weekly summary", body: "Three AI agents, and you approve." },
        ],
    },
    // p. 5, "What you will use it for"
    problems: {
        tag: "What you will use it for",
        title: "Generative AI for Managers: Put It to Work in Your Team",
        lede: "Four uses, and the project you build for each one.",
        items: [
            { problem: "Employees ask the handbook a question and see the exact section.", build: "Company handbook assistant" },
            { problem: "Choose one AI pilot and take it to your management.", build: "AI pilot brief for your organisation" },
            { problem: "Turn orders into a weekly summary that you approve.", build: "Weekly business summary agent team" },
            { problem: "Score how often your handbook assistant answers correctly.", build: "Quality review of your company handbook assistant" },
        ],
    },
    // pp. 3, 5, 12, 16, 17, 22 and 25
    why: {
        tag: "Made for people who lead",
        title: "Why Choose Learnbay's AI Leadership Course?",
        lede: "Five reasons to join this program, and the career support behind it.",
        why: [
            { Icon: Users, title: "Built around your work", body: "You write prompts for everyday management tasks and study your own team." },
            { Icon: Sparkles, title: "No coding needed", body: "You work in natural language, and build AI agents in a no-code tool." },
            { Icon: FileText, title: "AI that reads your documents", body: "Learn to connect private data to AI, and to use company data safely." },
            { Icon: Target, title: "A pilot your management could approve", body: "Score at least 10 team tasks, pick one and present a one-page brief." },
            { Icon: MonitorPlay, title: "Live, with doubt sessions", body: "An instructor teaches every class. Sit in a demo class before you decide." },
            { Icon: Briefcase, title: "1 year of job support", body: "3 mock interviews, leadership case interviews, LinkedIn positioning and presentation coaching." },
        ],
        whoTitle: "Who Is This Program For?",
        who: [
            { Icon: Users, title: "Team leaders", body: "You lead a team and want to use AI in its daily work." },
            { Icon: Building2, title: "Business leaders", body: "You lead a business and want to choose the right AI pilot." },
            { Icon: TrendingUp, title: "Managers ready for more", body: "You want to grow in your role or move to a bigger one." },
        ],
        yes: ["You lead a team or a business", "You want to use AI in your own work and your team's", "You have never written code. None is needed"],
        no: ["You want to learn to code: this program needs no coding", "You only want recorded videos: classes here are live", "You have less than 5 years of experience"],
        fitTitle: "Is this program right for you?",
    },
    // pp. 2 and 8
    highlights: ["40,000+ professionals upskilled", "9,000+ career transitions", "350+ companies where our learners work", "4 projects, built for people who lead"],
    // p. 4, with the topics and projects of pp. 10 to 21
    outcomes: {
        title: "Finish Ready to Lead With AI",
        lede: "Five outcomes, one for each module.",
        // the program's own work first, then the brochure's line for the module (data file) under it (client, 31 Dec 2026: "domain wise")
        how: [
            { title: "Write prompts for everyday management tasks", terms: "Module 1" },
            { title: "Build a handbook assistant that shows the exact section", terms: "Module 2" },
            { title: "Score your team's tasks, choose one AI pilot and write the one-page brief", terms: "Module 3" },
            { title: "Set up an analyst, a writer and a reviewer that prepare your weekly business summary", terms: "Module 4" },
            { title: "Score every answer of your handbook assistant, and learn the KPIs: accuracy, latency, cost and drift", terms: "Module 5" },
        ],
    },
    // p. 22
    placement: {
        h2Before: "Show How You Lead, at Work or in an ",
        h2Key: "Interview",
        cards: [
            { title: "An executive AI portfolio", body: "Your 4 projects, in one place. Use it to grow in your role or to move to a bigger one.", icon: "briefcase" },
            { title: "LinkedIn positioning", body: "Show your AI leadership clearly.", icon: "resume" },
            { title: "Leadership case interviews", body: "Practise the questions senior panels ask, with coaching to present your one-page pilot brief to senior leaders.", icon: "interview" },
            { title: "1 year of job and placement support", body: "3 mock interviews, unlimited job access and profile review.", icon: "calls" },
        ],
    },
    // pp. 8 and 11
    projects: {
        title: "4 Projects for People Who Lead Teams",
        lede: "Module 1 has hands-on prompt exercises in class. Each module after it has a project.",
        groups: [{ label: "Projects", terms: [2, 3, 4, 5] }],
    },
    // p. 19
    colab: {
        tag: "Agentic AI for leaders",
        title: "Build a Weekly Summary Team of Three AI Agents",
        line: "In a no-code tool, you first build one AI agent and give it one job. Then you grow it into a team of three.",
        steps: [
            { title: "Analyst", body: "Reads a provided spreadsheet of sample orders." },
            { title: "Writer", body: "Turns it into a weekly business summary." },
            { title: "Reviewer", body: "Checks the summary." },
            { title: "You", body: "Approve the final summary." },
        ],
        gains: ["A weekly business summary, produced by your own agent team"],
    },
    // p. 9
    theme: {
        tag: "You stay in control",
        title: "Lead AI With Clear Controls",
        line: "From Module 2 on, every project keeps you in control.",
        items: [
            { title: "See the source", body: "The handbook section is shown with every answer.", terms: "Module 2" },
            { title: "Check the rules", body: "Your pilot plan checks personal data and sector rules first.", terms: "Module 3" },
            { title: "Keep the final step", body: "A reviewer checks the summary, and you approve the final version.", terms: "Module 4" },
            { title: "Measure the answers", body: "A second AI scores every answer your handbook assistant gives.", terms: "Module 5" },
        ],
    },
    // p. 7
    tools: {
        title: "The Tools You Use, Module by Module",
        lede: "What you use to build your handbook assistant and weekly summary agents.",
        groups: [
            { label: "Module 1: Models you compare", items: ["GPT", "Claude", "Gemini", "Llama", "Perplexity"], use: "Compare models, then write prompts for management tasks" },
            { label: "Module 2: Your handbook assistant", items: ["LangChain", "LangGraph", "LangSmith", "Google Colab", "Hugging Face", "Pinecone", "Groq"], use: "The RAG pipeline behind your handbook assistant" },
            { label: "Module 4: Your weekly summary agents", items: ["No-code agent tool", "CRMs", "Spreadsheets"], use: "An analyst, a writer and a reviewer, connected to the tools you use" },
            { label: "Module 5: Quality and cost", items: ["LangSmith", "BI dashboards"], use: "Logs, metrics, traces, usage and cost, to keep AI like your handbook assistant reliable" },
        ],
    },
    // p. 6
    syllabus: { title: "AI for Managers Syllabus: Your 16 Weeks, Module by Module", lede: "From prompts for management tasks to a handbook assistant, an AI pilot brief and a weekly summary agent team." },
    // p. 26
    certification: {
        h2: "Get Certified With IIT Patna",
        points: ["A certification from IIT Patna", "4 projects, built for people who lead teams", "A one-page AI pilot brief, presented in five minutes"],
        others: [
            { title: "IIT Patna Certification", body: "From Vishlesan i-Hub Foundation, IIT Patna." },
        ],
        deck: ["iit"],
    },
    // p. 26
    fee: {
        amount: "₹90,000",
        gst: "+ GST",
        emi: "No-cost EMI",
        detail: "One fee, everything included. Pay at once, or in no-cost EMIs. Ask your Program Advisor for your monthly plan.",
        covers: ["Live, instructor-led classes", "5 modules in 16 weeks", "Doubt-clearing sessions", "4 leadership projects", "Your AI pilot brief", "Leadership case interviews", "LinkedIn positioning", "Presentation coaching", "3 mock interviews", "1 year of job support", "IIT Patna certification"],
    },
    // p. 25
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
            { title: "You won't learn alone", body: "Live instructors and doubt sessions." },
            { title: "Think of one AI idea", body: "The one your team talks about most." },
        ],
    },
    // p. 24, then pp. 3, 5, 7, 8, 13, 15, 16, 19, 22, 25 and 26
    faq: [
        {
            id: "program",
            label: "The program",
            items: [
                { q: "Which is the best AI course for managers in India?", a: "Choose one built around management work, taught live, with projects you can show your leadership. AI for Managers & Leaders from Learnbay is a 16-week live course with no coding, 4 projects including an AI pilot brief for your organisation, and IIT Patna certification." },
                { q: "Do managers need to know coding for this course?", a: "No coding is needed. You work in natural language, and you build your AI agents in a no-code tool." },
                { q: "Is this program right for me?", a: "It is for managers and leaders with 5+ years of experience who want to use AI in their own work and their team's. We check your background and goal with you before you join." },
                { q: "How are classes taught?", a: "Live, by an instructor, with doubt sessions. Attend a demo class to see one yourself." },
                { q: "What is the duration of the AI for Managers & Leaders course?", a: "16 weeks, in 5 modules. Plan for live classes, plus practice time on your projects." },
                { q: "What is the difference between generative AI and agentic AI for leaders?", a: "Generative AI answers a prompt. Agentic AI works toward a goal, step by step, using tools. In Module 4 you build your first AI agent in a no-code tool, then a team of three agents that prepares a weekly business summary, and you approve the final version." },
                { q: "Which tools will I use?", a: "You compare GPT, Claude, Gemini, Llama and Perplexity. Your handbook assistant uses LangChain, LangGraph, LangSmith, Google Colab, Hugging Face, Pinecone and Groq. You build your agents in a no-code tool, and BI dashboards show AI usage and cost." },
            ],
        },
        {
            id: "projects",
            label: "Projects",
            items: [
                { q: "What will I actually build?", a: "4 projects, one week each: a company handbook assistant, an AI pilot brief for your organisation, a weekly business summary agent team, and a quality review of your handbook assistant." },
                { q: "What goes into the AI pilot brief?", a: "You score at least 10 of your team's tasks on value, effort and risk, and choose one as the pilot. Then you check readiness and the rules. It all goes into a one-page brief that you present in five minutes." },
                { q: "What if I can't share details of my employer?", a: "You work on a sample company case instead. A sample handbook is provided for Module 2, and a spreadsheet of sample orders for Module 4." },
                { q: "Does the program cover the DPDP Act and RBI rules?", a: "Yes, in Module 3. You learn what the Digital Personal Data Protection (DPDP) Act means when a team puts personal data into an AI tool, the duties that begin on 13 May 2027, and the penalties. You also cover RBI's 2026 guidance on responsible AI adoption in financial services, and how to find the rules for your own sector." },
            ],
        },
        {
            id: "career",
            label: "Certificate, career and fee",
            items: [
                { q: "Which certificate do I get?", a: "IIT Patna certification, from Vishlesan i-Hub Foundation, IIT Patna. You also leave with a portfolio of 4 projects to show employers." },
                { q: "Is a GenAI course for managers worth it?", a: "Yes, if you lead a team and want to use AI in its daily work. You finish with 4 projects, a one-page AI pilot brief you can present to your management, leadership case interview practice and IIT Patna certification." },
                { q: "What career support is included?", a: "1 year of job and placement support, with 3 mock interviews, unlimited job access and profile review. You also get an executive AI portfolio, leadership case interviews, LinkedIn positioning and presentation coaching." },
                { q: "What is the fee of the AI for Managers & Leaders course, and can I pay in EMIs?", a: "The program fee is ₹90,000 + GST. You can pay at once, or in no-cost EMIs. Ask your Program Advisor for your monthly plan." },
                { q: "How do I join?", a: "Attend a demo class, talk to your Program Advisor about your role and goal, then block your seat in the next batch." },
            ],
        },
    ],
    reviews: ["Rishikesh Suryawanshi", "Hemant", "Siraaj Shaikh", "Deepak", "Bharat Bhushan Singh", "bipul dhungel", "Shashi Kumari", "Himani Tiwary"],
    schema: {
        audience: "Managers and leaders with 5+ years of experience",
        prerequisites: "5+ years of experience. No coding is needed.",
        credential: "IIT Patna certification",
    },
};
