/**
 * Delhi NCR wording pack for the FDE city page (client, 7 Dec 2026: "at least 70% uniqueness").
 * Same course facts as every FDE page; the voice here is consultative: the client's problem, what it costs to leave
 * it alone, and what the fix is worth. Projects are the brochure's briefs 2, 5, 6, 13, 15 and 18 with NCR client
 * scenarios (no real company is named as a client); every number and acceptance target is the brochure's own.
 */
const DELHI_BLOG = "/blogs/best-forward-deployed-engineer-courses-in-delhi";
const B = (slug) => `/blogs/${slug}`;
export const PACK = {
    city: "Delhi",
    projects: [
        {
            id: 2,
            title: "Settlement Reconciliation Engine",
            challenge: "A payments aggregator in Gurugram starts each day with three records that ought to agree and do not: bank settlement files, gateway logs and its own ledger. Thousands of transactions sit unmatched, and every one of them is cash and audit exposure the finance team cannot close.",
            body: "As the FDE, you bring all three feeds in without dropping a record, write the engine that pairs each transaction across the sources, and publish the outcome through a locked-down API that keeps an audit trail of every call.",
            result: "Target: 1 million transactions reconciled within 10 minutes, with 99.5% accuracy.",
        },
        {
            id: 5,
            title: "Failed Order Recovery Agent",
            challenge: "A Noida-based D2C brand, selling on its own site and on marketplaces, has support staff sorting 300 failed orders a week by hand. Each stuck order is a late parcel and a customer weighing up a competitor, and any large refund still waits for a person to approve it.",
            body: "You expose the order systems to an agent as MCP tools, teach it to work out why an order broke and apply the fix that policy permits, and route big refunds to an approval screen where a human makes the final call.",
            result: "Target: 70% of order exceptions closed within policy.",
        },
        {
            id: 6,
            title: "Multilingual Voice Support Agent",
            challenge: "A fast-growing online retailer runs customer care out of Gurugram and takes 5,000+ calls a day. Most are about order status, returns, routine questions or complaints, and adding headcount for every sale season is not a strategy. Leadership wants a voice agent that handles these calls in several languages.",
            body: "You plan how the voice stack fits together, wire real-time conversation flows into the backend APIs, test the agent for quality and latency, then take it live with monitoring on production traffic.",
            result: "A live voice agent taking real calls, wired to the CRM, covered by automated testing and watched by performance monitoring.",
        },
        {
            id: 13,
            title: "Store Manager Analytics Assistant",
            challenge: "A retail chain headquartered in Delhi has 140 store managers who need numbers every morning, and only three analysts who can write the queries. The queue means stock and staffing calls get made on instinct, while the analysts lose their week to repeat requests.",
            body: "You model a semantic layer over the business data, write a text-to-SQL agent which notices and fixes its own query mistakes, and return every answer as a chart with a short written explanation.",
            result: "Target: answers that are 90%+ accurate, with row-level security so each manager sees only their own stores.",
        },
        {
            id: 15,
            title: "Straight-Through Claims Processing",
            challenge: "At a general insurer with its head office in Gurugram, 40,000 claims land every month as photos, bills and scanned documents. Settlement drags on for 11 days, fraud leakage keeps rising, and each extra day costs the insurer money and policyholder goodwill.",
            body: "You build document AI that takes in each claim and lifts out the details, an agent that tests it against the policy and raises fraud signals, and a workbench where adjusters approve a clean claim in one click.",
            result: "Target: claims settled in 2 days, 60% passing straight through, and 100% of decisions audited.",
        },
        {
            id: 18,
            title: "Citizen Scheme Helpline Assistant",
            challenge: "A state department, working with an NCR systems integrator, runs a helpline where citizens wait 25 minutes for answers on 200+ welfare schemes, asked in five languages. Long holds wear down trust in the service, and none of the department's data may leave its own premises.",
            body: "You build grounded RAG that replies in several languages, open voice and chat channels for citizens, and route the hard cases to an officer, who gets a ready summary of each one, all hosted on-prem.",
            result: "Target: waits below 2 minutes, voice and chat channels in 5 languages, and 95%+ grounded answers.",
        },
    ],
    ideas: [
        {
            tag: "Consulting",
            title: "Regulation Brief Finder",
            challenge: "Consultants at a Gurugram advisory firm spend the first days of every engagement digging through circulars, policy papers and old client decks. That research is billable time nobody wants to pay for twice.",
            body: "A BYOP or AI Co-Lab idea: index the firm's documents, combine keyword and vector search, and have the model answer with a citation to the exact paragraph it used, behind a simple search screen.",
            result: "Aim for answers a partner can verify from the cited source in seconds, so the team stops repeating the same search.",
            uses: "LlamaIndex · Qdrant · Elasticsearch · Claude · Streamlit",
        },
        {
            tag: "Travel & Aviation",
            title: "Flight Disruption Rebooking Agent",
            challenge: "When winter fog delays departures out of Delhi, a travel operator's ops desk rebooks stranded passengers by hand, one booking at a time, while the queue and the complaints grow.",
            body: "Pitch this as your BYOP or an AI Co-Lab build: give an agent the disruption feed and a mock booking system as MCP tools, let it check fare rules and propose rebooking options, and keep a human agent approving each change.",
            result: "Aim for every affected passenger to see a ranked rebooking offer before they reach the counter.",
            uses: "LangGraph · MCP · FastAPI · Redis · Next.js",
        },
        {
            tag: "Automotive",
            title: "Workshop Service Manual Copilot",
            challenge: "Technicians at dealer workshops around Gurugram and Manesar lose time hunting through long service manuals and bulletins, and the carmaker will not let that material leave its own servers.",
            body: "Worth proposing for BYOP or AI Co-Lab: build retrieval over the manuals and bulletins, serve an open model on private infrastructure, and give technicians a chat screen they can use from the bay.",
            result: "Aim for the right repair step, with the manual page cited, without the technician leaving the vehicle.",
            uses: "LlamaIndex · Weaviate · Llama · vLLM · Gradio",
        },
    ],
    text: {
        syllabusNote: "plan on 1+ year in IT and day-to-day coding in Python, Java or Node.js. You need no AI or ML background, since GenAI is taught from first principles. Mostly a Java, JavaScript, C# or Go developer? Start with the optional 4-week Python bridge.",
        mentorsCaption: "Walmart, PayPal, Paytm, Kyndryl: the teams your mentors come from",
        modes: {
            h3: "Two Live Online Batches and Optional Classroom Labs in Noida",
            weekday: {
                title: "Weekday evenings",
                when: "Four evenings a week (Mon-Thu), 8:00-10:30 PM IST, fitted around office hours",
                points: ["Every class 100% live and mentor-led", "1:1 doubt clearing with your mentor", "3-year Flexi Pass for weeks when work gets in the way"],
            },
            weekend: {
                title: "Weekend mornings",
                when: "Saturdays and Sundays, 4-hour sessions at 8:00 AM-12:00 PM IST, weekdays untouched",
                points: ["The same mentors, the same live format", "AI Co-Lab builds alongside AI startups", "BYOP: your own problem, guided by a mentor"],
            },
            visit: {
                when: "Teaching is live online; Noida Sector 3 adds optional classroom lab sessions",
                points: ["Work on projects face to face with mentors, if you choose", "Counselling visits as well; please book a slot first"],
            },
            shared: ["One syllabus, one mentor pool", "Identical projects and certificates", "Flexi Pass valid for 3 years"],
            gap: {
                title: "Unsure the FDE role suits you yet?",
                note: "Spend 10 minutes on an online test and see exactly where your skills fall short of the FDE role.",
            },
        },
        spec: {
            cards: [
                { title: "Track A: Software & SaaS", body: "Copilots built into products, agents for developers, support automation and AI serving many tenants." },
                { title: "Track B: Data & Analytics", body: "Text-to-SQL, chat-style BI, semantic models and agents that work over company data." },
                { title: "Track C: Cloud & Enterprise", body: "Landing zones, modernising legacy estates, and AI kept private or fully air-gapped." },
            ],
            more: [
                "Want to specialise further once the core is done? Cloud and enterprise engineers can add ",
                " from Learnbay; for data careers, there is ",
                ".",
            ],
        },
        cert: {
            lead: "One program, four credentials for your profile:",
            lines: [
                "certification run with the Vishlesan I-Hub Foundation, IIT Patna",
                "the Generative AI Certification, issued once you complete the course",
                "your Azure AI Fundamentals certificate",
                "a certificate for the industry projects you deliver alongside partner AI startups",
            ],
        },
        placement: {
            bullets: [
                "Unlimited referrals, matched to your domain and skill set, across a network of 350+ hiring partners",
                "5+ mock interviews led by industry experts: client simulation, system design and technical rounds, with feedback after each",
                "An ATS-ready resume shaped in the AI Resume Lab, plus a portfolio of deployed work",
                "3 years of access to the Career Desk",
            ],
            statLabels: ["average hike in salary", "say their career moved forward", "companies in the hiring network", "learners trained since 2015"],
            logosCaption: "Our alumni now work across 350+ companies, among them",
        },
        salary: {
            caption: "What forward deployed engineers earn in India: figures by source, 2026 reports",
            measures: ["Average base pay people report themselves, across 28 salaries", "FDEs at entry level", "FDEs in senior roles"],
            note: [
                "Figures from ",
                " (Glassdoor) and ",
                " (TeamLease Digital). They describe the market, not what Learnbay learners earn; your own offer will turn on experience, employer and skills.",
            ],
        },
        rolesTable: {
            caption: "FDE against two adjacent roles: where the day's work actually differs",
            rows: [
                ["Core responsibility", "Get AI running inside a client's systems", "Convince a buyer the product meets the need", "Create AI models and features"],
                ["Day-to-day counterpart", "The client's own teams, in their environment", "The sales team and the buyer", "The in-house product team"],
                ["Production code", "Every day", "Mainly demos and prototypes", "Yes"],
                ["Owns deployment and handover", "Yes", "Seldom", "At times"],
                ["Usual prior role", "Developer, architect or support engineer", "Pre-sales or consulting", "ML or software engineer"],
            ],
        },
        vsTable: {
            caption: "Learnbay's FDE program set against a typical program, per the live course page",
            rows: [
                ["Live class access", "3 years, on the Flexi Pass", "Often 6-12 months"],
                ["How classes run", "Live and interactive, led by mentors", "Recorded sessions, for the most part"],
                ["Specialisation tracks", "Software & SaaS, Data & Analytics, Cloud & Enterprise", "Generic, or none at all"],
                ["Seats per batch", "25", "Large cohorts"],
                ["Project guidance", "A dedicated project mentor", "Generic doubt sessions, if any"],
                ["Project certificates", "Co-issued with leading MNCs and startups", "None issued"],
            ],
        },
        guides: {
            groupTitles: ["Compare before you commit", "Where AI careers are heading", "Skills and portfolio builders"],
            labels: {
                [DELHI_BLOG]: "Delhi NCR FDE Courses: A Comparison",
                [B("best-forward-deployed-engineer-courses-in-india")]: "FDE Courses Across India, Weighed Up",
                [B("best-generative-ai-agentic-ai-courses")]: "GenAI and Agentic AI Courses: Which to Pick",
                [B("best-ai-courses-in-delhi")]: "Top AI Courses in Delhi, Reviewed",
                [B("best-ai-courses-in-india-compared")]: "India's Leading AI Courses Side by Side",
                [B("how-to-choose-best-ai-course-in-india-with-placement")]: "Picking an AI Course That Offers Placement",
                [B("ai-jobs-in-india")]: "India's Best-Paying AI Roles",
                [B("impact-of-ai-on-indias-job-market")]: "AI and the Indian Job Market",
                [B("master-tech-layoffs-survival-skills")]: "Skills That Hold Up Through Tech Layoffs",
                [B("best-domains-for-data-science-and-ai")]: "Strongest Domains for Data Science and AI Careers",
                [B("agentic-ai-projects-that-get-you-hired")]: "Agentic AI Projects Recruiters Notice",
                [B("agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics")]: "Agentic AI: Frameworks, Uses and Ethics",
                [B("top-generative-ai-skills-to-get-hired")]: "GenAI Skills Hiring Managers Want",
                [B("step-by-step-generative-ai-learning-path")]: "A Stepwise GenAI Learning Path",
                [B("generative-ai-complete-guide")]: "Generative AI, Explained",
                [B("top-ai-trends")]: "AI Trends Worth Watching",
                "/datascience/delhi/artificial-intelligence-ai-course-training-delhi": "AI Course for Delhi NCR",
                "/genai-and-agentic-ai-master-program": "GenAI & Agentic AI Master Program",
                "/genai-agentic-ai-program": "Generative and Agentic AI Program",
                "/artificial-intelligence/genai-software-developers": "GenAI & Agentic AI for Developers",
                "/datascience/delhi/data-science-course-training-in-delhi": "Data Science Training in Delhi",
                "/datascience/delhi/machine-learning-course-training-in-delhi": "Machine Learning Training in Delhi",
                "/fullstack/delhi/full-stack-software-developer-course-in-delhi": "Full Stack Development in Delhi",
                "/artificial-intelligence/forward-deployed-engineer-course-in-india": "FDE Training Across India",
                "/artificial-intelligence/forward-deployed-engineer-course-in-bangalore": "FDE Training in Bangalore",
                "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad": "FDE Training in Hyderabad",
                "/artificial-intelligence/forward-deployed-engineer-course-in-pune": "FDE Training in Pune",
                "/artificial-intelligence/forward-deployed-engineer-course-in-chennai": "FDE Training in Chennai",
            },
            moreLeads: ["Related Learnbay AI programs", "Other Learnbay courses in Delhi", "The FDE course in other cities"],
        },
        fee: {
            h2: "FDE Course Fee for Delhi NCR, with Batch Timings",
            sub: "A single published fee, payable through no-cost EMI",
            scholarship: "Strong profiles can earn up to 25% off as a scholarship, after a short review.",
        },
        hero: {
            highlights: ["Since 2015: 35,000+ learners", "129%* avg. salary hike", "400+ live class hours", "80+ projects, mentor-guided"],
            facts: ["No-cost EMI plans", "Placement assistance included"],
        },
        reviewsHead: {
            title: "What Learners Say: 4.7 on Google",
            lede: "Since 2015, 35,000+ learners. Rated independently on Google, Course Report and SwitchUp, and top rated on LinkedIn.",
        },
        schedule: {
            flexi: "Missed a session? The 3-year Flexi Pass puts you back in a later live batch.",
            visitDetail: "Optional lab sessions face to face in Noida Sector 3; teaching happens live online",
        },
        moreProjects: {
            h3: "Other Briefs You Will Find in the Program",
            lead: "Each of these briefs, with its client problem, the build and the target to meet, is set out in the ",
            linkText: "complete set of FDE project briefs",
        },
    },
};
