/** The syllabus from the client's 2027 brochure (Cloud_DevOps_for_IT_Support_and_IT_Operations_Brochure_2027.pdf, pages 13 to 28; client,
 *  21 Dec 2026), word for word: each module's topics, labs and projects, its "In your work" note, the four capstones
 *  and what each term leads to. For the V2 page only; V1 keeps the live syllabus. */
export const itopsSyllabus = [
    {
        title: "Cloud Basics and Linux Fundamentals",
        duration: "20 hrs",
        subtitle: "Most cloud systems you will support run on Linux. This module is where you learn to work on them directly.",
        count: "Term 1: Linux and Python Foundations · 4 topics · 5 labs",
        chapters: [
            {
                title: "Linux basics and system administration",
                topics: [
                    "Architecture, kernel and shell, key commands, file permissions"
                ]
            },
            {
                title: "Users, access and monitoring",
                topics: [
                    "Users and groups, sudo configuration, monitoring with top and df"
                ]
            },
            {
                title: "Networking, SSH and shell scripting",
                topics: [
                    "Static IPs and interfaces, SSH keys, shell scripts and loops"
                ]
            },
            {
                title: "Introduction to cloud computing",
                topics: [
                    "A first look at AWS, Azure and Google Cloud"
                ]
            },
            {
                title: "Lab exercises",
                topics: [
                    "Manage users and groups",
                    "Configure sudo access",
                    "Monitor with top and df",
                    "Generate SSH keys",
                    "Set up a static IP"
                ]
            },
            {
                title: "In your work: Resolve, not escalate",
                topics: [
                    "With Linux commands, permissions and system monitoring, you can investigate a server issue yourself."
                ]
            }
        ]
    },
    {
        title: "Python Programming Essentials",
        duration: "25 hrs",
        subtitle: "The module starts from variables and data types and builds up to cloud automation scripts.",
        count: "Term 1: Linux and Python Foundations · 5 topics · 4 labs",
        chapters: [
            {
                title: "Python basics and fundamentals",
                topics: [
                    "Variables, data types, operators, PyCharm and Jupyter"
                ]
            },
            {
                title: "Python programming foundations",
                topics: [
                    "If-else, loops, functions, *args and **kwargs"
                ]
            },
            {
                title: "Data handling and structures",
                topics: [
                    "Lists, nested dictionaries, reading and writing files"
                ]
            },
            {
                title: "Advanced Python concepts",
                topics: [
                    "Comprehensions, lambda expressions, exception handling"
                ]
            },
            {
                title: "Python for cloud and DevOps",
                topics: [
                    "Cloud automation scripts, cloud libraries, automated deployment"
                ]
            },
            {
                title: "Lab exercises",
                topics: [
                    "Set up PyCharm and Jupyter",
                    "Read and write files safely",
                    "Handle errors with try-except",
                    "Automate a cloud task"
                ]
            },
            {
                title: "In your work: Your first automations",
                topics: [
                    "The scripts you write here are the start of the automated remediation you build in your specialisation."
                ]
            },
            {
                title: "After Term 1, you can",
                topics: [
                    "Run and manage a Linux server",
                    "Write shell scripts that automate tasks",
                    "Automate cloud tasks with Python"
                ]
            }
        ]
    },
    {
        title: "AWS Cloud Practitioner",
        duration: "20 to 25 hrs",
        subtitle: "Your first cloud platform. You learn the services behind the systems you will monitor and support.",
        count: "Term 2: AWS Cloud · 4 topics · 3 labs · 2 projects",
        chapters: [
            {
                title: "Cloud computing and AWS fundamentals",
                topics: [
                    "IaaS, PaaS and SaaS, regions and zones, shared responsibility model"
                ]
            },
            {
                title: "AWS core services",
                topics: [
                    "EC2, S3 buckets and storage classes, RDS, Lambda"
                ]
            },
            {
                title: "Security, identity and access management",
                topics: [
                    "Root account and MFA, IAM users, roles and policies, security groups"
                ]
            },
            {
                title: "Monitoring, pricing and basic operations",
                topics: [
                    "CloudWatch metrics and logs, billing alerts, cost optimisation"
                ]
            },
            {
                title: "Hands-on labs",
                topics: [
                    "Launch an EC2 instance",
                    "Create an S3 bucket",
                    "Configure IAM"
                ]
            },
            {
                title: "2 real-time projects",
                topics: [
                    "Static website hosting with CDN: A static website on S3 with CloudFront caching, access logs and bucket policies. Tools: S3, CloudFront, IAM.",
                    "EC2 deployment and monitoring pipeline: An application on EC2 with CloudWatch metrics, CPU alerts and dashboards. Tools: EC2, CloudWatch, Alarms."
                ]
            }
        ]
    },
    {
        title: "AWS Professional Solutions Architect",
        duration: "30 hrs",
        subtitle: "Knowing how highly available systems are designed helps you find what failed when one of them goes down.",
        count: "Term 2: AWS Cloud · 5 topics · 2 projects",
        chapters: [
            {
                title: "Compute and networking architecture",
                topics: [
                    "EC2 types and AMIs, Auto Scaling, load balancing, VPC design, network ACLs"
                ]
            },
            {
                title: "Storage and database architecture",
                topics: [
                    "EBS snapshots, S3 lifecycle and encryption, RDS Multi-AZ, DynamoDB"
                ]
            },
            {
                title: "Serverless and advanced AWS services",
                topics: [
                    "Lambda triggers, API Gateway, Amazon Redshift, event-driven workflows"
                ]
            },
            {
                title: "High availability, DR and migration",
                topics: [
                    "Fault-tolerant design, Multi-AZ and multi-region, RPO and RTO, lift-and-shift"
                ]
            },
            {
                title: "Case studies and certification preparation",
                topics: [
                    "Design scenarios, cost optimisation, Solutions Architect (Associate) practice"
                ]
            },
            {
                title: "Projects with a dedicated mentor",
                topics: [
                    "Scalable multi-tier application architecture: EC2 Auto Scaling, load balancers, Multi-AZ RDS and S3, as one scalable backend. Tools: ALB, ASG, RDS.",
                    "Serverless order processing system: API Gateway receives orders, Lambda processes them, DynamoDB stores them. Tools: Lambda, API Gateway, DynamoDB."
                ]
            },
            {
                title: "After Term 2, you can",
                topics: [
                    "Build, secure and manage AWS workloads",
                    "Design scalable, highly available architectures",
                    "Prepare for AWS Solutions Architect (Associate)"
                ]
            }
        ]
    },
    {
        title: "DevOps Mastery: Infrastructure and Automation",
        duration: "60 hrs",
        subtitle: "The core of the program. You learn the tools that take you from fixing an issue to automating the fix.",
        count: "Term 3: DevOps · 11 topics · 2 projects",
        chapters: [
            {
                title: "Introduction to DevOps",
                topics: [
                    "Lifecycle, key principles, culture and team roles"
                ]
            },
            {
                title: "Server and application virtualization",
                topics: [
                    "Hypervisors (VMware, KVM, Hyper-V), virtual machines, ThinApp and XenApp"
                ]
            },
            {
                title: "Version control",
                topics: [
                    "Git workflow, branching, merging, GitHub and GitLab, pull requests"
                ]
            },
            {
                title: "Continuous integration",
                topics: [
                    "Jenkins, GitLab CI, YAML syntax, runners, pipelines"
                ]
            },
            {
                title: "Containerization",
                topics: [
                    "VMs and containers compared, Docker images, containers and registries"
                ]
            },
            {
                title: "Build and release management",
                topics: [
                    "Maven and Gradle, Nexus and JFrog Artifactory"
                ]
            },
            {
                title: "Data migration in DevOps and multi-cloud",
                topics: [
                    "Lift-and-shift, re-platforming, rollback planning, data integrity"
                ]
            },
            {
                title: "Continuous delivery and deployment automation",
                topics: [
                    "Ansible playbooks and roles, Terraform configuration and state"
                ]
            },
            {
                title: "Container orchestration basics",
                topics: [
                    "Kubernetes pods, services, ConfigMaps and secrets, Helm charts"
                ]
            },
            {
                title: "Continuous monitoring",
                topics: [
                    "Prometheus, Grafana dashboards, ELK Stack"
                ]
            },
            {
                title: "Resilience, high availability and disaster recovery",
                topics: [
                    "Failover, load balancing, auto-scaling, RTO and RPO, backups"
                ]
            },
            {
                title: "2 real-time projects",
                topics: [
                    "Git-centric CI pipeline implementation: Linting, testing, packaging and artifact storage, with PR validations and notifications. Tools: Jenkins, GitHub Actions.",
                    "Dockerized microservice deployment: Dockerfiles, optimised layers, a registry push and a deployment with proper networking. Tools: Docker, Docker Hub."
                ]
            },
            {
                title: "After Term 3, you can",
                topics: [
                    "Build CI/CD pipelines with Jenkins and GitLab CI",
                    "Containerize and deploy with Docker and Kubernetes",
                    "Provision infrastructure with Terraform and Ansible"
                ]
            }
        ]
    },
    {
        title: "Microsoft Azure Proficiency (optional)",
        duration: "40 hrs",
        subtitle: "This optional module takes your cloud skills to Azure, including the portal, CLI, billing alerts and role-based access.",
        count: "Term 4: Azure and MLOps · 4 topics · 4 labs",
        chapters: [
            {
                title: "Azure administration and identity",
                topics: [
                    "Portal and CLI, resource groups, billing alerts, role-based access, Active Directory"
                ]
            },
            {
                title: "Architecting solutions on Azure",
                topics: [
                    "Load balancing, VPN, ExpressRoute, Azure SQL, Cosmos DB, Synapse Analytics"
                ]
            },
            {
                title: "Advanced Azure specializations",
                topics: [
                    "Azure DevOps CI/CD, application modernization, governance, Data Lake"
                ]
            },
            {
                title: "Azure certification preparation",
                topics: [
                    "Solutions Architect Expert exam readiness, case studies"
                ]
            },
            {
                title: "Lab exercises",
                topics: [
                    "Use the portal and CLI",
                    "Configure role-based access",
                    "Set up billing alerts",
                    "Build a pipeline in Azure DevOps"
                ]
            },
            {
                title: "In your work: A second cloud to support",
                topics: [
                    "Knowing the Azure portal, CLI and access control lets you support workloads on more than one cloud."
                ]
            }
        ]
    },
    {
        title: "MLOps Engineering",
        duration: "20 hrs · 4 weeks",
        subtitle: "AI services need monitoring like any other. You learn to track latency, errors and drift. You do not build algorithms.",
        count: "Term 4: Azure and MLOps · 4 topics",
        chapters: [
            {
                title: "Foundations of MLOps and production ML systems",
                topics: [
                    "ML lifecycle, the role of DevOps in ML systems, model packaging, inference services"
                ]
            },
            {
                title: "Cloud and Kubernetes-based ML deployment",
                topics: [
                    "ML inference on cloud, Kubernetes-based model deployment, CPU vs GPU"
                ]
            },
            {
                title: "Monitoring, observability and reliability",
                topics: [
                    "Latency and error tracking, data drift and model drift, logging for AI services"
                ]
            },
            {
                title: "Model governance, CI/CD and production MLOps",
                topics: [
                    "Model versioning, CI/CD for ML models, rollback strategies, securing AI APIs"
                ]
            },
            {
                title: "In your work: Supporting AI systems",
                topics: [
                    "Latency and error tracking, logging and observability are how AI services are kept reliable in production."
                ]
            },
            {
                title: "After Term 4, you can",
                topics: [
                    "Deploy and manage solutions on Azure",
                    "Deploy ML models on cloud and Kubernetes",
                    "Monitor ML systems in production"
                ]
            }
        ]
    },
    {
        title: "Cloud & DevOps for IT Support & IT Operations",
        duration: "6 weeks",
        subtitle: "IT support roles are evolving into Cloud Operations and DevOps roles. This track enables a shift from ticket-based support to monitoring, automation and incident response.",
        count: "Term 5: Your Specialisation · 4 capstone projects",
        chapters: [
            {
                title: "Week 1: Cloud operations fundamentals",
                topics: [
                    "Shared responsibility model, SLAs, monitoring basics and how production systems work. Cloud resource lifecycle, incident severity classification and runbook fundamentals."
                ]
            },
            {
                title: "Week 2: Incident management",
                topics: [
                    "Alert handling workflows and root cause analysis. On-call readiness, escalation policies, RCA templates, event correlation and ticket-to-automation transformation."
                ]
            },
            {
                title: "Week 3: AIOps foundations",
                topics: [
                    "AI-assisted monitoring and log analysis workflows. Log pattern recognition, anomaly detection, predictive incident modelling and AI-driven noise reduction."
                ]
            },
            {
                title: "Week 4: Change management",
                topics: [
                    "Production-readiness checks, configuration baselines and rollback strategies. ITIL-aligned change workflows, maintenance window planning and drift detection concepts."
                ]
            },
            {
                title: "Week 5: Cloud Ops automation",
                topics: [
                    "Scripting for support workflows and automated remediation. Lambda-driven automation, Python for cloud operations and scheduled healing scripts."
                ]
            },
            {
                title: "Week 6: Observability and SRE",
                topics: [
                    "Error budgets, SLIs and SLOs, reliability reviews and operational dashboards. Golden signals monitoring, distributed tracing basics and SRE runbook creation."
                ]
            },
            {
                title: "Capstone 1: Cloud monitoring and alerting system",
                topics: [
                    "The problem. Support often hears about an outage from the user first. Monitoring should get there before the ticket.",
                    "You build: Dashboards that track infrastructure health; Multi-layer alert rules; Alarms for logs and metrics.",
                    "You show: You can see a problem before a ticket is raised.",
                    "Tools: AWS CloudWatch, Linux."
                ]
            },
            {
                title: "Capstone 2: Automated incident response workflow",
                topics: [
                    "The problem. The same service fails again, and someone restarts it by hand again.",
                    "You build: Playbooks for failed health checks; Automated service restarts and self-healing logic; Post-incident reports.",
                    "You show: You can turn a repeated fix into an automated one.",
                    "Tools: Python, Lambda, CloudWatch."
                ]
            },
            {
                title: "Capstone 3: On-call operations simulation and RCA reporting",
                topics: [
                    "The problem. An alert at 2 am needs a process, not a guess.",
                    "You build: Real on-call incidents, simulated and handled end to end; Root cause analysis and escalation paths; An operational improvement plan.",
                    "You show: You can run an incident and explain what caused it.",
                    "Tools: CloudWatch, SNS."
                ]
            },
            {
                title: "Capstone 4: SRE-style observability dashboard",
                topics: [
                    "The problem. Is the service reliable? An uptime number alone does not answer that.",
                    "You build: Golden signals and latency analysis; Error budget tracking; Service reliability KPIs.",
                    "You show: You can report reliability the way SRE teams do.",
                    "Tools: CloudWatch, Grafana, Logs Insights."
                ]
            },
            {
                title: "After Term 5, you can",
                topics: [
                    "Build monitoring and alerting for cloud systems",
                    "Automate incident response with Python and Lambda",
                    "Run on-call with RCA and SLO dashboards"
                ]
            }
        ]
    }
];
