import { BarChart3, Briefcase, Code2, Database, FileText, Hammer, IndianRupee, Layers, Megaphone, Network, Sparkles, Target, TrendingUp, Users } from "@/v3/a2p2/components/icons";
/**
 * Data & Business Analytics with GenAI. Source of every fact: "04 Data and Business Analytics with GenAI.pdf" (2027, 50
 * pages), page numbers beside each part. The syllabus, projects and capstones are in ../data/analytics.ts. The brochure
 * prints no price, and Microsoft only issues the Power BI exam the program prepares for (pp. 46 and 49).
 */
export const analyticsCopy = {
    key: "analytics",
    interest: "Data Science & AI Courses",
    keeps: "/artificial-intelligence/generative-ai-analytics-course",
    name: "Data & Business Analytics with GenAI",
    // cover
    h1: "Data & Business Analytics with GenAI",
    titleLines: ["Data & Business", "Analytics with GenAI"],
    intro: "Find the insight. Prove it with data. Make the decision.",
    facts: "28 weeks, 14 projects, no coding needed to start",
    meta: {
        // SEO 31 Dec 2026: the live page's top query is "generative ai data analytics course" (GSC 146 impressions, position 15.5);
        // "Data & Business Analytics Course" is the live title's core, kept
        title: "Generative AI Data & Business Analytics Course | Learnbay",
        description: "Data analytics course with generative AI: 28 weeks live, AI first, then Excel, SQL, Power BI, Tableau and Python. 14 projects, IIT Patna certification.",
    },
    // named by the client, 29 Dec 2026 (the brochure names none): "for now place" Microsoft or IIT Patna, or both
    partners: ["iitPatna"],
    // pp. 5, 7 and 9; the goal is the first of the two analyst roles on pp. 7 and 42
    roadmap: {
        from: "Any Background",
        goal: "Data Analyst",
        duration: "28 weeks",
        heading: "Your data analyst roadmap: skills you'll build in 28 weeks",
        skills: ["AI for Analysts", "Excel Dashboards", "SQL Queries", "Power BI and Tableau", "Python Automation", "Business Analysis"],
        terms: ["Term 1", "Term 6", "Term 7", "Term 8", "Term 9", "Term 11"],
        icons: [Sparkles, FileText, Database, BarChart3, Code2, Briefcase],
    },
    // p. 3
    promise: "Real business problems. You find the answer.",
    // pp. 5 and 7, and the three pillars on the cover
    answer: {
        tag: "The program in short",
        h2: "What Is Data & Business Analytics with GenAI?",
        lead: "Data & Business Analytics with GenAI is Learnbay's 28-week, 100% live data analytics course with generative AI. It starts with 7 weeks of AI for analysts, then teaches Excel, SQL, Power BI, Tableau, Python, statistics and business analysis. It is for people from any background with 6+ months of work experience, and no coding is needed to start. You build 14 hands-on projects, finish with a capstone in your domain and get certified with IIT Patna.",
        points: [
            { title: "Start with AI", body: "Assistants, agents and no-code apps." },
            { title: "Master the tools", body: "Excel, SQL, Power BI, Tableau and Python." },
            { title: "Drive the decision", body: "Statistics and business analysis." },
        ],
    },
    // p. 3
    problems: {
        title: "Real Business Problems You Will Solve",
        lede: "Pick one of these as your capstone, or another from the list. There are 12 to choose from.",
        items: [
            { problem: "Sales are slipping and nobody agrees on the reason.", build: "The Sales Turnaround Plan" },
            { problem: "Leaders cannot say which campaigns bring profit.", build: "The Marketing Money Map" },
            { problem: "Thousands install an app and most stop before the first purchase.", build: "The App Drop-Off Mystery" },
            { problem: "A bank cannot treat every branch the same way.", build: "The Branch Performance Scorecard" },
            { problem: "Winning customers is costly when they do not stay.", build: "The Leaky Bucket Report" },
        ],
    },
    // pp. 6, 5, 7, 42 and 43
    why: {
        tag: "From any background, into analytics",
        title: "Why Learn Data & Business Analytics With Learnbay?",
        lede: "Five reasons to choose this data analytics and generative AI program, and the career support behind it.",
        why: [
            { Icon: Sparkles, title: "AI first, then analytics", body: "7 weeks of AI, then every analyst tool with AI beside it." },
            { Icon: Network, title: "Data and business analysis together", body: "Find the insight, then write the business case for it." },
            { Icon: Layers, title: "14 hands-on projects", body: "Then a capstone in your domain. Choose one of 12 and make it your own." },
            { Icon: Hammer, title: "Bring your own project", body: "1:1 expert guidance to turn your problem into a data solution." },
            { Icon: TrendingUp, title: "3-year flexible subscription", body: "Re-enter, upgrade and refresh skills as data and AI evolve." },
            { Icon: Target, title: "Career support", body: "5 mock interviews with industry experts, resume help and job referrals." },
        ],
        who: [
            { Icon: Megaphone, title: "Sales and marketing", body: "Customer segments and campaign results." },
            { Icon: IndianRupee, title: "Finance and banking", body: "Risk dashboards and branch scorecards." },
            { Icon: Layers, title: "Operations", body: "Supply chain, stock and process maps." },
            { Icon: Users, title: "HR", body: "Attrition analysis and retention plans." },
        ],
        yes: ["You want to move into data or business analyst roles", "You make reports today and want to make decisions", "You have never written code. We teach it from the start"],
        no: ["You want to skip SQL and Python: both are part of the program", "You only want recorded videos: classes here are 100% live", "You have less than 6 months of work experience"],
        fitTitle: "Is this program right for you?",
    },
    // pp. 2 and 5
    highlights: ["40,000+ professionals upskilled", "9,000+ career transitions", "350+ companies where our learners work", "14 hands-on projects, plus a capstone"],
    // p. 4
    outcomes: {
        title: "Finish With Skills Every Analyst Job Asks For",
        lede: "Five things you can do by the end, and where the program teaches each one.",
        how: [
            { body: "Prompts, RAG without code and checked answers", terms: "Terms 1-5" },
            { body: "Power Query, DAX, Copilot and interactive maps", terms: "Terms 6, 8" },
            { body: "Joins, window functions and scheduled reports", terms: "Terms 7, 9" },
            { body: "BRD, user stories, process maps and ROI", terms: "Term 11" },
            { body: "Data stories, and a capstone panel", terms: "Terms 2, 12" },
        ],
    },
    // pp. 42 and 43 (the brochure has no roles page)
    placement: {
        h2Before: "Get Ready for Data and Business Analyst ",
        h2Key: "Interviews",
        cards: [
            { title: "A dashboard portfolio", body: "Your projects and capstone, in one place.", icon: "briefcase" },
            { title: "Resume and LinkedIn reviews", body: "ATS-friendly, built around your skills and domain.", icon: "resume" },
            { title: "Interview practice", body: "Excel and SQL tests, analyst cases and 5 mock interviews with industry experts.", icon: "interview" },
            { title: "Direct job referrals", body: "Your profile goes straight to decision makers, with complete support until you are placed.", icon: "calls" },
        ],
    },
    // pp. 11 and 5
    projects: {
        title: "14 Hands-on Data Analytics Projects, One or More in Every Term",
        lede: "Each project ends with a result you can show.",
        groups: [
            { label: "AI for analysts", terms: [1, 2, 3, 4, 5] },
            { label: "Analytics tools and statistics", terms: [6, 7, 8, 9, 10] },
            { label: "Business analysis and capstone", terms: [11, 12] },
        ],
    },
    // pp. 35 and 36
    capstones: {
        title: "Pick the Industry You Want to Work In",
        lede: "You choose one domain in Term 12. Then choose one of 12 capstones and make it yours.",
        areas: [
            { label: "BFSI", items: ["The Risk Watchtower", "The Branch Performance Scorecard"] },
            { label: "Retail", items: ["The Supply Chain X-Ray", "The Quick Commerce Playbook", "The Festive Season Planner"] },
            { label: "Healthcare", items: ["The Hospital Flow Fixer"] },
            { label: "HR", items: ["The People Puzzle"] },
            { label: "Marketing", items: ["The Customer Tribe Finder", "The Marketing Money Map"] },
            { label: "For any domain", items: ["The Sales Turnaround Plan", "The Leaky Bucket Report", "The App Drop-Off Mystery"] },
        ],
    },
    // p. 12
    colab: {
        title: "Build Your Capstone With a Startup Team",
        line: "Work on real startup and enterprise-grade data and GenAI projects in the last two weeks of the program.",
        steps: [
            { title: "Scope it", body: "Define the question, the data and the success measure." },
            { title: "Build with a startup team", body: "Bring SQL, dashboards and AI together." },
            { title: "Find the insight", body: "Turn your analysis into a clear recommendation." },
            { title: "Present to a panel", body: "Show your work and handle their questions." },
        ],
        gains: ["2 AI Co-Lab certificates", "Something real to show in an interview or at work"],
    },
    // p. 13
    theme: {
        tag: "Bring your own project",
        title: "Bring Your Own Problem, Leave With a Solution",
        line: "It can come from your own domain or business.",
        items: [
            { title: "You bring", body: "Your problem and your domain knowledge.", terms: "" },
            { title: "We bring", body: "1:1 expert guidance and mentorship.", terms: "" },
            { title: "You build", body: "A data solution to a problem you care about.", terms: "" },
        ],
    },
    // p. 10
    tools: {
        title: "13 Tools Analysts Use at Work",
        lede: "What you use, and what you use it for.",
        groups: [
            { label: "AI assistants", items: ["ChatGPT", "Claude", "Gemini"], use: "Draft analysis, then check it" },
            { label: "Automation", items: ["n8n"], use: "Send alerts and routine reports" },
            { label: "Excel and databases", items: ["Excel", "Power Query", "SQL"], use: "Clean, join and query data" },
            { label: "Dashboards", items: ["Power BI", "Tableau"], use: "Show leaders what changed" },
            { label: "Python", items: ["Python", "Pandas"], use: "Automate what spreadsheets cannot" },
            { label: "Business analysis", items: ["Jira", "Miro"], use: "Backlogs and process maps" },
        ],
    },
    // pp. 5 and 9
    syllabus: { title: "Data Analytics with GenAI Syllabus: 28 Weeks, Term by Term", lede: "7 weeks of AI for analysts, 16 weeks of analytics tools and statistics, then 5 weeks of business analysis and your capstone." },
    // pp. 46 and 12
    certification: {
        h2: "Get Certified With IIT Patna",
        points: ["Certificates from IIT Patna and AI Co-Lab", "14 projects, from raw data to decisions", "One capstone, in your domain"],
        others: [
            { title: "IIT Patna Certification", body: "In collaboration with Vishlesan I-Hub Foundation, IIT Patna." },
            { title: "2 AI Co-Lab Certificates", body: "Proof you used AI and data to solve a real business problem." },
            { title: "Power BI Exam Preparation", body: "For the Power BI Data Analyst Associate exam. Booked with and issued by Microsoft." },
        ],
        deck: ["iit", "colab"],
    },
    // p. 49 prints no price: the amount is the client's own (31 Dec 2026)
    fee: {
        amount: "₹1,59,000",
        gst: "+ GST",
        emi: "No-cost EMI available",
        detail: "One fee, everything included. Pay at once, or in no-cost EMIs. Ask your Program Advisor for your monthly plan.",
        covers: ["Live, instructor-led classes", "14 hands-on projects", "A capstone in your domain", "AI Co-Lab experience", "3-year flexible subscription", "5 mock interviews", "Resume help and job referrals", "Microsoft exam preparation"],
    },
    // p. 48
    admission: {
        body: "We check that the program fits your background and goal before you join.",
        steps: [
            { title: "Attend a demo class", line: "Sit in a live class and see how it's taught. Then decide." },
            { title: "Talk to your Program Advisor", line: "Your background, your goal, and the domain you want to work in." },
            { title: "Get your offer", line: "Block your seat in the next batch." },
        ],
        before: [
            { title: "No coding needed to start", body: "SQL starts in Term 7 and Python in Term 9." },
            { title: "Plan for 28 weeks", body: "Live classes, plus practice time on your projects." },
            { title: "You won't learn alone", body: "Live instructors and 1:1 project guidance." },
            { title: "Think about your domain", body: "You choose one in Term 12." },
        ],
    },
    // p. 47, then pp. 5, 7, 10, 12, 13, 35, 42, 43, 46, 48 and 49
    faq: [
        {
            id: "program",
            label: "The program",
            items: [
                { q: "Which is the best data analytics course with generative AI for working professionals?", a: "Pick one that is live, project-based and teaches both data and business analysis. Learnbay's Data & Business Analytics with GenAI is 28 weeks of 100% live classes: 7 weeks of AI first, then Excel, SQL, Power BI, Tableau and Python, with 14 projects, a capstone in your domain and IIT Patna certification. Learnbay has trained working professionals since 2015, from its Bengaluru HQ." },
                { q: "Does it cover generative AI and agentic AI?", a: "Yes. The first 7 weeks are AI for analysts: prompts and RAG without code, generative AI for reports and storytelling, AI agents that automate reports with n8n, and no-code data apps. Then you learn to check AI for accuracy, cost and bias, and to follow the DPDP Act." },
                { q: "Does it teach business analysis as well as data analytics?", a: "Yes. Term 11 covers the business analyst role: the BRD, user stories, Jira, process maps and ROI. You find the insight, then write the business case for it." },
                { q: "Do I need to know coding?", a: "No coding is needed to start. SQL is taught from the start in Term 7, and Python in Term 9." },
                { q: "Is this program right for me?", a: "It is for people from any field with 6+ months of work experience. We check your background and goal with you before you join." },
                { q: "Are classes live or recorded?", a: "100% live, by an instructor, in flexible batches. Attend a demo class to sit in one yourself." },
                { q: "How long is the course?", a: "28 weeks across 12 terms, from AI for analysts to your capstone: 7 weeks of AI, 16 weeks of analytics tools and statistics, then 5 weeks of business analysis and your capstone. Plan for live classes, plus practice time on your projects." },
                { q: "Which tools will I use?", a: "ChatGPT, Claude and Gemini to draft analysis, n8n for alerts, Excel, Power Query and SQL for data, Power BI and Tableau for dashboards, Python and Pandas for automation, and Jira and Miro for business analysis." },
                { q: "What is the 3-year flexible subscription?", a: "It lets you keep learning after the program ends. You can join again when you need to, add new skills as AI moves, and go over what you learned." },
            ],
        },
        {
            id: "projects",
            label: "Projects and capstone",
            items: [
                { q: "What will I actually build?", a: "14 projects and a capstone. The projects run from answering a manager's vague request with AI you have checked to proving the savings of a redesigned approval process with a business case." },
                { q: "How does the capstone work?", a: "You choose a domain in Term 12: BFSI, retail, healthcare, HR or marketing. Then you pick one of 12 capstones, build it with a startup team in AI Co-Lab and present your recommendation to a panel." },
                { q: "Can I bring my own project?", a: "Yes. Bring a problem from your own domain or business, and get 1:1 expert guidance to turn it into a data solution." },
            ],
        },
        {
            id: "career",
            label: "Certificates, career and fee",
            items: [
                { q: "Which certificates do I get?", a: "An IIT Patna certification, in collaboration with Vishlesan I-Hub Foundation, and 2 AI Co-Lab certificates. The program also prepares you for the Power BI Data Analyst Associate exam, which is booked with and issued by Microsoft. It is not a certificate from this program." },
                { q: "Will it prepare me for data analyst and business analyst interviews?", a: "Yes. You practise Excel and SQL tests and data and business analyst case interviews, and get 5 mock interviews with industry experts, with detailed feedback." },
                { q: "Does the course include placement support and job referrals?", a: "Yes. You get a dashboard portfolio, resume and LinkedIn reviews, 5 mock interviews and direct job referrals. Learnbay refers you directly to hiring companies, with complete support until you are placed. The jobs are matched to your skills and domain, and include roles that are not posted to job boards." },
                { q: "What is the fee for Data & Business Analytics with GenAI, and can I pay in EMIs?", a: "The program fee is ₹1,59,000 + GST. You can pay at once, or in no-cost EMIs. Ask your Program Advisor for your monthly plan." },
            ],
        },
    ],
    reviews: ["Tisha Bhoomi", "Ganesh335", "Saumya arya", "Meet Thakkar", "Anand Kumar", "Rajath", "Harsha Nandam", "Tarun Gehani"],
    schema: {
        audience: "People from any background with 6+ months of work experience who want to move into data or business analyst roles",
        prerequisites: "6+ months of work experience in any field. No coding is needed to start.",
        credential: "IIT Patna (Vishlesan I-Hub Foundation) certification and 2 AI Co-Lab certificates",
    },
};
