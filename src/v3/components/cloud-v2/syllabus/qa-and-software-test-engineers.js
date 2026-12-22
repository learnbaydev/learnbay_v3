/** The syllabus from the client's 2027 brochure (Cloud_DevOps_for_QA_and_Test_Engineers_Brochure_2027.pdf, pages 13 to 28; client,
 *  21 Dec 2026), word for word: each module's topics, labs and projects, its "In your work" note, the four capstones
 *  and what each term leads to. For the V2 page only; V1 keeps the live syllabus. */
export const qaSyllabus = [
    {
        title: "Cloud Basics and Linux Fundamentals",
        duration: "20 hrs",
        subtitle: "Test runners and CI agents are Linux machines. This module makes you comfortable working on them.",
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
                title: "In your work: Fix your own test environment",
                topics: [
                    "With users, permissions and shell scripts, a broken test machine stops being someone else's ticket."
                ]
            }
        ]
    },
    {
        title: "Python Programming Essentials",
        duration: "25 hrs",
        subtitle: "If you use Pytest, you already read Python. This module extends it from test scripts to cloud automation.",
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
                title: "In your work: Beyond test scripts",
                topics: [
                    "The language you may already use for tests now automates the deployment of cloud infrastructure."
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
        subtitle: "Your test environments will live on AWS. This module covers the core services they are built from.",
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
        subtitle: "Scalable, fault-tolerant design shows how the applications you test are built, and how test environments should be.",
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
        subtitle: "This is where your tests meet the pipeline: Jenkins, GitLab CI, Docker and Kubernetes.",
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
        subtitle: "This optional module takes your cloud skills to Azure, including CI/CD pipelines in Azure DevOps.",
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
                title: "In your work: Pipelines on Azure",
                topics: [
                    "Azure DevOps CI/CD pipelines are another place where your quality gates can run."
                ]
            }
        ]
    },
    {
        title: "MLOps Engineering",
        duration: "20 hrs · 4 weeks",
        subtitle: "ML models need release discipline too. You learn CI/CD, versioning and rollback for models. You do not build algorithms.",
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
                title: "In your work: Quality for ML systems",
                topics: [
                    "Data drift, model drift and rollback strategies bring a tester's thinking to systems that change after release."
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
        title: "Cloud & DevOps for QA & Test Engineers",
        duration: "6 weeks",
        subtitle: "QA engineers increasingly own the infrastructure their tests run on. This specialisation upgrades your QA expertise into cloud-first test infrastructure engineering. Designed for QA and Test Engineers with hands-on experience in tools like Selenium, Playwright, Cypress or Pytest. If you are not yet familiar, self-paced recordings are provided as reference material.",
        count: "Term 5: Your Specialisation · 4 capstone projects",
        chapters: [
            {
                title: "Week 1: CI/CD pipeline integration and quality gates",
                topics: [
                    "Plug existing test suites into Jenkins and GitLab. Quality gates, parallel test execution, test artifact storage in S3, report publishing and Slack notifications."
                ]
            },
            {
                title: "Week 2: Test environment provisioning",
                topics: [
                    "Terraform provisioning and environment consistency. Immutable test environments, IaC for test nodes, automated patching pipelines and configuration drift detection."
                ]
            },
            {
                title: "Week 3: Backup, DR and high availability",
                topics: [
                    "Backup strategies and disaster recovery for test databases. Snapshot automation, cross-region replication, failover orchestration and test incident response workflows."
                ]
            },
            {
                title: "Week 4: Containerised test execution at scale",
                topics: [
                    "Docker for QA and Selenium Grid on Kubernetes. Parallel test execution at scale, container security, image lifecycle and vulnerability scanning for images."
                ]
            },
            {
                title: "Week 5: Monitoring and observability for QA",
                topics: [
                    "Observability foundations, log aggregation for test results and alerting pipelines. CloudWatch and Prometheus for test infrastructure, Lambda-based remediation."
                ]
            },
            {
                title: "Week 6: GitOps and operational governance",
                topics: [
                    "Git-based test suite management, release gating strategies and environment hygiene. Automated rollbacks, policy-as-code and audit-ready test evidence pipelines."
                ]
            },
            {
                title: "Capstone 1: End-to-end CI/CD quality gate pipeline",
                topics: [
                    "The problem. Tests that run after the merge find the bug too late.",
                    "You build: Tests that run on every PR, in your chosen test framework; Pass/fail gates that block deployment on failure; Allure dashboards on S3 and Slack notifications.",
                    "You show: You can stop a bad build before it ships.",
                    "Tools: Jenkins / GitLab CI, Docker, S3, Allure."
                ]
            },
            {
                title: "Capstone 2: Cloud-native test infrastructure with Terraform",
                topics: [
                    "No test writing. Pure infrastructure.",
                    "The problem. Shared test environments drift, break and cost money while they sit idle.",
                    "You build: EC2 test nodes and a Selenium Grid for parallel UI tests; Versioned artifacts in S3; Teardown after each run to control cost.",
                    "You show: You can create a test environment on demand.",
                    "Tools: Terraform, AWS EC2, Selenium Grid, S3, IAM."
                ]
            },
            {
                title: "Capstone 3: Containerised parallel test execution platform",
                topics: [
                    "The problem. The bigger the test suite, the longer every release waits for it.",
                    "You build: Your existing test suite, packaged as a Docker image; Auto-scaling test runner pods on Kubernetes; A Grafana dashboard of execution times and pass rates.",
                    "You show: You can run your test suite in parallel, at scale.",
                    "Tools: Docker Compose, Kubernetes, pytest-xdist / Selenium Grid, Prometheus."
                ]
            },
            {
                title: "Capstone 4: Production observability and quality feedback system",
                topics: [
                    "The problem. Testing stops at release. Quality problems do not.",
                    "You build: Controlled failures with AWS FIS; Synthetic checks with CloudWatch Synthetics; A Grafana dashboard and Lambda workflows that feed results back to QA.",
                    "You show: You can bring what happens in production back into testing.",
                    "Tools: AWS FIS, CloudWatch Synthetics, Grafana, Lambda."
                ]
            },
            {
                title: "After Term 5, you can",
                topics: [
                    "Put quality gates into a CI/CD pipeline",
                    "Provision test environments with Terraform",
                    "Run tests in parallel on Kubernetes"
                ]
            }
        ]
    }
];
