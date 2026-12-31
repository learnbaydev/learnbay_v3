import { BarChart3, BookOpen, Bot, Cloud, FileText, Globe2, LockKeyhole, Network, ScanEye, Search, Shield, Target, Users } from "@/v3/a2p2/components/icons";
/**
 * AI Security & Governance. Source of every fact: the program's 2027 brochure (number 10, 43 pages), page numbers beside each
 * part. The syllabus, projects and capstones are in ../data/security.ts. Two things to keep: a learner does 7 projects (4
 * shared, 3 on their own track; the data file holds all 10), and the brochure offers exam
 * preparation for outside certifications only: Microsoft as the program's partner is the client's (29 Dec 2026).
 */
export const securityCopy = {
    key: "security",
    interest: "Data Science & AI Courses",
    keeps: "/advanced-cyber-security-course-training",
    live: "/ai-security-and-governance-course",
    name: "AI Security & Governance",
    // cover
    h1: "AI Security & Governance",
    titleLines: ["AI Security", "& Governance"],
    intro: "Find the risks. Secure the systems. Pass the audit.",
    facts: "24 weeks, 2 tracks, 7 hands-on projects",
    meta: {
        // SEO 31 Dec 2026: primary "AI security and governance course"; keeps the live page's "advanced cyber security course"
        title: "AI Security & Governance Course | Advanced Cyber Security",
        description: "Learnbay's 24-week live AI security and governance course. Security or Governance track, 7 projects, AI red teaming, ISO/IEC 42001 and AIGP exam prep.",
    },
    // named by the client, 29 Dec 2026 (the brochure names none): "for now place" Microsoft or IIT Patna, or both
    partners: ["microsoft"],
    // p. 9. The brochure names no job titles: `goal` is a plain title from p. 8, "Now manage AI risk too"
    roadmap: {
        steps: ["Live classes", "AI risk projects", "1:1 doubt sessions"],
        from: "IT or Risk Professional",
        goal: "AI Risk Specialist",
        duration: "24 weeks",
        heading: "AI risk skills, built in 24 weeks",
        skills: ["AI Inventory", "DPDP and EU AI Act", "AI Threat Modelling", "Cloud or AI Policy", "Defend or Assess AI", "Red Team or AI Audit"],
        terms: ["Term 1", "Term 2", "Term 3", "Term 4", "Term 5", "Term 6"],
        icons: [Search, BookOpen, Target, Cloud, Shield, ScanEye],
    },
    // p. 3
    promise: "Every company is adopting AI. Few can prove it is safe.",
    // pp. 5 and 6, and the three pillars on the cover
    answer: {
        tag: "The program in short",
        h2: "What Is the AI Security & Governance Course?",
        lead: "AI Security & Governance is Learnbay's 24-week, 100% live online course in AI security and AI governance: an advanced cyber security program for LLM apps, RAG and agents. It teaches you to find AI risks, secure AI systems and pass the audit. You choose a track in Term 4: Security, for 1+ years of experience and basic scripting, or Governance, for 2+ years and no coding. You build 7 projects and a joint capstone, and the fee is ₹1,59,000 + GST.",
        points: [
            { title: "Find the risks", body: "Map every AI system and its data." },
            { title: "Secure the systems", body: "Attack, harden and monitor AI." },
            { title: "Pass the audit", body: "Policy, evidence and board papers." },
        ],
    },
    // p. 3
    problems: {
        title: "Few Companies Can Prove Their AI Is Safe",
        lede: "You build the answer to one of these problems as your capstone. There are 12 to choose from.",
        items: [
            { problem: "An AI agent with too much access can do damage in seconds.", build: "The Agent Permission System" },
            { problem: "One hidden instruction in a file can take over an AI assistant.", build: "The Poisoned Document Trap" },
            { problem: "Security teams cannot see what their AI systems are doing.", build: "The AI Security Control Room" },
            { problem: "Staff paste company data into AI tools that nobody approved.", build: "The Shadow AI Clean-Up" },
            { problem: "Clients are starting to ask for proof of responsible AI.", build: "The ISO/IEC 42001 Mock Audit" },
        ],
    },
    // pp. 7, 37, 38 and 42, then pp. 8, 5 and 6
    why: {
        tag: "Two tracks, one team",
        title: "Why Learn AI Security & Governance With Learnbay?",
        lede: "Five reasons to join this program, and the career support behind it.",
        why: [
            { Icon: Users, title: "Security and governance together", body: "Two tracks that finish as one team, as they do in real companies." },
            { Icon: Shield, title: "You attack it, then you fix it", body: "Break a practice AI system, harden it and run the attack again." },
            { Icon: Globe2, title: "India, the EU and global rules", body: "DPDP Act, EU AI Act, ISO/IEC 42001 and NIST AI RMF, applied to real cases." },
            { Icon: Bot, title: "Built for RAG, agents and MCP", body: "Agent identity, tool limits, human approval and logs for every action." },
            { Icon: FileText, title: "Evidence you can show", body: "Red team reports, impact assessments and a joint assurance review." },
            { Icon: Target, title: "Career and exam preparation", body: "Mock panels, profile reviews and guided exam preparation. Outside exams are not included." },
        ],
        who: [
            { Icon: Cloud, title: "Cloud and security teams", body: "Secure AI apps, agents and pipelines." },
            { Icon: Network, title: "Network and SysAdmin teams", body: "Access, monitoring and incident response." },
            { Icon: BarChart3, title: "Risk, audit and compliance", body: "Gap reviews, risk registers and audits." },
            { Icon: LockKeyhole, title: "Legal, privacy and IT managers", body: "AI policy, contracts and impact assessments." },
        ],
        yes: ["Your company uses AI and nobody has checked the risks", "You want to test and secure AI apps, or audit them", "You need to explain AI risk to a board, a client or an auditor"],
        no: ["You want outside exams included in the fee: they are booked separately", "You only want recorded videos: classes here are live", "You have less than 1 year of experience for Security, or less than 2 years for Governance"],
        fitTitle: "Is this program right for you?",
    },
    // pp. 2 and 5
    highlights: ["40,000+ professionals upskilled", "9,000+ career transitions", "350+ companies where our learners work", "7 hands-on projects, plus a joint capstone"],
    // p. 4
    outcomes: {
        title: "Finish With Proof That AI Is Safe",
        lede: "Five things you can do by the end, and where the program teaches each one.",
        how: [
            { body: "An AI inventory, data flow maps and clear owners", terms: "Term 1" },
            { body: "Checked against real products, gaps ranked by priority", terms: "Term 2" },
            { body: "Prompt injection, guardrails, red teaming and SIEM alerts", terms: "Terms 4-6" },
            { body: "Audit plans, evidence and corrective action", terms: "Terms 4-6" },
            { body: "Joint assurance reports and a panel defence", terms: "Term 7" },
        ],
    },
    // p. 6
    tracks: {
        tag: "Choose your track",
        title: "Two Tracks. One Program.",
        lede: "Everyone learns the risks and rules together. You choose your track in Term 4, and both tracks work as one team on the capstone.",
        items: [
            {
                title: "Security track",
                who: "For cloud, network, SysAdmin, security and software professionals with 1+ years",
                body: "Attack, harden and monitor AI systems. You need basic scripting.",
                points: ["Secure cloud and DevSecOps for AI", "Prompt injection and defence", "RAG, agents and MCP", "AI red teaming, detection and response"],
            },
            {
                title: "Governance track",
                who: "For risk, compliance, audit, legal, privacy and IT managers with 2+ years",
                body: "Write the policy and lead the audit. You need no coding.",
                points: ["AI policy and an AI management system", "Fair and explainable AI", "Impact and privacy checks", "Auditing AI and board reporting"],
            },
        ],
    },
    // p. 37
    placement: {
        h2Before: "Show Your Evidence, at Work or in an ",
        h2Key: "Interview",
        cards: [
            { title: "A portfolio of reports", body: "Your reports and assessments, in one place. Use it to grow in your role or to move to a new one.", icon: "briefcase" },
            { title: "Resume and LinkedIn reviews", body: "Built around your experience and new skills.", icon: "resume" },
            { title: "Scenario interviews", body: "Practise security and governance questions.", icon: "interview" },
            { title: "Mock panels", body: "Defend your decisions out loud.", icon: "calls" },
        ],
    },
    // pp. 11 and 5
    projects: {
        title: "7 Hands-on Projects, 3 on Your Own Track",
        lede: "Four are shared by everyone. In Terms 4 to 6, you do the project for your track.",
        groups: [
            { label: "Risks, laws and frameworks", terms: [1, 2, 3] },
            { label: "Security or Governance track", terms: [4, 5, 6] },
            { label: "Joint capstone", terms: [7] },
        ],
    },
    // p. 30
    capstones: {
        title: "Pick the AI Risk You Want to Solve",
        lede: "12 capstones across security and governance. You choose one and make it your own.",
        areas: [
            { label: "Security", items: ["The Unhackable Bank Assistant", "The AI Red Team Report", "The Agent Permission System", "The Poisoned Document Trap", "The AI Security Control Room", "The Trusted AI Supply Chain"] },
            { label: "Governance", items: ["The DPDP Readiness Plan", "The Fair Lending Review", "The Hiring AI on Trial", "The ISO/IEC 42001 Mock Audit", "The Shadow AI Clean-Up"] },
            { label: "Security and governance together", items: ["The Hospital AI Safety Case"] },
        ],
    },
    // p. 12. This brochure does not mention AI Co-Lab: the section is "The joint capstone"
    colab: {
        tag: "The joint capstone",
        title: "Security and Governance, Working as One Team",
        line: "In the last four weeks, a mixed team secures and assesses the same AI system.",
        steps: [
            { title: "Choose your problem", body: "Pick one of 12 capstones and make it your own." },
            { title: "Work as a mixed team", body: "Security and Governance learners, one AI system." },
            { title: "Write one report", body: "Join attack findings and control evidence." },
            { title: "Defend it", body: "Explain your decisions in front of a panel." },
        ],
        gains: ["An assurance report with evidence behind it", "Something real to show in an interview or at work"],
    },
    // p. 13
    theme: {
        tag: "Laws and standards you will apply",
        title: "AI Governance Rules, Turned Into a Checklist",
        line: "Learn each rule once, from the DPDP Act to ISO/IEC 42001, then map one control to many rules.",
        items: [
            { title: "India", body: "DPDP Act and Rules, India AI Governance Guidelines, and what RBI, SEBI and IRDAI expect.", terms: "Term 2" },
            { title: "European Union", body: "EU AI Act risk levels, banned uses and the new 2027 and 2028 dates.", terms: "Term 2" },
            { title: "Global standards", body: "ISO/IEC 42001 and the NIST AI Risk Management Framework.", terms: "Term 2" },
            { title: "Security standards", body: "OWASP Top 10 for LLM and Agentic Applications, and MITRE ATLAS.", terms: "Term 3" },
        ],
    },
    // p. 10
    tools: {
        title: "AI Security Tools and Standards Used on the Job",
        lede: "What you use, and what you use it for.",
        groups: [
            { label: "Cloud and infrastructure", items: ["AWS", "Azure", "Microsoft Foundry", "Terraform", "Docker", "Kubernetes"], use: "Build and lock down the cloud an AI app runs on" },
            { label: "Testing and scanning", items: ["Trivy", "garak", "PyRIT"], use: "Scan releases and run red team tests on AI" },
            { label: "Protection and monitoring", items: ["Presidio", "NeMo Guardrails", "SIEM tools"], use: "Mask personal data, block attacks and raise alerts" },
            { label: "Risk frameworks", items: ["OWASP Top 10 for LLM Applications", "MITRE ATLAS", "NIST AI RMF"], use: "Find attack paths and score each risk" },
            { label: "Governance documents", items: ["ISO/IEC 42001 templates", "Risk register", "Model cards"], use: "Record owners, evidence and decisions" },
        ],
    },
    // p. 5
    syllabus: { title: "AI Security and Governance Syllabus, Term by Term", lede: "8 weeks of risks, laws and frameworks, 12 weeks on your track, then a 4-week joint capstone." },
    // the partner is the client's (29 Dec 2026); projects and capstone as in the brochure
    certification: {
        h2: "Get Certified With Microsoft",
        points: ["A certificate from Microsoft", "7 projects, from an AI inventory to a joint assurance review", "One joint capstone, defended in front of a panel"],
        others: [
            { title: "Microsoft Certification", body: "Globally recognised credentials backed by Microsoft." },
            { title: "Certification Exam Preparation", body: "Guided preparation for outside exams. The exams are booked separately." },
        ],
        deck: ["microsoft"],
    },
    // p. 42
    fee: {
        amount: "₹1,59,000",
        gst: "+ GST",
        emi: "No-cost EMI",
        detail: "One fee, whichever track you choose. Pay at once, or in no-cost EMIs from ₹7,999/month. Outside certification exams are booked separately.",
        covers: ["Live, instructor-led classes", "1:1 doubt sessions", "7 hands-on projects", "A joint capstone", "Resume and LinkedIn reviews", "Mock interviews and panels", "Certification exam preparation"],
    },
    // p. 41
    admission: {
        body: "We check that the program fits your background and goal before you join.",
        steps: [
            { title: "Attend a demo class", line: "Sit in a live class and see how it's taught. Then decide." },
            { title: "Talk to your Program Advisor", line: "Your role, your goal, and which track fits you." },
            { title: "Get your offer", line: "Block your seat in the next batch." },
        ],
        before: [
            { title: "Check the coding level", body: "Basic scripting for Security, none for Governance." },
            { title: "Plan for 24 weeks", body: "Live classes, plus practice time on your projects." },
            { title: "You won't learn alone", body: "1:1 doubt sessions and a mixed capstone team." },
            { title: "Think about your track", body: "You choose Security or Governance in Term 4." },
        ],
    },
    // p. 40, then pp. 5, 6, 10, 12, 13, 37, 38 and 42
    faq: [
        {
            id: "program",
            label: "The program",
            items: [
                { q: "What is the AI Security & Governance course at Learnbay?", a: "A 24-week, 100% live online program in 7 terms that teaches you to find AI risks, secure AI systems and pass the audit. You learn the risks and rules with everyone, then choose the Security or Governance track in Term 4, and finish with 7 projects and a joint capstone." },
                { q: "Is this an advanced cyber security course?", a: "Yes, for AI systems. It is built for working professionals with 1+ years of experience for Security or 2+ years for Governance. The Security track covers secure cloud and DevSecOps for AI, prompt injection defence, AI red teaming, and detection and response with SIEM alerts." },
                { q: "Is this an ethical hacking course?", a: "It teaches ethical hacking of AI systems. On the Security track you plan an AI red team test, agree the scope and get permission, then attack practice LLM apps, RAG assistants and agents with garak and PyRIT, and fix what you find." },
                { q: "Do I need to know coding?", a: "Basic scripting for the Security track. None for the Governance track." },
                { q: "Which track is right for me?", a: "Security is best for cloud, network, SysAdmin, security and software professionals with 1+ years of experience. Governance is best for risk, compliance, audit, legal, privacy and IT managers with 2+ years. Not sure? Ask your Program Advisor." },
                { q: "When do I choose my track?", a: "In Term 4. Everyone learns the risks, laws and frameworks together first, for 8 weeks." },
                { q: "Is the course live online, and can I join from Bangalore?", a: "Yes. Classes are 100% live online, by an instructor, with 1:1 doubt sessions, so you can join from Bangalore or any other city. Learnbay is headquartered in Bengaluru. Attend a demo class to see one yourself." },
                { q: "How long is the course?", a: "24 weeks, from AI basics to the joint capstone: 8 weeks of risks, laws and frameworks, 12 weeks on your track and a 4-week joint capstone. Plan for live classes, plus practice time on your projects." },
            ],
        },
        {
            id: "projects",
            label: "Projects and capstone",
            items: [
                { q: "What will I actually build?", a: "7 projects and a capstone. You start with an AI inventory and data flow map, and finish with a joint assurance review of one AI system." },
                { q: "How does the joint capstone work?", a: "You pick one of 12 capstones. In the last four weeks, Security and Governance learners work as a mixed team, write one report and defend it in front of a panel." },
                { q: "Does it cover ISO/IEC 42001, the EU AI Act and the DPDP Act?", a: "Yes. Term 2 covers the DPDP Act and Rules, India AI Governance Guidelines, the EU AI Act, ISO/IEC 42001 and NIST AI RMF. Term 3 adds the OWASP Top 10 lists for LLM and Agentic Applications and MITRE ATLAS." },
                { q: "Which AI security tools will I use?", a: "AWS, Azure, Terraform and Kubernetes for the cloud, Trivy, garak and PyRIT for testing, and Presidio, NeMo Guardrails and SIEM tools for protection. Governance work uses ISO/IEC 42001 templates, risk registers and model cards." },
            ],
        },
        {
            id: "career",
            label: "Exams, career and fee",
            items: [
                { q: "Which certificate do I get?", a: "Microsoft certification. Outside certification exams are separate: you get guided preparation for them, and book them yourself." },
                { q: "Does it prepare me for AIGP, ISO/IEC 42001 or SC-500 exams?", a: "On the Security track, Microsoft SC-500 and AWS Certified Security - Specialty. On the Governance track, IAPP AIGP and ISO/IEC 42001. You get guided preparation. The exams are not included: you book them with the outside bodies that run them." },
                { q: "What career support is included?", a: "A portfolio of your reports, scenario interviews, mock panels, and resume and LinkedIn reviews." },
                { q: "What is the fee of the AI Security & Governance course?", a: "The program fee is ₹1,59,000 + GST, whichever track you choose. You can pay at once, or in no-cost EMIs from ₹7,999/month. Outside certification exams are booked separately." },
            ],
        },
    ],
    reviews: ["Kiran Bagadhi", "Rahul Surve", "Amit patel", "Dheepak Gnanasekaran", "Shivam Sharma", "Manthan Nimbalkar", "Yash Poojary", "Kumod"],
    schema: {
        audience: "Security and technology professionals with 1+ years of experience, and risk, compliance, audit, legal, privacy and IT managers with 2+ years",
        prerequisites: "Security track: 1+ years of experience and basic scripting. Governance track: 2+ years of experience, no coding needed.",
        credential: "Microsoft certification",
    },
};
