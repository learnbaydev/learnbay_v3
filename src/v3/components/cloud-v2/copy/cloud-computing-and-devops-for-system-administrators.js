import { Award, BrainCircuit, Briefcase, Cloud, CloudUpload, Code2, Cpu, GitPullRequest, Layers, LockKeyhole, Rocket, ScanEye, Users, Wrench } from "@/v3/components/icons";
import { roleTools, roleWay } from "../brochure";
import { CORE_PROJECTS, sysadminCapstones } from "../capstones-data";
import { roleGuides } from "../guide-links";
/**
 * Cloud and DevOps Engineering Certification for System Administrators, V2 copy. Every fact is from this course's own
 * data file (content/programs/cloud-computing-and-devops-for-system-administrators.ts) or the site-wide figures
 * (40,000+ professionals upskilled since 2015, as the 2027 brochures and the Cloud masters page say (client, 22 Dec 2026), and the 129% indicative hike: content/figma-home.ts; 4.7 on Google: content/home.ts):
 * - highlights: 150+ hours of live classes and 10+ guided projects (overview stats);
 * - answer: the syllabus modules (Linux and cloud basics, Python for Cloud and DevOps, AWS Cloud Practitioner to
 *   Solutions Architect, optional Azure, DevOps Mastery, MLOps) and the six-week System Administrators module (cloud
 *   system administration and OS hardening, Terraform and configuration management, backup and DR, containers,
 *   monitoring, DevOps operations). The site has no cloud or DevOps blog guide, so the definitions are plain-language
 *   ones and there is no `more` link;
 * - why: "Transition from system admin to cloud engineer ... Move beyond server management to engineering cloud
 *   infrastructure ... design, secure, automate, and operate real production systems" (overview card), training modes
 *   (100% live online or hybrid, with face-to-face interaction), four capstone projects (FAQ) and the project list,
 *   AWS, Azure and GCP (FAQ), the assigned mentor reachable 24/7 with support typically within 10-15 minutes (FAQ),
 *   the certificates (hero "IBM, Microsoft and AWS"; certification: IBM Cloud & DevOps, Microsoft, AWS Certifications,
 *   Learnbay course completion), eligibility (1 year of work experience; not for freshers: FAQ);
 * - roadmap: the syllabus modules shortened (the two AWS modules as one; the optional Azure module left out of the
 *   six), "Today" from the audience, "Goal" from the overview card ("system admin to cloud engineer"), 5 months
 *   (hero duration);
 * - skill check: the shared AI skill gap test (FDE_LEAD_KIT), so the card does not claim it scores these modules.
 * - 22 Dec 2026 (client: "Yes, update them"): the why, who and yes / no lines, the goal, "why now", tools and "Built Around
 *   You" follow this role's own 2027 brochure (../brochure.ts), wherever it differs from the notes above.
 */
export const sysadminCopy = {
    image: "sysadmin",
    capstones: sysadminCapstones,
    industry: CORE_PROJECTS,
    highlights: ["40,000+ professionals upskilled since 2015", "129%* average salary hike", "150+ hours of live classes", "10+ guided projects"],
    answer: {
        tag: "What this course teaches",
        h2: "What Are Cloud Computing and DevOps?",
        lead: "Cloud computing means running servers, storage and networks on platforms such as AWS, Azure and GCP instead of your own hardware. DevOps is how teams build, ship and run software on them, using automation, CI/CD pipelines and monitoring. This course teaches system administrators to design, secure, automate and operate cloud infrastructure. It is the sysadmin to DevOps path: the servers you run today, rebuilt as code with Terraform and Ansible, and run on AWS with Docker and Kubernetes.",
        points: [
            { title: "Build on Linux, Python and AWS", body: "Linux and cloud basics, Python for cloud and DevOps, and AWS from Cloud Practitioner to Solutions Architect, with optional Azure." },
            { title: "Automate with DevOps", body: "Version control, CI/CD, containers, orchestration and continuous monitoring, plus MLOps for running ML systems." },
            { title: "Administer systems in the cloud", body: "Six weeks on OS hardening, Terraform and configuration management, backup and DR, containers, monitoring and DevOps operations." },
        ],
    },
    now: {
        title: "Servers Are Now Written as Code",
        lede: "You already run the servers. The next step is running them as code.",
        stepsHead: "What the sysadmin job asks for now",
        steps: [
            ["Servers", "Builds, patching, users"],
            ["Cloud", "EC2, IAM, keyless SSH"],
            ["Automation", "Terraform, patching pipelines"],
            ["Containers", "Docker, image lifecycle"],
            ["Operations", "Observability, policy-as-code"],
        ],
        knowHead: "What you do today, and where it goes",
        know: [
            { Icon: Cpu, title: "Server builds", body: "VM lifecycle management and secure image baselining on AWS." },
            { Icon: Wrench, title: "Patching", body: "Automated patching pipelines." },
            { Icon: LockKeyhole, title: "Users and access", body: "IAM roles, instance profiles and keyless SSH." },
            { Icon: CloudUpload, title: "Backups", body: "Snapshot automation and cross-region DR replication." },
            { Icon: ScanEye, title: "Monitoring", body: "CloudWatch, Prometheus and automated remediation." },
            { Icon: GitPullRequest, title: "Change requests", body: "Git-based workflows and policy-as-code." },
        ],
    },
    way: roleWay("sysadmin"),
    tools: roleTools("sysadmin"),
    // the career guides row under the fee section, this page's guide first (client, 22 Dec 2026)
    guides: roleGuides("sysadmin"),
    // cloud and DevOps learners, as on the Cloud masters page (client, 22 Dec 2026: "Follow what we did earlier"): the 6 real
    // cloud reviews in this page's own order + 2 on mentors and support, and the 2 real DevOps alumni first in the photo strip
    stories: {
        reviews: ["Nikhil R", "Pihu Mallik", "Jogindra Kumar", "Ashok Naagar", "Kumod", "Brunda M", "Ebenezer D", "Venkatramana Munsif"],
        lead: ["ritesh-pawar", "sumanta-samanta"],
        // "Nandhini Devi, Data Analyst", the one card with no company or move, read as a sample on a Cloud page (client, 22 Dec 2026)
        exclude: ["Nandhini Devi"],
    },
    why: {
        lede: "Admin skills, upgraded for the cloud. The program takes traditional admin skills into cloud-first infrastructure engineering, with 150+ hours of live classes and 10+ guided projects.",
        why: [
            { Icon: Briefcase, title: "Live, mentor-led classes", body: "150+ hours of live online classes, or a hybrid mode with face-to-face interaction." },
            { Icon: Rocket, title: "10+ guided projects", body: "Four are capstones from the system administration domain, from cloud server hardening to monitoring, alerts and automated remediation." },
            { Icon: Layers, title: "AWS, Azure and Google Cloud", body: "Hands-on AWS up to Solutions Architect level, an optional Azure module and a first look at Google Cloud." },
            { Icon: Users, title: "1:1 mentor support", body: "Mentors who bring real-world Cloud and DevOps experience, with 1:1 doubt sessions. A mentor is assigned to you, reachable 24/7 on the Learnbay app, with help typically within 10-15 minutes." },
            { Icon: Cpu, title: "Six weeks for sysadmins", body: "A module on OS hardening, Terraform, backup and DR, containers and monitoring." },
            { Icon: Award, title: "Certificates you earn", body: "Microsoft and AWS certifications, and a Learnbay certificate." },
        ],
        who: [
            { Icon: Cpu, title: "System and Linux administrators", body: "Working system administrators with 1+ years of experience. You keep servers running, and that is the foundation." },
            { Icon: Code2, title: "Those moving to infrastructure as code", body: "You want servers built from code, and failures fixed automatically." },
            { Icon: Cloud, title: "Aspiring cloud professionals", body: "You want to move from System Administrator to Cloud & DevOps Professional." },
        ],
        yes: ["You are a working system administrator with 1+ years of experience", "You want to move beyond server management", "You want to learn live, online or in hybrid mode", "You want hands-on projects, not just a certificate"],
        no: ["You are a fresher, a fresh graduate or a student", "You cannot give 5 months to live classes", "You only want recorded videos"],
        fitTitle: "Is this Cloud & DevOps course right for you?",
    },
    roadmap: {
        skills: ["Linux & Cloud", "Python", "AWS Architecture", "DevOps Automation", "MLOps", "Cloud SysAdmin"],
        icons: [Cloud, Code2, Layers, Wrench, BrainCircuit, Cpu],
        from: "System Administrator",
        goal: "Cloud & DevOps Professional",
        duration: "5 months",
    },
};
