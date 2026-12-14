import { ln } from "./blog-interlinks";

/**
 * Interlinking for the Best AI Courses in Bangalore blog (client, 3 Dec 2026). Anchors never reuse this blog's
 * keyword ("best AI courses in Bangalore"); the city page keeps its own anchors from bangalore-ai-blog-copy.ts.
 */
export const AI_BLOG_LINKS = [
    {
        section: "why-the-bangalore-ai-job-market-changed-in-2026",
        html: `For the roles behind these numbers, see the ${ln("/blogs/ai-jobs-in-india", "high-value AI jobs in India")}. Also read ${ln("/blogs/impact-of-ai-on-indias-job-market", "how AI is changing India's job market")}.`,
    },
    {
        section: "the-skill-shift-that-broke-old-syllabi",
        html: `To see what hiring managers test for now, read about the ${ln("/blogs/top-generative-ai-skills-to-get-hired", "generative AI skills that get you hired")}. Then see our guide to ${ln("/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics", "agentic AI frameworks and use cases")}.`,
    },
    {
        section: "best-genai-and-agentic-ai-courses-in-bangalore",
        html: `Not tied to Bangalore? Our ${ln("/blogs/best-generative-ai-agentic-ai-courses", "review of generative AI and agentic AI courses")} covers the India-wide options.`,
    },
    {
        section: "which-ai-course-in-bangalore-works-for-software-engineers",
        html: `Want GenAI skills without a full program switch? See ${ln("/artificial-intelligence/genai-software-developers", "Generative AI and Agentic AI for Software Developers")}.`,
    },
    {
        section: "how-this-comparison-was-built",
        html: `For the wider market, see our ${ln("/blogs/best-ai-courses-in-india-compared", "comparison of 50+ AI courses in India")}.`,
    },
    {
        section: "budget-ai-training-institutes-in-bangalore-what-inr-20000-buys",
        html: `Before you pay for any of them, read ${ln("/blogs/how-to-choose-best-ai-course-in-india-with-placement", "how to choose an AI course with placement")}.`,
    },
    {
        section: "which-learnbay-program-fits-your-role",
        html: `Leading a team? See the ${ln("/genai-agentic-ai-managers-leaders", "GenAI and Agentic AI Program for Managers and Leaders")}. Working in cloud or DevOps? See ${ln("/genai-agentic-ai-for-cloud-devops", "GenAI and Agentic AI for Cloud and DevOps")}. Want to deploy AI inside client systems? Compare the ${ln("/blogs/best-forward-deployed-engineer-courses-in-bangalore", "best forward deployed engineer courses in Bangalore")} or see the ${ln("/artificial-intelligence/forward-deployed-engineer-course-in-bangalore", "FDE course in Bangalore")}.`,
    },
    {
        section: "five-mistakes-bangalore-learners-keep-making",
        html: `Before you commit, look at the ${ln("/blogs/agentic-ai-projects-that-get-you-hired", "agentic AI projects that get you hired")}. Then check that the course lets you build them.`,
    },
];

const B = (slug) => `/blogs/${slug}`;

export const AI_BLOG_PANEL = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "City comparisons",
            items: [
                { label: "Best AI Courses in Delhi NCR", href: B("best-ai-courses-in-delhi") },
                { label: "Best AI Courses in Pune", href: B("best-ai-courses-in-pune") },
            ],
        },
        {
            title: "Careers and skills",
            items: [
                { label: "Tech and Non-Tech Careers in Bangalore", href: B("tech-non-tech-careers-bangalore-guide") },
                { label: "Best Domains for Data Science and AI", href: B("best-domains-for-data-science-and-ai") },
                { label: "Generative AI Learning Path", href: B("step-by-step-generative-ai-learning-path") },
                { label: "What Is Generative AI?", href: B("generative-ai-complete-guide") },
                { label: "The Next Big Trends in AI", href: B("top-ai-trends") },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "AI Engineering Master Program", href: "/ai-engineering-master-program" },
                { label: "Generative AI and Agentic AI Program", href: "/genai-agentic-ai-program" },
                { label: "GenAI & Machine Learning for Tech Professionals", href: "/datascience/artificial-intelligence-certification-course" },
                { label: "Data Analytics with Generative AI", href: "/artificial-intelligence/generative-ai-analytics-course" },
            ],
        },
        {
            title: "More in Bangalore",
            items: [
                { label: "Machine Learning Course in Bangalore", href: "/datascience/bangalore/machine-learning-course-training-in-bangalore" },
                { label: "Data Science Course in Bangalore", href: "/datascience/bangalore/data-science-course-training-in-bangalore" },
                { label: "Data Analytics Course in Bangalore", href: "/datascience/bangalore/data-analytics-course-training-in-bangalore" },
                // the Bangalore data analytics comparison (redesigned 4 Dec 2026), so the comparison blogs link to each other
                { label: "Best Data Analytics Courses in Bangalore", href: B("best-data-analytics-course-in-bangalore") },
            ],
        },
    ],
};
