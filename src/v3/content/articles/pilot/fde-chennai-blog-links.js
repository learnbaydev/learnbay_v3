import { ln } from "./blog-interlinks";
/**
 * Interlinking for the Best FDE Courses in Chennai blog (4 Dec 2026; section ids follow the rewritten H2s and H3s).
 * Anchors never reuse this blog's keyword ("best forward deployed engineer courses in Chennai").
 */
export const FDE_CHENNAI_BLOG_LINKS = [
    {
        section: "gccs-ai-labs-and-live-openings-chennais-fde-job-market-going-into-2027",
        html: `These Chennai figures sit inside a wider shift; our piece on ${ln("/blogs/impact-of-ai-on-indias-job-market", "what AI is doing to jobs across India")} covers it.`,
    },
    {
        section: "the-four-jobs-inside-one-fde-role",
        html: `Much of the build step is agent work, and the tools behind it are covered in our ${ln("/blogs/agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics", "guide to agentic AI frameworks")}.`,
    },
    {
        section: "matching-a-chennai-fde-program-to-the-work-you-do-today",
        html: `Not drawn to the client-facing side? Analysts have ${ln("/artificial-intelligence/generative-ai-analytics-course", "Data Analytics with Generative AI")}, cloud engineers have ${ln("/genai-agentic-ai-for-cloud-devops", "a GenAI and agentic AI track for Cloud and DevOps")}, and backend developers have the ${ln("/artificial-intelligence/sde-master-program-genai-agentic-ai", "SDE Master Program in GenAI and Agentic AI")}.`,
    },
    {
        section: "fde-salaries-in-chennai-six-data-points-from-2026",
        html: `Curious where FDE pay sits among other AI jobs? Our rundown of ${ln("/blogs/ai-jobs-in-india", "the best-paid AI roles in India")} has the comparison.`,
    },
    {
        section: "our-scoring-method-for-the-chennai-shortlist",
        html: `Our ${ln("/blogs/best-generative-ai-agentic-ai-courses", "comparison of generative AI and agentic AI courses")} was scored the same way.`,
    },
    {
        section: "where-the-fde-track-sits-among-learnbays-role-based-programs",
        html: `Prefer building AI products to deploying them for clients? The ${ln("/ai-engineering-master-program", "AI Engineering Master Program")} and ${ln("/artificial-intelligence/genai-software-developers", "Generative AI and Agentic AI for Software Developers")} are built for that.`,
    },
    {
        section: "five-mistakes-chennai-learners-make-when-comparing-programs",
        html: `Before paying for any course, check its syllabus against the ${ln("/blogs/top-generative-ai-skills-to-get-hired", "generative AI skills employers hire for")}.`,
    },
];
const B = (slug) => `/blogs/${slug}`;
export const FDE_CHENNAI_BLOG_PANEL = {
    type: "linkPanel",
    label: "More guides and courses",
    rows: [
        {
            title: "Guides",
            items: [
                { label: "Best FDE Courses in Bangalore, Compared", href: B("best-forward-deployed-engineer-courses-in-bangalore") },
                { label: "Best AI Courses in India, Compared", href: B("best-ai-courses-in-india-compared") },
                { label: "Choosing an AI Course with Placement", href: B("how-to-choose-best-ai-course-in-india-with-placement") },
                { label: "Generative AI Skills for Practitioners", href: B("top-generative-ai-skills-for-genai-practitioners") },
                { label: "Generative AI Learning Path", href: B("step-by-step-generative-ai-learning-path") },
                // parity with the Bangalore FDE blog's panel (client, 4 Dec 2026): its two other guides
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
            title: "More in Chennai",
            items: [
                { label: "AI Course in Chennai", href: "/datascience/chennai/artificial-intelligence-ai-course-training-chennai" },
                { label: "Machine Learning Course in Chennai", href: "/datascience/chennai/machine-learning-course-training-in-chennai" },
                { label: "Data Science Course in Chennai", href: "/datascience/chennai/data-science-course-training-in-chennai" },
            ],
        },
    ],
};
