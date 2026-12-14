import { ALUMNI_COMPANIES, DOMAIN_PROJECTS, PROGRAM_MODULES, TOOL_GROUPS } from "../pilot/bangalore-ai";
import { k } from "./kit";
import { ASSET } from "@/v3/lib/asset";
/**
 * The AI city pages sell the GenAI and Agentic AI Master Program, as the approved Bangalore AI page does (client,
 * 9 Dec 2026: plan approved, "AI pages sell the GenAI and Agentic AI Master Program"). Facts are the Bangalore AI
 * page's (Learnbay, 2-3 Dec 2026): 9 months, 400+ live hours, ₹1,59,000 + GST, from ₹7,999/month, 25 seats per
 * batch, IBM + Microsoft + IIT Patna + capstone certificates, assured AI job interviews.
 */
export const AI_INDIA = "/datascience/india/artificial-intelligence-ai-course-training-india";
export const AI_COURSE = {
    key: "ai",
    program: "GenAI and Agentic AI Master Program",
    programHref: "/genai-and-agentic-ai-master-program",
    crumb: { name: "AI Courses", href: "/datascience/artificial-intelligence-certification-course" },
    hub: { href: `${AI_INDIA}#FAQ`, label: "AI course in India page" },
    interest: "Generative AI",
    skillJump: "loc-bangalore-ai",
    feeBlock: "₹ 1,59,000",
    fee: "₹1,59,000",
    price: "159000",
    monthly: "₹7,999",
    duration: "9 months",
    durationIso: "P9M",
    flexi: "3-year",
    liveHours: "400+",
    modules: PROGRAM_MODULES,
    // compact syllabus on city pages (as the FDE city pages): module summaries and chapter names; topics on the program page
    modulesLink: { href: "/genai-and-agentic-ai-master-program#curriculum", label: "See all {n} topics in the full syllabus" },
    projectPicks: { india: [0, 1, 2], pune: [3, 4, 5], delhi: [6, 7, 8], hyderabad: [9, 10, 11], chennai: [12, 13, 14], mumbai: [1, 5, 10], kolkata: [2, 7, 13] },
    projects: DOMAIN_PROJECTS.map((p) => ({ ...p, logo: null })),
    tools: TOOL_GROUPS,
    certLines: [[k("IBM"), " certificate"], [k("Microsoft"), " certificate"], [k("IIT Patna"), " certificate"], [k("Capstone:"), " real-time project certificate"]],
    certs: [
        { src: `${ASSET}/images/certs/ibm.webp`, width: 440, height: 321, title: "IBM certificate", alt: "Sample IBM certificate issued with Learnbay" },
        { src: `${ASSET}/images/certs/microsoft.webp`, width: 665, height: 440, title: "Microsoft certificate", alt: "Sample Microsoft Certified: Azure AI Fundamentals certificate" },
        { src: `${ASSET}/images/certs/iit-patna.webp`, width: 1200, height: 848, title: "IIT Patna certificate", alt: "Sample IIT Patna Vishlesan I-Hub Foundation course completion certificate" },
        { src: `${ASSET}/images/certs/capstone.webp`, width: 1200, height: 848, title: "Capstone project certificate", alt: "Sample capstone real-time project certificate" },
    ],
    collab: ["ibm", "microsoft", "iitPatna", "nasscom"],
    highlights: (c) => ["35,000+ learners since 2015", "129%* average salary hike", "400+ hours of live classes", c.centre ? `Online + ${c.centre.area} lab` : "Live online, weekday or weekend"],
    roles: ["AI Engineer", "Generative AI Engineer", "Agentic AI Engineer", "AI Automation Engineer", "Machine Learning Engineer", "MLOps / LLMOps Engineer"],
    alumniLogos: ALUMNI_COMPANIES,
    vs: {
        caption: "Learnbay vs self-paced videos vs a full-time degree",
        head: ["", "Learnbay", "Self-paced videos", "Full-time degree"],
        rows: [
            ["Live mentors", "Yes, MAANG mentors", "No", "Yes"],
            ["Real startup projects", "Yes, AI Co-Lab", "Rarely", "Academic projects"],
            ["Teaching mode", "Live online, optional classroom labs", "Recorded videos", "Campus"],
            ["Keep your job", "Yes", "Yes", "Usually not"],
            ["Placement support", "Assured AI job interviews", "No", "Campus placement"],
            ["Time", "9 months", "Self-set", "2 years"],
        ],
    },
    salary: {
        caption: "AI salaries in India by role, mid and senior level (Taggd, 2026)",
        head: ["Role", "Mid-level (3-6 years)", "Senior (7-10 years)"],
        rows: [
            ["Generative AI / LLM Engineer", "₹18-35 LPA", "₹35-60 LPA"],
            ["MLOps Engineer", "₹16-30 LPA", "₹30-55 LPA"],
            ["NLP Specialist", "₹15-28 LPA", "₹28-45 LPA"],
            ["AI Architect", "₹25-45 LPA", "₹45-75 LPA"],
            ["AI / ML Engineer", "₹12-25 LPA", "₹25-40 LPA"],
        ],
    },
    prerequisites: "No prerequisites. Module 1 starts with Python basics; freshers and non-IT learners get extra mentor support.",
    credential: "IBM, Microsoft and IIT Patna certificates, plus a capstone project certificate",
    nextRole: "AI Engineer",
    short: "AI",
    noun: "AI course",
    // shared questions: answered once, on the AI course in India page (the FAQ hub)
    coreFaq: () => [
        {
            id: "course",
            label: "Course",
            items: [
                { q: "What does Learnbay's AI course cover?", a: "Seven modules: induction, Python, machine learning and deep learning with NLP, generative AI (LLMs, prompt engineering, RAG, fine-tuning), agentic AI (multi-agent systems, MCP), deployment with LLMOps, and responsible AI. It is taught as the GenAI and Agentic AI Master Program." },
                { q: "How long is the AI course?", a: "9 months, with 400+ hours of live classes. Weekday batches run Monday to Thursday, 8:00 to 10:30 PM IST; weekend batches run Saturday and Sunday, 8:00 AM to 12:00 PM IST." },
                { q: "Is the AI course good for freshers?", a: "Yes. There are no prerequisites: Module 1 starts with Python basics, and freshers and non-IT learners get extra mentor support. Plan for 8-10 hours a week." },
                { q: "Does the AI course cover machine learning?", a: "Yes. A full module covers machine learning, deep learning and NLP before you move to LLMs, RAG and AI agents, so it works as a complete AI and ML program." },
                { q: "Which certifications will I get after the AI course?", a: "Certificates from IBM, Microsoft and IIT Patna, plus a capstone certificate for your real-time project." },
                { q: "How many seats are there in each batch?", a: "25 seats per batch, so every learner gets time with mentors." },
                { q: "What if I miss a few classes?", a: "Your 3-year Flexi Pass lets you rejoin any live batch, so you never lose a topic." },
                { q: "What will I build in the AI course?", a: "A deployed GenAI app, a RAG assistant and AI agents that automate a workflow, plus industry capstones and AI Co-Lab projects with startups." },
                { q: "What is AI Co-Lab?", a: "Learnbay's program for building real GenAI, agentic AI and AI automation projects with 30+ AI startups, so your portfolio shows work that shipped." },
            ],
        },
        {
            id: "fees",
            label: "Fees & Scholarship",
            items: [
                { q: "What is the fee for Learnbay's AI course?", a: "₹1,59,000 + 18% GST for the GenAI and Agentic AI Master Program, with EMIs from ₹7,999 a month. Up to 25% scholarship on profile review." },
                { q: "Can I pay the AI course fee in instalments?", a: "Yes. EMIs start at ₹7,999 a month, with 6, 9 and 12-month no-cost EMI plans." },
                { q: "Is there a scholarship or group discount?", a: "Up to 25% scholarship on profile review. Joining with friends adds a group discount: 5% for 2, 8% for 3 and up to 10% for 4 or more." },
                { q: "What is the 3-year Flexi Pass?", a: "Access to every live batch for 3 years, so you can repeat topics or switch batches." },
                { q: "What is the refund policy?", a: "Refunds follow Learnbay's refund and cancellation policy, published at learnbay.co/refund-cancellation-policy." },
            ],
        },
        {
            id: "placement",
            label: "Placement",
            items: [
                { q: "Does the AI course come with placement assistance?", a: "Yes: a reviewed project portfolio, resume rebuild, mock interviews, referrals to 350+ hiring partners and assured AI job interviews. No course can guarantee a job." },
                { q: "Is AI a high-paying career in India?", a: "Yes. Mid-level AI and ML engineers earn about ₹12-25 LPA and GenAI or LLM engineers ₹18-35 LPA (Taggd, 2026). Jobs that need AI skills pay 56% more on average than similar roles (PwC, 2025). These are market figures, not Learnbay outcomes." },
                { q: "What salary hike do Learnbay AI alumni report?", a: "Learnbay alumni report a 129% average salary hike (self-reported and indicative; past record is no guarantee)." },
                { q: "Who is eligible for job assistance?", a: "Learners who score at least 70% in assessments, finish the assignments and case studies, and complete the recommended real-time projects." },
                { q: "How long does job assistance last?", a: "1 year after you complete the course, with mock interviews, portfolio reviews and referrals." },
            ],
        },
    ],
};
