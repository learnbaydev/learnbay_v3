
/**
 * India FDE page wording pack (client, 7 Dec 2026: "at least 70% uniqueness"). Same course facts as every FDE page;
 * India's voice is national and comparative: one live online cohort for metros, tier-2 towns and remote teams alike,
 * in short, plain sentences. Project clients are fictional and framed for India at large (a pan-India quick-commerce
 * brand, a national bank, a multi-state hospital chain, a state department); every number and target is the
 * brochure's own. The centre card is the Bengaluru head office, for counselling visits.
 */
export const PACK = {
    city: "India",
    moduleBodies: [
        // Induction, 3 days
        "Three days of setup, joined from wherever you live in India. You see what a forward deployed AI engineer is answerable for, plot your own route into the role, refresh LinkedIn for AI and tech recruiters, and learn the tools, workflow and Colab and cloud sandbox every lab runs on.",
        // Module 1, 2 weeks
        "A fortnight with zero code, so business sense comes first. Topics run from tokens and vectors to frontier versus open-weight models, few-shot and self-critique prompting, connectors and fallback branches in no-code tools, and custom GPTs. Labs: a support ticket triage assistant, a document Q&A desk and an opportunity brief.",
        // Module 2, optional, 4 weeks
        "Optional, four weeks, for developers who live in Java, JavaScript, C# or Go. Expect types and collections, classes and Pydantic models, cleaning data with Pandas and NumPy, then pytest, uv or Poetry and asyncio with httpx. The last lab is an async bulk enrichment job.",
        // Module 3, 1.5 months
        "A month and a half on the plumbing behind any client build: rebasing and code review in someone else's repository, schema design and query plans, MongoDB, Redis and Elasticsearch, idempotent and streaming APIs, then OAuth, SSO, queues and retries. The enterprise integration bridge lab pulls it together.",
        // Module 4, 1 month
        "Four weeks on what the client's staff actually click. TypeScript with Zod, React and Next.js server components, role-based screens, streamed chat with citation panels and approval screens, and tests at every layer, from Vitest to Pact and Playwright. One lab is an operations admin dashboard.",
        // Module 5, 1 month
        "A month with the models themselves: pre-training against fine-tuning, GPT, Llama and Claude, serving on vLLM and Ollama, quantisation and GPU sizing, embeddings in FAISS or Qdrant, LoRA and QLoRA, Azure OpenAI endpoints and JSON-schema outputs. One lab writes sales emails; another reads multimodal documents.",
        // Module 6, 1 month
        "Four weeks of retrieval over the files companies really keep: scanned PDFs, forms, slides and tables. You cover OCR and hierarchical chunking, hybrid search with re-ranking, corrective and self-RAG, ACLs and PII tokenisation, then metrics such as MRR and faithfulness. The last lab is a RAG quality audit.",
        // Module 7, 1.5 months
        "Six weeks on systems that plan, act and recover. Compare single and multi-agent designs, build with AutoGen, CrewAI and LangGraph, link tools over MCP, ACP and A2A, run agents on AWS Bedrock, and wire voice agents with barge-in and warm handover. Guardrails and human sign-off stay in view throughout.",
        // Module 8, 1.5 months
        "A month and a half on running AI wherever the client's servers sit, from a public cloud account to an air-gapped rack. Linux and networking, Docker and Kubernetes, Terraform with Argo CD, canary and blue-green releases, vLLM and Ray Serve, eval gates, tracing and cost telemetry. One lab ships a single service to three clouds.",
        // Module 9, 1 month
        "One month on the questions a client's security and risk teams raise before launch. STRIDE threat models, OWASP lists for apps and LLMs, prompt injection and red-teaming, SOC 2 and DPDP mapping, k6 load tests, chaos experiments, SLOs and circuit breakers, and multi-region recovery. Labs close with a restore drill.",
        // Module 10, 2 weeks
        "Two weeks to think like an architect. Estimate token and GPU capacity, pick between reference designs such as enterprise search or embedded copilots, plug into ERP, CRM and identity systems, weigh DPDP and EU AI Act rules, and present C4 diagrams, ADRs and a three-year TCO for review.",
        // Module 11, 1 month
        "Four weeks on the client conversation itself. Map who pays, who champions and who blocks, find the slice worth automating, size and price a pilot, write the SOW, demo within days, handle sceptics, then train the client's team and measure business impact. Labs run from solution brief to handover pack.",
        // Optional DSA, 2 months
        "Optional, for anyone also facing product-company coding rounds. Two months of weekends, held during Term 3, take you through two pointers, sliding windows, heaps, tries, union-find and dynamic programming, with weekly timed drills, low-level design rounds and mock DSA screens reviewed by mentors.",
        // Module 12, 3 weeks
        "Three weeks in the track closest to your next role. Software & SaaS adds developer agents and multi-tenant AI; Data & Analytics adds a modern data stack and a metric anomaly agent; Cloud & Enterprise adds landing zones and air-gapped private RAG. Each track ends in its own track project.",
        // Capstone, 3 weeks
        "Three weeks, one industry brief: insurance claims, clinical notes, a manufacturing control tower, a citizen assistant or a grid outage copilot. You carry it through discovery, design, build, security and launch, then face Demo Day, where business outcome and engineering quality count for 25% of the score each.",
    ],
    projects: [
        {
            id: 1,
            title: "Multi-City Delivery Delay Monitor",
            challenge: "A quick-commerce brand runs 40 stores spread over several Indian cities. Its operations leads hear about late riders from customer complaints, and by then it is too late.",
            body: "Capture every delivery event in a SQL model, push updates through a WebSocket-backed API, and give each city lead a dashboard whose alerts fire while the order is still on the road.",
            result: "Dashboard responses under 200 ms, sustained at 500 requests a second.",
        },
        {
            id: 3,
            title: "Source-Backed Research Briefs",
            challenge: "A policy and strategy consultancy advises clients in many Indian states. Each analyst brief takes two days, and partners send back any claim that has no traceable source.",
            body: "Build a research agent that plans, searches and verifies before it writes. Reports stream out with a citation beside each claim, and every brief is scored for accuracy and for cost.",
            result: "10 minutes to a cited brief, with citation accuracy of 90%+.",
        },
        {
            id: 8,
            title: "Broking Assistant That Survives a Region Failure",
            challenge: "A stock-broking platform with investors in every state lost its assistant at market open when one cloud region went down. The regulator now wants RTO and RPO in writing.",
            body: "Settle the RTO and RPO targets with the business first. Then build failover across regions and prove it under a stopwatch in a DR drill.",
            result: "Back online in 15 minutes, with a game day as proof.",
        },
        {
            id: 14,
            title: "Self-Serve AI Platform for a National Bank",
            challenge: "Twelve teams at a national bank want to ship AI features, but no data may leave the bank's private network.",
            body: "Stand up a self-service platform and serve models inside the bank's walls with private RAG. Then add SSO, per-team quotas and a view of what each team spends.",
            result: "A team goes from nothing to a deployed AI service in under an hour.",
        },
        {
            id: 16,
            title: "Notes Copilot for a Multi-State Hospital Chain",
            challenge: "A chain of 12 hospitals across several states has 1,800 doctors, each losing two hours a day to paperwork. Coding mistakes then get insurance claims rejected.",
            body: "Capture consultations and strip out PHI, draft notes and codes with a fine-tuned model, and hold each draft until a clinician approves it, then write it back through FHIR.",
            result: "Doctors spend 45 minutes a day on notes, rejections for coding errors drop under 2%, and 100% of notes carry a clinician's sign-off.",
        },
        {
            id: 18,
            title: "Five-Language Helpline for State Schemes",
            challenge: "A state government department answers questions on 200+ welfare schemes in five languages. Citizens wait 25 minutes for a reply, and all data has to stay on-prem.",
            body: "Build grounded RAG that works across languages, add voice and chat front doors, and pass complex cases to an officer with a case summary already written.",
            result: "Waits under 2 minutes, 5 languages on both voice and chat, and 95%+ of answers grounded.",
        },
    ],
    ideas: [
        {
            tag: "GST & MSME Finance",
            title: "GST Return Mismatch Finder",
            challenge: "Small businesses and their accountants across India match purchase invoices against GST return data by hand each month, and gaps tend to surface late.",
            body: "Good BYOP material for anyone in finance tech: load invoice and return exports with Pandas, match them in PostgreSQL, and let an agent explain each mismatch and draft a note to the supplier.",
            result: "Aim for a monthly mismatch list an accountant can act on without re-checking every line.",
            uses: "Python · Pandas · PostgreSQL + pgvector · LangGraph · FastAPI · Streamlit",
        },
        {
            tag: "Agritech",
            title: "Crop Advice in Local Languages",
            challenge: "Farmer producer organisations get the same crop, pest and weather questions in many languages, and a handful of agronomists cannot reply to all of them.",
            body: "Pitch it on AI Co-Lab or bring it to BYOP: ground an open model in extension bulletins, run it on Ollama so it suits modest hardware, and pass anything risky to an agronomist.",
            result: "Aim for answers that name the bulletin they came from, and say plainly when no bulletin covers the question.",
            uses: "Llama · Ollama · LlamaIndex · Qdrant · FastAPI · Gradio",
        },
        {
            tag: "Education",
            title: "Board Exam Doubt Solver",
            challenge: "Students in smaller towns preparing for state board exams often have nobody to ask once school is over for the day.",
            body: "An idea for BYOP: index textbooks and past papers, build a tutor that explains each answer step by step, and let teachers flag weak replies for a second look.",
            result: "Aim for explanations tied to a textbook chapter, spot-checked by a teacher before anyone else uses them.",
            uses: "Python · LangChain · Chroma · OpenAI GPT · Streamlit",
        },
    ],
    text: {
        syllabusNote: "To join, you need 1+ year of IT work, and you should code regularly in Python, Java or Node.js. AI or ML experience is not a prerequisite; the GenAI modules start at zero. Developers who code mostly in Java, JavaScript, C# or Go can add an optional 4-week Python bridge.",
        mentorsCaption: "A mentor team with Walmart, PayPal, Paytm and Kyndryl backgrounds",
        modes: {
            h3: "Metro or Tier-2 Town, the Same Live Batches",
            weekday: {
                title: "Weeknight batch",
                when: "8:00-10:30 PM IST, Monday to Thursday, after the workday",
                points: ["100% live; a mentor leads each class", "One-to-one doubt help from mentors", "Fall behind, then rejoin: 3-year Flexi Pass"],
            },
            weekend: {
                title: "Sat-Sun batch",
                when: "8:00 AM-12:00 PM IST, Saturday and Sunday, for heavy work weeks",
                points: ["Identical mentors, identical live format", "Real startup problems via AI Co-Lab", "BYOP: a mentor guides your own build"],
            },
            visit: {
                when: "Teaching is online nationwide; our Bengaluru HQ hosts counselling visits",
                points: ["Sit with a counsellor over fees, EMI and the syllabus", "Call ahead and fix a time to visit"],
            },
            shared: ["One mentor bench, every state", "One project list, one certificate set", "A Flexi Pass that lasts 3 years"],
            gap: {
                title: "Where do your skills stand today?",
                note: "Ten minutes, one online test: find out how far your current skills are from a forward deployed engineer's day job.",
            },
        },
        spec: {
            cards: [
                { title: "Software & SaaS", body: "For product engineers: built-in copilots, code-migration agents, workflow automation, multi-tenant AI ops." },
                { title: "Data & Analytics", body: "For data teams: a modern data stack, text-to-SQL, conversational BI, and agents that keep data quality in check." },
                { title: "Cloud & Enterprise", body: "For platform roles: landing zones, AI-led legacy modernisation, sovereign and air-gapped AI." },
            ],
            more: [
                "Want one area in more depth than this course goes? Learnbay offers ",
                " for cloud and DevOps engineers, and ",
                " for analysts and other data professionals.",
            ],
        },
        cert: {
            lead: "Four certificates, one program. Whichever city or town you study from, you earn the same set:",
            lines: [
                "certification offered jointly with Vishlesan I-Hub Foundation",
                "Generative AI Certification, issued at the end of the course",
                "an Azure AI Fundamentals certificate",
                "certificate for the industry projects you ship with partner AI startups",
            ],
        },
        placement: {
            bullets: [
                "Uncapped referrals into 350+ hiring partners, chosen to fit your domain and skills",
                "5+ expert mock rounds: client simulation, system design, technical; feedback after each",
                "From the AI Resume Lab, an ATS-ready resume beside your deployed-project portfolio",
                "The Career Desk stays on call for a full 3 years",
            ],
            statLabels: ["salary hike on average", "say their career has moved up", "partner companies hiring", "learners taught since 2015"],
            logosCaption: "Alumni employers, from a list of 350+ companies:",
        },
        salary: {
            caption: "FDE pay across India: two sources, three figures (2026 reports)",
            measures: ["Mean base pay from 28 self-reported salaries", "Offers at entry level", "Senior-level FDE roles"],
            note: [
                "As reported by ",
                " (Glassdoor) and ",
                " (TeamLease Digital). Use them as market benchmarks only. They are not Learnbay outcomes, and what you are paid will hinge on experience, employer and skills.",
            ],
        },
        rolesTable: {
            caption: "Three neighbouring roles compared: what sets the FDE apart",
            rows: [
                ["What the job is", "Making AI work in a client's own systems", "Convincing a buyer that the product fits", "Creating AI models and features"],
                ["Spends the day with", "Client teams, on the client's setup", "Sales colleagues and the buyer", "The in-house product team"],
                ["Code that reaches production", "Every day", "Demos and prototypes, mostly", "Yes"],
                ["Go-live and handover", "Owned by the FDE", "Rarely", "Now and then"],
                ["Common route in", "Developer, architect or support engineer", "A pre-sales or consulting background", "An ML or software engineering background"],
            ],
        },
        vsTable: {
            caption: "Learnbay's FDE program versus a typical one, going by the live Learnbay FDE course page",
            rows: [
                ["How long live classes stay open", "Flexi Pass: 3 full years", "Typically 6-12 months"],
                ["Teaching format", "Live, interactive and mentor-led", "Mainly recorded"],
                ["Tracks to specialise in", "Software & SaaS, Data & Analytics, Cloud & Enterprise", "None, or one generic path"],
                ["Learners per batch", "25 seats", "Large cohorts"],
                ["Help on projects", "Your own dedicated project mentor", "Shared doubt sessions, or nothing"],
                ["Certificate for project work", "Yes, with leading MNCs and startups as co-issuers", "Not provided"],
            ],
        },
        guides: {
            groupTitles: ["Before you pick a course", "AI jobs across India", "Skills, tools and portfolio"],
            labels: {
                // guides() rows, with this page's own blog, AI course and AI blog (fde-india.ts: INDIA.blog, aiCity, aiBlog)
                "/blogs/best-forward-deployed-engineer-courses-in-india": "FDE Courses in India: Our Comparison",
                "/blogs/best-generative-ai-agentic-ai-courses": "Comparing GenAI and Agentic AI Courses",
                "/blogs/best-ai-courses-in-india-compared": "How India's AI Courses Stack Up",
                "/blogs/how-to-choose-best-ai-course-in-india-with-placement": "Placement-Backed AI Courses: How to Choose",
                "/blogs/ai-jobs-in-india": "High-Paying AI Roles Across India",
                "/blogs/impact-of-ai-on-indias-job-market": "What AI Means for Jobs in India",
                "/blogs/master-tech-layoffs-survival-skills": "Tech Skills for an Uncertain Job Market",
                "/blogs/best-domains-for-data-science-and-ai": "Which Domains Suit Data Science and AI",
                "/blogs/agentic-ai-projects-that-get-you-hired": "Agentic AI Projects for Your Portfolio",
                "/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics": "A Guide to Agentic AI Frameworks and Ethics",
                "/blogs/top-generative-ai-skills-to-get-hired": "In-Demand Generative AI Skills",
                "/blogs/step-by-step-generative-ai-learning-path": "Learning Generative AI in Stages",
                "/blogs/generative-ai-complete-guide": "Generative AI: A Complete Primer",
                "/blogs/top-ai-trends": "Where AI Is Heading Next",
                "/datascience/bangalore/artificial-intelligence-ai-course-training-bangalore": "Learnbay AI Course, Bengaluru HQ",
                "/genai-and-agentic-ai-master-program": "Master Program: GenAI and Agentic AI",
                "/genai-agentic-ai-program": "Program in Generative and Agentic AI",
                "/artificial-intelligence/genai-software-developers": "GenAI and Agentic AI, Built for Developers",
                // the "FDE course in other cities" row
                "/artificial-intelligence/forward-deployed-engineer-course-in-bangalore": "FDE Training in Bangalore",
                "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad": "FDE Training in Hyderabad",
                "/artificial-intelligence/forward-deployed-engineer-course-in-pune": "FDE Training in Pune",
                "/artificial-intelligence/forward-deployed-engineer-course-in-delhi": "FDE Training in Delhi NCR",
                "/artificial-intelligence/forward-deployed-engineer-course-in-chennai": "FDE Training in Chennai",
                // links fde-india.ts already carries in its own guides block, in case the "more in India" row uses them
                "/artificial-intelligence/forward-deployed-engineer-course": "The Full Forward Deployed AI Engineer Program",
                "/blogs/what-is-a-forward-deployed-engineer": "The FDE Role, Explained",
                "/blogs/forward-deployed-engineer-salary-in-india": "FDE Salaries in India",
                "/blogs/forward-deployed-engineer-roadmap": "Roadmap to Becoming an FDE",
                "/blogs/best-forward-deployed-engineer-courses-in-bangalore": "Bangalore's FDE Courses Compared",
                "/blogs/best-forward-deployed-engineer-courses-in-hyderabad": "Hyderabad's FDE Courses Compared",
                "/blogs/best-forward-deployed-engineer-courses-in-pune": "Pune's FDE Courses Compared",
                "/blogs/best-forward-deployed-engineer-courses-in-delhi": "Delhi NCR's FDE Courses Compared",
                "/blogs/best-forward-deployed-engineer-courses-in-chennai": "Chennai's FDE Courses Compared",
                "/ai-engineering-master-program": "AI Engineering Master Program",
            },
            moreLeads: ["Related programs at Learnbay", "More for learners across India", "FDE training by city"],
        },
        fee: {
            h2: "FDE Course Fee for India, With EMI and Batch Options",
            sub: "The same fee in every state, with no-cost EMI",
            scholarship: "Scholarships of up to 25% follow a quick look at your profile.",
        },
        hero: {
            highlights: ["Since 2015: 35,000+ learners", "Average salary hike of 129%*", "400+ hours, all of them live", "80+ projects, guided by mentors"],
            facts: ["Pay by no-cost EMI", "Referrals and placement help"],
        },
        reviewsHead: {
            title: "Google Rating 4.7: Reviews From Learnbay Learners",
            lede: "Learnbay has taught 35,000+ learners since 2015. Google, SwitchUp and Course Report carry independent ratings, and LinkedIn lists us as top rated.",
        },
        schedule: {
            flexi: "Lost a week to work? Pick up from a later live batch; the Flexi Pass runs 3 years.",
            visitDetail: "Meet a counsellor in Bengaluru, Hyderabad, Pune, Delhi NCR or Chennai; every class is online, with optional classroom labs in each city",
        },
        moreProjects: {
            h3: "Also in the Program: Further Client Briefs",
            lead: "To see each brief's client situation, what you build and the bar you must clear, open the ",
            linkText: "full catalogue of FDE project briefs",
        },
    },
};
