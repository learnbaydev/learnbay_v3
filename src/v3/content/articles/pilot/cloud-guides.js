import { ln } from "./blog-interlinks";
/* E-E-A-T (client, 22 Dec 2026: "EEAT on all blogs"). Experience: real reviews of Learnbay's Cloud & DevOps programs,
   word for word from content/reviews-real.ts, with the reviewer's name and the platform. Trust: the exam codes were
   checked against the official AWS and Microsoft pages on 22 Dec 2026 (each URL answered 200 and showed its code). */
const REVIEWS = {
    brunda: { quote: "The curriculum is well-structured, practical, and helpful for building industry-relevant skills.", by: "Brunda M, Cloud &amp; DevOps program learner, on Google" },
    kumod: { quote: "The Cloud and DevOps Master program with Generative AI modules has been a very helpful skill upgradation for me.", by: "Kumod, graduate of the AI Powered Cloud and DevOps Engineering Masters Certification Program, on Course Report" },
    nikhil: { quote: "Learnbay delivered on its promise, guiding me smoothly all the way from course completion to final placement support.", by: "Nikhil R, graduate of the AI Powered Cloud and DevOps Engineering Masters Certification Program, on Course Report" },
};
/** the official page of each credential the guides name (checked 22 Dec 2026) */
const CREDENTIALS = {
    clf: { name: "AWS Certified Cloud Practitioner (CLF-C02)", sameAs: "https://aws.amazon.com/certification/certified-cloud-practitioner/" },
    saa: { name: "AWS Certified Solutions Architect - Associate (SAA-C03)", sameAs: "https://aws.amazon.com/certification/certified-solutions-architect-associate/" },
    az104: { name: "Microsoft Certified: Azure Administrator Associate (AZ-104)", sameAs: "https://learn.microsoft.com/en-us/credentials/certifications/azure-administrator/" },
    az305: { name: "Microsoft Certified: Azure Solutions Architect Expert (AZ-305)", sameAs: "https://learn.microsoft.com/en-us/credentials/certifications/azure-solutions-architect/" },
    az700: { name: "Microsoft Certified: Azure Network Engineer Associate (AZ-700)", sameAs: "https://learn.microsoft.com/en-us/credentials/certifications/azure-network-engineer-associate/" },
    ans: { name: "AWS Certified Advanced Networking - Specialty", sameAs: "https://aws.amazon.com/certification/certified-advanced-networking-specialty/" },
};
const PAGE = {
    network: { href: "/cloud-and-devops/cloud-computing-and-devops-for-network-professionals", label: "Cloud & DevOps for Network Professionals" },
    qa: { href: "/cloud-and-devops/cloud-computing-and-devops-for-qa-and-software-test-engineers", label: "Cloud & DevOps for QA and Test Engineers" },
    dba: { href: "/cloud-and-devops/cloud-computing-and-devops-for-database-administrators", label: "Cloud & DevOps for Database Administrators" },
    sysadmin: { href: "/cloud-and-devops/cloud-computing-and-devops-for-system-administrators", label: "Cloud & DevOps for System Administrators" },
    itops: { href: "/cloud-and-devops/cloud-computing-and-devops-for-it-support-and-it-operations", label: "Cloud & DevOps for IT Support and IT Operations" },
};
const GUIDE = {
    network: { href: "/blogs/network-engineer-to-cloud-engineer", label: "Network Engineer to Cloud Engineer" },
    qa: { href: "/blogs/qa-to-devops-engineer", label: "QA to DevOps Engineer" },
    dba: { href: "/blogs/dba-to-cloud-engineer", label: "DBA to Cloud Engineer" },
    sysadmin: { href: "/blogs/sysadmin-to-devops-engineer", label: "Sysadmin to DevOps Engineer" },
    itops: { href: "/blogs/it-support-to-cloud-engineer", label: "IT Support to Cloud Engineer" },
};
const PROGRAMS = {
    masters: { label: "AI-Powered Cloud & DevOps Masters", href: "/cloud-and-devops/ai-powered-cloud-devops-masters-certification" },
    cert: { label: "Cloud Computing & DevOps Certification Program", href: "/cloud-and-devops/cloud-computing-and-devops-certification-program" },
    advanced: { label: "Advanced Cloud Computing & DevOps Program", href: "/cloud-and-devops/advanced-cloud-computing-and-devops-program" },
    aws: { label: "AWS Cloud Computing & DevOps", href: "/cloud-and-devops/aws-cloud-computing-and-devops" },
    genai: { label: "GenAI & Agentic AI for Cloud & DevOps", href: "/genai-agentic-ai-for-cloud-devops" },
};
const CITIES = [
    { label: "Cloud Computing Course in Bangalore", href: "/cloud-and-devops/bangalore/online-cloud-computing-course-bangalore" },
    { label: "Cloud Computing Course in Pune", href: "/cloud-and-devops/pune/online-cloud-computing-course-pune" },
];
const ROLES = ["network", "qa", "dba", "sysadmin", "itops"];
const id = (x) => `#${x}`;
function guide(g) {
    const page = PAGE[g.role];
    const blocks = (b) => [b];
    return {
        slug: g.slug,
        layout: "v2",
        noItemList: true,
        reviewer: false,
        kicker: { label: "Skills & roadmaps", href: "/blogs?topic=skills" },
        leads: {
            program: page.label,
            compared: 1,
            heroTitle: g.heroTitle,
            emiLead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan.",
            // the template asks for the salary & ROI wording; these guides carry no salary form, so it names the career plan
            roi: {
                submit: "Get My Cloud Career Plan",
                intent: "cloud-career-plan",
                formLocation: `blog_cloud_${g.role}_plan`,
                doneBody: "A counsellor will call {phone} on WhatsApp shortly with a cloud career plan for your experience.",
                title: "Get your cloud career plan",
            },
        },
        inserts: [
            // the phone cover after the opening answer
            { at: { after: { type: "p", nth: 0 } }, blocks: [{ type: "mobileCover", src: "", alt: "" }] },
            {
                at: { endOf: g.ids.skills },
                blocks: blocks({ type: "skillGapCta", title: g.skillGap.title, text: g.skillGap.text, cta: "Check Your Skill Gap", formLocation: `blog_cloud_${g.role}_skillgap` }),
            },
            {
                // the lead magnet: the role's 2027 syllabus as a PDF (opens the brochure form)
                at: { endOf: g.ids.step4 },
                blocks: blocks({
                    type: "report",
                    kind: "PDF",
                    title: `${page.label}: the 2027 syllabus`,
                    text: `Every module, the six-week ${g.specialisation} specialisation, the 4 capstones and the certification plan, in one PDF.`,
                    cta: "Download syllabus",
                }),
            },
            {
                at: { before: { heading: g.ids.certs } },
                blocks: blocks({
                    type: "demoCta",
                    lead: "compare",
                    title: g.compare.title,
                    text: g.compare.text,
                    points: ["Your gaps, step by step", "Self-study and course side by side", "Around 15 minutes"],
                    cta: "Compare My Options",
                }),
            },
            { at: { endOf: g.ids.jobs }, blocks: blocks({ type: "demoCta", title: g.demo.title, text: g.demo.text, cta: "Book Live Demo Session" }) },
            {
                at: { endOf: g.ids.howLong },
                blocks: blocks({
                    type: "demoCta",
                    lead: "emi",
                    title: "Planning the fee around your salary?",
                    text: `${page.label} is ₹1,20,000 + 18% GST, and you can pay it in no-cost EMI instalments. A counsellor shares the plan that fits your budget.`,
                    points: ["No Cost EMI", "Every fee item listed", "Quick call"],
                    cta: "Get My EMI Plan",
                }),
            },
            {
                at: { endOf: g.ids.fits },
                blocks: blocks({
                    type: "takeaways",
                    title: "What the course adds to this roadmap",
                    items: [
                        "150+ hours of live classes over 5 months, alongside a full-time job",
                        `A six-week ${g.specialisation} specialisation after the shared Linux, AWS and DevOps terms`,
                        "10+ guided projects and 4 capstones you can show in interviews",
                        "A Microsoft-verified certification, AWS exam preparation, and Azure in the optional module",
                        "5 mock interviews, dedicated placement support and interview calls from partner companies",
                    ],
                }),
            },
            {
                // learners in their own words (E-E-A-T experience), after what the course adds
                at: { endOf: g.ids.fits },
                blocks: [
                    { type: "p", html: "What learners of Learnbay's Cloud &amp; DevOps programs say, quoted word for word from public review sites:" },
                    ...g.reviews.map((k) => ({ type: "quote", html: `&ldquo;${REVIEWS[k].quote}&rdquo;<br>- ${REVIEWS[k].by}` })),
                ],
            },
            {
                at: { endOf: g.ids.certs },
                blocks: blocks({ type: "note", html: "Exam codes last checked against the official AWS and Microsoft certification pages on 22 December 2026. Exam versions change, so confirm the current code on the official page before you book." }),
            },
        ],
        about: g.about.map((name) => ({ "@type": "Occupation", name })),
        mentions: [
            ...g.creds.map((k) => ({ "@type": "EducationalOccupationalCredential", ...CREDENTIALS[k] })),
            // the course page as a WebPage: a bare Course here (name and url only) was flagged invalid, missing description, offers,
            // provider and hasCourseInstance (SEMrush, 23 Dec 2026); the course page itself carries the full Course schema
            { "@type": "WebPage", name: page.label, url: `https://www.learnbay.co${page.href}` },
        ],
        factLinks: g.factLinks,
        jump: [
            { label: "Skills map", href: id(g.ids.skills) },
            { label: "Roadmap", href: id(g.ids.roadmap) },
            { label: "Certifications", href: id(g.ids.certs) },
            { label: "Job titles", href: id(g.ids.jobs) },
        ],
        toc: g.toc,
        disclosure: `Disclosure: Learnbay runs the ${page.label} course this guide links to. The roadmap and certification advice apply whichever way you learn.`,
        links: Object.entries(g.links).map(([section, html]) => ({ section, html })),
        panel: {
            type: "linkPanel",
            label: "More guides and courses",
            rows: [
                { title: "Cloud career guides", items: ROLES.filter((r) => r !== g.role).map((r) => GUIDE[r]) },
                { title: "Cloud & DevOps courses by role", items: ROLES.map((r) => PAGE[r]) },
                { title: "More Cloud & DevOps programs", items: [PROGRAMS.masters, PROGRAMS.cert, PROGRAMS.advanced, PROGRAMS.aws, PROGRAMS.genai] },
                { title: "Cloud courses by city", items: CITIES },
            ],
        },
        finalCta: {},
    };
}
export const CLOUD_GUIDES = Object.fromEntries([
    guide({
        role: "network",
        slug: "network-engineer-to-cloud-engineer",
        ids: {
            why: "can-a-network-engineer-become-a-cloud-engineer",
            skills: "what-do-you-already-know-and-what-do-you-add",
            roadmap: "how-to-become-a-cloud-network-engineer",
            step3: "step-3-devops-for-network-engineers-netdevops",
            step4: "step-4-specialise-in-cloud-networking",
            certs: "which-certifications-should-a-network-engineer-take",
            jobs: "which-job-titles-should-you-target",
            howLong: "how-long-does-it-take",
            mistakes: "common-mistakes-network-engineers-make",
            fits: "how-the-learnbay-course-fits",
        },
        factLinks: {
            "steps, from Linux and Python to cloud network projects": "how-to-become-a-cloud-network-engineer",
            "networking skills you already have, each mapped to its cloud version": "what-do-you-already-know-and-what-do-you-add",
            "job titles network engineers aim for after the switch": "which-job-titles-should-you-target",
        },
        heroTitle: "Want a cloud roadmap for your networking background?",
        skillGap: {
            title: "Where do you stand before you start?",
            text: "Take a 10-minute online skill test, then a counsellor maps your result to the steps in this roadmap.",
        },
        compare: {
            title: "Weighing self-study against a course?",
            text: "A counsellor lays out both paths for a network engineer with your experience: what you can learn alone, what the course adds and how long each takes.",
        },
        demo: {
            title: "See a cloud networking class before you decide",
            text: "Join a live demo class of the Cloud & DevOps course for network professionals and see how VPC design and network automation are taught.",
        },
        specialisation: "cloud networking",
        reviews: ["brunda", "nikhil"],
        about: ["Network Engineer", "Cloud Network Engineer"],
        creds: ["clf", "saa", "az104", "az305", "az700", "ans"],
        toc: {
            "can-a-network-engineer-become-a-cloud-engineer": "Can you switch?",
            "what-do-you-already-know-and-what-do-you-add": "Skills map",
            "how-is-cloud-networking-different-from-traditional-networking": "Cloud vs traditional",
            "how-to-become-a-cloud-network-engineer": "5-step roadmap",
            "which-certifications-should-a-network-engineer-take": "Certifications",
            "which-job-titles-should-you-target": "Job titles",
            "how-long-does-it-take": "How long",
            "common-mistakes-network-engineers-make": "Mistakes to avoid",
            "how-the-learnbay-course-fits": "The Learnbay course",
        },
        links: {
            "can-a-network-engineer-become-a-cloud-engineer": `Coming from servers rather than routers? The ${ln(GUIDE.sysadmin.href, "sysadmin to DevOps roadmap")} covers that path.`,
            "step-3-devops-for-network-engineers-netdevops": `Testers take the same pipeline skills in a different direction; see how in the ${ln(GUIDE.qa.href, "QA to DevOps guide")}.`,
            "which-job-titles-should-you-target": `Support and operations roles sit next to these; the ${ln(GUIDE.itops.href, "IT support to cloud guide")} walks through them.`,
            "common-mistakes-network-engineers-make": `Want AWS and DevOps without a role specialisation? Compare the ${ln(PROGRAMS.aws.href, "AWS Cloud Computing and DevOps course")}.`,
        },
    }),
    guide({
        role: "qa",
        slug: "qa-to-devops-engineer",
        ids: {
            why: "why-move-from-qa-to-devops",
            skills: "skills-map-what-you-do-today-and-what-you-add",
            roadmap: "qa-to-devops-engineer-roadmap",
            step3: "step-3-core-devops-tools",
            step4: "step-4-specialise-in-test-infrastructure",
            certs: "which-certifications-should-testers-take",
            jobs: "which-job-titles-should-you-target",
            howLong: "how-long-does-it-take-to-move-from-qa-to-devops",
            mistakes: "common-mistakes-testers-make",
            fits: "how-the-learnbay-course-fits",
        },
        factLinks: {
            "steps, from Linux and Python to test infrastructure": "qa-to-devops-engineer-roadmap",
            "everyday QA tasks that each gain a DevOps layer": "skills-map-what-you-do-today-and-what-you-add",
            "QA experience Learnbay asks for before you join": "how-the-learnbay-course-fits",
        },
        heroTitle: "Want a DevOps roadmap for your testing background?",
        skillGap: {
            title: "Where do you stand before you start?",
            text: "Take a 10-minute online skill test, then a counsellor maps your result to the steps in this QA to DevOps roadmap.",
        },
        compare: {
            title: "Weighing self-study against a course?",
            text: "A counsellor lays out both paths for a tester with your experience: what you can learn alone, what the course adds and how long each takes.",
        },
        demo: {
            title: "See a test infrastructure class before you decide",
            text: "Join a live demo class of the Cloud & DevOps course for QA and test engineers and see how quality gates and test pipelines are taught.",
        },
        specialisation: "test infrastructure",
        reviews: ["kumod", "brunda"],
        about: ["Software Test Engineer", "DevOps Engineer"],
        creds: ["clf", "saa", "az104", "az305"],
        toc: {
            "why-move-from-qa-to-devops": "Why the move",
            "what-is-the-role-of-qa-in-devops": "QA in DevOps",
            "skills-map-what-you-do-today-and-what-you-add": "Skills map",
            "qa-to-devops-engineer-roadmap": "5-step roadmap",
            "which-certifications-should-testers-take": "Certifications",
            "which-job-titles-should-you-target": "Job titles",
            "how-long-does-it-take-to-move-from-qa-to-devops": "How long",
            "common-mistakes-testers-make": "Mistakes to avoid",
            "how-the-learnbay-course-fits": "The Learnbay course",
        },
        links: {
            "why-move-from-qa-to-devops": `Already run the servers your tests use? The ${ln(GUIDE.sysadmin.href, "sysadmin to DevOps roadmap")} may suit you better.`,
            "step-3-core-devops-tools": `Database changes go through the same pipeline; the ${ln(GUIDE.dba.href, "DBA to cloud guide")} shows how DBAs handle it.`,
            "which-job-titles-should-you-target": `Most of these roles also own monitoring and incidents; the ${ln(GUIDE.itops.href, "IT support to cloud guide")} covers that side.`,
            "common-mistakes-testers-make": `Want AWS and DevOps without a testing specialisation? Compare the ${ln(PROGRAMS.aws.href, "AWS Cloud Computing and DevOps course")}.`,
        },
    }),
    guide({
        role: "dba",
        slug: "dba-to-cloud-engineer",
        ids: {
            why: "why-the-dba-to-cloud-engineer-move-makes-sense",
            skills: "skills-map-what-you-do-today-and-what-you-add",
            roadmap: "the-dba-to-cloud-engineer-roadmap-step-by-step",
            step3: "step-3-database-devops",
            step4: "step-4-specialise-in-cloud-databases",
            certs: "which-certifications-should-a-cloud-dba-take",
            jobs: "which-job-titles-should-you-target",
            howLong: "how-long-does-it-take-to-move-from-dba-to-cloud",
            mistakes: "common-mistakes-in-a-dba-career-switch-to-devops",
            fits: "how-the-learnbay-course-fits",
        },
        factLinks: {
            "steps, from Linux and Python to database projects": "the-dba-to-cloud-engineer-roadmap-step-by-step",
            "DBA skills that carry into the cloud, each with what you add": "skills-map-what-you-do-today-and-what-you-add",
            "projects that prove you can do the cloud DBA job": "step-5-build-projects-that-prove-it",
        },
        heroTitle: "Want a cloud roadmap for your DBA background?",
        skillGap: {
            title: "Where do you stand before you start?",
            text: "Take a 10-minute online skill test, then a counsellor maps your result to the steps in this DBA to cloud roadmap.",
        },
        compare: {
            title: "Weighing self-study against a course?",
            text: "A counsellor lays out both paths for a DBA with your experience: what you can learn alone, what the course adds and how long each takes.",
        },
        demo: {
            title: "See a cloud database class before you decide",
            text: "Join a live demo class of the Cloud & DevOps course for database administrators and see how RDS, Aurora and database DevOps are taught.",
        },
        specialisation: "cloud database",
        reviews: ["nikhil", "kumod"],
        about: ["Database Administrator", "Cloud Database Engineer"],
        creds: ["clf", "saa", "az104", "az305"],
        toc: {
            "why-the-dba-to-cloud-engineer-move-makes-sense": "Why the move",
            "what-does-a-cloud-dba-do": "What a cloud DBA does",
            "skills-map-what-you-do-today-and-what-you-add": "Skills map",
            "the-dba-to-cloud-engineer-roadmap-step-by-step": "5-step roadmap",
            "which-certifications-should-a-cloud-dba-take": "Certifications",
            "which-job-titles-should-you-target": "Job titles",
            "how-long-does-it-take-to-move-from-dba-to-cloud": "How long",
            "common-mistakes-in-a-dba-career-switch-to-devops": "Mistakes to avoid",
            "how-the-learnbay-course-fits": "The Learnbay course",
        },
        links: {
            "why-the-dba-to-cloud-engineer-move-makes-sense": `Run the servers as well as the databases? The ${ln(GUIDE.sysadmin.href, "sysadmin to DevOps roadmap")} covers the server side.`,
            "step-3-database-devops": `Testers learn the same pipelines for test suites; see the ${ln(GUIDE.qa.href, "QA to DevOps guide")}.`,
            "which-job-titles-should-you-target": `Reliability work overlaps with cloud operations; the ${ln(GUIDE.itops.href, "IT support to cloud guide")} covers on-call and SRE practices.`,
            "common-mistakes-in-a-dba-career-switch-to-devops": `Want AWS and DevOps without a database specialisation? Compare the ${ln(PROGRAMS.aws.href, "AWS Cloud Computing and DevOps course")}.`,
        },
    }),
    guide({
        role: "sysadmin",
        slug: "sysadmin-to-devops-engineer",
        ids: {
            why: "why-is-the-move-from-sysadmin-to-devops-a-natural-one",
            skills: "which-sysadmin-skills-carry-over-and-what-do-you-add",
            roadmap: "sysadmin-to-devops-roadmap-in-five-steps",
            step3: "step-3-add-the-devops-toolchain",
            step4: "step-4-apply-the-tools-to-sysadmin-work",
            certs: "which-certifications-should-a-sysadmin-take-and-in-what-order",
            jobs: "which-job-titles-should-a-sysadmin-target",
            howLong: "how-long-does-it-take-to-move-from-sysadmin-to-devops",
            mistakes: "common-mistakes-when-switching-from-sysadmin-to-devops",
            fits: "how-learnbays-course-for-system-administrators-fits",
        },
        factLinks: {
            "steps, from shell scripts to sysadmin capstones": "sysadmin-to-devops-roadmap-in-five-steps",
            "everyday sysadmin tasks mapped to cloud skills": "which-sysadmin-skills-carry-over-and-what-do-you-add",
            "job titles that fit a sysadmin background": "which-job-titles-should-a-sysadmin-target",
        },
        heroTitle: "Want a DevOps roadmap for your sysadmin background?",
        skillGap: {
            title: "Where do you stand before you start?",
            text: "Take a 10-minute online skill test, then a counsellor maps your result to the steps in this sysadmin to DevOps roadmap.",
        },
        compare: {
            title: "Weighing self-study against a course?",
            text: "A counsellor lays out both paths for a system administrator with your experience: what you can learn alone, what the course adds and how long each takes.",
        },
        demo: {
            title: "See a cloud system administration class before you decide",
            text: "Join a live demo class of the Cloud & DevOps course for system administrators and see how infrastructure as code and patching pipelines are taught.",
        },
        specialisation: "cloud system administration",
        reviews: ["brunda", "kumod"],
        about: ["System Administrator", "DevOps Engineer"],
        creds: ["clf", "saa", "az104", "az305"],
        toc: {
            "why-is-the-move-from-sysadmin-to-devops-a-natural-one": "Why the move",
            "what-is-the-difference-between-a-system-administrator-and-a-devops-engineer": "Sysadmin vs DevOps",
            "which-sysadmin-skills-carry-over-and-what-do-you-add": "Skills map",
            "sysadmin-to-devops-roadmap-in-five-steps": "5-step roadmap",
            "which-certifications-should-a-sysadmin-take-and-in-what-order": "Certifications",
            "which-job-titles-should-a-sysadmin-target": "Job titles",
            "how-long-does-it-take-to-move-from-sysadmin-to-devops": "How long",
            "common-mistakes-when-switching-from-sysadmin-to-devops": "Mistakes to avoid",
            "how-learnbays-course-for-system-administrators-fits": "The Learnbay course",
        },
        links: {
            "why-is-the-move-from-sysadmin-to-devops-a-natural-one": `Spend more time on tickets than on servers? The ${ln(GUIDE.itops.href, "IT support to cloud guide")} starts one step earlier.`,
            "step-3-add-the-devops-toolchain": `Network engineers learn the same tools for network changes; see the ${ln(GUIDE.network.href, "network engineer to cloud guide")}.`,
            "which-job-titles-should-a-sysadmin-target": `If databases are a big part of your job, the ${ln(GUIDE.dba.href, "DBA to cloud guide")} covers cloud DBA roles.`,
            "common-mistakes-when-switching-from-sysadmin-to-devops": `Want AWS and DevOps without a sysadmin specialisation? Compare the ${ln(PROGRAMS.aws.href, "AWS Cloud Computing and DevOps course")}.`,
        },
    }),
    guide({
        role: "itops",
        slug: "it-support-to-cloud-engineer",
        ids: {
            why: "why-move-from-it-support-to-cloud",
            skills: "cloud-support-engineer-skills-what-you-do-today-and-what-you-add",
            roadmap: "how-to-become-a-cloud-support-engineer-a-5-step-roadmap",
            step3: "step-3-devops-tools",
            step4: "step-4-cloud-operations-and-sre-practices",
            certs: "which-cloud-certification-should-it-professionals-take-first",
            jobs: "which-jobs-can-you-apply-for-with-cloud-support-skills",
            howLong: "how-long-does-it-take-to-move-from-it-support-to-cloud",
            mistakes: "common-mistakes-when-moving-from-it-support-to-cloud",
            fits: "how-the-learnbay-course-fits-this-roadmap",
        },
        factLinks: {
            "steps, from Linux basics to cloud operations projects": "how-to-become-a-cloud-support-engineer-a-5-step-roadmap",
            "support tasks mapped to the cloud skill that extends them": "cloud-support-engineer-skills-what-you-do-today-and-what-you-add",
            "portfolio projects that prove you can run cloud systems": "step-5-projects-that-prove-it",
        },
        heroTitle: "Want a cloud roadmap for your support background?",
        skillGap: {
            title: "Where do you stand before you start?",
            text: "Take a 10-minute online skill test, then a counsellor maps your result to the steps in this IT support to cloud roadmap.",
        },
        compare: {
            title: "Weighing self-study against a course?",
            text: "A counsellor lays out both paths for a support engineer with your experience: what you can learn alone, what the course adds and how long each takes.",
        },
        demo: {
            title: "See a cloud operations class before you decide",
            text: "Join a live demo class of the Cloud & DevOps course for IT support and operations and see how monitoring, incident response and automation are taught.",
        },
        specialisation: "cloud operations",
        reviews: ["nikhil", "brunda"],
        about: ["IT Support Engineer", "Cloud Support Engineer"],
        creds: ["clf", "saa", "az104", "az305"],
        toc: {
            "why-move-from-it-support-to-cloud": "Why the move",
            "what-does-a-cloud-support-engineer-do": "What the role does",
            "cloud-support-engineer-skills-what-you-do-today-and-what-you-add": "Skills map",
            "how-to-become-a-cloud-support-engineer-a-5-step-roadmap": "5-step roadmap",
            "which-cloud-certification-should-it-professionals-take-first": "Certifications",
            "which-jobs-can-you-apply-for-with-cloud-support-skills": "Job titles",
            "how-long-does-it-take-to-move-from-it-support-to-cloud": "How long",
            "common-mistakes-when-moving-from-it-support-to-cloud": "Mistakes to avoid",
            "how-the-learnbay-course-fits-this-roadmap": "The Learnbay course",
        },
        links: {
            "why-move-from-it-support-to-cloud": `Already manage servers day to day? The ${ln(GUIDE.sysadmin.href, "sysadmin to DevOps roadmap")} starts a step further on.`,
            "step-3-devops-tools": `Testers learn the same tools for test pipelines; see the ${ln(GUIDE.qa.href, "QA to DevOps guide")}.`,
            "which-jobs-can-you-apply-for-with-cloud-support-skills": `Handle network tickets most of the day? The ${ln(GUIDE.network.href, "network engineer to cloud guide")} covers cloud network roles.`,
            "common-mistakes-when-moving-from-it-support-to-cloud": `Want AWS and DevOps without an operations specialisation? Compare the ${ln(PROGRAMS.aws.href, "AWS Cloud Computing and DevOps course")}.`,
        },
    }),
].map((c) => [c.slug, c]));
