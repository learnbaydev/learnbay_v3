import { Award, BadgeCheck, BarChart3, Briefcase, Code2, GraduationCap, Headset, Layers, Rocket, Sparkles, TrendingUp, Wrench } from "@/v3/components/icons";
/**
 * The FDE Career Transition Program (10 months): the copy of the shared sections. Every fact is the 10-month brochure's:
 * why (pp7-11), the numbers (pp2, 25), the role (pp3-4), this program and the Accelerator (p11), placement (p64),
 * certification (p63), fee and admission (pp66-67) and the skills roadmap (pp5, 12, 15).
 */
/** Why Learnbay: the five reasons (p7) and placement support (p64); who it is for (p9); who should pick another program (pp9-11) */
export const FDE10_WHY = {
    title: "Why Switch to FDE With Learnbay?",
    lede: "You start from zero, and finish with AI a client has signed off. Five reasons to choose this program, and the placement support behind it.",
    why: [
        { Icon: Code2, title: "Start from zero, with foundations first", body: "4 months of Python, software engineering, GenAI, agentic AI and system design before the FDE track." },
        { Icon: Layers, title: "AI system design, in detail", body: "Two modules, a design review and an interview round, so you can design AI systems, not just build parts." },
        { Icon: Briefcase, title: "Real client projects, every term", body: "4 client problems, from a support app to a voice bot for a bank. You present each one to a client panel." },
        { Icon: Sparkles, title: "A live brief from an AI startup", body: "AI Co-Lab: solve a real problem in a small team, for a partner AI startup." },
        { Icon: Rocket, title: "Build your own product", body: "Bring Your Own Project, then launch it on the Entrepreneurship & Consultative Track." },
        { Icon: Award, title: "Dedicated placement support", body: "5+ mock interviews, a resume built around your AI work and interview calls from partner companies." },
    ],
    who: [
        { Icon: GraduationCap, title: "Fresh graduates", body: "Any degree, ready to start in tech." },
        { Icon: Wrench, title: "Engineers from other branches", body: "Mechanical, civil, electrical, ECE." },
        { Icon: Headset, title: "Support and operations", body: "Move from running systems to building them." },
        { Icon: BadgeCheck, title: "Manual testers", body: "Go from testing software to building AI." },
        { Icon: BarChart3, title: "Analysts", body: "Add coding and AI to your data skills." },
        { Icon: TrendingUp, title: "Career restarters", body: "Back after a break, ready to switch." },
    ],
    yes: [
        "You are new to coding, or have only written a little",
        "You want a career building AI, not just using it",
        "You can give the program steady time every week for 10 months",
    ],
    no: [
        "You have 3+ years of professional coding (take the 6-month FDE Accelerator)",
        "You build software and only want GenAI skills for your current role (see GenAI for SDE)",
        "You only want recorded videos (classes here are live)",
    ],
    fitTitle: "Is this FDE program right for you?",
};
/** the four proof tiles (pp2, 25) */
export const FDE10_HIGHLIGHTS = [
    "40,000+ professionals upskilled",
    "9,000+ career transitions",
    "350+ companies where our learners work",
    "35 projects, 4 of them for clients",
];
/** the role: a 54-word definition (p3) and the six steps of the bank example, as three points (p4) */
export const FDE10_ANSWER = {
    tag: "The role this program trains you for",
    h2: "What Is a Forward Deployed AI Engineer?",
    lead: "A Forward Deployed AI Engineer (FDE) is the engineer who makes AI work in a business. Half engineer, half consultant, an FDE works at the client's side, on their problem, in their systems. The job is to understand a slow, costly or manual task, build the AI that fixes it and make it run.",
    points: [
        { title: "Listen and agree the goal", body: "Say a bank's call centre can't keep up. You sit with the team, find the questions callers ask most, and agree what the bot will answer and how to measure success." },
        { title: "Build it and make it safe", body: "You build a voice bot that answers from the bank's own policy documents. It checks who is calling, hides personal data and logs every call." },
        { title: "Deploy and hand over", body: "You run it inside the bank's own cloud, with live monitoring. Then you show the results, train the team and find the next problem worth solving." },
    ],
};
/** this program beside the 6-month Accelerator (p11); both are good choices, so it needs the neutral look (no crosses) */
export const FDE10_COMPARISON = {
    h2: "Career Transition Program vs FDE Accelerator",
    columns: ["At a glance", "Career Transition Program", "FDE Accelerator"],
    rows: [
        { feature: "Who it's for", ours: "New to coding", others: "Engineers, 3+ years" },
        { feature: "You start with", ours: "Python from zero", others: "AI engineering, from week 1" },
        { feature: "Duration", ours: "10 months + 6 weeks", others: "6 months + 6 weeks" },
        { feature: "Foundations", ours: "4 months, 6 modules", others: "Skipped" },
        { feature: "FDE track", ours: "The same 16 modules", others: "The same 16 modules" },
        { feature: "Admission", ours: "Demo and advisor call", others: "Test and interview" },
    ],
};
/** placement support (p64), with the client's two phrases: dedicated placement support, interview calls from partner companies */
export const FDE10_PLACEMENT = {
    h2Before: "FDE Program with ",
    h2Key: "Placement Support",
    cards: [
        { title: "Resume building", body: "Dedicated placement support starts with your resume: ATS-optimised (easy for hiring software to read) and built around your AI work.", icon: "resume" },
        { title: "Portfolio positioning", body: "Your projects, 4 of them for clients, written up for recruiters.", icon: "briefcase" },
        { title: "Mock interviews", body: "5+ mock interviews with industry experts, in the FDE format.", icon: "interview" },
        { title: "Interview preparation", body: "Be ready for interview calls from partner companies. Practise every round: coding, AI system design, a client scenario and a project deep-dive.", icon: "calls" },
    ],
};
/** certification (p63); the page adds its own certificate pictures (`deck`) */
export const FDE10_CERTIFICATION = {
    eyebrowH3: "Certification",
    h2: "Get Certified with Microsoft",
    points: [
        "Program certification in collaboration with Microsoft, when you complete the program",
        "35 projects on your GitHub, 4 of them for clients",
        "A live deployment to show employers, endorsed by an AI startup",
    ],
    others: [
        { title: "Project certificates", points: ["For the projects you complete each term."] },
        { title: "AI Co-Lab dual certificate", points: ["Endorsed by the startup you build for."] },
    ],
};
/** the fee (p67): no figure, the brochure leaves it open */
export const FDE10_FEE = {
    intro: "Pay at once, or in no-cost EMIs. Ask your Program Advisor for the current fee.",
    covers: [
        "Live interactive classes",
        "1:1 doubt clearing",
        "A project mentor",
        "35 projects, 4 for clients",
        "AI Co-Lab and the Client Room",
        "5+ mock interviews",
        "Certification with Microsoft",
    ],
};
/** admission (p66): three steps, no test */
export const FDE10_ADMISSION = {
    h2: "Three Steps to Your Seat",
    body: "We check that the program fits your background and goal before you join.",
    steps: [
        { title: "Attend a demo class", line: "Sit in a live class and see how it's taught. Then decide." },
        { title: "Talk to your Program Advisor", line: "Your background, your goal, and whether this program or the Accelerator fits you." },
        { title: "Get your offer", line: "Block your seat in the next Career Transition cohort." },
    ],
    cta: "Book Your Demo Class",
    next: "Not sure yet? Start with a demo class.",
};
/** before you join (p66) */
export const FDE10_BEFORE_YOU_JOIN = [
    { title: "No coding needed to start", body: "Phase 1 teaches Python and software basics from zero." },
    { title: "Plan for 10 months", body: "Live classes every week, plus practice time on your projects." },
    { title: "You won't learn alone", body: "1:1 doubt clearing and a project mentor, all the way." },
    { title: "Already code for 3+ years?", body: "We'll suggest the 6-month FDE Accelerator instead." },
];
/** the skills roadmap: six skills in learning order, each with where it is taught (pp5, 12, 15); the order fits the board's own icons */
export const FDE10_SKILLS = {
    from: "New to Coding",
    goal: "Forward Deployed AI Engineer",
    duration: "10 months + 6 weeks",
    heading: "FDE skills you'll build from zero",
    skills: ["Python for AI", "LLM Engineering", "RAG & Voice", "AI Agents", "Design & Deployment", "Client Skills"],
    terms: ["Phase 1 + Term 1", "Phase 1 + Term 2", "Phase 1 + Term 2", "Phase 1 + Term 3", "Phase 1 + Term 4", "Terms 1-4"],
};
