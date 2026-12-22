import { organizationLd } from "@/v3/content/company/org";
const SITE = "https://www.learnbay.co";
export const LOGO = "https://d32and0ii3b8oy.cloudfront.net/adlearnbay/og-twitter-Learnbay_logo.webp";
/** the one Learnbay Organization node, shared across the blog and city page schema */
export const ORG_ID = "https://www.learnbay.co/#organization";
/**
 * The full Learnbay Organization node for blog and city page schema: the live node's name, description, address,
 * contact and official profiles (sameAs), so search and AI engines can tie the pages to one known entity
 * (10 Dec 2026 E-E-A-T / GEO pass; before this the node carried only name, url and logo).
 */
export const ORG_NODE = { ...organizationLd, logo: { "@type": "ImageObject", url: LOGO } };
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
    // the comparison blogs' videos (4 Dec 2026): title, upload date and length read from each YouTube watch page
    "SO-1ISCMi0M": {
        name: "Best AI Course in Delhi, Gurugram or Noida? Top 5 (2026) | Best AI Course Delhi NCR | Learnbay",
        description: "Learnbay ranks the top 5 AI courses in Delhi NCR by who each one is for, and who each one is not for.",
        uploadDate: "2026-09-10T02:58:24-07:00",
        duration: "PT5M48S",
    },
    X1tVERX52W0: {
        name: "Best AI Course in Pune? I Ranked Them All - Top 5 & Who Each Is NOT For (2026)",
        description: "Learnbay ranks the top 5 AI courses in Pune for 2026 by the learner each one suits.",
        uploadDate: "2026-09-21T04:10:32-07:00",
        duration: "PT6M19S",
    },
    l3kTUSs0hwo: {
        name: "Best AI Course in India? I Ranked All 9 So You Don't Have To | Learnbay",
        description: "Learnbay ranks nine of India's top AI courses, from Learnbay and IIT programs to upGrad, Simplilearn and Coursera.",
        uploadDate: "2026-07-23T06:49:51-07:00",
        duration: "PT6M44S",
    },
    NPs6jRvIiB0: {
        name: "Best Data Science Course in Pune With Placement (2026) | Online vs Offline vs Degree",
        description: "Five kinds of data science course in Pune compared on one test: what you build in week six.",
        uploadDate: "2026-10-30T07:23:04-07:00",
        duration: "PT7M41S",
    },
    "G-zFif1buU0": {
        name: "Best Data Science Course in India 2026 (Online, Offline & With Placements)",
        description: "Online, offline and placement-backed data science courses in India, compared for working professionals.",
        uploadDate: "2026-10-26T09:13:15-07:00",
        duration: "PT12M3S",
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
            // absolute, as Google's Article guidelines expect (a bare "/images/..." path is not resolved for image)
            image: abs(a.cover.src),
            author: {
                "@type": "Person",
                name: a.author.name,
                ...(a.author.jobTitle ? { jobTitle: a.author.jobTitle } : {}),
                ...(a.author.url ? { url: abs(a.author.url) } : {}),
                ...(a.author.photo ? { image: abs(a.author.photo) } : {}),
                ...(a.author.bio ? { description: a.author.bio } : {}),
                worksFor: { "@id": ORG_ID },
            },
            // one Learnbay Organization node with one @id, shared by publisher and author (client, 3 Dec 2026)
            publisher: ORG_NODE,
            datePublished: a.published,
            dateModified: a.modified,
            inLanguage: "en-IN",
            ...(a.category ? { articleSection: a.category } : {}),
            ...(a.keywords ? { keywords: a.keywords } : {}),
            // what the article is about and what it names (AEO/GEO, 22 Dec 2026): only where the article sets them
            ...(a.about?.length ? { about: a.about } : {}),
            ...(a.mentions?.length ? { mentions: a.mentions } : {}),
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
                        ...(a.reviewer.url ? { url: a.reviewer.url } : {}),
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
