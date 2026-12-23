import { organizationJsonLd, SITE } from "@/v3/content/home";

/** Same title, description, canonical and OG/Twitter tags as the live program page. */
export function programMetadata(d) {
    const ogTitle = d.meta.ogTitle ?? d.meta.title;
    const ogDescription = d.meta.ogDescription ?? d.meta.description;
    return {
        title: d.meta.title,
        description: d.meta.description,
        ...(d.meta.keywords ? { keywords: d.meta.keywords } : {}),
        alternates: { canonical: d.meta.canonical },
        openGraph: { url: d.meta.canonical, type: "website", title: ogTitle, description: ogDescription, images: [d.meta.ogImage] },
        twitter: { card: "summary_large_image", site: "@Learnbay", creator: "@Learnbay", title: ogTitle, description: ogDescription, images: [d.meta.ogImage] },
    };
}

const ORG_ID = `${SITE}/#organization`;

/** Course + BreadcrumbList + FAQPage + WebPage. No Product and no AggregateRating. */
export function programJsonLd(d) {
    const page = d.meta.canonical;
    const course = {
        "@context": "https://schema.org",
        "@type": "Course",
        "@id": `${page}#course`,
        name: d.jsonLd.name ?? d.meta.title,
        ...(d.jsonLd.alternateName ? { alternateName: d.jsonLd.alternateName } : {}),
        description: d.jsonLd.description ?? d.meta.description,
        url: d.meta.canonical,
        coursePrerequisites: d.jsonLd.prerequisites,
        ...(d.jsonLd.teaches ? { teaches: d.jsonLd.teaches } : {}),
        ...(d.jsonLd.audience ? { audience: { "@type": "EducationalAudience", audienceType: d.jsonLd.audience } } : {}),
        ...(d.jsonLd.credential ? { educationalCredentialAwarded: d.jsonLd.credential } : {}),
        ...(d.jsonLd.language ? { inLanguage: d.jsonLd.language } : {}),
        // the provider is the site's Learnbay Organization node, by its @id (SEO check, 23 Dec 2026). "name" stays ahead of
        // "@id": _document.js drops the site-wide Organization block from a page whose JSON-LD has "@id":"…#organization",
        // "name":"Learnbay" in that order, and this is a reference to that block, not a copy of it
        provider: { "@type": "Organization", name: "Learnbay", "@id": ORG_ID, url: `${SITE}/`, sameAs: organizationJsonLd.sameAs },
        // a page with no published fee leaves the price out (10-month FDE program, 22 Dec 2026)
        offers: { "@type": "Offer", ...(d.jsonLd.price ? { price: d.jsonLd.price, priceCurrency: "INR" } : {}), category: d.jsonLd.category ?? "Educational" },
        ...(d.jsonLd.syllabus
            ? { syllabusSections: d.jsonLd.syllabus.map((s) => ({ "@type": "Syllabus", name: s.name, description: s.description, ...(s.timeRequired ? { timeRequired: s.timeRequired } : {}) })) }
            : {}),
        hasCourseInstance: (d.jsonLd.modes ?? ["Online", "Blended"]).map((courseMode) => ({
            "@type": "CourseInstance",
            courseMode,
            ...(d.jsonLd.workload ? { courseWorkload: d.jsonLd.workload } : {}),
            ...(d.jsonLd.schedule ? { courseSchedule: { "@type": "Schedule", ...d.jsonLd.schedule } } : {}),
        })),
    };
    const breadcrumb = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "@id": `${page}#breadcrumb`,
        itemListElement: d.breadcrumb.map((b, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: b.label,
            item: b.href.startsWith("http") ? b.href : `${SITE}${b.href === "/" ? "/" : b.href}`,
        })),
    };
    const faq = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: d.faq.groups.flatMap((g) => g.items.map((it) => ({
            "@type": "Question",
            name: it.q,
            acceptedAnswer: { "@type": "Answer", text: it.list ? `${it.a} ${it.list.join(", ")}.` : it.a },
        }))),
    };
    // the page itself, tying the course, the breadcrumb and the publisher together, as the v3 city pages do (SEO check,
    // 23 Dec 2026: the Cloud & DevOps pages had no WebPage block)
    const webPage = {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${page}#webpage`,
        url: page,
        name: d.meta.title,
        description: d.meta.description,
        inLanguage: "en-IN",
        breadcrumb: { "@id": `${page}#breadcrumb` },
        mainEntity: { "@id": `${page}#course` },
        publisher: { "@id": ORG_ID },
    };
    return [webPage, course, breadcrumb, faq];
}
