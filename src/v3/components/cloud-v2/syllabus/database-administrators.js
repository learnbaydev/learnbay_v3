/** The syllabus from the client's 2027 brochure (Cloud_DevOps_for_Database_Administrators_Brochure_2027.pdf, pages 13 to 28; client,
 *  21 Dec 2026), word for word: each module's topics, labs and projects, its "In your work" note, the four capstones
 *  and what each term leads to. For the V2 page only; V1 keeps the live syllabus. */
export const dbaSyllabus = [
    {
        title: "Cloud Basics and Linux Fundamentals",
        duration: "20 hrs",
        subtitle: "Most cloud databases run on Linux. This module covers the operating system under the database.",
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
                title: "In your work: The checks you already run",
                topics: [
                    "Permissions, users and monitoring with top and df are the same checks you run on a database host."
                ]
            }
        ]
    },
    {
        title: "Python Programming Essentials",
        duration: "25 hrs",
        subtitle: "Python is how repetitive operations get automated. This module takes you from the basics to cloud automation scripts.",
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
                title: "In your work: Routine tasks, scripted",
                topics: [
                    "File handling, error handling and cloud libraries are the building blocks for automating routine operations."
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
        subtitle: "Your first cloud platform. It introduces RDS and managed databases alongside compute, storage and security.",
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
        subtitle: "RDS backups, Multi-AZ, DynamoDB and disaster recovery with RPO and RTO: the database side of AWS architecture.",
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
        subtitle: "Version control, CI/CD and Terraform are how database changes become repeatable and safe.",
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
        subtitle: "This optional module takes your cloud skills to Azure, including Azure SQL, Cosmos DB and Synapse Analytics.",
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
                title: "In your work: Azure data services",
                topics: [
                    "Azure SQL, Cosmos DB and Data Lake integration show how a second cloud handles data."
                ]
            }
        ]
    },
    {
        title: "MLOps Engineering",
        duration: "20 hrs · 4 weeks",
        subtitle: "ML systems fail in production without engineering around them. You learn to deploy and monitor them, not to build algorithms.",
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
                title: "In your work: Operating ML in production",
                topics: [
                    "Monitoring, versioning and governance apply to models the way they apply to the databases you run."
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
        title: "Cloud & DevOps for Database Administrators",
        duration: "6 weeks",
        subtitle: "Modern databases run on cloud-native, highly available architectures. This specialisation modernises DBA skills with automation, scalability and reliability.",
        count: "Term 5: Your Specialisation · 4 capstone projects",
        chapters: [
            {
                title: "Week 1: Cloud databases and backup design",
                topics: [
                    "Managed databases on Amazon RDS for MySQL, PostgreSQL, Oracle and SQL Server, and Aurora (MySQL and PostgreSQL compatible). Backup strategies and recovery planning. Point-in-time recovery, automated snapshot policies, cross-region replication and SLA-driven backup design."
                ]
            },
            {
                title: "Week 2: Deployment, scaling and security",
                topics: [
                    "Scaling strategies and access control. Read replicas and Multi-AZ, index and query tuning, IAM authentication, encryption and secret rotation."
                ]
            },
            {
                title: "Week 3: Resilience and monitoring",
                topics: [
                    "Resilient architectures and failover planning. Event-driven failover automation, health checks, Performance Insights, capacity planning and error-pattern analysis."
                ]
            },
            {
                title: "Week 4: Cloud data migration",
                topics: [
                    "DMS fundamentals, schema conversion, replication tasks, validation checks and cutover planning. Blue-green flows, downtime minimisation and heterogeneous migrations, such as Oracle or SQL Server to Aurora PostgreSQL."
                ]
            },
            {
                title: "Week 5: Performance engineering",
                topics: [
                    "Slow query analytics, workload analysis, partitioning and caching. Database profiling tools, IOPS tuning, memory optimisation and read/write separation."
                ]
            },
            {
                title: "Week 6: DevOps for DBAs",
                topics: [
                    "IaC for database provisioning, policy enforcement and auditing. Terraform for RDS and Aurora, Git-based change control for schemas, Liquibase and Flyway concepts."
                ]
            },
            {
                title: "Capstone 1: Cloud database deployment and backup automation",
                topics: [
                    "The problem. A backup nobody has tested is a guess. Recovery has to be designed, automated and audited.",
                    "You build: Managed databases with automated backup and recovery; Point-in-time recovery and cross-region backup replication; Backup policy auditing.",
                    "You show: You can deploy a cloud database and recover it.",
                    "Tools: AWS RDS, IAM, AWS Backup."
                ]
            },
            {
                title: "Capstone 2: Scalable and highly available database architecture",
                topics: [
                    "The problem. One database server is one point of failure. When it goes down, the application goes with it.",
                    "You build: A resilient database system with monitoring and performance tuning; Failover scenarios, configured; Optimised read/write distribution.",
                    "You show: You can keep a database available when a node fails.",
                    "Tools: AWS RDS Multi-AZ, Monitoring tools."
                ]
            },
            {
                title: "Capstone 3: End-to-end cloud database migration",
                topics: [
                    "A real enterprise scenario.",
                    "The problem. The business wants its database on cloud. It does not want the downtime.",
                    "You build: Live replication from an on-premise or legacy MySQL, PostgreSQL, Oracle or SQL Server database; Validation tasks that check the data; A zero-downtime cutover strategy.",
                    "You show: You can plan a migration and run the cutover.",
                    "Tools: AWS DMS, Schema conversion, RDS."
                ]
            },
            {
                title: "Capstone 4: Database automation and CI/CD for schema updates",
                topics: [
                    "The problem. Schema changes run by hand end up different in every environment.",
                    "You build: Automated database provisioning; Version-controlled schema updates; Policy enforcement and environment-consistent deployments.",
                    "You show: You can ship a schema change the way teams ship code.",
                    "Tools: Terraform, GitHub Actions, Liquibase/Flyway."
                ]
            },
            {
                title: "After Term 5, you can",
                topics: [
                    "Deploy and back up managed cloud databases",
                    "Migrate a database with a planned cutover",
                    "Ship schema changes through CI/CD"
                ]
            }
        ]
    }
];
