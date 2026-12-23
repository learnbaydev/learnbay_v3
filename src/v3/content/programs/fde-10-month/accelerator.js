import { AudioLines, Award, BadgeCheck, BarChart3, Bot, Briefcase, Building2, CalendarClock, FileText, HeartPulse, Layers, MessagesSquare, PlayCircle, Rocket, Target, Users } from "@/v3/components/icons";
/**
 * The FDE Career Transition Program (10 months): its program pages, for the four sections in
 * components/fde-v4/accelerator.tsx. Every fact is the 10-month brochure's: which program fits you (pp9-10), how we're
 * different (p8), why 10 months (p12), the roadmap (p15), the client projects (pp16-19), the Client Room (p20), AI Co-Lab
 * (p21), Bring Your Own Project (p22), the Entrepreneurship & Consultative Track (p23), Customise your track (pp24, 34, 57)
 * and what is included (pp6, 66, 67).
 */
export const FDE10_ACCELERATOR = {
    program: {
        tag: "Find your program",
        title: "Which FDE Program Fits You?",
        lede: "Answer two questions. If you are new to coding, start here: you learn to code first, so you need no programming background.",
        questions: ["Do you want to become a Forward Deployed AI Engineer?", "Do you code professionally, with 3+ years of software engineering experience?"],
        options: [
            {
                when: "Yes to both",
                length: "6 months",
                name: "FDE Accelerator",
                body: "Skip the basics. Start at AI engineering from week 1.",
                // its page, so the two FDE programs link both ways (search pass, 22 Dec 2026)
                href: "/artificial-intelligence/forward-deployed-engineer-course",
            },
            {
                when: "Yes to Q1, no to Q2",
                length: "10 months",
                name: "FDE Career Transition Program",
                body: "Learn to code and build AI first, then the full FDE track.",
                badge: "This program",
            },
            {
                when: "No to Q1",
                length: "For your current role",
                name: "GenAI for SDE",
                body: "Add GenAI skills to the software you build today.",
                href: "/artificial-intelligence/genai-software-developers",
            },
        ],
        unsure: "Your Program Advisor checks your background and confirms the track with you.",
        unsureCta: { ask: "Not sure which one fits you?", label: "Talk to a Program Advisor", program: "Generative AI", programTitle: "FDE Career Transition Program" },
        compare: {
            title: "How we're different from a typical AI course",
            rows: [
                { label: "You start at", them: "Theory, or tool demos", us: "Python from zero, then real builds" },
                { label: "You learn from", them: "Recorded videos", us: "Live classes and a project mentor" },
                { label: "You design", them: "Nothing", us: "AI systems, defended to a CTO panel" },
                { label: "You build", them: "Toy demos", us: "35 projects, 4 of them for clients" },
                { label: "You deploy", them: "Nothing of your own", us: "Your own AI model, on a cloud GPU" },
                { label: "You present to", them: "Nobody", us: "A client panel, in the Client Room" },
                { label: "You finish with", them: "A certificate", us: "A certificate, and a live deployment" },
            ],
        },
        skip: {
            // two "you learn" cards here, not skip / learn: nothing is crossed out
            build: true,
            title: "Why 10 months? Foundations first.",
            lede: "The FDE track assumes you can already code. Phase 1 gets you there, so you start the track ready.",
            skipHead: "Phase 1, months 1-4",
            skips: [
                { name: "Python for AI, from zero", note: "F1" },
                { name: "Software engineering", note: "F2" },
                { name: "ML, deep learning and NLP", note: "F3" },
                { name: "Generative AI", note: "F4" },
                { name: "AI agents", note: "F5" },
                { name: "System design and cloud", note: "F6" },
            ],
            saved: { label: "Foundations", value: "4 months" },
            learnHead: "Phase 2, months 5-10",
            learns: [
                "Backend and frontend for AI",
                "RAG, voice AI and fine-tuning",
                "Agents that act, safely",
                "Run AI in a client's cloud",
                "AI system design, client work",
                "Your industry and capstone",
            ],
            math: "4 months of foundations + 6 months of FDE track + 6 weeks of client delivery.",
            more: { ask: "Already code for a living, with 3+ years behind you?", go: "Take the faster route to the same role: the", name: "6-month FDE Accelerator" },
        },
    },
    roadmap: {
        // job ready at week 43 of 49
        done: 87.75,
        tag: "Learning roadmap",
        title: "Your 10 Months, Phase by Phase",
        lede: "Foundations first. Then the FDE track: a client project in each of Terms 1-4, and your capstone in Term 5.",
        terms: [
            { n: "F", label: "Phase 1", weeks: "Weeks 1-17", length: "17 wks", theme: "Foundations", project: "12 foundation projects", topics: "Python · Software engineering · ML · GenAI · Agents · System design" },
            { n: "1", label: "Term 1", weeks: "Weeks 18-23", length: "6 wks", theme: "FDE Essentials", project: "DeskPilot", topics: "Python · Backend for AI · Frontend · AI foundations" },
            { n: "2", label: "Term 2", weeks: "Weeks 24-29", length: "6 wks", theme: "Generative AI", project: "VaaniOS", topics: "LLMs · RAG · Voice AI · Fine-tuning on GPUs" },
            { n: "3", label: "Term 3", weeks: "Weeks 30-35", length: "6 wks", theme: "Agentic AI", project: "ShelfSense", topics: "AI agents · MCP · Agent reliability" },
            { n: "4", label: "Term 4", weeks: "Weeks 36-43", length: "8 wks", theme: "Deploy and Enterprise AI", project: "CareScribe", topics: "Cloud, MLOps and LLMOps · AIOps · Governance · Client work" },
            { n: "5", label: "Term 5", weeks: "Weeks 44-49", length: "6 wks", theme: "Client Delivery", project: "Capstone", topics: "Elective · Capstone · AI Co-Lab · Your project" },
        ],
        milestones: [
            { after: 4, when: "Week 43", title: "Job ready", body: "Ready for FDE and AI engineer interviews" },
            { after: 5, when: "Week 49", title: "Program complete", body: "Certification with Microsoft" },
        ],
    },
    // client work and your own project, in the Career Transition page's own beginner wording (client, 22 Dec 2026: "Make
    // changes in projects"; "only changes in the projects"): same facts as the brochure (pp16-24), not the Accelerator's text
    client: {
        tag: "Client work, step by step",
        title: "Your First Client Work: 4 Client Projects, Client Room, AI Co-Lab",
        lede: "Your first client work starts in Term 1. Terms 1-4 each close with a client project you present in a mock client meeting, and Term 5 brings a real brief from a partner AI startup.",
        projectsTitle: "Your 4 client projects, one per term from Term 1 to Term 4",
        projectsLede: "By now you can code. Each project hands you a business problem the way a client would: a goal, a deadline and someone who has to sign off. Halfway through, something changes, just as it does on real client work.",
        projects: [
            { Icon: FileText, term: "Term 1", name: "DeskPilot", industry: "SaaS", line: "Your first AI feature, inside a support app", problem: "The support team is buried in tickets, and the answers hide somewhere in the help docs.", build: "A support app where staff sign in once with the company login (SSO) and get AI answers that show their sources.", twist: "Mid-way, the client's login turns out to be Azure AD, not Google, so you change how sign-in works." },
            { Icon: AudioLines, term: "Term 2", name: "VaaniOS", industry: "Banking (BFSI)", line: "A voice agent that speaks the caller's language, for a retail bank", problem: "Customers ring the bank in Hindi, Tamil, English or a mix, and expect a reply in the same language.", build: "A voice agent that checks who is calling, answers from the bank's own documents and passes the call to a person when needed.", twist: "The bank's rules arrive: personal details stay hidden, and every call is recorded." },
            { Icon: BarChart3, term: "Term 3", name: "ShelfSense", industry: "Retail", line: "AI agents that help run store operations", problem: "Stock reports take days to arrive, so shelves run empty before anyone notices.", build: "Agents that answer questions over the sales data and draft reorders for a person to approve.", twist: "In week two, a second warehouse system arrives, and your agents have to handle it." },
            { Icon: HeartPulse, term: "Term 4", name: "CareScribe", industry: "Healthcare", line: "A notes assistant for doctors, run inside the hospital", problem: "Doctors spend hours every day typing up notes.", build: "A notes assistant that runs in the hospital's own cloud, hides patient details and keeps a log of every action.", twist: "Patient data must never leave the hospital's network." },
        ],
        loop: { head: "Each client project follows the same four FDE steps", steps: ["Discover", "Build", "Deploy", "Deliver"] },
        note: "The client names and briefs are realistic scenarios, written for this program.",
        room: {
            title: "Show your work in a mock client meeting",
            line: "The Client Room, on our Project Practice Portal.",
            body: "You present what you built, and a panel asks why you built it that way. Each client project, and your capstone, ends with this meeting.",
            steps: [
                { title: "Demo it live", body: "The real thing, no slides" },
                { title: "Hear the questions", body: "Cost, risk and data" },
                { title: "Explain your choices", body: "Why you built it so" },
                { title: "Hand it over", body: "A guide and the results" },
            ],
            scoredHead: "What the panel scores",
            scored: ["Problem", "Design", "Testing", "Security", "Demo", "Handover"],
        },
        colab: {
            title: "Build for a real AI startup, as a team",
            line: "AI Co-Lab",
            body: "In Term 5, AI Co-Lab places you in a small team with a partner AI startup. The founders share a real problem, and your team builds the answer.",
            steps: [
                { title: "Join your team", body: "Set up like a real delivery team." },
                { title: "Get the brief", body: "Plan the work with the founders." },
                { title: "Build with support", body: "Founders and experts review your work." },
                { title: "Ship and present", body: "Deploy it and show it to the client." },
            ],
            gainHead: "What you take away",
            gains: ["A real deployment you can talk through in any interview", "The AI Co-Lab dual certificate, endorsed by the startup"],
        },
    },
    own: {
        tag: "Your own project",
        title: "Bring Your Own Project, and Shape Your Track",
        lede: "Turn an idea of your own into a working AI product, launch it or offer AI work as a consultant, and choose your industry and extra modules.",
        byop: {
            title: "Bring Your Own Project",
            line: "Your idea, built step by step with mentors.",
            body: "Pick a problem you have seen at work, or an idea you care about. You build it a little more each term, with mentors to guide you.",
            rows: [
                { label: "You bring", items: ["A problem you know", "What you know about your field"] },
                { label: "We bring", items: ["Mentors", "Industry experts"] },
                { label: "You build", items: ["Your own AI product, live"] },
            ],
            ideasHead: "Ideas to start from",
            ideas: ["An AI helper inside an app", "A Q&A assistant over your team's documents", "An agent that does a manual task", "Plain-English questions over your data"],
            ladder: [
                { when: "Phase 1", what: "Choose your idea" },
                { when: "Term 1", what: "Plan the scope" },
                { when: "Term 2", what: "Connect your data" },
                { when: "Term 3", what: "Let it take actions" },
                { when: "Term 4", what: "Put it live" },
                { when: "Wk 44-49", what: "Show it" },
            ],
        },
        track: {
            title: "Entrepreneurship & Consultative Track",
            line: "Thinking of a startup, or consulting?",
            body: "Take this track to launch an AI product of your own, or to sell and deliver AI projects to companies as a consultant.",
            paths: [
                { Icon: Rocket, head: "Founder path", title: "Start your own AI product", steps: ["Spot a problem people need solved", "Try it with real users", "Build a first version", "Take it to launch"] },
                { Icon: Briefcase, head: "Consultant path", title: "Sell and deliver AI projects", steps: ["Understand what the client needs", "Write a proposal with an estimate", "Build it and hand it over", "Prove the value in numbers"] },
            ],
            helpHead: "Mentor support on this track",
            help: [
                { title: "Product mentors", body: "Help you shape the idea and first version" },
                { title: "Industry experts", body: "Check it against how buyers actually decide" },
                { title: "Pitch reviews", body: "Practise the pitch, answer questions, improve it" },
            ],
            leave: "You finish with a product ready to launch, or a consulting offer ready to sell.",
        },
        custom: {
            title: "Make the track your own",
            line: "Choose an industry, add modules.",
            body: "Everyone takes the same 22 core modules. On top, you make three choices.",
            choices: [
                { Icon: Building2, title: "Your industry", body: "Pick one of five electives: BFSI, Retail and E-commerce, SaaS, Healthcare or Manufacturing" },
                { Icon: Layers, title: "Extra modules", body: "Add DSA (practice for coding rounds), analytics, vision or DevOps" },
                { Icon: Target, title: "Your goal", body: "A job, or the Entrepreneurship & Consultative Track" },
            ],
            exampleHead: "Example: the 16 FDE track modules, plus two choices",
            core: [
                "Python for FDEs", "Backend for AI", "Frontend and AI Product Design", "AI Foundations", "LLM Engineering", "RAG", "Voice and Multimodal", "Fine-Tuning",
                "AI Agents", "MCP and Integration", "Agent Reliability", "Cloud, MLOps and LLMOps", "AIOps", "Governance", "AI System Design", "Client Engineering",
            ],
            extras: [
                { tag: "Elective", name: "BFSI" },
                { tag: "Added", name: "DSA & Problem Solving" },
            ],
        },
        includedHead: "Included for every learner",
        included: [
            { Icon: PlayCircle, title: "Live, interactive online classes" },
            { Icon: CalendarClock, title: "Weekday or weekend batches" },
            { Icon: MessagesSquare, title: "1:1 help with your doubts" },
            { Icon: Users, title: "A project mentor, start to finish" },
            { Icon: Bot, title: "5+ mock interviews" },
            { Icon: FileText, title: "Help with resume and portfolio" },
            { Icon: Award, title: "Certification with Microsoft" },
            { Icon: BadgeCheck, title: "AI Co-Lab dual certificate" },
        ],
    },
};
