/** Generated from the client's syllabus file and checked word for word against the 2027 brochure (29 Dec 2026). Change a word only when the brochure changes. */
export const aiEngineeringData = {
    "name": "AI Engineering with GenAI & Agentic AI",
    "outcomes": [
        "Build LLM apps, RAG systems and multi-agent workflows from scratch",
        "Design AI systems that handle real traffic, cost and failure",
        "Ship with Docker, CI/CD, monitoring and guardrails",
        "Solve DSA and system design problems the way interviews ask them",
        "Show a public portfolio with a live capstone"
    ],
    "tools": [
        "Python",
        "PyTorch",
        "Hugging Face",
        "LangChain",
        "LlamaIndex",
        "LangGraph",
        "CrewAI",
        "Microsoft Agent Framework",
        "MCP",
        "Pinecone",
        "FastAPI",
        "Docker",
        "Kafka",
        "Redis",
        "GitHub Actions",
        "AWS",
        "Azure"
    ],
    "terms": [
        {
            "n": 1,
            "title": "Python for AI Engineering",
            "weeks": "weeks 1-4",
            "line": "Write clean, testable Python that is ready for AI work from the first month.",
            "modules": [
                {
                    "no": "1.1",
                    "title": "Core Python for Engineers",
                    "topics": [
                        "Write readable code that follows team standards",
                        "Variables, numbers, strings, lists, tuples, sets and dictionaries",
                        "Decisions and loops with if, elif, else, for, while, break and continue"
                    ]
                },
                {
                    "no": "1.2",
                    "title": "Functions and Object-Oriented Design",
                    "topics": [
                        "Structure code so that others can extend it",
                        "Functions with flexible arguments, lambda and comprehensions",
                        "Classes, objects, inheritance and method overriding"
                    ]
                },
                {
                    "no": "1.3",
                    "title": "Files, Regex and Error Handling",
                    "topics": [
                        "Turn raw logs into clean, usable records",
                        "Read and write text, CSV and JSON files with pathlib",
                        "Find and clean patterns with regular expressions",
                        "Handle failures with try, except, finally and custom exceptions"
                    ]
                },
                {
                    "no": "1.4",
                    "title": "NumPy, Pandas and Charts",
                    "topics": [
                        "Measure how an application behaves with data",
                        "Fast array maths and broadcasting in NumPy",
                        "Clean, filter, merge and group tables in Pandas",
                        "Clear charts with Matplotlib and Seaborn"
                    ]
                },
                {
                    "no": "1.5",
                    "title": "APIs, Git and AI-Assisted Coding",
                    "topics": [
                        "Work the way modern engineering teams work",
                        "Git and GitHub workflows, and virtual environments",
                        "REST APIs, async basics and data validation with Pydantic",
                        "AI coding assistants: write faster, then review every line"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Log Detective",
                    "body": "Turn thousands of raw server log lines into a clean error report that shows what failed, when and how often.",
                    "tools": [
                        "Python",
                        "regex",
                        "pytest"
                    ]
                },
                {
                    "title": "Your First AI-Powered Service",
                    "body": "Build and test a small service that calls an AI model, checks the reply and handles failure. Your team reviews it on GitHub.",
                    "tools": [
                        "Pydantic",
                        "REST APIs",
                        "Git"
                    ]
                }
            ]
        },
        {
            "n": 2,
            "title": "Foundation for GenAI",
            "weeks": "weeks 5-7",
            "line": "Understand what happens inside the model before you build on top of it.",
            "modules": [
                {
                    "no": "2.1",
                    "title": "Machine Learning Fundamentals",
                    "topics": [
                        "Pick the right model for an engineering problem",
                        "Supervised and unsupervised learning, data splits, bias and variance",
                        "Regression and classification, from first model to final score",
                        "RMSE, precision, recall, F1 and ROC-AUC in plain terms"
                    ]
                },
                {
                    "no": "2.2",
                    "title": "Deep Learning Fundamentals",
                    "topics": [
                        "Debug a network that refuses to learn",
                        "Perceptrons, layers, backpropagation and optimisers",
                        "Train, test and tune a small network in PyTorch"
                    ]
                },
                {
                    "no": "2.3",
                    "title": "NLP Fundamentals",
                    "topics": [
                        "Make software understand messy human text",
                        "Text cleaning, TF-IDF and Word2Vec embeddings",
                        "Named entity recognition, topic modelling and part-of-speech tagging"
                    ]
                },
                {
                    "no": "2.4",
                    "title": "Transformers from the Inside",
                    "topics": [
                        "See why this design powers every modern LLM",
                        "Self-attention, positional encoding, encoders and decoders",
                        "BERT and GPT side by side: when to use each one"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Ticket Sorter",
                    "body": "Train a model that reads support tickets, tags the issue and predicts how urgent it is. Compare a simple model with a fine-tuned one.",
                    "tools": [
                        "PyTorch",
                        "Hugging Face"
                    ]
                }
            ]
        },
        {
            "n": 3,
            "title": "Advanced Generative AI",
            "weeks": "weeks 8-13",
            "line": "Turn language models into products people can use.",
            "modules": [
                {
                    "no": "3.1",
                    "title": "Prompt and Context Engineering",
                    "topics": [
                        "Treat prompts like code: versioned, tested and reviewed",
                        "Predictive and generative AI, foundation models and reasoning models",
                        "Zero-shot, few-shot and step-by-step prompting",
                        "Context engineering: give the model the right facts at the right time",
                        "Reusable templates and scored prompt tests"
                    ]
                },
                {
                    "no": "3.2",
                    "title": "Choosing and Running LLMs",
                    "topics": [
                        "Balance quality, speed and price for each feature",
                        "GPT, Claude, Gemini, Llama and small open models compared",
                        "Tokens, context windows, temperature, top-p, hallucination and cost",
                        "Hugging Face model hub, tokenizers and pipelines"
                    ]
                },
                {
                    "no": "3.3",
                    "title": "Building LLM Applications",
                    "topics": [
                        "Design reliable AI features inside real products",
                        "Structured outputs, function calling and streaming responses",
                        "Conversation memory, plus document, image and audio inputs"
                    ]
                },
                {
                    "no": "3.4",
                    "title": "RAG Engineering",
                    "topics": [
                        "Give your app knowledge the model never had",
                        "Smart chunking, embeddings and vector databases: Pinecone, FAISS and Chroma",
                        "Hybrid search, re-ranking, multimodal RAG, Graph RAG and agentic RAG",
                        "Score every answer for accuracy, relevance and sources"
                    ]
                },
                {
                    "no": "3.5",
                    "title": "LangChain and LlamaIndex",
                    "topics": [
                        "Compose multi-step AI services",
                        "Prompt templates, output parsers, chains and tools",
                        "Connect databases, documents and APIs with LangChain and LlamaIndex"
                    ]
                },
                {
                    "no": "3.6",
                    "title": "Fine-Tuning and Image Models",
                    "topics": [
                        "Adapt an open model to your own domain",
                        "LoRA, QLoRA and instruction tuning, and when not to fine-tune",
                        "Prepare, clean and label training data",
                        "Image generation essentials: GAN, VAE, Stable Diffusion and Flux"
                    ]
                },
                {
                    "no": "3.7",
                    "title": "Enterprise AI on Microsoft Foundry",
                    "topics": [
                        "Connect AI to enterprise applications safely",
                        "Deploy models and manage endpoints with Azure OpenAI in Microsoft Foundry",
                        "Enterprise identity, security and compliance settings"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "Smart Hiring Tool",
                    "body": "Match resumes to job criteria, explain each match and draft interview questions for the recruiter to review.",
                    "tools": [
                        "Function calling",
                        "structured outputs"
                    ]
                },
                {
                    "title": "Ask the Codebase",
                    "body": "Give a team instant answers from thousands of lines of code and documentation, with links to the exact file.",
                    "tools": [
                        "LlamaIndex",
                        "Pinecone",
                        "FastAPI"
                    ]
                }
            ]
        },
        {
            "n": 4,
            "title": "Agentic AI & Automation",
            "weeks": "weeks 14-17",
            "line": "Build software that plans, acts and asks for help when it should.",
            "modules": [
                {
                    "no": "4.1",
                    "title": "How AI Agents Think and Act",
                    "topics": [
                        "Build an agent loop by hand before using a framework",
                        "Goals, roles, planning loops, tool use and self-reflection",
                        "Short-term, long-term and episodic memory",
                        "Failure recovery and safe stopping"
                    ]
                },
                {
                    "no": "4.2",
                    "title": "Reliable Agents with LangGraph",
                    "topics": [
                        "Design agents that recover instead of crashing",
                        "Stateful graphs, conditional routing, checkpoints and retries",
                        "Human approval before high-impact actions"
                    ]
                },
                {
                    "no": "4.3",
                    "title": "Multi-Agent Teams",
                    "topics": [
                        "Split complex work across specialist agents",
                        "CrewAI roles, hierarchies and task delegation",
                        "Microsoft Agent Framework for multi-agent conversations"
                    ]
                },
                {
                    "no": "4.4",
                    "title": "MCP and Agent-to-Agent Systems",
                    "topics": [
                        "Publish your own tools for any AI assistant to use",
                        "Build MCP servers and clients that connect AI to real tools",
                        "Agent-to-agent (A2A) patterns and secure context sharing"
                    ]
                },
                {
                    "no": "4.5",
                    "title": "No-Code and Cloud Agents",
                    "topics": [
                        "Choose between code, low-code and managed platforms",
                        "Drag-and-drop agents in workflow builders such as n8n",
                        "Amazon Bedrock models, agents, IAM and AWS integration",
                        "Feasibility, cost and ROI before you automate"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Code Reviewer That Never Sleeps",
                    "body": "Build an agent that reads a pull request, flags risky changes and suggests fixes. A human approves every change.",
                    "tools": [
                        "LangGraph",
                        "GitHub API"
                    ]
                },
                {
                    "title": "The Incident Response Crew",
                    "body": "Connect a team of agents to your monitoring and ticketing tools, so they can sort an alert and prepare the next step.",
                    "tools": [
                        "MCP",
                        "CrewAI",
                        "n8n"
                    ]
                }
            ]
        },
        {
            "n": 5,
            "title": "LLMOps, Guardrails & Responsible AI",
            "weeks": "weeks 18-20",
            "line": "Take your AI from demo to dependable.",
            "modules": [
                {
                    "no": "5.1",
                    "title": "LLM Deployment",
                    "topics": [
                        "Serve AI to real users",
                        "Model and prompt versioning",
                        "FastAPI services packaged with Docker",
                        "Local and cloud inference, with vLLM and quantisation basics"
                    ]
                },
                {
                    "no": "5.2",
                    "title": "RAG and Agent Pipelines",
                    "topics": [
                        "Automate testing and release for AI features",
                        "Production RAG and vector database operations",
                        "Agent workflows with state, and CI/CD with automated quality checks"
                    ]
                },
                {
                    "no": "5.3",
                    "title": "Observability and Cost Control",
                    "topics": [
                        "Find out why an answer was slow, wrong or expensive",
                        "Trace every call: latency, tokens, errors and cost",
                        "Alerts, rollback and cost control"
                    ]
                },
                {
                    "no": "5.4",
                    "title": "Guardrails, Security and Governance",
                    "topics": [
                        "Break your own AI before an attacker does",
                        "Bias, hallucination and misuse risks",
                        "Guardrails, prompt injection defence and red teaming",
                        "Human approval, audit logs and India's DPDP Act"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "From Laptop to Live",
                    "body": "Ship one of your AI apps with automated tests, monitoring and guardrails. Then attack it and fix what breaks.",
                    "tools": [
                        "Docker",
                        "GitHub Actions",
                        "vLLM"
                    ]
                }
            ]
        },
        {
            "n": 6,
            "title": "AI System Design & Backend Engineering",
            "weeks": "weeks 21-25",
            "line": "Think like an architect and design AI that scales.",
            "modules": [
                {
                    "no": "6.1",
                    "title": "System Design Foundations",
                    "topics": [
                        "High-level and low-level design, and how to explain both",
                        "SOLID principles, design patterns and UML",
                        "Monolith, client-server and microservice trade-offs",
                        "Scalability, reliability and maintainability"
                    ]
                },
                {
                    "no": "6.2",
                    "title": "AI System Design",
                    "topics": [
                        "Model gateways, routing and fallbacks across providers",
                        "Retrieval, memory and orchestration layers",
                        "Reference designs for RAG and multi-agent products",
                        "Trade-offs between cost, latency, accuracy and safety"
                    ]
                },
                {
                    "no": "6.3",
                    "title": "High-Performance APIs and Microservices",
                    "topics": [
                        "FastAPI and gRPC services with async servers",
                        "Request batching and streaming for faster responses",
                        "Queues, circuit breakers and backpressure",
                        "API gateways and unified authentication"
                    ]
                },
                {
                    "no": "6.4",
                    "title": "Data, State and Caching",
                    "topics": [
                        "Choose between SQL, NoSQL and vector stores",
                        "Redis caching, feature stores and session state",
                        "CAP theorem, sharding and replication",
                        "CDNs for fast global delivery"
                    ]
                },
                {
                    "no": "6.5",
                    "title": "Distributed and Event-Driven AI",
                    "topics": [
                        "Event-driven pipelines with Kafka",
                        "Distributed retrieval and load balancing",
                        "Fault tolerance and recovery",
                        "Case studies of large-scale AI systems"
                    ]
                },
                {
                    "no": "6.6",
                    "title": "Platform Engineering and Security",
                    "topics": [
                        "CI/CD, GitOps and safe release strategies",
                        "IAM, secrets and secure access",
                        "Audit logging and compliance readiness",
                        "Multi-environment deployment"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The API That Survives Launch Day",
                    "body": "Build an LLM API that stays fast when traffic jumps, with streaming, queues and rate limits. Prove it with a load test.",
                    "tools": [
                        "FastAPI",
                        "gRPC",
                        "Redis"
                    ]
                },
                {
                    "title": "The Architecture Defence",
                    "body": "Design a multi-tenant AI platform, estimate its cost and defend your choices in a design review.",
                    "tools": [
                        "Kafka",
                        "Redis",
                        "system design diagrams"
                    ]
                }
            ]
        },
        {
            "n": 7,
            "title": "Data Structures & Algorithms",
            "weeks": "weeks 26-29",
            "line": "Sharpen the problem solving that technical interviews test.",
            "modules": [
                {
                    "no": "7.1",
                    "title": "Complexity, Arrays and Hashing",
                    "topics": [
                        "Big O and space complexity made practical",
                        "Array and matrix patterns",
                        "Hash tables and collision handling",
                        "Two-sum, sliding window and frequency problems"
                    ]
                },
                {
                    "no": "7.2",
                    "title": "Linked Lists, Stacks and Queues",
                    "topics": [
                        "Singly, doubly and circular lists",
                        "Loop detection, reversal and merging",
                        "Stacks, queues, deques and priority queues",
                        "Interview patterns for each structure"
                    ]
                },
                {
                    "no": "7.3",
                    "title": "Searching, Sorting and Recursion",
                    "topics": [
                        "Binary search and its variations",
                        "Merge, quick, heap and counting sort",
                        "Divide and conquer",
                        "Backtracking with N-Queens and Sudoku"
                    ]
                },
                {
                    "no": "7.4",
                    "title": "Trees, Tries and Heaps",
                    "topics": [
                        "Traversals, binary search trees and balanced trees",
                        "Lowest common ancestor and serialisation",
                        "Tries for prefix search",
                        "Heaps for top-K problems"
                    ]
                },
                {
                    "no": "7.5",
                    "title": "Graphs, Greedy Methods and Dynamic Programming",
                    "topics": [
                        "BFS, DFS and cycle detection",
                        "Dijkstra and minimum spanning trees",
                        "Greedy strategy for scheduling problems",
                        "Memoisation, tabulation, knapsack and edit distance"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Search Box Engine",
                    "body": "Build autocomplete and a result cache from scratch, then explain the speed of each choice as you would in an interview.",
                    "tools": [
                        "Tries",
                        "heaps",
                        "hash maps"
                    ]
                }
            ]
        },
        {
            "n": 8,
            "title": "Track and Capstone",
            "weeks": "weeks 30-32",
            "line": "Specialise, build and present your best work.",
            "modules": [
                {
                    "no": "8.1",
                    "title": "Developer Track",
                    "topics": [
                        "AI product back ends and developer copilots",
                        "Design reviews and trade-off documents",
                        "System design interview practice"
                    ]
                },
                {
                    "no": "8.2",
                    "title": "Cloud & DevOps Track",
                    "topics": [
                        "Kubernetes for AI workloads and GPU scaling",
                        "AIOps agents that watch and repair systems",
                        "AI inside CI/CD pipelines"
                    ]
                },
                {
                    "no": "8.3",
                    "title": "QA Track",
                    "topics": [
                        "LLM and agent testing",
                        "Red teaming and safety testing",
                        "AI-driven test automation"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "Your Track Project",
                    "body": "Developers write a product design, Cloud and DevOps learners auto-scale an AI service, and QA learners build an AI test suite.",
                    "tools": [
                        "Kubernetes",
                        "LLM evals",
                        "your track tools"
                    ]
                }
            ]
        }
    ],
    "optional": null,
    "capstones": [
        {
            "title": "The Self-Healing Cloud",
            "challenge": "Outages wake engineers at night and cost businesses money.",
            "build": "An agent team that detects an incident, finds the likely cause, proposes a fix and rolls it out after approval.",
            "show": "A live demo where you break a service and your agents bring it back.",
            "tools": [
                "LangGraph",
                "Kubernetes",
                "Prometheus",
                "AWS"
            ]
        },
        {
            "title": "The Enterprise Brain",
            "challenge": "Company knowledge sits in thousands of files that nobody can search.",
            "build": "A secure multi-tenant RAG platform where every answer shows its source and respects access rights.",
            "show": "An architecture document, a working product and an accuracy report.",
            "tools": [
                "Pinecone",
                "FastAPI",
                "Redis",
                "Microsoft Foundry"
            ]
        },
        {
            "title": "The AI Software Team",
            "challenge": "Small teams have big backlogs.",
            "build": "A planner, a coder and a tester agent that turn a feature request into reviewed, tested code.",
            "show": "A recorded run from user story to passing tests.",
            "tools": [
                "Microsoft Agent Framework",
                "MCP",
                "GitHub Actions"
            ]
        },
        {
            "title": "The Release Gatekeeper",
            "challenge": "One bad AI release can damage customer trust.",
            "build": "A quality platform that red-teams an AI app, scores every version and blocks unsafe releases.",
            "show": "A before-and-after safety report recruiters can read.",
            "tools": [
                "LLM evals",
                "guardrails",
                "Docker",
                "CI/CD"
            ]
        },
        {
            "title": "The Voice Agent for Bharat",
            "challenge": "Millions of customers prefer speaking to typing, in their own language.",
            "build": "A multilingual voice assistant that understands a request, checks a system and completes the task.",
            "show": "A live call demo in at least two Indian languages.",
            "tools": [
                "Speech models",
                "function calling",
                "FastAPI"
            ]
        },
        {
            "title": "The AI Traffic Controller",
            "challenge": "Using one large model for every request is slow and expensive.",
            "build": "A model gateway that routes each request to the best model by cost, speed and quality, with caching and fallbacks.",
            "show": "A load test with a cost and latency comparison.",
            "tools": [
                "FastAPI",
                "Redis",
                "Kafka",
                "vLLM"
            ]
        },
        {
            "title": "The Prior-Approval Accelerator",
            "challenge": "Patients wait while hospitals and insurers exchange paperwork.",
            "build": "An agent workflow that reads medical documents, checks policy rules and prepares the approval request for staff to confirm.",
            "show": "A claim taken from upload to ready-to-submit, with every rule cited.",
            "tools": [
                "LangGraph",
                "document AI",
                "FastAPI"
            ]
        },
        {
            "title": "The Old Code Translator",
            "challenge": "Businesses still depend on old code that few people understand.",
            "build": "A system that explains old code, writes tests for it and converts it to a modern language in small, checked steps.",
            "show": "One legacy module migrated, with matching test results.",
            "tools": [
                "AST tools",
                "LLMs",
                "pytest",
                "Docker"
            ]
        },
        {
            "title": "The Bug Hunter Squad",
            "challenge": "Testing takes longer than building, so bugs reach customers.",
            "build": "Agents that read a user story, create test cases, run them in a browser and file clear bug reports.",
            "show": "A real web app tested live, with bugs found.",
            "tools": [
                "Playwright",
                "MCP",
                "CrewAI"
            ]
        },
        {
            "title": "The Offline AI Assistant",
            "challenge": "Banks, factories and hospitals cannot send private data outside.",
            "build": "A private assistant on an open model that runs fully inside a company network, tuned for speed and cost.",
            "show": "A demo with the internet switched off.",
            "tools": [
                "vLLM",
                "QLoRA",
                "Kubernetes",
                "FAISS"
            ]
        },
        {
            "title": "The Cloud Bill Cutter",
            "challenge": "Cloud and AI bills grow faster than anyone can explain.",
            "build": "An agent that finds waste, estimates savings and opens a reviewed change request.",
            "show": "A savings report on a sample cloud account.",
            "tools": [
                "AWS",
                "Terraform",
                "LangGraph"
            ]
        },
        {
            "title": "The Shopping Agent",
            "challenge": "Shoppers want help choosing, not another list of filters.",
            "build": "An agent that understands a need, compares live products, checks stock and prepares the order for approval.",
            "show": "A full purchase journey through chat, with safety limits.",
            "tools": [
                "MCP",
                "Redis",
                "vector search",
                "FastAPI"
            ]
        }
    ]
};
