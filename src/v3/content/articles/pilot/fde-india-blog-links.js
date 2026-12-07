import { ln } from "./blog-interlinks";

/**
 * Interlinking for the Best FDE Courses in India blog (redesign, 4 Dec 2026). Anchors never reuse this blog's
 * keyword ("best forward deployed engineer courses in India"), and the city comparisons and city course pages are
 * linked from the body (the "by city" section), so the panel does not repeat them. Section keys follow the H2/H3
 * ids in fde-india-blog.ts (renamed in the 4 Dec 2026 uniqueness rewrite).
 */
export const FDE_INDIA_BLOG_LINKS = [
    {
        section: "who-is-hiring-forward-deployed-engineers-in-india-and-how-fast",
        html: `For the bigger shift behind these numbers, read ${ln("/blogs/impact-of-ai-on-indias-job-market", "how AI is reshaping India's job market")}.`,
    },
    {
        section: "a-week-in-the-life-of-a-forward-deployed-engineer",
        html: `The build line leans heavily on agents; for the tooling behind them, read our ${ln("/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics", "agentic AI frameworks explainer")}.`,
    },
    {
        section: "fde-programs-in-india-matched-to-your-background",
        html: `If client-facing work is not for you, Learnbay runs build-only tracks. Analysts can take ${ln("/artificial-intelligence/generative-ai-analytics-course", "Data Analytics with Generative AI")}, cloud engineers ${ln("/genai-agentic-ai-for-cloud-devops", "GenAI and Agentic AI for Cloud and DevOps")}, and developers the ${ln("/artificial-intelligence/sde-master-program-genai-agentic-ai", "GenAI and Agentic AI SDE Master Program")}.`,
    },
    {
        section: "forward-deployed-engineer-salary-in-india-what-four-sources-show",
        html: `To see where FDE pay sits against other AI roles, read our list of ${ln("/blogs/ai-jobs-in-india", "the best-paid AI jobs in India")}.`,
    },
    {
        section: "how-we-ranked-these-programs",
        html: `Weighing GenAI courses too? See our ${ln("/blogs/best-generative-ai-agentic-ai-courses", "GenAI and agentic AI course rankings")}.`,
    },
    {
        section: "learnbay-tracks-by-role-where-the-fde-program-fits",
        html: `Would you rather build AI products than deploy them at client sites? Two build-focused options: ${ln("/artificial-intelligence/genai-software-developers", "Generative AI and Agentic AI for Software Developers")}, and the ${ln("/ai-engineering-master-program", "AI Engineering Master Program")}.`,
    },
    {
        section: "five-mistakes-indian-fde-learners-make",
        html: `Before you pay, hold the syllabus up against the ${ln("/blogs/top-generative-ai-skills-to-get-hired", "GenAI skills employers hire for")}.`,
    },
];

const B = (slug) => `/blogs/${slug}`;

export const FDE_INDIA_BLOG_PANEL = {
    type: "linkPanel",
    label: "Keep reading: guides and programs",
    rows: [
        {
            title: "Programs",
            items: [
                { label: "Applied AI Practitioner Program", href: "/artificial-intelligence/applied-ai-practitioner-program" },
                { label: "Generative AI and Agentic AI Program", href: "/genai-agentic-ai-program" },
                { label: "GenAI & Machine Learning for Tech Professionals", href: "/datascience/artificial-intelligence-certification-course" },
            ],
        },
        {
            title: "Guides",
            items: [
                { label: "Generative AI, Explained", href: B("generative-ai-complete-guide") },
                { label: "A Step-by-Step GenAI Learning Path", href: B("step-by-step-generative-ai-learning-path") },
                { label: "GenAI Skills Practitioners Need", href: B("top-generative-ai-skills-for-genai-practitioners") },
                { label: "Picking an AI Course with Placement", href: B("how-to-choose-best-ai-course-in-india-with-placement") },
                { label: "India's AI Courses, Side by Side", href: B("best-ai-courses-in-india-compared") },
                { label: "AI Trends Worth Watching", href: B("top-ai-trends") },
                { label: "Layoff-Proof Tech Skills", href: B("master-tech-layoffs-survival-skills") },
            ],
        },
        {
            title: "AI course comparisons by city",
            items: [
                { label: "Delhi's AI Courses, Compared", href: B("best-ai-courses-in-delhi") },
                { label: "Pune's AI Courses, Compared", href: B("best-ai-courses-in-pune") },
                { label: "Bangalore's AI Courses, Compared", href: B("best-ai-courses-in-bangalore-with-placement-assistance") },
            ],
        },
    ],
};
