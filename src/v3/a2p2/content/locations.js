import { asset } from "@/v3/a2p2/lib/asset";
const MARK = {
    ibm: { src: asset("/images/figma/partner-ibm.webp"), alt: "IBM", width: 181, height: 68 },
    microsoft: { src: asset("/images/figma/partner-microsoft.webp"), alt: "Microsoft", width: 306, height: 68 },
    // the client's IIT Patna Vishlesan I-Hub Foundation lockup (3 Dec 2026), outer white made transparent
    iitPatna: { src: asset("/images/iit-patna-vishlesan-logo.webp"), alt: "IIT Patna Vishlesan I-Hub Foundation", width: 632, height: 172 },
    nasscom: { src: asset("/images/figma/partner-nasscom.webp"), alt: "NASSCOM", width: 475, height: 68 },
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
