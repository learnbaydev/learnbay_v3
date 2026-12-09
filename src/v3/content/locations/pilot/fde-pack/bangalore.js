
/**
 * Bangalore FDE page wording pack (client, 7 Dec 2026: "at least 70% uniqueness"). Same course facts as every FDE
 * page; Bangalore's voice is engineer to engineer, with product-company vocabulary and client scenarios from the
 * city's SaaS, fintech, e-commerce and GCC market. Bangalore keeps its own module summaries (no moduleBodies here)
 * and its hybrid option at the BTM Layout lab, as bangalore-fde.ts states it.
 */
export const PACK = {
    city: "Bangalore",
    projects: [
        {
            id: 3,
            title: "Cited Research Agent for Strategy Teams",
            challenge: "Analysts in the strategy unit of an Outer Ring Road GCC burn two days on each brief, and leadership rejects any claim that arrives without its source.",
            body: "Wire up an agent that plans, searches and checks its own findings before writing, stream the report with citations sitting inline, then track how accurate and how costly each brief turns out.",
            result: "A sourced brief in 10 minutes at 90%+ citation accuracy.",
        },
        {
            id: 4,
            title: "Shared Bank Copilot with Hard Data Walls",
            challenge: "A bank's Bengaluru tech centre runs a single assistant for four business units, yet no document or piece of PII may ever slip from one unit into another.",
            body: "Put hybrid search behind an entitlement check on every query, scrub PII ahead of each model call, and defend the design in front of InfoSec until they approve it.",
            result: "0 leaks in 200 access tests.",
        },
        {
            id: 5,
            title: "Agent for Stuck Marketplace Orders",
            challenge: "The ops team of an online marketplace in Electronic City hand-sorts 300 failed orders every week, and any large refund still waits on a human sign-off.",
            body: "Wrap the order systems as MCP tools, let an agent diagnose and repair each exception on its own, and route high-value refunds to an approval screen a person clears.",
            result: "70% of exceptions closed inside policy limits.",
        },
        {
            id: 6,
            title: "Multilingual Voice Agent for Support Calls",
            challenge: "A fast-growing e-commerce brand fields 5,000+ support calls daily and wants one voice agent, speaking several languages, to handle order tracking, returns, FAQs and complaints.",
            body: "Lay out the real-time voice architecture with a tight latency budget, connect the conversation flows to backend APIs, test for quality and response time, then go live with monitoring on production traffic.",
            result: "A voice agent live on real calls and hooked into the CRM, covered by automated tests, with its performance monitored in production.",
        },
        {
            id: 9,
            title: "Root-Cause Agent for On-Call Engineers",
            challenge: "On-call engineers at a Whitefield B2B SaaS company wade through 40,000 log lines per incident, and each fix takes three hours to land.",
            body: "Bring logs, metrics and traces into one view, build an agent that proposes the likely root cause, and script the runbooks the team reaches for most often.",
            result: "For 75% of incidents, the true root cause ranks in the top 3.",
        },
        {
            id: 12,
            title: "Copilot for a Multi-Tenant SaaS Product",
            challenge: "A Bengaluru SaaS product company serves forty client workspaces, and each one needs its own assistant, its own permission model and its own bill.",
            body: "Partition data by tenant, add streamed responses behind feature flags, meter usage for every workspace and block any release that fails its evals.",
            result: "Running across many tenants with no cross-tenant leakage.",
        },
    ],
    ideas: [
        {
            tag: "Semiconductors",
            title: "Design-Doc Search for Chip Teams",
            challenge: "Chip design teams keep specs, errata and review notes spread across thousands of documents, and a new engineer can lose days hunting for the right revision. A strong BYOP pick if you work in VLSI or embedded.",
            body: "Index spec PDFs with revision-aware metadata, answer questions with a pointer to the exact section, and flag places where two versions of a spec disagree.",
            result: "Aim for answers a design lead would accept in review, each one tied to a section and a revision.",
            uses: "Python · LlamaIndex · Qdrant · FastAPI · Streamlit",
        },
        {
            tag: "Quick Commerce",
            title: "Substitution Agent for Stock-Outs",
            challenge: "A quick-commerce app loses baskets when an item sells out between checkout and packing, and pickers guess the replacement. A good fit to pitch to a startup through AI Co-Lab.",
            body: "Build an agent that proposes substitutes from live inventory and the shopper's past orders, asks the shopper to confirm in the app, and logs every swap for review.",
            result: "Aim for swaps shoppers accept, with every substitution explained and easy to reverse.",
            uses: "LangGraph · Redis · PostgreSQL + pgvector · FastAPI · Next.js",
        },
        {
            tag: "B2B SaaS",
            title: "Onboarding Copilot for New Accounts",
            challenge: "New customers of a B2B SaaS product stall during setup, while the answers that would unblock them sit scattered across docs, past tickets and chat threads. Bring it to BYOP if you work on a product team.",
            body: "Ship an in-app copilot that reads each account's configuration through MCP tools, walks admins through setup one step at a time and passes tricky cases to a human.",
            result: "Aim for fewer setup tickets per new account, measured tenant by tenant.",
            uses: "Claude · MCP · LangGraph · FastAPI · Next.js",
        },
    ],
    text: {
        syllabusNote: "the bar is 1+ year in an IT role and code you have written yourself in Python, Java or Node.js. Zero ML background is fine, because GenAI starts at the basics here. Engineers whose daily stack is Java, JavaScript, C# or Go can lean on a 4-week Python bridge, which is optional.",
        mentorsCaption: "Your mentors come from Walmart, PayPal, Paytm and Kyndryl",
        modes: {
            h3: "Pick Your Format: Live Online or Hybrid at BTM",
            weekday: {
                title: "Weekday evenings",
                when: "Mondays to Thursdays, 8:00-10:30 PM IST, live online after work",
                points: ["Every class live and mentor-led", "1:1 doubt-clearing with your mentor", "Skip a week? Rejoin later on your 3-year Flexi Pass"],
            },
            weekend: {
                title: "Weekend mornings",
                when: "Two live mornings each weekend (Sat, Sun), 8:00 AM-12:00 PM IST",
                points: ["Same mentors, same live sessions", "Build with AI startups on AI Co-Lab", "BYOP: take your own idea to a mentor"],
            },
            visit: {
                when: "Classes stream live; project sprints happen in person at BTM Layout",
                points: ["Build your projects in the room at our BTM Layout lab", "Easy reach from HSR Layout, Koramangala, JP Nagar and Jayanagar"],
            },
            shared: ["One syllabus, one mentor team", "Identical projects and certificates", "3-year Flexi Pass on every format"],
            gap: {
                title: "Unsure the FDE role fits you yet?",
                note: "A 10-minute online test maps your current AI skills against what an FDE is expected to ship.",
            },
        },
        spec: {
            cards: [
                { title: "Software & SaaS", body: "Ship copilots into the product itself, plus developer agents, ticket deflection and tenant-isolated AI." },
                { title: "Data & Analytics", body: "Plain-English questions turned into SQL, chat-based BI, semantic layers and agents over company data." },
                { title: "Cloud & Enterprise", body: "Build landing zones, move legacy estates forward, and run models on private or air-gapped networks." },
            ],
            more: ["Need more depth in one lane? Learnbay's ", " program suits cloud and platform engineers, while ", " fits data-heavy roles."],
        },
        cert: {
            lead: "Finish the program with four credentials:",
            lines: [
                "a certification issued in partnership with Vishlesan I-Hub Foundation, IIT Patna",
                "its Generative AI Certification, earned once you complete the course",
                "the Azure AI Fundamentals certificate",
                "a project certificate for the industry work you ship with partner AI startups",
            ],
        },
        placement: {
            bullets: [
                "Referrals with no cap to 350+ hiring partners, matched to your stack and domain",
                "5+ expert-led mock interviews: technical, system design and a client role-play, all with feedback",
                "AI Resume Lab for an ATS-ready resume, backed by a portfolio of deployed work",
                "Career Desk in your corner for 3 years",
            ],
            statLabels: ["avg. salary hike reported", "say their careers moved forward", "companies in the hiring network", "learners trained since 2015"],
            logosCaption: "Learnbay alumni are spread across 350+ companies, among them",
        },
        salary: {
            caption: "FDE pay in India by source, as published in 2026",
            measures: ["Average base pay, self-reported, from 28 salaries", "Pay band for entry-level FDEs", "Pay band for senior FDE roles"],
            note: [
                "Figures via ",
                " (Glassdoor) and ",
                " (TeamLease Digital). They describe the market, not Learnbay results; your offer will depend on experience, employer and skill set.",
            ],
        },
        rolesTable: {
            caption: "FDE, Solutions Engineer and AI Engineer: who does what",
            rows: [
                ["Core job", "Get AI running inside the client's stack", "Prove the product fits what the buyer needs", "Build AI models and product features"],
                ["Day-to-day partners", "Client engineers, inside the client's environment", "The sales team and the buyer", "Their own product team"],
                ["Ships production code", "Yes, daily", "Mainly demos and prototypes", "Yes"],
                ["Owns go-live and handover", "Yes", "Rarely", "Sometimes"],
                ["Usual background", "Developers, architects, support engineers", "Pre-sales or consulting", "ML or software engineering"],
            ],
        },
        vsTable: {
            caption: "How Learnbay's FDE program compares with a typical one (per the live course page)",
            rows: [
                ["Live-class access", "3-year Flexi Pass", "Often 6-12 months"],
                ["How classes run", "Live and mentor-led, with interaction", "Mostly pre-recorded"],
                ["Specialisation tracks", "Three: Data & Analytics, Software & SaaS, Cloud & Enterprise", "Generic, or none at all"],
                ["Format and batch size", "Live online or hybrid with BTM project sessions; 25 seats per batch", "Mostly online, in large batches"],
                ["Project mentoring", "A dedicated project mentor", "Generic doubt sessions, if any"],
                ["Project certificates", "Issued alongside leading MNCs and startups", "None for projects"],
            ],
        },
        guides: {
            groupTitles: ["Pick the right course", "AI roles and the job market", "Skills, frameworks and projects"],
            labels: {
                "/blogs/best-forward-deployed-engineer-courses-in-bangalore": "Bangalore FDE Courses, Side by Side",
                "/blogs/best-forward-deployed-engineer-courses-in-india": "FDE Courses Across India, Ranked",
                "/blogs/best-generative-ai-agentic-ai-courses": "GenAI and Agentic AI Courses, Ranked",
                "/blogs/best-ai-courses-in-bangalore-with-placement-assistance": "AI Courses in Bangalore with Placement",
                "/blogs/best-ai-courses-in-india-compared": "Top AI Courses in India, Side by Side",
                "/blogs/how-to-choose-best-ai-course-in-india-with-placement": "Picking an AI Course with Placement",
                "/blogs/ai-jobs-in-india": "AI Jobs in India That Pay Well",
                "/blogs/impact-of-ai-on-indias-job-market": "AI and India's Job Market",
                "/blogs/tech-non-tech-careers-bangalore-guide": "Bangalore Careers, Tech and Non-Tech",
                "/blogs/master-tech-layoffs-survival-skills": "Skills That Outlast Tech Layoffs",
                "/blogs/best-domains-for-data-science-and-ai": "Top Domains for Data Science and AI",
                "/blogs/agentic-ai-projects-that-get-you-hired": "Agentic AI Projects Recruiters Notice",
                "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics": "Agentic AI: Frameworks, Use Cases, Ethics",
                "/blogs/top-generative-ai-skills-to-get-hired": "GenAI Skills Employers Hire For",
                "/blogs/step-by-step-generative-ai-learning-path": "A Step-by-Step GenAI Roadmap",
                "/blogs/generative-ai-complete-guide": "Generative AI, Explained",
                "/blogs/top-ai-trends": "AI Trends to Watch",
                "/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore": "Bangalore AI Course",
                "/genai-and-agentic-ai-master-program": "GenAI & Agentic AI Master Program",
                "/genai-agentic-ai-program": "GenAI & Agentic AI Program",
                "/artificial-intelligence/genai-software-developers": "GenAI & Agentic AI for Developers",
                "/cloud-and-devops/bangalore/online-cloud-computing-course-bangalore": "Bangalore Cloud Computing Course",
                "/datascience/bangalore/machine-learning-course-training-in-bangalore": "Bangalore Machine Learning Course",
                "/datascience/bangalore/data-science-course-training-in-bangalore": "Bangalore Data Science Course",
                "/artificial-intelligence/forward-deployed-engineer-course-in-india": "FDE Course, All India",
                "/artificial-intelligence/forward-deployed-engineer-course-in-bangalore": "Bangalore FDE Course",
                "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad": "Hyderabad FDE Course",
                "/artificial-intelligence/forward-deployed-engineer-course-in-pune": "Pune FDE Course",
                "/artificial-intelligence/forward-deployed-engineer-course-in-delhi": "Delhi FDE Course",
                "/artificial-intelligence/forward-deployed-engineer-course-in-chennai": "Chennai FDE Course",
            },
            moreLeads: ["More AI programs", "Also at Learnbay Bangalore", "FDE pages for other cities"],
        },
        fee: {
            h2: "FDE Course Fee in Bangalore, EMI and Batches",
            sub: "One fee, split into no-cost EMI from ₹7,999 a month",
            scholarship: "Up to 25% off the fee after a short profile review.",
        },
        hero: {
            highlights: ["35,000+ learners trained since 2015", "129%* avg. salary hike reported", "400+ live hours with mentors", "80+ guided projects to ship"],
            facts: ["EMI at zero extra cost", "Unlimited referrals"],
        },
        reviewsHead: {
            title: "What Learnbay Learners Say: 4.7 on Google",
            lede: "35,000+ professionals have trained with us since 2015. See our ratings on Google, Course Report and SwitchUp, and our top rating on LinkedIn.",
        },
        schedule: {
            flexi: "Missed a session? Catch it again in any live batch during your 3-year Flexi Pass.",
            visitDetail: "Live online classes, with in-person project sessions at the BTM Layout lab",
        },
        moreProjects: {
            h3: "The Other 14 FDE Briefs in the Program",
            lead: "Each brief's client problem, build plan and acceptance target is written out in the ",
            linkText: "complete set of 20 FDE projects",
        },
    },
};
