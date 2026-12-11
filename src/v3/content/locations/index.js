import { ASSET } from "@/v3/lib/asset";
import { labsSection } from "@/v3/content/contact";
import { locationIndex } from "./registry";
import { applyBangaloreAi, BANGALORE_AI_PATH } from "./pilot/bangalore-ai";
import { applyBangaloreFde, BANGALORE_FDE_PATH } from "./pilot/bangalore-fde";
import { applyFdeIndia } from "./pilot/fde-india";
import { applyFdeHyderabad } from "./pilot/fde-hyderabad";
import { applyFdePune } from "./pilot/fde-pune";
import { applyFdeDelhi } from "./pilot/fde-delhi";
import { applyFdeChennai } from "./pilot/fde-chennai";

/**
 * The Bangalore AI city page is final (client, 3 Dec 2026): one version, pilot/bangalore-ai.ts. The V2
 * working copies (URL + "-1" / "-2"), the V1/V2 toggle and the /preview/bangalore-ai routes were removed.
 */
export { BANGALORE_AI_PATH, BANGALORE_FDE_PATH };

/**
 * The Bangalore FDE city page is built on the Bangalore AI page's live data (its sibling), rewritten by
 * pilot/bangalore-fde.ts. It lives at /artificial-intelligence/forward-deployed-engineer-course-in-bangalore.
 */
const FDE_BASE_SLUG = "artificial-intelligence-ai-course-training-bangalore";

/** Synchronous in the learnbay_v3 port (pages router), like getLocation. */
export function getBangaloreFde() {
    const base = locationIndex.find((x) => x.area === "datascience" && x.place === "bangalore" && x.slug === FDE_BASE_SLUG);
    return base ? applyBangaloreFde(structuredClone(base.load())) : null;
}
const FDE_CITIES = {
    // ---- release 2026-12-07: India, Hyderabad ----
    india: { base: FDE_BASE_SLUG, apply: applyFdeIndia },
    hyderabad: { base: "artificial-intelligence-ai-course-training-hyderabad", apply: applyFdeHyderabad },
    // ---- release 2026-12-08: Pune ----
    pune: { base: "artificial-intelligence-ai-course-training-pune", apply: applyFdePune },
    // ---- release 2026-12-09: Delhi ----
    delhi: { base: "artificial-intelligence-ai-course-training-delhi", apply: applyFdeDelhi },
    // ---- release 2026-12-10: Chennai ----
    chennai: { base: "artificial-intelligence-ai-course-training-chennai", apply: applyFdeChennai },
    // ---- end of release slots ----
};

/** every FDE location page in this build ("bangalore" has its own route), for content/fde-release.ts */
export const FDE_PAGES_BUILT = new Set(["bangalore", ...Object.keys(FDE_CITIES)]);

/** Synchronous in the learnbay_v3 port (pages router), like getBangaloreFde. */
export function getFdeCity(place) {
    const e = FDE_CITIES[place];
    if (!e)
        return null;
    const placeOfBase = e.base === FDE_BASE_SLUG ? "bangalore" : place;
    const base = locationIndex.find((x) => x.area === "datascience" && x.place === placeOfBase && x.slug === e.base);
    if (!base)
        return null;
    return e.apply(structuredClone(base.load()));
}

/** /artificial-intelligence/forward-deployed-engineer-course-in-india */
export const getFdeIndia = () => getFdeCity("india");
/** /artificial-intelligence/forward-deployed-engineer-course-in-hyderabad */
export const getFdeHyderabad = () => getFdeCity("hyderabad");

export function locationParams(area) {
    return locationIndex.filter((e) => e.area === area).map(({ place, slug }) => ({ place, slug }));
}

/** Synchronous in the learnbay_v3 port (pages router): the page reads it during render, not via props,
 *  because the composed page data carries functions (extra.jsonLd). */
export function getLocation(area, place, slug) {
    const e = locationIndex.find((x) => x.area === area && x.place === place && x.slug === slug);
    if (!e)
        return null;
    const d = structuredClone(e.load());
    // pages rewritten from an SEO brief (live copy + the brief's changes)
    return d.path === BANGALORE_AI_PATH ? applyBangaloreAi(d) : d;
}

/** Counselling-form preset for each area. */
export const areaInterest = {
    datascience: "Data Science & AI Courses",
    "cloud-and-devops": "Cloud Computing & DevOps",
    fullstack: "Data Structure Algorithms & System Design",
};

export function labFor(d) {
    return d.labId ? (labsSection.labs.find((l) => l.id === d.labId) ?? null) : null;
}

/** Visible fee → schema price + currency: "₹1,20,000" → 120000 INR, "$3500" → 3500 USD. */
export function feePrice(amount) {
    if (!amount)
        return null;
    const n = Number(amount.replace(/[^\d.]/g, ""));
    if (!n)
        return null;
    const currency = amount.includes("₹") ? "INR" : amount.includes("$") ? "USD" : amount.includes("€") ? "EUR" : "INR";
    return { price: String(n), currency };
}

/** "…can avail upto 25% scholarship…" → "25%" */
export function scholarshipCap(body) {
    return body?.match(/up ?to (\d+%)/i)?.[1] ?? null;
}
const MARK = {
    ibm: { src: `${ASSET}/images/figma/partner-ibm.webp`, alt: "IBM", width: 181, height: 68 },
    microsoft: { src: `${ASSET}/images/figma/partner-microsoft.webp`, alt: "Microsoft", width: 306, height: 68 },
    // the client's IIT Patna Vishlesan I-Hub Foundation lockup (3 Dec 2026), outer white made transparent
    iitPatna: { src: `${ASSET}/images/iit-patna-vishlesan-logo.webp`, alt: "IIT Patna Vishlesan I-Hub Foundation", width: 632, height: 172 },
    nasscom: { src: `${ASSET}/images/figma/partner-nasscom.webp`, alt: "NASSCOM", width: 475, height: 68 },
};

/* the home page's optical sizes for the two marks that read too big / too small at 28px */
const OPTICAL = { nasscom: 20, iitPatna: 34 };

/**
 * The live "In Collaboration With" artwork is a single flattened image built for a dark band
 * (white marks, baked-in borders). On the light hero we show the same partners with the site's
 * colour marks. The IIT Patna artwork shows IIT Patna and IBM (its live alt text says Microsoft).
 */
/** the named partner marks, in order, at the home page's optical sizes (also used by program pages) */
export const marksFor = (keys) => keys.map((k) => ({ ...MARK[k], h: OPTICAL[k] }));

export function collabMarks(d) {
    // a page can name its partners (SEO-brief pages); otherwise translate the live artwork
    if (d.extra?.collab)
        return marksFor(d.extra.collab);
    return d.hero.collabLogos.flatMap((l) => {
        if (/ibm%26microsoft|ibm&microsoft/i.test(l.src))
            return [MARK.ibm, MARK.microsoft];
        if (/DABAImage/i.test(l.src))
            return [MARK.iitPatna, MARK.ibm];
        if (/ibm-single/i.test(l.src))
            return [MARK.ibm];
        return [{ src: l.src, alt: l.alt, width: l.width ?? 127, height: l.height ?? 51 }];
    });
}
