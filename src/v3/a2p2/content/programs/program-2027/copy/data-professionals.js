import { BarChart3, Bot, Code2, Database, FileText, Layers, LineChart, LockKeyhole, MessagesSquare, Route, Target, TrendingUp, Users } from "@/v3/a2p2/components/icons";
/**
 * AI for Data Professionals. Source of every fact: "02 AI for Data Professionals.pdf" (2027, 47 pages), page numbers beside
 * each part. The syllabus, projects and capstones are in ../data/data-professionals.ts. The brochure names no certificate and
 * no certification partner: Microsoft and IIT Patna are the client's (29 Dec 2026). It has no roles page either, so there are no `roles`.
 */
export const dataProfessionalsCopy = {
    key: "data-professionals",
    interest: "Data Science & AI Courses",
    keeps: "/datascience/advance-data-science-certification-courses",
    name: "AI for Data Professionals",
    // cover
    h1: "AI for Data Professionals",
    titleLines: ["AI for Data", "Professionals"],
    intro: "You already speak data. Now make it speak back.",
    facts: "32 weeks, 13 hands-on projects, 3 career paths",
    meta: {
        // SEO 31 Dec 2026: the live address ranks for "advanced data science (course/courses/certificate/program)", positions 8-20
        title: "Advanced Data Science and AI Course for Data Professionals",
        description: "AI for Data Professionals: a 32-week live advanced data science course. Build AI assistants, agents and ML models. 13 projects, Microsoft and IIT Patna.",
    },
    // named by the client, 29 Dec 2026 (the brochure names none): "for now place" Microsoft or IIT Patna, or both
    partners: ["microsoft", "iitPatna"],
    // p. 10; the goal is the job title on pp. 8 and 42 (the brochure has no roles page)
    roadmap: {
        steps: ["Live classes", "Projects", "Mock interviews"],
        from: "Data Professional",
        goal: "Data Scientist",
        duration: "32 weeks",
        heading: "Skills you'll build in 32 weeks",
        skills: ["Python for AI", "Text-to-SQL and RAG", "AI Agents for Data", "Responsible AI", "Explainable ML", "Power BI and Spark"],
        terms: ["Term 1", "Term 3", "Term 4", "Term 5", "Term 6", "Term 7"],
        icons: [Code2, MessagesSquare, Bot, LockKeyhole, LineChart, BarChart3],
    },
    // p. 8
    promise: "You report on the past. Now build with AI.",
    // pp. 5 and 6, and the three pillars on the cover
    answer: {
        tag: "The program in short",
        h2: "What Is AI for Data Professionals?",
        lead: "AI for Data Professionals is Learnbay's 32-week live advanced data science and AI course. It adds generative AI, AI agents and machine learning to the data skills you already use. It is for analysts, BI developers, data engineers and data scientists who know basic Python and SQL. You build 13 hands-on projects, pick one of three paths and build a capstone of your own. You get certificates from Microsoft and IIT Patna.",
        points: [
            { title: "Ask your data", body: "Assistants that show the query." },
            { title: "Automate reports", body: "Agents that find what changed." },
            { title: "Predict and explain", body: "Statistics and machine learning." },
        ],
    },
    // p. 3
    problems: {
        title: "Problems You See at Work, Answers You Build",
        lede: "Pick one of these as your capstone, or another from the list of 12.",
        items: [
            { problem: "Leaders wait days for simple answers.", build: "The Analyst in Your Pocket" },
            { problem: "A number drops and everyone asks why.", build: "The KPI Detective" },
            { problem: "Two teams report two different revenue numbers.", build: "The Metric Dictionary" },
            { problem: "The same customer appears five times in five systems.", build: "The One Customer View" },
            { problem: "AI projects fail when the data is not ready.", build: "The AI-Ready Data Factory" },
        ],
    },
    // pp. 7, 41 and 8
    why: {
        tag: "Made for people who work with data",
        title: "Why Learn AI for Data Work With Learnbay?",
        lede: "Five reasons to join this program, and the career preparation behind it.",
        why: [
            { Icon: Users, title: "Made for data people", body: "Every project starts from tables, reports and business questions." },
            { Icon: Database, title: "AI on real company data", body: "Text-to-SQL, RAG and document pipelines, with checks on every answer." },
            { Icon: Bot, title: "Agents for data teams", body: "Automate reports, KPI checks and the first pass of analysis." },
            { Icon: LineChart, title: "Statistics and ML too", body: "Hypothesis tests, XGBoost, SHAP and forecasting." },
            { Icon: Route, title: "A path that fits your role", body: "Analytics and BI, Data Engineering or Data Science." },
            { Icon: Target, title: "Ready for data interviews", body: "SQL and Python rounds, analytics case interviews and mock interviews." },
        ],
        who: [
            { Icon: FileText, title: "Analysts", body: "Checked answers, KPI investigations and reports." },
            { Icon: BarChart3, title: "BI developers", body: "Dashboards with AI commentary you can check." },
            { Icon: Layers, title: "Data engineers", body: "Pipelines that keep data clean and ready for AI." },
            { Icon: TrendingUp, title: "Data scientists", body: "Predictions with reasons leaders understand." },
        ],
        yes: ["You know basic Python and SQL", "You spend hours on reports that could run themselves", "You want business teams to ask questions and trust the answers"],
        no: ["You don't know basic Python and SQL yet: you need both to join", "You only want recorded videos: classes here are live", "You don't work with data today: this program builds on the data skills you already use"],
        fitTitle: "Is this program right for you?",
    },
    // pp. 2 and 5
    highlights: ["40,000+ professionals upskilled", "9,000+ career transitions", "350+ companies where our learners work", "13 hands-on projects, plus a capstone"],
    // p. 4
    outcomes: {
        title: "Finish With AI Skills Your Data Team Needs",
        lede: "Five things you can do by the end, and where the program teaches each one.",
        how: [
            { body: "Text-to-SQL, RAG and answers that show their source", terms: "Term 3" },
            { body: "LangGraph, CrewAI, MCP and n8n, with human approval", terms: "Term 4" },
            { body: "Document-to-data pipelines, chunking and embeddings", terms: "Terms 3, 5" },
            { body: "SHAP explanations and one-page recommendations", terms: "Term 6" },
            { body: "13 projects, then a capstone on your own path", terms: "Term 9" },
        ],
    },
    // p. 6
    tracks: {
        tag: "Choose your path",
        title: "Three Paths. Pick the One That Fits You.",
        lede: "Eight terms are shared. In Term 9, you choose your path and your capstone.",
        items: [
            {
                title: "Analytics & BI",
                body: "Agents that explain the business. Capstones that fit this path:",
                points: ["The Analyst in Your Pocket", "The KPI Detective", "The Boardroom Briefing"],
            },
            {
                title: "Data Engineering",
                body: "Pipelines that are ready for AI. Capstones that fit this path:",
                points: ["The AI-Ready Data Factory", "The Self-Repairing Pipeline", "The One Customer View"],
            },
            {
                title: "Data Science",
                body: "Predictions with a GenAI explanation layer. Capstones that fit this path:",
                points: ["The Fraud Radar", "The Demand Crystal Ball", "The Smart Pricing Lab"],
            },
        ],
    },
    // p. 41
    placement: {
        h2Before: "Show What You Built, at Work or in an ",
        h2Key: "Interview",
        cards: [
            { title: "A data portfolio", body: "Your projects and capstone, in one place.", icon: "briefcase" },
            { title: "Resume and LinkedIn reviews", body: "Built around your data experience and new skills.", icon: "resume" },
            { title: "SQL, Python and case rounds", body: "Practise the technical questions you will be asked, and work through a business problem out loud.", icon: "interview" },
            { title: "Mock interviews", body: "Practice before the real ones.", icon: "calls" },
        ],
    },
    // pp. 12 and 5
    projects: {
        title: "13 Hands-on Projects, One or More in Every Term",
        lede: "Each project ends with something you can run and show.",
        groups: [
            { label: "Python, GenAI and agents", terms: [1, 2, 3, 4, 5] },
            { label: "Statistics, ML and analytics", terms: [6, 7] },
            { label: "NLP, cloud and capstone", terms: [8, 9] },
        ],
    },
    // p. 34
    capstones: {
        title: "Pick the Data Problem You Want to Solve",
        lede: "12 capstones across four areas of data work. You choose one and make it your own.",
        areas: [
            { label: "Answers and reporting", items: ["The Analyst in Your Pocket", "The KPI Detective", "The Boardroom Briefing", "The Metric Dictionary"] },
            { label: "Data that is ready for AI", items: ["The AI-Ready Data Factory", "The Self-Repairing Pipeline", "The One Customer View"] },
            { label: "Prediction and pricing", items: ["The Fraud Radar", "The Demand Crystal Ball", "The Smart Pricing Lab"] },
            { label: "Customers and compliance", items: ["The Call Centre Goldmine", "The Regulator-Ready Report"] },
        ],
    },
    // p. 13 (this brochure does not name AI Co-Lab)
    colab: {
        tag: "The capstone",
        title: "Scope It, Build It, Defend It With Data",
        line: "In the last two weeks, you choose your path and build your own project.",
        steps: [
            { title: "Choose your path", body: "Analytics and BI, Data Engineering or Data Science." },
            { title: "Check the data", body: "Do a data audit before you build." },
            { title: "Set the measure", body: "Agree what success looks like, in numbers." },
            { title: "Build and show", body: "Present a working result, with evidence." },
        ],
        gains: ["A capstone you chose and made your own", "Something real to show in an interview or at work"],
    },
    // p. 9; the terms are from p. 10
    theme: {
        tag: "You are upgrading",
        title: "You're Upgrading, Not Restarting",
        line: "You keep your data experience and add a portfolio of AI projects.",
        items: [
            { title: "What you have", body: "SQL and basic Python, reporting experience and business understanding.", terms: "" },
            { title: "What you add", body: "Assistants for company data, AI agents for reporting, statistics and machine learning.", terms: "Terms 3, 4, 6" },
            { title: "Your path", body: "Depth in your own field.", terms: "Term 9" },
            { title: "Your capstone", body: "A project you own.", terms: "Term 9" },
        ],
    },
    // p. 11
    tools: {
        title: "17 Tools for Modern Data Teams",
        lede: "What you use, and what you use it for.",
        groups: [
            { label: "Python and machine learning", items: ["Python", "Pandas", "PyTorch", "scikit-learn", "XGBoost"], use: "Clean data, test ideas and build models" },
            { label: "AI assistants and agents", items: ["LangChain", "LangGraph", "MCP", "Pinecone"], use: "Let people ask questions and get checked answers" },
            { label: "Databases and dashboards", items: ["SQL", "MongoDB", "Power BI"], use: "Query data and show it to leaders" },
            { label: "Big data and model tracking", items: ["PySpark", "Databricks", "MLflow"], use: "Process large tables and track every experiment" },
            { label: "Cloud", items: ["AWS", "Azure"], use: "Train, deploy and monitor models" },
        ],
    },
    // pp. 10 and 5
    syllabus: { title: "Advanced Data Science and AI Syllabus: 32 Weeks, Term by Term", lede: "20 weeks of Python, GenAI and agents, 8 weeks of statistics, ML and analytics, then 4 weeks of NLP, cloud and your capstone." },
    // the partner is the client's (29 Dec 2026); projects and capstone as in the brochure
    certification: {
        h2: "Get Certified With Microsoft and IIT Patna",
        points: ["Certificates from Microsoft and IIT Patna", "13 hands-on projects, one or more in every term", "One capstone, on the path you choose"],
        others: [
            { title: "Microsoft Certification", body: "Globally recognised credentials backed by Microsoft." },
            { title: "IIT Patna Certification", body: "In collaboration with Vishlesan I-Hub Foundation, IIT Patna." },
        ],
        deck: ["microsoft", "iit"],
    },
    // p. 46
    fee: {
        amount: "₹1,59,000",
        gst: "+ GST",
        emi: "EMI option from ₹7,999/month",
        detail: "One fee, everything included. Pay at once, or in monthly EMIs. Questions on fee or EMI? Call your Program Advisor.",
        covers: ["Live, instructor-led classes", "13 hands-on projects", "A capstone on your path", "SQL and Python round practice", "Analytics case interviews", "Resume and LinkedIn reviews", "Mock interviews"],
    },
    // p. 45
    admission: {
        body: "We check that the program fits your background and goal before you join.",
        steps: [
            { title: "Attend a demo class", line: "Sit in a live class and see how it's taught. Then decide." },
            { title: "Talk to your Program Advisor", line: "Your background, your goal, and which path fits you." },
            { title: "Get your offer", line: "Block your seat in the next batch." },
        ],
        before: [
            { title: "Bring basic Python and SQL", body: "Term 1 builds your Python for AI work." },
            { title: "Plan for 32 weeks", body: "Live classes, plus practice time on your projects." },
            { title: "You won't learn alone", body: "Live instructors guide you through the program." },
            { title: "Think about your path", body: "You choose one of three in Term 9." },
        ],
    },
    // p. 44, then pp. 5, 6, 8, 10, 11, 13, 25, 26, 34, 41, 45 and 46
    faq: [
        {
            id: "program",
            label: "The program",
            items: [
                { q: "What is AI for Data Professionals?", a: "It is Learnbay's 32-week live course that adds AI to the data skills you already use. You learn Text-to-SQL, RAG, AI agents, statistics and machine learning, build 13 projects and a capstone on one of three paths, and get certificates from Microsoft and IIT Patna." },
                { q: "What is the eligibility for this advanced data science course?", a: "Basic Python and SQL. It is for analysts, BI developers, data engineers and data scientists, and your Program Advisor checks your background and goal with you before you join." },
                { q: "Do I need to know coding?", a: "Yes, basic Python and SQL. Term 1 builds from there, with Python for AI and data work." },
                { q: "Who is this program for?", a: "Analysts, BI developers, data engineers and data scientists. Your Program Advisor checks your background and goal with you before you join." },
                { q: "How is it different from a beginner data science course?", a: "You upgrade, you don't restart. Every project starts from tables, reports and business questions. You add AI assistants, reporting agents, statistics and machine learning to the SQL and Python you already know." },
                { q: "Which path is right for me?", a: "Analytics and BI is about agents that explain the business, Data Engineering is about pipelines that are ready for AI, and Data Science is about predictions with a GenAI explanation layer. You choose in Term 9, and your Program Advisor can help you decide." },
                { q: "Are the classes live or recorded?", a: "Classes are live and led by an instructor. Attend a demo class to see one yourself." },
                { q: "What is the duration of the course?", a: "32 weeks, in 9 terms: 20 weeks of Python, GenAI and agents, 8 weeks of statistics, ML and analytics, then 4 weeks of NLP, cloud and your capstone. Plan for live classes, plus practice time on your projects." },
                { q: "Does the program cover generative AI and AI agents?", a: "Yes. In weeks 8 to 13 you use generative AI on company data: prompts, Text-to-SQL, RAG and Azure OpenAI. In weeks 14 to 17 you build AI agents for data teams with LangGraph, CrewAI, MCP and n8n." },
            ],
        },
        {
            id: "projects",
            label: "Projects and capstone",
            items: [
                { q: "What will I actually build?", a: "13 projects and a capstone. The projects run from cleaning the files that break your reports to an assistant that turns a plain English question into a checked SQL query, a chart and a short answer." },
                { q: "How does the capstone work?", a: "In the last two weeks, you choose your path and one of 12 capstones. You check the data, agree what success looks like in numbers, then build and present a working result." },
                { q: "Does the program cover statistics and machine learning?", a: "Yes. Term 6 covers statistics, hypothesis testing and machine learning models such as XGBoost, with SHAP to explain predictions to non-technical teams." },
                { q: "Will I learn to keep company data safe?", a: "Yes. Term 5 covers masking personal data, access rules, guardrails, audit logs and India's DPDP Act." },
            ],
        },
        {
            id: "career",
            label: "Career and fee",
            items: [
                { q: "Which certificates do I get?", a: "Microsoft certification, and an IIT Patna certification in collaboration with Vishlesan I-Hub Foundation. You also leave with a data portfolio: 13 projects and one capstone you own." },
                { q: "Will it help with interviews?", a: "Yes. You practise SQL and Python rounds, analytics case interviews and mock interviews before the real ones." },
                { q: "What else is in the career preparation?", a: "Resume and LinkedIn reviews built around your data experience and new skills, and a data portfolio with your projects and capstone in one place." },
                { q: "What is the course fee, and can I pay in EMIs?", a: "The program fee is ₹1,59,000 + GST, with everything included. You can pay at once, or in monthly EMIs from ₹7,999/month." },
                { q: "Which AI course should a data analyst choose in India?", a: "If you already work with data, choose a live program that builds on your SQL and Python instead of starting from zero. Learnbay's AI for Data Professionals does this in 32 weeks, with 13 projects, an Analytics & BI path and certificates from Microsoft and IIT Patna." },
                { q: "How do I join?", a: "Attend a demo class, talk to your Program Advisor about your goal and path, then block your seat in the next batch." },
            ],
        },
    ],
    reviews: ["Rithesh", "Shweta Sukhija", "Tanurima", "Vaishali Agrawal", "Sanjay Choudhary", "Jagdeesh", "Ashish Som", "Mohammed Israr"],
    schema: {
        audience: "Analysts, BI developers, data engineers and data scientists",
        prerequisites: "Basic Python and SQL.",
        credential: "Microsoft certification and IIT Patna (Vishlesan I-Hub Foundation) certification",
    },
};
