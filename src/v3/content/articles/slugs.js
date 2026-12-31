/**
 * The v3 blog slugs only (no article data), for code that runs in every v3 page's browser bundle: the FDE link gate
 * (content/fde-release.js) and the blog metadata (components/article-copy/route.js). The article data itself lives in
 * ./index.js and is composed server-side (pages/blogs/[slug].js getStaticProps), so no page ships another blog's data.
 */
export const BLOG_SLUG = "best-ai-courses-in-bangalore-with-placement-assistance";
export const BLOG_COPY_SLUG = `${BLOG_SLUG}-1`;
export const FDE_BLOG_SLUG = "best-forward-deployed-engineer-courses-in-bangalore";

/** the FDE blogs after Bangalore: India (redesigned at its live URL) and Hyderabad (7 Dec 2026 release), Pune (8 Dec), Delhi (10 Dec), Chennai (11 Dec) */
export const FDE_MORE_BLOG_SLUGS = [
    "best-forward-deployed-engineer-courses-in-india",
    "best-forward-deployed-engineer-courses-in-hyderabad",
    // 8 Dec 2026 release: Pune
    "best-forward-deployed-engineer-courses-in-pune",
    // 10 Dec 2026 release: Delhi (scheduled 9 Dec)
    "best-forward-deployed-engineer-courses-in-delhi",
    // 11 Dec 2026 release: Chennai (scheduled 10 Dec)
    "best-forward-deployed-engineer-courses-in-chennai",
];

/**
 * Release 2026-12-11 (sets blogs-ai, blogs-ds, blogs-da, blogs-genai): existing blogs moved to the redesigned template,
 * the comparison blogs on comparison-blog-kit.js (configs in pilot/compare-*.js) and the retargeted / refreshed blogs
 * on pilot/retargets (a new title, H1, meta and answer-first opening; published content kept).
 */
export const RELEASE_1211_BLOG_SLUGS = [
    "8-most-demanded-data-science-tools",
    "accelerate-data-science-careers-in-agentic-ai",
    "agentic-ai-projects-that-get-you-hired",
    "agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics",
    "ai-jobs-in-india",
    "best-ai-courses-in-delhi",
    "best-ai-courses-in-india-compared",
    "best-ai-courses-in-pune",
    "best-data-analyst-course-in-pune",
    "best-data-analytics-course-in-bangalore",
    "best-data-analytics-course-in-india",
    "best-data-science-course-in-hyderabad",
    "best-data-science-course-in-india",
    "best-data-science-course-in-pune",
    "best-domains-for-data-science-and-ai",
    "best-generative-ai-agentic-ai-courses",
    // set blogs-da, missed on 14 Dec and shipped 16 Dec 2026
    "data-analyst-course-fee-guide",
    "data-science-roadmap-beginner-to-specialist",
    "generative-ai-complete-guide",
    "how-to-choose-best-ai-course-in-india-with-placement",
    "how-to-choose-the-right-data-science-program-for-your-career-goals",
    "impact-of-ai-on-indias-job-market",
    "latest-data-science-trends",
    "step-by-step-generative-ai-learning-path",
    "top-ai-trends",
    "top-courses-in-ai-cybersecurity-data-science-ml",
    "top-generative-ai-skills-to-get-hired",
    "top-indian-women-in-ai-global-impact",
    "will-ai-replace-data-scientists",
];

/**
 * The course-city plan's new blogs (pilot/course-blogs), one release set per day from 16 Dec 2026. When a set ships,
 * add its slugs here and take them out of UNSHIPPED in content/locations/course-city/links.js.
 */
export const COURSE_BLOG_SLUGS = [
    // 16 Dec 2026: set new-ai-guides
    "ai-course-fees-in-india",
    "ai-engineer-salary-in-india",
    "ai-projects",
    "ai-vs-machine-learning",
    "how-to-become-an-ai-engineer",
    // 17 Dec 2026: set new-genai-guides
    "agentic-ai-vs-generative-ai",
    // 18 Dec 2026: set new-chennai
    "best-ai-courses-in-chennai",
    "best-data-science-course-in-chennai",
    // 21 Dec 2026: set new-hyderabad
    "best-ai-courses-in-hyderabad",
    // 23 Dec 2026: set new-mumbai
    "best-ai-courses-in-mumbai",
    "best-data-science-course-in-mumbai",
    // 24 Dec 2026: set new-ds-guides
    "data-science-course-fees-in-india",
    "data-scientist-salary-in-india",
    "data-science-projects",
    "data-science-interview-questions",
    "data-science-vs-data-analytics",
    // 26 Dec 2026: set new-delhi
    "best-data-science-course-in-delhi",
];

/** the five Cloud & DevOps career-switch guides (reference CND_OtherPagesANDblogs, 22 Dec 2026), one per role course
 *  page; they render with their own stylesheet (components/Blog/v3/BlogV3Guide.jsx, `v3styles: guide` in the frontmatter) */
export const CLOUD_GUIDE_SLUGS = [
    "network-engineer-to-cloud-engineer",
    "qa-to-devops-engineer",
    "dba-to-cloud-engineer",
    "sysadmin-to-devops-engineer",
    "it-support-to-cloud-engineer",
];

/** the seven course guides of the 2027 program pages (reference branch A2P2-31-Dec, 31 Dec 2026); own stylesheet
 *  (components/Blog/v3/BlogV3P27.jsx, `v3styles: p27` in the frontmatter) */
export const P27_GUIDE_SLUGS = [
    "hr-analytics-course-vs-ai-course-for-hr-professionals",
    "marketing-analytics-course-vs-ai-course-for-marketing",
    "bfsi-analytics-vs-ai-course-for-banking-and-finance",
    "advanced-cyber-security-course-vs-ai-security-course",
    "masters-in-generative-ai-vs-genai-master-certification",
    "best-dsa-course-for-ai-engineers-in-india",
    "iit-patna-ai-course-guide",
];

export const ARTICLE_SLUGS = [BLOG_SLUG, FDE_BLOG_SLUG, ...FDE_MORE_BLOG_SLUGS, ...RELEASE_1211_BLOG_SLUGS, ...COURSE_BLOG_SLUGS, ...CLOUD_GUIDE_SLUGS, ...P27_GUIDE_SLUGS];
const SLUG_SET = new Set(ARTICLE_SLUGS);

export function isArticleSlug(slug) {
    return SLUG_SET.has(slug);
}
