/**
 * learnbay_v3 port of the source's article loader: only the Bangalore AI, Bangalore FDE, India FDE and Hyderabad FDE blogs are served
 * from the v3 design (layout: v3 in src/blog/<slug>.md), so only their data is bundled. Synchronous: the page reads it
 * during render.
 */
import bangaloreAi from "./data/best-ai-courses-in-bangalore-with-placement-assistance.json";
import { applyBlogCopy, BLOG_COPY_SLUG, BLOG_SLUG } from "./pilot/bangalore-ai-blog-copy";
import { FDE_BLOG_SLUG, fdeBangaloreBlog } from "./pilot/bangalore-fde-blog";
import { fdeIndiaBlog } from "./pilot/fde-india-blog";
import { fdeHyderabadBlog } from "./pilot/fde-hyderabad-blog";
import { fdePuneBlog } from "./pilot/fde-pune-blog";
import { fdeDelhiBlog } from "./pilot/fde-delhi-blog";
import { fdeChennaiBlog } from "./pilot/fde-chennai-blog";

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

export { BLOG_COPY_SLUG, BLOG_SLUG, FDE_BLOG_SLUG };

const sources = {
    [BLOG_SLUG]: bangaloreAi,
    [FDE_BLOG_SLUG]: fdeBangaloreBlog,
    "best-forward-deployed-engineer-courses-in-india": fdeIndiaBlog,
    "best-forward-deployed-engineer-courses-in-hyderabad": fdeHyderabadBlog,
    "best-forward-deployed-engineer-courses-in-pune": fdePuneBlog,
    "best-forward-deployed-engineer-courses-in-delhi": fdeDelhiBlog,
    "best-forward-deployed-engineer-courses-in-chennai": fdeChennaiBlog,
};

export const articleSlugs = Object.keys(sources);

export function isArticleSlug(slug) {
    return Object.prototype.hasOwnProperty.call(sources, slug);
}

export function getArticle(slug) {
    if (!isArticleSlug(slug))
        return null;
    const a = structuredClone(sources[slug]);
    return slug === BLOG_SLUG ? applyBlogCopy(a) : a;
}
