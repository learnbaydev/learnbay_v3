/** The syllabus from the client's 2027 brochure (Advanced_Cloud_DevOps_Brochure_2027.pdf, pages 11 to 18; client, 22 Dec
 *  2026), word for word: each module's topics, its labs, its real-time projects and what you can do after it. For the V2
 *  page only; V1 keeps the live syllabus (which also has an MLOps module the brochure does not). */
export const advancedSyllabus = [
    {
        title: "Cloud Basics and Linux Fundamentals",
        duration: "20 hrs",
        subtitle: "Linux is the base for everything that follows. You learn to run a Linux system, then take your first look at cloud.",
        count: "3 topics · 4 labs",
        chapters: [
            { title: "Linux basics and system administration", topics: ["Architecture, kernel and shells, key commands, file permissions with chmod and chown"] },
            { title: "Practical exercises and assignments", topics: ["Users and groups, sudo configuration, system monitoring with top and df"] },
            { title: "Introduction to cloud computing", topics: ["AWS, Azure and GCP, network configuration, SSH keys, shell scripts and loops"] },
            { title: "Lab exercises", topics: ["Add and manage users", "Configure sudo access", "Monitor with top and df", "Generate SSH keys"] },
            { title: "After this module, you can", topics: ["Manage users, file permissions and system monitoring on Linux", "Understand how cloud computing works", "Automate tasks with basic shell scripts"] },
        ],
    },
    {
        title: "Python Programming Essentials",
        duration: "25 hrs",
        subtitle: "Python is the language you use to automate cloud work, from the basics to managing cloud infrastructure.",
        count: "5 topics",
        chapters: [
            { title: "Python basics and fundamentals", topics: ["Variables and data types, operators, PyCharm and Jupyter"] },
            { title: "Python programming foundations", topics: ["If-else, loops, functions, default values, *args and **kwargs"] },
            { title: "Data handling and structures", topics: ["Lists, nested dictionaries, reading and writing files safely"] },
            { title: "Advanced Python concepts", topics: ["Comprehensions, lambda expressions, exception handling"] },
            { title: "Python for cloud and DevOps", topics: ["Cloud automation scripts, cloud libraries, deploying infrastructure with Python"] },
            { title: "After this module, you can", topics: ["Write Python with the right data structures", "Automate everyday tasks with Python", "Manage cloud infrastructure with Python scripts"] },
        ],
    },
    {
        title: "AWS Cloud Practitioner",
        duration: "25 hrs",
        subtitle: "Your first cloud platform. You learn the core AWS services, cloud concepts and security, with hands-on practice.",
        count: "4 topics · 2 projects",
        chapters: [
            { title: "Cloud computing and AWS fundamentals", topics: ["IaaS, PaaS and SaaS, regions and availability zones, shared responsibility"] },
            { title: "AWS core services overview", topics: ["EC2, S3 and storage classes, RDS, Lambda and event-driven computing"] },
            { title: "AWS security, identity and access", topics: ["Root account and MFA, IAM users, groups, roles and policies"] },
            { title: "Monitoring, pricing and basic operations", topics: ["CloudWatch, billing alerts, cost optimization, hands-on labs"] },
            {
                title: "2 real-time projects",
                topics: [
                    "Static website hosting with CDN: A static website on S3 with CloudFront, caching rules, access logs and IAM security. Tools: S3, CloudFront, IAM.",
                    "EC2 deployment and monitoring pipeline: An application on EC2 with CloudWatch metrics, CPU alarms and dashboards. Tools: EC2, CloudWatch, CloudWatch Alarms.",
                ],
            },
        ],
    },
    {
        title: "AWS Solutions Architect",
        duration: "30 hrs",
        subtitle: "You design on AWS the way an architect does: scalable, highly available, secure and cost-efficient, aligned with the AWS Associate-level certification.",
        count: "5 topics · 2 real-time projects · 4 guided projects",
        chapters: [
            { title: "AWS compute and networking architecture", topics: ["EC2 deep dive, Auto Scaling, load balancing, VPC design, security groups vs ACLs"] },
            { title: "Storage and database architecture", topics: ["EBS snapshots, S3 lifecycle and encryption, multi-AZ RDS, DynamoDB"] },
            { title: "Serverless and advanced AWS services", topics: ["Lambda, API Gateway, Amazon Redshift, event-driven architecture"] },
            { title: "High availability, DR and migration", topics: ["Fault-tolerant design, RPO and RTO, backup and recovery, migration approaches"] },
            { title: "Case studies and certification preparation", topics: ["Real architecture scenarios, security, cost, AWS Solutions Architect (Associate) practice"] },
            {
                title: "2 real-time projects, 4 guided projects with a dedicated mentor",
                topics: [
                    "Scalable multi-tier application architecture: A production-ready backend with autoscaling, load balancers, multi-AZ RDS and S3. Tools: ALB, ASG, RDS.",
                    "Serverless order processing system: An event-driven order pipeline with API Gateway, Lambda, DynamoDB and notifications. Tools: Lambda, API Gateway, DynamoDB.",
                ],
            },
        ],
    },
    {
        title: "Microsoft Azure Proficiency (Optional)",
        duration: "40 hrs",
        subtitle: "This optional module adds Microsoft Azure, so you can design, deploy and manage cloud solutions on a second major cloud.",
        count: "4 topics",
        chapters: [
            { title: "Azure administration and identity", topics: ["Portal and CLI, subscriptions, resource groups, billing alerts, role-based access, Active Directory"] },
            { title: "Architecting solutions on Azure", topics: ["Load balancing, VPN, ExpressRoute, Azure SQL, Cosmos DB, Synapse Analytics"] },
            { title: "Advanced Azure specializations", topics: ["Azure DevOps CI/CD, application modernization, governance, Blob storage and Data Lake"] },
            { title: "Certification preparation for Azure", topics: ["Solutions Architect Expert exam readiness, case studies, core domains"] },
            { title: "After this module, you can", topics: ["Design cloud solutions on Azure", "Deploy and manage them, with CI/CD on Azure DevOps", "Prepare for the Azure Solutions Architect Expert exam"] },
        ],
    },
    {
        title: "DevOps Mastery",
        duration: "60 hrs",
        subtitle: "The core of the program: version control, automation, configuration management, monitoring and Infrastructure as Code, for faster delivery and resilient software.",
        count: "11 topics · 2 projects",
        chapters: [
            { title: "Introduction to DevOps", topics: ["Lifecycle, key principles, culture, team roles"] },
            { title: "Server and application virtualization", topics: ["Hypervisors, VMware, KVM, Hyper-V, ThinApp and XenApp"] },
            { title: "Version control", topics: ["Git workflow, branching and merging, GitHub and GitLab, pull requests"] },
            { title: "Continuous integration", topics: ["Jenkins, GitLab CI, YAML, runners, CI/CD pipelines"] },
            { title: "Containerization and modern virtualization", topics: ["VMs vs containers, Docker images and registries, orchestration"] },
            { title: "Build and release management", topics: ["Maven and Gradle, Nexus and JFrog Artifactory"] },
            { title: "Data migration in DevOps and multi-cloud", topics: ["Migration strategies, planning, rollback, data integrity, CI/CD for migration"] },
            { title: "Continuous delivery and deployment automation", topics: ["Infrastructure as Code, Ansible playbooks and roles, Terraform"] },
            { title: "Container orchestration basics", topics: ["Kubernetes pods, services, deployments, ConfigMaps, secrets, Helm"] },
            { title: "Continuous monitoring", topics: ["Prometheus, Grafana dashboards, ELK Stack and Kibana"] },
            { title: "Resilience, high availability and DR", topics: ["Failover, load balancing, auto-scaling, RTO and RPO, replication"] },
            {
                title: "2 real-time projects",
                topics: [
                    "Git-centric CI pipeline: Linting, testing, packaging and artifact storage, with branching, PR checks and notifications. Tools: Jenkins, GitHub Actions.",
                    "Dockerized microservice deployment: Dockerfiles with optimised layers, images in a registry, deployed with proper networking. Tools: Docker, Docker Hub.",
                ],
            },
        ],
    },
    {
        title: "Multicloud Strategy and Architecture",
        duration: "30 hrs",
        subtitle: "Run one application across AWS, Azure and GCP, with no lock-in to a single vendor.",
        count: "6 topics · 1 project",
        chapters: [
            { title: "Multicloud foundations", topics: ["Vendor-neutral design, hybrid and distributed cloud, service mapping"] },
            { title: "Multicloud networking and connectivity", topics: ["Cross-cloud VPNs, Istio and Linkerd mesh, DNS routing, failover"] },
            { title: "Identity, governance and policies", topics: ["Unified identity, tagging, RBAC, policy-as-code basics"] },
            { title: "Data and application mobility", topics: ["Replication, distributed databases, Docker, Kubernetes, Helm"] },
            { title: "Multicloud operations and automation", topics: ["Terraform, Pulumi, Crossplane, OpenTelemetry, FinOps"] },
            { title: "Multicloud disaster recovery", topics: ["Active-active, cold, warm and hot DR, traffic steering"] },
            {
                title: "Real-time project",
                topics: ["Multicloud application deployment (AWS + Azure): The same application on AWS and Azure, with cross-cloud routing and DNS-based failover. Tools: EC2, Azure VM, Azure DNS."],
            },
        ],
    },
];
