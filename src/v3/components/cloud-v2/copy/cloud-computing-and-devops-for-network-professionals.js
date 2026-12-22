import { Award, BrainCircuit, Briefcase, Cloud, Code2, Layers, LockKeyhole, Network, Rocket, Route, ScanEye, Shield, Users, Wrench } from "@/v3/components/icons";
import { roleTools, roleWay } from "../brochure";
import { CORE_PROJECTS, networkCapstones } from "../capstones-data";
import { roleGuides } from "../guide-links";
/**
 * Cloud and DevOps Engineering Certification for Network Professionals, V2 copy. Every fact is from this course's own
 * data file (content/programs/cloud-computing-and-devops-for-network-professionals.ts) or the site-wide figures
 * (40,000+ professionals upskilled since 2015, as the 2027 brochures and the Cloud masters page say (client, 22 Dec 2026), and the 129% indicative hike: content/figma-home.ts; 4.7 on Google: content/home.ts):
 * - highlights: 150+ hours of live classes and 10+ guided projects (overview stats);
 * - answer: the syllabus modules (Linux and cloud basics, Python for Cloud and DevOps, AWS Cloud Practitioner to
 *   Solutions Architect, optional Azure, DevOps Mastery, MLOps) and the six-week Network Professionals module (VPC
 *   design, load balancing and DNS, network security, service mesh, network automation with Terraform, multi-cloud
 *   networking). The site has no cloud or DevOps blog guide, so the definitions are plain-language ones and there is
 *   no `more` link;
 * - why: training modes (100% live online or hybrid, with face-to-face interaction), four live capstone projects (FAQ)
 *   and the project list, AWS, Azure and GCP (FAQ), the mentor reachable 24/7 with support within 10-15 minutes (FAQ),
 *   the certificates (hero "IBM, Microsoft and AWS"; certification: IBM Cloud & DevOps, Microsoft, AWS Certifications,
 *   Learnbay course completion), eligibility (1 year of work experience in the IT domain; not for freshers: FAQ), the
 *   overview cards (VPCs, hybrid connectivity, service mesh, zero-trust; architecture walkthroughs and troubleshooting)
 *   and "a career as a Cloud or DevOps Engineer" (FAQ);
 *   NOT used: the overview stat bodies and the capstone hero point, which on this page talk about QA and databases;
 * - roadmap: the syllabus modules shortened (the two AWS modules as one; the optional Azure module left out of the
 *   six), "Today" from the page's audience, "Goal" from the FAQ ("a career as a Cloud or DevOps Engineer"), 5 months
 *   (hero duration);
 * - skill check: the shared AI skill gap test (FDE_LEAD_KIT), so the card does not claim it scores these modules.
 * - 22 Dec 2026 (client: "Yes, update them"): the why, who and yes / no lines, the goal, "why now", tools and "Built Around
 *   You" follow this role's own 2027 brochure (../brochure.ts), wherever it differs from the notes above.
 */
export const networkCopy = {
    image: "network",
    capstones: networkCapstones,
    industry: CORE_PROJECTS,
    highlights: ["40,000+ professionals upskilled since 2015", "129%* average salary hike", "150+ hours of live classes", "10+ guided projects"],
    answer: {
        tag: "What this course teaches",
        h2: "What Are Cloud Computing and DevOps?",
        lead: "Cloud computing means running servers, storage and networks on platforms such as AWS, Azure and GCP instead of your own hardware. DevOps is how teams build, ship and run software on them, using automation, CI/CD pipelines and monitoring. This course teaches network professionals to design, secure and automate cloud networks. It is DevOps for network engineers, often called NetDevOps: network changes written in Terraform, kept in Git and released through CI/CD.",
        points: [
            { title: "Build on Linux, Python and AWS", body: "Linux and cloud basics, Python for cloud and DevOps, and AWS from Cloud Practitioner to Solutions Architect, with optional Azure." },
            { title: "Automate with DevOps", body: "Version control, CI/CD, containers, orchestration and continuous monitoring, plus MLOps for running ML systems." },
            { title: "Design cloud networks", body: "Six weeks on VPC design, load balancing and DNS, network security, service mesh, Terraform and multi-cloud networking." },
        ],
    },
    now: {
        title: "Network Engineer to Cloud and DevOps: The Network Moved to the Cloud",
        lede: "Your networking knowledge still counts. Where you apply it has changed.",
        stepsHead: "What the network job asks for now",
        steps: [
            ["Hardware", "Routers, switches, firewalls"],
            ["Cloud", "VPCs, subnets, routing"],
            ["Traffic", "Load balancing, DNS, hybrid links"],
            ["Security", "Firewall, WAF, zero trust"],
            ["Automation", "Terraform, CI/CD"],
        ],
        knowHead: "What you know, and what you add",
        know: [
            { Icon: Route, title: "Routing and subnetting", body: "Add VPC design, CIDR planning and route tables on AWS." },
            { Icon: Network, title: "Load balancers", body: "Add ALB, NLB and DNS routing with Route 53." },
            { Icon: Shield, title: "Firewalls and ACLs", body: "Add security groups, NACLs, AWS Network Firewall and WAF." },
            { Icon: LockKeyhole, title: "VPN and WAN links", body: "Add site-to-site VPN, Direct Connect and Transit Gateway." },
            { Icon: ScanEye, title: "Monitoring and troubleshooting", body: "Add VPC Flow Logs and network-level troubleshooting on cloud." },
            { Icon: Code2, title: "Device configuration", body: "Add network automation with Terraform and CI/CD, and Python and Ansible device automation." },
        ],
    },
    way: roleWay("network"),
    tools: roleTools("network"),
    // the career guides row under the fee section, this page's guide first (client, 22 Dec 2026)
    guides: roleGuides("network"),
    // cloud and DevOps learners, as on the Cloud masters page (client, 22 Dec 2026: "Follow what we did earlier"): the 6 real
    // cloud reviews in this page's own order + 2 on mentors and support, and the 2 real DevOps alumni first in the photo strip
    stories: {
        reviews: ["Pihu Mallik", "Kumod", "Ashok Naagar", "Nikhil R", "Jogindra Kumar", "Brunda M", "Shubham Mate", "Atul Kushwaha"],
        lead: ["ritesh-pawar", "sumanta-samanta"],
        // "Nandhini Devi, Data Analyst", the one card with no company or move, read as a sample on a Cloud page (client, 22 Dec 2026)
        exclude: ["Nandhini Devi"],
    },
    why: {
        lede: "Not a generic cloud course. One built for networking. It starts from what you know, with 150+ hours of live classes, 10+ guided projects and a six-week module on cloud networks.",
        why: [
            { Icon: Briefcase, title: "Live, mentor-led classes", body: "150+ hours of live online classes, or a hybrid mode with face-to-face interaction." },
            { Icon: Rocket, title: "10+ guided projects", body: "Four are capstones from the networking domain, from a cloud network foundation to service mesh and zero-trust traffic control." },
            { Icon: Layers, title: "AWS, Azure and Google Cloud", body: "Hands-on AWS up to Solutions Architect level, an optional Azure module and a first look at Google Cloud." },
            { Icon: Users, title: "1:1 mentor support", body: "Mentors who bring real-world Cloud and DevOps experience, with 1:1 doubt sessions. Reach them 24/7 on the Learnbay app or phone, with help within 10-15 minutes." },
            { Icon: Network, title: "Six weeks on cloud networking", body: "A module on VPCs, load balancing, network security, service mesh and network automation." },
            { Icon: Award, title: "Certificates you earn", body: "Microsoft and AWS certifications, and a Learnbay certificate." },
        ],
        who: [
            { Icon: Network, title: "Network engineers and network professionals", body: "Working network engineers and network professionals with 1+ years of experience. You already know how traffic moves." },
            { Icon: Code2, title: "Those moving to cloud networks", body: "You want to design cloud networks and deploy them as code." },
            { Icon: Cloud, title: "Aspiring cloud professionals", body: "You want to move from Network Engineer to Cloud & DevOps Professional." },
        ],
        yes: ["You are a working network professional with 1+ years of experience", "You want to design and automate cloud networks", "You want to learn live, online or in hybrid mode", "You want hands-on projects, not just a certificate"],
        no: ["You are a fresher, a fresh graduate or a student", "You cannot give 5 months to live classes", "You only want recorded videos"],
        fitTitle: "Is this Cloud & DevOps course right for you?",
    },
    roadmap: {
        skills: ["Linux & Cloud", "Python", "AWS Architecture", "DevOps Automation", "MLOps", "Cloud Networking"],
        icons: [Cloud, Code2, Layers, Wrench, BrainCircuit, Network],
        from: "Network Professional",
        goal: "Cloud & DevOps Professional",
        duration: "5 months",
    },
};
