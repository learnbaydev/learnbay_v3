import { ln } from "./blog-interlinks";

/**
 * Interlinking for the Best FDE Courses in Bangalore blog (client, 3 Dec 2026). Anchors never reuse this blog's
 * keyword ("best forward deployed engineer courses in Bangalore").
 */
export const FDE_BLOG_LINKS = [
    {
        section: "why-bangalore-is-hiring-forward-deployed-engineers-in-2027",
        html: `For the wider picture, see ${ln("/blogs/impact-of-ai-on-indias-job-market", "how AI is changing India's job market")}.`,
    },
    {
        section: "what-a-forward-deployed-engineer-actually-does",
        html: `Much of the build side is agent work: our guide to ${ln("/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics", "agentic AI frameworks and use cases")} covers the tools.`,
    },
    {
        section: "best-fde-programs-in-bangalore-by-background",
        html: `Not sure the client-facing side is for you? Backend developers can look at the ${ln("/artificial-intelligence/sde-master-program-genai-agentic-ai", "SDE Master Program in GenAI and Agentic AI")}, cloud engineers at ${ln("/genai-agentic-ai-for-cloud-devops", "GenAI and Agentic AI for Cloud and DevOps")}, and data and analytics professionals at ${ln("/artificial-intelligence/generative-ai-analytics-course", "Data Analytics with Generative AI")}.`,
    },
    {
        section: "forward-deployed-engineer-salaries-what-the-2026-data-shows",
        html: `For how FDE pay compares with other AI roles, see the ${ln("/blogs/ai-jobs-in-india", "high-value AI jobs in India")}.`,
    },
    {
        section: "how-this-comparison-was-built",
        html: `For the GenAI side of the market, see our ${ln("/blogs/best-generative-ai-agentic-ai-courses", "review of generative AI and agentic AI courses")}.`,
    },
    {
        section: "which-learnbay-program-fits-your-role",
        html: `Want to build AI products rather than deploy them? See the ${ln("/ai-engineering-master-program", "AI Engineering Master Program")} or ${ln("/artificial-intelligence/genai-software-developers", "Generative AI and Agentic AI for Software Developers")}.`,
    },
    {
        section: "five-mistakes-bangalore-fde-learners-keep-making",
        html: `Before you commit, check a syllabus against the ${ln("/blogs/top-generative-ai-skills-to-get-hired", "generative AI skills that get you hired")}.`,
    },
];

const B = (slug) => `/blogs/${slug}`;

export const FDE_BLOG_PANEL = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "Guides",
            items: [
                { label: "Best AI Courses in India, Compared", href: B("best-ai-courses-in-india-compared") },
                { label: "How to Choose an AI Course with Placement", href: B("how-to-choose-best-ai-course-in-india-with-placement") },
                { label: "Generative AI Skills for Practitioners", href: B("top-generative-ai-skills-for-genai-practitioners") },
                { label: "Generative AI Learning Path", href: B("step-by-step-generative-ai-learning-path") },
                { label: "What Is Generative AI?", href: B("generative-ai-complete-guide") },
                { label: "The Next Big Trends in AI", href: B("top-ai-trends") },
                { label: "Skills to Survive Tech Layoffs", href: B("master-tech-layoffs-survival-skills") },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "Generative AI and Agentic AI Program", href: "/genai-agentic-ai-program" },
                { label: "Applied AI Practitioner Program", href: "/artificial-intelligence/applied-ai-practitioner-program" },
                { label: "GenAI & Machine Learning for Tech Professionals", href: "/datascience/artificial-intelligence-certification-course" },
            ],
        },
        {
            title: "More in Bangalore",
            items: [
                { label: "Cloud Computing Course in Bangalore", href: "/cloud-and-devops/bangalore/online-cloud-computing-course-bangalore" },
                { label: "Machine Learning Course in Bangalore", href: "/datascience/bangalore/machine-learning-course-training-in-bangalore" },
            ],
        },
    ],
};
