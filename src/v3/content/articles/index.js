/**
 * learnbay_v3 port of the source's article loader: only the Bangalore AI and Bangalore FDE blogs are served
 * from the v3 design (layout: v3 in src/blog/<slug>.md), so only their data is bundled. Synchronous: the page reads it
 * during render.
 */
import bangaloreAi from "./data/best-ai-courses-in-bangalore-with-placement-assistance.json";
import { applyBlogCopy, BLOG_COPY_SLUG, BLOG_SLUG } from "./pilot/bangalore-ai-blog-copy";
import { FDE_BLOG_SLUG, fdeBangaloreBlog } from "./pilot/bangalore-fde-blog";

export { BLOG_COPY_SLUG, BLOG_SLUG, FDE_BLOG_SLUG };

const sources = { [BLOG_SLUG]: bangaloreAi, [FDE_BLOG_SLUG]: fdeBangaloreBlog };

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
