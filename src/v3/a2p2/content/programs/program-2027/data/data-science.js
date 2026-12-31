/** Generated from the client's syllabus file and checked word for word against the 2027 brochure (29 Dec 2026). Change a word only when the brochure changes. */
export const dataScienceData = {
    "name": "Advanced Data Science and GenAI Master Certification Program",
    "outcomes": [
        "Take a problem from raw data to a deployed model",
        "Combine machine learning, GenAI and agents in one solution",
        "Work with text, images, time series and big data",
        "Explain results to people who do not code",
        "Build a domain portfolio, not just course assignments"
    ],
    "tools": [
        "Python",
        "scikit-learn",
        "PyTorch",
        "XGBoost",
        "Prophet",
        "OpenCV",
        "Hugging Face",
        "LangChain",
        "LangGraph",
        "FastAPI",
        "Docker",
        "MLflow",
        "Airflow",
        "SQL",
        "MongoDB",
        "Excel",
        "Power BI",
        "Tableau",
        "PySpark",
        "Kafka",
        "AWS",
        "Azure"
    ],
    "terms": [
        {
            "n": 1,
            "title": "Python for Data Science",
            "weeks": "weeks 1-4",
            "line": "Start from zero and explore real datasets within weeks.",
            "modules": [
                {
                    "no": "1.1",
                    "title": "Python from Zero",
                    "topics": [
                        "Write your first useful programs, even with no coding background",
                        "Variables, numbers, strings, lists, tuples, sets and dictionaries",
                        "Decisions and loops with if, elif, else, for, while, break and continue"
                    ]
                },
                {
                    "no": "1.2",
                    "title": "Functions and Object-Oriented Python",
                    "topics": [
                        "Organise experiments so that you can repeat them",
                        "Functions with flexible arguments, lambda and comprehensions",
                        "Classes, objects, inheritance and method overriding"
                    ]
                },
                {
                    "no": "1.3",
                    "title": "Working with Real-World Files",
                    "topics": [
                        "Load health, sensor and survey data",
                        "Read and write text, CSV and JSON files with pathlib",
                        "Find and clean patterns with regular expressions",
                        "Handle failures with try, except, finally and custom exceptions"
                    ]
                },
                {
                    "no": "1.4",
                    "title": "NumPy, Pandas and Data Storytelling",
                    "topics": [
                        "Turn a public dataset into a visual story",
                        "Fast array maths and broadcasting in NumPy",
                        "Clean, filter, merge and group tables in Pandas",
                        "Clear charts with Matplotlib and Seaborn"
                    ]
                },
                {
                    "no": "1.5",
                    "title": "Building Your Own Datasets",
                    "topics": [
                        "Collect data that nobody has handed to you",
                        "Git and GitHub workflows, and virtual environments",
                        "REST APIs, async basics and data validation with Pydantic",
                        "AI coding assistants: write faster, then review every line"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Patient Record Checker",
                    "body": "Write your first useful program: load health records, find errors and save a clean file.",
                    "tools": [
                        "Python",
                        "JSON",
                        "CSV"
                    ]
                },
                {
                    "title": "A City's Health in Five Charts",
                    "body": "Collect public data and turn it into a visual story that anyone can understand.",
                    "tools": [
                        "Pandas",
                        "Seaborn",
                        "APIs"
                    ]
                }
            ]
        },
        {
            "n": 2,
            "title": "Foundation of GenAI",
            "weeks": "weeks 5-7",
            "line": "Learn how machines find patterns in numbers and language.",
            "modules": [
                {
                    "no": "2.1",
                    "title": "Machine Learning Fundamentals",
                    "topics": [
                        "Build your first predictive models",
                        "Supervised and unsupervised learning, data splits, bias and variance",
                        "Regression and classification, from first model to final score",
                        "RMSE, precision, recall, F1 and ROC-AUC in plain terms"
                    ]
                },
                {
                    "no": "2.2",
                    "title": "Deep Learning Fundamentals",
                    "topics": [
                        "Watch a network learn, layer by layer",
                        "Perceptrons, layers, backpropagation and optimisers",
                        "Train, test and tune a small network in PyTorch"
                    ]
                },
                {
                    "no": "2.3",
                    "title": "Language as Data",
                    "topics": [
                        "Discover themes hidden in research text",
                        "Text cleaning, TF-IDF and Word2Vec embeddings",
                        "Named entity recognition, topic modelling and part-of-speech tagging"
                    ]
                },
                {
                    "no": "2.4",
                    "title": "Transformers and BERT",
                    "topics": [
                        "Use the architecture behind modern AI",
                        "Self-attention, positional encoding, encoders and decoders",
                        "BERT and GPT side by side: when to use each one"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "From Pixels to Predictions",
                    "body": "Train a network to read handwritten digits, then compare it with a simpler model and explain the difference.",
                    "tools": [
                        "PyTorch",
                        "scikit-learn"
                    ]
                }
            ]
        },
        {
            "n": 3,
            "title": "Advanced Generative AI",
            "weeks": "weeks 8-13",
            "line": "Build with the technology that is reshaping data science.",
            "modules": [
                {
                    "no": "3.1",
                    "title": "Prompt Science",
                    "topics": [
                        "Run prompts like experiments, with measured results",
                        "Predictive and generative AI, foundation models and reasoning models",
                        "Zero-shot, few-shot and step-by-step prompting",
                        "Context engineering: give the model the right facts at the right time",
                        "Reusable templates and scored prompt tests"
                    ]
                },
                {
                    "no": "3.2",
                    "title": "LLMs and Hugging Face",
                    "topics": [
                        "Benchmark open and closed models fairly",
                        "GPT, Claude, Gemini, Llama and small open models compared",
                        "Tokens, context windows, temperature, top-p, hallucination and cost",
                        "Hugging Face model hub, tokenizers and pipelines"
                    ]
                },
                {
                    "no": "3.3",
                    "title": "LLM Applications for Research",
                    "topics": [
                        "Extract facts from scans, forms and reports",
                        "Structured outputs, function calling and streaming responses",
                        "Conversation memory, plus document, image and audio inputs"
                    ]
                },
                {
                    "no": "3.4",
                    "title": "RAG for Knowledge Discovery",
                    "topics": [
                        "Build a research assistant that cites its sources",
                        "Smart chunking, embeddings and vector databases: Pinecone, FAISS and Chroma",
                        "Hybrid search, re-ranking, multimodal RAG, Graph RAG and agentic RAG",
                        "Score every answer for accuracy, relevance and sources"
                    ]
                },
                {
                    "no": "3.5",
                    "title": "LangChain and LlamaIndex",
                    "topics": [
                        "Automate a literature review",
                        "Prompt templates, output parsers, chains and tools",
                        "Connect databases, documents and APIs with LangChain and LlamaIndex"
                    ]
                },
                {
                    "no": "3.6",
                    "title": "Fine-Tuning and Generative Models",
                    "topics": [
                        "Measure what fine-tuning really improves",
                        "LoRA, QLoRA and instruction tuning, and when not to fine-tune",
                        "Prepare, clean and label training data",
                        "Image generation essentials: GAN, VAE, Stable Diffusion and Flux"
                    ]
                },
                {
                    "no": "3.7",
                    "title": "Azure OpenAI in Microsoft Foundry",
                    "topics": [
                        "Run research workloads in a secure cloud",
                        "Deploy models and manage endpoints with Azure OpenAI in Microsoft Foundry",
                        "Enterprise identity, security and compliance settings"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Research Partner",
                    "body": "Create an assistant that reads papers, compares findings and cites every source.",
                    "tools": [
                        "RAG",
                        "Hugging Face"
                    ]
                },
                {
                    "title": "Does Fine-Tuning Help?",
                    "body": "Tune a small open model for your domain and prove, with before-and-after scores, whether it was worth it.",
                    "tools": [
                        "QLoRA",
                        "LlamaIndex"
                    ]
                }
            ]
        },
        {
            "n": 4,
            "title": "Agentic AI & Automation",
            "weeks": "weeks 14-17",
            "line": "Create AI research partners that plan, test and report.",
            "modules": [
                {
                    "no": "4.1",
                    "title": "Agents for Data Science",
                    "topics": [
                        "Let an agent clean and profile a dataset",
                        "Goals, roles, planning loops, tool use and self-reflection",
                        "Short-term, long-term and episodic memory",
                        "Failure recovery and safe stopping"
                    ]
                },
                {
                    "no": "4.2",
                    "title": "Experiment Agents with LangGraph",
                    "topics": [
                        "Compare models automatically and keep the best",
                        "Stateful graphs, conditional routing, checkpoints and retries",
                        "Human approval before high-impact actions"
                    ]
                },
                {
                    "no": "4.3",
                    "title": "Research Agent Teams",
                    "topics": [
                        "Let one agent propose and another challenge",
                        "CrewAI roles, hierarchies and task delegation",
                        "Microsoft Agent Framework for multi-agent conversations"
                    ]
                },
                {
                    "no": "4.4",
                    "title": "MCP and A2A for Data Tools",
                    "topics": [
                        "Share features and tools across agents",
                        "Build MCP servers and clients that connect AI to real tools",
                        "Agent-to-agent (A2A) patterns and secure context sharing"
                    ]
                },
                {
                    "no": "4.5",
                    "title": "No-Code and Cloud Agents",
                    "topics": [
                        "Turn results into reports without manual work",
                        "Drag-and-drop agents in workflow builders such as n8n",
                        "Amazon Bedrock models, agents, IAM and AWS integration",
                        "Feasibility, cost and ROI before you automate"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Tireless Research Team",
                    "body": "Build agents that clean a dataset, try several models and write up the best result for your approval.",
                    "tools": [
                        "LangGraph",
                        "CrewAI",
                        "MCP"
                    ]
                }
            ]
        },
        {
            "n": 5,
            "title": "LLMOps and Responsible AI",
            "weeks": "weeks 18-20",
            "line": "Make every experiment safe, tracked and repeatable.",
            "modules": [
                {
                    "no": "5.1",
                    "title": "From Notebook to Service",
                    "topics": [
                        "Let others use your work through an API",
                        "Model and prompt versioning",
                        "FastAPI services packaged with Docker",
                        "Local and cloud inference, with vLLM and quantisation basics"
                    ]
                },
                {
                    "no": "5.2",
                    "title": "Automated Evaluation",
                    "topics": [
                        "Test every change before it goes live",
                        "Production RAG and vector database operations",
                        "Agent workflows with state, and CI/CD with automated quality checks"
                    ]
                },
                {
                    "no": "5.3",
                    "title": "Monitoring Model Quality",
                    "topics": [
                        "Spot falling quality early",
                        "Trace every call: latency, tokens, errors and cost",
                        "Alerts, rollback and cost control"
                    ]
                },
                {
                    "no": "5.4",
                    "title": "Fair and Responsible AI",
                    "topics": [
                        "Test your model across different groups",
                        "Bias, hallucination and misuse risks",
                        "Guardrails, prompt injection defence and red teaming",
                        "Human approval, audit logs and India's DPDP Act"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Safety Check",
                    "body": "Take an AI service live, track its quality and test whether it treats different groups fairly.",
                    "tools": [
                        "FastAPI",
                        "Docker",
                        "evals"
                    ]
                }
            ]
        },
        {
            "n": 6,
            "title": "Statistics and Machine Learning",
            "weeks": "weeks 21-24",
            "line": "Build the foundation that separates scientists from button-pushers.",
            "modules": [
                {
                    "no": "6.1",
                    "title": "Statistics and Probability",
                    "topics": [
                        "PDF, CDF and Bayes' theorem with real cases",
                        "Random, stratified and cluster sampling",
                        "Descriptive statistics and distribution shape",
                        "Central limit theorem and confidence intervals"
                    ]
                },
                {
                    "no": "6.2",
                    "title": "Hypothesis Testing",
                    "topics": [
                        "z, t, chi-square, ANOVA and ANCOVA",
                        "Reading p-values without fooling yourself",
                        "A/B test design",
                        "Type 1 and type 2 errors in real decisions"
                    ]
                },
                {
                    "no": "6.3",
                    "title": "Data Preparation and EDA",
                    "topics": [
                        "Five-point summary and box plots",
                        "Missing values and outlier treatment",
                        "Encoding, scaling and feature engineering",
                        "Questions to ask before you model"
                    ]
                },
                {
                    "no": "6.4",
                    "title": "Core Machine Learning Models",
                    "topics": [
                        "Regression assumptions, diagnostics, L1 and L2 regularisation",
                        "Logistic regression, KNN and Naive Bayes",
                        "Decision trees and SVM",
                        "Cross-validation and model choice"
                    ]
                },
                {
                    "no": "6.5",
                    "title": "Advanced and Explainable Models",
                    "topics": [
                        "Random forest and XGBoost",
                        "Hyperparameter tuning",
                        "k-means, silhouette score and PCA",
                        "SHAP explanations"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "Which Treatment Works Better?",
                    "body": "Compare two groups on open data, run the right test and explain the result without overclaiming.",
                    "tools": [
                        "Statistics",
                        "SciPy"
                    ]
                },
                {
                    "title": "Will the Customer Pay Back?",
                    "body": "Build a credit risk model and explain every decision in plain language.",
                    "tools": [
                        "XGBoost",
                        "SHAP"
                    ]
                }
            ]
        },
        {
            "n": 7,
            "title": "Advanced Data Science",
            "weeks": "weeks 25-31",
            "line": "Teach machines to see, read, forecast and recommend.",
            "modules": [
                {
                    "no": "7.1",
                    "title": "Clustering and Feature Selection",
                    "topics": [
                        "Hierarchical clustering and DBSCAN",
                        "Validate clusters with internal and external measures",
                        "Filter, wrapper and embedded feature selection",
                        "Turn clusters into actions"
                    ]
                },
                {
                    "no": "7.2",
                    "title": "Ensembles and Model Optimisation",
                    "topics": [
                        "AdaBoost, CatBoost and LightGBM",
                        "SVM kernels",
                        "Random and Bayesian search",
                        "SMOTE and threshold tuning for rare events"
                    ]
                },
                {
                    "no": "7.3",
                    "title": "Time Series Forecasting",
                    "topics": [
                        "Trend, seasonality, ADF and KPSS tests",
                        "ARIMA, SARIMA and Prophet",
                        "Tree-based models on time features",
                        "Walk-forward validation"
                    ]
                },
                {
                    "no": "7.4",
                    "title": "Advanced NLP",
                    "topics": [
                        "GloVe and FastText embeddings",
                        "Fine-tuning BERT for classification and question answering",
                        "Sequence-to-sequence models",
                        "BLEU and perplexity"
                    ]
                },
                {
                    "no": "7.5",
                    "title": "Computer Vision",
                    "topics": [
                        "Image processing and CNNs",
                        "Transfer learning with pre-trained models",
                        "Detection with YOLO and the R-CNN family",
                        "Segmentation with U-Net and Mask R-CNN, and vision transformers"
                    ]
                },
                {
                    "no": "7.6",
                    "title": "Recommender Systems",
                    "topics": [
                        "Content-based and collaborative filtering",
                        "Cold-start problems",
                        "Ranking measures",
                        "Recommendations people can understand"
                    ]
                },
                {
                    "no": "7.7",
                    "title": "Reinforcement Learning",
                    "topics": [
                        "Agents, rewards and Markov decision processes",
                        "Q-learning and policy gradients",
                        "DQN and PPO overview",
                        "Use cases in pricing, robotics and games"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "What Will Sell Next Month?",
                    "body": "Forecast demand by product and region, and test your forecast against the past.",
                    "tools": [
                        "Prophet",
                        "SARIMA",
                        "LightGBM"
                    ]
                },
                {
                    "title": "The Machine with an Eye for Detail",
                    "body": "Teach a camera to spot product defects or unusual areas in scans.",
                    "tools": [
                        "YOLO",
                        "U-Net",
                        "transfer learning"
                    ]
                },
                {
                    "title": "You May Also Like",
                    "body": "Build a recommender that handles new users and can explain each suggestion.",
                    "tools": [
                        "Collaborative filtering",
                        "ranking measures"
                    ]
                }
            ]
        },
        {
            "n": 8,
            "title": "Deployment and MLOps",
            "weeks": "weeks 32-34",
            "line": "Move models out of notebooks and into the real world.",
            "modules": [
                {
                    "no": "8.1",
                    "title": "Model Serving",
                    "topics": [
                        "BentoML and MLflow model packages",
                        "Flask and FastAPI services",
                        "Container testing",
                        "Speed and load checks"
                    ]
                },
                {
                    "no": "8.2",
                    "title": "Cloud Machine Learning",
                    "topics": [
                        "Amazon SageMaker and Azure Machine Learning",
                        "Storage, compute and access basics",
                        "CI/CD for models",
                        "Uptime and latency tracking"
                    ]
                },
                {
                    "no": "8.3",
                    "title": "Reproducible Workflows",
                    "topics": [
                        "Data versioning with DVC",
                        "Experiment tracking and model registry",
                        "Pipelines in Airflow, ZenML or Kedro",
                        "Team handover that works"
                    ]
                },
                {
                    "no": "8.4",
                    "title": "Continuous Training and Monitoring",
                    "topics": [
                        "Retraining triggers",
                        "Data and model drift",
                        "Alerts and rollback",
                        "Automated deployment with GitHub Actions"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Model That Updates Itself",
                    "body": "Package a model, deploy it and set up monitoring that retrains it when the data changes.",
                    "tools": [
                        "MLflow",
                        "Airflow",
                        "DVC",
                        "GitHub Actions"
                    ]
                }
            ]
        },
        {
            "n": 9,
            "title": "Data Analytics and Visualisation Tools",
            "weeks": "weeks 35-37",
            "line": "Tell a story that leaders remember.",
            "modules": [
                {
                    "no": "9.1",
                    "title": "Excel for Fast Analysis",
                    "topics": [
                        "Lookups, Power Query and PivotTables",
                        "What-if analysis and goal seek",
                        "Interactive dashboards",
                        "Quick checks before heavy modelling"
                    ]
                },
                {
                    "no": "9.2",
                    "title": "Power BI",
                    "topics": [
                        "Data modelling and DAX",
                        "Time intelligence",
                        "Dashboard design",
                        "Copilot in Power BI"
                    ]
                },
                {
                    "no": "9.3",
                    "title": "Tableau",
                    "topics": [
                        "Joins, blending and maps",
                        "LOD expressions",
                        "Forecasting visuals",
                        "Dashboards and stories"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Data Story for Leaders",
                    "body": "Turn model results into a dashboard and a five-minute story that ends with a decision.",
                    "tools": [
                        "Power BI",
                        "Tableau",
                        "Excel"
                    ]
                }
            ]
        },
        {
            "n": 10,
            "title": "Data Management and SQL",
            "weeks": "weeks 38-40",
            "line": "Get the data you need without waiting for anyone.",
            "modules": [
                {
                    "no": "10.1",
                    "title": "SQL Fundamentals",
                    "topics": [
                        "Queries, filters and sorting",
                        "Joins, UNION and subqueries",
                        "Aggregation and ranking",
                        "Summaries leaders ask for"
                    ]
                },
                {
                    "no": "10.2",
                    "title": "Advanced SQL",
                    "topics": [
                        "Window functions and views",
                        "Indexes and execution plans",
                        "Normalisation and stored procedures",
                        "SQL with Python"
                    ]
                },
                {
                    "no": "10.3",
                    "title": "MongoDB and NoSQL",
                    "topics": [
                        "Documents and CRUD",
                        "Aggregation workflows",
                        "Schema design",
                        "CAP, replication and sharding"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "Build Your Own Feature Store",
                    "body": "Design the tables, write the SQL and create model-ready features from raw records.",
                    "tools": [
                        "SQL",
                        "MongoDB",
                        "Python"
                    ]
                }
            ]
        },
        {
            "n": 11,
            "title": "Big Data Analytics",
            "weeks": "weeks 41-42",
            "line": "Work with data that does not fit on one machine.",
            "modules": [
                {
                    "no": "11.1",
                    "title": "Hadoop and Spark",
                    "topics": [
                        "HDFS, MapReduce, YARN and Hive overview",
                        "RDDs, data frames and Spark SQL",
                        "PySpark and MLlib",
                        "Caching and partitioning"
                    ]
                },
                {
                    "no": "11.2",
                    "title": "Streaming and Databricks",
                    "topics": [
                        "Structured Streaming",
                        "Kafka for real-time data",
                        "Databricks notebooks and jobs",
                        "Real-time feature basics"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "A Million Events a Day",
                    "body": "Process streaming sensor data and feed it to a model in near real time.",
                    "tools": [
                        "Kafka",
                        "PySpark",
                        "Databricks"
                    ]
                }
            ]
        },
        {
            "n": 12,
            "title": "Domain Capstone",
            "weeks": "weeks 43-44",
            "line": "Solve a problem your future employer cares about.",
            "modules": [
                {
                    "no": "12.1",
                    "title": "Domain Choice and Scoping",
                    "topics": [
                        "Choose BFSI, healthcare, supply chain, manufacturing or HR",
                        "Define the problem, data and success measure",
                        "Plan the model and the GenAI or agent feature"
                    ]
                },
                {
                    "no": "12.2",
                    "title": "Build with AI Co-Lab",
                    "topics": [
                        "Work with a startup team",
                        "Deploy and monitor your solution",
                        "Present to a panel and handle questions"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "Your Capstone Launch",
                    "body": "Scope your domain problem, build with an AI Co-Lab team and rehearse your panel demo.",
                    "tools": [
                        "Your domain tools"
                    ]
                }
            ]
        }
    ],
    "optional": {
        "title": "Data Structures & Algorithms",
        "topics": [
            "Data structures: Big O, arrays, strings, linked lists, stacks, queues, hashing",
            "Trees and graphs: traversals, heaps, BFS, DFS, Dijkstra, sorting, binary search",
            "Problem solving: recursion, backtracking, dynamic programming, greedy methods, coding interviews"
        ]
    },
    "capstones": [
        {
            "title": "The Loan Officer's Co-Pilot",
            "challenge": "Good customers get rejected and risky ones slip through.",
            "build": "A default prediction system with clear reasons, fairness checks and an AI-written summary for the credit team.",
            "show": "A deployed model with an explanation screen.",
            "tools": [
                "XGBoost",
                "SHAP",
                "FastAPI",
                "LLM"
            ]
        },
        {
            "title": "The Early Warning System for Hospitals",
            "challenge": "Some patients return to hospital soon after they go home.",
            "build": "A readmission risk model that highlights the main factors and drafts a follow-up plan for staff to review.",
            "show": "A clinician-style dashboard and a fairness report on open data.",
            "tools": [
                "scikit-learn",
                "RAG",
                "Power BI"
            ]
        },
        {
            "title": "The Machine That Predicts Its Own Breakdown",
            "challenge": "Unplanned downtime stops a whole production line.",
            "build": "A predictive maintenance system on live sensor data, with an agent that raises the work order.",
            "show": "A streaming demo from sensor to alert.",
            "tools": [
                "Kafka",
                "PySpark",
                "LangGraph",
                "MLflow"
            ]
        },
        {
            "title": "The Shelf That Never Runs Empty",
            "challenge": "Retailers lose sales when popular products run out.",
            "build": "A demand and inventory engine that forecasts, sets reorder levels and explains each suggestion.",
            "show": "A what-if simulator for a store network.",
            "tools": [
                "Prophet",
                "LightGBM",
                "Azure Machine Learning"
            ]
        },
        {
            "title": "The Stay Interview Engine",
            "challenge": "Companies learn why people leave only after they resign.",
            "build": "An attrition model combined with feedback analysis that suggests what teams can improve.",
            "show": "An HR dashboard with privacy controls.",
            "tools": [
                "NLP",
                "clustering",
                "Tableau"
            ]
        },
        {
            "title": "The Quality Inspector That Never Blinks",
            "challenge": "Manual inspection misses small defects.",
            "build": "A computer vision system that detects, labels and logs defects, then reports patterns by shift and machine.",
            "show": "A live camera or video demo.",
            "tools": [
                "YOLO",
                "vision transformers",
                "Docker"
            ]
        },
        {
            "title": "The Crop Doctor",
            "challenge": "Farmers lose income when crop disease is spotted late.",
            "build": "An image model that detects crop disease from a phone photo and gives simple advice in a local language.",
            "show": "A phone demo tested on images the model has never seen.",
            "tools": [
                "Vision transformers",
                "FastAPI",
                "LLM"
            ]
        },
        {
            "title": "The UPI Fraud Shield",
            "challenge": "Digital payment fraud moves faster than manual checks.",
            "build": "A real-time scoring system that finds unusual payments and linked accounts, and explains every alert.",
            "show": "A live stream with fraud caught in seconds.",
            "tools": [
                "Kafka",
                "graph features",
                "LightGBM",
                "SHAP"
            ]
        },
        {
            "title": "The Power Demand Forecaster",
            "challenge": "Power companies pay heavily when they guess demand wrong.",
            "build": "A forecasting system that combines weather, season and usage to predict load and flag peak hours.",
            "show": "A forecast compared with a simple baseline.",
            "tools": [
                "Prophet",
                "XGBoost",
                "Airflow"
            ]
        },
        {
            "title": "The Medicine Safety Radar",
            "challenge": "Early signs of side effects are hidden in thousands of reports.",
            "build": "A language model pipeline that extracts drugs and reactions, groups similar cases and highlights signals for experts.",
            "show": "A signal dashboard on public safety data.",
            "tools": [
                "BERT",
                "RAG",
                "MLflow"
            ]
        },
        {
            "title": "The Smart Delivery Planner",
            "challenge": "Late deliveries cost money and lose customers.",
            "build": "A system that predicts delivery time, plans better routes and explains delays to the customer.",
            "show": "A side-by-side test against fixed routes.",
            "tools": [
                "Regression",
                "optimisation",
                "maps"
            ]
        },
        {
            "title": "The Next Best Offer Engine",
            "challenge": "Customers are tired of offers that do not fit them.",
            "build": "A recommender that picks the right product and time for each customer, and learns from every response.",
            "show": "An offline test with a measured lift over simple rules.",
            "tools": [
                "Recommenders",
                "reinforcement learning",
                "Azure Machine Learning"
            ]
        }
    ]
};
