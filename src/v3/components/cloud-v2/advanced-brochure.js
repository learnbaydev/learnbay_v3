import { Clock, FlaskConical, HeartPulse, LineChart, MessagesSquare, Shield, Target, TrendingUp, Users, Zap } from "@/v3/components/icons";
import { withoutIbm } from "./without-ibm";
import { advancedSyllabus } from "./syllabus/advanced-program";
/**
 * What the Advanced Cloud & DevOps Program V2 page takes from its own 2027 brochure (Advanced_Cloud_DevOps_Brochure_2027.pdf,
 * 23 pages; client, 22 Dec 2026: "remove the IBM logo from the page and make the fixes that we have fixed in the cloud and
 * devops domain wise ... you have to update content on this page accordingly the brochure ... the fee of this page will be
 * 70000 + GST"). The five role-based pages have the same in ./brochure.ts. V1 keeps its live data.
 * NOT on this page, because its brochure does not have them: MLOps, BYOP, the AI Co-Lab and "pause and resume".
 * Left as they were, on purpose, as on the role pages: the hybrid mode, the AWS certification mark and the placement claims.
 */
// 31 Dec 2026: 1,20,000 + GST (was 70,000, the fee printed in the 22 Dec brochure)
const FEE = "₹ 1,20,000";
/** old wording in the live answers: learners are working professionals, not "students" (brochure p5), and no long dash */
const WORDS = [
    [/\bstudents\b/g, "learners"],
    [/\bhelp experts\b/g, "help learners"],
    [/get versed in/g, "become well versed in"],
    [/You must contact and book/g, "Contact us and book"],
    [/\u2013/g, "-"],
];
const clean = (s) => WORDS.reduce((t, [a, b]) => t.replace(a, b), s);
const tidy = (it) => ({ ...it, q: clean(it.q), a: clean(it.a), ...(it.list ? { list: it.list.map(clean) } : {}) });
/** answers the brochure corrects; every other live answer stays */
const ANSWERS = [
    [/^What is the duration/, (it) => ({ ...it, a: it.a.replace("150+ hours", "190+ hours") })],
    [/^What prerequisites/, (it) => ({ ...it, a: "This program is for tech and non-tech professionals with 1+ years of work experience. It is not for freshers, fresh graduates or students. It teaches technical skills with programming languages from scratch, starting with Linux and Python basics." })],
    [/suitable for beginners in IT/, (it) => ({ ...it, a: "Yes, if you already work. The program is for entry to mid-level professionals with 1+ years of work experience, in tech and non-tech roles, and it starts with Linux and Python basics. It is not for freshers, fresh graduates or students." })],
    [/^What cloud platforms/, (it) => ({ ...it, a: `${it.a} You learn AWS up to Solutions Architect level, Microsoft Azure in an optional module, and how to run one application across AWS, Azure and GCP.` })],
    [/^Are there any real-world projects/, (it) => ({ ...it, a: it.a.replace("ten real-time projects", "10+ guided projects") })],
    [/^How much does/, (it) => ({ ...it, a: "The DevOps & Cloud Computing course fee is INR 1,20,000 plus 18% GST." })],
    [/^Are there any installment options/, (it) => ({ ...it, a: `${it.a} Interest-free loan options are also available.` })],
    [/^How will the project be executed/, (it) => ({ ...it, a: "You work on real-time projects inside the modules, with a dedicated project mentor from the industry, and then on capstone projects. In hybrid mode, mentors also guide you at offline project innovation labs." })],
    [/preparing for DevOps certification exams/, (it) => ({ ...it, a: `You get hands-on labs and practice scenarios for AWS Solutions Architect (Associate) inside the program. ${it.a}` })],
    [/^What type of certification/, (it) => ({ ...it, list: ["Microsoft-verified certification in Cloud and DevOps", "Course completion certificate from Learnbay"] })],
];
const MORE = {
    "course-related": [
        { q: "Who is this program for?", a: "Working professionals in tech roles, operations, delivery, analytics, product and business, with 1+ years of work experience." },
        { q: "Is the Microsoft Azure module compulsory?", a: "No. Microsoft Azure Proficiency is an optional 40-hour module. The other six modules make up the 190+ hours of live classes." },
    ],
    certification: [
        { q: "Will I prepare for AWS and Azure certification exams?", a: "Yes. You get hands-on labs and practice scenarios for AWS Solutions Architect (Associate). The optional Azure module covers exam readiness for Azure Solutions Architect Expert." },
    ],
    "job-assistance": [
        { q: "How many mock interviews will I get?", a: "5 mock interviews with industry experts, covering multiple technical and HR rounds, with detailed feedback." },
        { q: "How does job referral work?", a: "Your profile goes straight to recruiters for relevant jobs. You are referred only to jobs that fit what you can do, including roles you may not find on job boards. Learnbay learners work at 350+ companies." },
    ],
};
/** the page's data with the brochure's fee, hours, syllabus, eligibility, career support, certification and FAQ, and no IBM */
export function advancedData(live) {
    const d = withoutIbm({ ...live, syllabus: { ...live.syllabus, modules: advancedSyllabus } }, "Cloud & DevOps");
    const placement = {
        briefcase: "We refer you directly to hiring companies. Your profile reaches a recruiter, not a filter, and support continues until you are placed.",
        interview: "5 mock interviews with industry experts: multiple technical and HR rounds, with detailed feedback.",
        resume: "An AI-optimised, ATS-friendly resume, built around your skills and projects.",
        calls: "Interview opportunities matched to your skills, including roles you may not find on job boards.",
    };
    return {
        ...d,
        // the second step opens the Cloud & DevOps Masters page, as on the role pages: /#programs is no page (SEO check, 23 Dec 2026)
        breadcrumb: d.breadcrumb.map((b, i) => (i === 1 && b.href === "/#programs" ? { label: "Cloud and DevOps", href: "/cloud-and-devops/ai-powered-cloud-devops-masters-certification" } : b)),
        hero: { ...d.hero, facts: d.hero.facts.map((f) => (f.label === "Program fee" ? { ...f, value: `${FEE} + 18% GST` } : f)) },
        overview: {
            ...d.overview,
            stats: [
                { value: "190+ Hours", label: "of Live Instructor-Led Classes" },
                { value: "10+ Guided", label: "Skill focused Hands-On Projects", body: "50+ hours of industrial projects and 12+ hours of capstone projects." },
                // the Live Online / Hybrid table's certification row, as on the role pages
                { value: "Microsoft-verified certification", label: "Microsoft certification", body: "A certification in Cloud and DevOps, aligned with global cloud standards.", hybrid: "Included" },
                d.overview.stats[3],
            ],
            cards: [
                { kicker: "Career prospects", title: "Full-stack cloud mastery for professionals", body: "Learn AWS, GCP and Azure with end-to-end real projects, so you can manage, deploy and scale cloud applications." },
                { kicker: "Mentorship", title: "Learn from industry mentors", body: "Experts in Cloud and DevOps bring real-world experience to every class." },
                { kicker: "Hands-on skills", title: "Production-ready Cloud and DevOps skills", body: "Industry practices are built into every module, so you are ready to lead and innovate in your role." },
                { kicker: "Business sense", title: "Cloud decisions that make business sense", body: "Understand how cloud infrastructure powers a modern business, and make informed decisions on scalability, cost and reliability." },
            ],
        },
        why: {
            ...d.why,
            items: d.why.items.map((it, i) => i === 2
                ? { title: "Industry-backed certification", body: "Stand out with a certification from Microsoft.", extra: it.extra }
                : it),
        },
        placement: { ...d.placement, cards: d.placement.cards.map((c) => ({ ...c, body: placement[c.icon] ?? c.body })) },
        certification: {
            ...d.certification,
            points: [
                "Earn a Microsoft-verified certification in Cloud and DevOps, aligned with global cloud standards.",
                "Prepare for the AWS Solutions Architect (Associate) exam, and for Azure Solutions Architect Expert in the optional Azure module.",
                ...d.certification.points.slice(1),
            ],
            others: d.certification.others.map((o) => /Microsoft/.test(o.title)
                ? { ...o, points: ["Awarded when you complete the program."] }
                : /^AWS/.test(o.title)
                    ? { ...o, points: ["Hands-on labs and practice scenarios for AWS Solutions Architect (Associate)."] }
                    : o),
        },
        syllabus: { ...d.syllabus, sub: "7 modules, each one building on the one before it, engineered to meet the expectations of leading tech companies." },
        fee: { ...d.fee, fee: FEE, emiDetail: "Pay in 6, 9 or 12 months of EMI through credit card, UPI or internet banking." },
        faq: {
            ...d.faq,
            groups: d.faq.groups.map((g) => ({ ...g, items: [...g.items.map(tidy).map((it) => ANSWERS.find(([re]) => re.test(it.q))?.[1](it) ?? it), ...(MORE[g.id] ?? [])] })),
        },
        jsonLd: {
            ...d.jsonLd,
            price: "120000",
            prerequisites: "For tech and non-tech professionals with 1+ years of work experience. Not for freshers, fresh graduates or students.",
            audience: "Working professionals with 1+ years of work experience",
            teaches: ["Linux administration", "Python for cloud and DevOps", "AWS up to Solutions Architect level", "Microsoft Azure", "CI/CD with Jenkins and GitLab CI", "Docker and Kubernetes", "Infrastructure as Code with Terraform and Ansible", "Multicloud architecture"],
            credential: "Microsoft-verified certification in Cloud and DevOps",
        },
    };
}
/** brochure page 3: "What Cloud and DevOps now influence" */
export const advancedNow = {
    title: "Cloud and DevOps Are Not Just for IT Teams Now",
    lede: "Cloud and DevOps shape how a modern business decides, grows and stays running. Learn how they work, whatever your role.",
    know: [
        { Icon: Target, title: "Decision-making", body: "Where to run each workload, and why." },
        { Icon: TrendingUp, title: "Scalability", body: "Systems that grow with the business." },
        { Icon: LineChart, title: "Cost control", body: "Pay for what you use, and see where it goes." },
        { Icon: Shield, title: "Security", body: "Access, data and compliance, built in." },
        { Icon: Zap, title: "Speed", body: "Changes that reach users in hours, not weeks." },
        { Icon: HeartPulse, title: "Business continuity", body: "Backups and recovery when something fails." },
    ],
};
/** The course's own four capstones (its live page, "Work on live capstone projects"), in the section the role pages use, in
 *  place of the FDE course's six. The brochure (page 9) speaks of capstones but does not name any, so the words are the
 *  live page's: each one's goal, its parts, its tools and its outcome. */
export const advancedCapstones = {
    title: "Four Capstones. Cloud and DevOps, End to End.",
    lede: "Industry-aligned capstones that reflect how cloud and DevOps are used.",
    labels: { problem: "The goal", show: "The outcome" },
    items: [
        {
            short: "CI/CD pipeline",
            icon: "rocket",
            title: "CI/CD Pipeline",
            problem: "Create a multistage CI/CD pipeline for deploying a microservices-based application to a cloud platform like AWS, Azure or GCP.",
            build: ["A multistage CI/CD pipeline", "A microservices-based application", "Deployment to a cloud platform"],
            icons: ["route", "layers", "upload"],
            show: "Automate microservices deployment using a multistage CI/CD pipeline.",
            tools: ["Jenkins", "GitLab CI/CD", "Docker", "Kubernetes"],
        },
        {
            short: "Infrastructure automation",
            icon: "code",
            title: "Cloud Infrastructure Automation",
            problem: "Design and deploy an automated cloud infrastructure setup using Terraform to create and manage cloud resources.",
            build: ["An automated cloud infrastructure setup", "Cloud resources, created and managed as code", "Provisioning across clouds"],
            icons: ["cpu", "code", "globe"],
            show: "Automate infrastructure provisioning and management across clouds.",
            tools: ["Terraform", "AWS CloudFormation", "Azure Resource Manager"],
        },
        {
            short: "Monitoring and logging",
            icon: "line",
            title: "Monitoring and Logging Solution",
            problem: "Set up a robust monitoring and logging infrastructure for real-time data analysis and alerting.",
            build: ["Monitoring and logging infrastructure", "Real-time data analysis", "Alerting"],
            icons: ["scan", "bars", "alert"],
            show: "Create a robust system for real-time monitoring and alerts.",
            tools: ["Prometheus", "Grafana", "ELK Stack", "AWS CloudWatch"],
        },
        {
            short: "Serverless deployment",
            icon: "zap",
            title: "Serverless Application Deployment with DevOps",
            problem: "Build and deploy a serverless application using cloud functions, ensuring that the entire process follows a DevOps workflow.",
            build: ["A serverless application", "Cloud functions", "A DevOps workflow for the entire process"],
            icons: ["layers", "zap", "pr"],
            show: "Develop and deploy a scalable serverless application.",
            tools: ["AWS Lambda", "Azure Functions", "Google Cloud Functions", "GitHub Actions"],
        },
    ],
};
const project = (industry, title, brief, stack) => ({ industry, brands: [], title, brief, build: "", result: "", stack, proves: ["Project shipped"] });
/** The seven real-time projects of the brochure's modules 3, 4, 6 and 7 (pages 9, 13, 14, 17 and 18), word for word */
export const advancedProjects = {
    h2: "Industry Projects: 10+ Guided Projects",
    lede: "Seven real-time projects inside the modules, each one built the way teams work.",
    summary: [],
    stages: [
        {
            id: "core",
            label: "Real-time projects",
            theme: "",
            pick: "",
            items: [
                project("AWS project", "Static website hosting with CDN", "A static website on S3 with CloudFront, caching rules, access logs and IAM security.", ["S3", "CloudFront", "IAM"]),
                project("AWS project", "EC2 deployment and monitoring pipeline", "An application on EC2 with CloudWatch metrics, CPU alarms and dashboards.", ["EC2", "CloudWatch", "CloudWatch Alarms"]),
                project("AWS architecture project", "Scalable multi-tier application architecture", "A production-ready backend with autoscaling, load balancers, multi-AZ RDS and S3.", ["ALB", "ASG", "RDS"]),
                project("AWS architecture project", "Serverless order processing system", "An event-driven order pipeline with API Gateway, Lambda, DynamoDB and notifications.", ["Lambda", "API Gateway", "DynamoDB"]),
                project("DevOps project", "Git-centric CI pipeline", "Linting, testing, packaging and artifact storage, with branching, PR checks and notifications.", ["Jenkins", "GitHub Actions"]),
                project("DevOps project", "Dockerized microservice deployment", "Dockerfiles with optimised layers, images in a registry, deployed with proper networking.", ["Docker", "Docker Hub"]),
                project("Multicloud project", "Multicloud application deployment (AWS + Azure)", "The same application on AWS and Azure, with cross-cloud routing and DNS-based failover.", ["EC2", "Azure VM", "Azure DNS"]),
            ],
        },
    ],
    footnote: "What comes with the projects",
};
const details = {
    "Static website hosting with CDN": {
        mark: { icon: "globe", tone: "#7c4dff" },
        flow: [["Static website on S3", "layers"], ["CloudFront", "globe"], ["Caching rules", "zap"], ["Access logs", "file"], ["IAM security", "lock"]],
        run: ["$ aws s3 mb s3://static-website", "$ aws s3 sync ./site s3://static-website", "$ aws s3api put-bucket-policy", "$ aws cloudfront create-distribution"],
    },
    "EC2 deployment and monitoring pipeline": {
        mark: { icon: "cpu", tone: "#ed7100" },
        flow: [["Application on EC2", "cpu"], ["CloudWatch metrics", "line"], ["CPU alarms", "alert"], ["Dashboards", "bars"]],
        run: ["$ aws ec2 run-instances", "$ aws cloudwatch list-metrics", "$ aws cloudwatch put-metric-alarm", "$ aws cloudwatch put-dashboard"],
    },
    "Scalable multi-tier application architecture": {
        mark: { icon: "layers", tone: "#1f4fe0" },
        flow: [["Load balancers", "route"], ["Autoscaling", "cpu"], ["Multi-AZ RDS", "database"], ["S3", "layers"]],
        run: ["$ aws elbv2 create-load-balancer", "$ aws autoscaling create-auto-scaling-group", "$ aws rds create-db-instance --multi-az", "$ aws s3 mb s3://app-assets"],
    },
    "Serverless order processing system": {
        mark: { icon: "zap", tone: "#e7157b" },
        flow: [["API Gateway", "network"], ["Lambda", "zap"], ["DynamoDB", "database"], ["Notifications", "message"]],
        run: ["$ aws dynamodb create-table", "$ aws lambda create-function", "$ aws apigateway create-rest-api", "$ aws apigateway create-deployment"],
    },
    "Git-centric CI pipeline": {
        mark: { logo: "jenkins" },
        flow: [["PR checks", "pr"], ["Linting", "search"], ["Testing", "check"], ["Packaging", "layers"], ["Artifact storage", "database"], ["Notifications", "message"]],
        run: ["$ git push origin feature", "$ gh pr create", "$ gh pr checks", "$ gh workflow run ci.yml"],
    },
    "Dockerized microservice deployment": {
        mark: { logo: "docker" },
        flow: [["Dockerfiles", "file"], ["Optimised layers", "layers"], ["Images in a registry", "upload"], ["Deployment", "rocket"], ["Proper networking", "network"]],
        run: ["$ docker build -t orders-api .", "$ docker push orders-api", "$ docker network create app-net", "$ docker run -d --network app-net orders-api"],
    },
    "Multicloud application deployment (AWS + Azure)": {
        mark: { icon: "globe", tone: "#0078d4" },
        flow: [["Application on AWS", "cpu"], ["Same application on Azure", "layers"], ["Cross-cloud routing", "route"], ["DNS-based failover", "globe"]],
        run: ["$ aws ec2 run-instances", "$ az vm create", "$ az network dns zone create", "$ az network dns record-set a add-record"],
    },
};
/** the board's drawings, its count and its foot row (brochure pages 4 and 9); no BYOP or AI Co-Lab in this program */
export const advancedBoard = {
    details,
    label: "real-time projects",
    extras: [
        { Icon: Clock, top: "50+ hours", sub: "Of industrial projects" },
        { Icon: FlaskConical, top: "12+ hours", sub: "Of capstone projects" },
        { Icon: Users, top: "Dedicated mentors", sub: "From the industry" },
        { Icon: MessagesSquare, top: "1:1 doubt sessions", sub: "Unlimited, with experts" },
    ],
};
const of = (logo, ...names) => names.map((name) => ({ name, logo }));
/** the tools and services the brochure's tools page (10), its modules and its projects name, and the four capstones' own */
export const advancedTools = {
    from: "the program's syllabus and projects",
    span: "from Linux and Python to multicloud",
    compact: true,
    groups: [
        { label: "Cloud platforms", items: [...of("aws", "AWS"), ...of("azure", "Microsoft Azure"), ...of("googlecloud", "Google Cloud")] },
        { label: "AWS services", items: of("aws", "Amazon EC2", "EC2 Auto Scaling", "Amazon S3", "Amazon EBS", "Amazon VPC", "AWS IAM", "AWS ALB", "Amazon CloudFront", "AWS Lambda", "Amazon API Gateway", "Amazon RDS", "Amazon DynamoDB", "Amazon Redshift", "Amazon CloudWatch") },
        {
            label: "Azure and Google Cloud services",
            items: [...of("azure", "Azure VM", "Azure Active Directory", "Azure SQL", "Azure Cosmos DB", "Azure Synapse Analytics", "Azure Blob Storage", "Azure Data Lake", "Azure ExpressRoute", "Azure DNS", "Azure DevOps", "Azure Functions"), ...of("googlecloud", "Google Cloud Functions")],
        },
        {
            label: "Linux and coding",
            items: [...of("linux", "Linux"), ...of("gnubash", "Shell scripting"), ...of("python", "Python"), ...of("pycharm", "PyCharm"), ...of("jupyter", "Jupyter"), ...of("git", "Git"), ...of("github", "GitHub"), ...of("gitlab", "GitLab")],
        },
        {
            label: "CI/CD and builds",
            items: [...of("jenkins", "Jenkins"), ...of("gitlab", "GitLab CI"), ...of("githubactions", "GitHub Actions"), ...of("apachemaven", "Maven"), ...of("gradle", "Gradle"), ...of("sonatype", "Nexus"), ...of("jfrog", "JFrog Artifactory")],
        },
        { label: "Containers and service mesh", items: [...of("docker", "Docker", "Docker Hub"), ...of("kubernetes", "Kubernetes"), ...of("helm", "Helm"), ...of("istio", "Istio"), ...of("linkerd", "Linkerd")] },
        {
            label: "Infrastructure as code",
            items: [...of("terraform", "Terraform"), ...of("ansible", "Ansible"), ...of("pulumi", "Pulumi"), { name: "Crossplane", mono: "Cp" }, ...of("aws", "AWS CloudFormation"), ...of("azure", "Azure Resource Manager")],
        },
        { label: "Virtualization", items: [...of("vmware", "VMware"), { name: "KVM", mono: "KVM" }, { name: "Hyper-V", mono: "HV" }, ...of("vmware", "VMware ThinApp"), ...of("citrix", "Citrix XenApp")] },
        { label: "Monitoring and logs", items: [...of("prometheus", "Prometheus"), ...of("grafana", "Grafana"), ...of("elasticstack", "ELK Stack"), ...of("kibana", "Kibana"), ...of("opentelemetry", "OpenTelemetry")] },
    ],
};
