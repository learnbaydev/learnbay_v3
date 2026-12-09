import { ln } from "./blog-interlinks";

/**
 * Interlinking for the Best FDE Courses in Pune blog (client, 4 Dec 2026). Anchors never reuse this blog's keyword
 * ("best forward deployed engineer courses in Pune") and never the Pune FDE city page's exact keyword.
 * Section ids are the slugs of this blog's own H2/H3s (fde-pune-blog.ts); rename a heading and its id here changes too.
 */
export const FDE_PUNE_BLOG_LINKS = [
    {
        section: "punes-fde-job-market-heading-into-2027",
        html: `FDE roles are one part of a wider shift; we track the rest in ${ln("/blogs/impact-of-ai-on-indias-job-market", "how AI is changing India's job market")}.`,
    },
    {
        section: "inside-a-client-engagement-the-four-jobs-of-an-fde",
        html: `The build stage leans heavily on agents, and our ${ln("/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics", "agentic AI frameworks guide")} explains the tooling.`,
    },
    {
        section: "matching-a-pune-fde-program-to-your-current-job",
        html: `Not drawn to client-facing work? Backend developers can consider the ${ln("/artificial-intelligence/sde-master-program-genai-agentic-ai", "SDE Master Program in GenAI and Agentic AI")}, cloud engineers ${ln("/genai-agentic-ai-for-cloud-devops", "GenAI and Agentic AI for Cloud and DevOps")}, and analysts ${ln("/artificial-intelligence/generative-ai-analytics-course", "Data Analytics with Generative AI")}.`,
    },
    {
        section: "fde-pay-in-pune-thin-local-data-clearer-national-bands",
        html: `For pay across other AI roles, see our list of ${ln("/blogs/ai-jobs-in-india", "the highest-paying AI jobs in India")}.`,
    },
    {
        section: "our-scoring-method-for-the-pune-ranking",
        html: `We applied a similar lens to broader programs in our ${ln("/blogs/best-generative-ai-agentic-ai-courses", "review of generative and agentic AI courses")}.`,
    },
    {
        section: "fde-or-something-else-learnbays-program-for-each-role",
        html: `Prefer building AI products to deploying them at a client? Look at the ${ln("/ai-engineering-master-program", "AI Engineering Master Program")} or ${ln("/artificial-intelligence/genai-software-developers", "Generative AI and Agentic AI for Software Developers")}.`,
    },
    {
        section: "five-traps-that-catch-pune-learners-comparing-fde-programs",
        html: `Before paying, compare the module list with the ${ln("/blogs/top-generative-ai-skills-to-get-hired", "GenAI skills hiring teams check for")}.`,
    },
];

const B = (slug) => `/blogs/${slug}`;

export const FDE_PUNE_BLOG_PANEL = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "Guides",
            items: [
                { label: "Best AI Courses in Pune", href: B("best-ai-courses-in-pune") },
                { label: "AI Courses Across India, Compared", href: B("best-ai-courses-in-india-compared") },
                { label: "Picking an AI Course That Has Placement Support", href: B("how-to-choose-best-ai-course-in-india-with-placement") },
                { label: "Generative AI Skills for Practitioners", href: B("top-generative-ai-skills-for-genai-practitioners") },
                { label: "Generative AI Learning Path", href: B("step-by-step-generative-ai-learning-path") },
                { label: "What Is Generative AI?", href: B("generative-ai-complete-guide") },
                { label: "The Next Big Trends in AI", href: B("top-ai-trends") },
                { label: "Tech Skills That Outlast Layoffs", href: B("master-tech-layoffs-survival-skills") },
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
            title: "More in Pune",
            items: [
                { label: "Data Science Course in Pune", href: "/datascience/pune/data-science-course-training-in-pune" },
                { label: "Machine Learning Course in Pune", href: "/datascience/pune/machine-learning-course-training-in-pune" },
                { label: "Cloud Computing Course in Pune", href: "/cloud-and-devops/pune/online-cloud-computing-course-pune" },
            ],
        },
    ],
};
