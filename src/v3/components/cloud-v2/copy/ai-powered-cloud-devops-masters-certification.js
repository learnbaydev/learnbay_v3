import { Award, Briefcase, Cloud, Code2, Cpu, Globe2, Headset, Infinity as InfinityIcon, Layers, Network, Rocket, Sparkles, Users, Wrench } from "@/v3/components/icons";

/**
 * AI Powered Cloud and DevOps Engineering Masters Certification Program V2 copy. Every fact is from this program's own
 * data file (content/programs/ai-powered-cloud-devops-masters-certification.ts) or the site-wide figures:
 * - highlights: 35,000+ learners and the 129% indicative hike (content/figma-home.ts); 250+ hours of live classes and
 *   40+ guided projects (the overview stats);
 * - "What is": the syllabus (Linux, Python, AWS Cloud Practitioner to Solutions Architect, Azure, cloud system design,
 *   DevOps Mastery, DevSecOps with zero trust, Multicloud, MLOps, GenAI for Cloud & DevOps with AI-powered monitoring,
 *   incident resolution and cost optimisation). The site has no blog guide on cloud computing or DevOps, so the
 *   definitions are plain-language ones and there is no `more` link;
 * - Why: the overview (3-year flexible subscription, 1-on-1 support), the hero (startup-driven GenAI & agentic AI
 *   projects, AI Co-Lab and BYOP), the electives A-E (network, system admin, IT support and operations, database, QA),
 *   the FAQ (1 year of work experience, not for freshers, flexible instructor-led sessions, mentor replies in 10-15
 *   minutes, the 3-year flexi pass for eligible learners, AWS and Azure exam vouchers in the fee, IBM, AWS, Microsoft
 *   and AI Co-Lab startup certificates) and the overview's specialisation cards;
 * - roadmap: the eleven modules shortened to six; "IT Professional" is the eligibility (1 year of work experience);
 *   "Cloud & DevOps Professional" is the FAQ's "certified DevOps and cloud professional"; "8 months" is the duration
 *   (hero facts and FAQ; some home cards say 9 months, but this program's data says 8);
 * - skill check: the shared AI skill gap test, so the card does not claim it scores these modules.
 */
export const mastersCopy = {
    image: "masters",
    highlights: ["35,000+ learners since 2015", "129%* average salary hike", "250+ hours of live classes", "40+ guided projects"],
    answer: {
        tag: "What this program teaches",
        h2: "What Is AI-Powered Cloud and DevOps Engineering?",
        lead: "Cloud computing means using servers, storage and databases over the internet, on demand, from providers such as AWS and Azure. DevOps joins development and operations, so teams release software faster through automation. AI-powered cloud and DevOps adds generative AI and MLOps to that work, for monitoring, incident response and cost control.",
        points: [
            { title: "Architect on AWS and Azure", body: "Linux, Python, AWS from Cloud Practitioner to Solutions Architect, Azure, and cloud system design." },
            { title: "Automate and secure delivery", body: "CI/CD, containers and orchestration, then DevSecOps, zero trust and multicloud operations." },
            { title: "Bring AI into operations", body: "MLOps on Kubernetes and GenAI for DevOps workflows, monitoring, incident resolution and cost planning." },
        ],
    },
    why: {
        lede: "Because cloud and DevOps skills are proven by what you run, not what you watch. This program pairs 250+ hours of live classes with 40+ guided projects, and you build with startups in the AI Co-Lab.",
        why: [
            { Icon: Briefcase, title: "Live, mentor-led classes", body: "250+ hours of live online or hybrid classes, in flexible instructor-led sessions." },
            { Icon: Rocket, title: "40+ guided projects", body: "Startup-driven GenAI and agentic AI projects in the AI Co-Lab, plus your own project (BYOP)." },
            { Icon: Layers, title: "Role-based electives", body: "Tracks for network, system admin, IT support and operations, database and QA professionals." },
            { Icon: Users, title: "1:1 mentor support", body: "A mentor assigned to you, reachable on the Learnbay app, with replies in 10-15 minutes." },
            { Icon: InfinityIcon, title: "3-year Flexi Pass", body: "Unlimited access for 3 years, and 3 years of placement support for eligible learners." },
            { Icon: Award, title: "IBM, Microsoft and AWS", body: "IBM, Microsoft, AWS and AI Co-Lab startup certificates; AWS and Azure exam vouchers are in the fee." },
        ],
        who: [
            { Icon: Cpu, title: "System administrators", body: "Sysadmins who now run cloud platforms and want to grow into DevOps with automation." },
            { Icon: Headset, title: "IT support and operations", body: "Support engineers moving from tickets to monitoring, automation and incident response." },
            { Icon: Network, title: "Network, database and QA", body: "IT specialists with 1+ year of experience, each with an elective built for their role." },
        ],
        yes: ["You have 1+ year of work experience in IT", "You want to bring AI into cloud and DevOps work", "You want flexible live classes around your job", "You want a portfolio, not just a certificate"],
        no: ["You are a fresher with no work experience", "You only want recorded videos", "You want theory without hands-on projects"],
        fitTitle: "Is this AI-powered cloud and DevOps course right for you?",
    },
    roadmap: {
        skills: ["Linux & Python", "AWS & Azure", "System Design", "DevOps & DevSecOps", "Multicloud", "MLOps & GenAI"],
        icons: [Code2, Cloud, Layers, Wrench, Globe2, Sparkles],
        from: "IT Professional",
        goal: "Cloud & DevOps Professional",
        duration: "8 months",
    },
    skillCheck: {
        title: "Check what you need to upskill in to become a cloud and DevOps professional, based on your background.",
        lede: "A 10-minute online AI skill gap test that shows how AI-ready you are, based on your background.",
        points: ["Takes 10 minutes, online", "Shows how AI-ready you are", "Opens right after you submit"],
        panelTitle: "Check Your AI Skill Gap",
        panelLede: "A 10-minute online AI skill gap test that shows how AI-ready you are, based on your background.",
    },
};
