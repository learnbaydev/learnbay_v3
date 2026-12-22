import { Award, BrainCircuit, Briefcase, Cloud, Code2, GitPullRequest, Headset, Layers, LineChart, MessageSquareText, PhoneCall, Rocket, ScanEye, Search, Users, Wrench, Zap } from "@/v3/components/icons";
import { roleTools, roleWay } from "../brochure";
import { CORE_PROJECTS, itopsCapstones } from "../capstones-data";
import { roleGuides } from "../guide-links";
/**
 * Cloud and DevOps Engineering Certification for IT Support & IT Operations, V2 copy. Every fact is from this course's
 * own data file (content/programs/cloud-computing-and-devops-for-it-support-and-it-operations.ts) or the site-wide
 * figures (40,000+ professionals upskilled since 2015, as the 2027 brochures and the Cloud masters page say (client, 22 Dec 2026), and the 129% indicative hike: content/figma-home.ts; 4.7 on Google: content/home.ts):
 * - highlights: 150+ hours of live classes and 10+ guided projects (overview stats);
 * - answer: the syllabus modules (Linux and cloud basics, Python for Cloud and DevOps, AWS Cloud Practitioner to
 *   Solutions Architect, optional Azure, DevOps Mastery, MLOps) and the six-week IT Support & IT Operations module
 *   (alert handling, incident management, AIOps, change management, automated remediation, SRE runbooks). The site
 *   has no cloud or DevOps blog guide, so the definitions are plain-language ones and there is no `more` link;
 * - why: training modes (100% live online or hybrid, with face-to-face interaction), four capstone projects (FAQ) and
 *   the project list, AWS, Azure and GCP (FAQ), the assigned mentor reachable 24/7 with support within 10-15 minutes
 *   (FAQ), the certificates (hero "IBM, Microsoft and AWS"; certification: IBM Cloud & DevOps, Microsoft, AWS
 *   Certifications, Learnbay course completion), eligibility (1 year of work experience; IT support and IT Ops
 *   engineers "most welcomed"; not for freshers: FAQ), "Move from tickets to cloud operations roles" (overview card);
 * - roadmap: the syllabus modules shortened (the two AWS modules as one; the optional Azure module left out of the
 *   six), "Today" from the audience, "Goal" from "step into Cloud Ops & DevOps roles" and "certified Cloud
 *   Professional" (overview), 5 months (hero duration);
 * - skill check: the shared AI skill gap test (FDE_LEAD_KIT), so the card does not claim it scores these modules.
 * - 22 Dec 2026 (client: "Yes, update them"): the why, who and yes / no lines, the goal, "why now", tools and "Built Around
 *   You" follow this role's own 2027 brochure (../brochure.ts), wherever it differs from the notes above.
 */
export const itopsCopy = {
    image: "itops",
    capstones: itopsCapstones,
    industry: CORE_PROJECTS,
    highlights: ["40,000+ professionals upskilled since 2015", "129%* average salary hike", "150+ hours of live classes", "10+ guided projects"],
    answer: {
        tag: "What this course teaches",
        h2: "What Are Cloud Computing and DevOps?",
        lead: "Cloud computing means running servers, storage and networks on platforms such as AWS, Azure and GCP instead of your own hardware. DevOps is how teams build, ship and run software on them, using automation, CI/CD pipelines and monitoring. This course teaches IT support and operations professionals to run both in production. It works as a cloud support and cloud operations course: monitoring, automation and incident response on top of the troubleshooting you already do.",
        points: [
            { title: "Build on Linux, Python and AWS", body: "Linux and cloud basics, Python for cloud and DevOps, and AWS from Cloud Practitioner to Solutions Architect, with optional Azure." },
            { title: "Automate with DevOps", body: "Version control, CI/CD, containers, orchestration and continuous monitoring, plus MLOps for running ML systems." },
            { title: "Run cloud operations", body: "Six weeks on alert handling, incident management, AIOps, change management, automated remediation and SRE runbooks." },
        ],
    },
    now: {
        title: "IT Support to Cloud Operations: From Tickets to Automation",
        lede: "IT support roles are evolving into Cloud Operations and DevOps roles.",
        stepsHead: "What the support job asks for now",
        steps: [
            ["Support", "Tickets, troubleshooting"],
            ["Cloud Ops", "Monitoring, runbooks"],
            ["Incidents", "Root cause, on-call"],
            ["Automation", "Python, Lambda"],
            ["Reliability", "SLOs, error budgets"],
        ],
        knowHead: "What you do today, and what you add",
        know: [
            { Icon: MessageSquareText, title: "Ticket handling", body: "Add alert handling workflows and incident severity." },
            { Icon: Search, title: "Troubleshooting", body: "Add root cause analysis and event correlation." },
            { Icon: PhoneCall, title: "Escalations", body: "Add on-call readiness and escalation policies." },
            { Icon: GitPullRequest, title: "Change requests", body: "Add ITIL-aligned change workflows and rollbacks." },
            { Icon: Zap, title: "Repeated fixes", body: "Add Python and Lambda-driven automation." },
            { Icon: LineChart, title: "Uptime reports", body: "Add SLIs, SLOs and error budgets." },
        ],
    },
    way: roleWay("itops"),
    tools: roleTools("itops"),
    // the career guides row under the fee section, this page's guide first (client, 22 Dec 2026)
    guides: roleGuides("itops"),
    // cloud and DevOps learners, as on the Cloud masters page (client, 22 Dec 2026: "Follow what we did earlier"): the 6 real
    // cloud reviews in this page's own order + 2 on mentors and support, and the 2 real DevOps alumni first in the photo strip
    stories: {
        reviews: ["Jogindra Kumar", "Ashok Naagar", "Brunda M", "Kumod", "Nikhil R", "Pihu Mallik", "Reshma Shaw", "Shiva Harini"],
        lead: ["ritesh-pawar", "sumanta-samanta"],
        // "Nandhini Devi, Data Analyst", the one card with no company or move, read as a sample on a Cloud page (client, 22 Dec 2026)
        exclude: ["Nandhini Devi"],
    },
    why: {
        lede: "From closing tickets to running operations. This track takes you from ticket-based support to monitoring, automation and incident response, with 150+ hours of live classes and 10+ guided projects.",
        why: [
            { Icon: Briefcase, title: "Live, mentor-led classes", body: "150+ hours of live online classes, or a hybrid mode with face-to-face interaction." },
            { Icon: Rocket, title: "10+ guided projects", body: "Four are capstones from IT support and operations, from a cloud monitoring and alerting system to an SRE-style observability dashboard." },
            { Icon: Layers, title: "AWS, Azure and Google Cloud", body: "Hands-on AWS up to Solutions Architect level, an optional Azure module and a first look at Google Cloud." },
            { Icon: Users, title: "1:1 mentor support", body: "Mentors who bring real-world Cloud and DevOps experience, with 1:1 doubt sessions. A mentor is assigned to you, reachable 24/7 on the Learnbay app, with help within 10-15 minutes." },
            { Icon: Headset, title: "Six weeks on cloud operations", body: "A module on alert handling, incident management, AIOps and SRE practices." },
            { Icon: Award, title: "Certificates you earn", body: "Microsoft and AWS certifications, and a Learnbay certificate." },
        ],
        who: [
            { Icon: Headset, title: "IT support engineers", body: "Working IT support engineers with 1+ years of experience who want to move from tickets to cloud operations." },
            { Icon: ScanEye, title: "IT operations engineers", body: "Working IT operations engineers with 1+ years of experience. You already think like an operator." },
            { Icon: Cloud, title: "Aspiring cloud support and cloud operations engineers", body: "You want to move from IT support and operations to Cloud & DevOps Professional." },
        ],
        yes: ["You are a working IT support or operations engineer with 1+ years of experience", "You want to move from tickets to cloud operations", "You want to learn live, online or in hybrid mode", "You want hands-on projects, not just a certificate"],
        no: ["You are a fresher, a fresh graduate or a student", "You cannot give 5 months to live classes", "You only want recorded videos"],
        fitTitle: "Is this Cloud & DevOps course right for you?",
    },
    roadmap: {
        skills: ["Linux & Cloud", "Python", "AWS Architecture", "DevOps Automation", "MLOps", "Cloud Ops & SRE"],
        icons: [Cloud, Code2, Layers, Wrench, BrainCircuit, ScanEye],
        from: "IT Support / Operations",
        goal: "Cloud & DevOps Professional",
        duration: "5 months",
    },
};
