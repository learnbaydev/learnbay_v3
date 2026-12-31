/** Generated from the client's syllabus file and checked word for word against the 2027 brochure (29 Dec 2026). Change a word only when the brochure changes. */
export const dataProfessionalsData = {
    "name": "AI for Data Professionals",
    "outcomes": [
        "Build ask-your-data assistants that business teams can trust",
        "Automate reporting, data quality checks and KPI investigations with agents",
        "Prepare documents and tables so that AI can use them",
        "Explain predictions in language leaders understand",
        "Move from reporting on the past to building with AI"
    ],
    "tools": [
        "Python",
        "Pandas",
        "SQL",
        "PyTorch",
        "scikit-learn",
        "XGBoost",
        "LangChain",
        "LangGraph",
        "MCP",
        "Pinecone",
        "MongoDB",
        "Power BI",
        "PySpark",
        "Databricks",
        "MLflow",
        "AWS",
        "Azure"
    ],
    "terms": [
        {
            "n": 1,
            "title": "Python for AI and Data Work",
            "weeks": "weeks 1-4",
            "line": "Replace repeat spreadsheet work with code you can run again and again.",
            "modules": [
                {
                    "no": "1.1",
                    "title": "Python Essentials for Data People",
                    "topics": [
                        "Check data for gaps, duplicates and odd values",
                        "Variables, numbers, strings, lists, tuples, sets and dictionaries",
                        "Decisions and loops with if, elif, else, for, while, break and continue"
                    ]
                },
                {
                    "no": "1.2",
                    "title": "Reusable Data Functions",
                    "topics": [
                        "Build a personal toolkit you can use at work",
                        "Functions with flexible arguments, lambda and comprehensions",
                        "Classes, objects, inheritance and method overriding"
                    ]
                },
                {
                    "no": "1.3",
                    "title": "Taming Messy Files",
                    "topics": [
                        "Load the files that usually break your reports",
                        "Read and write text, CSV and JSON files with pathlib",
                        "Find and clean patterns with regular expressions",
                        "Handle failures with try, except, finally and custom exceptions"
                    ]
                },
                {
                    "no": "1.4",
                    "title": "Exploring Data with Pandas and Charts",
                    "topics": [
                        "Find the story in a sales table",
                        "Fast array maths and broadcasting in NumPy",
                        "Clean, filter, merge and group tables in Pandas",
                        "Clear charts with Matplotlib and Seaborn"
                    ]
                },
                {
                    "no": "1.5",
                    "title": "Live Data and AI-Assisted Coding",
                    "topics": [
                        "Pull fresh data on a schedule",
                        "Git and GitHub workflows, and virtual environments",
                        "REST APIs, async basics and data validation with Pydantic",
                        "AI coding assistants: write faster, then review every line"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Messy File Fixer",
                    "body": "Take the files that break your reports, clean them with reusable functions and log every problem found.",
                    "tools": [
                        "Python",
                        "pathlib",
                        "regex"
                    ]
                },
                {
                    "title": "The Story in the Sales Data",
                    "body": "Pull fresh data through an API, explore it and present three findings a sales head can use.",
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
            "title": "Machine Learning and Language Model Basics",
            "weeks": "weeks 5-7",
            "line": "Know what the model is doing with your data.",
            "modules": [
                {
                    "no": "2.1",
                    "title": "Machine Learning in Practice",
                    "topics": [
                        "Turn a business question into a prediction problem",
                        "Supervised and unsupervised learning, data splits, bias and variance",
                        "Regression and classification, from first model to final score",
                        "RMSE, precision, recall, F1 and ROC-AUC in plain terms"
                    ]
                },
                {
                    "no": "2.2",
                    "title": "Neural Networks for Tabular Data",
                    "topics": [
                        "Compare a neural network with a simpler model",
                        "Perceptrons, layers, backpropagation and optimisers",
                        "Train, test and tune a small network in PyTorch"
                    ]
                },
                {
                    "no": "2.3",
                    "title": "Turning Text into Data",
                    "topics": [
                        "Add reviews, emails and notes to your analysis",
                        "Text cleaning, TF-IDF and Word2Vec embeddings",
                        "Named entity recognition, topic modelling and part-of-speech tagging"
                    ]
                },
                {
                    "no": "2.4",
                    "title": "How Language Models Work",
                    "topics": [
                        "Know why an assistant answers the way it does",
                        "Self-attention, positional encoding, encoders and decoders",
                        "BERT and GPT side by side: when to use each one"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "Voice of the Customer",
                    "body": "Read thousands of reviews, group them into themes and show what to fix first.",
                    "tools": [
                        "Hugging Face",
                        "topic modelling"
                    ]
                }
            ]
        },
        {
            "n": 3,
            "title": "Generative AI on Company Data",
            "weeks": "weeks 8-13",
            "line": "Let people ask questions and get answers from real business data.",
            "modules": [
                {
                    "no": "3.1",
                    "title": "Prompting for Analysis",
                    "topics": [
                        "Get analysis you can check, not just text that sounds right",
                        "Predictive and generative AI, foundation models and reasoning models",
                        "Zero-shot, few-shot and step-by-step prompting",
                        "Context engineering: give the model the right facts at the right time",
                        "Reusable templates and scored prompt tests"
                    ]
                },
                {
                    "no": "3.2",
                    "title": "Choosing Models for Data Tasks",
                    "topics": [
                        "Test models on your own tables, not on hype",
                        "GPT, Claude, Gemini, Llama and small open models compared",
                        "Tokens, context windows, temperature, top-p, hallucination and cost",
                        "Hugging Face model hub, tokenizers and pipelines"
                    ]
                },
                {
                    "no": "3.3",
                    "title": "Text-to-SQL and Data Assistants",
                    "topics": [
                        "Use schema context, query checks and read-only access",
                        "Structured outputs, function calling and streaming responses",
                        "Conversation memory, plus document, image and audio inputs"
                    ]
                },
                {
                    "no": "3.4",
                    "title": "RAG for Reports and Documents",
                    "topics": [
                        "Search tables, PDFs and policies in one place",
                        "Smart chunking, embeddings and vector databases: Pinecone, FAISS and Chroma",
                        "Hybrid search, re-ranking, multimodal RAG, Graph RAG and agentic RAG",
                        "Score every answer for accuracy, relevance and sources"
                    ]
                },
                {
                    "no": "3.5",
                    "title": "Document-to-Data Pipelines",
                    "topics": [
                        "Turn unstructured files into clean tables",
                        "Prompt templates, output parsers, chains and tools",
                        "Connect databases, documents and APIs with LangChain and LlamaIndex"
                    ]
                },
                {
                    "no": "3.6",
                    "title": "Fine-Tuning and Synthetic Data",
                    "topics": [
                        "Create safe test data when real data is sensitive",
                        "LoRA, QLoRA and instruction tuning, and when not to fine-tune",
                        "Prepare, clean and label training data",
                        "Image generation essentials: GAN, VAE, Stable Diffusion and Flux"
                    ]
                },
                {
                    "no": "3.7",
                    "title": "Enterprise Data and AI on Azure",
                    "topics": [
                        "Connect AI to governed data sources",
                        "Deploy models and manage endpoints with Azure OpenAI in Microsoft Foundry",
                        "Enterprise identity, security and compliance settings"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "Talk to Your Database",
                    "body": "Let a sales manager ask questions in plain English and get a checked SQL query, a chart and a short answer.",
                    "tools": [
                        "LangChain",
                        "SQL"
                    ]
                },
                {
                    "title": "Search Every Report at Once",
                    "body": "Build an assistant that finds the answer across tables, PDFs and policies, and shows where it came from.",
                    "tools": [
                        "RAG",
                        "Pinecone",
                        "Chroma"
                    ]
                }
            ]
        },
        {
            "n": 4,
            "title": "AI Agents for Data Teams",
            "weeks": "weeks 14-17",
            "line": "Hand over the repeat analysis and keep the judgement.",
            "modules": [
                {
                    "no": "4.1",
                    "title": "Agents That Explore Data",
                    "topics": [
                        "Let an agent do the first pass of analysis",
                        "Goals, roles, planning loops, tool use and self-reflection",
                        "Short-term, long-term and episodic memory",
                        "Failure recovery and safe stopping"
                    ]
                },
                {
                    "no": "4.2",
                    "title": "KPI Investigation with LangGraph",
                    "topics": [
                        "Trace a KPI drop step by step",
                        "Stateful graphs, conditional routing, checkpoints and retries",
                        "Human approval before high-impact actions"
                    ]
                },
                {
                    "no": "4.3",
                    "title": "Analyst Agent Teams",
                    "topics": [
                        "Pair an analyst agent with a reviewer agent",
                        "CrewAI roles, hierarchies and task delegation",
                        "Microsoft Agent Framework for multi-agent conversations"
                    ]
                },
                {
                    "no": "4.4",
                    "title": "Connecting Agents to Databases",
                    "topics": [
                        "Give agents safe, limited access to data",
                        "Build MCP servers and clients that connect AI to real tools",
                        "Agent-to-agent (A2A) patterns and secure context sharing"
                    ]
                },
                {
                    "no": "4.5",
                    "title": "Automated Reporting",
                    "topics": [
                        "Send the weekly report without building it by hand",
                        "Drag-and-drop agents in workflow builders such as n8n",
                        "Amazon Bedrock models, agents, IAM and AWS integration",
                        "Feasibility, cost and ROI before you automate"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Report That Writes Itself",
                    "body": "Pull the week's data, find what changed and draft the commentary. An analyst approves it before it goes out.",
                    "tools": [
                        "Pandas",
                        "LangGraph",
                        "n8n"
                    ]
                }
            ]
        },
        {
            "n": 5,
            "title": "Reliable and Responsible AI",
            "weeks": "weeks 18-20",
            "line": "Earn the trust of the people who use your numbers.",
            "modules": [
                {
                    "no": "5.1",
                    "title": "Deploying Data Assistants",
                    "topics": [
                        "Put your assistant in front of real users",
                        "Model and prompt versioning",
                        "FastAPI services packaged with Docker",
                        "Local and cloud inference, with vLLM and quantisation basics"
                    ]
                },
                {
                    "no": "5.2",
                    "title": "Always-Fresh AI Pipelines",
                    "topics": [
                        "Keep answers current as documents change",
                        "Production RAG and vector database operations",
                        "Agent workflows with state, and CI/CD with automated quality checks"
                    ]
                },
                {
                    "no": "5.3",
                    "title": "Tracking Accuracy and Cost",
                    "topics": [
                        "Report on AI the way you report on the business",
                        "Trace every call: latency, tokens, errors and cost",
                        "Alerts, rollback and cost control"
                    ]
                },
                {
                    "no": "5.4",
                    "title": "Data Privacy and Guardrails",
                    "topics": [
                        "Mask personal data and respect access rules",
                        "Bias, hallucination and misuse risks",
                        "Guardrails, prompt injection defence and red teaming",
                        "Human approval, audit logs and India's DPDP Act"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Assistant Your Team Can Trust",
                    "body": "Put your data assistant live with privacy checks, a test set and a dashboard for accuracy and cost.",
                    "tools": [
                        "FastAPI",
                        "Docker",
                        "guardrails"
                    ]
                }
            ]
        },
        {
            "n": 6,
            "title": "Statistics and Machine Learning",
            "weeks": "weeks 21-24",
            "line": "Back every insight with evidence.",
            "modules": [
                {
                    "no": "6.1",
                    "title": "Statistics and Probability",
                    "topics": [
                        "Probability and Bayes' theorem for everyday decisions",
                        "Sampling methods and what they can hide",
                        "Averages, spread, skewness and outliers",
                        "Central limit theorem and confidence intervals"
                    ]
                },
                {
                    "no": "6.2",
                    "title": "Hypothesis Testing",
                    "topics": [
                        "Set up a fair test and read the p-value correctly",
                        "z, t, chi-square and ANOVA tests",
                        "Design and size an A/B test",
                        "Avoid type 1 and type 2 errors"
                    ]
                },
                {
                    "no": "6.3",
                    "title": "Data Preparation and EDA",
                    "topics": [
                        "Handle missing values and outliers with a reason",
                        "Encoding, scaling and feature engineering",
                        "Two-variable and multivariate analysis",
                        "Spot data leakage early"
                    ]
                },
                {
                    "no": "6.4",
                    "title": "Core Machine Learning Models",
                    "topics": [
                        "Linear and logistic regression",
                        "KNN, Naive Bayes, decision trees and SVM",
                        "Confusion matrix and threshold choice",
                        "Match the model to the business cost of an error"
                    ]
                },
                {
                    "no": "6.5",
                    "title": "Advanced and Explainable Models",
                    "topics": [
                        "Random forest and XGBoost",
                        "Tuning with cross-validation",
                        "Clustering and PCA",
                        "SHAP explanations for non-technical teams"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "Did the Campaign Really Work?",
                    "body": "Design an A/B test, check the result and write a one-page recommendation with the limits stated clearly.",
                    "tools": [
                        "SciPy",
                        "hypothesis tests"
                    ]
                },
                {
                    "title": "Customers About to Leave",
                    "body": "Predict churn, explain the reasons and suggest the next best action for each group.",
                    "tools": [
                        "XGBoost",
                        "SHAP"
                    ]
                }
            ]
        },
        {
            "n": 7,
            "title": "Data Analysis and Visualisation",
            "weeks": "weeks 25-28",
            "line": "Go from raw tables to decisions people act on.",
            "modules": [
                {
                    "no": "7.1",
                    "title": "Advanced SQL",
                    "topics": [
                        "Window and ranking functions for real questions",
                        "Partitioning and custom functions",
                        "Cohort, funnel and retention analysis",
                        "Query tuning on large tables"
                    ]
                },
                {
                    "no": "7.2",
                    "title": "MongoDB and NoSQL",
                    "topics": [
                        "Documents, JSON and flexible schemas",
                        "Aggregation pipelines",
                        "Vector search for AI use cases",
                        "When NoSQL is the better choice"
                    ]
                },
                {
                    "no": "7.3",
                    "title": "Power BI with AI",
                    "topics": [
                        "Data models built for speed",
                        "DAX and time intelligence",
                        "Copilot in Power BI",
                        "AI commentary that is checked before it is shared"
                    ]
                },
                {
                    "no": "7.4",
                    "title": "Big Data with Spark",
                    "topics": [
                        "Hadoop overview and distributed processing",
                        "Spark SQL and PySpark",
                        "Databricks notebooks and jobs",
                        "Performance basics"
                    ]
                },
                {
                    "no": "7.5",
                    "title": "Time Series Forecasting",
                    "topics": [
                        "Trend, seasonality and stationarity",
                        "Moving averages and ARIMA",
                        "Multivariate series",
                        "Backtesting before you trust a forecast"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Leadership Dashboard",
                    "body": "Go from raw tables to one dashboard with AI commentary that you have checked line by line.",
                    "tools": [
                        "SQL",
                        "DAX",
                        "Power BI"
                    ]
                },
                {
                    "title": "What Happens Next Month?",
                    "body": "Process a large transaction dataset and forecast demand, then test the forecast on data it has never seen.",
                    "tools": [
                        "PySpark",
                        "Databricks",
                        "ARIMA"
                    ]
                }
            ]
        },
        {
            "n": 8,
            "title": "NLP and Cloud Machine Learning",
            "weeks": "weeks 29-30",
            "line": "Put text and prediction to work at scale.",
            "modules": [
                {
                    "no": "8.1",
                    "title": "Applied NLP",
                    "topics": [
                        "Text similarity and duplicate detection",
                        "Sentiment analysis",
                        "Document retrieval and clustering",
                        "Matching names and records that do not quite match"
                    ]
                },
                {
                    "no": "8.2",
                    "title": "Machine Learning on AWS and Azure",
                    "topics": [
                        "Train and tune on Amazon SageMaker and Azure Machine Learning",
                        "Track experiments with MLflow",
                        "Deploy and monitor models",
                        "Detect drift before users do"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Duplicate Hunter",
                    "body": "Find customer records that are the same person under different spellings, then deploy and monitor the model.",
                    "tools": [
                        "NLP",
                        "SageMaker",
                        "MLflow"
                    ]
                }
            ]
        },
        {
            "n": 9,
            "title": "Path and Capstone",
            "weeks": "weeks 31-32",
            "line": "Choose your path and build the project you will be known for.",
            "modules": [
                {
                    "no": "9.1",
                    "title": "Choose Your Path",
                    "topics": [
                        "Analytics & BI: agents that explain the business",
                        "Data Engineering: pipelines that are ready for AI",
                        "Data Science: predictions with a GenAI explanation layer"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "Your Path Project Plan",
                    "body": "Scope a project for Analytics and BI, Data Engineering or Data Science, with a clear measure of success.",
                    "tools": [
                        "Project brief",
                        "data audit"
                    ]
                }
            ]
        }
    ],
    "optional": null,
    "capstones": [
        {
            "title": "The Analyst in Your Pocket",
            "challenge": "Leaders wait days for simple answers.",
            "build": "An assistant that answers business questions from live data, shows the query behind each number and refuses when it is not sure.",
            "show": "A live question-and-answer session with a panel.",
            "tools": [
                "Text-to-SQL",
                "LangGraph",
                "MCP",
                "FastAPI"
            ]
        },
        {
            "title": "The KPI Detective",
            "challenge": "A number drops and everyone asks why.",
            "build": "An agent that checks segments, dates and events, ranks likely causes and writes a one-page brief.",
            "show": "A case file for a real KPI drop, with evidence.",
            "tools": [
                "LangGraph",
                "SQL",
                "Python"
            ]
        },
        {
            "title": "The AI-Ready Data Factory",
            "challenge": "AI projects fail when the data is not ready.",
            "build": "A pipeline that collects, cleans, checks, masks and indexes data for AI use, with a quality score at every step.",
            "show": "A running pipeline with a data quality dashboard.",
            "tools": [
                "PySpark",
                "Databricks",
                "Pinecone",
                "MLflow"
            ]
        },
        {
            "title": "The Fraud Radar",
            "challenge": "Fraud hides inside millions of normal transactions.",
            "build": "A detection system that scores transactions, explains each alert and learns from investigator feedback.",
            "show": "A dashboard with alert reasons and a precision report.",
            "tools": [
                "XGBoost",
                "SHAP",
                "Spark",
                "Power BI"
            ]
        },
        {
            "title": "The Demand Crystal Ball",
            "challenge": "Too much stock ties up cash and too little loses sales.",
            "build": "A forecasting engine with scenarios and an AI commentary that explains each change.",
            "show": "A forecast tested against held-back data.",
            "tools": [
                "ARIMA",
                "machine learning",
                "Azure Machine Learning"
            ]
        },
        {
            "title": "The Boardroom Briefing",
            "challenge": "Monthly reviews take days to prepare.",
            "build": "An agent team that builds the dashboard, writes the story and prepares answers to likely questions.",
            "show": "A complete board pack created from raw data.",
            "tools": [
                "CrewAI",
                "Power BI",
                "RAG"
            ]
        },
        {
            "title": "The Self-Repairing Pipeline",
            "challenge": "Broken data is often noticed only when a report is wrong.",
            "build": "An agent that watches data pipelines, finds the break, suggests a fix and tests it before a person approves.",
            "show": "A live demo where a pipeline breaks and recovers.",
            "tools": [
                "PySpark",
                "LangGraph",
                "data quality tests"
            ]
        },
        {
            "title": "The One Customer View",
            "challenge": "The same customer appears five times in five systems.",
            "build": "A matching engine that joins customer records, scores each match and builds one trusted profile with privacy controls.",
            "show": "A before-and-after customer count with match accuracy.",
            "tools": [
                "NLP",
                "Spark",
                "SQL"
            ]
        },
        {
            "title": "The Call Centre Goldmine",
            "challenge": "Companies record thousands of calls and learn from very few.",
            "build": "A pipeline that transcribes calls, finds reasons and mood, and shows leaders the top problems to fix.",
            "show": "A dashboard built from a sample call set.",
            "tools": [
                "Speech-to-text",
                "topic modelling",
                "Power BI"
            ]
        },
        {
            "title": "The Metric Dictionary",
            "challenge": "Two teams report two different revenue numbers.",
            "build": "A governed metrics layer with an assistant that explains each number, its formula and its source.",
            "show": "One question asked by two teams, with one consistent answer.",
            "tools": [
                "SQL",
                "semantic models",
                "RAG"
            ]
        },
        {
            "title": "The Smart Pricing Lab",
            "challenge": "Prices are often set by habit instead of evidence.",
            "build": "A model that estimates how demand reacts to price, simulates options and explains the trade-offs.",
            "show": "A pricing simulator with a tested recommendation.",
            "tools": [
                "XGBoost",
                "causal analysis",
                "Power BI"
            ]
        },
        {
            "title": "The Regulator-Ready Report",
            "challenge": "Compliance reports take weeks and one error can be costly.",
            "build": "A workflow that builds the report, traces every figure to its source and flags anything unusual for review.",
            "show": "A sample report with full data lineage.",
            "tools": [
                "SQL",
                "MCP",
                "Databricks"
            ]
        }
    ]
};
