/** The syllabus from the client's 2027 brochure (Cloud_DevOps_for_System_Administrators_Brochure_2027.pdf, pages 13 to 28; client,
 *  21 Dec 2026), word for word: each module's topics, labs and projects, its "In your work" note, the four capstones
 *  and what each term leads to. For the V2 page only; V1 keeps the live syllabus. */
export const sysadminSyllabus = [
    {
        title: "Cloud Basics and Linux Fundamentals",
        duration: "20 hrs",
        subtitle: "You may know parts of this already. The module gets your Linux and shell scripting ready for automation.",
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
                title: "In your work: From commands to scripts",
                topics: [
                    "Shell scripting with loops turns the commands you type every day into automation you run once."
                ]
            }
        ]
    },
    {
        title: "Python Programming Essentials",
        duration: "25 hrs",
        subtitle: "Shell scripts take you far. Python takes you further, into cloud automation and infrastructure deployment.",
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
                title: "In your work: Cloud automation scripts",
                topics: [
                    "Python libraries for cloud management let you deploy and manage infrastructure without clicking through a console."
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
        subtitle: "Your first cloud platform. EC2, IAM and CloudWatch are where server administration continues on cloud.",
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
        subtitle: "Auto Scaling, load balancing, backups and migration: the design decisions behind infrastructure that stays up.",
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
        subtitle: "The core of the program. Ansible, Terraform, Docker and Kubernetes take the place of manual server work.",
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
        subtitle: "This optional module takes your cloud skills to Azure, including administration, identity and governance.",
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
                title: "In your work: Administration on Azure",
                topics: [
                    "Role-based access control, Active Directory and governance are system administration, on Azure."
                ]
            }
        ]
    },
    {
        title: "MLOps Engineering",
        duration: "20 hrs · 4 weeks",
        subtitle: "ML models run on infrastructure you manage. You learn to package, deploy and scale them. You do not build algorithms.",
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
                title: "In your work: Models as workloads",
                topics: [
                    "Containerising ML models and choosing CPU or GPU deployment are operations tasks, the kind you already own."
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
        title: "Cloud & DevOps for System Administrators",
        duration: "6 weeks",
        subtitle: "System administrators must manage cloud infrastructure at scale and automate operations. This specialisation upgrades traditional admin skills into cloud-first infrastructure engineering.",
        count: "Term 5: Your Specialisation · 4 capstone projects",
        chapters: [
            {
                title: "Week 1: Cloud system administration",
                topics: [
                    "OS hardening, user and access control, VM lifecycle management. Secure image baselining, IAM roles and instance profiles, keyless SSH and monitoring agents."
                ]
            },
            {
                title: "Week 2: Infrastructure automation",
                topics: [
                    "Configuration management and repeatable provisioning. Terraform fundamentals, desired state configuration, immutable infrastructure, patching pipelines and drift detection."
                ]
            },
            {
                title: "Week 3: Backup, DR and high availability",
                topics: [
                    "Backup strategies and disaster recovery planning. Snapshot automation, cross-region DR replication, failover orchestration, runbooks and chaos engineering basics."
                ]
            },
            {
                title: "Week 4: Containers for sysadmins",
                topics: [
                    "Docker fundamentals for sysadmins, container security, image lifecycle and resource isolation. Container logging, monitoring and vulnerability scanning."
                ]
            },
            {
                title: "Week 5: Monitoring and observability",
                topics: [
                    "Log aggregation, alerting pipelines and metric collection standards. CloudWatch and Prometheus fundamentals, performance troubleshooting and remediation with Lambda."
                ]
            },
            {
                title: "Week 6: DevOps operations",
                topics: [
                    "CI/CD pipeline basics, release automation and environment hygiene. Git-based workflows for system changes, automated rollbacks, policy-as-code and compliance automation."
                ]
            },
            {
                title: "Capstone 1: Cloud server hardening and automation",
                topics: [
                    "The problem. Servers secured by hand drift apart, and patches get missed.",
                    "You build: Automated server hardening; Automated patching; Access management for cloud servers.",
                    "You show: You can secure and patch cloud servers automatically.",
                    "Tools: Linux, AWS EC2, Ansible."
                ]
            },
            {
                title: "Capstone 2: Enterprise infrastructure migration to cloud",
                topics: [
                    "The problem. Legacy infrastructure is hard to scale and hard to recover. Moving it needs a plan.",
                    "You build: Legacy infrastructure, migrated to the cloud; Secure access; Recovery planning.",
                    "You show: You can move legacy infrastructure to the cloud.",
                    "Tools: AWS EC2, IAM."
                ]
            },
            {
                title: "Capstone 3: Infrastructure provisioning with Terraform",
                topics: [
                    "The problem. Build the same server twice by hand and you get two different servers.",
                    "You build: Reusable Terraform modules that provision servers; Managed IAM roles and consistent configurations; Automated environment creation.",
                    "You show: You can build an environment from code.",
                    "Tools: Linux, AWS EC2, IAM roles."
                ]
            },
            {
                title: "Capstone 4: Monitoring, alerts and automated remediation",
                topics: [
                    "The problem. A server that fails at night should not wait for an admin to wake up.",
                    "You build: System metrics, logs and alert rules; Auto-remediation workflows that detect failures; Healing actions that maintain uptime.",
                    "You show: You can set up servers that recover from failures.",
                    "Tools: CloudWatch, Lambda, SNS."
                ]
            },
            {
                title: "After Term 5, you can",
                topics: [
                    "Harden and patch cloud servers automatically",
                    "Provision servers with Terraform modules",
                    "Set up alerts that trigger auto-remediation"
                ]
            }
        ]
    }
];
