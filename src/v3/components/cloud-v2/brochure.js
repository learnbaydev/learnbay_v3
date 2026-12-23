import { ROLE_SEARCH } from "./search";
/**
 * What the five role-based Cloud & DevOps pages take from their own 2027 brochures beyond the syllabus and the capstones
 * (client, 22 Dec 2026: "check if you've updates the syllabus and all the other content according to the domain wise
 * brochure or not", then "Yes, update them"): eligibility, career support, the four admission steps, BYOP, AI Co-Lab,
 * "Also included", tools and the FAQ. V1 keeps its live data.
 * Left as they were, on purpose: the hybrid mode, the AWS certification wording and the placement claims. The learner count
 * is 40,000+ (the brochures; client, 22 Dec 2026), in each page's copy file.
 */
/** "Enroll" to "Enrol", the spelling the other role pages use */
const enrol = (s) => s.replace(/\bEnroll\b/g, "Enrol");
const RECRUITERS = "Your profile goes straight to recruiters for relevant jobs.";
const ROLES = {
    network: {
        one: "a working network professional",
        many: "working network professionals",
        recruiters: RECRUITERS,
        demo: [{ q: "Will my networking experience count?", a: "Yes. Your networking knowledge still counts, and the program builds on what you already know." }],
        byop: { line: "Have a network problem at work? Bring it.", couldBe: ["A VPC design for your team", "A hybrid connectivity setup", "A network automation pipeline"] },
    },
    dba: {
        one: "a working database administrator",
        many: "working database administrators",
        recruiters: RECRUITERS,
        demo: [
            { q: "Will this take me away from databases?", a: "No. Every capstone is a database project." },
            { q: "How much DevOps will I learn?", a: "There is a 60-hour DevOps module. It covers version control, CI/CD, containers, Terraform, Ansible and monitoring." },
        ],
        byop: { line: "Bring the database problem you want solved.", couldBe: ["A migration you are planning", "A backup and recovery design", "A CI/CD flow for schema changes"] },
    },
    itops: {
        one: "a working IT support or operations engineer",
        many: "working IT support and IT operations engineers",
        recruiters: RECRUITERS,
        demo: [
            { q: "I have never written code. Can I do this?", a: "The program starts with Linux and Python basics. Attend a demo class and see it before you decide." },
            { q: "What will I do in place of tickets?", a: "The capstones show you: monitoring, automated response and on-call." },
        ],
        byop: { line: "Bring the issue that keeps coming back.", couldBe: ["A recurring ticket to automate", "An alerting setup for your systems", "A runbook turned into a script"] },
    },
    qa: {
        one: "a working QA or Test Engineer",
        many: "working QA and Test Engineers",
        recruiters: "Your profile goes straight to recruiters for cloud and DevOps QA roles.",
        demo: [
            { q: "Do I need to know DevOps already?", a: "No. The program starts with Linux and Python basics, and the DevOps module comes after them." },
            { q: "Will my test automation skills be used?", a: "Yes. The capstones build on your existing test suite." },
        ],
        byop: { line: "Your test suite. Your project.", couldBe: ["A quality gate for your pipeline", "A test environment on cloud", "Parallel runs for your test suite"] },
    },
    sysadmin: {
        one: "a working system administrator",
        many: "working system administrators",
        recruiters: RECRUITERS,
        demo: [
            { q: "I already know Linux. What is new for me?", a: "The full roadmap runs from Linux to Terraform and Kubernetes. You add infrastructure as code, configuration management with Ansible, patching pipelines, drift detection, CI/CD, Docker and monitoring with CloudWatch and Prometheus." },
            { q: "Will I work on real infrastructure?", a: "See the four capstones: they run from server hardening to auto-remediation. You harden and patch cloud servers, migrate legacy infrastructure, provision with Terraform and set up auto-remediation." },
        ],
        byop: { line: "Your servers. Your use case. Your project.", couldBe: ["A server build written as code", "A patching pipeline", "An auto-remediation workflow"] },
    },
};
const PLATFORMS = "Amazon AWS up to Solutions Architect level, Microsoft Azure as an optional module, and a first look at Google Cloud. You learn with hands-on labs and projects.";
/** lines the brochure corrects wherever the live FAQ has them; the rest of each answer stays */
const LINES = [
    ["significance in the Google Cloud Course", "significance in the Cloud & DevOps course"],
    ["The Google Cloud Course includes four real-time industrial projects.", "The course includes 10+ projects, with four capstones from IT support and operations."],
    ["with AWS, Microsoft Azure, and GCP", "with AWS, Microsoft Azure and a first look at Google Cloud"],
];
const lines = (s) => LINES.reduce((t, [a, b]) => t.replace(a, b), s);
function faq(d, role) {
    const r = ROLES[role];
    const experience = role === "qa" ? "1+ years of experience and QA domain knowledge" : "1+ years of experience";
    const answers = [
        [/^What is the duration/, (a) => `5 months. ${a}`],
        [/^What prerequisites/, () => `This program is for ${r.many} with ${experience}. It is not for freshers, fresh graduates or students.`],
        [/^What cloud platforms/, () => (role === "qa" ? `${PLATFORMS} The DevOps tools include Docker, Kubernetes and cloud monitoring.` : PLATFORMS)],
        [/^Are there mentors available/, (a) => `${a} You also get dedicated project mentors.`],
        // answers that did not answer, or spoke of "the tech domain" (competitor check, 22 Dec 2026)
        [/^Is this Cloud Computing Course suitable for freshers/, () => `No, this certification is not an ideal match for freshers. It is for ${r.many} with 1+ years of experience.`],
        [/^Do I need prior cloud knowledge/, (a) => `No. Cloud and DevOps are taught from scratch: you start with Linux and cloud basics and Python, then AWS from Cloud Practitioner to Solutions Architect. ${a}`],
    ];
    const add = {
        "course-related": [
            ...r.demo,
            { q: "Are there weekday and weekend batches, and can I pause the course?", a: "Yes, there are weekday and weekend batches. If work gets busy, take a break, then pick up where you left off." },
            { q: "Can I attend a demo class before I decide?", a: "Yes. Attend one live demo class, see the teaching yourself and ask about the batch options and the projects." },
        ],
        "capstone-and-real-time-projects": [
            { q: "Can I bring my own project?", a: "Yes. With Bring Your Own Project (BYOP), our mentors and industry experts guide you through a project or a use case of your own." },
            { q: "What is the AI Co-Lab Experience?", a: "You join a small team, take a brief from a client and deploy LLMs to solve their problem, with mentors beside you." },
        ],
        "job-assistance": [
            { q: "How many mock interviews will I get?", a: "5 sessions with an industry expert, covering technical and HR rounds, with detailed feedback." },
            // job titles named on the page (client, 22 Dec 2026: "add the changes"; ./search.ts)
            {
                q: "What jobs can I apply for after this course?",
                a: `Roles learners aim for include ${ROLE_SEARCH[role].jobs.slice(0, -1).join(", ")} and ${ROLE_SEARCH[role].jobs.at(-1)}. The target role is Cloud & DevOps Professional, and dedicated placement support includes 5 mock interviews, resume preparation and interview calls from partner companies.`,
            },
        ],
    };
    return {
        ...d.faq,
        groups: d.faq.groups.map((g) => ({
            ...g,
            items: [
                ...g.items.map((it) => {
                    const found = answers.find(([re]) => re.test(it.q))?.[1](it.a) ?? lines(it.a);
                    // the live QA page's capstone answer spoke of "network challenges"
                    // and the DBA page's job offers named the old role (client, 22 Dec 2026: "Yes")
                    const a = (role === "qa" ? found.replace("real-world network challenges", "real-world test infrastructure challenges") : found).replace("assured job offers as database administrators", "assured job offers in cloud and DevOps roles");
                    // the live QA page asks about "the field of networking"
                    const q = role === "qa" ? it.q.replace("in the field of networking", "in QA") : lines(it.q);
                    return { ...it, q, a, ...(it.list ? { list: it.list.map(lines) } : {}) };
                }),
                ...(add[g.id] ?? []),
                // the questions people ask on this page's searches (./search.ts)
                ...(g.id === "course-related" ? ROLE_SEARCH[role].faq : []),
            ],
        })),
    };
}
/** the page's data with the brochure's eligibility, career support, admission steps and FAQ */
export function withBrochure(d, role) {
    const r = ROLES[role];
    const body = {
        briefcase: `We refer you directly to hiring companies. ${r.recruiters} Support continues until you are placed.`,
        interview: "5 mock interviews with an industry expert: technical and HR rounds, with detailed feedback.",
        resume: "An AI-optimised, ATS-friendly resume, built to highlight your technical skills and domain expertise.",
        calls: "Interview opportunities matched to your profile and domain, including openings not posted to job boards.",
    };
    return {
        ...d,
        placement: { ...d.placement, cards: d.placement.cards.map((c) => ({ ...c, body: body[c.icon] ?? c.body })) },
        admission: {
            ...d.admission,
            body: "Every seat is in a live class and a project team. So we check the fit before you join.",
            steps: [
                { title: "Attend a demo class", line: "See the classes, the roadmap and the projects first." },
                { title: "Evaluation Call", line: "Mandatory. Your Program Advisor looks at your experience and your goal." },
                { title: "Screening Call", line: `Mandatory. We confirm you meet the eligibility: ${r.one} with 1+ years of experience.` },
                { title: "Block your seat", line: "Confirm your batch. No Cost EMI is available." },
            ],
        },
        // the Live Online / Hybrid table read "Cloud Professional: Become a Microsoft Certified" in both columns (client, 22 Dec 2026:
        // "Improve as needed"); the brochure's own words (p29), and "Included" under Hybrid as the table's other rows say
        overview: { ...d.overview, stats: d.overview.stats.map((s, i) => (i === 2 ? { ...s, label: "Microsoft certification", value: "Microsoft-verified certification", hybrid: "Included" } : s)) },
        faq: faq(d, role),
        // SEO (client, 22 Dec 2026): one spelling, Enrol, in the descriptions ("Correct this"); the share title and text the same
        // as the page's own (System Admin's share title did not match, DBA's share text had lost its full stop); and the breadcrumb's
        // second step is the Cloud and DevOps category in place of "Programs" on the home page ("point to that")
        // and the title and description now carry the words people search with (competitor check, 22 Dec 2026; ./search.ts)
        meta: { ...d.meta, title: ROLE_SEARCH[role].title, description: enrol(ROLE_SEARCH[role].description), ogTitle: ROLE_SEARCH[role].title, ogDescription: enrol(ROLE_SEARCH[role].description) },
        // (/cloud-and-devops is no page, a 404 SEMrush reported on 23 Dec 2026: the step now opens the Cloud & DevOps Masters
        // program, the category's flagship page)
        breadcrumb: d.breadcrumb.map((b, i) => (i === 1 && b.href === "/#programs" ? { label: "Cloud and DevOps", href: "/cloud-and-devops/ai-powered-cloud-devops-masters-certification" } : b)),
        // and the credential the page awards, for answer engines (AEO check, 22 Dec 2026: the Course schema had none)
        jsonLd: { ...d.jsonLd, prerequisites: `For ${r.many} with 1+ years of experience. Not for freshers, fresh graduates or students.`, audience: ROLE_SEARCH[role].audience, teaches: ROLE_SEARCH[role].teaches, credential: "Microsoft-verified certification in Cloud & DevOps" },
    };
}
/** brochure pages 4, 8 and 9: "Also included", BYOP and the AI Co-Lab, in the section built for Cloud Masters V3 */
export function roleWay(role) {
    const { byop } = ROLES[role];
    return {
        tag: "The Learnbay way",
        title: "Built Around You",
        lede: "Your own project with our mentors, and a real client in the AI Co-Lab.",
        byop: {
            title: "Bring Your Own Project (BYOP)",
            line: byop.line,
            body: "Have a project or a use case of your own? Our mentors and industry experts guide you through it.",
            rows: [
                { label: "You bring", items: ["Your project", "Your use case"] },
                { label: "We bring", items: ["Our mentors", "Industry experts"] },
                { label: "You build", items: ["A project tailored to your needs"] },
                { label: "It could be", items: byop.couldBe },
            ],
            note: "Not a project we picked. The one you need. Your Program Advisor helps you plan it.",
        },
        colab: {
            title: "AI Co-Lab Experience",
            line: "A real client. A real brief. A real deployment.",
            body: "You join a small team, take a brief from a client and deploy LLMs to solve their problem, with mentors beside you.",
            steps: [
                { title: "Join a project team", body: "A small learner team, the way a company staffs a project." },
                { title: "Take the client brief", body: "An actual business problem from an AI-first company." },
                { title: "Build with mentors beside you", body: "Industry experts and mentors review your work." },
                { title: "Deploy in the Client Room", body: "Your team deploys LLMs for the client and presents the result." },
            ],
            gainHead: "What you gain: real work experience",
            gains: ["A client deployment you can walk any interviewer through", "Experience of working to a real brief, in a real team", "Business outcomes to talk about, not just tools"],
            partners: "AI project partners: Elevon AI, Outspokn, Fermion, CodeMYX and more.",
        },
        included: {
            head: "Also included",
            items: ["Weekday and weekend batches", "Pause and resume", "1:1 doubt sessions", "Dedicated project mentors", "5 mock interviews", "Job referrals", "Microsoft-verified certification", "Microsoft and AWS exam vouchers"],
        },
    };
}
const aws = (...names) => names.map((name) => ({ name, logo: "aws" }));
const azure = (...names) => names.map((name) => ({ name, logo: "azure" }));
const TERRAFORM = { name: "Terraform", logo: "terraform" };
const ANSIBLE = { name: "Ansible", logo: "ansible" };
const LINUX = { name: "Linux", logo: "linux" };
const PYTHON = { name: "Python", logo: "python" };
const GRAFANA = { name: "Grafana", logo: "grafana" };
const PROMETHEUS = { name: "Prometheus", logo: "prometheus" };
const DOCKER = { name: "Docker", logo: "docker" };
const KUBERNETES = { name: "Kubernetes", logo: "kubernetes" };
const JENKINS = { name: "Jenkins", logo: "jenkins" };
const GITLAB_CI = { name: "GitLab CI", logo: "gitlab" };
const GITHUB_ACTIONS = { name: "GitHub Actions", logo: "githubactions" };
/** the tools and services the seven shared modules and the six core projects name (the same in all five brochures) */
const SHARED = [
    { label: "Cloud platforms", items: [{ name: "AWS", logo: "aws" }, { name: "Microsoft Azure", logo: "azure" }, { name: "Google Cloud", logo: "googlecloud" }] },
    { label: "AWS services", items: aws("Amazon EC2", "EC2 Auto Scaling", "Amazon S3", "Amazon EBS", "Amazon VPC", "AWS IAM", "AWS ALB", "Amazon CloudFront", "AWS Lambda", "Amazon API Gateway", "Amazon RDS", "Amazon DynamoDB", "Amazon Redshift", "Amazon CloudWatch") },
    { label: "Azure services", items: azure("Azure Active Directory", "Azure SQL", "Azure Cosmos DB", "Azure Synapse Analytics", "Azure Data Lake", "Azure ExpressRoute", "Azure DevOps") },
    {
        label: "Linux and coding",
        items: [LINUX, { name: "Shell scripting", logo: "gnubash" }, PYTHON, { name: "PyCharm", logo: "pycharm" }, { name: "Jupyter", logo: "jupyter" }, { name: "Git", logo: "git" }, { name: "GitHub", logo: "github" }, { name: "GitLab", logo: "gitlab" }],
    },
    {
        label: "CI/CD and builds",
        items: [JENKINS, GITLAB_CI, GITHUB_ACTIONS, { name: "Maven", logo: "apachemaven" }, { name: "Gradle", logo: "gradle" }, { name: "Nexus", logo: "sonatype" }, { name: "JFrog Artifactory", logo: "jfrog" }],
    },
    { label: "Containers and automation", items: [DOCKER, { name: "Docker Hub", logo: "docker" }, KUBERNETES, { name: "Helm", logo: "helm" }, TERRAFORM, ANSIBLE] },
    {
        label: "Virtualization",
        items: [{ name: "VMware", logo: "vmware" }, { name: "KVM", mono: "KVM" }, { name: "Hyper-V", mono: "HV" }, { name: "VMware ThinApp", logo: "vmware" }, { name: "Citrix XenApp", logo: "citrix" }],
    },
    { label: "Monitoring and logs", items: [PROMETHEUS, GRAFANA, { name: "ELK Stack", logo: "elasticstack" }] },
];
/** the tools of the six-week specialisation and its four capstones (brochure p7 and p26 to p28) */
const OWN = {
    network: [
        ...aws("Amazon VPC", "Amazon EC2", "Security Groups", "AWS ALB / NLB", "Amazon Route 53", "VPC Flow Logs"),
        TERRAFORM,
        ...aws("AWS CloudFormation", "AWS Transit Gateway", "AWS Direct Connect", "AWS PrivateLink", "AWS Global Accelerator", "AWS Network Firewall", "AWS WAF", "Amazon GuardDuty"),
        { name: "Envoy", mono: "En" },
    ],
    dba: [...aws("Amazon RDS", "AWS Backup", "AWS DMS", "AWS IAM"), TERRAFORM, GITHUB_ACTIONS, { name: "Liquibase", mono: "Lb" }, { name: "Flyway", mono: "Fw" }, ...aws("Amazon Aurora", "Performance Insights")],
    itops: [...aws("Amazon CloudWatch", "AWS Lambda", "Amazon SNS"), PYTHON, LINUX, GRAFANA, ...aws("Logs Insights")],
    qa: [
        JENKINS, GITLAB_CI, DOCKER, { name: "Docker Compose", logo: "docker" }, KUBERNETES, { name: "Selenium Grid", logo: "selenium" }, { name: "pytest-xdist", logo: "pytest" }, TERRAFORM, { name: "Allure", mono: "Al" }, PROMETHEUS, GRAFANA,
        ...aws("AWS FIS", "CloudWatch Synthetics"),
    ],
    sysadmin: [LINUX, ...aws("Amazon EC2", "AWS IAM"), ANSIBLE, TERRAFORM, ...aws("Amazon CloudWatch", "AWS Lambda", "Amazon SNS")],
};
/** the role's own tools first; each tool shows once */
export function roleTools(role) {
    const own = new Set(OWN[role].map((t) => t.name.split(" / ")[0]));
    return {
        groups: [{ label: "Your specialisation", items: OWN[role] }, ...SHARED.map((g) => ({ ...g, items: g.items.filter((t) => !own.has(t.name)) })).filter((g) => g.items.length)],
        from: "the program's syllabus and projects",
        span: "starting with the ones in your specialisation",
        compact: true,
    };
}
