import { ln } from "./blog-interlinks";
import { slug } from "./fde-blog-kit";

/**
 * Interlinking for the Best FDE Courses in Hyderabad blog (client, 4 Dec 2026), on the pattern of
 * bangalore-fde-blog-links.ts. Anchors never reuse this blog's keyword ("best forward deployed engineer courses in
 * Hyderabad"), and the sentences and anchors are written for this page only (uniqueness pass, 4 Dec 2026).
 * Each section is the exact H2 or H3 text in fde-hyderabad-blog.ts; addInterlinks throws if one stops matching.
 */
export const FDE_HYD_BLOG_LINKS = [
    {
        section: slug("Hyderabad's FDE Hiring Picture for 2027: GCCs, Banks and Named Roles"),
        html: `The forces behind these numbers reach well beyond one city; our piece on ${ln("/blogs/impact-of-ai-on-indias-job-market", "AI's effect on Indian employment")} covers the wider picture.`,
    },
    {
        section: slug("Scope, Build, Deploy, Hand Over: An FDE Engagement in Four Steps"),
        html: `Much of the build stage is now agent engineering, and our ${ln("/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics", "explainer on agentic AI frameworks, use cases and ethics")} covers the tooling.`,
    },
    {
        section: slug("Matching an FDE Course to Your Background in Hyderabad"),
        html: `Rather skip the client-facing side? Backend developers can look at the ${ln("/artificial-intelligence/sde-master-program-genai-agentic-ai", "GenAI and Agentic AI track for SDEs")}, cloud engineers at ${ln("/genai-agentic-ai-for-cloud-devops", "GenAI and Agentic AI for Cloud & DevOps engineers")}, and analysts at ${ln("/artificial-intelligence/generative-ai-analytics-course", "the Generative AI analytics course")}.`,
    },
    {
        section: slug("FDE Pay in Hyderabad: Reading the 2026 Salary Data"),
        html: `To see where FDE pay sits among other AI careers, read our rundown of ${ln("/blogs/ai-jobs-in-india", "the best-paid AI jobs in the country")}.`,
    },
    {
        section: slug("Our Scoring Method: Seven Criteria, Official Pages Only"),
        html: `Our ${ln("/blogs/best-generative-ai-agentic-ai-courses", "rankings of generative and agentic AI courses")} were built on the same modules-first approach.`,
    },
    {
        section: slug("Not Sure FDE Is Your Track? Learnbay Programs by Role"),
        html: `If shipping AI products appeals more than client deployment, consider the ${ln("/ai-engineering-master-program", "Master Program in AI Engineering")} or ${ln("/artificial-intelligence/genai-software-developers", "GenAI and agentic AI training for software developers")}.`,
    },
    {
        section: slug("Five Shortlisting Traps for Hyderabad FDE Aspirants"),
        html: `Before any fee changes hands, hold the module list up against the ${ln("/blogs/top-generative-ai-skills-to-get-hired", "GenAI skills recruiters screen for")}.`,
    },
];

const B = (s) => `/blogs/${s}`;

export const FDE_HYD_BLOG_PANEL = {
    type: "linkPanel",
    label: "Related guides and programs",
    rows: [
        {
            title: "Guides",
            items: [
                { label: "AI Courses in India: A Comparison", href: B("best-ai-courses-in-india-compared") },
                { label: "Picking an AI Course with Placement", href: B("how-to-choose-best-ai-course-in-india-with-placement") },
                { label: "Skills Every GenAI Practitioner Needs", href: B("top-generative-ai-skills-for-genai-practitioners") },
                { label: "A Step-by-Step Path into Generative AI", href: B("step-by-step-generative-ai-learning-path") },
                { label: "Generative AI, Explained", href: B("generative-ai-complete-guide") },
                { label: "Data Science Courses in Hyderabad, Compared", href: B("best-data-science-course-in-hyderabad") },
                // parity with the Bangalore FDE blog's panel (client, 4 Dec 2026)
                { label: "Where AI Is Heading Next", href: B("top-ai-trends") },
                { label: "Layoff-Proof Tech Skills", href: B("master-tech-layoffs-survival-skills") },
            ],
        },
        {
            title: "Programs",
            items: [
                { label: "GenAI & Agentic AI Program", href: "/genai-agentic-ai-program" },
                { label: "Applied AI Practitioner Program", href: "/artificial-intelligence/applied-ai-practitioner-program" },
                { label: "GenAI and ML for Tech Professionals", href: "/datascience/artificial-intelligence-certification-course" },
            ],
        },
        {
            title: "More in Hyderabad",
            items: [
                { label: "Hyderabad Data Science Course", href: "/datascience/hyderabad/data-science-course-training-in-hyderabad" },
                { label: "Hyderabad Machine Learning Course", href: "/datascience/hyderabad/machine-learning-course-training-in-hyderabad" },
                { label: "Hyderabad Full Stack Developer Course", href: "/fullstack/hyderabad/full-stack-software-developer-course-in-hyderabad" },
            ],
        },
    ],
};
