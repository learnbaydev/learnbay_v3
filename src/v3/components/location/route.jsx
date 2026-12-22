import { FloatingActions } from "@/v3/components/site/floating-actions";
import { unshipped } from "@/v3/content/locations/course-city/unshipped";
import { RevealHeads } from "@/v3/components/home/reveal-heads";
import lazy from "@/v3/styles/lazy-sections.module.css";
import { BANGALORE_AI_PATH, BANGALORE_FDE_PATH, getBangaloreFde, getFdeCity, getLocation } from "@/v3/content/locations";

/** The WhatsApp chat the floating button opens on pages whose data has no `whatsappLauncher` of its own. */
export const WHATSAPP_LAUNCHER = "https://api.whatsapp.com/send/?phone=%2B916366841343&text&type=phone_number&app_absent=0";

/** overrides the root layout's preview noindex for a finished page */
export const INDEXABLE = {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
};
import { locationJsonLd, locationMetadata } from "@/v3/content/locations/json-ld";
import { LocationProgramPage } from "./location-page";
import { MastersProgramPage } from "./masters-page";
import { upcoming } from "@/v3/content/locations/batches";
import { gateFdeLinks } from "@/v3/content/fde-release";

const ld = (o) => ({ __html: JSON.stringify(o).replace(/</g, "\\u003c") });

/**
 * learnbay_v3 port of the source route module (app router `[place]/[slug]`): the page file under
 * src/pages calls getLocationStaticProps() for the date-dependent batches and renders <LocationView>.
 * The page data itself is read synchronously (it carries functions, so it cannot travel as props).
 */
export function getLocationPage(area, place, slug) {
    return getLocation(area, place, slug);
}

/** the Bangalore FDE city page (its own route, built on the AI page's data) */
export function getFdeLocationPage() {
    return getBangaloreFde();
}

/** an FDE city page after Bangalore (7 Dec 2026 release: India, Hyderabad), built on its base AI page's data */
export function getFdeCityPage(place) {
    return getFdeCity(place);
}

const FDE_CITY_PATH = /^\/artificial-intelligence\/forward-deployed-engineer-course-in-[a-z]+$/;

export function locationPageMetadata(d) {
    // the finished Bangalore AI and FDE pages are indexable (client, 3 Dec 2026), and so is every FDE city page
    // (India and Hyderabad: client, 7 Dec 2026)
    if (d.path === BANGALORE_AI_PATH || d.path === BANGALORE_FDE_PATH || FDE_CITY_PATH.test(d.path))
        return { ...locationMetadata(d), robots: INDEXABLE };
    // release 2026-12-11: the course-city pages and the MSc pages carry their own robots (live URLs: index, follow;
    // a new URL: noindex until the client approves it)
    // no meta keywords on the finished v3 pages (client, 3 and 4 Dec 2026): the MSc data carries live keywords
    if (d.meta.robots === "index, follow")
        return { ...locationMetadata(d), keywords: undefined, robots: INDEXABLE };
    if (d.meta.robots === "noindex, nofollow")
        return { ...locationMetadata(d), keywords: undefined, robots: { index: false, follow: false } };
    // the MSc pages keep the live robots ("ALL", sent site-wide by _document)
    if (isMastersPage(d)) return { ...locationMetadata(d), keywords: undefined };
    return locationMetadata(d);
}

/**
 * Release 2026-12-11 (set existing-pages): a course-city page (AI, DS, ML city and country pages) is its live page's
 * data run through its city file's apply function. Each page file imports only its own data and city file, so no
 * page ships another page's data.
 */
export function courseCityPage(base, apply) {
    // learnbay_v3: links to sets not shipped yet are taken out (course-city/unshipped.js)
    return unshipped(apply(structuredClone(base)));
}

/** the online MSc (Woolf) pages: their own Woolf-style template on the approved live copy (client, 10 Dec 2026) */
export const isMastersPage = (d) => /^masters?-degree-in-/.test(d.slug);

/** A master's page body: the approved copy in the Woolf-style template, with a breadcrumb (visible + BreadcrumbList).
 *  The learnbay_v3 Navbar / Footer wrap it in the page file. */
export function MastersView({ d: page }) {
    const d = {
        ...page,
        breadcrumb: page.breadcrumb ?? [
            { name: "Home", href: "/" },
            { name: "Data Science Courses", href: "/data-science-courses" },
            { name: page.hero.h1.replace(/,\s*awarded by Woolf$/i, ""), href: page.path },
        ],
    };
    return (<div className="v9">
      {locationJsonLd(d, { onsite: null, online: null }).map((o, i) => (<script key={i} type="application/ld+json" dangerouslySetInnerHTML={ld(o)}/>))}
      <div id="main">
        <MastersProgramPage d={d}/>
      </div>
      <FloatingActions whatsapp={WHATSAPP_LAUNCHER}/>
      <RevealHeads />
    </div>);
}

/** next batch dates (the next 3 months), from the page's own list; recomputed hourly (ISR). */
export function locationBatches(d) {
    return upcoming(d.extra?.batches ?? []);
}

/** The city page body (the learnbay_v3 Navbar / Footer wrap it in the page file). */
export function LocationView({ d: page, batches }) {
    // no links to FDE pages that are not in this build (each FDE page ships from its own date branch)
    const d = gateFdeLinks(page);
    const next = {
        onsite: batches.find((b) => b.mode !== "Live online")?.start ?? null,
        online: batches.find((b) => b.mode !== "Classroom")?.start ?? null,
    };
    return (<div className="v9">
      {locationJsonLd(d, next).map((o, i) => (<script key={i} type="application/ld+json" dangerouslySetInnerHTML={ld(o)}/>))}
      {/* lazy.main: sections 2-5 skip rendering until near the viewport, as the later ones already do (mobile speed) */}
      <div id="main" className={lazy.main}>
        <LocationProgramPage d={d} batches={batches}/>
      </div>
      {/* pages with a hero demo form: the sticky bar opens it in a popup ("lb:demo" = DEMO_EVENT in skill-gap-cta.tsx) */}
      <FloatingActions {...(d.extra
        ? { sticky: { label: d.extra.stickyLabel, ...(d.extra.heroForm ? { event: "lb:demo" } : {}) }, whatsappText: d.extra.whatsappText, whatsapp: d.extra.whatsappLauncher }
        : {})}/>
      <RevealHeads />
    </div>);
}
