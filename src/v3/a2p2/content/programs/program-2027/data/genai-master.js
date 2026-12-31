/** Generated from the client's syllabus file and checked line by line against the updated brochure (31 Dec 2026). Change a word only when the brochure changes. */
export const genaiMasterData = {
    "name": "GenAI & Agentic AI Master Program",
    "outcomes": [
        "Write enough Python to connect systems, data and AI, with an AI coding assistant beside you",
        "Build assistants that answer from company documents and show their source",
        "Design AI agents that work across your business systems, with a person in control",
        "Decide what should stay a rule, a macro or a bot, and what needs AI",
        "Launch, monitor and explain an AI solution in your own industry"
    ],
    "tools": [
        "\nPython",
        "Pandas",
        "SQL",
        "REST APIs",
        "Git",
        "Hugging Face",
        "GPT",
        "Claude",
        "Gemini",
        "LangChain",
        "LlamaIndex",
        "LangGraph",
        "CrewAI",
        "MCP",
        "Pinecone",
        "UiPath",
        "Power Automate",
        "Copilot Studio",
        "n8n",
        "FastAPI",
        "Docker",
        "Microsoft Foundry",
        "AWS.\n"
    ],
    "terms": [
        {
            "n": 1,
            "title": "Python for AI",
            "weeks": "weeks 1-4",
            "line": "Move from settings, formulas and scripts to code you can reuse.",
            "modules": [
                {
                    "no": "1.1",
                    "title": "Python for People Who Know Their Process",
                    "topics": [
                        "See how a formula, macro or workflow you know looks in Python",
                        "Variables, numbers, strings, lists, tuples, sets and dictionaries",
                        "Decisions and loops with if, elif, else, for, while, break and continue"
                    ]
                },
                {
                    "no": "1.2",
                    "title": "Functions You Can Reuse",
                    "topics": [
                        "Turn a task you repeat every week into one function",
                        "Functions with flexible arguments, lambda and comprehensions",
                        "Classes, objects, inheritance and method overriding"
                    ]
                },
                {
                    "no": "1.3",
                    "title": "Business Files and Clean Records",
                    "topics": [
                        "Read the Excel exports, logs and reports your team works with",
                        "Read and write text, CSV and JSON files with pathlib",
                        "Find and clean patterns with regular expressions",
                        "Handle failures with try, except, finally and custom exceptions"
                    ]
                },
                {
                    "no": "1.4",
                    "title": "Business Data with Pandas",
                    "topics": [
                        "Find the answer hidden in a messy export",
                        "Fast array maths and broadcasting in NumPy",
                        "Clean, filter, merge and group tables in Pandas",
                        "Clear charts with Matplotlib and Seaborn"
                    ]
                },
                {
                    "no": "1.5",
                    "title": "APIs, Git and AI Coding Assistants",
                    "topics": [
                        "Make two business systems talk to each other",
                        "Git and GitHub workflows, and virtual environments",
                        "REST APIs, async basics and data validation with Pydantic",
                        "AI coding assistants: write faster, then review every line"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "Your First Automation in Python",
                    "body": "Take a weekly task you do by hand, by formula or by macro, and turn it into a script anyone on your team can run.",
                    "tools": [
                        "Python",
                        "Regex",
                        "Excel"
                    ],
                    "flow": {
                        "title": "What you learn first, then build",
                        "steps": [
                            "Python for People Who Know Their Process",
                            "Functions You Can Reuse",
                            "Business Files and Clean Records",
                            "Your First Automation in Python"
                        ]
                    }
                },
                {
                    "title": "The System Connector",
                    "body": "Pull records from one system, check them and send clean data to another through an API.",
                    "tools": [
                        "Pandas",
                        "REST APIs",
                        "Git"
                    ],
                    "flow": {
                        "title": "What you learn first, then build",
                        "steps": [
                            "Business Data with Pandas",
                            "APIs, Git and AI Coding Assistants",
                            "The System Connector"
                        ]
                    }
                }
            ]
        },
        {
            "n": 2,
            "title": "Foundation for GenAI",
            "weeks": "weeks 5-7",
            "line": "Understand how AI works, what it is good at and when to doubt it.",
            "modules": [
                {
                    "no": "2.1",
                    "title": "Machine Learning Essentials",
                    "topics": [
                        "Know when a simple rule or model beats an LLM",
                        "Supervised and unsupervised learning, data splits, bias and variance",
                        "Regression and classification, from first model to final score",
                        "RMSE, precision, recall, F1 and ROC-AUC in plain terms"
                    ]
                },
                {
                    "no": "2.2",
                    "title": "Neural Networks, Simply",
                    "topics": [
                        "Understand what sits under every AI tool you use",
                        "Perceptrons, layers, backpropagation and optimisers",
                        "Train, test and tune a small network in PyTorch"
                    ]
                },
                {
                    "no": "2.3",
                    "title": "Making Sense of Business Text",
                    "topics": [
                        "Sort emails, tickets and notes automatically",
                        "Text cleaning, TF-IDF and Word2Vec embeddings",
                        "Named entity recognition, topic modelling and part-of-speech tagging"
                    ]
                },
                {
                    "no": "2.4",
                    "title": "How Language Models Work",
                    "topics": [
                        "Know why AI makes things up, and how to catch it",
                        "Self-attention, positional encoding, encoders and decoders",
                        "BERT and GPT side by side: when to use each one"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Request Sorter",
                    "body": "Train a model that reads emails or tickets from your field, tags the topic and marks what is urgent.",
                    "tools": [
                        "scikit-learn",
                        "PyTorch",
                        "Hugging Face"
                    ],
                    "flow": {
                        "title": "What you learn first, then build",
                        "steps": [
                            "Machine Learning Essentials",
                            "Neural Networks, Simply",
                            "Making Sense of Business Text",
                            "How Language Models Work",
                            "The Request Sorter"
                        ]
                    }
                }
            ]
        },
        {
            "n": 3,
            "title": "Advanced Generative AI",
            "weeks": "weeks 8-13",
            "line": "Build AI that knows your company, not just the internet.",
            "modules": [
                {
                    "no": "3.1",
                    "title": "Prompt and Context Engineering",
                    "topics": [
                        "Write prompts your whole team can use",
                        "Predictive and generative AI, foundation models and reasoning models",
                        "Zero-shot, few-shot and step-by-step prompting",
                        "Context engineering: give the model the right facts at the right time",
                        "Reusable templates and scored prompt tests"
                    ]
                },
                {
                    "no": "3.2",
                    "title": "Choosing the Right Model",
                    "topics": [
                        "Balance quality, cost and privacy for your company",
                        "GPT, Claude, Gemini, Llama and small open models compared",
                        "Tokens, context windows, temperature, top-p, hallucination and cost",
                        "Hugging Face model hub, tokenizers and pipelines"
                    ]
                },
                {
                    "no": "3.3",
                    "title": "Building LLM Applications",
                    "topics": [
                        "Pull clean fields from forms, resumes, invoices and reports",
                        "Structured outputs, function calling and streaming responses",
                        "Conversation memory, plus document, image and audio inputs"
                    ]
                },
                {
                    "no": "3.4",
                    "title": "RAG: AI That Knows Your Documents",
                    "topics": [
                        "Show people only what they are allowed to see",
                        "Smart chunking, embeddings and vector databases: Pinecone, FAISS and Chroma",
                        "Hybrid search, re-ranking, multimodal RAG, Graph RAG and agentic RAG",
                        "Score every answer for accuracy, relevance and sources"
                    ]
                },
                {
                    "no": "3.5",
                    "title": "LangChain and LlamaIndex",
                    "topics": [
                        "Connect AI to the databases and files you already use",
                        "Prompt templates, output parsers, chains and tools",
                        "Connect databases, documents and APIs with LangChain and LlamaIndex"
                    ]
                },
                {
                    "no": "3.6",
                    "title": "Fine-Tuning and Image Models",
                    "topics": [
                        "Learn when fine-tuning is worth it, and when it is not",
                        "LoRA, QLoRA and instruction tuning, and when not to fine-tune",
                        "Prepare, clean and label training data",
                        "Image generation essentials: GAN, VAE, Stable Diffusion and Flux"
                    ]
                },
                {
                    "no": "3.7",
                    "title": "Enterprise AI on Microsoft Foundry",
                    "topics": [
                        "Work the way large companies run AI",
                        "Deploy models and manage endpoints with Azure OpenAI in Microsoft Foundry",
                        "Enterprise identity, security and compliance settings"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Document Reader",
                    "body": "Extract the key fields from a pile of mixed documents, check them against rules and flag the doubtful ones.",
                    "tools": [
                        "Structured outputs",
                        "Function calling"
                    ],
                    "flow": {
                        "title": "What you learn first, then build",
                        "steps": [
                            "Prompt and Context Engineering",
                            "Choosing the Right Model",
                            "Building LLM Applications",
                            "The Document Reader"
                        ]
                    }
                },
                {
                    "title": "The Company Knowledge Assistant",
                    "body": "Build an assistant that answers from your industry's documents, shows the source and says when it does not know.",
                    "tools": [
                        "LangChain",
                        "Pinecone"
                    ],
                    "detail": [
                        "HR: An HR policy and benefits assistant",
                        "BFSI: A loan policy and circular assistant",
                        "Manufacturing & Supply Chain: An SOP and maintenance manual assistant",
                        "Marketing: A product and brand knowledge assistant",
                        "Healthcare: A hospital services and process assistant"
                    ],
                    "flow": {
                        "title": "Your version, by specialisation",
                        "steps": [
                            "HR",
                            "BFSI",
                            "Manufacturing & Supply Chain",
                            "Marketing",
                            "Healthcare"
                        ],
                        "notes": [
                            "An HR policy and benefits assistant",
                            "A loan policy and circular assistant",
                            "An SOP and maintenance manual assistant",
                            "A product and brand knowledge assistant",
                            "A hospital services and process assistant"
                        ],
                        "choices": true
                    }
                }
            ]
        },
        {
            "n": 4,
            "title": "Agentic AI & Automation",
            "weeks": "weeks 14-17",
            "line": "Go from AI that answers to AI that gets work done.",
            "modules": [
                {
                    "no": "4.1",
                    "title": "How AI Agents Work",
                    "topics": [
                        "Decide what an agent may do alone, and where it must ask",
                        "Goals, roles, planning loops, tool use and self-reflection",
                        "Short-term, long-term and episodic memory",
                        "Failure recovery and safe stopping"
                    ]
                },
                {
                    "no": "4.2",
                    "title": "Reliable Agents with LangGraph",
                    "topics": [
                        "Handle exceptions that would stop a macro or bot",
                        "Stateful graphs, conditional routing, checkpoints and retries",
                        "Human approval before high-impact actions"
                    ]
                },
                {
                    "no": "4.3",
                    "title": "Multi-Agent Teams",
                    "topics": [
                        "Split a business process between specialist agents",
                        "CrewAI roles, hierarchies and task delegation",
                        "Microsoft Agent Framework for multi-agent conversations"
                    ]
                },
                {
                    "no": "4.4",
                    "title": "Connecting Agents with MCP",
                    "topics": [
                        "Give agents safe, limited access to your business tools",
                        "Build MCP servers and clients that connect AI to real tools",
                        "Agent-to-agent (A2A) patterns and secure context sharing"
                    ]
                },
                {
                    "no": "4.5",
                    "title": "No-Code and Cloud Agents",
                    "topics": [
                        "Build quickly in tools business teams can run themselves",
                        "Drag-and-drop agents in workflow builders such as n8n",
                        "Amazon Bedrock models, agents, IAM and AWS integration",
                        "Feasibility, cost and ROI before you automate"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Agent Team at Work",
                    "body": "Build three agents that work like colleagues: one gathers, one prepares and one reviews. You approve the result.",
                    "tools": [
                        "LangGraph",
                        "CrewAI"
                    ],
                    "detail": [
                        "HR: Screen, schedule and prepare interview kits",
                        "BFSI: Check documents, test rules and draft the case note",
                        "Manufacturing & Supply Chain: Check stock, compare suppliers and prepare the request",
                        "Marketing: Research, write and check a campaign",
                        "Healthcare: Plan appointments, draft reminders and review them"
                    ],
                    "flow": {
                        "title": "Your version, by specialisation",
                        "steps": [
                            "HR",
                            "BFSI",
                            "Manufacturing & Supply Chain",
                            "Marketing",
                            "Healthcare"
                        ],
                        "notes": [
                            "Screen, schedule and prepare interview kits",
                            "Check documents, test rules and draft the case note",
                            "Check stock, compare suppliers and prepare the request",
                            "Research, write and check a campaign",
                            "Plan appointments, draft reminders and review them"
                        ],
                        "choices": true
                    }
                },
                {
                    "title": "The Agent with System Access",
                    "body": "Connect an agent to a sample business system so that it can look up a record and prepare a change for approval.",
                    "tools": [
                        "MCP",
                        "n8n"
                    ],
                    "flow": {
                        "title": "What you learn first, then build",
                        "steps": [
                            "Connecting Agents with MCP",
                            "No-Code and Cloud Agents",
                            "The Agent with System Access"
                        ]
                    }
                }
            ]
        },
        {
            "n": 5,
            "title": "LLMOps, Guardrails & Responsible AI",
            "weeks": "weeks 18-20",
            "line": "Take your solution live, and keep it safe and affordable.",
            "modules": [
                {
                    "no": "5.1",
                    "title": "Taking AI Live",
                    "topics": [
                        "Put your assistant in front of real users",
                        "Model and prompt versioning",
                        "FastAPI services packaged with Docker",
                        "Local and cloud inference, with vLLM and quantisation basics"
                    ]
                },
                {
                    "no": "5.2",
                    "title": "Reliable Pipelines",
                    "topics": [
                        "Keep answers right as documents and rules change",
                        "Production RAG and vector database operations",
                        "Agent workflows with state, and CI/CD with automated quality checks"
                    ]
                },
                {
                    "no": "5.3",
                    "title": "Monitoring and Cost Control",
                    "topics": [
                        "Show your manager what AI costs and what it saves",
                        "Trace every call: latency, tokens, errors and cost",
                        "Alerts, rollback and cost control"
                    ]
                },
                {
                    "no": "5.4",
                    "title": "Responsible and Secure AI",
                    "topics": [
                        "Keep every decision ready for audit",
                        "Bias, hallucination and misuse risks",
                        "Guardrails, prompt injection defence and red teaming",
                        "Human approval, audit logs and India's DPDP Act"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Go-Live Check",
                    "body": "Deploy your assistant, attack it with bad inputs, set a cost limit and create a dashboard for its owner.",
                    "tools": [
                        "FastAPI",
                        "Docker",
                        "Guardrails"
                    ],
                    "flow": {
                        "title": "Your steps, and the module behind each one",
                        "steps": [
                            "Deploy your assistant",
                            "Attack it with bad inputs",
                            "Set a cost limit",
                            "Create a dashboard for its owner"
                        ],
                        "notes": [
                            "Taking AI Live",
                            "Responsible and Secure AI",
                            "Monitoring and Cost Control",
                            "Monitoring and Cost Control"
                        ]
                    }
                }
            ]
        },
        {
            "n": 6,
            "title": "Intelligent Automation for Business Systems",
            "weeks": "weeks 21-23",
            "line": "Bring AI into the tools and workflows your company already runs.",
            "modules": [
                {
                    "no": "6.1",
                    "title": "SQL and System Connections",
                    "topics": [
                        "Select, filter, join and group business data",
                        "Read and update records through APIs, with keys kept safe",
                        "Work with ERP, CRM, HR and hospital system data"
                    ]
                },
                {
                    "no": "6.2",
                    "title": "Document AI",
                    "topics": [
                        "Extract data from scans, forms, contracts and claims",
                        "Check results against business rules",
                        "Send doubtful cases to a person"
                    ]
                },
                {
                    "no": "6.3",
                    "title": "Voice Agents",
                    "topics": [
                        "Speech to text, reasoning and text to speech",
                        "Conversation design, interruptions and hand-over to a person",
                        "Indian languages and mixed speech"
                    ]
                },
                {
                    "no": "6.4",
                    "title": "Agents Inside Automation Platforms",
                    "topics": [
                        "What to keep as a rule, macro or bot, and what needs an agent",
                        "UiPath agents, robots and people in one process",
                        "Power Automate and Microsoft Copilot Studio"
                    ]
                },
                {
                    "no": "6.5",
                    "title": "Apps and the Business Case",
                    "topics": [
                        "Build forms, dashboards and approval screens with an AI coding tool",
                        "Map the process and find the costly steps",
                        "Estimate time saved, risk and running cost"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Agent You Can Call",
                    "body": "Build a voice agent that answers a caller from live data and completes one simple request.",
                    "tools": [
                        "Speech models",
                        "SQL",
                        "FastAPI"
                    ],
                    "flow": {
                        "title": "Your steps, and the module behind each one",
                        "steps": [
                            "Answer a caller",
                            "Use live data",
                            "Complete one simple request"
                        ],
                        "notes": [
                            "Voice Agents",
                            "SQL and System Connections",
                            "SQL and System Connections"
                        ]
                    }
                },
                {
                    "title": "The System Upgrade",
                    "body": "Take one existing workflow, keep the parts that already work and add an AI agent where judgement is needed.",
                    "tools": [
                        "UiPath or Power Automate",
                        "n8n"
                    ],
                    "detail": [
                        "HR: Joiner and leaver requests",
                        "BFSI: Reconciliation and exception handling",
                        "Manufacturing & Supply Chain: Purchase orders and delay alerts",
                        "Marketing: Lead routing and CRM updates",
                        "Healthcare: Claims status and document follow-up"
                    ],
                    "flow": {
                        "title": "Your version, by specialisation",
                        "steps": [
                            "HR",
                            "BFSI",
                            "Manufacturing & Supply Chain",
                            "Marketing",
                            "Healthcare"
                        ],
                        "notes": [
                            "Joiner and leaver requests",
                            "Reconciliation and exception handling",
                            "Purchase orders and delay alerts",
                            "Lead routing and CRM updates",
                            "Claims status and document follow-up"
                        ],
                        "choices": true
                    }
                }
            ]
        },
        {
            "n": 7,
            "title": "Industry Specialisation",
            "weeks": "weeks 24-26",
            "line": "Choose HR, BFSI, Manufacturing & Supply Chain, Marketing or Healthcare.",
            "modules": [
                {
                    "no": "7.1",
                    "title": "HR Specialisation",
                    "topics": [
                        "HR data, employee records and how HRIS platforms expose them",
                        "AI for hiring, onboarding, HR service, payroll checks and people analytics",
                        "Bias checks and human decisions in hiring",
                        "Working with AI features in Workday and SAP SuccessFactors"
                    ]
                },
                {
                    "no": "7.2",
                    "title": "BFSI Specialisation",
                    "topics": [
                        "KYC, loan, claims, reconciliation and reporting workflows",
                        "Move macros and bots to supervised AI processes",
                        "Fraud and AML alerts, explained",
                        "RBI guidance on responsible AI, audit trails and customer data"
                    ]
                },
                {
                    "no": "7.3",
                    "title": "Manufacturing & Supply Chain Specialisation",
                    "topics": [
                        "ERP, MES, inventory and maintenance data",
                        "AI for planning, procurement, quality and plant maintenance",
                        "Agents that read SAP data and prepare actions for approval",
                        "Shop-floor safety, sensor signals and supplier risk"
                    ]
                },
                {
                    "no": "7.4",
                    "title": "Marketing Specialisation",
                    "topics": [
                        "CRM, campaign, web and ad data in one view",
                        "Lead scoring, enrichment, routing and follow-up",
                        "Content systems with brand checks and AI search visibility",
                        "Consent, claims and measurement"
                    ]
                },
                {
                    "no": "7.5",
                    "title": "Healthcare Specialisation",
                    "topics": [
                        "EHR, HL7, FHIR and ICD-10 basics for AI work",
                        "AI for scheduling, coding support, claims and clinical documents",
                        "Patient privacy, consent and ABDM basics",
                        "Clinical safety: AI assists, qualified people decide"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Industry Sprint",
                    "body": "Solve one focused problem in your specialisation in a week, using sample data from that industry.",
                    "tools": [
                        "Your specialisation tools"
                    ],
                    "detail": [
                        "HR: Find and explain attrition signals, with privacy protected",
                        "BFSI: Turn a macro report into a supervised AI workflow",
                        "Manufacturing & Supply Chain: Connect a maintenance log to an AI assistant",
                        "Marketing: Build a lead scoring and enrichment flow",
                        "Healthcare: Turn sample FHIR records into a clear patient summary for clinical review"
                    ],
                    "flow": {
                        "title": "Your version, by specialisation",
                        "steps": [
                            "HR",
                            "BFSI",
                            "Manufacturing & Supply Chain",
                            "Marketing",
                            "Healthcare"
                        ],
                        "notes": [
                            "Find and explain attrition signals, with privacy protected",
                            "Turn a macro report into a supervised AI workflow",
                            "Connect a maintenance log to an AI assistant",
                            "Build a lead scoring and enrichment flow",
                            "Turn sample FHIR records into a clear patient summary for clinical review"
                        ],
                        "choices": true
                    }
                }
            ]
        },
        {
            "n": 8,
            "title": "AI Co-Lab Capstone",
            "weeks": "weeks 27-28",
            "line": "Solve one real problem in your industry, from first idea to final pitch.",
            "modules": [
                {
                    "no": "8.1",
                    "title": "Solution Design and Pitch",
                    "topics": [
                        "Define the user, the problem and the measure of success",
                        "Explain the solution to business and IT teams",
                        "Budget, risks, rollout plan and executive demo"
                    ]
                },
                {
                    "no": "8.2",
                    "title": "Build with AI Co-Lab",
                    "topics": [
                        "Work on a real problem with a startup team",
                        "Test with users, measure and improve",
                        "Present to an industry panel and handle questions"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Panel Rehearsal",
                    "body": "Show a working version of your capstone to business and technical reviewers, then improve it from their questions.",
                    "tools": [
                        "AI Co-Lab",
                        "Demo",
                        "Cost model"
                    ],
                    "flow": {
                        "title": "What you learn first, then build",
                        "steps": [
                            "Solution Design and Pitch",
                            "Build with AI Co-Lab",
                            "The Panel Rehearsal"
                        ]
                    }
                }
            ]
        }
    ],
    "optional": null,
    "capstones": [
        {
            "title": "The Hiring Desk Agent",
            "challenge": "Recruiters lose days moving data between job boards, email and the hiring system.",
            "build": "An agent that reads applications, matches them to agreed criteria, schedules interviews and updates the hiring system. A recruiter approves every shortlist.",
            "show": "A live hiring round with a fairness report.",
            "tools": [
                "LangGraph",
                "Document AI",
                "MCP",
                "HR system API"
            ]
        },
        {
            "title": "The Payroll Error Catcher",
            "challenge": "One wrong payroll entry can affect hundreds of people.",
            "build": "A checker that compares attendance, leave and salary changes, explains each mismatch and prepares the correction for approval.",
            "show": "A sample payroll run with errors caught before payment.",
            "tools": [
                "Python",
                "SQL",
                "LLM",
                "Power Automate"
            ]
        },
        {
            "title": "The Employee Service Agent",
            "challenge": "HR teams answer the same questions while urgent cases wait.",
            "build": "An agent that answers from policy, raises requests in the HR system and passes sensitive cases to a person.",
            "show": "A tested agent with accuracy and response time results.",
            "tools": [
                "RAG",
                "MCP",
                "Copilot Studio"
            ]
        },
        {
            "title": "The Macro-to-Agent Makeover",
            "challenge": "Critical reports still depend on old macros that only one person understands.",
            "build": "A system that reads an old macro, explains it, rebuilds it in tested Python and adds an agent to handle exceptions.",
            "show": "The old and new versions run side by side with matching results.",
            "tools": [
                "Python",
                "Claude Code",
                "LangGraph",
                "Excel"
            ]
        },
        {
            "title": "The KYC Case Agent",
            "challenge": "Customers wait while teams check documents across many screens.",
            "build": "An agent and robot team that reads documents, checks for gaps, gathers evidence and prepares the case for an officer.",
            "show": "Three customer cases, from simple to high risk, with full audit logs.",
            "tools": [
                "UiPath",
                "Document AI",
                "LangGraph"
            ]
        },
        {
            "title": "The Claims Fast Track",
            "challenge": "Simple claims get stuck behind complex ones.",
            "build": "A claims workflow that reads documents, checks policy rules, flags fraud signals and routes each case to the right person.",
            "show": "A live claims queue with time saved per case.",
            "tools": [
                "RAG",
                "Document AI",
                "FastAPI",
                "n8n"
            ]
        },
        {
            "title": "The Purchase Order Agent",
            "challenge": "Buyers spend hours chasing suppliers and correcting orders.",
            "build": "An agent that checks stock, compares suppliers, prepares the purchase order and follows up on delays after approval.",
            "show": "A full buying cycle run on sample ERP data.",
            "tools": [
                "LangGraph",
                "MCP",
                "SQL",
                "ERP API"
            ]
        },
        {
            "title": "The Machine Doctor",
            "challenge": "When a machine stops, the answer is buried in manuals and old logs.",
            "build": "An assistant that reads the alarm, searches manuals and past repairs, suggests likely causes and drafts the work order.",
            "show": "A breakdown solved live, with every source shown.",
            "tools": [
                "RAG",
                "Sensor data",
                "FastAPI"
            ]
        },
        {
            "title": "The Supply Risk Radar",
            "challenge": "Teams learn about a shortage when production is already waiting.",
            "build": "Agents that watch orders, stock and supplier news, explain the risk and suggest a backup plan.",
            "show": "A shortage scenario with costed options.",
            "tools": [
                "CrewAI",
                "SQL",
                "n8n",
                "Forecasting"
            ]
        },
        {
            "title": "The Pipeline Engine",
            "challenge": "Leads sit in five tools and nobody knows whom to call first.",
            "build": "A connected system that enriches, scores and routes leads, writes the first message and updates the CRM.",
            "show": "A working lead journey with conversion tracking.",
            "tools": [
                "Python",
                "CRM API",
                "LangGraph",
                "n8n"
            ]
        },
        {
            "title": "The Campaign Control Agent",
            "challenge": "Budgets are wasted because problems are noticed late.",
            "build": "An agent that checks campaign data every day, finds the cause of a drop and suggests a change for approval.",
            "show": "A week of campaign decisions with expected impact.",
            "tools": [
                "Ads and analytics APIs",
                "SQL",
                "LLM"
            ]
        },
        {
            "title": "The Brand Content System",
            "challenge": "Teams create more content and lose their brand voice.",
            "build": "A multi-agent studio that researches, writes, checks facts and brand rules, and prepares each piece for every channel.",
            "show": "One campaign in several formats, with a quality score.",
            "tools": [
                "CrewAI",
                "RAG",
                "Multimodal AI"
            ]
        },
        {
            "title": "The Medical Coding Co-Pilot",
            "challenge": "Coding errors delay payments and create rework.",
            "build": "An assistant that reads clinical notes, suggests codes with the supporting text and sends every case to a qualified coder.",
            "show": "An accuracy report on sample or open data.",
            "tools": [
                "RAG",
                "Document AI",
                "Evaluation tools"
            ]
        },
        {
            "title": "The Discharge Desk",
            "challenge": "Patients wait for hours because papers, bills and medicines move separately.",
            "build": "An agent that tracks each step, drafts the documents for clinical review and alerts the right team about delays.",
            "show": "A simulated discharge with waiting time before and after.",
            "tools": [
                "LangGraph",
                "FHIR sample data",
                "n8n"
            ]
        },
        {
            "title": "The Patient Access Agent",
            "challenge": "Missed calls become missed appointments.",
            "build": "A voice and chat agent that books visits, answers administrative questions in Indian languages and passes medical questions to staff.",
            "show": "A live call demo with safety tests.",
            "tools": [
                "Voice AI",
                "FastAPI",
                "Hospital scheduling data"
            ]
        }
    ]
};
export const genaiSpecialisations = [
    {
        "key": "hr",
        "name": "HR",
        "who": "HRIS and HR operations analysts, payroll and recruitment operations specialists",
        "systems": [
            "Workday",
            "SAP SuccessFactors",
            "Oracle HCM",
            "applicant tracking systems",
            "Power Automate"
        ],
        "roles": [
            "HR AI Automation Specialist",
            "HRIS and AI Enablement Consultant",
            "People Technology Analyst"
        ],
        "learn": [
            "HR data, employee records and how HRIS platforms expose them",
            "AI for hiring, onboarding, HR service, payroll checks and people analytics",
            "Bias checks and human decisions in hiring",
            "Working with AI features in Workday and SAP SuccessFactors"
        ],
        "capstones": [
            "The Hiring Desk Agent",
            "The Payroll Error Catcher",
            "The Employee Service Agent"
        ]
    },
    {
        "key": "bfsi",
        "name": "BFSI",
        "who": "macro and MIS analysts, RPA developers, finance, KYC and claims operations analysts",
        "systems": [
            "Excel VBA",
            "Power Query",
            "UiPath",
            "Automation Anywhere",
            "Blue Prism",
            "core banking and ERP systems"
        ],
        "roles": [
            "Agentic Automation Developer",
            "GenAI Developer for Banking",
            "AI Business Analyst"
        ],
        "learn": [
            "KYC, loan, claims, reconciliation and reporting workflows",
            "Move macros and bots to supervised AI processes",
            "Fraud and AML alerts, explained",
            "RBI guidance on responsible AI, audit trails and customer data"
        ],
        "capstones": [
            "The Macro-to-Agent Makeover",
            "The KYC Case Agent",
            "The Claims Fast Track"
        ]
    },
    {
        "key": "manufacturing",
        "name": "Manufacturing & Supply Chain",
        "who": "SAP and ERP functional consultants, MES and production planning engineers, supply planners, quality and maintenance engineers",
        "systems": [
            "SAP S/4HANA",
            "SAP IBP",
            "MES",
            "warehouse and maintenance systems",
            "Excel planning models"
        ],
        "roles": [
            "SAP and AI Solution Consultant",
            "Supply Chain AI Analyst",
            "Smart Factory AI Specialist"
        ],
        "learn": [
            "ERP, MES, inventory and maintenance data",
            "AI for planning, procurement, quality and plant maintenance",
            "Agents that read SAP data and prepare actions for approval",
            "Shop-floor safety, sensor signals and supplier risk"
        ],
        "capstones": [
            "The Purchase Order Agent",
            "The Machine Doctor",
            "The Supply Risk Radar"
        ]
    },
    {
        "key": "marketing",
        "name": "Marketing",
        "who": "marketing operations, CRM, MarTech, web analytics and performance marketing specialists",
        "systems": [
            "HubSpot",
            "Salesforce",
            "Marketo",
            "Google Analytics",
            "Tag Manager",
            "Zapier",
            "Make"
        ],
        "roles": [
            "GTM Engineer",
            "AI Marketing Automation Specialist",
            "MarTech and AI Consultant"
        ],
        "learn": [
            "CRM, campaign, web and ad data in one view",
            "Lead scoring, enrichment, routing and follow-up",
            "Content systems with brand checks and AI search visibility",
            "Consent, claims and measurement"
        ],
        "capstones": [
            "The Pipeline Engine",
            "The Campaign Control Agent",
            "The Brand Content System"
        ]
    },
    {
        "key": "healthcare",
        "name": "Healthcare",
        "who": "health informatics, hospital IT, medical coding, billing and clinical data professionals",
        "systems": [
            "EHR and hospital systems",
            "HL7 and FHIR data",
            "ICD-10 coding",
            "billing and claims tools",
            "clinical trial data tools"
        ],
        "roles": [
            "Healthcare AI Analyst",
            "Clinical AI Implementation Specialist",
            "Revenue Cycle AI Specialist"
        ],
        "learn": [
            "EHR, HL7, FHIR and ICD-10 basics for AI work",
            "AI for scheduling, coding support, claims and clinical documents",
            "Patient privacy, consent and ABDM basics",
            "Clinical safety: AI assists, qualified people decide"
        ],
        "capstones": [
            "The Medical Coding Co-Pilot",
            "The Discharge Desk",
            "The Patient Access Agent"
        ]
    }
];
