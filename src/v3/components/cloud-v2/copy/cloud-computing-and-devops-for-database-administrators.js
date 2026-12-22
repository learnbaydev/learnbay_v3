import { Award, BrainCircuit, Briefcase, Cloud, CloudUpload, Code2, Database, GitPullRequest, Layers, LockKeyhole, Rocket, Target, TrendingUp, Users, Wrench } from "@/v3/components/icons";
import { roleTools, roleWay } from "../brochure";
import { CORE_PROJECTS, dbaCapstones } from "../capstones-data";
import { roleGuides } from "../guide-links";
/**
 * Cloud and DevOps Engineering Certification for Database Administrators V2 copy. Every fact is from this course's own
 * data file (content/programs/cloud-computing-and-devops-for-database-administrators.ts) or the site-wide figures:
 * - highlights: 40,000+ professionals upskilled (the 2027 brochures and the Cloud masters page; client, 22 Dec 2026) and the 129% indicative hike (content/figma-home.ts); 150+ hours of live classes and
 *   10+ guided projects (the overview stats);
 * - "What is": the syllabus (Linux and cloud basics, Python, AWS Cloud Practitioner to Solutions Architect, DevOps
 *   Mastery, optional Azure, MLOps) and the 6-week DBA track (managed databases, PITR, replication, read replicas vs
 *   Multi-AZ, failover, DMS migrations, performance tuning, Terraform for RDS/Aurora, Git-based schema change control,
 *   database CI/CD) and the FAQ's platforms (AWS, Azure, GCP). The site has no blog guide on cloud computing or DevOps,
 *   so the definitions are plain-language ones and there is no `more` link;
 * - Why: the overview (startup database projects, 1-on-1 coaching from database and cloud mentors, RDS, DynamoDB,
 *   Aurora, Microsoft Certified Cloud Professional), the why items (live online or hybrid), the FAQ (1 year of work
 *   experience, not for freshers, four live capstone projects, mentors 24/7 on the Learnbay app, mock interviews and
 *   resume preparation) and the certificates (IBM Cloud & DevOps, Microsoft, AWS, Learnbay);
 * - roadmap: the syllabus modules shortened to six (Azure is optional and left out); "Database Administrator" is the
 *   audience; "Cloud & DevOps Professional" is the FAQ's "career as a certified Cloud & DevOps professional"; "5 months"
 *   is the duration;
 * - skill check: the shared AI skill gap test, so the card does not claim it scores these modules.
 * - 22 Dec 2026 (client: "Yes, update them"): the why, who and yes / no lines, the goal, "why now", tools and "Built Around
 *   You" follow this role's own 2027 brochure (../brochure.ts), wherever it differs from the notes above.
 */
export const dbaCopy = {
    image: "dba",
    capstones: dbaCapstones,
    industry: CORE_PROJECTS,
    highlights: ["40,000+ professionals upskilled since 2015", "129%* average salary hike", "150+ hours of live classes", "10+ guided projects"],
    answer: {
        tag: "What this course teaches",
        h2: "What Is Cloud and DevOps for Database Administrators?",
        lead: "Cloud computing means using servers, storage and databases over the internet, on demand, from providers such as AWS, Azure and GCP. DevOps joins development and operations, so teams release changes faster through automation. For a DBA, that means managed cloud databases, automated backups and failover, and database changes shipped through CI/CD. This cloud DBA course takes you from the databases you run today to AWS: RDS, Aurora and DynamoDB, DMS migrations, and database DevOps with Terraform, Liquibase and Flyway.",
        points: [
            { title: "Build the cloud and DevOps base", body: "Linux, Python, AWS from Cloud Practitioner to Solutions Architect and DevOps automation, with optional Azure." },
            { title: "Run databases in the cloud", body: "Managed databases, point-in-time recovery, replication, read replicas vs Multi-AZ, failover and DMS migrations." },
            { title: "Database DevOps: bring DevOps to the database", body: "Terraform for RDS and Aurora, Git-based schema change control and database CI/CD patterns." },
        ],
    },
    now: {
        title: "The Database Moved. So Did the DBA's Job.",
        lede: "The fundamentals are the same. The tools are not.",
        stepsHead: "From DBA to cloud: what the job asks for now",
        steps: [
            ["Databases", "Backup, recovery, tuning"],
            ["Cloud", "RDS and managed databases"],
            ["Availability", "Multi-AZ, read replicas"],
            ["Migration", "DMS, live replication"],
            ["Automation", "Terraform, schema CI/CD"],
        ],
        knowHead: "What you know, and what you add",
        know: [
            { Icon: CloudUpload, title: "Backup and recovery", body: "Add point-in-time recovery and snapshot policies." },
            { Icon: Layers, title: "Replication", body: "Add read replicas, Multi-AZ and cross-region copies." },
            { Icon: TrendingUp, title: "Performance tuning", body: "Add Performance Insights, partitioning and caching." },
            { Icon: Database, title: "Database moves", body: "Add DMS, schema conversion and cutover planning." },
            { Icon: LockKeyhole, title: "Access control", body: "Add IAM authentication, encryption, secret rotation." },
            { Icon: GitPullRequest, title: "Schema changes", body: "Add Git-based change control, Liquibase and Flyway." },
        ],
    },
    way: roleWay("dba"),
    tools: roleTools("dba"),
    // the career guides row under the fee section, this page's guide first (client, 22 Dec 2026)
    guides: roleGuides("dba"),
    // cloud and DevOps learners, as on the Cloud masters page (client, 22 Dec 2026: "Follow what we did earlier"): the 6 real
    // cloud reviews in this page's own order + 2 on mentors and support, and the 2 real DevOps alumni first in the photo strip
    stories: {
        reviews: ["Ashok Naagar", "Brunda M", "Kumod", "Jogindra Kumar", "Pihu Mallik", "Nikhil R", "Rahul Sharma", "athreyaahuja"],
        lead: ["ritesh-pawar", "sumanta-samanta"],
        // "Nandhini Devi, Data Analyst", the one card with no company or move, read as a sample on a Cloud page (client, 22 Dec 2026)
        exclude: ["Nandhini Devi"],
    },
    why: {
        lede: "Your DBA skills are the starting point. You do not start from zero: the program takes backup, recovery and performance to the cloud, with 150+ hours of live classes and 10+ guided projects.",
        why: [
            { Icon: Briefcase, title: "Live, mentor-led classes", body: "150+ hours of live instructor-led classes, online or hybrid." },
            { Icon: Rocket, title: "10+ guided projects", body: "Real startup database problems. Four are capstones from the database domain, from backup automation to CI/CD for schema changes." },
            { Icon: Database, title: "A 6-week DBA track", body: "Backups, replication, failover, migrations, performance tuning and DevOps for databases." },
            { Icon: Users, title: "1:1 mentor support", body: "Database and cloud mentors who bring real-world experience, with 1:1 doubt sessions. Reach them 24/7 on the Learnbay app, with help within 10-15 minutes." },
            { Icon: Target, title: "Placement support", body: "Mock interviews, resume preparation and interview calls from 350+ industry partners." },
            { Icon: Award, title: "Certificates you earn", body: "Microsoft and AWS certifications, and a Learnbay certificate." },
        ],
        who: [
            { Icon: Database, title: "Database administrators", body: "Working database administrators with 1+ years of experience. You already protect the data." },
            { Icon: Layers, title: "Those moving databases to cloud", body: "You want to run cloud databases, plan a cutover and ship schema changes through CI/CD." },
            { Icon: Cloud, title: "Aspiring cloud professionals", body: "You want to become a Microsoft-certified Cloud & DevOps Professional, hands-on with RDS, DynamoDB and Aurora." },
        ],
        yes: ["You are a working database administrator with 1+ years of experience", "You manage databases and want to run them in the cloud", "You want live, mentor-led classes", "You want a portfolio, not just a certificate"],
        no: ["You are a fresher, a fresh graduate or a student", "You only want recorded videos", "You want theory without hands-on projects"],
        fitTitle: "Is this cloud and DevOps course for DBAs right for you?",
    },
    roadmap: {
        skills: ["Linux & Cloud", "Python for DevOps", "AWS Architecture", "DevOps Automation", "MLOps", "Cloud Databases"],
        icons: [Cloud, Code2, Layers, Wrench, BrainCircuit, Database],
        from: "Database Administrator",
        goal: "Cloud & DevOps Professional",
        duration: "5 months",
    },
};
