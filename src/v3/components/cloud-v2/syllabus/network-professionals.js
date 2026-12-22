/** The syllabus from the client's 2027 brochure (Cloud_DevOps_for_Network_Professionals_Brochure_2027.pdf, pages 13 to 28; client,
 *  21 Dec 2026), word for word: each module's topics, labs and projects, its "In your work" note, the four capstones
 *  and what each term leads to. For the V2 page only; V1 keeps the live syllabus. */
export const networkSyllabus = [
    {
        title: "Cloud Basics and Linux Fundamentals",
        duration: "20 hrs",
        subtitle: "Cloud networks connect Linux servers. This module gives you the server side of the network you already know.",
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
                title: "In your work: SSH, interfaces and static IPs",
                topics: [
                    "You configure these on network devices today. Here you configure them on the servers that run in the cloud."
                ]
            }
        ]
    },
    {
        title: "Python Programming Essentials",
        duration: "25 hrs",
        subtitle: "Network automation starts with a script. Python is the language you use to automate cloud and network tasks.",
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
                title: "In your work: Automate the repetitive changes",
                topics: [
                    "Scripts, cloud libraries and automated deployment replace changes you now make by hand, one at a time."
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
        subtitle: "Your first cloud platform. You learn the AWS services your cloud networks will carry traffic for.",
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
        subtitle: "This is where AWS networking begins: VPC design, subnets, route tables, gateways and network ACLs.",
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
        subtitle: "Network changes now ship like code. This module teaches the pipelines and the Terraform you use to deliver them.",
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
        subtitle: "This optional module takes your cloud skills to Azure, including VNet design, load balancing, VPN and ExpressRoute.",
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
                title: "In your work: Azure networking",
                topics: [
                    "Azure Virtual Network (VNet) design and peering, Azure Firewall, VPN Gateway and ExpressRoute: the Azure side of the hybrid connectivity you already know."
                ]
            }
        ]
    },
    {
        title: "MLOps Engineering",
        duration: "20 hrs · 4 weeks",
        subtitle: "AI services are production workloads too. You learn to deploy, scale and monitor them. You do not build algorithms.",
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
                title: "In your work: Serving AI at scale",
                topics: [
                    "Deploying inference services on Kubernetes and scaling AI workloads are infrastructure problems, close to the ones you solve now."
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
        title: "Cloud & DevOps for Network Professionals",
        duration: "6 weeks",
        subtitle: "Cloud networking has replaced traditional on-premise infrastructure. This specialisation enables network professionals to design, secure and operate cloud-native networks used in real production systems.",
        count: "Term 5: Your Specialisation · 4 capstone projects",
        chapters: [
            {
                title: "Week 1: Cloud network architecture",
                topics: [
                    "VPC design principles, CIDR planning, subnets, routing tables and gateways. IPv6 and dual-stack VPCs, NAT Gateway, Transit Gateway and multi-VPC design patterns."
                ]
            },
            {
                title: "Week 2: Load balancing and hybrid connectivity",
                topics: [
                    "Load balancing and DNS routing strategies. CloudFront and Global Accelerator, PrivateLink and VPC Endpoints, redundant VPN and Direct Connect routing with BGP."
                ]
            },
            {
                title: "Week 3: Network security",
                topics: [
                    "Security groups and NACLs, flow logs and troubleshooting. AWS Network Firewall, WAF, GuardDuty and IDS/IPS threat detection, TLS termination and encryption in transit."
                ]
            },
            {
                title: "Week 4: Service mesh and zero trust",
                topics: [
                    "East-west and north-south traffic, Envoy sidecars, zero-trust architecture, microservices networking and distributed traffic observability."
                ]
            },
            {
                title: "Week 5: Network automation",
                topics: [
                    "Infrastructure as Code with Terraform and CloudFormation basics, reusable modules, automated VPC deployments and CI/CD pipelines for network configuration. Device automation basics for the on-premise side of hybrid networks: Python with Netmiko, Ansible network modules, and NETCONF and RESTCONF."
                ]
            },
            {
                title: "Week 6: Advanced routing and multi-cloud",
                topics: [
                    "Cloud-native firewalls, transit gateways and peering, multi-cloud networking design, cost-efficient traffic routing and troubleshooting of distributed systems."
                ]
            },
            {
                title: "Capstone 1: Cloud network foundation setup",
                topics: [
                    "The problem. Every cloud system sits on a network. A weak one exposes everything on it.",
                    "You build: A secure cloud network with public and private subnets; Routing rules; Controlled access.",
                    "You show: You can design and deploy a secure VPC.",
                    "Tools: AWS VPC, EC2, Security Groups."
                ]
            },
            {
                title: "Capstone 2: Cloud network architecture",
                topics: [
                    "The problem. Traffic spikes and endpoints fail. The network has to keep routing.",
                    "You build: Load balancing and traffic routing; Failover strategies; Network performance analysis.",
                    "You show: You can keep traffic moving when an endpoint fails.",
                    "Tools: AWS ALB/NLB, Route 53, VPC Flow Logs."
                ]
            },
            {
                title: "Capstone 3: Automated network deployment using IaC",
                topics: [
                    "The problem. Configuring networks by hand does not scale across environments.",
                    "You build: End-to-end VPC deployment with reusable modules; Environment-specific CIDR allocations; Validation checks and CI/CD for network releases.",
                    "You show: You can release a network change through a pipeline.",
                    "Tools: Terraform, AWS VPC."
                ]
            },
            {
                title: "Capstone 4: Service mesh and zero-trust traffic control",
                topics: [
                    "The problem. A perimeter firewall does not control the traffic between your microservices.",
                    "You build: A microservices cluster with controlled east-west traffic; mTLS and traffic-shifting rules; Simulated failures and network behaviour monitoring.",
                    "You show: You can control and secure traffic between services.",
                    "Tools: Terraform, AWS VPC."
                ]
            },
            {
                title: "After Term 5, you can",
                topics: [
                    "Design and secure a cloud network on AWS",
                    "Automate network deployment with Terraform",
                    "Control traffic with a service mesh"
                ]
            }
        ]
    }
];
