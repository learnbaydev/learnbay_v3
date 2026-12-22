export const ROLE_SEARCH = {
    network: {
        title: "Cloud & DevOps Course for Network Engineers - Learnbay",
        description: "Cloud and DevOps course for network engineers: 150+ live hours, AWS cloud networking, Terraform network automation and 4 networking capstones. Enrol now!",
        audience: "Network engineers and network professionals with 1+ years of experience",
        teaches: ["Cloud networking on AWS", "VPC design and CIDR planning", "Network automation with Terraform and CI/CD", "Network device automation with Python and Ansible", "Azure Virtual Network (VNet) design", "Network security on AWS", "Service mesh and zero trust", "Docker and Kubernetes", "DevOps"],
        jobs: ["Cloud Network Engineer", "Cloud Engineer", "DevOps Engineer", "Network Automation Engineer"],
        faq: [
            {
                q: "Can a network engineer become a cloud and DevOps professional?",
                a: "Yes. This course is built for that move. It starts from what you know, such as routing, subnetting, load balancers, firewalls and VPN links, and adds VPC design, Route 53, security groups, Transit Gateway and Terraform. Over 5 months and 150+ hours of live classes you build four networking capstones, from a cloud network foundation to service mesh and zero-trust traffic control.",
            },
            {
                q: "What network automation does the course cover?",
                a: "The networking specialisation covers Infrastructure as Code with Terraform and CloudFormation basics, reusable modules, automated VPC deployments and CI/CD pipelines for network configuration. For the on-premise side of hybrid networks it also covers device automation basics: Python with Netmiko, Ansible network modules, and NETCONF and RESTCONF. The DevOps module adds Ansible playbooks, Git, Jenkins and GitLab CI. Capstone 3 is an automated network deployment using IaC.",
            },
            {
                q: "Which cloud networking topics are covered?",
                a: "The six-week specialisation covers VPC design and CIDR planning, IPv6 and dual-stack VPCs, NAT Gateway and Transit Gateway, load balancing and DNS routing, PrivateLink and VPC Endpoints, redundant VPN and Direct Connect routing with BGP, AWS Network Firewall, WAF and GuardDuty, and service mesh with Envoy and zero trust.",
            },
            {
                q: "Is the course on AWS or Azure?",
                a: "AWS is the core: you go from AWS Cloud Practitioner to Solutions Architect level, and the networking capstones run on AWS. An optional 40-hour Azure module takes your cloud skills to Azure, including Azure Virtual Network (VNet) design and peering, Azure Firewall, load balancing, VPN Gateway and ExpressRoute. You also get a first look at Google Cloud.",
            },
        ],
    },
    qa: {
        title: "Cloud & DevOps Course for Testers and QA Engineers - Learnbay",
        description: "DevOps course for testers, QA engineers and SDETs: 150+ live hours on CI/CD quality gates, Terraform, Selenium Grid on Kubernetes and AWS. Enrol now!",
        audience: "QA engineers, software testers and SDETs with 1+ years of QA experience",
        teaches: ["Continuous testing in CI/CD", "CI/CD quality gates with Jenkins and GitLab CI", "Test environments with Terraform", "Selenium Grid on Kubernetes", "Cloud testing on AWS", "Docker and Kubernetes", "DevOps"],
        jobs: ["SDET", "QA DevOps Engineer", "DevOps Engineer", "Cloud Engineer"],
        faq: [
            {
                q: "Can a QA or test engineer move into a DevOps role?",
                a: "Yes. The program starts with Linux, Python and AWS, then covers Git, Jenkins, GitLab CI, Docker, Kubernetes, Terraform and monitoring. It ends with a six-week QA specialisation and capstones built on test infrastructure. It is for QA engineers with 1+ years of experience aiming for SDET, QA DevOps and Cloud & DevOps roles.",
            },
            {
                q: "Is this a good DevOps course for SDETs?",
                a: "Yes. It is built for QA engineers moving toward SDET and QA DevOps roles. You put quality gates into Jenkins and GitLab CI, create test environments with Terraform, and run your test suite in parallel on Kubernetes with Selenium Grid or pytest-xdist. The capstones build on the test suite you already have.",
            },
            {
                q: "Does the course cover cloud testing?",
                a: "Yes. You run testing in the cloud: test environments created with Terraform, Selenium Grid for parallel UI tests and containerised tests on Kubernetes. You also run synthetic checks with CloudWatch Synthetics and controlled failures with AWS FIS, and test results reach QA through Grafana dashboards.",
            },
        ],
    },
    dba: {
        title: "Cloud DBA & DevOps Course for Database Admins - Learnbay",
        description: "Cloud DBA course for working DBAs: AWS RDS, Aurora and DMS migrations, plus database DevOps with Terraform, Liquibase and Flyway. 150+ live hours, 4 capstones.",
        audience: "Database administrators with 1+ years of experience",
        jobs: ["Cloud DBA", "Cloud Database Engineer", "Database Reliability Engineer", "DevOps Engineer"],
        teaches: ["Managed cloud databases on AWS: RDS for MySQL, PostgreSQL, Oracle and SQL Server, Aurora and DynamoDB", "Database migration with AWS DMS", "Backup, recovery and high availability in the cloud", "Database DevOps with Terraform, Liquibase and Flyway", "CI/CD for schema changes", "DevOps"],
        faq: [
            {
                q: "What is a cloud DBA course?",
                a: "A cloud DBA course teaches database administrators to run databases in the cloud. Here you learn managed databases on AWS, including RDS for MySQL, PostgreSQL, Oracle and SQL Server, Aurora and DynamoDB, with point-in-time recovery, Multi-AZ and read replicas. You also learn DMS migrations and schema changes through CI/CD, over 5 months of live classes with four database capstones.",
            },
            {
                q: "Can a DBA move into a cloud and DevOps role with this course?",
                a: "Yes. The program starts from your DBA skills and adds Linux, Python, AWS up to Solutions Architect level and a 60-hour DevOps module. The target role is Cloud & DevOps Professional. Career support includes mock interviews, resume preparation and interview calls from 350+ industry partners.",
            },
            {
                q: "Which AWS services will a DBA learn?",
                a: "You work with Amazon RDS, Aurora, DynamoDB, AWS DMS, AWS Backup, IAM, Performance Insights and CloudWatch, along with EC2, S3, Lambda and Redshift. The four capstones run from backup automation to CI/CD for schema changes.",
            },
            {
                q: "What is database DevOps, and how is it taught here?",
                a: "Database DevOps means shipping database changes the way teams ship code: version-controlled, tested and automated. In Week 6, DevOps for DBAs, you use Terraform for RDS and Aurora, Git-based schema change control, and Liquibase and Flyway. Capstone 4 builds database automation and CI/CD for schema updates.",
            },
        ],
    },
    sysadmin: {
        title: "Cloud & DevOps Course for System Administrators - Learnbay",
        description: "Sysadmin to DevOps in 5 months: live classes on Linux, AWS, Terraform, Ansible, Docker and Kubernetes, 4 sysadmin capstones and Microsoft certification.",
        audience: "System administrators and Linux administrators with 1+ years of experience",
        jobs: ["Cloud Engineer", "DevOps Engineer", "Site Reliability Engineer (SRE)", "Cloud Infrastructure Engineer"],
        teaches: ["Linux administration and shell scripting", "Python for automation", "AWS cloud infrastructure", "Infrastructure as code with Terraform", "Configuration management with Ansible", "Patching pipelines and auto-remediation", "Docker and Kubernetes", "DevOps"],
        faq: [
            {
                q: "Can a system administrator become a DevOps engineer?",
                a: "Yes. Server builds, patching, access and backups are the base of DevOps work. This course adds what comes next: Python, AWS, Git, CI/CD with Jenkins and GitLab CI, Terraform, Ansible, Docker and Kubernetes. That is 150+ hours of live classes over 5 months, with four capstones built on system administration work.",
            },
            {
                q: "Do I need coding experience to join?",
                a: "You need 1+ years of work as a system administrator. Coding is taught in the course: the Linux module turns the commands you type into shell scripts with loops, and Python Programming Essentials (25 hrs) takes you to cloud automation scripts.",
            },
            {
                q: "What is the difference between a system administrator and a DevOps engineer?",
                a: "A system administrator builds, patches and secures servers, often by hand. DevOps work does the same jobs as code: servers built with Terraform, configuration with Ansible, patching pipelines, Git-based change requests, CI/CD, and monitoring with automated remediation. This course maps each of your current tasks to its cloud and DevOps version.",
            },
        ],
    },
    itops: {
        title: "Cloud Support & DevOps Course for IT Support & Ops - Learnbay",
        description: "Cloud support and DevOps course for IT support and IT operations engineers with 1+ years of experience: 150+ live hours, 10+ projects, AWS and Azure. Enrol now!",
        audience: "IT support and IT operations engineers with 1+ years of experience",
        jobs: ["Cloud Support Engineer", "Cloud Operations Engineer", "Site Reliability Engineer (SRE)", "DevOps Engineer"],
        teaches: ["Cloud support and cloud operations", "Alert handling and incident management", "Root cause analysis and on-call readiness", "AIOps and automated remediation", "SLOs, error budgets and SRE runbooks", "AWS", "DevOps"],
        faq: [
            {
                q: "Is this a cloud support engineer course?",
                a: "Yes. It is built for working IT support and IT operations engineers with 1+ years of experience. You learn Linux, Python, AWS up to Solutions Architect level and DevOps, then spend six weeks on cloud operations: alert handling, incident management, AIOps, change management, automated remediation and SRE runbooks, with four capstones from support and operations work.",
            },
            {
                q: "Can I move from IT support to a cloud role with this course?",
                a: "The course is built for that move. You keep your troubleshooting and escalation skills and add alert handling, root cause analysis, on-call readiness, automation and SLOs with error budgets. You build 10+ guided projects, and placement support, mock interviews and job referrals help with the job search.",
            },
            {
                q: "How is this different from a general DevOps course for IT operations?",
                a: "Along with CI/CD, Docker, Kubernetes, Terraform and Ansible, this course adds a six-week cloud operations track: incident severity, on-call readiness, escalation policies, RCA templates, AIOps, automated remediation, SLOs and error budgets. The capstones include an on-call simulation and an SRE-style observability dashboard.",
            },
        ],
    },
};
