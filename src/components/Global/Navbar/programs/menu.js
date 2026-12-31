/**
 * Programs mega menu. Groups, order, descriptions and the course finder follow the client's Learnbay_Mega_Menu.html
 * (31 Dec 2026: "just for the content and the arrangement", in the site's own design; the Master's Degree is left out on
 * request). Names, lengths and entry levels are the program pages' own, which are newer than the file. The programs with a
 * new page on this branch open it at its final link (client's redirect plan, 31 Dec 2026); the others open the link they keep on learnbay.co.
 */
const AI = "/artificial-intelligence/";
const DS = "/datascience/";
const CLOUD = "/cloud-and-devops/";
const role = (id, title, slug) => ({
    id, title, line: "5 months, 1+ years", href: `${CLOUD}cloud-computing-and-devops-for-${slug}`,
});
export const menuCategories = [
    {
        id: "tech", label: "AI for Tech Professionals", blurb: "Developers, IT and RPA teams", icon: "code",
        groups: [
            {
                label: "Flagship",
                items: [
                    { id: "fde", title: "Forward Deployed Engineer (FDE)", about: "Build and ship AI for real clients", line: "32 weeks, 3+ years in software", tag: "Popular", href: `${AI}forward-deployed-engineer-course` },
                    { id: "fde-switch", title: "FDE Career Transition Program", about: "From any tech role to FDE", line: "10 months, new to coding", tag: "New", href: `${AI}forward-deployed-engineer-course-fde-career-transition` },
                ],
            },
            {
                label: "Core programs",
                items: [
                    { id: "ai-eng", title: "AI Engineering with GenAI & Agentic AI", about: "System design, DSA and three career tracks", line: "32 weeks, 1+ years in tech", href: "/ai-engineering-master-program" },
                    { id: "genai", title: "GenAI and Agentic AI Master Program", about: "Build AI apps and agents for your own industry", line: "28 weeks, Python taught, no DSA", tag: "New syllabus", href: "/genai-and-agentic-ai-master-program" },
                ],
            },
        ],
    },
    {
        id: "data", label: "Data & Analytics", blurb: "Analysts and switchers", icon: "chart",
        groups: [
            {
                label: "Start here",
                items: [{ id: "analytics", title: "Data & Business Analytics with GenAI", about: "Excel, SQL, Power BI, Python and business analysis", line: "28 weeks, any background", tag: "Beginner friendly", href: `${AI}generative-ai-analytics-course` }],
            },
            {
                label: "Already in data",
                items: [{ id: "data-pro", title: "AI for Data Professionals", about: "Use GenAI and AI agents in your data work", line: "32 weeks, Python and SQL", tag: "New", href: `${DS}advance-data-science-certification-courses` }],
            },
            {
                label: "Go deeper",
                items: [{ id: "ds", title: "Advanced Data Science & GenAI Master", about: "Machine learning, GenAI and agents, full length", line: "44 weeks, coding taught", href: `${DS}data-science-and-ai-master-certification-program` }],
            },
        ],
    },
    {
        id: "business", label: "AI for Managers & Non\u2011Tech", blurb: "No coding needed", icon: "briefcase",
        groups: [
            {
                label: "For any business role",
                items: [{ id: "practitioner", title: "AI Practitioner Master Certification", about: "Build chatbots, agents, voice agents and a full website", line: "24 weeks, six career tracks", href: `${AI}applied-ai-practitioner-program` }],
            },
            {
                label: "For leaders",
                items: [{ id: "managers", title: "AI for Managers & Leaders", about: "AI strategy, compliance and a pilot plan", line: "16 weeks, 5+ years", href: "/genai-agentic-ai-managers-leaders" }],
            },
            {
                label: "AI for business professionals", note: "5 programs, 16 weeks each", roles: true,
                items: [
                    { id: "hr", title: "HR Professionals", about: "HR helpdesk and fair shortlisting", line: "16 weeks", href: "/ai-course-for-hr-professionals" },
                    { id: "marketing", title: "Marketing Professionals", about: "Campaign visuals and ad copy", line: "16 weeks", href: "/ai-course-for-marketing-professionals" },
                    { id: "finance", title: "Banking and Finance", about: "Loan policy and underwriter support", line: "16 weeks", href: "/ai-course-for-bfsi-professionals" },
                    { id: "operations", title: "Manufacturing & Supply Chain", about: "SOP assistant and purchase requests", line: "16 weeks", href: "/ai-course-for-manufacturing-and-supply-chain" },
                    { id: "healthcare", title: "Healthcare Professionals", about: "Patient services and appointments", line: "16 weeks", href: "/ai-course-for-healthcare-professionals" },
                ],
            },
        ],
    },
    {
        id: "cloud", label: "Cloud, DevOps & Security", blurb: "IT, QA and security teams", icon: "cloud",
        groups: [
            {
                label: "Main program",
                items: [{ id: "cloud", title: "AI-Powered Cloud & DevOps Master Program", about: "Cloud, DevOps and AI in one program", line: "9 months, 1+ years in IT", tag: "Popular", href: `${CLOUD}ai-powered-cloud-devops-masters-certification` }],
            },
            {
                label: "Cloud & DevOps for IT professionals", roles: true,
                items: [
                    role("sysadmin", "System Administrators", "system-administrators"),
                    role("network", "Network Professionals", "network-professionals"),
                    role("qa", "QA & Test Engineers", "qa-and-software-test-engineers"),
                    role("support", "IT Support & Operations", "it-support-and-it-operations"),
                    role("dba", "Database Administrators", "database-administrators"),
                ],
            },
            {
                label: "Specialise",
                // the file's badge is "Join waitlist"; the page takes applications, so it is not used
                items: [{ id: "security", title: "AI Security & Governance", about: "Two tracks: Security, or Governance", line: "24 weeks, IT, risk and compliance", tag: "New", href: "/ai-security-and-governance-course" }],
            },
        ],
    },
];
/** The course finder: where you work, then your experience */
export const finderWork = [
    { id: "software", label: "Software" },
    { id: "cloud", label: "Cloud & IT" },
    { id: "data", label: "Data" },
    { id: "business", label: "Business" },
    { id: "systems", label: "Business systems & RPA" },
];
export const finderYears = ["Under 1 year", "1 to 3", "3 to 5", "5+"];
/** these have one answer, whatever the experience */
export const oneStep = (work) => work === "cloud" || work === "systems";
/** the file's table, by experience: under 1, 1 to 3, 3 to 5, 5+ */
const table = {
    software: ["fde-switch", "ai-eng", "fde", "fde"],
    data: ["analytics", "ds", "data-pro", "data-pro"],
    business: ["analytics", "practitioner", "practitioner", "managers"],
    systems: ["genai", "genai", "genai", "genai"],
};
export const homeOf = { software: "tech", cloud: "cloud", data: "data", business: "business", systems: "tech" };
export function findCourse(work, years) {
    if (work === "cloud")
        return { category: "cloud" };
    if (years === null && !oneStep(work))
        return null;
    const id = table[work][years ?? 0];
    for (const c of menuCategories) {
        const program = c.groups.flatMap((g) => g.items).find((p) => p.id === id);
        if (program)
            return { category: c.id, program };
    }
    return null;
}
