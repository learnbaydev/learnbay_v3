import { Award, BarChart3, Briefcase, Cloud, Code2, Cpu, Globe2, Layers, Rocket, Target, Users, Wrench } from "@/v3/components/icons";
import { advancedBoard, advancedCapstones, advancedNow, advancedProjects, advancedTools } from "../advanced-brochure";
import { roleGuides } from "../guide-links";
/**
 * Advanced Cloud & DevOps Program V2 copy. Every fact is from this course's own 2027 brochure
 * (Advanced_Cloud_DevOps_Brochure_2027.pdf; client, 22 Dec 2026: "update content on this page accordingly the brochure"),
 * its live data file (content/programs/advanced-cloud-computing-and-devops-program.ts) or the site-wide figures:
 * - highlights: 40,000+ professionals upskilled (brochure p2), the 129% indicative hike (content/figma-home.ts), 190+ hours
 *   of live classes (p1, p4) and 10+ guided projects (live page; the brochure names 7 real-time ones, 4 guided ones in
 *   module 4 and the capstones);
 * - "What is": the seven modules (p8) with plain-language definitions; the site has no blog guide on what cloud computing
 *   or DevOps is, so there is no `more` link;
 * - Why: p4, p7, p19, p20 and p21, with the hybrid mode and the mentor's reply time from the live page;
 * - who it is for, and the yes / no lines: p5 (six kinds of professional; 1+ years; not for freshers or students);
 * - roadmap: the six modules everyone takes (Azure is optional and left out); "5 months" is the duration (p1);
 * - skill check: the shared AI skill gap test, so the card does not claim it scores these modules.
 * IBM is not on this page (client, 22 Dec 2026), and nor is MLOps, which the brochure does not have.
 */
export const advancedCopy = {
    image: "advanced",
    capstones: advancedCapstones,
    industry: advancedProjects,
    projectBoard: advancedBoard,
    now: advancedNow,
    tools: advancedTools,
    guides: roleGuides("itops"),
    highlights: ["40,000+ professionals upskilled since 2015", "129%* average salary hike", "190+ hours of live classes", "10+ guided projects"],
    answer: {
        tag: "What this course teaches",
        h2: "What Are Cloud Computing and DevOps?",
        lead: "Cloud computing means using servers, storage and databases over the internet, on demand, from providers such as AWS, Azure and GCP. DevOps joins software development and IT operations, so teams release software faster through automation. This course teaches both, from Linux basics to multicloud architecture.",
        points: [
            { title: "Run workloads on AWS", body: "Linux, Python and AWS from Cloud Practitioner to Solutions Architect, with an optional Azure module." },
            { title: "Automate delivery with DevOps", body: "Version control, CI/CD, containers, orchestration, monitoring and Infrastructure as Code." },
            { title: "Go multicloud", body: "One application across AWS, Azure and GCP, with no lock-in to a single vendor." },
        ],
    },
    why: {
        lede: "Because cloud and DevOps skills are proven by what you run, not what you watch. Industry practices are built into every module, so you are ready to lead and innovate in your role.",
        why: [
            { Icon: Briefcase, title: "Live, mentor-led classes", body: "Live online or hybrid classes, in weekday and weekend batches, taught by Cloud and DevOps experts." },
            { Icon: Rocket, title: "Real-world projects", body: "50+ hours of industrial projects and 12+ hours of capstone projects, with dedicated project mentors from the industry." },
            { Icon: Cloud, title: "AWS, Azure and GCP", body: "Manage, deploy and scale cloud applications, and make informed decisions on scalability, cost and reliability." },
            { Icon: Users, title: "1:1 mentor support", body: "Unlimited 1:1 doubt sessions with experts, and a mentor on the Learnbay app with replies in 10-15 minutes." },
            { Icon: Target, title: "Placement support", body: "Direct referrals to hiring companies, 5 mock interviews and an AI-optimised resume, until you are placed." },
            { Icon: Award, title: "Microsoft-verified certification", body: "A certification in Cloud and DevOps, plus preparation for the AWS and Azure Solutions Architect exams." },
        ],
        who: [
            { Icon: Code2, title: "Tech roles", body: "Add cloud, automation and DevOps to the work you already do." },
            { Icon: Cpu, title: "Operations", body: "Run systems on cloud, and automate the routine work." },
            { Icon: Rocket, title: "Delivery", body: "Ship changes faster, with pipelines you understand." },
            { Icon: BarChart3, title: "Analytics", body: "Work with data platforms that run on cloud." },
            { Icon: Layers, title: "Product", body: "Know what cloud makes possible, and what it costs." },
            { Icon: Briefcase, title: "Business", body: "Make informed calls on scale, cost and reliability." },
        ],
        yes: ["You have 1+ years of work experience", "You work in a tech or a non-tech role", "You want hands-on work with AWS, Azure and GCP", "You want to learn live, around a full-time job"],
        no: ["You are a fresher, a fresh graduate or a student", "You cannot give 5 months to live classes", "You only want recorded videos"],
        fitTitle: "Is this advanced cloud and DevOps course right for you?",
    },
    // this page's own 8 real reviews (client, 15 Dec 2026): the three cloud learners who speak of the course and the job, then
    // five from its own set; the one that praised "the IBM certification" is out, and no review here speaks of GenAI modules
    stories: {
        reviews: ["Brunda M", "Nikhil R", "Pihu Mallik", "Ranvijay Kaur", "Aditi Bishnoi", "Sam Deva Prasanth A", "Zeeshan Mohiyuddin", "Shubham Mate"],
        lead: ["ritesh-pawar", "sumanta-samanta"],
        exclude: ["Nandhini Devi"],
    },
    roadmap: {
        skills: ["Linux & Cloud", "Python", "AWS Cloud", "AWS Architecture", "DevOps", "Multicloud"],
        icons: [Cloud, Code2, Cpu, Layers, Wrench, Globe2],
        from: "Working Professional",
        goal: "Cloud & DevOps Professional",
        duration: "5 months",
    },
};
