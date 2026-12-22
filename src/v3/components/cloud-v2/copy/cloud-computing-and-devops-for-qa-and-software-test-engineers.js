import { Award, BadgeCheck, BarChart3, BrainCircuit, Briefcase, CircleCheck, Cloud, Code2, Database, FlaskConical, Layers, MonitorPlay, Rocket, Target, Users, Wrench } from "@/v3/components/icons";
import { roleTools, roleWay } from "../brochure";
import { CORE_PROJECTS, qaCapstones } from "../capstones-data";
import { roleGuides } from "../guide-links";
/**
 * Cloud and DevOps Certification for Software Test Engineers, V2 copy. Every fact is from this course's own data file
 * (content/programs/cloud-computing-and-devops-for-qa-and-software-test-engineers.ts) or the site-wide figures
 * (40,000+ professionals upskilled since 2015, as the 2027 brochures and the Cloud masters page say (client, 22 Dec 2026), and the 129% indicative hike: content/figma-home.ts; 4.7 on Google: content/home.ts):
 * - highlights: 150+ hours of live classes and 10+ guided projects (overview stats);
 * - answer: the syllabus modules (Linux and cloud basics, Python for Cloud and DevOps, AWS Cloud Practitioner to
 *   Solutions Architect, optional Azure, DevOps Mastery, MLOps) and the six-week QA Engineers module (CI/CD quality
 *   gates, test environment provisioning, backup and DR, containerised test execution on Kubernetes, observability,
 *   GitOps for QA). The site has no cloud or DevOps blog guide, so the definitions are plain-language ones and there
 *   is no `more` link;
 * - why: "QA engineers need cloud infrastructure skills in modern production teams" and "own test infrastructure,
 *   build CI/CD pipelines" (FAQ), training modes (100% live online or hybrid, with face-to-face interaction), four
 *   live capstone projects (FAQ) and the QA project list (CI/CD with quality gates to parallel Selenium Grid tests on
 *   Kubernetes), AWS, Azure and GCP (FAQ), the mentor reachable 24/7 with support within 10-15 minutes (FAQ), the
 *   certificates (hero "IBM, Microsoft and AWS"; certification: IBM Cloud & DevOps, Microsoft, AWS Certifications,
 *   Learnbay course completion), eligibility (1 year of QA experience and basic familiarity with testing; not for
 *   freshers; cloud and DevOps taught from scratch: FAQ), "SDET and QA DevOps roles" (placement);
 * - roadmap: the syllabus modules shortened (the two AWS modules as one; the optional Azure module left out of the
 *   six), "Today" from the eligibility, "Goal" from the placement cards ("QA DevOps role"), 5 months (hero duration);
 * - skill check: the shared AI skill gap test (FDE_LEAD_KIT), so the card does not claim it scores these modules.
 * - 22 Dec 2026 (client: "Yes, update them"): the why, who and yes / no lines, the goal, "why now", tools and "Built Around
 *   You" follow this role's own 2027 brochure (../brochure.ts), wherever it differs from the notes above.
 */
export const qaCopy = {
    image: "qa",
    capstones: qaCapstones,
    industry: CORE_PROJECTS,
    highlights: ["40,000+ professionals upskilled since 2015", "129%* average salary hike", "150+ hours of live classes", "10+ guided projects"],
    answer: {
        tag: "What this course teaches",
        h2: "What Are Cloud Computing and DevOps?",
        lead: "Cloud computing means running servers, storage and networks on platforms such as AWS, Azure and GCP instead of your own hardware. DevOps is how teams build, ship and run software on them, using automation, CI/CD pipelines and monitoring. This course teaches QA and test engineers to build pipelines and run test infrastructure in the cloud. For testers this means continuous testing: your tests run as quality gates in the CI/CD pipeline, on test environments you create in the cloud.",
        points: [
            { title: "Build on Linux, Python and AWS", body: "Linux and cloud basics, Python for cloud and DevOps, and AWS from Cloud Practitioner to Solutions Architect, with optional Azure." },
            { title: "Automate with DevOps", body: "Version control, CI/CD, containers, orchestration and continuous monitoring, plus MLOps for running ML systems." },
            { title: "Run testing in the cloud", body: "Six weeks on CI/CD quality gates, test environment provisioning, containerised tests on Kubernetes, observability and GitOps." },
        ],
    },
    now: {
        title: "DevOps for Testers: Testing Moved Into the Pipeline",
        lede: "Writing the tests is half the job. Running them at scale is the other half.",
        stepsHead: "What the QA job asks for now",
        steps: [
            ["Testing", "Selenium, Playwright, Pytest"],
            ["Pipeline", "Quality gates in CI/CD"],
            ["Terraform", "Test environments as code"],
            ["Scale", "Selenium Grid on Kubernetes"],
            ["Governance", "Monitoring, GitOps"],
        ],
        knowHead: "What you do today, and what you add",
        know: [
            { Icon: CircleCheck, title: "Test automation", body: "Add quality gates in Jenkins and GitLab CI." },
            { Icon: Layers, title: "Test environments", body: "Add Terraform provisioning and drift detection." },
            { Icon: Database, title: "Test databases", body: "Add snapshot automation and cross-region recovery." },
            { Icon: MonitorPlay, title: "UI test runs", body: "Add Selenium Grid on Kubernetes for parallel runs." },
            { Icon: BarChart3, title: "Test reports", body: "Add log aggregation, CloudWatch and Prometheus." },
            { Icon: BadgeCheck, title: "Release sign-off", body: "Add release gating and policy-as-code." },
        ],
    },
    way: roleWay("qa"),
    tools: roleTools("qa"),
    // the career guides row under the fee section, this page's guide first (client, 22 Dec 2026)
    guides: roleGuides("qa"),
    // cloud and DevOps learners, as on the Cloud masters page (client, 22 Dec 2026: "Follow what we did earlier"): the 6 real
    // cloud reviews in this page's own order + 2 on mentors and support, and the 2 real DevOps alumni first in the photo strip
    stories: {
        reviews: ["Kumod", "Jogindra Kumar", "Nikhil R", "Pihu Mallik", "Brunda M", "Ashok Naagar", "Naresh B G", "Siddhart"],
        lead: ["ritesh-pawar", "sumanta-samanta"],
        // "Nandhini Devi, Data Analyst", the one card with no company or move, read as a sample on a Cloud page (client, 22 Dec 2026)
        exclude: ["Nandhini Devi"],
    },
    why: {
        lede: "Built around how QA works today. Cloud and DevOps practice, taught in a QA context, so you can own test infrastructure, with 150+ hours of live classes and 10+ guided projects.",
        why: [
            { Icon: Briefcase, title: "Live, mentor-led classes", body: "150+ hours of live online classes, or a hybrid mode with face-to-face interaction." },
            { Icon: Rocket, title: "10+ guided projects", body: "Four are capstones on test infrastructure, from CI/CD quality gates to parallel tests on Selenium Grid." },
            { Icon: Layers, title: "AWS, Azure and Google Cloud", body: "Hands-on AWS up to Solutions Architect level, an optional Azure module and a first look at Google Cloud." },
            { Icon: Users, title: "1:1 mentor support", body: "Mentors with experience in cloud-native QA environments, and 1:1 doubt sessions built around your QA experience. Reach them 24/7 on the Learnbay app or phone, with help within 10-15 minutes." },
            { Icon: FlaskConical, title: "Six weeks on QA in the cloud", body: "A module on quality gates, test environments, containerised tests and observability." },
            { Icon: Award, title: "Certificates you earn", body: "Microsoft and AWS certifications, and a Learnbay certificate." },
        ],
        who: [
            { Icon: FlaskConical, title: "QA engineers and software testers", body: "Working QA and Test Engineers with 1+ years of experience and QA domain knowledge." },
            { Icon: Target, title: "Aspiring SDETs", body: "QA engineers aiming for SDET and QA DevOps roles, and for a career as a Cloud & DevOps Professional." },
            { Icon: Cloud, title: "QA engineers new to cloud", body: "You bring the QA. We add the cloud: Cloud and DevOps are taught from scratch." },
        ],
        yes: ["You are a working QA or Test Engineer with 1+ years of experience", "You want to own test infrastructure and CI/CD pipelines", "You want to learn live, online or in hybrid mode", "You want hands-on projects, not just a certificate"],
        no: ["You are a fresher, a fresh graduate or a student", "You cannot give 5 months to live classes", "You only want recorded videos"],
        fitTitle: "Is this Cloud & DevOps course right for you?",
    },
    roadmap: {
        skills: ["Linux & Cloud", "Python", "AWS Architecture", "DevOps Automation", "MLOps", "Cloud Test Infra"],
        icons: [Cloud, Code2, Layers, Wrench, BrainCircuit, FlaskConical],
        from: "QA / Test Engineer",
        goal: "Cloud & DevOps Professional",
        duration: "5 months",
    },
};
