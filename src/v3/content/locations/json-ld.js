import { organizationJsonLd, SITE } from "@/v3/content/home";
import { feePrice, labFor } from "./index";

const LOGO = "https://learnbay-wb.s3.ap-south-1.amazonaws.com/main/learnbayMain/learnbay-logo.png";

/** Live title, description, canonical, keywords and OG/Twitter tags. */
export function locationMetadata(d) {
    const m = d.meta;
    const ogTitle = m.ogTitle || m.title;
    const ogDescription = m.ogDescription || m.description;
    // our own 1200x630 share images carry their size; live CDN images keep just the URL
    const own = m.ogImage && /\/images\/.*og-/.test(m.ogImage);
    const type = m.ogImage && /\.webp$/.test(m.ogImage) ? { type: "image/webp" } : {};
    const images = m.ogImage ? [{ url: m.ogImage, alt: ogTitle, ...type, ...(own ? { width: 1200, height: 630 } : {}) }] : undefined;
    return {
        title: m.title,
        description: m.description,
        keywords: m.keywords || undefined,
        alternates: { canonical: m.canonical },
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
    for (const type of d.ld.types) {
        if (type === "Course") {
            out.push({
                "@context": "https://schema.org",
                "@type": "Course",
                name: d.meta.title,
                description: d.meta.description,
                url: d.meta.canonical,
                provider: { "@type": "Organization", name: "Learnbay", sameAs: `${SITE}/` },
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
            out.push(organizationJsonLd);
        }
    }
    return out;
}
