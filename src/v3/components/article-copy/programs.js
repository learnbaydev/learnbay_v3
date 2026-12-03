import { resourcePrograms } from "@/v3/content/resources";

const interestFor = (href) => href.startsWith("/cloud-and-devops")
    ? "Cloud Computing & DevOps"
    : href.startsWith("/datascience") || href.includes("analytics-course")
        ? "Data Science & AI Courses"
        : "Generative AI";

/**
 * Known programs. The five from the live /blogs "Enjoyed the reading?" rail (content/resources.ts),
 * plus the two programs the live v2 articles promote in their own program cards and "top pick" boxes
 * (best-data-science-course-in-india and best-data-analytics-course-in-india, captured 2026-11-25).
 */
const registry = {
    ...Object.fromEntries(resourcePrograms.map((p) => [
        p.href,
        { label: "Learnbay program", title: p.title, href: p.href, meta: p.meta, audience: p.audience, points: p.points, cta: "Explore the program", tile: p.tile },
    ])),
    "/datascience/data-science-and-ai-master-certification-program": {
        label: "Learnbay program",
        title: "Data Science & GenAI Master Program",
        href: "/datascience/data-science-and-ai-master-certification-program",
        meta: "13 months · 100% live · IBM, IIT Patna and Microsoft",
        audience: null,
        points: [
            "170+ hours of industrial projects and 32+ hours of capstone work",
            "GenAI, Agentic AI, LLMOps and MLOps with deployment on AWS and Azure",
            "Any 2 of 7 domain electives, from BFSI to healthcare",
        ],
        cta: "Explore the program",
        tile: "#84dcaa",
    },
    "/artificial-intelligence/generative-ai-analytics-course": {
        label: "Learnbay program",
        title: "Data Analytics & Business Analytics with GenAI",
        href: "/artificial-intelligence/generative-ai-analytics-course",
        meta: "6 months · 100% live · IIT Patna and IBM",
        audience: null,
        points: [
            "Excel, SQL, Power BI with PL-300 preparation, and Tableau, each with its own project",
            "Statistics for analysts, including hypothesis and A/B testing",
            "A full, optional Python track for tech-side and MNC roles",
        ],
        cta: "Explore the program",
        tile: "#8cc2ff",
    },
};

/** v1 articles whose body links to no known program: the closest live program by topic. */
const topicFallback = {
    "best-domains-for-data-science-and-ai": "/datascience/data-science-and-ai-master-certification-program",
    "step-by-step-generative-ai-learning-path": "/genai-and-agentic-ai-master-program",
    "generative-ai-complete-guide": "/genai-and-agentic-ai-master-program",
    "how-to-choose-the-right-data-science-program-for-your-career-goals": "/datascience/data-science-and-ai-master-certification-program",
    "master-tech-layoffs-survival-skills": "/genai-and-agentic-ai-master-program",
    "tech-non-tech-careers-bangalore-guide": "/cloud-and-devops/ai-powered-cloud-devops-masters-certification",
    "top-courses-in-ai-cybersecurity-data-science-ml": "/datascience/data-science-and-ai-master-certification-program",
};

const FALLBACK = "/genai-and-agentic-ai-master-program";

/**
 * Picks the sidebar program: the live program card (v2 articles), else the first known program the
 * article body itself links to, else the topic fallback above.
 */
export function programFor(a) {
    if (a.program?.source === "live-card") {
        const base = registry[a.program.href];
        const pick = a.blocks.find((b) => b.type === "topPick" && b.secondary?.href === a.program?.href);
        const points = pick && pick.type === "topPick" ? pick.points.slice(0, 4) : (base?.points ?? []);
        return {
            label: a.program.label ? sentence(a.program.label) : "Learnbay program",
            title: a.program.title,
            href: a.program.href,
            meta: a.program.meta,
            audience: null,
            points,
            cta: a.program.cta || "Explore the program",
            tile: base?.tile ?? "#b7a2ff",
            interest: interestFor(a.program.href),
        };
    }
    const href = (a.program?.source === "body-link" && registry[a.program.href] ? a.program.href : null) ??
        a.bodyProgramLinks.find((l) => registry[l.href])?.href ??
        topicFallback[a.slug] ??
        FALLBACK;
    const p = registry[href] ?? registry[FALLBACK];
    return { ...p, interest: interestFor(p.href) };
}

/** "LEARNBAY PROGRAM" → "Learnbay program" */
function sentence(s) {
    const t = s.toLowerCase();
    return t.charAt(0).toUpperCase() + t.slice(1).replace(/learnbay/g, "Learnbay").replace(/\bai\b/g, "AI");
}

/** Every known program, for the "Related Courses" rail on v1 articles (live H2). */
export const relatedCoursePrograms = resourcePrograms;
