import { organizationLd } from "@/v3/content/company/org";
import { organizationJsonLd, SITE } from "@/v3/content/home";
import { feePrice, labFor } from "./index";

const LOGO = "https://learnbay-wb.s3.ap-south-1.amazonaws.com/main/learnbayMain/learnbay-logo.png";
/**
 * The online MSc (Woolf) pages: one English page per country, so hreflang tells Google which country each serves
 * (client OK, 10 Dec 2026: "Yes, add them"). Markup only; the approved copy is unchanged. No x-default: none of the
 * three is the general version. The URLs are the pages' own live canonicals.
 */
export const MASTERS_HREFLANG = {
    "en-US": "https://www.learnbay.co/datascience/usa/masters-degree-in-data-science-in-usa",
    "en-AU": "https://www.learnbay.co/datascience/australia/masters-degree-in-data-science-in-australia",
    "en-DE": "https://www.learnbay.co/datascience/germany/master-degree-in-data-science-in-germany",
};
const isMasters = (d) => Object.values(MASTERS_HREFLANG).includes(d.meta.canonical);
/** MSc pages whose Product block is dropped: Course already states the price (SEO check, Dec 2026). Australia keeps it. */
const NO_PRODUCT = [MASTERS_HREFLANG["en-US"], MASTERS_HREFLANG["en-DE"]];
/**
 * Fuller Course schema for the MSc pages, using only facts the approved copy states word for word
 * ("The MSc is awarded by Woolf and carries 90 ECTS credits at EQF level 7"). Woolf's guide: Woolf awards the degree;
 * no "accredited", "partner" or recognisedBy claims. Each field is added only if its wording is on the page.
 */
function mastersCourseFields(d) {
    if (!isMasters(d))
        return {};
    const text = JSON.stringify(d.sections);
    const out = {};
    if (/MSc is awarded by Woolf/.test(text))
        out.educationalCredentialAwarded = "MSc awarded by Woolf";
    if (/90 ECTS credits/.test(text))
        out.numberOfCredits = { "@type": "StructuredValue", value: 90, unitText: "ECTS credits" };
    if (/EQF level 7/.test(text))
        out.educationalLevel = "EQF level 7";
    return out;
}
/** Live title, description, canonical, keywords and OG/Twitter tags. */
export function locationMetadata(d) {
    const m = d.meta;
    const ogTitle = m.ogTitle || m.title;
    const ogDescription = m.ogDescription || m.description;
    // our own 1200x630 share images carry their size; live CDN images keep just the URL
    const own = m.ogImage && /\/images\/.*og-/.test(m.ogImage);
    const type = m.ogImage && /\.webp$/.test(m.ogImage) ? { type: "image/webp" } : {};
    const images = m.ogImage ? [{ url: m.ogImage, alt: ogTitle, ...type, ...(own ? { width: 1200, height: 630 } : {}), ...(m.ogImageType ? { width: 1200, height: 630, type: m.ogImageType } : {}) }] : undefined;
    return {
        title: m.title,
        description: m.description,
        keywords: m.keywords || undefined,
        alternates: { canonical: m.canonical, ...(isMasters(d) ? { languages: MASTERS_HREFLANG } : {}) },
        openGraph: { url: m.canonical, type: "website", siteName: "Learnbay", locale: "en_IN", title: ogTitle, description: ogDescription, images },
        twitter: { card: "summary_large_image", site: "@Learnbay", creator: "@Learnbay", title: ogTitle, description: ogDescription, images },
        // tags the live site also sends (twitter:domain / twitter:url / copyright), so nothing is lost at launch
        other: {
            "twitter:domain": "learnbay.co",
            "twitter:url": m.canonical,
            copyright: "Learnbay: Artificial Intelligence Courses Certification Training India",
        },
    };
}

/** The FAQ text exactly as FaqTabs shows it (answer, then its list). */
export const faqAnswerText = (it) => (it.list?.length ? `${it.a} ${it.list.join(", ")}.`.trim() : it.a);

/**
 * The live JSON-LD @types, in the live order, rebuilt from what the page shows:
 * - Course / Product: the visible fee (the live Course offer sometimes disagrees with it), the live
 *   course mode and workload. No AggregateRating: no rating is shown on these pages.
 * - LocalBusiness: the visible Project Innovation Lab address for the city.
 * - FAQPage: every visible question and answer, in tab order.
 * - Organization: the shared Learnbay organisation.
 */
export function locationJsonLd(d, next = { onsite: null, online: null }) {
    if (d.extra?.jsonLd)
        return d.extra.jsonLd(next);
    const price = feePrice(d.fee?.amount);
    const lab = labFor(d);
    const out = [];
    const masters = isMasters(d);
    // the MSc pages name Learnbay once, by @id, and describe the page itself (SEO check, Dec 2026)
    if (masters)
        out.push({
            "@context": "https://schema.org",
            "@type": "WebPage",
            "@id": `${d.meta.canonical}#webpage`,
            url: d.meta.canonical,
            name: d.meta.title,
            description: d.meta.description,
            inLanguage: "en",
            isPartOf: { "@type": "WebSite", "@id": `${SITE}/#website`, name: "Learnbay", url: `${SITE}/` },
        });
    for (const type of d.ld.types) {
        if (type === "Product" && NO_PRODUCT.includes(d.meta.canonical)) continue;
        if (type === "Course") {
            out.push({
                "@context": "https://schema.org",
                "@type": "Course",
                name: d.meta.title,
                description: d.meta.description,
                url: d.meta.canonical,
                provider: masters ? { "@id": organizationLd["@id"] } : { "@type": "Organization", name: "Learnbay", sameAs: `${SITE}/` },
                ...mastersCourseFields(d),
                ...(price ? { offers: { "@type": "Offer", price: price.price, priceCurrency: price.currency, category: "Educational" } } : {}),
                hasCourseInstance: {
                    "@type": "CourseInstance",
                    courseMode: d.ld.mode ?? "Online",
                    ...(d.ld.workload ? { courseWorkload: d.ld.workload } : {}),
                    ...(price ? { offers: { "@type": "Offer", price: price.price, priceCurrency: price.currency } } : {}),
                },
            });
        }
        else if (type === "Product") {
            out.push({
                "@context": "https://schema.org/",
                "@type": "Product",
                name: d.meta.title,
                description: d.meta.description,
                image: LOGO,
                brand: { "@type": "Brand", name: "Learnbay" },
                ...(price ? { offers: { "@type": "Offer", price: price.price, priceCurrency: price.currency, url: d.meta.canonical } } : {}),
            });
        }
        else if (type === "LocalBusiness") {
            const lb = d.ld.localBusiness ?? {};
            const address = d.ld.localAddress ??
                (lab
                    ? lab.id === "delhi"
                        ? {
                            "@type": "PostalAddress",
                            streetAddress: "Office number: 3, Ground Floor, Building Number D13, Sector 3",
                            addressLocality: "Noida",
                            addressRegion: "Uttar Pradesh",
                            postalCode: "201301",
                            addressCountry: "IN",
                        }
                        : { "@type": "PostalAddress", streetAddress: lab.address, addressCountry: "IN" }
                    : null);
            out.push({
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                name: lb.name ?? `Learnbay ${d.placeName}`,
                description: lb.description ?? d.meta.description,
                url: d.meta.canonical,
                image: LOGO,
                ...(address ? { address } : {}),
                ...(d.ld.localGeo ? { geo: { "@type": "GeoCoordinates", ...d.ld.localGeo } } : {}),
                telephone: lb.telephone ?? "(+91) 77956 87988",
                email: lb.email ?? "contacts@learnbay.co",
                ...(d.fee ? { priceRange: [d.fee.amount, d.fee.gst].filter(Boolean).join(" ") } : {}),
            });
        }
        else if (type === "FAQPage") {
            const items = d.faq.groups.flatMap((g) => g.items);
            if (!items.length)
                continue;
            out.push({
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: faqAnswerText(it) } })),
            });
        }
        else if (type === "Organization") {
            out.push(masters ? { "@context": "https://schema.org", ...organizationLd } : organizationJsonLd);
        }
    }
    // a page on the live template with its own visible breadcrumb (the master's country pages): the same trail as schema
    if (d.breadcrumb?.length) {
        out.push({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: d.breadcrumb.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${SITE}${c.href}` })),
        });
    }
    return out;
}
