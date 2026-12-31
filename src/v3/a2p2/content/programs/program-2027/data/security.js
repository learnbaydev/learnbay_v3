/** Generated from the client's syllabus file and checked word for word against the 2027 brochure (29 Dec 2026). Change a word only when the brochure changes. */
export const securityData = {
    "name": "AI Security & Governance",
    "outcomes": [
        "Map every AI system, its data and its risks in one clear view",
        "Apply the DPDP Act, EU AI Act, ISO/IEC 42001 and NIST AI RMF to real cases",
        "Security track: attack, harden and monitor LLM apps, RAG and agents",
        "Governance track: write AI policy, run impact assessments and lead an AI audit",
        "Present AI risk to a board, a client or an auditor with evidence"
    ],
    "tools": [
        "AWS",
        "Azure",
        "Microsoft Foundry",
        "Terraform",
        "Docker",
        "Kubernetes",
        "Trivy",
        "garak",
        "PyRIT",
        "Presidio",
        "NeMo Guardrails",
        "SIEM tools",
        "OWASP Top 10 for LLM Applications",
        "MITRE ATLAS",
        "NIST AI RMF",
        "ISO/IEC 42001 templates",
        "Risk register",
        "Model cards"
    ],
    "terms": [
        {
            "n": 1,
            "title": "AI Systems and Their Risks",
            "weeks": "weeks 1-3",
            "line": "See how AI works, and exactly where it breaks.",
            "modules": [
                {
                    "no": "1.1",
                    "title": "How Modern AI Works",
                    "topics": [
                        "LLMs, RAG and agents explained without heavy maths",
                        "Training data, prompts, tools and memory: what each part can expose",
                        "Built in-house, bought from a vendor or used through an API"
                    ]
                },
                {
                    "no": "1.2",
                    "title": "How AI Systems Fail",
                    "topics": [
                        "Hallucination, bias, data leakage and misuse",
                        "What changes when an agent can act on its own",
                        "Lessons from public AI incidents"
                    ]
                },
                {
                    "no": "1.3",
                    "title": "Know Your AI",
                    "topics": [
                        "AI inventory, including tools staff use without approval",
                        "Data flow maps from input to output",
                        "Who owns what: security, legal, risk, data and product teams"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The AI X-Ray",
                    "body": "Create an AI inventory and data flow map for a sample company, including the tools nobody approved.",
                    "tools": [
                        "Diagramming tools",
                        "AI register"
                    ]
                }
            ]
        },
        {
            "n": 2,
            "title": "Laws, Standards and Frameworks",
            "weeks": "weeks 4-6",
            "line": "Turn complex rules into a checklist your company can act on.",
            "modules": [
                {
                    "no": "2.1",
                    "title": "India's Rules for AI and Data",
                    "topics": [
                        "DPDP Act and Rules: consent, duties, breach reporting and the May 2027 deadline",
                        "India AI Governance Guidelines",
                        "What RBI, SEBI and IRDAI expect from regulated companies"
                    ]
                },
                {
                    "no": "2.2",
                    "title": "The EU AI Act",
                    "topics": [
                        "Risk levels, banned uses and transparency duties",
                        "High-risk systems and the new 2027 and 2028 dates",
                        "What applies to Indian exporters, IT services companies and global capability centres"
                    ]
                },
                {
                    "no": "2.3",
                    "title": "Global Standards in Practice",
                    "topics": [
                        "ISO/IEC 42001 for AI management systems",
                        "NIST AI Risk Management Framework",
                        "One control mapped to many rules, so work is done once"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Compliance Gap Finder",
                    "body": "Compare one AI product with one framework, list the gaps and rank what to fix first.",
                    "tools": [
                        "DPDP Act",
                        "ISO/IEC 42001",
                        "NIST AI RMF"
                    ]
                }
            ]
        },
        {
            "n": 3,
            "title": "AI Risk Assessment",
            "weeks": "weeks 7-8",
            "line": "Find the risk before an attacker, a customer or a regulator does.",
            "modules": [
                {
                    "no": "3.1",
                    "title": "Threat Modelling for AI",
                    "topics": [
                        "OWASP Top 10 for LLM Applications, 2026 edition",
                        "OWASP Top 10 for Agentic Applications",
                        "Attack paths with MITRE ATLAS"
                    ]
                },
                {
                    "no": "3.2",
                    "title": "Risk Scoring and Impact",
                    "topics": [
                        "Likelihood, impact and who could be harmed",
                        "Risk registers that lead to decisions",
                        "Controls, owners and deadlines"
                    ]
                },
                {
                    "no": "3.3",
                    "title": "Third-Party and Vendor AI Risk",
                    "topics": [
                        "Questions to ask before you buy an AI tool",
                        "Model, data and software supply chain risk",
                        "Contract points that protect your company"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Chatbot Risk File",
                    "body": "Threat-model a customer chatbot, score each risk and assign a control and an owner.",
                    "tools": [
                        "OWASP Top 10",
                        "MITRE ATLAS"
                    ]
                }
            ]
        },
        {
            "n": 4,
            "title": "Track Foundations",
            "weeks": "weeks 9-12",
            "line": "Choose Security or Governance and build your base.",
            "modules": [
                {
                    "no": "4.1",
                    "title": "Security Track: Secure Cloud for AI",
                    "topics": [
                        "Identity, least privilege and secrets on AWS or Azure",
                        "Network controls, private endpoints and encryption",
                        "Secure setup for hosted models and vector databases"
                    ]
                },
                {
                    "no": "4.2",
                    "title": "Security Track: DevSecOps for AI",
                    "topics": [
                        "Container and Kubernetes security",
                        "Infrastructure as code checks with Terraform and Trivy",
                        "Signed models, dependency scans and safe release pipelines"
                    ]
                },
                {
                    "no": "4.3",
                    "title": "Governance Track: AI Policy That Works",
                    "topics": [
                        "Acceptable use, approvals and exceptions",
                        "Policies people can follow without a lawyer",
                        "Rules for staff use of public AI tools"
                    ]
                },
                {
                    "no": "4.4",
                    "title": "Governance Track: AI Management System",
                    "topics": [
                        "Roles, committees and decision rights",
                        "Scope, objectives and documents for ISO/IEC 42001",
                        "Training and awareness across teams"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "Security Track: Lock Down the AI Cloud",
                    "body": "Build a cloud setup for an AI app with least privilege, private networking and automated checks.",
                    "tools": [
                        "AWS or Azure",
                        "Terraform",
                        "Trivy"
                    ]
                },
                {
                    "title": "Governance Track: The AI Policy Pack",
                    "body": "Write an AI use policy, approval flow and committee charter that a real company could adopt.",
                    "tools": [
                        "Policy and ISO/IEC 42001 templates"
                    ]
                }
            ]
        },
        {
            "n": 5,
            "title": "Core Practice",
            "weeks": "weeks 13-16",
            "line": "Protect real AI systems and the people they affect.",
            "modules": [
                {
                    "no": "5.1",
                    "title": "Security Track: Attacks on AI and How to Stop Them",
                    "topics": [
                        "Direct and indirect prompt injection",
                        "Data poisoning, model theft and unsafe output handling",
                        "Guardrails, PII masking and layered defence"
                    ]
                },
                {
                    "no": "5.2",
                    "title": "Security Track: Securing RAG, Agents and MCP",
                    "topics": [
                        "Access rights that follow the user into every answer",
                        "Agent identity, tool limits and human approval",
                        "Secure MCP servers, with logs for every action"
                    ]
                },
                {
                    "no": "5.3",
                    "title": "Governance Track: Fair, Explainable and Human-Led AI",
                    "topics": [
                        "Bias testing explained for non-coders",
                        "Explanations customers and regulators can understand",
                        "Human oversight that is real, not a rubber stamp"
                    ]
                },
                {
                    "no": "5.4",
                    "title": "Governance Track: Impact and Privacy Assessments",
                    "topics": [
                        "Data protection and AI impact assessments",
                        "Model cards and system documentation",
                        "Vendor contracts, audit rights and exit plans"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "Security Track: Attack It, Then Fix It",
                    "body": "Break a practice RAG assistant with hidden instructions, then harden it and run the attack again.",
                    "tools": [
                        "Guardrails",
                        "Presidio",
                        "MCP"
                    ]
                },
                {
                    "title": "Governance Track: The Impact Assessment",
                    "body": "Assess a lending or hiring AI for fairness, privacy and human oversight, and give a clear verdict.",
                    "tools": [
                        "Impact assessment",
                        "model card"
                    ]
                }
            ]
        },
        {
            "n": 6,
            "title": "Testing and Assurance",
            "weeks": "weeks 17-20",
            "line": "Break it, audit it and prove it is ready.",
            "modules": [
                {
                    "no": "6.1",
                    "title": "Security Track: AI Red Teaming",
                    "topics": [
                        "Plan a test, agree the scope and get permission",
                        "Automated testing with garak and PyRIT",
                        "Findings that engineers can fix and leaders can understand"
                    ]
                },
                {
                    "no": "6.2",
                    "title": "Security Track: Detection and Response",
                    "topics": [
                        "Logs and signals worth watching in AI systems",
                        "SIEM alerts for AI misuse",
                        "AI incident playbooks and recovery"
                    ]
                },
                {
                    "no": "6.3",
                    "title": "Governance Track: Auditing AI",
                    "topics": [
                        "Audit plan, sampling and evidence",
                        "Findings, root cause and corrective action",
                        "Preparing for an ISO/IEC 42001 audit"
                    ]
                },
                {
                    "no": "6.4",
                    "title": "Governance Track: Incidents and Board Reporting",
                    "topics": [
                        "Who to inform, when and with what facts",
                        "AI risk measures for leaders",
                        "Board papers that lead to a decision"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "Security Track: The Red Team Exercise",
                    "body": "Test a practice AI system within an agreed scope, report the findings and handle one live incident.",
                    "tools": [
                        "garak",
                        "PyRIT",
                        "SIEM"
                    ]
                },
                {
                    "title": "Governance Track: The Mock Audit",
                    "body": "Plan an audit, collect evidence, write the findings and present them to the board.",
                    "tools": [
                        "Audit plan",
                        "evidence templates"
                    ]
                }
            ]
        },
        {
            "n": 7,
            "title": "Joint Capstone and Career Preparation",
            "weeks": "weeks 21-24",
            "line": "Security and Governance learners work as one team, as they do in real companies.",
            "modules": [
                {
                    "no": "7.1",
                    "title": "One System, Two Views",
                    "topics": [
                        "Secure and assess the same AI system as a mixed team",
                        "Join attack findings and control evidence in one assurance report",
                        "Defend your decisions in front of a panel"
                    ]
                },
                {
                    "no": "7.2",
                    "title": "Certification Preparation",
                    "topics": [
                        "Security: Microsoft SC-500 and AWS Certified Security - Specialty topics",
                        "Governance: IAPP AIGP and ISO/IEC 42001 topics",
                        "Exams are booked with the outside bodies that run them"
                    ]
                }
            ],
            "projects": [
                {
                    "title": "The Joint Assurance Review",
                    "body": "Work as a mixed team to secure and assess one AI system, then rehearse your panel defence.",
                    "tools": [
                        "All earlier tools"
                    ]
                }
            ]
        }
    ],
    "optional": null,
    "capstones": [
        {
            "title": "The Unhackable Bank Assistant",
            "challenge": "A bank chatbot that leaks one customer's data can end up in the news.",
            "build": "A secured banking assistant with access control, PII masking, guardrails and full logs, tested against real attack patterns.",
            "show": "A live attack-and-defend demo with a before-and-after score.",
            "tools": [
                "Azure or AWS",
                "NeMo Guardrails",
                "Presidio",
                "garak"
            ]
        },
        {
            "title": "The AI Red Team Report",
            "challenge": "Companies launch AI apps without ever trying to break them.",
            "build": "A planned red team exercise on a practice LLM app, with ranked findings, fixes and a retest.",
            "show": "A client-ready report and a five-minute executive summary.",
            "tools": [
                "PyRIT",
                "garak",
                "OWASP Top 10 for LLM Applications"
            ]
        },
        {
            "title": "The Agent Permission System",
            "challenge": "An AI agent with too much access can do damage in seconds.",
            "build": "A control layer that gives every agent an identity, limits its tools, asks for approval and can stop it instantly.",
            "show": "A demo where a hijacked agent is blocked before it acts.",
            "tools": [
                "MCP",
                "OAuth",
                "policy rules",
                "audit logs"
            ]
        },
        {
            "title": "The Poisoned Document Trap",
            "challenge": "One hidden instruction in a file can take over an AI assistant.",
            "build": "A hardened document assistant that screens files, separates instructions from data and respects user access.",
            "show": "The same attack run on a weak and a secured version.",
            "tools": [
                "RAG",
                "vector database",
                "guardrails"
            ]
        },
        {
            "title": "The AI Security Control Room",
            "challenge": "Security teams cannot see what their AI systems are doing.",
            "build": "A monitoring setup that collects AI logs, detects misuse and leakage, and starts the right response playbook.",
            "show": "A simulated incident handled from alert to closure.",
            "tools": [
                "SIEM",
                "OpenTelemetry",
                "Kubernetes"
            ]
        },
        {
            "title": "The Trusted AI Supply Chain",
            "challenge": "Teams download models and packages without checking them.",
            "build": "A release pipeline that scans models, code and containers, verifies their origin and blocks unsafe releases.",
            "show": "A pipeline that stops a tampered model.",
            "tools": [
                "Trivy",
                "Terraform",
                "GitHub Actions"
            ]
        },
        {
            "title": "The DPDP Readiness Plan",
            "challenge": "Indian companies need to be ready for May 2027.",
            "build": "A complete plan for one AI product: data map, consent flow, gaps, owners, breach process and deadlines.",
            "show": "A board presentation with a costed roadmap.",
            "tools": [
                "DPDP Act and Rules",
                "data flow maps",
                "risk register"
            ]
        },
        {
            "title": "The Fair Lending Review",
            "challenge": "An unfair loan model can reject good customers and nobody notices.",
            "build": "A full impact assessment of a lending AI covering bias, explanations, human review and customer notice.",
            "show": "A decision paper: approve, fix or stop.",
            "tools": [
                "Impact assessment",
                "RBI guidance",
                "model cards"
            ]
        },
        {
            "title": "The Hiring AI on Trial",
            "challenge": "Hiring tools can shut out good candidates, and the EU treats many of them as high-risk.",
            "build": "An EU AI Act and fairness review of a resume screening tool, with required controls and vendor questions.",
            "show": "A mock hearing where you defend your findings.",
            "tools": [
                "EU AI Act checklist",
                "bias test results",
                "vendor review"
            ]
        },
        {
            "title": "The ISO/IEC 42001 Mock Audit",
            "challenge": "Clients are starting to ask for proof of responsible AI.",
            "build": "An internal audit of a sample company's AI management system, from plan and evidence to findings and corrective action.",
            "show": "A full audit file and a closing meeting role-play.",
            "tools": [
                "ISO/IEC 42001 templates",
                "evidence log"
            ]
        },
        {
            "title": "The Shadow AI Clean-Up",
            "challenge": "Staff paste company data into AI tools that nobody approved.",
            "build": "A program that discovers AI use, rates each tool, sets a clear policy and offers safe alternatives.",
            "show": "An AI register, policy and 60-day rollout plan.",
            "tools": [
                "Survey",
                "AI register",
                "risk scoring"
            ]
        },
        {
            "title": "The Hospital AI Safety Case",
            "challenge": "Doctors need proof before they trust an AI tool with patients.",
            "build": "A joint security and governance case for a clinical notes assistant: threats, privacy, accuracy limits, oversight and incident plan.",
            "show": "One assurance report presented to a hospital-style panel.",
            "tools": [
                "MITRE ATLAS",
                "NIST AI RMF",
                "Presidio"
            ]
        }
    ]
};
