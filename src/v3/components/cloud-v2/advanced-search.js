/**
 * Search wording for the Advanced Cloud & DevOps Program, the general program for working professionals (client, 22 Dec 2026:
 * "This is a Generic program ... Competitor Analysis and improvements, SEO, AEO, AIO, GEO").
 * - Search Console: the general searches ("cloud and devops course", "devops and cloud computing course") already land on the
 *   Cloud Computing and DevOps Certification Program, so this page takes the searches that say "advanced" ("advanced devops
 *   course", "advanced cloud computing course", "advanced devops training"), multicloud, and "for working professionals".
 * - The live FAQ named this page "the Cloud Computing and DevOps Certification Program", the other page's name; it now
 *   names this program.
 * - The courses that rank (Intellipaat with IIT Guwahati and IIT Roorkee, Simplilearn with IITM Pravartak, upGrad with IIIT
 *   Bangalore, Henry Harvin, PW Skills, CloudThat, GUVI) answer who it is for, non-tech learners, multicloud, doing it with
 *   a job, and job roles; this page now answers those too.
 * Every fact here is from the program's 2027 brochure (Advanced_Cloud_DevOps_Brochure_2027.pdf) or already on the page.
 */
const TITLE = "Advanced Cloud & DevOps Course: AWS, Azure, GCP - Learnbay";
const DESCRIPTION = "Advanced cloud and DevOps course for working professionals: 190+ live hours in 5 months on AWS, Azure, GCP, Kubernetes, Terraform and multicloud. Enrol now!";
const NAME = "Advanced Cloud & DevOps Program";
/** job titles learners aim for, as on the role pages' "What jobs can I apply for" answer */
const JOBS = ["Cloud Engineer", "DevOps Engineer", "Cloud Operations Engineer", "Build and Release Engineer"];
const ADD = {
    "course-related": [
        {
            q: "What is the Advanced Cloud & DevOps Program?",
            a: "Learnbay's Advanced Cloud & DevOps Program is a 5-month live program for working professionals with 1+ years of experience. In 190+ hours of live classes across 7 modules, it takes you from Linux and Python basics to AWS at Solutions Architect level, DevOps with CI/CD, Docker, Kubernetes and Terraform, and multicloud architecture across AWS, Azure and GCP. Microsoft Azure is an optional module, and you earn a Microsoft-verified certification in Cloud and DevOps.",
        },
        {
            q: "What makes this an advanced cloud and DevOps course?",
            a: "It goes past cloud basics. After Linux, Python and AWS Cloud Practitioner, you design on AWS at Solutions Architect level, with high availability, disaster recovery and serverless. You then run DevOps end to end, with CI/CD, containers, Kubernetes, Infrastructure as Code and monitoring, and finish with multicloud strategy and architecture. Along the way you do 50+ hours of industrial projects and 12+ hours of capstone projects.",
        },
        {
            q: "Can non-tech professionals learn cloud and DevOps in this program?",
            a: "Yes. The program is for tech and non-tech professionals with 1+ years of work experience, including people in operations, delivery, analytics, product and business roles. It teaches programming from scratch, starting with Linux basics and Python programming essentials, before any cloud platform.",
        },
        {
            q: "Does the course cover multicloud on AWS, Azure and GCP?",
            a: "Yes. Module 7, Multicloud Strategy and Architecture (30 hours), runs one application across AWS, Azure and GCP with no lock-in to a single vendor. It covers cross-cloud VPNs, service mesh with Istio and Linkerd, unified identity and policy-as-code, Terraform, Pulumi and Crossplane, FinOps and multicloud disaster recovery. Its project deploys the same application on AWS and Azure, with cross-cloud routing and DNS-based failover.",
        },
        {
            q: "Can I do this course with a full-time job?",
            a: "Yes. It is built for working professionals: 100% live, instructor-led classes in weekday and weekend batches, unlimited 1:1 doubt-clearing sessions with experts, and 5 months to finish.",
        },
    ],
    "job-assistance": [
        {
            q: "What jobs can I apply for after this course?",
            a: `Roles learners aim for include ${JOBS.slice(0, -1).join(", ")} and ${JOBS.at(-1)}, or you can bring cloud and DevOps skills into the role you already have. Dedicated placement support includes direct job referrals, 5 mock interviews, an AI-optimised resume and interview calls from partner companies.`,
        },
    ],
};
/** this page's name in the live FAQ, which was the Certification Program's */
const rename = (s) => s
    .replace(/\b([Tt])he (?:Advanced )?Cloud Computing and DevOps Certification Program/g, (_, t) => `${t}he ${NAME}`)
    .replace(/The DevOps & Cloud Computing course fee/g, `The ${NAME} fee`);
/** the Advanced program's data with its search title, description, course name and FAQ */
export function withAdvancedSearch(d) {
    return {
        ...d,
        meta: {
            ...d.meta,
            title: TITLE,
            description: DESCRIPTION,
            ogTitle: TITLE,
            ogDescription: DESCRIPTION,
            keywords: "advanced cloud and devops course, advanced devops course, advanced cloud computing course, advanced devops training, multicloud course, cloud and devops course for working professionals",
        },
        faq: {
            ...d.faq,
            groups: d.faq.groups.map((g) => ({
                ...g,
                items: [...g.items.map((it) => ({ ...it, q: rename(it.q), a: rename(it.a) })), ...(ADD[g.id] ?? [])],
            })),
        },
        jsonLd: { ...d.jsonLd, name: NAME, alternateName: ["Advanced Cloud and DevOps Course", "Advanced Cloud Computing and DevOps Program"] },
    };
}
