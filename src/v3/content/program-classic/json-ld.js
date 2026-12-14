import { organizationJsonLd, SITE } from "@/v3/content/home";
/** Live title, description, canonical, OG/Twitter (live OG title/description where they differ); no meta keywords. */
export function classicMetadata(d) {
    const m = d.meta;
    const ogTitle = m.ogTitle ?? m.title;
    const ogDescription = m.ogDescription ?? m.description;
    return {
        title: m.title,
        description: m.description,
        // no meta keywords on the finished v3 pages (client, 3 and 4 Dec 2026)
        alternates: { canonical: m.canonical },
        openGraph: { url: m.canonical, type: "website", title: ogTitle, description: ogDescription, images: [m.ogImage] },
        twitter: { card: "summary_large_image", site: "@Learnbay", creator: "@Learnbay", title: ogTitle, description: ogDescription, images: [m.ogImage] },
    };
}
/** Course (live values) + BreadcrumbList + FAQPage built from the visible FAQ. */
export function classicJsonLd(d) {
    const out = [];
    const j = d.jsonLd;
    // Course only where the live page publishes one (its values are the live ones)
    if (j.types.includes("Course"))
        out.push({
            "@context": "https://schema.org",
            "@type": "Course",
            name: j.name || d.meta.title,
            description: j.description || d.meta.description,
            url: d.meta.canonical,
            ...(j.prerequisites ? { coursePrerequisites: j.prerequisites } : {}),
            provider: { "@type": "Organization", name: "Learnbay", url: `${SITE}/`, sameAs: organizationJsonLd.sameAs },
            ...(j.price ? { offers: { "@type": "Offer", price: j.price, priceCurrency: "INR", category: "Educational" } } : {}),
            ...(j.workload ? { hasCourseInstance: [{ "@type": "CourseInstance", courseMode: "Online", courseWorkload: j.workload }] } : {}),
        });
    out.push({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: d.breadcrumb.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b.label, item: b.href.startsWith("http") ? b.href : `${SITE}${b.href}` })),
    });
    const faq = d.sections.flatMap((s) => (s.kind === "faq" ? s.groups.flatMap((g) => g.items) : []));
    if (faq.length) {
        out.push({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.list ? `${it.a} ${it.list.join(", ")}.` : it.a } })),
        });
    }
    return out;
}
