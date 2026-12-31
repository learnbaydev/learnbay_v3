import { BookOpen, BrainCircuit, FileText, GraduationCap, LineChart, LockKeyhole, MessagesSquare, PhoneCall, ScanEye, Target, Users } from "@/v3/a2p2/components/icons";
/**
 * AI for HR Professionals. Source of every fact: the client's updated brochure "4 Learnbay_AI_for_HR_Brochure_2027_redesign_v7.pdf"
 * (27 pages), checked against the raw syllabus "AI for HR course syllabus.pdf" (31 Dec 2026); page numbers beside each part.
 * The modules and projects are in ../data/hr.ts.
 * Updated the same day from the client's second set (folder "A2p2"): 16 weeks, IIT Patna, 3 mock interviews and 1 year of job support.
 * Page numbers without a note are the first set's.
 */
export const hrCopy = {
    key: "hr",
    interest: "Data Science & AI Courses",
    keeps: "/datascience/hr-analytics",
    live: "/ai-course-for-hr-professionals",
    name: "AI for HR Professionals",
    unit: "Module",
    // cover
    h1: "AI for HR Professionals",
    titleLines: ["AI for HR", "Professionals"],
    intro: "Less time on paperwork, more time on people",
    facts: "16 weeks, 4 projects, no coding needed",
    meta: {
        // SEO 31 Dec 2026: the live page ranks for "hr analytics course", which this AI program does not teach; that intent is kept
        // only in one honest FAQ (report: seo-plan/A2P2-SEO-hr-2026-12-31.md)
        title: "AI for HR Professionals Course | 16 Weeks Live, IIT Patna",
        description: "Learnbay's 16-week live AI course for HR: build a policy helpdesk, screening voice agent and shortlisting agent team. No coding. IIT Patna certification.",
    },
    // p. 23
    partners: ["iitPatna"],
    // pp. 6, 3 and 26
    roadmap: {
        from: "HR Professional",
        goal: "AI-Ready HR Professional",
        duration: "16 weeks",
        heading: "AI skills for HR work, built in 16 weeks",
        skills: ["HR Prompts", "HR Policy Helpdesks", "Screening Voice AI", "Resume Scoring", "Fair Shortlisting", "Helpdesk Checks"],
        terms: ["Module 1", "Module 2", "Module 3", "Module 4", "Module 4", "Module 5"],
        icons: [MessagesSquare, BookOpen, PhoneCall, FileText, Users, ScanEye],
        steps: ["Live classes", "HR projects", "1:1 doubt sessions"],
    },
    // pp. 5 and 9
    promise: "You work with people. Let AI do the busywork.",
    // p. 3, and the three pillars on the cover
    answer: {
        tag: "The program in short",
        h2: "What Is AI for HR Professionals?",
        lead: "AI for HR Professionals is Learnbay's 16-week live AI course for HR professionals with 1+ years of experience, certified by IIT Patna. In 5 modules and 4 projects, you use AI for employee policy questions and recruitment: you build a policy helpdesk, a voice agent for candidate screening and a shortlisting agent team. No coding is needed, and the fee is ₹90,000 + GST.",
        points: [
            { title: "Answer HR questions", body: "A helpdesk that shows the policy line." },
            { title: "Run first-round calls", body: "A voice agent for candidate screening." },
            { title: "Shortlist fairly", body: "Three AI agents, and you approve." },
        ],
    },
    // p. 5
    problems: {
        tag: "What you will use it for",
        title: "Use AI in HR, From Policy Questions to Shortlists",
        lede: "Four uses, and the project behind each one.",
        items: [
            { problem: "Answer leave, travel and reimbursement questions, with the policy line shown.", build: "HR policy helpdesk" },
            { problem: "Ask first-round screening questions and record the answers.", build: "Candidate screening voice agent" },
            { problem: "Score resumes on skills and experience only.", build: "Shortlisting agent team" },
            { problem: "Score how often your helpdesk answers correctly.", build: "Quality review of your HR policy helpdesk" },
        ],
    },
    // pp. 3, 5, 9, 19, 21 and 25
    why: {
        tag: "Built around HR work",
        title: "Why Choose Learnbay's AI Course for HR?",
        lede: "Six reasons to join, from the first class to your job support.",
        why: [
            { Icon: Users, title: "Projects from HR work", body: "Class exercises use everyday HR tasks, and so do your projects." },
            { Icon: BrainCircuit, title: "No coding needed", body: "You can join without a coding background." },
            { Icon: GraduationCap, title: "Live, with 1:1 support", body: "Instructor-led classes, 1:1 mentorship and doubt sessions." },
            { Icon: LockKeyhole, title: "People make the decisions", body: "An AI fairness reviewer checks each shortlist, and you approve it." },
            { Icon: LineChart, title: "A helpdesk you can keep reliable", body: "Learn the KPIs to watch after launch: accuracy, latency, cost and drift." },
            { Icon: Target, title: "1 year of job support", body: "Unlimited job access, interview support and profile review." },
        ],
        whoTitle: "Who Is This Program For?",
        who: [
            { Icon: MessagesSquare, title: "You answer policy questions", body: "Employees ask you about leave, travel and reimbursement." },
            { Icon: PhoneCall, title: "You screen candidates", body: "You ask the first-round questions and record the answers." },
            { Icon: Users, title: "You build shortlists", body: "You compare resumes with a job description and prepare interview questions." },
        ],
        yes: ["You work in HR", "You want to use AI for policy questions, screening and shortlists", "You have never written code. None is needed"],
        no: ["You want to learn to code: this program needs no coding", "You only want recorded videos: classes here are live", "You have less than 1 year of experience in HR"],
        fitTitle: "Is this program right for you?",
    },
    // p. 2, then p. 8
    highlights: ["40,000+ professionals upskilled", "9,000+ career transitions", "350+ companies where our learners work", "4 projects, built around HR work"],
    // p. 4 (the five outcomes are in ../data), then pp. 11, 13, 15, 18 and 19
    outcomes: {
        title: "Finish Ready to Use AI in HR Work",
        lede: "Five outcomes, one for each module.",
        // the program's own work first, then the brochure's line for the module (data file) under it (client, 31 Dec 2026: "domain wise")
        how: [
            { title: "Write prompts for everyday HR tasks", terms: "Module 1" },
            { title: "Build a helpdesk for leave, travel and reimbursement questions", terms: "Module 2" },
            { title: "Build a voice agent that asks candidates the first-round questions", terms: "Module 3" },
            { title: "Set up three AI agents that score resumes, prepare interview questions and check fairness", terms: "Module 4" },
            { title: "Score how often your HR helpdesk answers correctly, and learn the KPIs: accuracy, latency, cost and drift", terms: "Module 5" },
        ],
    },
    // p. 21
    placement: {
        h2Before: "Show Your Work, at Work or in an ",
        h2Key: "Interview",
        cards: [
            { title: "An HR AI portfolio", body: "Your 4 projects, in one place, with a voice agent you can talk to and demonstrate. Use it to grow in your role or to move to a new one.", icon: "briefcase" },
            { title: "Resume and LinkedIn reviews", body: "Built around your HR experience and new skills.", icon: "resume" },
            { title: "Interview practice", body: "3 mock interviews with industry leaders.", icon: "interview" },
            { title: "1 year of job and placement support", body: "Unlimited job access, interview support and profile review.", icon: "calls" },
        ],
    },
    // p. 8
    projects: {
        title: "4 Projects Built Around HR Work",
        lede: "One project in each of Modules 2 to 5. Module 1 has hands-on prompt exercises in class.",
        groups: [{ label: "Projects", terms: [2, 3, 4, 5] }],
    },
    // p. 18
    colab: {
        tag: "AI in recruitment",
        title: "Build a Shortlisting Team of Three AI Agents",
        line: "In a no-code tool, you first build one AI agent and give it one job. Then you grow it into a team of three.",
        steps: [
            { title: "Resume screener", body: "Scores sample resumes against the job description." },
            { title: "Interview-kit writer", body: "Prepares questions for each shortlisted candidate." },
            { title: "Fairness reviewer", body: "Checks that only skills and experience were used." },
            { title: "You approve", body: "The final step stays with a person." },
        ],
        gains: ["A fair shortlist, with interview questions for each candidate"],
    },
    // p. 9
    theme: {
        tag: "You stay in control",
        title: "AI Does the Busywork. People Make the Decisions.",
        line: "Each of your four projects has its own check.",
        items: [
            { title: "See the source", body: "Employees see the policy line each answer came from.", terms: "Module 2" },
            { title: "Hand over to a person", body: "The voice agent hands over to a person when it should.", terms: "Module 3" },
            { title: "Keep hiring fair", body: "A fairness reviewer checks that only skills and experience were used, and you approve the shortlist.", terms: "Module 4" },
            { title: "Measure the answers", body: "A second AI scores every answer your helpdesk gives.", terms: "Module 5" },
        ],
    },
    // p. 7
    tools: {
        title: "The Tools You Use, Module by Module",
        lede: "What you use to build your HR policy helpdesk, screening voice agent and shortlisting agents.",
        groups: [
            { label: "Module 1: Models you compare", items: ["GPT", "Claude", "Gemini", "Llama", "Perplexity"], use: "Compare models, then write prompts for HR tasks" },
            { label: "Module 2: Your HR policy helpdesk", items: ["LangChain", "LangGraph", "LangSmith", "Google Colab", "Hugging Face", "Pinecone", "Groq"], use: "The RAG pipeline behind your helpdesk" },
            { label: "Module 3: Your screening voice agent", items: ["Ultravox"], use: "Its instructions, voice, knowledge and tools" },
            { label: "Module 4: Your shortlisting agents", items: ["No-code agent tool", "CRMs", "Spreadsheets"], use: "A resume screener, an interview-kit writer and a fairness reviewer, connected to the tools you use" },
            { label: "Module 5: Quality and cost", items: ["LangSmith", "BI dashboards"], use: "Logs, metrics, traces, usage and cost, to keep AI like your HR helpdesk reliable" },
        ],
    },
    // p. 6
    syllabus: { title: "AI for HR Syllabus: Your 16 Weeks, Module by Module", lede: "From prompts for HR tasks to a policy helpdesk, a screening voice agent and a shortlisting agent team." },
    // p. 23
    certification: {
        h2: "Get Certified With IIT Patna",
        points: ["A portfolio of 4 HR projects to show employers", "A helpdesk chatbot and a voice agent that you built", "A scored report on how often your helpdesk is right"],
        others: [{ title: "IIT Patna Certification", body: "From Vishlesan i-Hub Foundation, IIT Patna." }],
        deck: ["iit"],
    },
    // p. 26
    fee: {
        amount: "₹90,000",
        gst: "+ GST",
        emi: "No-cost EMI",
        detail: "One fee, everything included. Pay at once, or in no-cost EMIs. Ask your Program Advisor for your monthly plan.",
        covers: ["Live, instructor-led classes", "5 modules in 16 weeks", "4 HR projects", "1:1 mentorship and doubt sessions", "Resume and LinkedIn reviews", "3 mock interviews", "1 year of job support", "IIT Patna certification"],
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
            { title: "You won't learn alone", body: "1:1 mentorship and doubt sessions." },
            { title: "Think of one HR task", body: "The one you most want AI to help with." },
        ],
    },
    // p. 24, then pp. 3, 5, 6 to 9, 12 to 21, 23, 25 and 26
    faq: [
        {
            id: "program",
            label: "The program",
            items: [
                { q: "Which is the best AI course for HR professionals in India?", a: "Pick one built around HR work, taught live, with projects you can demonstrate. AI for HR Professionals from Learnbay is a 16-week live course with no coding, 4 HR projects, including a screening voice agent you can talk to, and IIT Patna certification." },
                { q: "Do HR professionals need coding for this course?", a: "No coding is needed. You can join without a coding background." },
                { q: "Is this program right for me?", a: "It is for HR professionals with 1+ years of experience who want to use AI in their daily work. We check your background and goal with you before you join." },
                { q: "Is this an HR analytics course?", a: "No. An HR analytics course usually teaches reports and dashboards on HR data. This program teaches you to use AI in HR work: a policy helpdesk, a screening voice agent and a shortlisting agent team. You still work with numbers: you set KPIs for your helpdesk, score its answers and read BI dashboards of AI usage and cost." },
                { q: "How are classes taught?", a: "Live, by an instructor, with 1:1 mentorship and doubt sessions. You can attend a demo class first and see how it's taught." },
                { q: "What is the duration of the AI for HR Professionals course?", a: "16 weeks, in 5 modules. Plan for live classes, plus practice time on your projects." },
                { q: "Will I learn generative AI and agentic AI for HR?", a: "Yes. Modules 1 and 2 cover generative AI: prompts for HR tasks, and a policy helpdesk that answers from your documents. Module 4 covers agentic AI: you build your first AI agent in a no-code tool, then a shortlisting team of three agents, and you approve the shortlist." },
                { q: "What will I learn in the 5 modules?", a: "How AI works and prompting for HR tasks, AI on your own documents for a policy helpdesk, voice agents for candidate screening, AI agents for shortlisting, and AIOps, which is about keeping AI reliable." },
                { q: "Which AI tools will I use?", a: "You compare GPT, Claude, Gemini, Llama and Perplexity. You also work with LangChain, LangGraph, LangSmith, Google Colab, Hugging Face, Pinecone and Groq, Ultravox for voice, a no-code agent tool, and BI dashboards." },
            ],
        },
        {
            id: "projects",
            label: "Projects",
            items: [
                { q: "What will I actually build?", a: "4 projects, one week each: an HR policy helpdesk, a candidate screening voice agent, a shortlisting agent team, and a quality review of your helpdesk. Module 1 has hands-on prompt exercises in class." },
                { q: "Do I need to bring my company's policies or real resumes?", a: "No. Sample policy documents are provided for the helpdesk, and the shortlisting team scores sample resumes. You also learn the safe use of company data in prompts." },
                { q: "Does AI decide who gets shortlisted?", a: "No. A fairness reviewer agent checks that only skills and experience were used, and you approve the shortlist." },
                { q: "Will I learn to use AI in HR safely and fairly?", a: "Yes. Module 2 covers ethics, safety and bias mitigation, and the safe use of company data in prompts. Module 4 covers human approval for irreversible actions, and a fairness reviewer checks each shortlist. Module 5 covers AI governance and compliance in production." },
            ],
        },
        {
            id: "career",
            label: "Certificate, career and fee",
            items: [
                { q: "Which certificate do I get?", a: "IIT Patna certification, from Vishlesan i-Hub Foundation, IIT Patna. You also leave with a portfolio of 4 projects to show employers." },
                { q: "Does the AI for HR course come with placement support?", a: "Yes. Resume and LinkedIn reviews, 3 mock interviews with industry leaders, and 1 year of job and placement support. That covers unlimited job access, interview support and profile review." },
                { q: "What is the fee of the AI for HR Professionals course, and can I pay in EMIs?", a: "The program fee is ₹90,000 + GST. You can pay at once, or in no-cost EMIs. Ask your Program Advisor for your monthly plan." },
                { q: "How do I join?", a: "Attend a demo class, talk to your Program Advisor, then block your seat in the next batch." },
            ],
        },
    ],
    reviews: ["Tanya Shri", "riyaseth87569", "Naina Gupta", "Sumalata Ladi", "Haritha M A", "Amrita", "Shaik Mohammad Maaz", "transformedbrain"],
    schema: {
        audience: "HR professionals with 1+ years of experience",
        prerequisites: "1+ years of experience in HR. No coding is needed.",
        credential: "IIT Patna certification",
    },
};
