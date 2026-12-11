import { FloatingActions } from "@/v3/components/site/floating-actions";
import { RevealHeads } from "@/v3/components/home/reveal-heads";
import { BANGALORE_AI_PATH, BANGALORE_FDE_PATH, getBangaloreFde, getFdeCity, getLocation } from "@/v3/content/locations";

/** overrides the root layout's preview noindex for a finished page */
export const INDEXABLE = {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
};
import { locationJsonLd, locationMetadata } from "@/v3/content/locations/json-ld";
import { LocationProgramPage } from "./location-page";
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
    return d.path === BANGALORE_AI_PATH || d.path === BANGALORE_FDE_PATH || FDE_CITY_PATH.test(d.path) ? { ...locationMetadata(d), robots: INDEXABLE } : locationMetadata(d);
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
      <div id="main">
        <LocationProgramPage d={d} batches={batches}/>
      </div>
      {/* pages with a hero demo form: the sticky bar opens it in a popup ("lb:demo" = DEMO_EVENT in skill-gap-cta.tsx) */}
      <FloatingActions {...(d.extra
        ? { sticky: { label: d.extra.stickyLabel, ...(d.extra.heroForm ? { event: "lb:demo" } : {}) }, whatsappText: d.extra.whatsappText, whatsapp: d.extra.whatsappLauncher }
        : {})}/>
      <RevealHeads />
    </div>);
}
