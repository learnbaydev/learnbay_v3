
/**
 * Hyderabad FDE page wording pack (client, 7 Dec 2026: "at least 70% uniqueness"). Same course facts as every FDE
 * page; the voice here is outcome-first (result, then how), with the process language of GCC and shared-services
 * teams: SLA, audit trail, compliance, handover. Project scenarios are set in Hyderabad's market (GCCs in HITEC City,
 * Gachibowli and the Financial District; Genome Valley life sciences; BFSI and capital markets back offices). No real
 * company is named as a client. Classes are live online, with optional classroom labs at HITEC City (8 Dec 2026); the KPHB centre takes counselling visits.
 */
export const PACK = {
    city: "Hyderabad",
    projects: [
        {
            id: 0,
            title: "Shared-Services Invoice Approval Desk",
            challenge: "The finance shared-services centre that a global SaaS business runs out of the Financial District handles 2,500 supplier invoices every month. Sign-off drags on for four days, and now and then one bill gets paid twice.",
            body: "Pull the fields out of each invoice and check them against the matching purchase order, put approvals behind role-based access with an audit trail, and let nothing move to payment until automated tests pass.",
            result: "Target: invoices approved in under a day, with extraction accuracy at 95%+.",
        },
        {
            id: 4,
            title: "Entitlement-Aware Banking Copilot",
            challenge: "A bank's capability centre in HITEC City serves four business units through a single AI assistant. Compliance sets one condition: no document and no customer PII may ever reach a unit that is not entitled to see it.",
            body: "Build hybrid search that filters every result by the user's entitlements, redact customer PII ahead of each model call, and walk the build through the bank's InfoSec review with a full query log as the audit trail.",
            result: "Pass mark: 200 access tests run, zero data leaked between units.",
        },
        {
            id: 8,
            title: "Market-Hours Failover and DR",
            challenge: "A stock-broking firm runs its trader-facing assistant from a capital markets back office in Gachibowli. One regional cloud outage knocked it offline just as the market opened, and the regulator now wants documented RTO and RPO figures.",
            body: "Settle recovery objectives with the business owners, set up failover across more than one region, and run a timed disaster recovery drill so the numbers become evidence rather than a promise.",
            result: "Service restored within 15 minutes, demonstrated in a game day.",
        },
        {
            id: 11,
            title: "HR Shared-Services Pilot",
            challenge: "In a role-play, the CHRO of an HR shared-services centre turns up with a loosely worded brief, an IT team that doubts the whole idea and only a two-week window for the pilot.",
            body: "Interview each stakeholder, turn what you hear into a statement of work, put a working prototype on screen within 48 hours, and finish with a handover pack of runbooks and agreed SLAs for the team that will run it.",
            result: "Outcome: a signed SOW, a prototype running live and a handover the client can take over on day one.",
        },
        {
            id: 13,
            title: "Store Manager Analytics Assistant",
            challenge: "A retail chain runs its analytics hub from a GCC in HITEC City. Its 140 store managers each want answers every day, yet only three analysts write the queries.",
            body: "Model a semantic layer on the sales tables, let a text-to-SQL agent draft each query, test it and repair its own errors, then return a chart plus a short written readout.",
            result: "Accuracy of 90%+ on answers, with row-level security applied to every query.",
        },
        {
            id: 16,
            title: "Doctor Notes and Coding Assistant",
            challenge: "Across a 12-hospital network whose health-IT team sits in Hyderabad, 1,800 doctors spend two hours a day writing notes, and coding mistakes lead insurers to reject claims.",
            body: "Record each consultation and strip PHI out first, fine-tune models that draft the note and its medical codes, then route every draft to a clinician for review before it is written back over FHIR.",
            result: "Paperwork cut to 45 minutes a day, coding rejections below 2%, and 100% of notes approved by a clinician.",
        },
    ],
    ideas: [
        {
            tag: "Pharma Regulatory",
            title: "Submission Dossier Gap Checker",
            challenge: "Picture a regulatory affairs team at a Genome Valley drug maker assembling a submission from hundreds of source documents, where one missing section can send the whole filing back.",
            body: "A BYOP idea: a retrieval pipeline that reads draft dossier sections, compares them with the submission checklist and flags each gap, citing the page it came from, for a reviewer to confirm.",
            result: "Aim for every flagged gap traced to a source page, with a human sign-off before anything is filed.",
            uses: "Python · LlamaIndex · Qdrant · Claude · FastAPI · Streamlit",
        },
        {
            tag: "Clinical Trial Operations",
            title: "Trial Site Protocol Assistant",
            challenge: "Clinical operations staff field the same questions from trial sites again and again: visit windows, dosing rules, what counts as a deviation. Every reply has to match the approved protocol version.",
            body: "Fits BYOP, or take it to AI Co-Lab: an agent that answers only from the current approved protocol, records each question and reply for the audit trail, and hands anything unclear to a study manager.",
            result: "Aim for answers grounded in the approved protocol, plus a complete query log a quality reviewer could inspect.",
            uses: "LangGraph · Azure OpenAI · PostgreSQL + pgvector · FastAPI · Next.js",
        },
        {
            tag: "GCC IT Service Desk",
            title: "Service Desk Triage Agent",
            challenge: "Inside a large GCC, the internal IT service desk works through a long ticket queue, and tickets sent to the wrong resolver group breach their SLA before anyone useful sees them.",
            body: "A project to pitch for BYOP: classify and route each ticket, suggest a fix from past resolutions and draft the reply, with an engineer approving before any ticket is closed.",
            result: "Aim for routing that keeps tickets within SLA on your test set, with every automated step approved and logged.",
            uses: "Python · LangChain · Elasticsearch · Ollama · Docker · Gradio",
        },
    ],
    text: {
        syllabusNote: "you will need 1+ year in an IT role and regular hands-on work in Python, Java or Node.js. An AI or ML background is optional; the GenAI layer is built up from the basics. For Java, JavaScript, C# and Go engineers, an optional Python bridge of 4 weeks closes that gap.",
        mentorsCaption: "Mentor bench from Walmart, PayPal, Paytm and Kyndryl",
        modes: {
            h3: "Two Live Online Batches, With Optional Classroom Labs",
            weekday: {
                title: "Weekday evening batch",
                when: "Monday to Thursday nights, 8:00 PM till 10:30 PM IST, once the workday ends",
                points: ["100% live sessions, each led by a mentor", "1:1 doubt clearing with your mentor", "3-year Flexi Pass as your catch-up cover"],
            },
            weekend: {
                title: "Weekend morning batch",
                when: "Saturday and Sunday mornings, 8:00 AM to 12:00 noon IST, when weekdays run long",
                points: ["Same mentors, same live format", "AI Co-Lab builds with AI startups", "BYOP: your own idea, reviewed by a mentor"],
            },
            visit: {
                when: "Classes run live online; optional lab sessions at HITEC City, counselling at KPHB",
                points: ["Project sessions face to face with mentors, if you want them", "Counselling visits at KPHB: call ahead to fix your slot"],
            },
            shared: ["One syllabus, one mentor pool", "Identical projects and certificates", "3-year Flexi Pass on both"],
            gap: {
                title: "Want a readiness check first?",
                note: "A 10-minute test online shows how far your skills are from what FDE work demands.",
            },
        },
        spec: {
            cards: [
                { title: "Software & SaaS", body: "Product copilots for SaaS, developer-facing agents, helpdesk automation and tenant-isolated AI." },
                { title: "Data & Analytics", body: "Text-to-SQL agents, BI you can query in plain English, a governed semantic layer and data agents." },
                { title: "Cloud & Enterprise", body: "Cloud landing zones, modernising legacy estates, and private or air-gapped AI for regulated clients." },
            ],
            more: ["For a deeper single track, Learnbay also offers ", " for cloud and enterprise roles, and ", " if your work sits in data."],
        },
        cert: {
            lead: "The outcome on paper: four certificates from a single program.",
            lines: [
                "certification issued with Vishlesan I-Hub Foundation, IIT Patna",
                "Generative AI Certification, earned when you finish the program",
                "Azure AI Fundamentals certificate, issued by Microsoft",
                "project certificate for industry builds delivered alongside partner AI startups",
            ],
        },
        placement: {
            bullets: [
                "Unlimited referrals into 350+ hiring partners, routed by your domain and skill set",
                "5+ mock interviews led by industry experts (technical, system design, client simulation), feedback on every round",
                "Resume reworked for ATS screening in the AI Resume Lab, deployed projects attached",
                "Career Desk on call for 3 years",
            ],
            statLabels: ["average salary hike reported", "say their career moved forward", "companies in the hiring network", "learners trained since 2015"],
            logosCaption: "Our alumni's employers span 350+ companies, such as",
        },
        salary: {
            caption: "FDE pay in India by source, from 2026 reports",
            measures: ["Average base pay people reported themselves (28 salaries)", "FDEs at entry level", "Senior forward deployed roles"],
            note: [
                "Figures from ",
                " (Glassdoor) and ",
                " (TeamLease Digital). Read them as market benchmarks rather than Learnbay results; any offer you get depends on your experience, employer and skill set.",
            ],
        },
        rolesTable: {
            caption: "FDE, Solutions Engineer and AI Engineer, compared side by side",
            rows: [
                ["Core remit", "Get AI working inside the client's own systems", "Prove the product fits what a buyer needs", "Build AI models and product features"],
                ["Day-to-day counterpart", "Client teams, in their environment", "The buyer, alongside sales", "The internal product team"],
                ["Production code", "Yes, daily", "Mainly demos and prototypes", "Yes"],
                ["Owns deployment and handover", "Yes", "Rarely", "Sometimes"],
                ["Usual entry route", "Developer, architect or support engineer", "Pre-sales or consulting", "ML or software engineering"],
            ],
        },
        vsTable: {
            caption: "Learnbay FDE vs a typical program, from the live Learnbay course page",
            rows: [
                ["Live class access", "3 years, through the Flexi Pass", "Often 6-12 months"],
                ["How classes run", "Live, interactive and mentor-led", "Recorded sessions, mostly"],
                ["Specialisation tracks", "Software & SaaS, Data & Analytics, Cloud & Enterprise", "None, or generic"],
                ["Seats per batch", "25", "Large cohorts"],
                ["Project guidance", "A dedicated project mentor", "General doubt clearing, if any"],
                ["Project certification", "Co-issued with leading MNCs and startups", "None issued"],
            ],
        },
        guides: {
            groupTitles: ["Pick your course", "AI jobs and careers", "Build skills and a portfolio"],
            labels: {
                "/blogs/best-forward-deployed-engineer-courses-in-hyderabad": "Hyderabad FDE Courses Compared",
                "/blogs/best-forward-deployed-engineer-courses-in-india": "India's FDE Courses, Side by Side",
                "/blogs/best-generative-ai-agentic-ai-courses": "GenAI and Agentic AI Courses: A Comparison",
                "/blogs/best-ai-courses-in-india-compared": "Top AI Courses in India, Reviewed",
                "/blogs/how-to-choose-best-ai-course-in-india-with-placement": "Choosing an AI Course with Placement Support",
                "/blogs/ai-jobs-in-india": "Well-Paid AI Jobs in India",
                "/blogs/impact-of-ai-on-indias-job-market": "AI and the Indian Job Market",
                "/blogs/master-tech-layoffs-survival-skills": "Skills That Hold Up Through Tech Layoffs",
                "/blogs/best-domains-for-data-science-and-ai": "Top Domains for Data Science and AI",
                "/blogs/agentic-ai-projects-that-get-you-hired": "Agentic AI Projects Recruiters Notice",
                "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics": "Agentic AI: Frameworks, Use Cases, Ethics",
                "/blogs/top-generative-ai-skills-to-get-hired": "GenAI Skills Employers Hire For",
                "/blogs/step-by-step-generative-ai-learning-path": "A Step-by-Step GenAI Learning Path",
                "/blogs/generative-ai-complete-guide": "Generative AI, Explained",
                "/blogs/top-ai-trends": "AI Trends to Watch",
                "/datascience/hyderabad/artificial-intelligence-ai-course-training-hyderabad": "Learnbay AI Course, Hyderabad",
                "/genai-and-agentic-ai-master-program": "Master Program in GenAI and Agentic AI",
                "/genai-agentic-ai-program": "Generative AI and Agentic AI Program",
                "/artificial-intelligence/genai-software-developers": "GenAI and Agentic AI for Developers",
                "/datascience/hyderabad/data-science-course-training-in-hyderabad": "Data Science Course, Hyderabad",
                "/datascience/hyderabad/machine-learning-course-training-in-hyderabad": "Machine Learning Course, Hyderabad",
                "/fullstack/hyderabad/full-stack-software-developer-course-in-hyderabad": "Full Stack Developer Course, Hyderabad",
                "/artificial-intelligence/forward-deployed-engineer-course-in-india": "All-India FDE Course",
                "/artificial-intelligence/forward-deployed-engineer-course-in-bangalore": "FDE Course, Bangalore",
                "/artificial-intelligence/forward-deployed-engineer-course-in-pune": "FDE Course, Pune",
                "/artificial-intelligence/forward-deployed-engineer-course-in-delhi": "FDE Course, Delhi",
                "/artificial-intelligence/forward-deployed-engineer-course-in-chennai": "FDE Course, Chennai",
            },
            moreLeads: ["More Learnbay AI programs", "Other Learnbay courses in Hyderabad", "FDE pages for other cities"],
        },
        fee: {
            h2: "Hyderabad FDE Course: Fee, EMI and Batches",
            sub: "A single published fee, payable on no-cost EMI",
            scholarship: "Your profile review decides the scholarship: up to 25% of the fee.",
        },
        hero: {
            highlights: ["35,000+ learners trained since 2015", "129%* average hike reported", "400+ live teaching hours", "80+ guided projects to ship"],
            facts: ["No-cost EMI plans", "Referral-led placement support"],
        },
        reviewsHead: {
            title: "Rated 4.7 on Google: What Learners Say",
            lede: "35,000+ learners have come through Learnbay since 2015. Google, Course Report and SwitchUp carry independent ratings, and on LinkedIn we are top rated.",
        },
        schedule: {
            flexi: "Lost a class to a release night? The 3-year Flexi Pass moves you into a later live batch.",
            visitDetail: "Optional project sessions in person at the HITEC City lab; the classes themselves run live online",
        },
        moreProjects: {
            h3: "The Other Briefs in the Program",
            lead: "Every brief, with its challenge, build and acceptance target, sits in the ",
            linkText: "complete set of FDE projects",
        },
    },
};
