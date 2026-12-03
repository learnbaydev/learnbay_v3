import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import { CounsellingProvider } from "@/v3/components/site/counselling-provider";
import { NoPinchZoom } from "@/v3/components/site/no-pinch-zoom";
import { V3_PORTAL_ID } from "@/v3/lib/portal";

/* The source site's root layout, as a wrapper: its two fonts (same CSS variables), the counselling
   dialog provider, and the no-pinch-zoom guard. Everything inside is styled only by the page's scoped
   CSS module (styles.root), so nothing here touches the learnbay_v3 Navbar, Footer or other pages. */

/* Plus Jakarta Sans (the client's Figma face) for everything. */
const jakarta = Plus_Jakarta_Sans({
    variable: "--font-jakarta",
    subsets: ["latin"],
    display: "swap",
});

/* The one italic serif line over the counselling photo. Not preloaded. */
const serif = Instrument_Serif({
    variable: "--font-instrument",
    subsets: ["latin"],
    weight: "400",
    style: "italic",
    display: "swap",
    preload: false,
});


export function V3Root({ styles, children }) {
    return (
        <div className={`${styles.root} ${jakarta.variable} ${serif.variable}`}>
            <NoPinchZoom />
            <CounsellingProvider>{children}</CounsellingProvider>
            <div id={V3_PORTAL_ID} className={styles.portal} />
        </div>
    );
}
