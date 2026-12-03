
const SITE = "https://www.learnbay.co";
const LOGO = "https://d32and0ii3b8oy.cloudfront.net/adlearnbay/og-twitter-Learnbay_logo.webp";

export const abs = (href) => (href.startsWith("/") ? `${SITE}${href}` : href);

/** The visible FAQ answer as one string (answer text, then any list items), used for FAQPage. */
export function faqAnswerText(it) {
    return [it.a, ...(it.list ?? [])].filter(Boolean).join(" ");
}

export const crumbName = (a) => a.breadcrumbName ?? a.h1;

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
            image: a.cover.src,
            author: {
                "@type": "Person",
                name: a.author.name,
                ...(a.author.url ? { url: abs(a.author.url) } : {}),
                ...(a.author.photo ? { image: abs(a.author.photo) } : {}),
                ...(a.author.bio ? { description: a.author.bio } : {}),
                worksFor: { "@type": "Organization", name: "Learnbay", url: SITE },
            },
            publisher: { "@type": "Organization", name: "Learnbay", url: SITE, logo: { "@type": "ImageObject", url: LOGO } },
            datePublished: a.published,
            dateModified: a.modified,
            inLanguage: "en-IN",
            ...(a.category ? { articleSection: a.category } : {}),
            ...(a.keywords ? { keywords: a.keywords } : {}),
            breadcrumb: { "@id": `${url}#breadcrumb` },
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
        {
            "@type": "BreadcrumbList",
            "@id": `${url}#breadcrumb`,
            itemListElement: [
                { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
                { "@type": "ListItem", position: 2, name: "Blogs", item: `${SITE}/blogs` },
                { "@type": "ListItem", position: 3, name: crumbName(a), item: url },
            ],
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
    if (a.itemList) {
        const { "@context": _ctx, ...rest } = a.itemList;
        void _ctx;
        graph.push(rest);
    }
    return { "@context": "https://schema.org", "@graph": graph };
}

/** Serialises JSON-LD safely (no closing script tags inside the payload). */
export const ld = (data) => ({ __html: JSON.stringify(data).replace(/</g, "\\u003c") });
