import { ASSET } from "@/v3/lib/asset";

const CDN = "https://d32and0ii3b8oy.cloudfront.net";

export const genaiMasterProgram = {
    slug: "genai-and-agentic-ai-master-program",
    interest: "Generative AI",
    meta: {
        title: "GenAI & Agentic AI Master Program for Professionals - Learnbay",
        description: "Advance your career with Learnbay’s GenAI & Agentic AI Master Program for Working Professionals. Build AI agents, RAG, & LLMOps projects with career support.",
        canonical: "https://www.learnbay.co/genai-and-agentic-ai-master-program",
        ogImage: `${CDN}/adlearnbay/og-twitter-Learnbay_logo.webp`,
    },
    breadcrumb: [
        { label: "Home", href: "/" },
        { label: "Programs", href: "/#programs" },
        { label: "GenAI & Agentic AI Master Program", href: "/genai-and-agentic-ai-master-program" },
    ],
    hero: {
        h1: "Generative AI and Agentic AI Master Program for Working Professionals",
        tagline: "Integrated with AI Co-Lab Experience and BYOP",
        points: ["Learn to integrate GenAI into your existing software stack.", "Build Autonomous AI Agents"],
        certLabel: "Earn Industry-Ready Certification from",
        certLogos: [
            // the live hero uses white logos on a dark band; the light hero uses the same marks in colour
            { src: `${ASSET}/images/figma/partner-microsoft.webp`, alt: "Microsoft", width: 306, height: 68 },
            { src: `${ASSET}/images/figma/partner-ibm.webp`, alt: "IBM", width: 181, height: 68 },
        ],
        facts: [
            { label: "Duration", value: "9 months" },
            { label: "Training format", value: "Live Online / Hybrid" },
            { label: "Eligibility", value: "1+ years of IT experience" },
            { label: "Program fee", value: "₹ 1,59,000 + 18% GST" },
            { label: "Payment", value: "No Cost EMI Available" },
            { label: "Certification", value: "Microsoft and IBM" },
        ],
        // AI-generated illustrative hero art (public/images/genai/MANIFEST.md); never tied to a name.
        art: {
            src: `${ASSET}/images/genai/hero-profile-960.webp`,
            srcSet: `${ASSET}/images/genai/hero-profile-640.webp 640w, ${ASSET}/images/genai/hero-profile-960.webp 960w, ${ASSET}/images/genai/hero-profile-1254.webp 1254w`,
            alt: "",
            emitter: { x: 0.5, y: 0.25, rx: 0.17, ry: 0.08 },
            orbit: { x: 0.58, y: 0.42, r: 0.4 },
            // all six are taught in this syllabus (Vector DB / RAG / LangGraph / MCP / fine-tuning / guardrails)
            chips: ["Vector DB", "RAG", "LangGraph", "MCP", "Fine-tuning", "Guardrails"],
        },
    },
    alumni: {
        h2Before: "Alumni in ",
        h2Number: "350+",
        h2After: " Companies, You're Next!",
        cta: "Get personalized career report →",
        logos: [
            ["micro_ss1", "Microsoft"], ["amaz-a", "Amazon"], ["meta-1", "Meta"], ["brillo-1", "Brillio"], ["frac-1", "Fractal"], ["genp-1", "Genpact"],
            ["razorpa", "Razorpay"], ["ey-1", "EY"], ["brid-2", "Bridgei2i"], ["ola-2", "Ola"], ["mu-2", "Mu Sigma"], ["well-1", "Wells Fargo"],
        ].map(([f, alt]) => ({ src: `${CDN}/web/s3_main/new-UI/${f}.webp`, alt, width: 160, height: 48 })),
    },
    overview: {
        h3: "From Learning to Placement",
        sub: "We've got you covered",
        stats: [
            { value: "300+ Hours", label: "of Live Instructor-Led Classes" },
            { value: "40+ Guided", label: "Skill focused Hands-On Projects", body: "Solve real AI/GenAI challenges from startups and add industry-certified projects to your portfolio." },
            { value: "3 Years", label: "Flexible Subscription", body: "Learn at your pace with unlimited access." },
            { value: "1-on-1", label: "Personalized Support", body: "Doubt Clearing with Mentors, get help whenever needed." },
        ],
        h4: "From Day One to Dream Role - We’re with you",
        cards: [
            { kicker: "Top companies", title: "Alumni working in 350+ Companies", body: "Set your preferences and unlock access to top tech and product-based companies hiring across domains." },
            { kicker: "Project support", title: "Get a dedicated mentor", body: "Work 1-on-1 with an experienced project mentor who will guide you through real-world scenarios, help debug challenges, and ensure your projects are industry-ready." },
            { kicker: "GenAI + Agentic AI", title: "Build with LangChain, RAG & AutoGPT", body: "Work hands-on with cutting-edge GenAI tools and frameworks used in real-world enterprise applications." },
            { kicker: "AI Co-lab", title: "Build Startup-Driven Projects", body: "Unlike case studies, you’ll solve actual startup problems in GenAI & Agentic AI - impacting real products and users. Endorsed by startup collaborators." },
        ],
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
        h2Before: "Achieve career goals with ",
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
                "title": "Smart Hiring Tool for recruitment",
                "description": "An AI tool to screen resumes, match candidates to jobs, and draft job descriptions. It uses LangChain to analyze resumes and Hugging Face for understanding job requirements, saving time in recruitment.",
                "duration": "8 hours",
                "icon": "https://d32and0ii3b8oy.cloudfront.net/web/s3_main/Course-home/project-61.webp"
            },
            {
                "rank": "#2",
                "title": "Financial Report Generator using GenAI tools",
                "description": "Automatically create clear financial reports from raw data like balance sheets. LangChain summarizes key insights, while Hugging Face helps with data analysis and clarity.",
                "duration": "8 hours",
                "icon": "https://d32and0ii3b8oy.cloudfront.net/web/s3_main/Course-home/project-21.webp"
            },
            {
                "rank": "#3",
                "title": "Project Performance Dashboard",
                "description": "Track and analyze the progress of projects in real time. This tool provides insights into timelines, budgets, and risks, enabling better decision-making and project management",
                "duration": "8 hours",
                "icon": "https://d32and0ii3b8oy.cloudfront.net/web/s3_main/Course-home/project-31.webp"
            },
            {
                "rank": "#4",
                "title": "Employee Feedback Insights",
                "description": "Analyze employee feedback and surveys for trends and sentiments. LangChain processes responses, and Hugging Face identifies sentiments, helping HR make better decisions.",
                "duration": "8 hours",
                "icon": "https://d32and0ii3b8oy.cloudfront.net/web/s3_main/Course-home/project-61.webp"
            }
        ],
    },
    comparison: {
        h2: "Others Vs Learnbay",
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
        h2: "Explore our Syllabus",
        sub: "Curriculum is specifically engineered to meet the expectations of leading tech companies",
        // Learnbay (2 Dec 2026): beginners welcome; was "You should have knowledge of Python, Machine Learning, & Deep Learning."
        prerequisite: "Course Prerequisites: None. Open to beginners, with Python taught from the basics in Module 1.",
        modules: [
            {
                "title": "Induction & Orientation",
                "duration": "3 Days",
                "subtitle": "Program onboarding",
                "chapters": [
                    {
                        "title": "Induction + Orientation",
                        "topics": [
                            "Overview Of AI, Generative AI, And Agentic AI",
                            "Career Paths And Role Mapping For AI Professionals",
                            "LinkedIn Profile Optimization For AI & Tech Hiring",
                            "Using Python Colab For Hands-On Learning",
                            "Learning Workflow, Tools, And Program Onboarding"
                        ]
                    }
                ]
            },
            {
                "title": "Module 1 – Python for GenAI",
                "duration": "1.5 Months",
                "subtitle": "Python for GenAI",
                "chapters": [
                    {
                        "title": "Core Python",
                        "topics": [
                            "Variables",
                            "Store values in various data types",
                            "Dynamic assign / reassign variables",
                            "Python naming conventions for maintainable code",
                            "Numeric types: int, float, complex.",
                            "Text handling using str and string methods.",
                            "Collections: list, tuple, set, dict.",
                            "Mutable vs immutable data behavior."
                        ]
                    },
                    {
                        "title": "Loops",
                        "topics": [
                            "Iteration using for and while loops.",
                            "Sequence traversal with range(), enumerate(), zip().",
                            "Optimizing iterations for data processing tasks."
                        ]
                    },
                    {
                        "title": "Control Statements",
                        "topics": [
                            "Conditional logic using if, elif, else.",
                            "Comparison operators (==, !=, <, >, <=, >=).",
                            "Logical operators (and, or, not).",
                            "Flow control using break, continue.",
                            "Building decision trees for real-world logic handling."
                        ]
                    },
                    {
                        "title": "Functions",
                        "topics": [
                            "Creating reusable logic blocks using def and return.",
                            "Passing parameters using positional and keyword arguments.",
                            "Anonymous function with Lambda"
                        ]
                    },
                    {
                        "title": "Advanced Python",
                        "topics": [
                            "File Handling",
                            "Reading and writing files using open(), read(), write().",
                            "Handling text, CSV, and JSON files for data pipelines.",
                            "Working with file paths using os and pathlib."
                        ]
                    },
                    {
                        "title": "Regex",
                        "topics": [
                            "Pattern matching using re.search(), re.findall(), re.sub().",
                            "Cleaning and extracting text data from logs, emails, and documents.",
                            "Using regex tokens: \\d, \\w, +, *, ^, $, groups."
                        ]
                    },
                    {
                        "title": "Exceptional Handling",
                        "topics": [
                            "Custom exceptions handling using try, except, finally.",
                            "Common exceptions.",
                            "Preventing pipeline failures in production code."
                        ]
                    },
                    {
                        "title": "OOP’s",
                        "topics": [
                            "Creating classes and objects using class and __init__.",
                            "Instance variables vs class variables.",
                            "Methods and object behavior modeling.",
                            "Inheritance and method overriding."
                        ]
                    },
                    {
                        "title": "NumPy",
                        "topics": [
                            "Creating arrays using array, arange, linspace.",
                            "Array operations: indexing, slicing, reshaping.",
                            "Vectorized computations for performance.",
                            "Mathematical functions: mean, sum, std, dot.",
                            "Broadcasting and handling multi-dimensional data."
                        ]
                    },
                    {
                        "title": "Pandas",
                        "topics": [
                            "Working with Series and DataFrame.",
                            "Reading data from CSV, Excel, JSON.",
                            "Data cleaning: missing values, duplicates, type casting.",
                            "Filtering, sorting, and conditional selections.",
                            "Grouping and aggregation using groupby.",
                            "Feature preparation for ML and GenAI pipelines."
                        ]
                    },
                    {
                        "title": "Matplotlib",
                        "topics": [
                            "Creating line, bar, scatter, histogram plots etc.",
                            "Customizing labels, titles, legends, and axes.",
                            "Visualizing trends and distributions in datasets."
                        ]
                    },
                    {
                        "title": "Seaborn",
                        "topics": [
                            "Statistical plots: boxplot, violinplot, countplot.",
                            "Relationship analysis using pairplot and heatmap.",
                            "Visualizing correlations and feature importance.",
                            "Styling plots for reports and dashboards."
                        ]
                    }
                ]
            },
            {
                "title": "Module 2 – Foundation for GenAI",
                "duration": "1 Months",
                "subtitle": "ML & NLP Foundations",
                "chapters": [
                    {
                        "title": "ML Fundamentals",
                        "topics": [
                            "Basic of ML",
                            "Supervised vs Unsupervised learning paradigms.",
                            "Features, labels, training, validation, and test sets.",
                            "Bias–variance trade-off and model generalization.",
                            "Overfitting and underfitting with real examples.",
                            "End-to-end ML workflow used in industry projects."
                        ]
                    },
                    {
                        "title": "Regression Analysis",
                        "topics": [
                            "Linear Regression",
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
                            "Topic Modeling",
                            "Latent Dirichlet Allocation (LDA).",
                            "Latent Semantic Techniques (LSA/LST).",
                            "Part-of-Speech Tagging (POS)",
                            "NLP Evaluation Metrics"
                        ]
                    },
                    {
                        "title": "Transformer – BERT Model",
                        "topics": [
                            "Transformer architecture: Encoder–Decoder blocks.",
                            "Multi-head self-attention mechanism.",
                            "Positional encoding concepts.",
                            "BERT pre-training objectives: MLM and NSP.",
                            "Use cases of BERT in real NLP systems."
                        ]
                    }
                ]
            },
            {
                "title": "Module 3 – Advanced Generative AI",
                "duration": "2 Months",
                "subtitle": "Generative AI & LLMs",
                "chapters": [
                    {
                        "title": "Fundamentals of GenAI",
                        "topics": [
                            "Difference Between Predictive AI And Generative AI.",
                            "Generative Modeling Concepts And Probability Distributions.",
                            "Pre-training vs Fine-tuning Paradigms.",
                            "Foundation Models And Their Role In Modern AI Systems."
                        ]
                    },
                    {
                        "title": "Use cases",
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
                            "Tokenization and Context Windows.",
                            "Inference Parameters: Temperature, Top-p, Max Tokens.",
                            "Hallucination And Limitations Of LLMs.",
                            "Cost And Latency Considerations In Production."
                        ]
                    },
                    {
                        "title": "Hugging Face",
                        "topics": [
                            "Transformers Library For NLP And GenAI",
                            "Pre-trained Models Hub And Model Cards",
                            "Tokenizers And Pipeline APIs",
                            "Fine-tuning Models Using Hugging Face Trainer"
                        ]
                    },
                    {
                        "title": "RAG (Retrieval Augmented Generation)",
                        "topics": [
                            "Vector DB",
                            "Multimodal RAG",
                            "Graph RAG",
                            "RAG Evaluation Metrics"
                        ]
                    },
                    {
                        "title": "Langchain / Llama Index",
                        "topics": [
                            "Prompt Templates And Output Parsers",
                            "Chains And Sequential Workflows",
                            "Agents And Tool Calling",
                            "Integration With Vector Databases And APIs",
                            "Embed and store documents in vector DBs (Pinecone, FAISS,Chroma, etc.)",
                            "Retrieve relevant chunks based on a user query",
                            "Format the retrieved chunks as context for the LLM"
                        ]
                    },
                    {
                        "title": "Fine tuning",
                        "topics": [
                            "Full Fine-Tuning vs Parameter-Efficient Fine-Tuning (PEFT)",
                            "LoRA And QLoRA Techniques",
                            "Instruction Fine-Tuning",
                            "Dataset Preparation And Labeling Remotely",
                            "Overfitting Risks And Mitigation Strategies"
                        ]
                    },
                    {
                        "title": "Fundamental Generative Models: GAN And VAE",
                        "topics": [
                            "Generative Adversarial Networks Architecture",
                            "Variational Autoencoders And Latent Space Learning",
                            "Use Cases In Image And Data Generation"
                        ]
                    },
                    {
                        "title": "Stable Defusion",
                        "topics": [
                            "Diffusion Model Fundamentals",
                            "Text-to-Image Generation Pipelines",
                            "Prompt Control And Image Conditioning",
                            "Fine-Tuning Diffusion Models (DreamBooth, LoRA)"
                        ]
                    },
                    {
                        "title": "Flux Framework",
                        "topics": [
                            "Image And Creative Generation Workflows",
                            "High-quality Diffusion-based Outputs"
                        ]
                    },
                    {
                        "title": "LLMOp’s",
                        "topics": [
                            "Model Versioning And Prompt Version Control",
                            "Monitoring LLM Outputs In Production",
                            "Cost Tracking And Optimization",
                            "Evaluation Pipelines For LLM Applications",
                            "Deployment Strategies For GenAI Systems"
                        ]
                    },
                    {
                        "title": "Azure OpenAI",
                        "topics": [
                            "Azure OpenAI Service Architecture",
                            "Model Deployment And Endpoint Management",
                            "Enterprise Security And Compliance",
                            "Integrating Azure OpenAI With Applications"
                        ]
                    }
                ]
            },
            {
                "title": "Module 4 – Agentic AI & Automation",
                "duration": "1.5 Months",
                "subtitle": "Agentic AI & Autonomous Systems",
                "chapters": [
                    {
                        "title": "Understanding Agentic AI and Autonomous Agents",
                        "topics": [
                            "Difference Between LLM Applications And Agent-Based Systems",
                            "Autonomous Decision-Making And Goal-Oriented Agents",
                            "Single-Agent vs Multi-Agent Architectures"
                        ]
                    },
                    {
                        "title": "Key components of Agentic AI",
                        "topics": [
                            "Agent Roles, Goals, And Task Decomposition",
                            "Planning, Reasoning, And Execution Loops",
                            "Tool Calling And External System Integration",
                            "Memory Types: Short-Term, Long-Term, And Episodic Memory",
                            "Feedback Loops And Self-Reflection Mechanisms",
                            "Failure Handling And Recovery Strategies"
                        ]
                    },
                    {
                        "title": "AutoGen",
                        "topics": [
                            "Multi-Agent Conversation Design",
                            "Role-Based Agent Collaboration",
                            "Task Delegation And Message Passing",
                            "Use Cases For Autonomous Workflows"
                        ]
                    },
                    {
                        "title": "CrewAI",
                        "topics": [
                            "Team-Based Agent Orchestration",
                            "Role Assignment And Hierarchical Agents",
                            "Workflow Automation Using Crews"
                        ]
                    },
                    {
                        "title": "LangGraph",
                        "topics": [
                            "State-Based Agent Workflows",
                            "Directed Graph Execution For Agents",
                            "Conditional Routing And Branching Logic",
                            "Multi-Step Planning And Execution Graphs",
                            "Error Handling And Retry Mechanisms"
                        ]
                    },
                    {
                        "title": "MCP (Model Context Protocol) / ACP / A2A",
                        "topics": [
                            "Model Context Protocol (MCP) Fundamentals",
                            "Agent Communication Protocol (ACP)",
                            "Agent-to-Agent (A2A) Interaction Patterns",
                            "Context Sharing Across Distributed Agents",
                            "Secure Context Exchange Between Models",
                            "Enterprise Interoperability Standards For Agents"
                        ]
                    },
                    {
                        "title": "No-Code/Low-Code AI Agent Basics",
                        "topics": [
                            "Build AI agents using drag-and-drop workflow builders",
                            "Automate tasks, approvals, and decision flows without coding",
                            "Evaluate feasibility, cost, and business ROI of AI agents",
                            "Work confidently with tech teams to scale AI faster"
                        ]
                    },
                    {
                        "title": "Ethics And Safety In Agentic AI",
                        "topics": [
                            "Autonomous Agent Risk Assessment",
                            "Bias, Hallucination, And Decision Transparency",
                            "Human-in-the-Loop Control Mechanisms",
                            "Compliance And Responsible AI Guidelines",
                            "GuardRail"
                        ]
                    },
                    {
                        "title": "AWS Bedrock",
                        "topics": [
                            "Foundation Models Available In Bedrock",
                            "Building Agents Using Bedrock APIs",
                            "Tool Invocation And Workflow Automation",
                            "Security, IAM, And Enterprise Controls",
                            "Integrating Bedrock With AWS Services"
                        ]
                    }
                ]
            },
            {
                "title": "Module 5 – LLMOP’s & Production Deployment",
                "duration": "1 Months",
                "subtitle": "LLMOP’s & Production Deployment",
                "chapters": [
                    {
                        "title": "LLM Lifecycle, Versioning & Deployment Basics",
                        "topics": [
                            "End-to-end LLM lifecycle from development to production.",
                            "Model and prompt versioning using evaluation traces.",
                            "API-based LLM deployment using FastAPI and OpenAI / Azure OpenAI endpoints."
                        ]
                    },
                    {
                        "title": "Containerization & Inference Serving",
                        "topics": [
                            "Packaging GenAI applications for consistent deployment.",
                            "Serving LLM-powered APIs using containers.",
                            "Localand cloud-ready inference setups."
                        ]
                    },
                    {
                        "title": "RAG & Agent Deployment Pipelines",
                        "topics": [
                            "Deploying Retrieval-Augmented Generation pipelines reliably.",
                            "Vector database operations for production workloads.",
                            "Deploying agent workflows with tool calling and state handling."
                        ]
                    },
                    {
                        "title": "Monitoring, Cost Optimization & Reliability",
                        "topics": [
                            "Tracking latency, token usage, and failures.",
                            "Prompt evaluation and trace-based monitoring.",
                            "Cost optimization, rollback, and safe production controls."
                        ]
                    }
                ]
            },
            {
                "title": "Module 6 – Ethics, Guardrails & Responsible AI",
                "duration": "2 Weeks",
                "subtitle": "Ethics, Guardrails & Responsible AI",
                "chapters": [
                    {
                        "title": "Responsible AI Foundations & Risk Awareness",
                        "topics": [
                            "Understanding bias, hallucination, and misuse risks in GenAI systems.",
                            "Transparency, explainability, and accountability in AI decisions.",
                            "Enterprise expectations for ethical AI adoption."
                        ]
                    },
                    {
                        "title": "Safety Guardrails & Human-in-the-Loop Controls",
                        "topics": [
                            "Input and output validation strategies.",
                            "Policy enforcement, prompt restrictions, and fallback handling.",
                            "Human approval loops for high-risk AI actions."
                        ]
                    },
                    {
                        "title": "Governance, Compliance & Audit Readiness",
                        "topics": [
                            "Monitoring AI behavior in production.",
                            "Audit logs, traceability, and decision documentation.",
                            "Aligning GenAI systems with enterprise and regulatory standards."
                        ]
                    }
                ]
            }
        ],
    },
    certification: {
        eyebrowH3: "Industry Recognized Certification Course",
        h2: "Certification in Collaboration with Microsoft",
        points: [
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
                "title": "Certification from IBM in Generative AI",
                "points": [
                    "Globally recognized certification directly from IBM.",
                    "Expertise in IBM Watsonx and GenAI frameworks.",
                    "Enhance your AI profile for leading tech employers worldwide."
                ]
            }
        ],
        deck: [
            { src: `${ASSET}/images/figma/cert-learnbay-completion.webp`, alt: "Sample Learnbay certificate of completion", width: 560, height: 397 },
            { src: `${CDN}/web/s3_main/learnbayMain/new-project-cer-s.webp`, alt: "Sample capstone project certificate", width: 300, height: 270 },
            { src: `${ASSET}/images/figma/cert-ibm-genai.webp`, alt: "Sample IBM Generative AI Certificate Program certificate", width: 560, height: 409 },
            { src: `${CDN}/web/s3_main/learnbayMain/Azure%2BAI%2BFundamentals.png`, alt: "Microsoft Azure AI Fundamentals certification", width: 330, height: 260 },
        ],
    },
    fee: {
        h2: "Fee & Batch Details",
        mode: "Live online classes",
        benefits: ["Live online interactive sessions", "1:1 online Doubt Session with experts", "Online Capstone projects", "Virtual Mock interviews"],
        fee: "₹ 1,59,000",
        gst: "+ 18% GST",
        emi: "No Cost EMI Available",
        emiDetail: "You can pay course fees in installments under a no-cost EMI option in 6, 9, or 12 months. You can also opt for interest-free loans, credit cards, or UPI with the necessary documents (Aadhaar card, PAN card, and salary slip).",
        /* live fee benefits, plus the live 3-Year Flexi Pass and Microsoft / IBM certification facts */
        included: [
            "Live online interactive sessions",
            "1:1 online Doubt Session with experts",
            "Online Capstone projects",
            "Virtual Mock interviews",
            "3-Year Flexi Pass",
            "Microsoft and IBM certification",
        ],
        /* the live FAQ states 6, 9 or 12 months; no per-month amounts are published */
        emiTiles: ["6-month no-cost EMI", "9-month no-cost EMI", "12-month no-cost EMI"],
    },
    admission: {
        h2: "Admission Process",
        body: "Our 3-step admission process clearly guides you through checking your eligibility, selecting the right course via expert counselling, and smoothly completing your enrollment. It's designed for simplicity and clarity.",
        /* step names are live; the one-line descriptions are new microcopy pending client approval */
        steps: [
            { title: "Evaluation Call", line: "A counsellor reviews your background and goals." },
            { title: "Screening Call", line: "An expert confirms your eligibility and the right course for you." },
            { title: "Block your seat", line: "Complete your enrollment to reserve a place in the cohort." },
        ],
        cta: "Request a Demo Class",
        next: "Not ready to apply yet? Join a demo class first.",
    },
    faq: {
        h2: "Frequently Asked Questions",
        sub: "Everything you need to know about the course and curriculum.",
        groups: [
            {
                "id": "course",
                "label": "Course-Related",
                "items": [
                    {
                        "q": "Can I do a Gen AI and Agentic AI Course at Learnbay?",
                        "a": "Yes, mid-career working professionals with a minimum of 1+ years of IT experience can pursue our Gen AI Program. Apart from this, one must have a basic understanding of Python, ML, and Deep Learning."
                    },
                    {
                        "q": "Can I pursue a Generative AI course while having a full-time job or from a different time zone?",
                        "a": "Yes. Working professionals can enroll in a Generative AI course online and get the flexibility of balancing their work-study obligations. This course offers 100% live online interactive sessions. Experts can choose and plan their batches for weekday or weekend sessions."
                    },
                    {
                        "q": "Are there any hands-on labs or practical tasks in the course modules?",
                        "a": "Yes. The Generative AI course focuses on project-based learning. Here, you will work on real-time AI startup projects to tackle GenAI and Agentic AI challenges and gain insights."
                    },
                    {
                        "q": "Is a Gen AI course for working professionals worth it?",
                        "a": "Pursuing a Generative AI course for working professionals is a notable career investment. Working professionals can design GenAI applications, build AI agents, and integrate LLMs for smooth workflows. Also, earning IBM credentials and working with real-time AI startups can escalate career success metrics with exciting gains."
                    },
                    {
                        "q": "What is the duration of the Gen AI Course for working professionals?",
                        "a": "The Generative AI course for working professionals comes with a duration of 9 months with live projects."
                    },
                    {
                        "q": "What extra advantages does this Gen AI and Agentic AI program offer?",
                        "a": "Learners joining our Generative AI course online will receive endless career benefits. Apart from this, you will receive extra benefits like –",
                        "list": [
                            "3-year flexi subscription",
                            "BYOP + Mentorship",
                            "AI CoLab experience with 2 AI startup certifications",
                            "IBM Certification",
                            "Career Services Pro (100% placement support)"
                        ]
                    }
                ]
            },
            {
                "id": "domain",
                "label": "Domain Specialization",
                "items": [
                    {
                        "q": "What is domain specialization?",
                        "a": "Domain specialization refers to the process of gaining field expertise in a specific subject or area of interest related to an industry. Domain-specific learning is vital for experts who want to retain their careers with enriched benefits (hikes, bonuses, promotions, etc)."
                    },
                    {
                        "q": "What are the available domain elective options?",
                        "a": "Our GenAI & Agentic AI for working professionals with domain specialization promises a rewarding future. Here, you can choose any two domain electives to transition your role to GenAI & Agentic AI specialists. The available domains are – BFSI, Healthcare, Retail, Cloud & DevOps, Managers & Leaders, Software Developers, Manufacturing."
                    }
                ]
            },
            {
                "id": "payments",
                "label": "Payments and Scholarships",
                "items": [
                    {
                        "q": "What is the cost of the Generative AI course online?",
                        "a": "The Generative AI course costs ₹1,59,000 + 18% GST."
                    },
                    {
                        "q": "Can I pay in installments for the Generative AI Developer Course?",
                        "a": "You can pay course fees in installments under a no-cost EMI option in 6, 9, or 12 months. You can also opt for interest-free loans, credit cards, or UPI with the necessary documents (Aadhaar card, PAN card, and salary slip)."
                    },
                    {
                        "q": "Is there any scholarship/discount available for the Gen AI course online?",
                        "a": "The GenAI and Agentic AI Course for working professionals offers a 15% – 20% discount for early birds. We also offer group discounts as per the following terms and conditions. Group of 2: 5% extra discount, Group of 3: 8% additional discount, Group of 4+: Max 10% discount. Apart from discounts, experts can receive up to a 25% scholarship while enrolling in the course. You can check with our sales team at +91 7795687988 for further details."
                    },
                    {
                        "q": "What is the refund policy for the Advance Gen AI Program at Learnbay?",
                        "a": "Working professionals joining our Generative AI course can cancel anytime with a valid reason. For further details, refer to Learnbay’s Refund/Cancellation Policy."
                    }
                ]
            },
            {
                "id": "projects",
                "label": "Capstone and Real-time Projects",
                "items": [
                    {
                        "q": "How many capstone projects will there be?",
                        "a": "The Generative AI course for working professionals includes 12+ fresh capstone projects to refine domain knowledge."
                    },
                    {
                        "q": "Are there opportunities to work on real industry projects?",
                        "a": "Yes. working professionals can work on AI startup projects to tackle real-world problems and co-create GenAI solutions. Additionally, throughout the program tenure, learners will work on various domain-specific projects followed by 12+ capstone projects."
                    },
                    {
                        "q": "Can I choose my capstone project, or are projects assigned?",
                        "a": "Once you enroll in the Gen AI program for working professionals, you can choose projects best suited to your career roles, interests, and goals. Learners go through group project work under the mentorship of industry experts."
                    }
                ]
            },
            {
                "id": "certifications",
                "label": "Certifications",
                "items": [
                    {
                        "q": "Is there any accredited certification after course completion?",
                        "a": "Yes. Working professionals can accelerate their career growth with industry-recognized certifications from IBM and Microsoft. In addition, they can earn AI startup certifications to validate their GenAI-rich expertise. Altogether, you will receive – IBM Generative AI Certification, Microsoft Azure Certifications, AI CoLab Certifications."
                    },
                    {
                        "q": "How do I receive my certificate, and is it a digital or printed certificate?",
                        "a": "All eligible learners with scores of at least 70% in course tasks and projects can earn globally recognized certificates. Your digitally available certificates will reach you within 7 days."
                    }
                ]
            },
            {
                "id": "jobs",
                "label": "Job Assistance",
                "items": [
                    {
                        "q": "What’s the eligibility for a job assistance program at Learnbay?",
                        "a": "Learners enrolling in this Generative AI course must complete the tasks and projects with a minimum score of 70%. Then they are eligible for a job assistance program at Learnbay to unleash exciting career growth options."
                    },
                    {
                        "q": "How many interview calls will I get at Learnbay?",
                        "a": "working professionals joining our Generative AI course online will get unlimited interview calls from top-trending 350+ industry partners."
                    },
                    {
                        "q": "Can I opt for the Career Services Pro feature?",
                        "a": "Anyone with a minimum score of 70% in course tasks and projects is eligible for the Career Services PRO feature. Under this feature, you will get – 1:1 career-focused mock interviews with 350+ industry partners, Online resume build-up sessions, Promising job referrals from top-ranked MNCs."
                    },
                    {
                        "q": "Do you offer job assistance services after course completion?",
                        "a": "Yes. We offer 100% job assistance services to learners opting for a Gen AI course online. Working professionals can avail themselves of the career services pro benefits once they complete the course. The program supports learners with premium career-enrich perks – from 1:1 interview prep to CV updates."
                    }
                ]
            },
            {
                "id": "mentorships",
                "label": "Mentorships",
                "items": [
                    {
                        "q": "Until when will the students get the mentorship facility?",
                        "a": "working professionals will get mentorship until they complete the course. After completing the course tasks and projects, you can reach out to your mentors for doubt-clearing, career assistance, and project guidance."
                    },
                    {
                        "q": "Can a Learnbay student choose to study with their desired mentor?",
                        "a": "Learnbay has a team of reliable mentors with relevant industry experience. Each learner is assigned a mentor who can justify upskilling and meet a learner’s career goals and interests. If a student does not find the mentor fit for training, he/she can request a new mentor. Learnbay supports quality upskilling; hence, students can change their mentors and study from the ones they desire."
                    },
                    {
                        "q": "Are mentors available for one-on-one or group sessions?",
                        "a": "Yes. Our reliable mentors are available for a 1:1 session for live training, doubt-clearing, and project queries."
                    },
                    {
                        "q": "Are there mentors available to help with coursework and projects?",
                        "a": "Learners enrolling in the Gen AI program for working professionals get the scope of learning under reliable industry training. These mentors are liable for guiding each learner with course tasks and real-time projects at AI CoLab. So, yes, you will get hassle-free help from your mentor while working on fresh capstone projects and course modules."
                    }
                ]
            },
            {
                "id": "support",
                "label": "Support",
                "items": [
                    {
                        "q": "How can I contact technical support if I face any problems with the course platform?",
                        "a": "Once you register for the course, you will get 24×7 learner support that resolves any learning queries. You can call our helpline number to reach the desired service providers who can help you with any technical issues (login, sessions, projects, chat, or course materials) with the course platform."
                    },
                    {
                        "q": "Is there a discussion forum or community for learners to communicate and seek support?",
                        "a": "Learners will get a custom-fit Learnbay app with a list of learners and their mentors mentioned. They can directly reach out to their mentors to resolve queries in case of need and discuss doubts with peers."
                    },
                    {
                        "q": "How long will I get job referrals?",
                        "a": "You are qualified to get job referrals once you complete the course. Under the Career Services Pro package, a learner can avail of continuous job referrals to get placed across 350+ industry partners."
                    }
                ]
            }
        ],
    },
    jsonLd: {
        workload: "P9M",
        price: "159000",
        prerequisites: "No prior experience required. Beginners are welcome; Python is taught from the basics in Module 1.",
    },
};
