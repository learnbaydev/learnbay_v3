/**
 * Learnbay organisation facts as published on the live site (footer + the live Organization JSON-LD).
 * Used by the company, legal and hub pages, and (as ORG_NODE) by every blog and city page. numberOfEmployees comes
 * from the live markup, so this one block can replace the second, unnamed Organization block (SEO check, Dec 2026).
 */
export const SITE = "https://www.learnbay.co";
export const CDN = "https://d32and0ii3b8oy.cloudfront.net";
export const orgFacts = {
    name: "Learnbay",
    legalName: "Learnvista Pvt. Ltd.",
    email: "contacts@learnbay.co",
    financeEmail: "finance@learnbay.co",
    phoneDisplay: "(+91) 77956 87988",
    phoneHref: "tel:+917795687988",
    address: "Learnbay, 2nd Floor, 6, Outer Ring Rd, Dollar Scheme Colony, 1st Phase, BTM 1st Stage, Bengaluru, Karnataka 560068",
};
/** The live Organization node (same fields as learnbay.co), with a stable @id so pages can reference it. */
export const organizationLd = {
    "@type": "Organization",
    "@id": `${SITE}/#organization`,
    name: "Learnbay",
    url: `${SITE}/`,
    logo: "https://learnbay-wb.s3.ap-south-1.amazonaws.com/main/learnbayMain/learnbay-logo.png",
    description: "Achieve your professional goals with Learnbay's IBM, Microsoft, and IIT-certified Data Science, Gen AI & Agentic AI courses. Enroll now.",
    sameAs: [
        "https://www.facebook.com/learnbay/",
        "https://twitter.com/Learnbay",
        "https://www.instagram.com/learnbayofficial/",
        "https://www.youtube.com/channel/UC-ntE_GnjjiUuKYqih9ENYA",
        "https://www.linkedin.com/company/learnbay/",
    ],
    address: {
        "@type": "PostalAddress",
        streetAddress: "2nd Floor, 6, Outer Ring Rd, Dollar Scheme Colony, 1st Phase, BTM 1st Stage",
        addressLocality: "Bangalore",
        addressRegion: "Karnataka",
        postalCode: "560068",
        addressCountry: "IN",
    },
    numberOfEmployees: { "@type": "QuantitativeValue", value: 265 },
    contactPoint: { "@type": "ContactPoint", email: "contacts@learnbay.co", telephone: "(+91) 77956 87988" },
};
/** Serialises JSON-LD safely (no closing script tags inside the payload). */
export const ldHtml = (o) => ({ __html: JSON.stringify(o).replace(/</g, "\\u003c") });
/** Standard Next metadata for a live company page. */
export function pageMetadata(m) {
    return {
        title: m.title,
        description: m.description,
        alternates: { canonical: m.canonical },
        openGraph: { url: m.canonical, type: "website", siteName: "Learnbay", title: m.title, description: m.description, ...(m.image ? { images: [m.image] } : {}) },
        twitter: { card: (m.image ? "summary_large_image" : "summary"), site: "@Learnbay", title: m.title, description: m.description, ...(m.image ? { images: [m.image] } : {}) },
    };
}
