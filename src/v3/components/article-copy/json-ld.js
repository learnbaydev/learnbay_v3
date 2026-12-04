
const SITE = "https://www.learnbay.co";
export const LOGO = "https://d32and0ii3b8oy.cloudfront.net/adlearnbay/og-twitter-Learnbay_logo.webp";
/** the one Learnbay Organization node, shared across the blog and city page schema */
export const ORG_ID = "https://www.learnbay.co/#organization";

export const abs = (href) => (href.startsWith("/") ? `${SITE}${href}` : href);

/** The visible FAQ answer as one string (answer text, then any list items), used for FAQPage. */
export function faqAnswerText(it) {
    return [it.a, ...(it.list ?? [])].filter(Boolean).join(" ");
}

export const crumbName = (a) => a.breadcrumbName ?? a.h1;

/**
 * VideoObject facts for the Learnbay YouTube videos embedded in these blogs (SEO audit, client approved, 3 Dec 2026).
 * Title, upload date and length are YouTube's own, the same as the Bangalore city pages' VideoObject nodes.
 * A video block whose id is not listed here gets no VideoObject (never a guessed date or length).
 */
const VIDEOS = {
    Wose3RVr6PI: {
        name: "Best AI Course in Bangalore (2026) | Honestly Ranked: IISc vs Learnbay vs Coursera",
        description: "Learnbay's honest, ranked top 5 AI courses in Bangalore: classroom, online and hybrid options compared.",
        uploadDate: "2026-08-06T05:41:16-07:00",
        duration: "PT5M33S",
    },
    vnizuXA8V08: {
        name: "Best Forward Deployed Engineer Courses in India 2026 | FDE Course Ranked Honestly",
        description: "Learnbay's honest look at 8 Forward Deployed Engineer courses in India, and who each one is not for.",
        uploadDate: "2026-10-21T05:22:46-07:00",
        duration: "PT6M56S",
    },
};

/**
 * Article + BreadcrumbList (+ FAQPage, + the live ranking ItemList) for one article. Built from the
 * visible content: headline is the H1, FAQ entries are exactly the Q&As rendered on the page.
 */
export function articleJsonLd(a) {
    const url = a.canonical;
    const graph = [
        {
            "@type": "Article",
            "@id": `${url}#article`,
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            headline: a.h1,
            description: a.description,
            image: abs(a.cover.src),
            author: {
                "@type": "Person",
                name: a.author.name,
                ...(a.author.url ? { url: abs(a.author.url) } : {}),
                ...(a.author.photo ? { image: abs(a.author.photo) } : {}),
                ...(a.author.bio ? { description: a.author.bio } : {}),
                worksFor: { "@id": ORG_ID },
            },
            // one Learnbay Organization node with one @id, shared by publisher and author (client, 3 Dec 2026)
            publisher: { "@type": "Organization", "@id": ORG_ID, name: "Learnbay", url: `${SITE}/`, logo: { "@type": "ImageObject", url: LOGO } },
            datePublished: a.published,
            dateModified: a.modified,
            inLanguage: "en-IN",
            ...(a.category ? { articleSection: a.category } : {}),
            ...(a.keywords ? { keywords: a.keywords } : {}),
        },
        // the page, with its expert reviewer (schema.org puts reviewedBy on WebPage)
        {
            "@type": "WebPage",
            "@id": url,
            url,
            name: a.title,
            description: a.description,
            inLanguage: "en-IN",
            dateModified: a.modified,
            // schema.org allows breadcrumb on WebPage, not on Article (SEO audit, 4 Dec 2026)
            breadcrumb: { "@id": `${url}#breadcrumb` },
            ...(a.reviewer
                ? {
                    reviewedBy: {
                        "@type": "Person",
                        name: a.reviewer.name,
                        jobTitle: a.reviewer.jobTitle,
                        description: a.reviewer.bio,
                        sameAs: a.reviewer.sameAs,
                        ...(a.reviewer.photo ? { image: abs(a.reviewer.photo) } : {}),
                    },
                    lastReviewed: a.modified.slice(0, 10),
                }
                : {}),
        },
    ];
    if (a.faq?.items.length) {
        graph.push({
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            mainEntity: a.faq.items.map((it) => ({
                "@type": "Question",
                name: it.q,
                acceptedAnswer: { "@type": "Answer", text: faqAnswerText(it) },
            })),
        });
    }
    for (const b of a.blocks) {
        if (b.type !== "video" || !VIDEOS[b.id])
            continue;
        const v = VIDEOS[b.id];
        graph.push({
            "@type": "VideoObject",
            "@id": `${url}#video-${b.id}`,
            ...v,
            thumbnailUrl: [`https://i.ytimg.com/vi/${b.id}/hqdefault.jpg`],
            embedUrl: `https://www.youtube.com/embed/${b.id}`,
            contentUrl: `https://www.youtube.com/watch?v=${b.id}`,
            publisher: { "@id": ORG_ID },
        });
    }
    if (a.itemList) {
        const { "@context": _ctx, ...rest } = a.itemList;
        void _ctx;
        graph.push(rest);
    }
    return { "@context": "https://schema.org", "@graph": graph };
}

/** The page's BreadcrumbList as its own JSON-LD block (SEO audit, 4 Dec 2026: kept out of the Article). */
export function breadcrumbJsonLd(a) {
    const url = a.canonical;
    return {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
            { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE}/blogs` },
            { "@type": "ListItem", position: 3, name: crumbName(a), item: url },
        ],
    };
}

/** Serialises JSON-LD safely (no closing script tags inside the payload). */
export const ld = (data) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
