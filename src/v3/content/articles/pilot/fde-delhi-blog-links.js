import { ln } from "./blog-interlinks";
/**
 * Interlinking for the Best FDE Courses in Delhi blog (client, 4 Dec 2026). Anchors never reuse this blog's keyword
 * ("best forward deployed engineer courses in Delhi") and are worded for this blog only. Section ids are the slugs of the headings in fde-delhi-blog.ts;
 * addInterlinks throws at build time if one goes missing.
 */
export const FDE_DELHI_BLOG_LINKS = [
    {
        section: "delhi-ncrs-fde-job-market-in-2027-demand-employers-and-openings",
        html: `What these numbers mean for the wider workforce is covered in ${ln("/blogs/impact-of-ai-on-indias-job-market", "our analysis of AI's effect on Indian jobs")}.`,
    },
    {
        section: "inside-an-fde-engagement-four-stages-of-client-work",
        html: `Agents carry much of the build stage, and ${ln("/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics", "our agentic AI frameworks explainer")} breaks down the tools involved.`,
    },
    {
        section: "which-program-suits-your-background-a-delhi-ncr-guide",
        html: `Rather skip the client-facing work? Developers can consider the ${ln("/artificial-intelligence/sde-master-program-genai-agentic-ai", "SDE Master Program in GenAI and Agentic AI")}, cloud and DevOps engineers ${ln("/genai-agentic-ai-for-cloud-devops", "GenAI and Agentic AI for Cloud and DevOps")}, and analysts ${ln("/artificial-intelligence/generative-ai-analytics-course", "Data Analytics with Generative AI")}.`,
    },
    {
        section: "fde-pay-in-delhi-ncr-six-salary-sources-compared",
        html: `For a view of FDE pay next to other AI careers, see ${ln("/blogs/ai-jobs-in-india", "India's top-paying AI roles")}.`,
    },
    {
        section: "how-we-ranked-the-delhi-fde-courses-method-and-scorecard",
        html: `If GenAI programs are also on your list, see our ${ln("/blogs/best-generative-ai-agentic-ai-courses", "ranking of generative and agentic AI courses")}.`,
    },
    {
        section: "not-sure-the-fde-track-is-yours-learnbay-programs-by-role",
        html: `More drawn to building AI products than delivering them to clients? Compare the ${ln("/ai-engineering-master-program", "AI Engineering Master Program")} with ${ln("/artificial-intelligence/genai-software-developers", "Generative AI and Agentic AI for Software Developers")}.`,
    },
    {
        section: "five-shortlisting-errors-delhi-fde-learners-should-avoid",
        html: `One last check before you pay: set the module list beside our list of ${ln("/blogs/top-generative-ai-skills-to-get-hired", "in-demand generative AI skills")}.`,
    },
];
const B = (slug) => `/blogs/${slug}`;
export const FDE_DELHI_BLOG_PANEL = {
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
                { label: "Skills That Hold Up Through Tech Layoffs", href: B("master-tech-layoffs-survival-skills") },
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
            title: "More in Delhi",
            items: [
                { label: "Data Science Course in Delhi", href: "/datascience/delhi/data-science-course-training-in-delhi" },
                { label: "Machine Learning Course in Delhi", href: "/datascience/delhi/machine-learning-course-training-in-delhi" },
            ],
        },
    ],
};
