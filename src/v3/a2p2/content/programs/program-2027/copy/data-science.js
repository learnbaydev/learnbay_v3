import { BarChart3, Bot, BrainCircuit, Briefcase, Building2, CloudUpload, Code2, Database, GraduationCap, Layers, MessagesSquare, Rocket, Route, Sparkles, Target, Users } from "@/v3/a2p2/components/icons";
/**
 * Advanced Data Science and GenAI Master Certification Program (renamed by the client, 31 Dec 2026; the brochure says "Data Science with GenAI & Agentic AI"). Source of every fact: "03 Data Science with GenAI and Agentic AI.pdf" (2027, 57 pages),
 * page numbers beside each part. The syllabus, projects and capstones are in ../data/data-science.ts.
 */
export const dataScienceCopy = {
    key: "data-science",
    interest: "Data Science & AI Courses",
    keeps: "/datascience/data-science-and-ai-master-certification-program",
    name: "Advanced Data Science and GenAI Master Certification Program",
    // cover
    h1: "Advanced Data Science and GenAI Master Certification Program",
    titleLines: ["Advanced Data Science and GenAI", "Master Certification Program"],
    intro: "From your first Python script to a deployed capstone",
    facts: "44 weeks, 17 hands-on projects, one capstone",
    meta: {
        // SEO 31 Dec 2026: primary "data science with/and generative AI course" (GSC page 2), secondary "data science and AI course" (owner keyword map)
        title: "Data Science and Generative AI Course | Master Certification",
        description: "Learnbay's 44-week live data science and AI course with GenAI and agentic AI: Python from zero, 17 projects, a capstone and Microsoft certification.",
    },
    partners: ["microsoft"],
    // pp. 7 and 9; the job title is on pp. 5 and 51
    roadmap: {
        steps: ["Live classes", "17 projects", "5 mock interviews"],
        from: "Career Switcher",
        goal: "Data Scientist",
        duration: "44 weeks",
        heading: "Data science skills, built in 44 weeks",
        skills: ["Python and Pandas", "RAG With Citations", "Experiment Agents", "Credit Risk Models", "Deployment and MLOps", "SQL and Databases"],
        terms: ["Term 1", "Term 3", "Term 4", "Term 6", "Term 8", "Term 10"],
        icons: [Code2, Sparkles, Bot, BrainCircuit, CloudUpload, Database],
    },
    // the three pillars on the cover
    promise: "Predict. Build with GenAI. Put it into production.",
    // pp. 5 and 1
    answer: {
        tag: "The program in short",
        h2: "What Is the Advanced Data Science and GenAI Master Certification Program?",
        lead: "The Advanced Data Science and GenAI Master Certification Program is Learnbay's 44-week, 100% live online data science course with generative AI and agentic AI. It takes you from your first Python script to a deployed capstone. It is for career switchers, and for data professionals with 1+ years of experience. Coding is taught from the start. You build 17 hands-on projects, then a capstone in your domain, and get certified with Microsoft.",
        points: [
            { title: "Predict", body: "Statistics, machine learning and forecasting." },
            { title: "Build with GenAI", body: "LLMs, RAG and AI agents." },
            { title: "Put it into production", body: "Deployment, MLOps and monitoring." },
        ],
    },
    // pp. 42 to 46: one capstone from each of the five domains
    problems: {
        title: "Real Problems From Real Industries",
        lede: "You build the answer to one problem as your capstone. There are 12 to choose from.",
        items: [
            { problem: "Digital payment fraud moves faster than manual checks.", build: "The UPI Fraud Shield" },
            { problem: "Some patients return to hospital soon after they go home.", build: "The Early Warning System for Hospitals" },
            { problem: "Retailers lose sales when popular products run out.", build: "The Shelf That Never Runs Empty" },
            { problem: "Manual inspection misses small defects.", build: "The Quality Inspector That Never Blinks" },
            { problem: "Companies learn why people leave only after they resign.", build: "The Stay Interview Engine" },
        ],
    },
    // pp. 6, 7, 5, 49 and 50
    why: {
        tag: "Data science, GenAI and agents",
        title: "Why Learn Data Science and GenAI With Learnbay?",
        lede: "Five reasons to join this program, and the career support behind it.",
        why: [
            { Icon: Layers, title: "All in one program", body: "12 terms: Python, GenAI, agents, machine learning, MLOps, dashboards, SQL and big data." },
            { Icon: Code2, title: "17 hands-on projects", body: "From a credit risk model to a recommender. Then choose one of 12 capstones and make it your own." },
            { Icon: Rocket, title: "AI Co-Lab experience", body: "Work on real startup and enterprise-grade data and GenAI projects." },
            { Icon: MessagesSquare, title: "Bring your own project", body: "Get 1:1 expert guidance to turn your own problem into a data solution." },
            { Icon: Route, title: "3-year flexible subscription", body: "Re-enter, upgrade and refresh skills as data and AI evolve." },
            { Icon: Target, title: "Interviews and job referrals", body: "5 mock interviews with an industry expert, resume help and direct referrals." },
        ],
        who: [
            { Icon: GraduationCap, title: "Beginners", body: "Exploring AI for the first time." },
            { Icon: Briefcase, title: "Working professionals", body: "Upskilling for the next role." },
            { Icon: Users, title: "Non-tech professionals", body: "Already using AI tools at work." },
            { Icon: Code2, title: "Developers", body: "Moving into AI systems." },
            { Icon: Building2, title: "Product, operations and business", body: "Adding data and AI to what they already do." },
            { Icon: BarChart3, title: "Data professionals", body: "With 1+ years, adding GenAI and deployment." },
        ],
        yes: ["You want to move into data science, from any field", "You already work with data and want to build with GenAI", "You have never written code. We teach it from the start"],
        no: ["You want a no-code course: you learn Python here from Term 1", "You only want recorded videos: classes here are 100% live", "You want a short course: this program runs for 44 weeks"],
        fitTitle: "Is this program right for you?",
    },
    // pp. 2 and 5
    highlights: ["40,000+ professionals upskilled", "9,000+ career transitions", "350+ companies where our learners work", "17 hands-on projects, plus a capstone"],
    // p. 4
    outcomes: {
        title: "Finish Ready to Predict, Build and Deploy",
        lede: "Five things you can do by the end, and where the program teaches each one.",
        how: [
            { body: "A patient record checker, a credit risk model and a model that retrains itself", terms: "Terms 1, 6, 8" },
            { body: "A digit reader, a research assistant, a team of agents and a live AI service", terms: "Terms 2-5" },
            { body: "BERT for text, defect detection, demand forecasts and streaming sensor data", terms: "Terms 7, 11" },
            { body: "Dashboards and a five-minute story that ends with a decision", terms: "Term 9" },
            { body: "One capstone in your domain, deployed and presented", terms: "Term 12" },
        ],
    },
    // pp. 49 and 50
    placement: {
        h2Before: "Get Ready for Data Science ",
        h2Key: "Interviews",
        cards: [
            { title: "A domain portfolio", body: "Your projects and capstone, in one place.", icon: "briefcase" },
            { title: "Resume and LinkedIn reviews", body: "ATS-friendly, built around your skills and domain.", icon: "resume" },
            { title: "Interview practice", body: "Machine learning and SQL rounds, case interviews and 5 mock interviews with an industry expert.", icon: "interview" },
            { title: "Direct job referrals", body: "Your profile goes straight to decision makers, with complete support until you are placed.", icon: "calls" },
        ],
    },
    // pp. 11 and 5
    projects: {
        title: "17 Hands-on Data Science Projects, One or More in Every Term",
        lede: "From a patient record checker to a model that retrains itself, each with a result you can show.",
        groups: [
            { label: "Python, GenAI and AI agents", terms: [1, 2, 3, 4, 5] },
            { label: "Data science and MLOps", terms: [6, 7, 8] },
            { label: "Data tools and capstone", terms: [9, 10, 11, 12] },
        ],
    },
    // p. 42
    capstones: {
        title: "Pick the Industry You Want to Work In",
        lede: "12 capstones, with a match for each of the five domains. You choose one and make it your own.",
        areas: [
            { label: "BFSI", items: ["The Loan Officer's Co-Pilot", "The UPI Fraud Shield"] },
            { label: "Healthcare", items: ["The Early Warning System for Hospitals", "The Medicine Safety Radar"] },
            { label: "Supply chain", items: ["The Shelf That Never Runs Empty", "The Smart Delivery Planner"] },
            { label: "Manufacturing", items: ["The Machine That Predicts Its Own Breakdown", "The Quality Inspector That Never Blinks"] },
            { label: "HR", items: ["The Stay Interview Engine"] },
            { label: "Also on the list", items: ["The Crop Doctor", "The Power Demand Forecaster", "The Next Best Offer Engine"] },
        ],
    },
    // p. 12
    colab: {
        title: "Build Your Capstone With a Startup Team",
        line: "Work on real startup and enterprise-grade data and GenAI projects in the last two weeks of the program.",
        steps: [
            { title: "Scope it", body: "Define the problem, the data and the success measure." },
            { title: "Build with a startup team", body: "Plan the model and the GenAI or agent feature, then build it." },
            { title: "Deploy and monitor", body: "Put your solution live and watch how it performs." },
            { title: "Present to a panel", body: "Show your work and handle their questions." },
        ],
        gains: ["2 AI Co-Lab certificates", "Something real to show in an interview or at work"],
    },
    // p. 13
    theme: {
        tag: "Bring your own project",
        title: "Bring Your Own Problem. Leave With a Solution.",
        line: "It can come from your own domain or business.",
        items: [
            { title: "Bring your problem", body: "The problem, plus what you know about your domain.", terms: "" },
            { title: "Get 1:1 expert guidance", body: "With mentorship as you build.", terms: "" },
            { title: "Build your data solution", body: "You solve a problem you care about.", terms: "" },
            { title: "Keep learning after the program", body: "Re-enter, upgrade and refresh with a 3-year flexible subscription.", terms: "" },
        ],
    },
    // p. 10; the uses are from the syllabus, pp. 14 to 40
    tools: {
        title: "22 Tools That Data Teams Use",
        lede: "You work with all of these during the program.",
        groups: [
            { label: "Python and machine learning", items: ["Python", "scikit-learn", "PyTorch", "XGBoost", "Prophet", "OpenCV"], use: "Predictive models, forecasts and image processing" },
            { label: "GenAI and agents", items: ["Hugging Face", "LangChain", "LangGraph"], use: "LLM apps, RAG assistants and research agents" },
            { label: "Deployment and MLOps", items: ["FastAPI", "Docker", "MLflow", "Airflow"], use: "Model APIs, experiment tracking and pipelines" },
            { label: "Analytics and dashboards", items: ["Excel", "Power BI", "Tableau"], use: "Fast analysis, dashboards and data stories" },
            { label: "Databases", items: ["SQL", "MongoDB"], use: "Queries, table design and model-ready features" },
            { label: "Big data", items: ["PySpark", "Kafka"], use: "Streaming data, and data too big for one machine" },
            { label: "Cloud", items: ["AWS", "Azure"], use: "Machine learning and GenAI models in the cloud" },
        ],
    },
    // p. 5
    syllabus: { title: "Data Science and GenAI Syllabus: 44 Weeks, Term by Term", lede: "20 weeks of Python, GenAI and AI agents, 14 weeks of data science and MLOps, then 10 weeks of data tools and your capstone." },
    // pp. 53 and 5
    certification: {
        h2: "Get Your Data Science Certification With Microsoft",
        points: ["Microsoft certification, plus 2 AI Co-Lab certificates", "17 projects, from raw data to live models", "One capstone, deployed in your domain"],
        others: [
            { title: "Microsoft Certifications", body: "Globally recognised credentials backed by Microsoft." },
            { title: "AI Co-Lab Project Certificate", body: "Boosts your credibility in the IT sector and enhances your career prospects." },
        ],
        deck: ["microsoft", "colab"],
    },
    // p. 56
    fee: {
        amount: "₹1,59,000",
        gst: "+ GST",
        emi: "No-cost EMI from ₹7,999/month",
        detail: "One fee, everything included. Pay at once, or in no-cost EMIs. Ask your Program Advisor about the fee or your EMI.",
        covers: ["Live, instructor-led classes", "17 hands-on projects", "A capstone in your domain", "AI Co-Lab experience", "3-year flexible subscription", "5 mock interviews", "Resume help and job referrals", "Microsoft certification"],
    },
    // p. 55
    admission: {
        body: "We check that the program fits your background and goal before you join.",
        steps: [
            { title: "Attend a demo class", line: "Sit in a live class and see how it's taught. Then decide." },
            { title: "Talk to your Program Advisor", line: "Your background, your goal, and the domain you want to work in." },
            { title: "Get your offer", line: "Block your seat in the next batch." },
        ],
        before: [
            { title: "No coding needed to start", body: "Term 1 teaches Python from your first line." },
            { title: "Plan for 44 weeks", body: "Live classes, plus practice time on your projects." },
            { title: "You won't learn alone", body: "Unlimited doubt clearing sessions." },
            { title: "Think about your domain", body: "You choose one of five in Term 12." },
        ],
    },
    // p. 54, then pp. 5, 7, 11 to 13, 41, 42, 49, 50, 53, 55 and 56
    faq: [
        {
            id: "program",
            label: "The program",
            items: [
                { q: "What is the Advanced Data Science and GenAI Master Certification Program?", a: "It is Learnbay's 44-week, 100% live online data science course with generative AI and agentic AI. You learn Python, machine learning, GenAI and AI agents, build 17 projects and a capstone in your domain, and get certified with Microsoft." },
                { q: "Can I join this data science course with no coding background?", a: "Yes. Term 1 starts from zero in Python, so no coding background is needed." },
                { q: "Is this program right for me?", a: "It is for career switchers from any field, and for data professionals with 1+ years who want to add GenAI and deployment. We check your background and goal with you before you join." },
                { q: "Are the classes live or recorded?", a: "Classes are 100% live and led by an instructor, with unlimited doubt clearing sessions. Attend a demo class to see one yourself." },
                { q: "Is this data science course suitable for working professionals?", a: "Yes. Classes are live online and batches are flexible, so you can study alongside your job. Ask your Program Advisor which batch would suit you." },
                { q: "What is the duration of the course?", a: "44 weeks, in 12 terms: 20 weeks of Python, GenAI and AI agents, 14 weeks of data science and MLOps, then 10 weeks of data tools and your capstone. Plan for live classes, plus practice time on your projects." },
                { q: "What does the data science and GenAI syllabus cover?", a: "12 terms: Python, generative AI and RAG, AI agents, statistics and machine learning, forecasting, NLP and computer vision, deployment and MLOps, Excel, Power BI and Tableau, SQL, big data, and a capstone in your domain." },
                { q: "Does the course cover generative AI and agentic AI?", a: "Yes. Weeks 5 to 20 are about GenAI. You work with LLMs, RAG and fine-tuning, build AI agents with LangGraph, CrewAI and n8n, and put them live with FastAPI and Docker." },
                { q: "What is the 3-year flexible subscription?", a: "It lets you keep learning after the program ends. You can join again when you need to, add new skills as AI moves and go over what you learned." },
            ],
        },
        {
            id: "projects",
            label: "Projects and capstone",
            items: [
                { q: "What projects will I build?", a: "17 projects and a capstone. You build a patient record checker, a research assistant that cites its sources, a credit risk model, a demand forecast and a model that retrains itself when the data changes." },
                { q: "How does the capstone work?", a: "In Term 12 you choose a domain: BFSI, healthcare, supply chain, manufacturing or HR. You build your solution with a startup team in AI Co-Lab, deploy it and present it to a panel." },
                { q: "Can I bring my own project?", a: "Yes. Bring your own domain or business problem, and get 1:1 expert guidance to turn it into a data solution." },
                { q: "Does the program cover data structures and algorithms?", a: "Yes, as an optional add-on that gets you ready for coding rounds. It is not part of the 44 weeks, so ask your Program Advisor about it." },
            ],
        },
        {
            id: "career",
            label: "Certificate, career and fee",
            items: [
                { q: "Which certification do I get?", a: "Microsoft certification, plus 2 AI Co-Lab certificates. You also leave with a domain portfolio: 17 projects and one deployed capstone." },
                { q: "Is this a master's program in data science and AI?", a: "It is a master certification program: 44 weeks of live classes in 12 terms, 17 projects and a domain capstone, with Microsoft certification and 2 AI Co-Lab certificates." },
                { q: "What career support is included?", a: "Resume and LinkedIn reviews, 5 mock interviews with detailed feedback after each one, and job referrals. Learnbay refers you to hiring companies, with complete support until you are placed." },
                { q: "What is the course fee, and can I pay in EMIs?", a: "The program fee is ₹1,59,000 + GST, with everything included. You can pay at once, or in no-cost EMIs from ₹7,999/month." },
                { q: "Which data science course with generative AI should I choose in India?", a: "Pick one with live classes, coding taught from the start, GenAI and machine learning together, and projects you can show an employer. Learnbay's Advanced Data Science and GenAI Master Certification Program gives you all four in 44 weeks, plus job referrals and Microsoft certification." },
            ],
        },
    ],
    reviews: ["Abhi Verma", "Charu Pandey", "Kumar Atul", "Afreen Fathima", "Mohini", "Prajakta Devanand Shende", "Vidhya Bharathi S", "Mayank Ghai"],
    schema: {
        audience: "Career switchers, and data professionals with 1+ years of experience",
        prerequisites: "No coding background is needed. Python is taught from the start.",
        credential: "Microsoft certification and 2 AI Co-Lab certificates",
    },
};
