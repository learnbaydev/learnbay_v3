/**
 * learnbay_v3 port of the source's app/blogs/[slug]/page.tsx generateMetadata (Next app-router Metadata
 * object; rendered to <Head> by lib/meta-head.jsx).
 */
import { BLOG_SLUG, CLOUD_GUIDE_SLUGS, P27_GUIDE_SLUGS, COURSE_BLOG_SLUGS, FDE_BLOG_SLUG, FDE_MORE_BLOG_SLUGS, RELEASE_1211_BLOG_SLUGS } from "@/v3/content/articles/slugs";

const LIVE = "https://www.learnbay.co";
/** blogs the client approved for indexing (3 Dec 2026), and the India and Hyderabad FDE blogs (7 Dec 2026) */
// + the live blogs moved to the redesigned template in release 2026-12-11 (they stay indexable, as they are today)
const INDEXABLE_SLUGS = new Set([BLOG_SLUG, FDE_BLOG_SLUG, ...FDE_MORE_BLOG_SLUGS, ...RELEASE_1211_BLOG_SLUGS, ...COURSE_BLOG_SLUGS,
    // the Cloud & DevOps career guides (client, 22 Dec 2026: "All these pages shall be indexable")
    ...CLOUD_GUIDE_SLUGS,
    // the 2027 program guides (client, 31 Dec 2026: every page of the release indexable)
    ...P27_GUIDE_SLUGS]);

/** The share image: the cover's size when it is the cover, else our own 1200x630 card; its type when WebP. */
function ogImage(a) {
    const size = a.ogImage === a.cover.src
        ? { width: a.cover.width, height: a.cover.height }
        : /\/images\/.*-og\.(webp|jpg)$/.test(a.ogImage) ? { width: 1200, height: 630 } : {};
    return { url: a.ogImage, alt: a.cover.alt || a.h1, ...(/\.webp$/.test(a.ogImage) ? { type: "image/webp" } : {}), ...size };
}

export function articleMetadata(a) {
    return {
        title: { absolute: a.title },
        description: a.description,
        // the finished v3 blogs carry no <meta name="keywords"> (client, 3 Dec 2026); keywords stay in the Article schema
        keywords: INDEXABLE_SLUGS.has(a.slug) ? undefined : (a.keywords ?? undefined),
        // self-canonical (each article's own URL)
        alternates: { canonical: a.canonical },
        // the finished Bangalore AI and FDE blogs are indexable (client, 3 Dec 2026)
        ...(INDEXABLE_SLUGS.has(a.slug)
            ? {
                robots: {
                    index: true,
                    follow: true,
                    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
                },
            }
            : {}),
        authors: [{ name: a.author.name, url: a.author.url ? `${LIVE}${a.author.url}` : undefined }],
        openGraph: {
            url: a.canonical,
            type: "article",
            siteName: "Learnbay",
            title: a.title,
            description: a.description,
            locale: "en_IN",
            images: [ogImage(a)],
            publishedTime: a.published,
            modifiedTime: a.modified,
            authors: [a.author.name],
        },
        twitter: {
            card: "summary_large_image",
            site: "@Learnbay",
            creator: "@Learnbay",
            title: a.title,
            description: a.description,
            images: [ogImage(a)],
        },
        // tags the live site also sends, so nothing is lost at launch
        other: {
            "twitter:domain": "learnbay.co",
            "twitter:url": a.canonical,
            copyright: "Learnbay: Artificial Intelligence Courses Certification Training India",
        },
    };
}
