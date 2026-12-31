import { BrainCircuit, CalendarCheck, CalendarClock, HeartPulse, LineChart, MessagesSquare, PhoneCall, ScanEye, Shield, Target } from "@/v3/a2p2/components/icons";
/**
 * AI for Healthcare Professionals: the administrative side of healthcare only. Source of every fact: the client's updated brochure
 * "7 Learnbay_AI_for_Healthcare_Brochure_2027_redesign_v8.pdf" (27 pages), checked against the raw syllabus "AI for Healthcare
 * course syllabus.pdf" (31 Dec 2026); page numbers beside each part. The modules and projects are in ../data/healthcare.ts.
 * The brochure states no years of experience and only "Live classes", so the page claims no more.
 * Updated the same day from the client's second set (folder "A2p2"): 16 weeks, IIT Patna, 3 mock interviews and 1 year of job support.
 * Page numbers without a note are the first set's.
 */
export const healthcareCopy = {
    key: "healthcare",
    interest: "Data Science & AI Courses",
    keeps: "/artificial-intelligence/ai-for-healthcare-professionals",
    live: "/ai-course-for-healthcare-professionals",
    name: "AI for Healthcare Professionals",
    unit: "Module",
    // p. 3, "Format"
    pill: { mark: "New", text: "Live classes, with exercises" },
    format: "Live classes",
    // cover
    h1: "AI for Healthcare Professionals",
    titleLines: ["AI for Healthcare", "Professionals"],
    intro: "Less time on admin, more time for patients",
    facts: "16 weeks, 4 projects, no coding needed",
    meta: {
        // SEO 31 Dec 2026: course-intent title ("AI course for healthcare professionals"), IIT Patna and weeks as the facts
        title: "AI Course for Healthcare Professionals | IIT Patna, 16 Weeks",
        description: "Learnbay's AI for Healthcare Professionals: 16 live weeks, no coding, IIT Patna certification. Build a clinic assistant, voice agent and reminder agents.",
    },
    // p. 23
    partners: ["iitPatna"],
    // pp. 6 and 3
    roadmap: {
        from: "Healthcare Professional",
        goal: "AI-Ready Healthcare Professional",
        duration: "16 weeks",
        heading: "AI skills for clinic admin, built in 16 weeks",
        skills: ["Clinic Admin Prompts", "Patient Services AI", "Appointment Voice AI", "Schedule Analysis", "Patient Reminders", "Clinic AI Checks"],
        terms: ["Module 1", "Module 2", "Module 3", "Module 4", "Module 4", "Module 5"],
        icons: [MessagesSquare, HeartPulse, PhoneCall, CalendarClock, CalendarCheck, ScanEye],
        steps: ["Live classes", "Class exercises", "Clinic projects"],
    },
    // p. 5
    promise: "You care for patients. Let AI help with the admin.",
    // p. 3, and the three pillars on the cover
    answer: {
        tag: "The program in short",
        h2: "What Is AI for Healthcare Professionals?",
        lead: "AI for Healthcare Professionals is Learnbay's 16-week live AI course for healthcare professionals who want to use AI in the administrative side of their work, certified by Vishlesan i-Hub Foundation, IIT Patna. In 5 modules and 4 projects, you build a clinic patient services assistant, an appointment voice agent and a reminder agent team. No coding is needed, and no project gives medical advice.",
        points: [
            { title: "Answer questions", body: "Administrative only, with the source." },
            { title: "Handle calls", body: "A voice agent for appointments." },
            { title: "Send reminders", body: "Three AI agents, and the front desk approves." },
        ],
    },
    // p. 5
    problems: {
        tag: "What you will use it for",
        title: "AI in Healthcare Administration, Day to Day",
        lede: "Four uses, and the project behind each one.",
        items: [
            { problem: "Answer questions on services, timings, booking rules, fees and insurance.", build: "Clinic patient services assistant" },
            { problem: "Help callers with an appointment, for administrative requests only.", build: "Clinic appointment voice agent" },
            { problem: "Get tomorrow's patient reminders checked and ready to send.", build: "Appointment reminder agent team" },
            { problem: "Score how often your clinic assistant answers correctly.", build: "Quality review of your clinic patient services assistant" },
        ],
    },
    // pp. 3, 5, 9, 15, 19, 21 and 25
    why: {
        tag: "Built around clinic admin",
        title: "Why Learn AI for Healthcare With Learnbay?",
        lede: "Six reasons to join, from the first class to your job support.",
        why: [
            { Icon: CalendarCheck, title: "Projects from clinic work", body: "Class exercises use everyday clinic administration tasks, and so do your projects." },
            { Icon: BrainCircuit, title: "No coding needed", body: "You can join without a coding background." },
            { Icon: Shield, title: "No medical advice", body: "Every project stays on the administrative side of healthcare." },
            { Icon: PhoneCall, title: "A voice agent to show", body: "It helps callers with an appointment. You can talk to it and demonstrate it." },
            { Icon: LineChart, title: "An assistant you can keep reliable", body: "Learn the KPIs to watch after launch: accuracy, latency, cost and drift." },
            { Icon: Target, title: "1 year of job support", body: "Unlimited job access, interview support and profile review." },
        ],
        whoTitle: "Who Is This Program For?",
        who: [
            { Icon: MessagesSquare, title: "You answer patient questions", body: "Services, timings, booking rules, fees and insurance." },
            { Icon: PhoneCall, title: "You take appointment calls", body: "Callers need help with an appointment or an administrative request." },
            { Icon: CalendarCheck, title: "You send reminders", body: "Each patient on tomorrow's list needs a correct reminder." },
        ],
        yes: ["You work in healthcare", "You want to use AI in the administrative side of your work", "You have never written code. None is needed"],
        no: ["You want AI for medical advice: no project here gives it", "You want to learn to code: this program needs no coding", "You only want recorded videos: classes here are live"],
        fitTitle: "Is this program right for you?",
    },
    // p. 2, then p. 8
    highlights: ["40,000+ professionals upskilled", "9,000+ career transitions", "350+ companies where our learners work", "4 projects, built around clinic admin"],
    // p. 4 (the five outcomes are in ../data), then pp. 11, 13, 15, 18 and 19
    outcomes: {
        title: "Finish Ready to Use AI in Clinic Admin",
        lede: "Five outcomes, one for each module.",
        // the program's own work first, then the brochure's line for the module (data file) under it (client, 31 Dec 2026: "domain wise")
        how: [
            { title: "Write prompts for everyday clinic administration tasks", terms: "Module 1" },
            { title: "Build a clinic assistant that answers questions on timings, booking rules, fees and insurance", terms: "Module 2" },
            { title: "Build a voice agent that helps callers with an appointment", terms: "Module 3" },
            { title: "Set up three AI agents that list tomorrow's appointments, write the reminders and check them", terms: "Module 4" },
            { title: "Score how often your clinic assistant answers correctly, and learn the KPIs: accuracy, latency, cost and drift", terms: "Module 5" },
        ],
    },
    // p. 21
    placement: {
        h2Before: "Show Your Work, at Work or in an ",
        h2Key: "Interview",
        cards: [
            { title: "A healthcare AI portfolio", body: "Your 4 projects, in one place, with a voice agent you can talk to and demonstrate. Use it to grow in your role or to move to a new one.", icon: "briefcase" },
            { title: "Resume and LinkedIn reviews", body: "Built around your healthcare experience and new skills.", icon: "resume" },
            { title: "Interview practice", body: "3 mock interviews with industry leaders.", icon: "interview" },
            { title: "1 year of job and placement support", body: "Unlimited job access, interview support and profile review.", icon: "calls" },
        ],
    },
    // pp. 8 and 3
    projects: {
        title: "4 Healthcare AI Projects, Built Around Clinic Admin",
        lede: "One project in each of Modules 2 to 5. Module 1 has hands-on prompt exercises in class. No project gives medical advice.",
        groups: [{ label: "Projects", terms: [2, 3, 4, 5] }],
    },
    // p. 18
    colab: {
        tag: "Your AI agent team",
        title: "Build an Appointment Reminder Team of Three AI Agents",
        line: "In a no-code tool, you first build one AI agent and give it one job. Then you grow it into a team of three.",
        steps: [
            { title: "Schedule analyst", body: "Lists tomorrow's appointments from a spreadsheet of sample bookings." },
            { title: "Reminder writer", body: "Drafts a reminder for each patient." },
            { title: "Reviewer", body: "Checks each one is correct and has no medical advice." },
            { title: "The front desk approves", body: "The final step stays with a person." },
        ],
        gains: ["Tomorrow's patient reminders, ready to send"],
    },
    // p. 9
    theme: {
        tag: "Safe by design",
        title: "AI Handles the Admin. It Gives No Medical Advice.",
        line: "Each of your four projects has its own check.",
        items: [
            { title: "See the source", body: "Your clinic assistant answers administrative questions and shows its source.", terms: "Module 2" },
            { title: "Hand over to a person", body: "The voice agent hands over to a person when it should.", terms: "Module 3" },
            { title: "No medical advice", body: "A reviewer checks that each reminder has no medical advice, and the front desk approves the reminders.", terms: "Module 4" },
            { title: "Measure the answers", body: "A second AI scores every answer your clinic assistant gives.", terms: "Module 5" },
        ],
    },
    // p. 7
    tools: {
        title: "The Tools You Use, Module by Module",
        lede: "What you use to build your clinic assistant, appointment voice agent and reminder agents.",
        groups: [
            { label: "Module 1: Models you compare", items: ["GPT", "Claude", "Gemini", "Llama", "Perplexity"], use: "Compare models, then write prompts for clinic admin tasks" },
            { label: "Module 2: Your clinic assistant", items: ["LangChain", "LangGraph", "LangSmith", "Google Colab", "Hugging Face", "Pinecone", "Groq"], use: "The RAG pipeline behind your clinic assistant" },
            { label: "Module 3: Your appointment voice agent", items: ["Ultravox"], use: "Its instructions, voice, knowledge and tools" },
            { label: "Module 4: Your reminder agents", items: ["No-code agent tool", "CRMs", "Spreadsheets"], use: "A schedule analyst, a reminder writer and a reviewer, connected to the tools you use" },
            { label: "Module 5: Quality and cost", items: ["LangSmith", "BI dashboards"], use: "Logs, metrics, traces, usage and cost, to keep AI like your clinic assistant reliable" },
        ],
    },
    // p. 6
    syllabus: { title: "Syllabus: Your 16 Weeks, Module by Module", lede: "From prompts for clinic admin to a patient services assistant, an appointment voice agent and a reminder agent team." },
    // p. 23
    certification: {
        h2: "Get Certified With IIT Patna",
        points: ["A portfolio of 4 clinic admin projects to show employers", "A clinic assistant and a voice agent that you built", "A scored report on how often your clinic assistant is right"],
        others: [{ title: "IIT Patna Certification", body: "From Vishlesan i-Hub Foundation, IIT Patna." }],
        deck: ["iit"],
    },
    // p. 26
    fee: {
        amount: "₹90,000",
        gst: "+ GST",
        emi: "No-cost EMI",
        detail: "One fee, everything included. Pay at once, or in no-cost EMIs. Ask your Program Advisor for your monthly plan.",
        covers: ["Live classes", "5 modules in 16 weeks", "4 clinic admin projects", "Hands-on prompt exercises", "Resume and LinkedIn reviews", "3 mock interviews", "1 year of job support", "IIT Patna certification"],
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
            { title: "Check your fit first", body: "Your Program Advisor helps you decide." },
            { title: "Think of one admin task", body: "The one you most want AI to help with." },
        ],
    },
    // p. 24, then pp. 3, 5, 6 to 9, 12 to 21, 23, 25 and 26
    faq: [
        {
            id: "program",
            label: "The program",
            items: [
                { q: "Which is the best AI course for healthcare professionals in India?", a: "If you want AI for the administrative side of healthcare, Learnbay's AI for Healthcare Professionals is built for it: 16 weeks of live classes, 4 clinic admin projects, no coding and IIT Patna certification. No project gives medical advice." },
                { q: "Do I need to know coding?", a: "No coding is needed. You can join without a coding background." },
                { q: "Is this program right for me?", a: "It is for healthcare professionals who want to use AI in the administrative side of their work. We check your background and goal with you before you join." },
                { q: "Does this AI in healthcare course cover medical advice?", a: "No. It covers the administrative side of healthcare only, and no project gives medical advice." },
                { q: "Does it cover generative AI and agentic AI?", a: "Yes. Module 1 covers how models such as GPT, Claude and Gemini work and how to prompt them for clinic admin. Module 4 covers generative AI versus agentic AI, and you build one AI agent, then a team of three, in a no-code tool." },
                { q: "How are classes taught?", a: "Live, with hands-on exercises in class. You can attend a demo class first and see how it's taught." },
                { q: "How long does it take?", a: "16 weeks, in 5 modules. Plan for live classes, plus practice time on your projects." },
                { q: "What will I learn in the 5 modules?", a: "How AI works and prompting for clinic admin tasks, AI on your own documents for a patient services assistant, voice agents for appointment calls, AI agents for patient reminders, and AIOps, which is about keeping AI reliable." },
                { q: "Which AI tools will I use?", a: "You compare GPT, Claude, Gemini, Llama and Perplexity. You also work with LangChain, LangGraph, LangSmith, Google Colab, Hugging Face, Pinecone and Groq, Ultravox for voice, a no-code agent tool, and BI dashboards." },
            ],
        },
        {
            id: "projects",
            label: "Projects",
            items: [
                { q: "What will I actually build?", a: "4 projects, one week each: a clinic patient services assistant, a clinic appointment voice agent, an appointment reminder agent team, and a quality review of your clinic assistant. Module 1 has hands-on prompt exercises in class." },
                { q: "Can I build an AI voice agent for appointment calls?", a: "Yes. In Module 3 you build a clinic appointment voice agent with Ultravox. It helps callers with an appointment, handles administrative requests only and hands over to a person when it should. You make test calls, read the transcripts and improve its instructions." },
                { q: "Do I need to use real patient data?", a: "No. A sample clinic handbook is provided for the assistant, and the reminder team works from a spreadsheet of sample bookings. You also learn the safe use of company data in prompts." },
                { q: "Who checks what the AI writes?", a: "In the reminder project, a reviewer agent checks that each reminder is correct and has no medical advice. Then the front desk approves the reminders." },
            ],
        },
        {
            id: "career",
            label: "Certificate, career and fee",
            items: [
                { q: "Which certificate do I get?", a: "IIT Patna certification, from Vishlesan i-Hub Foundation, IIT Patna. You also leave with a portfolio of 4 projects to show employers." },
                { q: "What career support is included?", a: "Resume and LinkedIn reviews, 3 mock interviews with industry leaders, and 1 year of job and placement support. That covers unlimited job access, interview support and profile review." },
                { q: "What is the course fee, and can I pay in EMIs?", a: "The program fee is ₹90,000 + GST. You can pay at once, or in no-cost EMIs. Ask your Program Advisor for your monthly plan." },
                { q: "Why learn with Learnbay?", a: "Learnbay has trained working professionals since 2015: 40,000+ professionals upskilled, 9,000+ career transitions, and a 4.7 rating on Google from 2,600+ reviews." },
                { q: "How do I join?", a: "Attend a demo class, talk to your Program Advisor, then block your seat in the next batch." },
            ],
        },
    ],
    reviews: ["Siddhart", "Reshma Shaw", "Sam Deva Prasanth A", "Ranvijay Kaur", "Ebenezer D", "athreyaahuja", "Naresh B G", "Shiva Harini"],
    schema: {
        audience: "Healthcare professionals who want to use AI in the administrative side of their work",
        prerequisites: "No coding is needed.",
        credential: "IIT Patna certification",
    },
};
