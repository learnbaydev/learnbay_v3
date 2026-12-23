import { AudioLines, Award, BarChart3, Bot, Briefcase, Building2, CalendarClock, Cloud, Cpu, FileText, HeartPulse, Infinity as InfinityIcon, Layers, MessagesSquare, Rocket, Target, Users } from "@/v3/components/icons";

/**
 * The FDE Accelerator brochure's program pages, on the FDE course page (client, 19 Dec 2026: "Did you include the
 * eligibility, how we are different, Why enrol at Learnbay, What you skip and what you learn and how you can customize
 * your learning based on industry and module shown at page 22, 10+ projects built end to end, roadmap 32 weeks, the 4
 * client projects (Not just 1) on page 14, use words like Present your work like a real client meeting (That is a real
 * client experience added with simulation), work on a real project for an AI startup, Build your own idea with mentors
 * from industry already working as FDE ... these are the important features and shall be highlighted properly").
 *
 * In the brochure's order: how we're different (p8), which program fits you (p10), you skip / you learn (p11), the
 * 32-week roadmap (p13), the 4 client projects (pp14-17), the Client Room (p18), AI Co-Lab (p19), BYOP (p20), the
 * Entrepreneurship & Consultative Track (p21) and Customise your track (p22). The words are the brochure's; the client's
 * own phrases are added where they asked for them.
 */
export const FDE_ACCELERATOR = {
    program: {
        tag: "Find your program",
        title: "Which FDE Program Fits You?",
        lede: "Answer two questions. If you code professionally with 3+ years of experience, this program starts you straight at AI.",
        questions: ["Do you want to become a Forward Deployed AI Engineer?", "Do you code professionally, with 3+ years of software engineering experience?"],
        options: [
            {
                when: "Yes to both",
                length: "32 weeks",
                name: "FDE Accelerator",
                body: "Start at AI engineering. Ship for clients from Term 1.",
                badge: "This program",
            },
            // two programs only, the Career Transition Program at 10 months (its 2027 brochure) and linked to its page
            // (client, 22 Dec 2026: "which program fits you shall have only two programs - one 32 weeks program that is for
            // this program and one for 10 months program the career transition program")
            {
                when: "Want FDE, not from a coding background",
                length: "10 months",
                name: "FDE Career Transition Program",
                body: "Learn coding and software engineering fundamentals first, then FDE.",
                href: "/artificial-intelligence/forward-deployed-engineer-course-fde-career-transition",
            },
        ],
        unsure: "Not sure? Your Program Advisor checks your background and confirms the track with you.",
        compare: {
            title: "How we're different from a typical AI course",
            rows: [
                { label: "You start at", them: "Python from zero", us: "AI engineering, from week 1" },
                { label: "You learn from", them: "Recorded videos", us: "Live classes and a project mentor" },
                { label: "You build", them: "Toy demos", us: "10+ projects, end to end, 4 for clients" },
                { label: "You deploy", them: "Nothing of your own", us: "Your own AI model, on a cloud GPU" },
                { label: "You present to", them: "Nobody", us: "A client panel, in the Client Room" },
                { label: "You finish with", them: "A certificate", us: "A certificate, and a live deployment" },
            ],
        },
        skip: {
            title: "Why 6 months is enough: you skip the basics you already know",
            lede: "Courses for beginners spend months on programming basics. You start with AI from week 1.",
            skipHead: "You skip",
            skips: [
                { name: "Programming from zero", note: "1.5 months" },
                { name: "Software basics", note: "1.5 months" },
                { name: "Git, SQL, REST", note: "you use them" },
                { name: "Coding-test drills", note: "optional" },
            ],
            saved: { label: "Time saved", value: "3 months" },
            learnHead: "You learn",
            learns: ["Python and backend for AI", "AI models and voice AI", "Training AI models on GPUs", "AI agents that take actions", "Running AI in the cloud", "Client delivery"],
            math: "6 months of modules + 6 weeks of client delivery = one career move.",
            // client, 19 Dec 2026: "Put at end if you need all go for the Learnbay's 12-months FDE Career Transition Program"
            // shown as a callout (client, 19 Dec 2026: "Highlight this in someway"), the program name in bold
            more: { ask: "Need all the basics?", go: "Go for Learnbay's", name: "10-month FDE Career Transition Program" },
        },
    },
    roadmap: {
        tag: "Learning roadmap",
        title: "Your 32-Week FDE Roadmap, Term by Term",
        lede: "Learn in Terms 1-4, each ending with a client project. Then put it all together in Term 5.",
        terms: [
            { n: "1", weeks: "Weeks 1-6", length: "6 wks", theme: "FDE Essentials", project: "DeskPilot", topics: "Python · Backend for AI · Frontend · AI foundations" },
            { n: "2", weeks: "Weeks 7-12", length: "6 wks", theme: "Generative AI", project: "VaaniOS", topics: "LLMs · RAG · Voice AI · Fine-tuning on GPUs" },
            { n: "3", weeks: "Weeks 13-18", length: "6 wks", theme: "Agentic AI", project: "ShelfSense", topics: "AI agents · MCP · Agent reliability" },
            { n: "4", weeks: "Weeks 19-26", length: "8 wks", theme: "Deploy and Enterprise AI", project: "CareScribe", topics: "Cloud, MLOps and LLMOps · AIOps · Governance · Client work" },
            { n: "5", weeks: "Weeks 27-32", length: "6 wks", theme: "Client Delivery", project: "Capstone", topics: "Elective · Capstone · AI Co-Lab · Your project" },
        ],
        milestones: [
            { after: 3, when: "Week 26", title: "Job ready", body: "Ready for FDE and AI engineer interviews" },
            { after: 4, when: "Week 32", title: "Program complete", body: "Certification with Microsoft" },
        ],
    },
    client: {
        tag: "Real client work",
        title: "Real Client Experience: 4 Client Projects, Client Room, AI Co-Lab",
        lede: "Every term ends with a project for a client, presented in a simulated client meeting. Then you work on a real brief for an AI startup.",
        projectsTitle: "4 projects for clients, one every term",
        projectsLede: "Each starts with a business problem, like one a real client would bring you. You get the problem, a deadline and a client who signs off. And each has a twist halfway, like real client work.",
        projects: [
            { Icon: FileText, term: "Term 1", name: "DeskPilot", industry: "SaaS", line: "A support app with its first AI feature", problem: "Support tickets pile up. The answers are buried in the docs.", build: "A support app with SSO and AI answers that cite their sources.", twist: "Their login is Azure AD, not Google. Rework the auth." },
            { Icon: AudioLines, term: "Term 2", name: "VaaniOS", industry: "BFSI", line: "A multilingual voice agent for a retail bank", problem: "Bank customers call in Hindi, Tamil, English or a mix, and need answers in their language.", build: "A voice agent that verifies the caller, answers from the bank's own documents and hands off to a human.", twist: "The bank's rules: hide personal details and record every call." },
            { Icon: BarChart3, term: "Term 3", name: "ShelfSense", industry: "Retail", line: "Agents that run store operations", problem: "Stock reports take days, so stores miss stock-outs.", build: "Agents that answer over sales data and draft reorders for approval.", twist: "Week two: a second warehouse system arrives." },
            { Icon: HeartPulse, term: "Term 4", name: "CareScribe", industry: "Healthcare", line: "A clinical notes assistant, deployed in-house", problem: "Doctors lose hours every day writing notes.", build: "A notes assistant inside the hospital's cloud that hides patient details and logs every action.", twist: "No patient data may leave the hospital's network." },
        ],
        loop: { head: "Every client project runs the FDE loop", steps: ["Discover", "Build", "Deploy", "Deliver"] },
        note: "Client names and briefs are realistic scenarios written for the program.",
        room: {
            title: "Present your work, like a real client meeting",
            line: "A real client experience, run as a simulation.",
            body: "The Client Room is a mock client meeting on our Project Practice Portal. You show your work; a panel asks why. Every client project and your capstone end here.",
            steps: [
                { title: "You demo it", body: "Live, not slides" },
                { title: "They push back", body: "Cost, risk, data" },
                { title: "You defend it", body: "Your trade-offs" },
                { title: "You hand over", body: "Guide and results" },
            ],
            scoredHead: "Scored on",
            scored: ["Problem", "Design", "Testing", "Security", "Demo", "Handover"],
        },
        colab: {
            title: "Work on a real project for an AI startup",
            line: "AI Co-Lab",
            body: "AI Co-Lab puts you in a small team with one of 30+ AI startups. They give you a real problem; you build the solution.",
            steps: [
                { title: "Join a project team", body: "Staffed like a real delivery team." },
                { title: "Take the client's brief", body: "Agree the plan with the founders." },
                { title: "Build with mentors", body: "Founders and experts review your work." },
                { title: "Deploy and present", body: "Your team ships it and presents to the client." },
            ],
            gainHead: "What you gain",
            gains: ["A client deployment to walk any interviewer through", "The AI Co-Lab dual certificate, endorsed by the startup"],
        },
    },
    own: {
        tag: "Build your own",
        title: "Build Your Own AI Product, and Shape Your Own Track",
        lede: "Bring your own idea, launch it or sell it as a consultant, and pick the industry and modules that fit where you are headed.",
        byop: {
            title: "Bring Your Own Project",
            line: "Build your own idea, with mentors from industry who already work as FDEs.",
            body: "A problem from work, or an idea of your own. You build it across the program, with mentors beside you.",
            rows: [
                { label: "You bring", items: ["Your problem", "Your domain knowledge"] },
                { label: "We bring", items: ["FDE mentors", "Industry experts"] },
                { label: "You build", items: ["Your own AI product, deployed"] },
            ],
            ideasHead: "It could be",
            ideas: ["An AI assistant inside your product", "An assistant over your team's docs", "An agent for a manual task", "Ask your data questions in plain English"],
            ladder: [
                { when: "Term 1", what: "Scope it" },
                { when: "Term 2", what: "Add your data" },
                { when: "Term 3", what: "Make it act" },
                { when: "Term 4", what: "Ship it" },
                { when: "Wk 27-32", what: "Present it" },
            ],
        },
        track: {
            title: "Entrepreneurship & Consultative Track",
            line: "Want to start up, or consult?",
            body: "This track helps you launch your own AI product, or sell AI projects to companies as a consultant.",
            paths: [
                { Icon: Rocket, head: "Founder path", title: "Launch your own AI product", steps: ["Find a problem worth solving", "Test it with real users", "Build and launch a first version", "Launch it"] },
                { Icon: Briefcase, head: "Consultant path", title: "Sell and deliver AI to clients", steps: ["Scope a client's AI need", "Write the proposal and estimate", "Deliver and hand it over", "Show the return, in numbers"] },
            ],
            helpHead: "Our mentors help you",
            help: [
                { title: "Product mentors", body: "Shape the idea and first version with you" },
                { title: "Industry experts", body: "Test it against how buyers really decide" },
                { title: "Pitch reviews", body: "Present it, take questions, sharpen it" },
            ],
            leave: "You leave with a product to launch, or a consulting offer to sell.",
        },
        custom: {
            title: "Customise your track",
            line: "Pick your industry and add modules.",
            body: "Same 16 core modules for everyone. Three choices on top.",
            choices: [
                { Icon: Building2, title: "Your industry", body: "One of five electives: BFSI, Retail and E-commerce, SaaS, Healthcare or Manufacturing" },
                { Icon: Layers, title: "Add modules", body: "Analytics, vision, DevOps or DSA" },
                { Icon: Target, title: "Your track", body: "A job, or the Entrepreneurship & Consultative Track" },
            ],
            exampleHead: "An example track: 16 core modules, plus your choices",
            core: [
                "Python for FDEs", "Backend for AI", "Frontend and AI Product Design", "AI Foundations", "LLM Engineering", "RAG", "Voice and Multimodal", "Fine-Tuning",
                "AI Agents", "MCP and Integration", "Agent Reliability", "Cloud, MLOps and LLMOps", "AIOps", "Governance", "AI System Design", "Client Engineering",
            ],
            extras: [
                { tag: "Elective", name: "BFSI" },
                { tag: "Added", name: "Computer Vision" },
            ],
        },
        includedHead: "Also included",
        included: [
            { Icon: MessagesSquare, title: "1:1 doubt clearing with experts" },
            { Icon: Users, title: "A dedicated project mentor" },
            { Icon: Cpu, title: "Your own AI model, on a cloud GPU" },
            { Icon: Bot, title: "5+ mock interviews in the FDE format" },
            { Icon: CalendarClock, title: "Weekday or weekend batches" },
            { Icon: InfinityIcon, title: "3-Year Flexi Pass to live classes" },
            { Icon: Award, title: "Certification with Microsoft and IIT Patna" },
            { Icon: Cloud, title: "Live online, or hybrid with classroom labs" },
        ],
    },
};
