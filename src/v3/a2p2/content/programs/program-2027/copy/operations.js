import { Briefcase, Code2, Layers, LockKeyhole, MessagesSquare, ScanEye, Search, Target, Users, Wrench } from "@/v3/a2p2/components/icons";
/**
 * AI for Manufacturing & Supply Chain (before 31 Dec 2026, "AI for Operations Professionals"). Source of every fact: the
 * client's updated brochure, "6 Learnbay_AI_for_Manufacturing_and_Supply_Chain_Brochure_2027_redesign_v7.pdf" (27 pages;
 * client, 31 Dec 2026), page numbers beside each part. The syllabus and projects are in ../data/operations.ts.
 * Updated the same day from the client's second set (folder "A2p2"): 16 weeks, IIT Patna, 3 mock interviews and 1 year of job support.
 * Page numbers without a note are the first set's.
 */
export const operationsCopy = {
    key: "operations",
    interest: "Data Science & AI Courses",
    keeps: "/artificial-intelligence/applied-ai-practitioner-program",
    live: "/ai-course-for-manufacturing-and-supply-chain",
    name: "AI for Manufacturing & Supply Chain",
    unit: "Module",
    // cover: "Live, mentor-led program"
    pill: { mark: "New", text: "Live, mentor-led program" },
    format: "Live, mentor-led",
    h1: "AI for Manufacturing & Supply Chain",
    titleLines: ["AI for Manufacturing", "& Supply Chain"],
    intro: "Run smoother operations with fewer surprises",
    facts: "16 weeks, 4 projects, no coding needed",
    meta: {
        // SEO 31 Dec 2026: course-intent title ("AI in manufacturing / supply chain course"), IIT Patna as the trust fact
        title: "AI for Manufacturing & Supply Chain Course | IIT Patna",
        description: "Learnbay's AI for Manufacturing & Supply Chain course: 16 live weeks, no coding, IIT Patna certification. Build an SOP assistant and purchasing AI agents.",
    },
    // cover and p. 26
    partners: ["iitPatna"],
    // pp. 6 and 10 to 21; "Industry mentors" pp. 3 and 25. "Operations" is the brochure's own word (cover, p. 22)
    roadmap: {
        from: "Plant &\u00a0Supply\u00a0Chain Professional",
        goal: "AI-Ready Plant &\u00a0Supply\u00a0Chain Professional",
        duration: "16 weeks",
        heading: "AI skills for your plant and supply chain, built in 16 weeks",
        skills: ["Purchasing Prompts", "SOP Assistants", "Plant Pilot Planning", "Stock Analysis", "Supplier Comparison", "SOP Answer Checks"],
        terms: ["Module 1", "Module 2", "Module 3", "Module 4", "Module 4", "Module 5"],
        icons: [MessagesSquare, Wrench, Target, Layers, Search, ScanEye],
        steps: ["Live classes", "Plant and purchasing projects", "Industry mentors"],
    },
    // cover
    promise: "Smoother operations. Fewer surprises.",
    // pp. 3, 5 and 8, and the three pillars on the cover
    answer: {
        tag: "The program in short",
        h2: "What Is AI for Manufacturing & Supply Chain?",
        lead: "AI for Manufacturing & Supply Chain is Learnbay's 16-week live AI course for manufacturing and supply chain professionals with 1+ years of experience, certified by Vishlesan i-Hub Foundation, IIT Patna. Industry mentors lead 5 modules with 4 projects, and no coding is needed. You build an SOP and maintenance assistant, plan an AI pilot and create an AI agent team for purchase requests.",
        points: [
            { title: "Ask your SOPs", body: "A chatbot for procedures and safety." },
            { title: "Plan an AI pilot", body: "Value, readiness and the rules that apply." },
            { title: "Prepare purchases", body: "Three AI agents, a manager approves." },
        ],
    },
    // p. 5
    problems: {
        tag: "What you will use it for",
        title: "AI Use Cases for Your Plant and Supply Chain",
        lede: "Four uses, and the project behind each one.",
        items: [
            { problem: "Operators ask about procedures and safety, and see the source.", build: "SOP and maintenance assistant" },
            { problem: "Choose one AI pilot and check the rules that apply to it.", build: "AI pilot brief for your organisation" },
            { problem: "Find low stock, compare suppliers and prepare the request.", build: "Purchase request agent team" },
            { problem: "Score how often your SOP assistant answers correctly.", build: "Quality review of your SOP and maintenance assistant" },
        ],
    },
    // pp. 3, 5, 9, 13, 15, 16, 19, 22 and 25
    why: {
        tag: "Built around plant and supply chain work",
        title: "Why Learn AI for Manufacturing & Supply Chain With Learnbay?",
        lede: "Six reasons to join, from the projects you build to the career support.",
        why: [
            { Icon: Wrench, title: "Projects from plant and supply work", body: "Procedures, maintenance, stock and suppliers." },
            { Icon: Code2, title: "No coding needed", body: "You can join without a coding background." },
            { Icon: Target, title: "A plan for your own team", body: "Score your team's tasks on value, effort and risk, then choose one pilot." },
            { Icon: Users, title: "Led by industry mentors", body: "They teach your live classes and guide your projects." },
            { Icon: LockKeyhole, title: "Rules checked first", body: "The DPDP Act, and how to find the rules that apply in your own sector." },
            { Icon: Briefcase, title: "1 year of job support", body: "3 mock interviews, resume and LinkedIn reviews, and an operations AI portfolio." },
        ],
        whoTitle: "Who Is This Program For?",
        who: [
            { Icon: MessagesSquare, title: "Plant operations teams", body: "Let operators ask about procedures and safety." },
            { Icon: Wrench, title: "Maintenance teams", body: "Get answers from a machine maintenance manual." },
            { Icon: Layers, title: "Procurement and stock teams", body: "Find low stock, compare suppliers and prepare the purchase request." },
            { Icon: Target, title: "Team leads", body: "Take an AI pilot brief to your management." },
        ],
        yes: ["You work in manufacturing or supply chain", "You want to use AI on SOPs, maintenance, stock and purchasing", "You have never written code. None is needed"],
        no: ["You want to learn to code: this program needs no coding", "You only want recorded videos: classes here are live", "You have less than 1 year of experience in manufacturing or supply chain"],
        fitTitle: "Is this program right for you?",
    },
    // pp. 2 and 8
    highlights: ["40,000+ professionals upskilled", "9,000+ career transitions", "350+ companies where our learners work", "4 projects, built around plant and supply chain work"],
    // p. 4; the lines from pp. 11, 13, 16, 19 and 21
    outcomes: {
        title: "Finish Ready to Use AI in Your Plant and Supply Chain",
        lede: "Five outcomes, one for each module.",
        // the program's own work first, then the brochure's line for the module (data file) under it (client, 31 Dec 2026: "domain wise")
        how: [
            { title: "Write prompts for everyday operations and purchasing tasks", terms: "Module 1" },
            { title: "Build an assistant for operating procedures, machine maintenance and safety rules", terms: "Module 2" },
            { title: "Score your team's tasks, choose one AI pilot and write the one-page brief", terms: "Module 3" },
            { title: "Set up three AI agents that find low stock, compare suppliers and write the purchase request", terms: "Module 4" },
            { title: "Score your SOP assistant's answers, and see which questions it gets wrong", terms: "Module 5" },
        ],
    },
    // p. 22
    placement: {
        h2Before: "Show Your Work, at Work or in an ",
        h2Key: "Interview",
        cards: [
            { title: "An operations AI portfolio", body: "Your 4 projects in one place, with an AI pilot brief your management could approve. Use it to grow in your role or to move to a new one.", icon: "briefcase" },
            { title: "Resume and LinkedIn reviews", body: "Built around your plant or supply chain experience and new skills.", icon: "resume" },
            { title: "Interview practice", body: "3 mock interviews with industry leaders.", icon: "interview" },
            { title: "1 year of job and placement support", body: "Unlimited job access, interview support and profile review.", icon: "calls" },
        ],
    },
    // p. 8
    projects: {
        title: "4 AI Projects for Your Plant and Supply Chain",
        lede: "One project in each of Modules 2 to 5. Module 1 has hands-on prompt exercises in class.",
        groups: [{ label: "Projects", terms: [2, 3, 4, 5] }],
    },
    // p. 19
    colab: {
        tag: "Your AI agent team",
        title: "Build a Purchasing Team of Three AI Agents",
        line: "In a no-code tool, you first build one AI agent and give it one job. Then you grow it into a team of three that handles a procurement task from stock check to purchase request.",
        steps: [
            { title: "Stock analyst", body: "Reads a stock spreadsheet and finds items below their reorder level." },
            { title: "Supplier comparer", body: "Picks the best supplier on price and delivery time." },
            { title: "Purchase-request writer", body: "Prepares the request." },
            { title: "A manager approves it", body: "A person stays in control of the final step." },
        ],
        gains: ["A purchase request ready for approval"],
    },
    // p. 9
    theme: {
        tag: "You stay in control",
        title: "Automate the Work. Stay in Control of It.",
        line: "Each project keeps you in charge in its own way.",
        items: [
            { title: "See the source", body: "The source is shown beside every answer on procedures and safety.", terms: "Module 2" },
            { title: "Check the rules", body: "Your pilot plan checks personal data and sector rules first.", terms: "Module 3" },
            { title: "Keep the final step", body: "A manager approves the purchase request.", terms: "Module 4" },
            { title: "Measure the answers", body: "A second AI scores every answer your SOP assistant gives.", terms: "Module 5" },
        ],
    },
    // pp. 7 and 16
    tools: {
        title: "The Tools You Use, Module by Module",
        lede: "What you use to build your SOP assistant and purchasing agents.",
        groups: [
            { label: "Module 1: Models you compare", items: ["GPT", "Claude", "Gemini", "Llama", "Perplexity"], use: "Compare models, then write operations and purchasing prompts" },
            { label: "Module 2: Your SOP assistant", items: ["LangChain", "LangGraph", "LangSmith", "Google Colab", "Hugging Face", "Pinecone", "Groq"], use: "The RAG pipeline behind your SOP and maintenance assistant" },
            { label: "Module 4: Your purchasing agents", items: ["No-code agent tool", "CRMs", "Spreadsheets"], use: "A stock analyst, a supplier comparer and a purchase-request writer, connected to the tools you use" },
            { label: "Module 5: Quality and cost", items: ["LangSmith", "BI dashboards"], use: "Logs, metrics, traces, usage and cost, to keep AI like your SOP assistant reliable" },
        ],
    },
    // p. 6
    syllabus: { title: "Syllabus: Your 16 Weeks, Module by Module", lede: "From prompts for purchasing tasks to an SOP assistant, an AI pilot brief and a purchasing agent team." },
    // p. 26
    certification: {
        h2: "Get Certified With IIT Patna",
        points: ["A certification from IIT Patna", "4 projects, built around plant and supply chain work", "5 modules in 16 weeks of live classes"],
        others: [{ title: "IIT Patna Certification", body: "From Vishlesan i-Hub Foundation, IIT Patna." }],
        deck: ["iit"],
    },
    // p. 26
    fee: {
        amount: "₹90,000",
        gst: "+ GST",
        emi: "No-cost EMI",
        detail: "One fee, everything included. Pay at once, or in no-cost EMIs. Ask your Program Advisor for your monthly plan.",
        covers: ["Live, mentor-led classes", "5 modules in 16 weeks", "4 plant and supply chain projects", "Hands-on prompt exercises", "Resume and LinkedIn reviews", "3 mock interviews", "1 year of job support", "An operations AI portfolio", "IIT Patna certification"],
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
            { title: "You won't learn alone", body: "Industry mentors guide your projects." },
            { title: "Think of one plant or purchasing task", body: "The one you most want AI to help with." },
        ],
    },
    // p. 24, then pp. 3, 5, 7, 8, 9, 13, 15, 16, 19, 22, 25 and 26
    faq: [
        {
            id: "program",
            label: "The program",
            items: [
                { q: "Which is the best AI course for manufacturing and supply chain professionals in India?", a: "Learnbay's AI for Manufacturing & Supply Chain is built for this role: 16 weeks of live classes led by industry mentors, 4 projects on SOPs, AI pilots, purchasing and answer quality, no coding, and IIT Patna certification. It is for professionals with 1+ years in manufacturing or supply chain." },
                { q: "Is this an AI in manufacturing course or an AI in supply chain course?", a: "Both. You use AI on plant work, such as operating procedures, machine maintenance manuals and safety rules, and on supply chain work, such as stock, suppliers and purchase requests." },
                { q: "Do I need to know coding?", a: "No coding is needed. You can join without a coding background, and you build your AI agents in a no-code tool." },
                { q: "Is this program right for me?", a: "It is for manufacturing and supply chain professionals with 1+ years of experience who want to use AI in their daily work. We check your background and goal with you before you join." },
                { q: "How are classes taught?", a: "Live, by industry mentors. Attend a demo class to see one yourself." },
                { q: "How long does it take?", a: "16 weeks, in 5 modules. Plan for live classes, plus practice time on your projects." },
                { q: "Which tools will I use?", a: "You compare GPT, Claude, Gemini, Llama and Perplexity. Your SOP assistant uses LangChain, LangGraph, LangSmith, Google Colab, Hugging Face, Pinecone and Groq. Your agent team is built in a no-code tool, and you track quality and cost with LangSmith and BI dashboards." },
            ],
        },
        {
            id: "projects",
            label: "Projects",
            items: [
                { q: "What will I actually build?", a: "4 projects, one week each: an SOP and maintenance assistant, an AI pilot brief for your organisation, a purchase request agent team, and a quality review of your SOP assistant. Module 1 has hands-on prompt exercises in class." },
                { q: "How does the AI pilot brief work?", a: "You list at least 10 tasks your team does and score each on value, effort and risk. You choose one as the pilot, check readiness and the rules, then present a one-page brief in five minutes." },
                { q: "What if I cannot share my employer's details?", a: "You can work on a sample company case for the pilot brief. Sample documents are provided for the assistant, and a stock spreadsheet is provided for the agent team." },
                { q: "Does the program cover the DPDP Act and the rules for my sector?", a: "Yes, in Module 3. You learn what the Digital Personal Data Protection (DPDP) Act means when a team puts personal data into an AI tool, the duties that begin on 13 May 2027, and the penalties. It also covers how to find the rules that apply in your own sector, and RBI's 2026 guidance on responsible AI adoption in financial services." },
                { q: "Can AI agents help with procurement and purchasing?", a: "Yes. In Module 4 you build a team of three AI agents in a no-code tool: a stock analyst finds items below their reorder level, a supplier comparer picks the best supplier on price and delivery time, and a purchase-request writer prepares the request. A manager approves it." },
                { q: "Can I build an AI chatbot for SOPs and machine maintenance?", a: "Yes. In Module 2 you build an SOP and maintenance assistant that reads operating procedures, a machine maintenance manual and safety rules. Operators ask it questions, such as \"What checks are needed before starting the machine?\", and see the source beside every answer." },
                { q: "Who stays in control of the AI agents?", a: "A person does. A manager approves the purchase request, and the program covers least privilege and human approval for irreversible actions." },
            ],
        },
        {
            id: "career",
            label: "Certificate, career and fee",
            items: [
                { q: "Which certificate do I get?", a: "IIT Patna certification, from Vishlesan i-Hub Foundation, IIT Patna. You also leave with a portfolio of 4 projects to show employers." },
                { q: "What career support is included?", a: "Resume and LinkedIn reviews, 3 mock interviews with industry leaders, and 1 year of job and placement support. That covers unlimited job access, interview support and profile review. You also leave with an operations AI portfolio of your 4 projects." },
                { q: "What is the course fee, and can I pay in EMIs?", a: "The program fee is ₹90,000 + GST. You can pay at once, or in no-cost EMIs. Ask your Program Advisor for your monthly plan." },
                { q: "Why learn with Learnbay?", a: "Learnbay has trained working professionals since 2015: 40,000+ professionals upskilled, 9,000+ career transitions, and a 4.7 rating on Google from 2,600+ reviews." },
                { q: "How do I join?", a: "Attend a demo class, talk to your Program Advisor, then block your seat in the next batch." },
            ],
        },
    ],
    reviews: ["rajhanskumarpande", "ayeshaiqbal0082", "Noor Khan", "Subhajit Banerjee", "Kuldip Goswami", "Sreekanth Pitta", "Chandana B S", "Harini"],
    schema: {
        audience: "Manufacturing and supply chain professionals with 1+ years of experience",
        prerequisites: "1+ years of experience in manufacturing or supply chain. No coding is needed.",
        credential: "IIT Patna certification",
    },
};
