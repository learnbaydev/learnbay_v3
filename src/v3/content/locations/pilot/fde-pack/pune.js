
/**
 * Pune FDE page, wording pack (client, 7 Dec 2026: "at least 70% uniqueness"). Same course facts as every FDE page;
 * the Pune voice is step-by-step, the way a plant engineer walks you through a process: first this, then that, and
 * what you hand over at the end. Client scenarios are framed on Pune's market (auto components in Chakan and
 * Pimpri-Chinchwad, engineering and manufacturing, GCCs and IT services in Hinjewadi and Kharadi, BFSI operations);
 * no real company is named as a client. Numbers and targets are the brochure's own.
 */
export const PACK = {
    city: "Pune",
    projects: [
        {
            id: 7,
            title: "Zero-Downtime Go-Live on AWS",
            challenge: "The logistics arm of an auto-components group in Chakan plans inbound parts and dispatch on AWS. Its data may not leave the company's own AWS account, and switching to the new system cannot cost a single minute of downtime.",
            body: "First, describe the whole environment in Terraform so it can be rebuilt on demand. Then route every change through GitOps and a CI/CD pipeline. Finally, release to a small canary slice that rolls itself back if health checks fail.",
            result: "One command deploys it, and rolling back takes under 2 minutes.",
        },
        {
            id: 10,
            title: "Red-Team a Lending Assistant",
            challenge: "A digital lending platform runs its loan-servicing operations from a Kharadi BFSI hub. Its CISO will not clear the borrower assistant for go-live until three things exist: a threat model, a pentest and proof that borrower data is protected.",
            body: "Start by threat-modelling the assistant. Next, attack it the way a real adversary would and fix each finding. Close by adding security gates to CI, so the same holes cannot creep back in.",
            result: "No critical finding left open, and the CISO approves go-live.",
        },
        {
            id: 11,
            title: "HR Pilot: Discovery to Handover",
            challenge: "In a role-play, the CHRO of a Hinjewadi GCC's HR shared-services unit hands you a fuzzy brief. The IT team doubts the idea, and the pilot window is just two weeks.",
            body: "Step one: interview the stakeholders until the real problem is clear. Step two: write the SOW. Step three: demo a working prototype within 48 hours. Last step: give the client's team the runbooks and SLAs they will operate by.",
            result: "SOW signed, prototype live and a handover the client is ready to take.",
        },
        {
            id: 12,
            title: "Multi-Tenant SaaS Copilot",
            challenge: "A Pune-built SaaS product for factory quality teams serves forty client workspaces. Each workspace expects an assistant of its own, with separate permissions and separate billing.",
            body: "Begin by fencing off every tenant's data. Add a streaming interface and feature flags on top, then meter what each tenant consumes and let a release ship only after it clears the evals.",
            result: "Running in production for many tenants, with zero leakage from one tenant to another.",
        },
        {
            id: 14,
            title: "On-Prem AI Platform",
            challenge: "A Pune engineering and manufacturing group has twelve internal teams, from product design to after-sales, waiting to ship AI. Drawings and process data are not allowed off the private network.",
            body: "First, build a self-service platform the teams can use without raising tickets. Then serve models on-prem, with RAG that stays private. Finish with SSO, usage quotas and cost tracking for each team.",
            result: "Any team can put an AI service live in under an hour.",
        },
        {
            id: 17,
            title: "Late-Parts Control Tower",
            challenge: "An auto-parts maker runs 9 plants across the Chakan and Pimpri-Chinchwad belt and buys from 600 suppliers. Planners hear about late parts only when the line is already short, and production is lost.",
            body: "Pipe ERP and supplier events into one live stream. Over that stream, build an agent that simulates the recovery options, then a planner console where each plan waits for approval.",
            result: "Fewer than 5 line stops in a quarter, late parts spotted within 4 hours, and a ranked list of recovery options for planners.",
        },
    ],
    ideas: [
        {
            tag: "Plant Maintenance",
            title: "Breakdown Log Assistant",
            challenge: "On a press shop floor, each shift writes breakdown notes in its own shorthand. When the same fault returns, the next shift cannot find what fixed it last time.",
            body: "A BYOP or AI Co-Lab idea for anyone in plant IT: clean and chunk the old job cards, index them for hybrid search, then give technicians a simple chat screen that answers with the log it drew from.",
            result: "Aim for answers that always cite the job card behind them, checked against test questions you write with a maintenance lead.",
            uses: "Python · Pandas · Elasticsearch · Qdrant · LlamaIndex · Streamlit",
        },
        {
            tag: "Automotive Dealers",
            title: "Dealer Query Agent",
            challenge: "A vehicle maker's regional office answers the same warranty, parts and service-bulletin questions from hundreds of dealers, mostly by phone and email.",
            body: "Bring it to BYOP: expose the warranty rules and parts stock as MCP tools, let a LangGraph agent handle the routine questions, and send anything outside policy to a person with a short case note.",
            result: "Aim for routine dealer questions answered within policy, and every exception handed over with its context attached.",
            uses: "FastAPI · PostgreSQL + pgvector · LangGraph · MCP · Claude · Next.js",
        },
        {
            tag: "Engineering Services",
            title: "Engineering Change Impact Finder",
            challenge: "Each time an engineering change note revises a part, someone traces by hand which drawings, BOM lines and supplier specs it touches.",
            body: "A strong AI Co-Lab or BYOP pick for engineering services teams: parse the change notes, link parts and documents in a graph, and use graph-based retrieval to list every affected item.",
            result: "Aim for an impact list an engineer can verify line by line, with each item linked to its source document.",
            uses: "Python · Neo4j · LlamaIndex · OpenAI GPT · FastAPI · Gradio",
        },
    ],
    text: {
        syllabusNote: "you need 1+ year in IT and should be coding hands-on in Python, Java or Node.js. No AI or ML background is expected, because GenAI starts from first principles. If Java, JavaScript, C# or Go is your daily language, the optional 4-week Python bridge closes that gap.",
        mentorsCaption: "Learn from mentors with Walmart, PayPal, Paytm and Kyndryl on their CVs",
        modes: {
            h3: "Two Live Online Batches, Plus Optional Classroom Labs",
            weekday: {
                title: "Weekday evenings",
                when: "Four evenings, Monday-Thursday: class runs 8:00 PM-10:30 PM IST, once your shift is over",
                points: ["Every class live and led by a mentor", "1:1 doubt clearing with mentors", "3-year Flexi Pass: catch up in a later batch"],
            },
            weekend: {
                title: "Weekend mornings",
                when: "Two mornings, Saturday-Sunday, 8:00 AM to 12 noon IST, for weeks that are full",
                points: ["The same mentors and live sessions", "AI Co-Lab projects with AI startups", "BYOP: your own project, mentor-guided"],
            },
            visit: {
                when: "Classes run live online; project sessions can also run at the Viman Nagar lab",
                points: ["Optional project sessions with mentors, face to face", "Counselling visits too: fix a slot before you travel"],
            },
            shared: ["One syllabus, one mentor team", "Identical projects and certificates", "Flexi Pass valid for 3 years"],
            gap: {
                title: "Unsure the FDE role suits you yet?",
                note: "Take a short online test, about 10 minutes, that maps your present AI skills against what an FDE needs.",
            },
        },
        spec: {
            cards: [
                { title: "Software & SaaS", body: "For product teams: a copilot inside the app, developer agents, automated support, and one AI serving many tenants without mixing them." },
                { title: "Data & Analytics", body: "For data teams: text-to-SQL for business users, conversational BI, a semantic layer, and agents that query the data." },
                { title: "Cloud & Enterprise", body: "For infra and platform teams: setting up landing zones, moving legacy systems forward, and AI kept on private or air-gapped networks." },
            ],
            more: ["Want one track in more depth? Learnbay's ", " goes further on cloud and enterprise work, and ", " suits data roles."],
        },
        cert: {
            lead: "Complete the program and four certificates go on your profile:",
            lines: [
                "certification delivered together with the Vishlesan I-Hub Foundation",
                "the Generative AI Certification, issued once you finish the course",
                "the Azure AI Fundamentals certificate",
                "a certificate for the industry work you complete with partner AI startups",
            ],
        },
        placement: {
            bullets: [
                "Referrals to 350+ hiring partners, as many as you need, picked to fit your skills and domain",
                "5+ mock interviews with industry experts, mixing client-simulation, system design and technical rounds; feedback follows every one",
                "A resume from the AI Resume Lab that clears ATS filters, and a portfolio of projects you have deployed",
                "3 years of backing from the Career Desk",
            ],
            statLabels: ["average salary hike reported", "say their career moved ahead", "companies in the hiring network", "learners trained since 2015"],
            logosCaption: "A few of the 350+ companies where Learnbay alumni now work:",
        },
        salary: {
            caption: "FDE pay in India as each source reports it (2026)",
            measures: ["Average base pay as self-reported, from 28 salaries", "FDEs at entry level", "FDEs in senior roles"],
            note: [
                "Figures come from ",
                " (the Glassdoor data) and ",
                " (the TeamLease Digital bands). They describe the market, not Learnbay results; what you earn will turn on your experience, employer and skills.",
            ],
        },
        rolesTable: {
            caption: "FDE, Solutions Engineer and AI Engineer: where the three roles split",
            rows: [
                ["Core job", "Get AI working inside one client's systems", "Convince a buyer the product meets their need", "Build AI models and product features"],
                ["Day-to-day partners", "The client's teams, in the client's environment", "The sales team and the buyer", "Their own product team"],
                ["Production code", "Yes, daily", "Mainly demos and prototypes", "Yes"],
                ["Deployment and handover", "Owns both", "Seldom", "At times"],
                ["Usual starting point", "Developers, architects, support engineers", "Pre-sales or consulting", "ML or software engineering"],
            ],
        },
        vsTable: {
            caption: "How Learnbay's FDE program stacks up against a typical one (as listed on the live Learnbay FDE course page)",
            rows: [
                ["Live class access", "3 years, through the Flexi Pass", "Typically 6-12 months"],
                ["How classes run", "Live and interactive, led by mentors", "Recorded sessions, for the most part"],
                ["Specialisation tracks", "Software & SaaS, Data & Analytics, Cloud & Enterprise", "None, or generic"],
                ["Seats per batch", "25", "Large batches"],
                ["Project mentoring", "A dedicated project mentor", "General doubt sessions, or nothing"],
                ["Project certificates", "Issued with leading MNCs and startups", "None issued"],
            ],
        },
        guides: {
            groupTitles: ["Pick the right program", "AI jobs and career moves", "Skills to build, projects to ship"],
            labels: {
                "/blogs/best-forward-deployed-engineer-courses-in-pune": "Pune FDE Courses Compared",
                "/blogs/best-forward-deployed-engineer-courses-in-india": "Comparing FDE Courses Across India",
                "/blogs/best-generative-ai-agentic-ai-courses": "GenAI and Agentic AI Courses, Side by Side",
                "/blogs/best-ai-courses-in-pune": "Pune AI Courses Compared",
                "/blogs/best-ai-courses-in-india-compared": "Comparing AI Courses Across India",
                "/blogs/how-to-choose-best-ai-course-in-india-with-placement": "Picking an AI Course with Placement Support",
                "/blogs/ai-jobs-in-india": "AI Jobs in India That Pay Well",
                "/blogs/impact-of-ai-on-indias-job-market": "AI and India's Changing Job Market",
                "/blogs/master-tech-layoffs-survival-skills": "Skills That Hold Up Through Tech Layoffs",
                "/blogs/best-domains-for-data-science-and-ai": "Top Domains for Data Science and AI",
                "/blogs/agentic-ai-projects-that-get-you-hired": "Agentic AI Projects Recruiters Notice",
                "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics": "Agentic AI: Frameworks, Uses and Ethics",
                "/blogs/top-generative-ai-skills-to-get-hired": "GenAI Skills Employers Hire For",
                "/blogs/step-by-step-generative-ai-learning-path": "A Step-by-Step GenAI Learning Path",
                "/blogs/generative-ai-complete-guide": "Generative AI, Explained",
                "/blogs/top-ai-trends": "AI Trends to Watch",
                "/datascience/pune/artificial-intelligence-ai-course-training-pune": "Pune AI Course",
                "/genai-and-agentic-ai-master-program": "Master Program in GenAI and Agentic AI",
                "/genai-agentic-ai-program": "GenAI and Agentic AI Program",
                "/artificial-intelligence/genai-software-developers": "GenAI and Agentic AI for Developers",
                "/datascience/pune/data-science-course-training-in-pune": "Pune Data Science Course",
                "/datascience/pune/machine-learning-course-training-in-pune": "Pune Machine Learning Course",
                "/cloud-and-devops/pune/online-cloud-computing-course-pune": "Pune Cloud Computing Course",
                "/artificial-intelligence/forward-deployed-engineer-course-in-india": "FDE Course, All India",
                "/artificial-intelligence/forward-deployed-engineer-course-in-bangalore": "FDE Course, Bangalore",
                "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad": "FDE Course, Hyderabad",
                "/artificial-intelligence/forward-deployed-engineer-course-in-delhi": "FDE Course, Delhi",
                "/artificial-intelligence/forward-deployed-engineer-course-in-chennai": "FDE Course, Chennai",
            },
            moreLeads: ["Other Learnbay AI programs", "Other Learnbay courses in Pune", "The FDE course in other cities"],
        },
        fee: {
            h2: "Pune FDE Course Fee and Batch Timings",
            sub: "One fee; spread it with no-cost EMI",
            scholarship: "Up to 25% off the fee is possible after a quick review of your profile.",
        },
        hero: {
            highlights: ["35,000+ learners trained since 2015", "129%* average hike in salary", "400+ live class hours", "80+ mentor-guided projects"],
            facts: ["No-cost EMI plans", "Placement support included"],
        },
        reviewsHead: {
            title: "What Learners Say: 4.7 on Google",
            lede: "35,000+ learners have trained with Learnbay since 2015. Look us up on Google, Course Report and SwitchUp for independent ratings; on LinkedIn, we are top rated.",
        },
        schedule: {
            flexi: "Missed a session? Pick it up in any later live batch with your 3-year Flexi Pass.",
            visitDetail: "Optional project sessions face to face at Viman Nagar; every class itself is live online.",
        },
        moreProjects: {
            h3: "More Briefs in the Program",
            lead: "Each brief's client problem, build steps and target are set out on the ",
            linkText: "page listing every FDE project brief",
        },
    },
};
