import { ASSET } from "@/v3/lib/asset";

const CDN = "https://d32and0ii3b8oy.cloudfront.net";

export const fdeProgram = {
    slug: "artificial-intelligence/forward-deployed-engineer-course",
    interest: "Generative AI",
    meta: {
        /* FDE ranking plan (client, 4 Dec 2026: "rank on top for forward deployed engineer course ... and in india"): this
           page owns "forward deployed engineer course", "fde course", "fde course online", "with placement",
           "certification", "syllabus" and "bootcamp". "... in India" moved to the India page (client, 7 Dec 2026: "India
           page owns 'in India'"); "best ... courses" belongs to the India blog, cities to the city pages. */
        title: "Forward Deployed Engineer Course | FDE Course Online",
        description: "Learnbay's Forward Deployed Engineer (FDE) course: 12 months of live online training in GenAI, RAG and agentic AI, IIT Patna, IBM and Microsoft certification and placement support.",
        canonical: "https://www.learnbay.co/artificial-intelligence/forward-deployed-engineer-course",
        ogImage: `${CDN}/adlearnbay/og-twitter-Learnbay_logo.webp`,
    },
    breadcrumb: [
        { label: "Home", href: "/" },
        { label: "Programs", href: "/#programs" },
        { label: "Forward Deployed Engineer Course", href: "/artificial-intelligence/forward-deployed-engineer-course" },
    ],
    hero: {
        h1: "Forward Deployed Engineer Course for Working Professionals",
        tagline: "Integrated with AI Co-Lab Experience and BYOP",
        points: ["Live Project-Led FDE Course with Advanced AI Capabilities", "Scope, Build and Deploy AI Inside Client Systems"],
        certLabel: "Earn Industry-Ready Certification from",
        certLogos: [
            // IIT Patna added on the client's word (4 Dec 2026: "Add IIT Patna to all FDE Course Page and City Pages"), the same
            // mark the FDE city pages use; then the live hero's Microsoft + IBM marks (served locally in colour)
            { src: `${ASSET}/images/figma/partner-iit-patna.webp`, alt: "IIT Patna", width: 235, height: 68 },
            { src: `${ASSET}/images/figma/partner-microsoft.webp`, alt: "Microsoft", width: 306, height: 68 },
            { src: `${ASSET}/images/figma/partner-ibm.webp`, alt: "IBM", width: 181, height: 68 },
        ],
        /* duration: live FAQ ("12-month") and live Course schema (P12M); eligibility: live FAQ ("at least
           1 year of work experience in the IT industry"); fee and EMI: live fee card */
        facts: [
            { label: "Duration", value: "12 months" },
            { label: "Training format", value: "Live Online / Hybrid" },
            { label: "Eligibility", value: "1+ years of IT experience" },
            { label: "Program fee", value: "₹ 1,59,000 + 18% GST" },
            { label: "Payment", value: "No Cost EMI Available" },
            { label: "Certification", value: "IIT Patna, Microsoft and IBM" },
        ],
    },
    alumni: {
        h2Before: "Alumni in ",
        h2Number: "350+",
        h2After: " Companies, You're Next!",
        cta: "Get personalized career report →",
        // same 12 logos as the live FDE marquee
        logos: [
            ["micro_ss1", "Microsoft"], ["amaz-a", "Amazon"], ["meta-1", "Meta"], ["brillo-1", "Brillio"], ["frac-1", "Fractal"], ["genp-1", "Genpact"],
            ["razorpa", "Razorpay"], ["ey-1", "EY"], ["brid-2", "Bridgei2i"], ["ola-2", "Ola"], ["mu-2", "Mu Sigma"], ["well-1", "Wells Fargo"],
        ].map(([f, alt]) => ({ src: `${CDN}/web/s3_main/new-UI/${f}.webp`, alt, width: 160, height: 48 })),
    },
    overview: {
        h3: "From Learning to Placement",
        sub: "We've got you covered",
        stats: [
            { value: "400+ Hours", label: "of Live Instructor-Led Classes" },
            { value: "80+ Guided", label: "Skill focused Hands-On Projects", body: "Solve real client problems end to end - discovery, build, deployment and handover" },
            { value: "3 Years", label: "Flexible Subscription", body: "Learn at your pace with unlimited access." },
            { value: "1-on-1", label: "Personalized Support", body: "Doubt Clearing with Mentors, get help whenever needed." },
        ],
        h4: "From Day One to Dream Role - We’re with you",
        cards: [
            { kicker: "Top companies", title: "Alumni working in 350+ Companies", body: "Set your preferences and unlock access to top tech and product-based companies hiring across domains." },
            { kicker: "Project support", title: "Get a dedicated mentor", body: "Work 1-on-1 with an experienced project mentor who will guide you through real-world scenarios, help debug challenges, and ensure your projects are industry-ready." },
            { kicker: "Advanced AI", title: "Build with LangChain, LangGraph, RAG & MCP", body: "Work hands-on with the AI frameworks used in real enterprise deployments today" },
            { kicker: "AI Co-lab", title: "Build Startup-Driven Projects", body: "Unlike case studies, you’ll solve actual startup problems in GenAI & Agentic AI - impacting real products and users. Endorsed by startup collaborators." },
        ],
    },
    /* the role in one answer (FDE ranking plan, 4 Dec 2026), worded for this page only; the market fact is Indeed
       data as reported by Analytics India Magazine (read 3 Dec 2026, the same source the FDE city pages cite) */
    answer: {
        tag: "The role this course trains you for",
        h2: "What Is a Forward Deployed Engineer?",
        lead: "A forward deployed engineer (FDE) is a software engineer who works side by side with a customer to get an AI or software product running inside that customer's business. The FDE learns the real problem, builds against the client's own data and systems, takes it to production and hands it over to their team.",
        points: [
            { title: "Scope it with the client", body: "Run discovery, map the client's data and workflows, and agree what success means before any code is written." },
            { title: "Build and ship in their stack", body: "Wire LLMs, RAG and agents into the client's APIs, databases and cloud, then go live with security, evals and monitoring." },
            { title: "Hand over and own the outcome", body: "Document the system, train the client's people and keep improving it after go-live until it runs on its own." },
        ],
        source: {
            text: "Demand in India: forward deployed engineer job postings grew nearly 19x from June 2025 to June 2026, according to Indeed data reported by",
            label: "Analytics India Magazine",
            href: "https://analyticsindiamag.com/ai-news/forward-deployed-engineer-job-postings-in-india-grew-nearly-19x-in-a-year-report",
        },
        more: { label: "Read the full guide: what an FDE does", href: "/blogs/what-is-a-forward-deployed-engineer" },
    },
    why: {
        h2: "Why choose Learnbay?",
        items: [
            {
                title: "Training mode",
                body: "You can choose from two flexible training modes to suit your needs and preferences:",
                list: ["100% Live online classes", "Hybrid * projects"],
                note: "*Important Note: Hybrid mode allows learners to benefit from both flexible, remote learning and direct, face-to-face interaction.",
            },
            { title: "Project-Based Learning", body: "Gain hands-on experience with real-world projects, preparing you to tackle industry challenges confidently.", extra: "Real projects · Real experiences" },
            { title: "Get Certified in Generative AI", body: "Hands-on exposure to industry-relevant projects using IBM Watsonx and leading Generative AI tools", extra: "Get project Certification from: IBM" },
            { title: "Reach your career goals", body: "Advance your career with our effective Placement Support." },
        ],
    },
    placement: {
        h2Before: "FDE Course with ",
        h2Key: "Placement Support",
        cards: [
            { title: "Placement Support", body: "Unlock access to job opportunities, with personalized support to enhance interview readiness and optimize professional profile.", icon: "briefcase" },
            { title: "Mock Interviews", body: "Sharpen interview skills with tailored mock sessions that simulate real-world scenarios, giving the experience to excel in job interviews.", icon: "interview" },
            { title: "Resume BuildUp", body: "Craft a compelling resume with expert guidance, ensuring your profile stands out in a competitive job market.", icon: "resume" },
            { title: "Interview Calls", body: "Maximize chances of landing the perfect job with interview opportunities, backed by continuous support and feedback.", icon: "calls" },
        ],
    },
    stories: { h2: "Real Stories, Real Success", sub: "Discover what our learners say about us", ratingsH3: "Courses Top Rated in:" },
    mentors: {
        h2: "Meet Our Mentors",
        sub: "Guiding You Every Step of the Way Towards Professional Excellence",
        /* the live FDE page lists the same seven Learnbay-wide mentors (same names and photo files) as the
           GenAI page; the v9 template renders mentorsLive from content/people.ts */
        people: [
            { name: "Disha Jindgar", photo: `${CDN}/web/s3_main/mentor-icon-sec.webp`, company: { src: `${CDN}/web/s3_main/learnbayMain/walmart.webp`, alt: "Walmart", width: 100, height: 25 } },
            { name: "Disha M.", photo: `${CDN}/web/s3_main/mentor-sec-min.webp` },
            { name: "Tammanna V.", photo: `${CDN}/web/s3_main/secmentor1.webp`, company: { src: `${CDN}/web/s3_main/learnbayMain/walmart.webp`, alt: "Walmart", width: 100, height: 25 } },
            { name: "Mohit S.", photo: `${CDN}/web/s3_main/learnbayMain/mentor-desktop.webp`, company: { src: `${CDN}/web/s3_main/learnbayMain/kryndal.webp`, alt: "Kyndryl", width: 100, height: 25 } },
            { name: "Pulkit Jain", photo: `${CDN}/web/s3_main/learnbayMain/puulkit.webp`, company: { src: `${CDN}/web/s3_main/learnbayMain/paypal.webp`, alt: "PayPal", width: 100, height: 25 } },
            { name: "Tripti Jain", photo: `${CDN}/web/s3_main/learnbayMain/tripti.webp`, company: { src: `${CDN}/web/s3_main/learnbayMain/paytm.webp`, alt: "Paytm", width: 100, height: 25 } },
            { name: "Ankur K.", photo: `${CDN}/web/s3_main/learnbayMain/AnkurK.webp`, company: { src: `${CDN}/web/s3_main/learnbayMain/walmart.webp`, alt: "Walmart", width: 100, height: 25 } },
        ],
    },
    projects: {
        h2: "Industry Projects (Electives)",
        sub: "Work on live capstone projects",
        note: "(Pick Any - two)",
        items: [
            {
                "rank": "#1",
                "title": "Enterprise Knowledge Copilot",
                "description": "A grounded assistant that answers policy and process questions from internal documents. LangChain handles retrieval and a vector database powers search, with every answer carrying its source",
                "duration": "8 hours",
                "icon": "https://d32and0ii3b8oy.cloudfront.net/web/s3_main/Course-home/project-61.webp"
            },
            {
                "rank": "#2",
                "title": "Client Data Agent for operations teams",
                "description": "An agent that answers business questions by querying a live database and returning charts. LangGraph runs the reasoning loop, with validation and safety limits on every generated query",
                "duration": "8 hours",
                "icon": "https://d32and0ii3b8oy.cloudfront.net/web/s3_main/Course-home/project-21.webp"
            },
            {
                "rank": "#3",
                "title": "AI Deployment Observability Dashboard",
                "description": "Track quality, latency and token cost for a live AI system in real time. The dashboard surfaces drift, failed responses and per-team spend, enabling tighter cost control",
                "duration": "8 hours",
                "icon": "https://d32and0ii3b8oy.cloudfront.net/web/s3_main/Course-home/project-31.webp"
            },
            {
                "rank": "#4",
                "title": "Support Automation Agent with human approval",
                "description": "Triage incoming tickets, draft replies and act across connected systems. LangGraph runs the workflow and every action passes an approval gate before it reaches the customer",
                "duration": "8 hours",
                "icon": "https://d32and0ii3b8oy.cloudfront.net/web/s3_main/Course-home/project-61.webp"
            }
        ],
    },
    comparison: {
        h2: "Learnbay Vs Others", // client, 9 Dec 2026: "Make it learnbay versus others"
        columns: ["Feature", "MasterTrack Certification", "Other Program"],
        rows: [
            { feature: "Access to Live Classes", ours: "3-Year Flexi Pass", others: "Usually Limited (6-12 months)" },
            { feature: "Class Type", ours: "Live, Mentor-Led, Interactive", others: "Mostly Recorded Sessions" },
            { feature: "Domain Specializations", ours: "BFSI, Healthcare, Supply Chain, Manufacturing, HR, Project Management", others: "No domain specification, Courses are Limited or Generalized" },
            { feature: "Project Certificates", ours: "Issued by Learnbay and leading MNCs & unicorn startups", others: "No project certificate" },
            { feature: "Learning Mode", ours: "Hybrid (Online + Classroom Project Sessions)", others: "Primarily Online with larger number of student" },
            { feature: "Project Mentorship", ours: "Dedicated Project Mentor", others: "General Doubt Sessions or Not at all" },
        ],
    },
    syllabus: {
        h2: "Forward Deployed Engineer Course Syllabus",
        sub: "Curriculum is specifically engineered to meet the expectations of leading tech companies",
        prerequisite: "Course Prerequisites: You should have knowledge of Python, Machine Learning, & Deep Learning.",
        /* 16 live entries: Induction, Modules 1-13, Capstone & Interview Readiness, DSA (Optional) */
        modules: [
            {
                "title": "Induction & Orientation",
                "duration": "3 Days",
                "subtitle": "Forward Deployed AI Engineer Program",
                "chapters": [
                    {
                        "title": "Induction + Orientation",
                        "topics": [
                            "Overview Of Forward-Deployed AI Engineer Role.",
                            "Career Path Mapping For A Forward-Deployed AI Engineer.",
                            "LinkedIn Profile Optimization For AI & Tech Hiring.",
                            "Using Python Colab And Cloud Sandbox For Labs.",
                            "Learning Workflow, Tools, And Program Onboarding."
                        ]
                    }
                ]
            },
            {
                "title": "Module 1 - Gen AI Foundation (No Code)",
                "duration": "2 Weeks",
                "subtitle": "GenAI Foundation - No Code",
                "chapters": [
                    {
                        "title": "Tokens, Embeddings, And Context",
                        "topics": [
                            "How text becomes tokens and vectors.",
                            "Context window limits and truncation effects.",
                            "Temperature, top-p, and output variation."
                        ]
                    },
                    {
                        "title": "Model Families And Capabilities",
                        "topics": [
                            "Frontier, open-weight, and small models.",
                            "Reasoning models and tool-using models.",
                            "Multimodal input: text, image, audio, documents."
                        ]
                    },
                    {
                        "title": "Limitations And Failure Modes",
                        "topics": [
                            "Hallucination versus ungrounded output.",
                            "Cost, latency, and quality trade-offs.",
                            "Where deterministic software still wins."
                        ]
                    },
                    {
                        "title": "Prompt Anatomy",
                        "topics": [
                            "Role, context, task, and constraints.",
                            "Output format contracts and worked examples.",
                            "Few-shot patterns for consistent responses."
                        ]
                    },
                    {
                        "title": "Reasoning And Refinement",
                        "topics": [
                            "Chain-of-thought and task decomposition.",
                            "Self-critique and iterative prompt tuning.",
                            "Debugging prompts when output drifts."
                        ]
                    },
                    {
                        "title": "Workflow Automation Tools",
                        "topics": [
                            "Triggers, actions, and connector basics.",
                            "Human-in-the-loop approval steps.",
                            "Error branches and fallback handling."
                        ]
                    },
                    {
                        "title": "Assistants And Custom Agents",
                        "topics": [
                            "Building document-grounded knowledge assistants.",
                            "Configuring custom GPTs and assistant tools.",
                            "Limits of no-code and migration signals."
                        ]
                    },
                    {
                        "title": "AI Use-Case Scoping",
                        "topics": [
                            "Use-Case Canvas: user, task, data, and success metric.",
                            "Volume, repeatability, and error tolerance.",
                            "Classifying the problem type correctly.",
                            "Data readiness and access assessment.",
                            "Simple ROI and effort estimation.",
                            "Responsible AI, PII, and disclosure basics."
                        ]
                    },
                    {
                        "title": "Projects",
                        "topics": [
                            "Support Ticket Triage Assistant - classify incoming tickets, route them by priority, and draft first-response replies without writing code.",
                            "Document Q&A Knowledge Desk - build a grounded assistant over a policy document set that answers employee questions with source references.",
                            "AI Opportunity Assessment Brief - scope a real business process into a costed AI solution brief with measurable success criteria."
                        ]
                    }
                ]
            },
            {
                "title": "Module 2 - Python for AI",
                "duration": "1.5 Months",
                "subtitle": "Python for AI",
                "chapters": [
                    {
                        "title": "Variables And Data Types",
                        "topics": [
                            "Numeric types: int, float, complex.",
                            "Text handling using str and string methods.",
                            "Collections: list, tuple, set, dict.",
                            "Mutable vs immutable data behavior."
                        ]
                    },
                    {
                        "title": "Control Flow And Loops",
                        "topics": [
                            "Conditional logic using if, elif, else.",
                            "Iteration using for and while loops.",
                            "Sequence traversal with range(), enumerate(), zip().",
                            "Flow control using break and continue."
                        ]
                    },
                    {
                        "title": "Functions",
                        "topics": [
                            "Reusable logic blocks using def and return.",
                            "Positional, keyword, and default arguments.",
                            "Anonymous functions with Lambda.",
                            "Scope, closures, and return values."
                        ]
                    },
                    {
                        "title": "File Handling",
                        "topics": [
                            "Reading and writing files using open().",
                            "Handling text, CSV, and JSON files.",
                            "Working with file paths using os and pathlib."
                        ]
                    },
                    {
                        "title": "Regex",
                        "topics": [
                            "Pattern matching using re.search(), re.findall(), re.sub().",
                            "Cleaning and extracting text from logs.",
                            "Using regex tokens: \\d, \\w, +, *, groups."
                        ]
                    },
                    {
                        "title": "Exceptional Handling",
                        "topics": [
                            "Custom exceptions using try, except, finally.",
                            "Common exceptions in data pipelines.",
                            "Preventing pipeline failures in production code."
                        ]
                    },
                    {
                        "title": "OOP’s",
                        "topics": [
                            "Creating classes and objects using __init__.",
                            "Instance variables vs class variables.",
                            "Inheritance and method overriding.",
                            "Dataclasses for structured records."
                        ]
                    },
                    {
                        "title": "NumPy",
                        "topics": [
                            "Creating arrays using array, arange, linspace.",
                            "Array operations: indexing, slicing, reshaping.",
                            "Vectorized computations for performance.",
                            "Broadcasting and handling multi-dimensional data."
                        ]
                    },
                    {
                        "title": "Pandas",
                        "topics": [
                            "Working with Series and DataFrame.",
                            "Reading data from CSV, Excel, JSON.",
                            "Data cleaning: missing values, duplicates, type casting.",
                            "Grouping and aggregation using groupby.",
                            "Merging, joining, and reshaping datasets."
                        ]
                    },
                    {
                        "title": "Matplotlib And Seaborn",
                        "topics": [
                            "Creating line, bar, scatter, histogram plots.",
                            "Statistical plots: boxplot, heatmap, pairplot.",
                            "Styling plots for reports and dashboards."
                        ]
                    },
                    {
                        "title": "API Clients And Async",
                        "topics": [
                            "HTTP requests using requests and httpx.",
                            "Retries, backoff, and rate limit handling.",
                            "Async calls using asyncio for batching."
                        ]
                    },
                    {
                        "title": "LLM SDK Basics",
                        "topics": [
                            "Chat completions, streaming, and stop sequences.",
                            "Structured outputs using Pydantic models.",
                            "Environment variables and secret management."
                        ]
                    },
                    {
                        "title": "Code Quality",
                        "topics": [
                            "Type hints and static checks with mypy.",
                            "Unit testing with pytest and fixtures.",
                            "Formatting and linting using ruff."
                        ]
                    },
                    {
                        "title": "Projects",
                        "topics": [
                            "Client Data Cleanup Script - build a script that takes messy client input and performs structured transformations.",
                            "Contract Document Extraction Pipeline - convert PDF and DOCX contracts into structured JSON records with schema validation and error logging.",
                            "Delivery Operations Data Exploration - clean a messy delivery dataset, analyze delay patterns, and visualize route-level performance trends.",
                            "Bulk LLM Enrichment Engine - process ten thousand product records through an LLM with async batching, retries, and resumable checkpoints."
                        ]
                    }
                ]
            },
            {
                "title": "Module 3 - Software Engineering for FDE",
                "duration": "1.5 Months",
                "subtitle": "Software Engineering for FDE",
                "chapters": [
                    {
                        "title": "Git And Engineering Workflow",
                        "topics": [
                            "Branching models, merge, and rebase.",
                            "Conflict resolution and commit hygiene.",
                            "Debugging history using git bisect.",
                            "Pull requests and code review etiquette.",
                            "CI checks running on every push.",
                            "Working inside a client’s repository."
                        ]
                    },
                    {
                        "title": "Data Modelling",
                        "topics": [
                            "Tables, keys, constraints, and normalization.",
                            "Schema design for transactional systems."
                        ]
                    },
                    {
                        "title": "SQL Querying",
                        "topics": [
                            "Joins, subqueries, and common table expressions.",
                            "Window functions for analytical queries.",
                            "Aggregation, grouping, and filtering patterns."
                        ]
                    },
                    {
                        "title": "Performance And Access",
                        "topics": [
                            "Indexing strategy and reading query plans.",
                            "Transactions, isolation levels, and concurrency.",
                            "SQLAlchemy ORM and Alembic migrations.",
                            "pgvector for embeddings inside Postgres."
                        ]
                    },
                    {
                        "title": "NoSQL And Search Stores",
                        "topics": [
                            "MongoDB modelling and aggregation pipeline.",
                            "Redis for caching, sessions, rate limits.",
                            "Neo4j property graph modelling basics.",
                            "Elasticsearch inverted index and BM25 scoring.",
                            "Hybrid keyword and semantic search design.",
                            "Choosing a store: access patterns, consistency, and scale.",
                            "Object storage for documents and artifacts."
                        ]
                    },
                    {
                        "title": "HTTP And REST Design",
                        "topics": [
                            "Methods, status codes, and idempotency.",
                            "Resource design, versioning, and pagination.",
                            "Error contracts and validation responses."
                        ]
                    },
                    {
                        "title": "FastAPI",
                        "topics": [
                            "Routing, dependency injection, Pydantic models.",
                            "Background tasks and lifespan events.",
                            "Streaming responses and server-sent events.",
                            "OpenAPI specs and auto-generated docs.",
                            "WebSockets for interactive agent sessions.",
                            "gRPC and GraphQL in existing client stacks."
                        ]
                    },
                    {
                        "title": "Auth And Access Control",
                        "topics": [
                            "API keys, JWT, and OAuth 2.0 flows.",
                            "SSO, OIDC, and SAML in enterprises.",
                            "RBAC, ABAC, and multi-tenant isolation.",
                            "Secrets management and credential rotation."
                        ]
                    },
                    {
                        "title": "Integration Patterns",
                        "topics": [
                            "Webhooks, polling, and event-driven design.",
                            "Message queues, retries, dead-letter queues.",
                            "Idempotency keys and duplicate handling.",
                            "Background jobs using Celery and schedulers.",
                            "Docker images and docker-compose setups.",
                            "Environment configuration across deployments."
                        ]
                    },
                    {
                        "title": "Projects",
                        "topics": [
                            "Customer 360 Query Layer - model a normalized customer database and expose reusable analytical views for downstream AI services.",
                            "Streaming Chat Backend Service - build a FastAPI service with token streaming, session persistence, and auto-generated API documentation.",
                            "Enterprise Integration Bridge - sync two business systems through a webhook receiver, queue, retry logic, and dead-letter monitoring.",
                            "Multi-Tenant Knowledge API - ship a tenant-isolated API with JWT authentication, role-based access control, and per-tenant data separation."
                        ]
                    }
                ]
            },
            {
                "title": "Module 4 - Foundation for AI",
                "duration": "1.5 Months",
                "subtitle": "ML, Deep Learning & NLP Foundations",
                "chapters": [
                    {
                        "title": "ML Fundamentals",
                        "topics": [
                            "Supervised vs Unsupervised learning paradigms.",
                            "Features, labels, training, validation, and test sets.",
                            "Bias-variance trade-off and model generalization.",
                            "Overfitting and underfitting with real examples.",
                            "End-to-end ML workflow used in industry projects."
                        ]
                    },
                    {
                        "title": "Regression Analysis",
                        "topics": [
                            "Multiple Regression with feature interactions.",
                            "Model evaluation using RMSE, MAE, R² score."
                        ]
                    },
                    {
                        "title": "Classification Analysis",
                        "topics": [
                            "Logistic Regression for binary classification.",
                            "Handling class imbalance using sampling techniques.",
                            "Evaluation metrics: Precision, Recall, F1-Score, ROC-AUC."
                        ]
                    },
                    {
                        "title": "Deep Learning Fundamentals",
                        "topics": [
                            "Perceptron",
                            "Backpropagation and Optimization",
                            "Attention Mechanism"
                        ]
                    },
                    {
                        "title": "NLP Fundamentals",
                        "topics": [
                            "Text Pre-Processing for Gen AI",
                            "Bag-of-Words representation.",
                            "TF-IDF vectorization.",
                            "Word2Vec: CBOW and Skip-Gram.",
                            "Named Entity Recognition (NER)",
                            "Topic Modeling: Latent Dirichlet Allocation (LDA).",
                            "Latent Semantic Techniques (LSA/LST).",
                            "Part-of-Speech Tagging (POS)",
                            "NLP Evaluation Metrics"
                        ]
                    },
                    {
                        "title": "Transformer - BERT Model",
                        "topics": [
                            "Transformer architecture: Encoder-Decoder blocks.",
                            "Multi-head self-attention mechanism.",
                            "Positional encoding concepts.",
                            "BERT pre-training objectives: MLM and NSP.",
                            "Use cases of BERT in real NLP systems."
                        ]
                    },
                    {
                        "title": "Projects",
                        "topics": [
                            "Energy Consumption Forecasting - predict household energy consumption using linear regression by analyzing temperature, appliances, and daily usage patterns.",
                            "Loan Approval Prediction - build a classification model to predict loan approvals from applicant data.",
                            "Smart Document Relevance Classifier - compute attention weights on simple sentences to understand token importance during context interpretation.",
                            "Sentiment Analysis Using BERT - use pretrained BERT embeddings to convert sentences into vectors and classify sentiment using a simple classifier.",
                            "Legal Entity Extraction - perform named entity recognition and classification in legal documents using spaCy, and visualize results."
                        ]
                    }
                ]
            },
            {
                "title": "Module 5 - Generative AI & LLM Engineering",
                "duration": "1.5 Months",
                "subtitle": "Generative AI & LLMs",
                "chapters": [
                    {
                        "title": "LLM Internals For Builders",
                        "topics": [
                            "Difference Between Predictive AI And Generative AI.",
                            "Generative Modeling Concepts And Probability Distributions.",
                            "Pre-training vs Fine-tuning Paradigms.",
                            "Foundation Models And Their Role In Modern AI Systems."
                        ]
                    },
                    {
                        "title": "Use Cases",
                        "topics": [
                            "Text Generation For Chatbots And Assistants.",
                            "Document Summarization And Report Automation.",
                            "Code Generation And Developer Productivity Tools.",
                            "Content Generation For Marketing And Media.",
                            "Knowledge Assistants For Enterprises.",
                            "Search Augmentation And Question Answering Systems."
                        ]
                    },
                    {
                        "title": "Prompt Engineering",
                        "topics": [
                            "Zero-shot, One-shot, And Few-shot Prompting.",
                            "Instruction-based Prompt Design.",
                            "Chain-of-Thought Prompting Techniques.",
                            "Prompt Templates And Reusability.",
                            "Prompt Evaluation And Iterative Optimization."
                        ]
                    },
                    {
                        "title": "LLM",
                        "topics": [
                            "GPT Family (GPT-3.5, GPT-4, GPT-4o).",
                            "LLaMA, Claude and Open-Source LLM Ecosystem.",
                            "Serving with vLLM and Ollama.",
                            "Quantization and GPU sizing decisions.",
                            "Tokenization and Context Windows.",
                            "Inference Parameters: Temperature, Top-p, Max Tokens.",
                            "Hallucination And Limitations Of LLMs.",
                            "Cost And Latency Considerations In Production."
                        ]
                    },
                    {
                        "title": "Hugging Face",
                        "topics": [
                            "Transformers Library For NLP And GenAI.",
                            "Pre-trained Models Hub And Model Cards.",
                            "Tokenizers And Pipeline APIs.",
                            "Fine-tuning Models Using Hugging Face Trainer."
                        ]
                    },
                    {
                        "title": "Vector Database",
                        "topics": [
                            "Embedding Generation Using OpenAI And Hugging Face Models.",
                            "Vector Stores: FAISS, Pinecone, ChromaDB, Weaviate, Qdrant.",
                            "Similarity Search And Distance Metrics.",
                            "Chunking Strategies For Optimal Retrieval."
                        ]
                    },
                    {
                        "title": "Langchain / Llama Index",
                        "topics": [
                            "Prompt Templates And Output Parsers.",
                            "Chains And Sequential Workflows.",
                            "Agents And Tool Calling.",
                            "Integration With Vector Databases And APIs.",
                            "Embed and store documents in vector DBs (Pinecone, FAISS, Chroma, etc.)",
                            "Retrieve relevant chunks based on a user query.",
                            "Format the retrieved chunks as context for the LLM."
                        ]
                    },
                    {
                        "title": "Fine Tuning",
                        "topics": [
                            "Full Fine-Tuning vs Parameter-Efficient Fine-Tuning (PEFT).",
                            "LoRA And QLoRA Techniques.",
                            "Instruction Fine-Tuning.",
                            "Dataset Preparation And Labeling Remotely.",
                            "Overfitting Risks And Mitigation Strategies."
                        ]
                    },
                    {
                        "title": "Fundamental Generative Models: GAN And VAE",
                        "topics": [
                            "Generative Adversarial Networks Architecture.",
                            "Variational Autoencoders And Latent Space Learning.",
                            "Use Cases In Image And Data Generation."
                        ]
                    },
                    {
                        "title": "Stable Diffusion",
                        "topics": [
                            "Diffusion Model Fundamentals.",
                            "Text-to-Image Generation Pipelines.",
                            "Prompt Control And Image Conditioning.",
                            "Fine-Tuning Diffusion Models (DreamBooth, LoRA)."
                        ]
                    },
                    {
                        "title": "Flux Framework",
                        "topics": [
                            "Image And Creative Generation Workflows.",
                            "High-quality Diffusion-based Outputs."
                        ]
                    },
                    {
                        "title": "Azure OpenAI",
                        "topics": [
                            "Azure OpenAI Service Architecture.",
                            "Model Deployment And Endpoint Management.",
                            "Enterprise Security And Compliance.",
                            "Integrating Azure OpenAI With Applications."
                        ]
                    },
                    {
                        "title": "Projects",
                        "topics": [
                            "AI-Powered Sales Email Writer - use an LLM to generate personalized sales outreach emails using customer behavior and CRM attributes.",
                            "Product Review Sentiment Classifier - build an NLP model to classify customer product reviews as positive or negative.",
                            "Synthetic Defect Image Generation - generate synthetic defect images to augment limited manufacturing datasets for improved model training performance.",
                            "Stable Diffusion Image Generator - generate creative images from text prompts and experiment with fine-tuning or style transfer.",
                            "Enterprise Document Assistant - build a secure document Q&A system using Azure OpenAI embeddings and enterprise-grade retrieval pipelines."
                        ]
                    }
                ]
            },
            {
                "title": "Module 6 - Advanced RAG & Enterprise AI Systems",
                "duration": "1 Month",
                "subtitle": "Advanced RAG & Enterprise AI Systems",
                "chapters": [
                    {
                        "title": "Ingestion And Document Processing",
                        "topics": [
                            "Scanned PDFs, forms, tables, slides, email.",
                            "Layout-aware parsing and OCR pipelines.",
                            "Table and figure extraction techniques.",
                            "Fixed, recursive, and semantic chunking.",
                            "Layout-aware and hierarchical chunking.",
                            "Late chunking and context preservation.",
                            "Metadata design: source, section, date, sensitivity.",
                            "Incremental ingestion and change detection.",
                            "Versioning and deletion propagation."
                        ]
                    },
                    {
                        "title": "Retrieval Engineering",
                        "topics": [
                            "Sparse, dense, and hybrid retrieval.",
                            "Reciprocal rank fusion across retrievers.",
                            "Metadata filtering with vector search.",
                            "Query rewriting, expansion, and decomposition.",
                            "HyDE and multi-query fusion retrieval.",
                            "Handling ambiguous and multi-hop questions.",
                            "Cross-encoder and Cohere re-ranking.",
                            "Parent-document and sentence-window retrieval.",
                            "Contextual retrieval and auto-merging."
                        ]
                    },
                    {
                        "title": "Advanced RAG Architectures",
                        "topics": [
                            "Knowledge graph construction from documents.",
                            "Community summarization in GraphRAG.",
                            "Retrieval as a tool inside agents.",
                            "Corrective RAG and retrieval grading.",
                            "Self-RAG and fallback retrieval paths.",
                            "Calibrated refusal when context is missing.",
                            "Text-to-SQL over warehouses and semantic layers.",
                            "Combining structured and unstructured answers.",
                            "Retrieval over images, charts, and tables.",
                            "Long-context models versus retrieval trade-offs."
                        ]
                    },
                    {
                        "title": "Enterprise Retrieval Concerns",
                        "topics": [
                            "ACL propagation and document-level security.",
                            "Multi-tenancy and namespace isolation.",
                            "Row-level security in retrieval results.",
                            "PII detection and reversible tokenization.",
                            "Data residency and air-gapped deployments.",
                            "Source attribution and answer traceability.",
                            "Freshness policies and reindexing strategy.",
                            "Cost modelling at millions of documents."
                        ]
                    },
                    {
                        "title": "RAG Evaluation And Failure Analysis",
                        "topics": [
                            "Hit rate, MRR, and NDCG scoring.",
                            "Context precision and context recall.",
                            "Faithfulness, answer relevance, citation accuracy.",
                            "Refusal correctness and hallucination rate.",
                            "Taxonomy: retrieval, ranking, chunking, synthesis failures.",
                            "Systematic tuning and ablation testing.",
                            "Tracing a bad answer to its chunk."
                        ]
                    },
                    {
                        "title": "Projects",
                        "topics": [
                            "Multi-Format Ingestion Pipeline - parse scanned manuals, spreadsheets, and drawings into a chunked, metadata-rich index with incremental updates.",
                            "Hybrid Retrieval Search Engine - combine BM25, dense retrieval, and cross-encoder re-ranking to answer precedent questions across case files.",
                            "GraphRAG Knowledge System - build an entity graph over research documents and answer multi-hop questions spanning several sources.",
                            "Permission-Aware Policy Assistant - serve grounded policy answers with citations while enforcing per-role document access across business units.",
                            "RAG Quality Audit Report - diagnose failures in an existing RAG system and deliver a tuned version with before-and-after metrics."
                        ]
                    }
                ]
            },
            {
                "title": "Module 7 - Agentic AI & Automation",
                "duration": "1.5 Months",
                "subtitle": "Agentic AI & Autonomous Systems",
                "chapters": [
                    {
                        "title": "Understanding Agentic AI And Autonomous Agents",
                        "topics": [
                            "Difference Between LLM Applications And Agent-Based Systems.",
                            "Autonomous Decision-Making And Goal-Oriented Agents.",
                            "Single-Agent vs Multi-Agent Architectures."
                        ]
                    },
                    {
                        "title": "Key Components Of Agentic AI",
                        "topics": [
                            "Agent Roles, Goals, And Task Decomposition.",
                            "Planning, Reasoning, And Execution Loops.",
                            "Tool Calling And External System Integration.",
                            "Memory Types: Short-Term, Long-Term, And Episodic Memory.",
                            "Feedback Loops And Self-Reflection Mechanisms.",
                            "Failure Handling And Recovery Strategies."
                        ]
                    },
                    {
                        "title": "AutoGen",
                        "topics": [
                            "Multi-Agent Conversation Design.",
                            "Role-Based Agent Collaboration.",
                            "Task Delegation And Message Passing.",
                            "Use Cases For Autonomous Workflows."
                        ]
                    },
                    {
                        "title": "CrewAI",
                        "topics": [
                            "Team-Based Agent Orchestration.",
                            "Role Assignment And Hierarchical Agents.",
                            "Workflow Automation Using Crews."
                        ]
                    },
                    {
                        "title": "LangGraph",
                        "topics": [
                            "State-Based Agent Workflows.",
                            "Directed Graph Execution For Agents.",
                            "Conditional Routing And Branching Logic.",
                            "Multi-Step Planning And Execution Graphs.",
                            "Error Handling And Retry Mechanisms."
                        ]
                    },
                    {
                        "title": "MCP (Model Context Protocol) / ACP / A2A",
                        "topics": [
                            "Model Context Protocol (MCP) Fundamentals.",
                            "Agent Communication Protocol (ACP).",
                            "Agent-to-Agent (A2A) Interaction Patterns.",
                            "Context Sharing Across Distributed Agents.",
                            "Secure Context Exchange Between Models.",
                            "Enterprise Interoperability Standards For Agents."
                        ]
                    },
                    {
                        "title": "No-Code/Low-Code AI Agent Basics",
                        "topics": [
                            "Build AI agents using drag-and-drop workflow builders.",
                            "Automate tasks, approvals, and decision flows without coding.",
                            "Evaluate feasibility, cost, and business ROI of AI agents.",
                            "Work confidently with tech teams to scale AI faster."
                        ]
                    },
                    {
                        "title": "Ethics And Safety In Agentic AI",
                        "topics": [
                            "Autonomous Agent Risk Assessment.",
                            "Bias, Hallucination, And Decision Transparency.",
                            "Human-in-the-Loop Control Mechanisms.",
                            "Compliance And Responsible AI Guidelines.",
                            "GuardRail: Input And Output Validation.",
                            "Policy Enforcement And Rule-Based Constraints.",
                            "Monitoring Agent Actions In Production."
                        ]
                    },
                    {
                        "title": "AWS Bedrock",
                        "topics": [
                            "Foundation Models Available In Bedrock.",
                            "Building Agents Using Bedrock APIs.",
                            "Tool Invocation And Workflow Automation.",
                            "Security, IAM, And Enterprise Controls.",
                            "Integrating Bedrock With AWS Services."
                        ]
                    },
                    {
                        "title": "Projects",
                        "topics": [
                            "AI Data Analyst Agent - develop an autonomous agent that connects to a database and answers data questions by generating SQL queries and charts.",
                            "Quality Inspector Agent - build an agent team to analyze defect images, generate insights, and suggest corrective actions collaboratively.",
                            "RAG Product Query Bot - build a RAG assistant that answers product comparisons and queries using catalog data and customer reviews.",
                            "MCP Coding Assistant & Debugger - build an MCP-powered coding assistant that reads code files, runs tests, debugs errors, and suggests fixes automatically.",
                            "LLM Toxicity Monitoring & Safety Guardrail Engine - create a safety pipeline to detect toxic content, enforce prompt rules, and generate safer LLM responses.",
                            "AutoGen Vehicle Diagnostics Agent - create a diagnostic agent that interprets sensor logs and suggests repair actions using reasoning and tool execution."
                        ]
                    }
                ]
            },
            {
                "title": "Module 8 - Cloud, Deployment, LLMOps & AIOps",
                "duration": "1 Month",
                "subtitle": "Cloud, Deployment, LLMOps & AIOps",
                "chapters": [
                    {
                        "title": "Cloud Foundations",
                        "topics": [
                            "Compute: VMs, containers, serverless, GPUs.",
                            "Networking: VPCs, load balancers, private endpoints.",
                            "Storage tiers and lifecycle policies.",
                            "IAM roles, service accounts, least privilege.",
                            "Cost model of AI workloads and levers.",
                            "AI services across AWS, Azure, and GCP."
                        ]
                    },
                    {
                        "title": "Containers, Orchestration, And Delivery",
                        "topics": [
                            "Multi-stage Docker builds and slim images.",
                            "GPU base images and runtime configuration.",
                            "Pods, deployments, services, and ingress.",
                            "Config maps, secrets, and Helm charts.",
                            "Autoscaling and scale-to-zero for GPUs.",
                            "Terraform for reproducible client deployments.",
                            "CI/CD with build, test, eval, deploy stages.",
                            "Blue-green, canary, and shadow rollouts."
                        ]
                    },
                    {
                        "title": "Serving And Performance",
                        "topics": [
                            "vLLM, Ray Serve, and Triton basics.",
                            "Batching, KV caching, speculative decoding.",
                            "GPU sizing and memory calculations.",
                            "Latency budgets and model routing.",
                            "Semantic and prompt caching for cost.",
                            "Load testing and bottleneck discovery.",
                            "Fallback chains across model providers."
                        ]
                    },
                    {
                        "title": "LLMOps",
                        "topics": [
                            "Prompt, model, and configuration versioning.",
                            "Eval gates blocking failed deployments.",
                            "Distributed tracing across LLM calls.",
                            "Token, cost, and latency telemetry.",
                            "Quality, embedding, and data drift monitoring.",
                            "Capturing user feedback and annotations.",
                            "Curating datasets from production traces.",
                            "Incident response for probabilistic systems."
                        ]
                    },
                    {
                        "title": "AIOps And Platform Operations",
                        "topics": [
                            "Log intelligence and anomaly detection.",
                            "Root-cause analysis assistants for incidents.",
                            "Runbook automation and alert reduction.",
                            "SLOs and error budgets for AI systems.",
                            "Cost attribution, quotas, per-tenant metering.",
                            "Rollbacks, kill switches, degradation modes.",
                            "Security operations and key rotation.",
                            "Runbooks the client team can operate."
                        ]
                    },
                    {
                        "title": "Projects",
                        "topics": [
                            "Production AI Service Deployment - deploy a containerized RAG service on Kubernetes with Terraform provisioning and automated rollback.",
                            "Eval-Gated Deployment Pipeline - block promotion automatically when regression evals fail, then roll out through a monitored canary release.",
                            "Incident Triage And RCA Agent - build an agent that reads logs and traces, detects anomalies, and proposes root causes during incidents.",
                            "AI Cost And Observability Dashboard - surface traces, quality metrics, and per-tenant token spend for a live GenAI workload."
                        ]
                    }
                ]
            },
            {
                "title": "Module 9 - AI System Design & Enterprise Architecture",
                "duration": "2 Weeks",
                "subtitle": "AI System Design & Enterprise Architecture",
                "chapters": [
                    {
                        "title": "AI System Design Framework",
                        "topics": [
                            "Requirements, constraints, and non-functional targets.",
                            "Capacity estimation for tokens and GPUs.",
                            "Trade-off analysis and failure mode mapping.",
                            "Caching, queueing, and asynchronous design."
                        ]
                    },
                    {
                        "title": "Reference Architectures",
                        "topics": [
                            "Conversational assistant and enterprise search.",
                            "Document processing and agentic workflow systems.",
                            "Embedded copilots inside existing products.",
                            "Multi-model routing and cascade architectures."
                        ]
                    },
                    {
                        "title": "Enterprise Landscape Integration",
                        "topics": [
                            "ERP, CRM, ITSM, and warehouse touchpoints.",
                            "API gateways, event backbones, and iPaaS.",
                            "Identity federation and zero-trust boundaries.",
                            "Data architecture: lakehouse, embedding, semantic layers."
                        ]
                    },
                    {
                        "title": "Governance And Compliance",
                        "topics": [
                            "Model registry, AI inventory, approval workflows.",
                            "EU AI Act, DPDP, and sector regulations.",
                            "On-prem, sovereign, and air-gapped options.",
                            "Build versus buy and vendor lock-in analysis."
                        ]
                    },
                    {
                        "title": "Architecture Deliverables",
                        "topics": [
                            "C4 diagrams, sequence flows, and ADRs.",
                            "Solution design documents for architecture review.",
                            "Three-year TCO and phased migration roadmap.",
                            "Defending design trade-offs under challenge."
                        ]
                    },
                    {
                        "title": "Projects",
                        "topics": [
                            "Enterprise AI Solution Design Document - produce a full architecture, security model, and phased rollout plan for an enterprise AI assistant.",
                            "AI Architecture Review & Remediation - critique a provided AI architecture and deliver a prioritized remediation plan with cost impact."
                        ]
                    }
                ]
            },
            {
                "title": "Module 10 - FDE / Client Solution Engineering",
                "duration": "1 Month",
                "subtitle": "FDE / Client Solution Engineering",
                "chapters": [
                    {
                        "title": "Discovery And Scoping",
                        "topics": [
                            "Stakeholder mapping: economic buyer, champion, blocker, end user.",
                            "Reading organizational incentives and politics.",
                            "Question frameworks that surface real constraints.",
                            "Process mapping and automatable slice identification.",
                            "Data readiness and system access assessment.",
                            "Pilot scope versus phase two scope.",
                            "Effort estimation and pricing awareness.",
                            "Writing proposals and statements of work."
                        ]
                    },
                    {
                        "title": "Prototyping And Demos",
                        "topics": [
                            "Building a credible demo within days.",
                            "Deciding what to fake and what to build.",
                            "Prototype stacks: Streamlit, Gradio, Next.js.",
                            "Narrative structure for technical demos.",
                            "Recovering gracefully from live failures.",
                            "Handling hostile and sceptical questions."
                        ]
                    },
                    {
                        "title": "Delivery Inside Client Environments",
                        "topics": [
                            "Network restrictions, VPNs, and access delays.",
                            "Security review and procurement processes.",
                            "Working within client CI and review rules.",
                            "Pilot design with baselines and thresholds.",
                            "Scope creep, change requests, and escalation.",
                            "Communicating probabilistic system behaviour."
                        ]
                    },
                    {
                        "title": "Adoption, Enablement And Expansion",
                        "topics": [
                            "Change management for AI-assisted workflows.",
                            "Training client teams and documenting runbooks.",
                            "Measuring business impact, not model metrics.",
                            "Support models, SLAs, and escalation paths.",
                            "Productising a bespoke build for reuse.",
                            "Finding and scoping the second use case."
                        ]
                    },
                    {
                        "title": "Projects",
                        "topics": [
                            "Client Discovery And Solution Brief - run a live discovery session with a stakeholder panel and convert it into a scoped, costed proposal.",
                            "Forty-Eight Hour Prototype Sprint - receive a brief on day one, build a working prototype, and demo it to a review panel.",
                            "Pilot Impact And Handover Package - deliver baseline metrics, pilot results, runbooks, and a training plan for a client operations team."
                        ]
                    }
                ]
            },
            {
                "title": "Module 11 - Elective A: FDE for Software & SaaS",
                "duration": "1 Month",
                "subtitle": "Specialization Track - Software & SaaS",
                "chapters": [
                    {
                        "title": "AI Inside SaaS Products",
                        "topics": [
                            "In-product copilots and background agents.",
                            "UX patterns for streaming and latency budgets.",
                            "Feature flags and staged AI feature rollout.",
                            "Pricing, packaging, and usage metering."
                        ]
                    },
                    {
                        "title": "Developer-Facing Agents",
                        "topics": [
                            "Repository indexing and code understanding.",
                            "Code review, migration, and test-generation agents.",
                            "Safe autonomy boundaries inside a codebase.",
                            "Evaluating coding agents on real repositories."
                        ]
                    },
                    {
                        "title": "Support And Workflow Automation",
                        "topics": [
                            "Intent routing, deflection, and escalation design.",
                            "Agent-assist and quality scoring systems.",
                            "Process mining and cross-tool orchestration.",
                            "Exception handling in automated workflows."
                        ]
                    },
                    {
                        "title": "Multi-Tenant AI Operations",
                        "topics": [
                            "Per-tenant knowledge, isolation, and configuration.",
                            "Plugin and MCP interfaces for customer tools.",
                            "Product analytics: adoption, containment, cost per user.",
                            "Metering, quotas, and billing integration."
                        ]
                    },
                    {
                        "title": "Projects",
                        "topics": [
                            "Multi-Tenant SaaS Copilot - build an in-product copilot with per-tenant knowledge, tool actions, streaming UX, and usage metering.",
                            "Developer Agent For Code Migration - build an agent that indexes a repository, proposes framework migration changes, and opens reviewed pull requests."
                        ]
                    }
                ]
            },
            {
                "title": "Module 12 - Elective B: FDE for Data & Analytics",
                "duration": "1 Month",
                "subtitle": "Specialization Track - Data & Analytics",
                "chapters": [
                    {
                        "title": "Modern Data Stack Foundations",
                        "topics": [
                            "Warehouse, lakehouse, ELT, and orchestration.",
                            "dbt transformations and data modelling layers.",
                            "Semantic layers and metric store design.",
                            "Data contracts, lineage, and documentation."
                        ]
                    },
                    {
                        "title": "Text-To-SQL Engineering",
                        "topics": [
                            "Schema linking and dynamic few-shot selection.",
                            "Query validation, safety limits, and cost guards.",
                            "Self-correction loops on failed queries.",
                            "Execution accuracy and ambiguity handling metrics."
                        ]
                    },
                    {
                        "title": "Conversational BI And Narratives",
                        "topics": [
                            "Follow-up questions and conversational state.",
                            "Automatic chart selection and formatting.",
                            "Narrative generation from query results.",
                            "Embedding assistants inside BI tools."
                        ]
                    },
                    {
                        "title": "AI Data Agents And Quality",
                        "topics": [
                            "Profiling, anomaly detection, and metric monitoring.",
                            "Root-cause analysis agents on metric movements.",
                            "Unstructured data inside the warehouse.",
                            "Row-level security and metric certification."
                        ]
                    },
                    {
                        "title": "Projects",
                        "topics": [
                            "Natural Language Analytics Platform - ship a semantic-layer-backed text-to-SQL agent with chart generation, narratives, and execution accuracy evaluation.",
                            "Metric Anomaly Investigation Agent - build an agent that detects metric anomalies, drills into dimensions, and reports probable root causes."
                        ]
                    }
                ]
            },
            {
                "title": "Module 13 - Elective C: FDE for Cloud & Enterprise",
                "duration": "1 Month",
                "subtitle": "Specialization Track - Cloud & Enterprise",
                "chapters": [
                    {
                        "title": "Enterprise Cloud Landing Zones",
                        "topics": [
                            "Multi-account structures and governance guardrails.",
                            "Network segmentation and private connectivity.",
                            "Cost governance and chargeback at platform scale.",
                            "GPU capacity, scheduling, and multi-tenancy."
                        ]
                    },
                    {
                        "title": "Legacy Modernization With AI",
                        "topics": [
                            "Codebase comprehension and documentation generation.",
                            "Monolith assessment and decomposition planning.",
                            "AI-assisted migration and regression safety nets.",
                            "Phased cutover and rollback strategy."
                        ]
                    },
                    {
                        "title": "Private And Sovereign AI Infrastructure",
                        "topics": [
                            "On-prem model serving and hardware sizing.",
                            "Air-gapped RAG and offline model updates.",
                            "Data residency and sovereign cloud constraints.",
                            "Security, key management, and supply chain."
                        ]
                    },
                    {
                        "title": "Platform Engineering And Integration",
                        "topics": [
                            "Internal developer platforms and golden paths.",
                            "Self-service AI service provisioning.",
                            "SAP, Salesforce, and ServiceNow integration patterns.",
                            "SSO federation, SCIM provisioning, service auth."
                        ]
                    },
                    {
                        "title": "Projects",
                        "topics": [
                            "Self-Service Enterprise AI Platform - build a platform where teams deploy AI services with SSO access, quotas, and per-team cost attribution.",
                            "Private RAG For Air-Gapped Environment - deploy an offline retrieval assistant with on-prem model serving, local embeddings, and audit logging."
                        ]
                    }
                ]
            },
            {
                "title": "Capstone Projects & Interview Readiness",
                "duration": "1.5 Months",
                "subtitle": "Capstone Projects & FDE Interview Readiness",
                "chapters": [
                    {
                        "title": "Capstone Projects",
                        "topics": [
                            "Enterprise Knowledge Copilot (BFSI) - deploy a permission-aware RAG assistant over policy, product, and compliance documents with full citation traceability.",
                            "Autonomous Claims Processing Agent (Insurance) - build an agent that extracts claim data, validates policy rules, and routes exceptions for human approval.",
                            "Clinical Documentation Assistant (Healthcare) - deploy a de-identified summarization and coding assistant with clinician review and complete audit trails.",
                            "Supply Chain Exception Agent (Manufacturing) - build an agent that detects supply disruptions, simulates options, and recommends corrective actions.",
                            "Conversational Analytics Platform (Retail) - ship a natural-language analytics layer over a warehouse with semantic modelling and accuracy evaluation.",
                            "Developer Productivity Agent Suite (Software) - deploy repository-aware agents for code review, test generation, and migration with measured quality gates.",
                            "Telecom Network Operations Copilot (Telecom) - build an incident triage and root-cause agent over network logs with runbook automation and escalation.",
                            "Public Sector Citizen Services Assistant (Public Sector) - deploy a multilingual, air-gapped grounded assistant with strict refusal calibration and full auditability."
                        ]
                    },
                    {
                        "title": "Interview Readiness For GenAI & Agentic AI Roles",
                        "topics": [
                            "Practice AI system design: LLM-driven and agent-based architectures.",
                            "Deploy production AI systems: CI/CD, observability, guardrails, and scaling.",
                            "Run client discovery rounds: scope messy business problems into AI solutions.",
                            "5+ mock interview sessions with industry experts.",
                            "ATS-optimized resume and portfolio positioning."
                        ]
                    }
                ]
            },
            {
                "title": "DSA & Problem Solving (Optional)",
                "duration": "2 Months",
                "subtitle": "DSA & Problem Solving",
                "chapters": [
                    {
                        "title": "Foundations And Linear Structures",
                        "topics": [
                            "Complexity analysis and problem-solving frameworks.",
                            "Arrays, strings, and two pointers.",
                            "Sliding window and prefix sum patterns.",
                            "Hashing, sets, and frequency counting."
                        ]
                    },
                    {
                        "title": "Stacks, Queues, And Linked Lists",
                        "topics": [
                            "Stack and queue implementation patterns.",
                            "Monotonic stack and deque techniques.",
                            "Linked list traversal, reversal, and cycle detection.",
                            "Fast and slow pointer applications."
                        ]
                    },
                    {
                        "title": "Trees, Heaps And Tries",
                        "topics": [
                            "Binary tree traversal and recursion patterns.",
                            "Binary search trees and balancing basics.",
                            "Heaps for top-K and scheduling problems.",
                            "Tries for prefix search and autocomplete."
                        ]
                    },
                    {
                        "title": "Graphs And Advanced Techniques",
                        "topics": [
                            "BFS, DFS, and connected components.",
                            "Shortest path, topological sort, union-find.",
                            "Recursion, backtracking, and divide and conquer.",
                            "Dynamic programming patterns over problem lists.",
                            "Greedy algorithms and interval scheduling.",
                            "Binary search on the answer space."
                        ]
                    },
                    {
                        "title": "Interview Simulation",
                        "topics": [
                            "Timed contest practice and pattern drills.",
                            "Low-level design and object-oriented rounds.",
                            "Whiteboard communication and edge case handling.",
                            "Mock DSA screens with structured feedback."
                        ]
                    }
                ]
            }
        ],
    },
    certification: {
        eyebrowH3: "Industry Recognized Certification Course",
        // IIT Patna added on the client's word (4 Dec 2026), worded as on the FDE city pages; the live Microsoft points stay
        h2: "Forward Deployed Engineer Certification: IIT Patna, IBM and Microsoft",
        points: [
            "Earn a certification in collaboration with Vishlesan I-Hub Foundation, IIT Patna",
            "Earn an Industry-certified Microsoft certificate , validating your skills",
            "Showcase your expertise & enhance your resume highlighting job ready skills",
            "Boost job opportunities and earnings with Microsoft’s certification"
        ],
        others: [
            {
                "title": "Capstone Project Certificate from Renowened Industry",
                "points": [
                    "Globally recognized Renowened Industry certification based on industrial-level projects.",
                    "Earn an industry recognized Capstone project certification from Renowened Industry.",
                    "Individualized project experience with easy access to premium job opportunities."
                ]
            },
            {
                "title": "Certification from IBM in Generative AI",
                "points": [
                    "Globally recognized certification directly from IBM.",
                    "Expertise in IBM Watsonx and GenAI frameworks.",
                    "Enhance your AI profile for leading tech employers worldwide."
                ]
            }
        ],
        /* live certificate tabs: Microsoft, Project Certificate, IBM Gen-AI Certificate; the Learnbay course
           completion certificate is in the page's certificateNew data (and used on the GenAI page) */
        /* 4 slots (CertFloat): the IIT Patna course completion certificate (the one the FDE city pages show, client 4 Dec
           2026) takes the large front slot in place of the generic Learnbay completion certificate; capstone, IBM and
           Microsoft stay. Slot order on screen: deck[3], deck[2], deck[1] (large, front), deck[0] (small, front). */
        deck: [
            { src: `${CDN}/web/s3_main/learnbayMain/new-project-cer-s.webp`, alt: "Sample capstone project certificate", width: 300, height: 270 },
            { src: `${ASSET}/images/certs/iit-patna.webp`, alt: "Sample IIT Patna Vishlesan I-Hub Foundation course completion certificate", width: 1200, height: 848 },
            { src: `${ASSET}/images/figma/cert-ibm-genai.webp`, alt: "Sample IBM Generative AI Certificate Program certificate", width: 560, height: 409 },
            { src: `${CDN}/web/s3_main/learnbayMain/Azure%2BAI%2BFundamentals.png`, alt: "Microsoft Azure AI Fundamentals certification", width: 330, height: 260 },
        ],
    },
    fee: {
        h2: "FDE Course Fee, EMI and Batch Details",
        mode: "Live online classes",
        benefits: ["Live online interactive sessions", "1:1 online Doubt Session with experts", "Online Capstone projects", "Virtual Mock interviews"],
        fee: "₹ 1,59,000",
        gst: "+ 18% GST",
        emi: "No Cost EMI Available",
        /* EMI plan as Learnbay states it (client, 4 Dec 2026: "Go by what we have mentioned on EMI Plan"): the brochure's
           no-cost EMI over 6, 9 or 12 months and the ₹7,999/month figure Learnbay gave on 3 Dec 2026, the same as the
           FDE city pages. This replaces the older live-FAQ wording (3, 6 or 12 months). */
        emiDetail: "No-cost EMI from ₹7,999/month, with 6, 9 and 12-month plans available.",
        /* live fee benefits, plus the live 3-year flexible subscription and IBM / Microsoft certification facts */
        included: [
            "Live online interactive sessions",
            "1:1 online Doubt Session with experts",
            "Online Capstone projects",
            "Virtual Mock interviews",
            "3-Year Flexi Pass",
            "Microsoft and IBM certification",
        ],
        /* the brochure's no-cost EMI plans (see emiDetail) */
        emiTiles: ["6-month no-cost EMI", "9-month no-cost EMI", "12-month no-cost EMI"],
    },
    admission: {
        h2: "Admission Process",
        body: "Our 3-step admission process clearly guides you through checking your eligibility, selecting the right course via expert counselling, and smoothly completing your enrollment. It's designed for simplicity and clarity.",
        /* live step names only; the live page has no per-step descriptions */
        steps: [{ title: "Evaluation Call" }, { title: "Screening Call" }, { title: "Block your seat" }],
        cta: "Request a Demo Class",
    },
    faq: {
        h2: "Frequently Asked Questions",
        sub: "Everything you need to know about the course and curriculum.",
        groups: [
            /* the role and where the course runs (FDE ranking plan, 4 Dec 2026): the questions searchers ask about the
               role, the India-wide reach, the bootcamp comparison and pay. Facts: centres as on the FDE city pages; pay as
               reported by Analytics India Magazine (TeamLease Digital, Jul 2026) and Glassdoor (Jan 2026 update). */
            {
                "id": "role",
                "label": "The FDE Role",
                "items": [
                    {
                        "q": "What does a forward deployed engineer do?",
                        "a": "An FDE works with a customer until an AI or software system runs in that customer's real environment: understanding the business problem, building and integrating against the client's data, APIs and cloud, deploying it safely and handing it over to the client's team."
                    },
                    {
                        "q": "Is this forward deployed engineer course available across India?",
                        "a": "Yes. Classes are live online, so you can join from any city in India on a weekday or weekend batch. Learnbay also has centres in Bangalore (with a project lab at BTM Layout), Pune, Delhi NCR, Hyderabad and Chennai for counselling visits."
                    },
                    {
                        "q": "Is this an FDE bootcamp?",
                        "a": "It is a 12-month live program rather than a short bootcamp: 400+ hours of live classes, 12 modules over 4 terms, client-style projects and a capstone defended at Demo Day, with placement support and a 3-year Flexi Pass."
                    },
                    {
                        "q": "How much does a forward deployed engineer earn in India?",
                        "a": "Reported figures vary by source. TeamLease Digital puts entry-level FDE pay at ₹18-25 lakh a year and senior roles at up to ₹85 lakh or more, as reported by Analytics India Magazine, while Glassdoor showed an average base of about ₹12 lakh (₹9-16 lakh range) from 28 salaries in its January 2026 update."
                    }
                ]
            },
            {
                "id": "course",
                "label": "Course-Related",
                "items": [
                    {
                        "q": "What is the Forward Deployed AI Engineer course?",
                        "a": "This Forward Deployed AI Engineer course is a 12-month, 100% live mentor-led program designed to empower professionals with advanced AI capabilities through a specialized track and placement assistance."
                    },
                    {
                        "q": "What skills will I gain by the end?",
                        "a": "By the end of the course, tech professionals will learn core forward deployed engineer skills, including LLM workflows, content creation via GenAI, agentic AI automation, deployment, and LLMOps monitoring."
                    },
                    {
                        "q": "What tools and technologies will I learn?",
                        "a": "By the end of this FDE course, you will master LLMs, RAG, multimodal GenAI, Power BI, no-code builders, vector stores, API integrations, AIOps tools, automation, and deployment workflows."
                    },
                    {
                        "q": "Is this program beginner-friendly?",
                        "a": "Yes. The FDE course starts with fundamental AI reasoning and LLM basics, which gradually move to Agentic AI, LLMOps, and automation workflows."
                    },
                    {
                        "q": "What are the learning modes at Learnbay?",
                        "a": "The forward deployed engineer course allows you to have flexible learning without disrupting your job. You can either opt for 100% live online sessions (online coursework and projects) or choose hybrid mode (online coursework but offline projects). However, it’s up to the learners to choose the right learning mode."
                    },
                    {
                        "q": "How long does it take to complete the FDE Program?",
                        "a": "The FDE course is a 12-month intensive program including weekday and weekend batches. The course duration encompasses coursework, project work (AI Co-Lab), placement assistance, and certifications."
                    },
                    {
                        "q": "How long can I have access to the course materials and resources?",
                        "a": "Learners enrolling in the course can avail themselves of a 3-year flexible subscription at Learnbay. It allows you to have unlimited access to learning materials and resources. In short, you can learn at your own pace until you land your dream job."
                    },
                    {
                        "q": "Why is the forward deployed AI engineer course different from others?",
                        "a": "The Forward Deployed AI Engineer Program sets your career apart from others by equipping you with the following benefits -",
                        "list": [
                            "Build real-world AI projects",
                            "Work with AI startups",
                            "Develop advanced AI capabilities"
                        ]
                    }
                ]
            },
            {
                "id": "eligibility",
                "label": "Eligibility and Prerequisites",
                "items": [
                    {
                        "q": "Who is qualified for the FDE course at Learnbay?",
                        "a": "This FDE course is custom-built for tech professionals. That means software Developers, Solution Architects, System Admins, and Support Engineers looking to lead the shift into AI Engineering are perfect for this course."
                    },
                    {
                        "q": "Is there a minimum work experience requirement to enrol in this course?",
                        "a": "Yes, the program requires at least 1 year of work experience in the IT industry. Through this course, such IT professionals will be able to upgrade themselves for 2026-ready AI roles."
                    },
                    {
                        "q": "Do I need coding experience to join?",
                        "a": "A foundation in programming, APIs, and architecture is enough to join this course, while this program is designed to ‘add’ AI skills to your existing technical base. But yes, this FDE course offers preparatory modules for those needing a refresher on basics."
                    },
                    {
                        "q": "Can I pursue the FDE course while having a full-time job or from a different time zone?",
                        "a": "IT professionals enrolling in this forward deployed engineer course can easily balance their work schedules and study goals. They will get the flexibility to choose their batches from multiple timings on both weekdays and weekends."
                    },
                    {
                        "q": "Why should I join Learnbay’s MasterTrack Program?",
                        "a": "If you’re an IT professional, enrolling in our MasterTrack program can be advantageous for you -",
                        "list": [
                            "3-Year flexi subscription to upgrade your skills and evolve",
                            "AI Co-Lab experience in tackling trending FDE-focused projects",
                            "BYOP+Mentorship to resolve your own issues under a mentor’s guidance",
                            "IBM and Microsoft credentials to validate your AI skills"
                        ]
                    }
                ]
            },
            {
                "id": "payments",
                "label": "Payments and Scholarships",
                "items": [
                    {
                        "q": "What is the course fee for the Forward Deployed Engineer course?",
                        "a": "The Forward Deployed Engineer course costs ₹1,59,000 + 18% GST."
                    },
                    {
                        "q": "What financing options are available for the FDE course?",
                        "a": "No-cost EMI starts at ₹7,999 a month, with 6, 9 and 12-month plans available."
                    }
                ]
            },
            {
                "id": "projects",
                "label": "Projects and AI Co-Lab",
                "items": [
                    {
                        "q": "What is AI Co-Lab at Learnbay?",
                        "a": "AI Co-Lab is an open learning platform where learners work on FDE and Agentic AI-specific projects in real-time. Learners co-create and collaborate with AI startups to address real-world business problems in diverse domains."
                    },
                    {
                        "q": "What benefits can I expect from the AI Co-Lab project work?",
                        "a": "Learners will work with AI startups and real-time projects that will help them with the following benefits -",
                        "list": [
                            "Reliable real-world experience in addressing Agentic AI and Generative AI-driven challenges",
                            "AI project certification",
                            "Industry-wide recognition of AI skills"
                        ]
                    },
                    {
                        "q": "Are there opportunities to work on live industry projects?",
                        "a": "Yes. Tech professionals opting for the forward deployed engineer certification program ensure real-time development of advanced AI capabilities. Learners can work on Agentic AI projects to address core challenges while collaborating with AI startups."
                    },
                    {
                        "q": "How does Learnbay’s project-based preparation with AI Co-Lab help professionals?",
                        "a": "AI Co-Lab-powered project-based preparation at Learnbay helps you build your career as a forward deployed engineer. You can add such real-world skills to your resume and answer interview questions with actual insights."
                    },
                    {
                        "q": "Can I choose my capstone project, or are projects assigned?",
                        "a": "You can choose projects useful to your domain, career interests, and goals. Additionally, you will work on AI startup projects and can even Bring Your Own Project (BYOP) to work on."
                    }
                ]
            },
            {
                "id": "certifications",
                "label": "Certifications",
                "items": [
                    {
                        "q": "Is certification essential for becoming a certified forward deployed AI engineer?",
                        "a": "Yes. The modern business landscape demands real-time expertise in AI-driven systems to efficiently address key problems. Certification from AI startups will help professionals strengthen their positions with industry exposure. Learnbay’s FDE program, certified with IIT Patna, IBM & Microsoft, will validate forward deployed engineer skills, unlocking promising opportunities."
                    },
                    {
                        "q": "What certifications will I receive in the FDE course?",
                        "a": "Tech professionals enrolling in the forward deployed engineer course will earn these certificates -",
                        "list": [
                            "IIT Patna certification, in collaboration with Vishlesan I-Hub Foundation",
                            "IBM GenAI certification",
                            "Microsoft collaboration certification",
                            "Apart from this, learners will also get an industry-recognized project certification"
                        ]
                    }
                ]
            },
            {
                "id": "jobs",
                "label": "Job Assistance",
                "items": [
                    {
                        "q": "Do you offer career assistance services after course completion?",
                        "a": "Yes. Professionals enrolling in our forward deployed engineer certification program can avail themselves of reliable placement services. Here you will get -",
                        "list": [
                            "Mock interview sessions",
                            "1:1 doubt-clearing",
                            "Resume optimization",
                            "Dedicated job calls from industry partners"
                        ]
                    },
                    {
                        "q": "Who is eligible for the career assistance program at Learnbay?",
                        "a": "This course is custom-built for tech professionals. That means developers, Solution Architects, System Admins, and Support Engineers looking to lead the shift into FDE roles are perfect for this course."
                    },
                    {
                        "q": "How many interview calls will I get at Learnbay?",
                        "a": "Learners pursuing the FDE course will get endless interview calls from our top allied partners."
                    },
                    {
                        "q": "How long will I get job referrals?",
                        "a": "Learners must qualify themselves to get exciting job referrals. Once you complete the course with the required scores, you will get job referrals from us to get placed as a certified forward deployed engineer across 350+ industry partners."
                    }
                ]
            },
            {
                "id": "mentorships",
                "label": "Mentorships",
                "items": [
                    {
                        "q": "Can I reach out to my mentors for doubt-clearing during or after the course?",
                        "a": "Yes. Learners enrolling in the FDE course can reach out to their mentors for 1:1 doubt-clearing. The mentors help learners understand advanced AI concepts and agentic workflows properly, which will help them handle real-world projects."
                    },
                    {
                        "q": "Do the mentors take live classes or play recorded sessions during the training?",
                        "a": "Learnbay offers 100% live online and hybrid classes where you will learn key concepts and work on projects via AI Co-Lab. Mentors will offer 100% live instructor-led training sessions to help you grasp advanced Agentic AI concepts. Even in hybrid training modes, learners will get online sessions from respective mentors during coursework."
                    },
                    {
                        "q": "How long can I get the mentorship facility?",
                        "a": "Our mentors provide 100% live online training or hybrid sessions until you complete the course. In addition, we offer a 3-year flexi pass to our learners, where they can get uninterrupted mentorship. Our mentorship facility covers training sessions, doubt-clearing, project work, and placements."
                    },
                    {
                        "q": "Can professionals choose to study with their desired mentors at Learnbay?",
                        "a": "Anyone opting for the Forward Deployed Engineer course can choose their desired mentors. In case learners are not satisfied with their mentors, they can ask for a change."
                    }
                ]
            },
            {
                "id": "support",
                "label": "Support",
                "items": [
                    {
                        "q": "How can I contact technical support if I face any problems with the course platform?",
                        "a": "Once you register for the course, you will get uninterrupted technical assistance to address your queries. You can also reach Learnbay’s service providers to resolve any issues related to login, sessions, projects, chat, or course materials."
                    },
                    {
                        "q": "Is there a discussion forum or community for learners to communicate and seek support?",
                        "a": "Learners will have access to Learnbay’s customized learning app with detailed information about training sessions, projects at AI Co-Lab, and mentors. Here, learners can discuss their queries related to coursework and projects."
                    },
                    {
                        "q": "What is the interview preparation process?",
                        "a": "Learners opting for the FDE course will get 5+ mock interview sessions conducted by top industry experts, focusing on advanced AI capabilities, AI system design and Agentic workflow questions."
                    }
                ]
            }
        ],
    },
    jsonLd: {
        workload: "PT6H",
        price: "159000",
        prerequisites: "This program is suitable for tech professionals with a minimum of 1 year of IT work experience. Software developers, solution architects, system administrators, and support engineers looking to move into Forward Deployed AI Engineering are the ideal candidates.",
    },
    // hub-and-spoke (plan SEO-08, 4 Dec 2026): the program page links down to its city pages and comparison guides
    explore: {
        h2: "Find the FDE Course in Your City",
        sub: "Each city page covers the local Learnbay centre, who is hiring forward deployed engineers in that city, and the batch timings.",
        cities: {
            label: "FDE course by city",
            items: [
                // the all-India page (client, 7 Dec 2026) owns "forward deployed engineer course in India"
                { label: "FDE Course in India", href: "/artificial-intelligence/forward-deployed-engineer-course-in-india" },
                { label: "FDE Course in Bangalore", href: "/artificial-intelligence/forward-deployed-engineer-course-in-bangalore" },
                { label: "FDE Course in Hyderabad", href: "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad" },
                { label: "FDE Course in Pune", href: "/artificial-intelligence/forward-deployed-engineer-course-in-pune" },
                { label: "FDE Course in Delhi", href: "/artificial-intelligence/forward-deployed-engineer-course-in-delhi" },
                { label: "FDE Course in Chennai", href: "/artificial-intelligence/forward-deployed-engineer-course-in-chennai" },
            ],
        },
        guides: {
            label: "Compare FDE programs and plan your move",
            items: [
                // the three FDE career guides (4 Dec 2026), each owning a keyword this page does not target
                { label: "What Is a Forward Deployed Engineer?", href: "/blogs/what-is-a-forward-deployed-engineer", note: "The role explained: what FDEs do day to day, the skills they need and who hires them." },
                { label: "Forward Deployed Engineer Salary in India", href: "/blogs/forward-deployed-engineer-salary-in-india", note: "Pay by source, experience and city, with every figure linked to where it was published." },
                { label: "Forward Deployed Engineer Roadmap", href: "/blogs/forward-deployed-engineer-roadmap", note: "The step-by-step path from software or IT work into an FDE role." },
                { label: "FDE Courses in India, Ranked", href: "/blogs/best-forward-deployed-engineer-courses-in-india", note: "The national guide: syllabi, fees and placement support of India's FDE programs, side by side." },
                { label: "FDE Courses in Bangalore, Compared", href: "/blogs/best-forward-deployed-engineer-courses-in-bangalore", note: "Programs open to Bangalore learners, scored on the same seven criteria." },
                { label: "FDE Courses in Hyderabad, Compared", href: "/blogs/best-forward-deployed-engineer-courses-in-hyderabad", note: "Options for Hyderabad engineers, with the city's FDE job market." },
                { label: "FDE Courses in Pune, Compared", href: "/blogs/best-forward-deployed-engineer-courses-in-pune", note: "What Pune learners can choose from, and who each program suits." },
                { label: "FDE Courses in Delhi NCR, Compared", href: "/blogs/best-forward-deployed-engineer-courses-in-delhi", note: "Programs open to Delhi NCR learners, reviewed one by one." },
                { label: "FDE Courses in Chennai, Compared", href: "/blogs/best-forward-deployed-engineer-courses-in-chennai", note: "Chennai's FDE options, with fees, formats and placement terms." },
            ],
        },
    },
};
