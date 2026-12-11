/**
 * Chennai FDE page wording pack (client, 7 Dec 2026: "at least 70% uniqueness"). Same course facts as every FDE
 * page; the wording, emphasis and examples are Chennai's own. Voice: a senior engineer explaining to a junior why
 * each step matters, with one concrete example. Project scenarios are set in Chennai's market (OMR SaaS, the
 * Sriperumbudur and Oragadam auto belt, port logistics, power utilities); every client is fictional and every number
 * and target is the brochure's own.
 */
export const PACK = {
    city: "Chennai",
    projects: [
        {
            id: 0,
            title: "Invoice-to-Payment Approval Portal",
            challenge: "Picture a SaaS product company on OMR whose finance desk receives 2,500 invoices every month. Each one waits four days for sign-off, and once in a while the same bill is paid twice.",
            body: "You begin by reading every invoice and pairing it with its purchase order, because a failed match is exactly where a duplicate hides. Then you give each role an approval screen showing only what it signs, and no payment release ships until the test suite passes.",
            result: "Approvals cleared in under a day, with invoice extraction at 95%+ accuracy.",
        },
        {
            id: 1,
            title: "Live Rider Delay Dashboard",
            challenge: "A quick-commerce operator runs 40 stores across Chennai, from Anna Nagar to Velachery. Its operations leads hear that a rider is running late only once the customer has already complained.",
            body: "Why start with the data model? An alert can only be as good as the events underneath it. So you model each delivery event in SQL first, push changes out through a WebSocket API, and then build the dashboard that warns a lead before the customer has to.",
            result: "The dashboard responds in under 200 ms while serving 500 requests a second.",
        },
        {
            id: 7,
            title: "Port Logistics Cloud Go-Live",
            challenge: "A national logistics company that moves cargo through Chennai port wants its new AI service in production. Its data has to stay inside its own AWS account, and the switchover cannot cost even a minute of downtime.",
            body: "You describe the infrastructure in Terraform, so any environment can be rebuilt identically. Releases move through a CI/CD pipeline that GitOps drives, and each one goes out as a canary: a small slice of traffic first, rolled back on its own if the health checks dip.",
            result: "One command ships a release; if something breaks, the old version is back in under 2 minutes.",
        },
        {
            id: 9,
            title: "Incident Root-Cause Assistant",
            challenge: "On-call engineers at a B2B SaaS platform in the OMR corridor scroll past 40,000 log lines whenever something breaks, and a fix still takes them three hours.",
            body: "Step one is to lay logs, metrics and traces side by side in a single store, since a root cause usually shows itself only when all three line up. On that base you build an agent that ranks the likely causes, and finally script the handful of runbooks that on-call staff open week after week.",
            result: "For 75% of incidents, the correct root cause sits among the agent's top 3 suggestions.",
        },
        {
            id: 17,
            title: "Auto-Components Supply Control Tower",
            challenge: "An auto-components maker runs 9 plants along the Sriperumbudur and Oragadam belt, sourcing parts from 600 suppliers. By the time a planner learns a part is late, the assembly line has often stopped already.",
            body: "Your first job is visibility: ERP updates and supplier signals flow into one live stream, so nobody waits on a weekly report. An agent then plays out recovery options, say an alternate supplier or a changed build sequence, and a planner console puts each option up for approval.",
            result: "Late parts caught within 4 hours, line stops kept under 5 per quarter, and every recovery option ranked for the planner.",
        },
        {
            id: 19,
            title: "Monsoon Outage Response Copilot",
            challenge: "A power distribution utility with 4 million consumers sees calls jump 20x when a monsoon storm reaches the coast, while its operators juggle alarms, meter data and field crews at the same time.",
            body: "You correlate alarms with meter readings in real time, so a single feeder fault stops looking like a thousand separate complaints. A copilot then helps operators decide which restorations come first, and customers receive progress updates automatically.",
            result: "Faults pinpointed within 45 minutes, customers updated every 30 minutes, and a 20x surge in calls absorbed.",
        },
    ],
    ideas: [
        {
            tag: "Customer Support",
            title: "Tamil-English Support Assistant",
            challenge: "Many Chennai customers write to support in Tamil, in English or in a mix of the two, and agents lose time translating before they can even start on an answer.",
            body: "A strong BYOP idea: build a retrieval assistant over the help-centre articles that replies in the customer's own language, and send anything it is unsure about to a human agent with the context attached.",
            result: "Aim for grounded replies in both languages and a clean handover whenever confidence is low.",
            uses: "LangChain · Qdrant · Llama · FastAPI · Streamlit",
        },
        {
            tag: "Ports & Logistics",
            title: "Container Status Agent",
            challenge: "Shippers phone their freight forwarder to ask where a container is, and staff check several systems by hand before they can reply.",
            body: "This one works as BYOP or as an AI Co-Lab build: expose container events as MCP tools, then build an agent that answers status questions and raises dwell-time exceptions for a person to act on.",
            result: "Aim for a status answer in one query, with every exception routed to a person.",
            uses: "LangGraph · MCP · PostgreSQL + pgvector · Redis · FastAPI",
        },
        {
            tag: "EV Manufacturing",
            title: "Battery Quality Record Search",
            challenge: "An EV battery line produces test reports, inspection notes and supplier certificates, and quality engineers dig through them manually whenever a defect turns up.",
            body: "As a BYOP project, build a retrieval assistant that links a reported defect to the matching batch records, plus a small dashboard showing which failure patterns keep coming back.",
            result: "Aim for every answer to cite the exact batch record it came from.",
            uses: "LlamaIndex · Elasticsearch · Neo4j · Pandas · Gradio",
        },
    ],
    text: {
        syllabusNote: "the entry bar is a year of IT work plus code you write yourself in Python, Java or Node.js. That matters because each project opens on a working system, not a blank notebook. AI and ML are not prerequisites; GenAI is taught from the ground up. Is Java, JavaScript, C# or Go your daily language? An optional 4-week bridge brings your Python up to speed.",
        mentorsCaption: "Your mentors bring experience from Walmart, PayPal, Paytm and Kyndryl",
        modes: {
            h3: "Live Online, Evenings or Weekends, With Optional Classroom Labs",
            weekday: {
                title: "Evening batch",
                when: "After office, Monday-Thursday: starts 8:00 PM, ends 10:30 PM IST",
                points: ["A mentor teaches every session live", "Your doubts, answered one-to-one", "Away for a week? Rejoin on the Flexi Pass"],
            },
            weekend: {
                title: "Weekend batch",
                when: "Sat and Sun mornings, 8:00 AM to noon IST, when weekdays are full",
                points: ["Identical mentors, identical live sessions", "Startup projects via AI Co-Lab", "BYOP, reviewed by your mentor"],
            },
            visit: {
                when: "Teaching happens online; the Nungambakkam lab adds optional face-to-face sessions",
                points: ["Project sessions across a table with mentors, by choice", "Counselling visits too: book your slot first"],
            },
            shared: ["Same syllabus and mentors either way", "Projects and certificates do not change", "Flexi Pass for 3 years, both batches"],
            gap: {
                title: "Wondering if FDE work is for you?",
                note: "Ten minutes, one online test: see where your AI skills stand next to the FDE role today.",
            },
        },
        spec: {
            cards: [
                { title: "Software & SaaS", body: "Think OMR product teams: in-app copilots, developer agents, support bots, multi-tenant AI." },
                { title: "Data & Analytics", body: "For data teams: plain-English questions become SQL, plus semantic layers, chat-style BI and data agents." },
                { title: "Cloud & Enterprise", body: "For GCC and plant IT: landing zones, legacy modernisation, private or air-gapped AI." },
            ],
            more: [
                "If one track pulls you more than the others, Learnbay runs a fuller program for it: ",
                " suits cloud and enterprise work, while ",
                " suits people already in data roles.",
            ],
        },
        cert: {
            lead: "One program, and four certificates at the end of it. Here is what each one stands for:",
            lines: [
                "a certification issued together with Vishlesan I-Hub Foundation at IIT Patna",
                "Generative AI Certification, issued when you finish the program",
                "Azure AI Fundamentals, Microsoft's own certificate",
                "certifies the industry projects you build alongside partner AI startups",
            ],
        },
        placement: {
            bullets: [
                "As many referrals as you need, to 350+ hiring partners that fit your skills and field",
                "5+ expert mock interviews: technical, system design and client simulation, with feedback",
                "AI Resume Lab for an ATS-ready CV, and deployed projects to back it up",
                "Career Desk backing you for 3 years",
            ],
            statLabels: ["average salary hike reported", "report progress in their careers", "hiring partner companies", "learners trained since 2015"],
            logosCaption: "Some of the 350+ companies that employ Learnbay alumni",
        },
        salary: {
            caption: "FDE pay in India, as Glassdoor and TeamLease Digital reported it in 2026",
            measures: ["Base pay averaged across 28 self-reported salaries", "FDEs at entry level", "Senior forward deployed roles"],
            note: [
                "Where these numbers come from: ",
                " for the Glassdoor figure and ",
                " for TeamLease Digital. These describe the market, not Learnbay's outcomes, and your own number rests on the experience you bring, the company that hires you and what you can build.",
            ],
        },
        rolesTable: {
            caption: "FDE, Solutions Engineer and AI Engineer: where each role's work begins and ends",
            rows: [
                ["Core work", "Gets AI running inside the client's systems", "Proves a product fits what the buyer needs", "Builds AI models and product features"],
                ["Works alongside", "Client teams, in the client's environment", "The sales team and the buyer", "Their own product team"],
                ["Production code", "Yes, daily", "Mainly demos and prototypes", "Yes"],
                ["Deployment and handover", "Owns both", "Seldom", "At times"],
                ["Usual starting point", "Developers, architects, support engineers", "Pre-sales or consulting", "ML or software engineering"],
            ],
        },
        vsTable: {
            caption: "Learnbay's FDE program beside the usual alternative, using the figures on Learnbay's live course page",
            rows: [
                ["Live class access", "3 years, through the Flexi Pass", "Often 6-12 months"],
                ["How classes run", "Live and mentor-led, with interaction", "Largely recorded"],
                ["Specialisation tracks", "Software & SaaS, Data & Analytics, Cloud & Enterprise", "None, or generic"],
                ["Seats in a batch", "25", "Big batches"],
                ["Project guidance", "A dedicated project mentor", "Generic doubt sessions, if any"],
                ["Project certificate", "Issued with leading MNCs and startups", "Not offered"],
            ],
        },
        guides: {
            groupTitles: ["Comparing courses", "Careers and jobs in AI", "Skills and portfolio projects"],
            labels: {
                "/blogs/best-forward-deployed-engineer-courses-in-chennai": "Chennai FDE Courses Side by Side",
                "/blogs/best-forward-deployed-engineer-courses-in-india": "India's FDE Courses Reviewed",
                "/blogs/best-generative-ai-agentic-ai-courses": "GenAI and Agentic AI Courses Reviewed",
                "/blogs/best-ai-courses-in-india-compared": "India's AI Courses, Weighed Up",
                "/blogs/how-to-choose-best-ai-course-in-india-with-placement": "What to Check in a Placement-Backed AI Course",
                "/blogs/ai-jobs-in-india": "Where AI Pays Best in India",
                "/blogs/impact-of-ai-on-indias-job-market": "How AI Is Reshaping Indian Jobs",
                "/blogs/master-tech-layoffs-survival-skills": "Layoff-Proof Skills for Engineers",
                "/blogs/best-domains-for-data-science-and-ai": "Top Domains for AI and Data Science",
                "/blogs/agentic-ai-projects-that-get-you-hired": "Agentic AI Projects Recruiters Notice",
                "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics": "Agentic AI: Frameworks and Real Uses",
                "/blogs/top-generative-ai-skills-to-get-hired": "GenAI Skills Employers Look For",
                "/blogs/step-by-step-generative-ai-learning-path": "Learning GenAI in the Right Order",
                "/blogs/generative-ai-complete-guide": "Generative AI, Explained",
                "/blogs/top-ai-trends": "AI Trends to Watch Next",
                "/datascience/chennai/artificial-intelligence-ai-course-training-chennai": "Learnbay AI Course in Chennai",
                "/genai-and-agentic-ai-master-program": "Master Program in GenAI and Agentic AI",
                "/genai-agentic-ai-program": "GenAI and Agentic AI Program",
                "/artificial-intelligence/genai-software-developers": "GenAI and Agentic AI for Developers",
                "/datascience/chennai/data-science-course-training-in-chennai": "Data Science Course, Chennai",
                "/datascience/chennai/machine-learning-course-training-in-chennai": "Machine Learning Course, Chennai",
                "/fullstack/chennai/full-stack-software-developer-course-in-chennai": "Full Stack Developer Course, Chennai",
                "/artificial-intelligence/forward-deployed-engineer-course-in-india": "FDE Course, All India",
                "/artificial-intelligence/forward-deployed-engineer-course-in-bangalore": "FDE Course, Bangalore",
                "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad": "FDE Course, Hyderabad",
                "/artificial-intelligence/forward-deployed-engineer-course-in-pune": "FDE Course, Pune",
                "/artificial-intelligence/forward-deployed-engineer-course-in-delhi": "FDE Course, Delhi",
            },
            moreLeads: ["More Learnbay AI programs", "Other courses in Chennai", "The FDE course elsewhere"],
        },
        fee: {
            h2: "FDE Course Fees in Chennai and Batch Timings",
            sub: "Pay it once, or spread it out on no-cost EMI",
            scholarship: "A short profile review can earn you a scholarship of up to 25%.",
        },
        hero: {
            highlights: ["35,000+ learners taught since 2015", "129%* average hike reported", "400+ live, mentor-led hours", "80+ hands-on guided projects"],
            facts: ["EMI at no extra cost", "Placement support included"],
        },
        reviewsHead: {
            title: "Rated 4.7 on Google: What Learnbay Learners Say",
            lede: "More than 35,000 people have learnt with Learnbay since 2015. Read what they say on Google, Course Report and SwitchUp, where reviews are independent, and on LinkedIn, where Learnbay is top rated.",
        },
        schedule: {
            flexi: "Office deadline clashed with class? Sit that topic again with another live batch; that is what the 3-year Flexi Pass is for.",
            visitDetail: "Optional project sessions in person at Nungambakkam; teaching itself stays live online",
        },
        moreProjects: {
            h3: "Further Briefs You Can Work On",
            lead: "Want the client problem, the build steps and the target for these too? Open the ",
            linkText: "full write-up of every FDE brief",
        },
    },
};
