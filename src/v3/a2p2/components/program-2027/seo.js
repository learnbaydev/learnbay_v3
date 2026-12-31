import { asset } from "@/v3/a2p2/lib/asset";
/**
 * What the 15 A2P2 pages (the 2027 program pages, AI Practitioner V3, About Us and Contact Us) add to their metadata:
 * - indexable (client, 31 Dec 2026: "Remove noindex on all these pages, these shall be indexed"). This overrides the root
 *   layout's preview noindex; next.config.ts leaves these addresses out of its X-Robots-Tag header too.
 * - their own share picture, 1200 x 630 (public/images/share), and og:site_name and og:locale (SEO audit, 31 Dec 2026).
 */
export const INDEXABLE_2027 = {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
};
/** each page's share picture, by the page's key */
export const SHARE = {
    reviews: "Learnbay Reviews",
    "ai-engineering": "AI Engineering with GenAI & Agentic AI, Learnbay",
    "data-professionals": "AI for Data Professionals, Learnbay",
    "data-science": "Advanced Data Science and GenAI Master Certification Program, Learnbay",
    analytics: "Data & Business Analytics with GenAI, Learnbay",
    security: "AI Security & Governance, Learnbay",
    "genai-master": "GenAI and Agentic AI Master Program, Learnbay",
    managers: "AI for Managers & Leaders, Learnbay",
    hr: "AI for HR Professionals, Learnbay",
    marketing: "AI for Marketing Professionals, Learnbay",
    finance: "AI for Banking and Finance, Learnbay",
    operations: "AI for Manufacturing & Supply Chain, Learnbay",
    healthcare: "AI for Healthcare Professionals, Learnbay",
    "applied-ai": "AI Practitioner Master Certification, Learnbay",
    about: "About Learnbay",
    contact: "Contact Learnbay",
};
export function p27Metadata(m, key) {
    const images = [{ url: asset(`/images/share/p27-${key}.jpg`), width: 1200, height: 630, alt: SHARE[key] }];
    return {
        ...m,
        robots: INDEXABLE_2027,
        openGraph: { ...(m.openGraph ?? {}), siteName: "Learnbay", locale: "en_IN", images },
        twitter: { ...(m.twitter ?? {}), card: "summary_large_image", images },
    };
}
