import { Instrument_Serif, Plus_Jakarta_Sans } from "next/font/google";
import Navbar from "@/components/Global/Navbar/Navbar";
import Footer from "@/components/Global/Footer/Footer";
import { RevealHeads } from "@/v3/components/home/reveal-heads";
import { WHATSAPP_LAUNCHER } from "@/v3/components/location/route";
import { MetaHead } from "@/v3/lib/meta-head";
import { V3_PORTAL_ID } from "@/v3/lib/portal";
import { CounsellingProvider } from "@/v3/a2p2/components/site/counselling-provider";
import { FloatingActions } from "@/v3/a2p2/components/site/floating-actions";
import flush from "@/v3/styles/flush-top.module.css";

/*
 * The frame of the 2027 pages (branch A2P2-31-Dec of the reference site): the 13 program pages, About us, Contact us and
 * Reviews. The site's own Navbar and Footer around the page, the page's scoped stylesheet, its fonts, and the 2027
 * counselling popup (src/v3/a2p2 keeps its own copies of the shared parts, so every other page stays as it was).
 * No meta keywords on the v3 pages (house rule).
 */
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });
const serif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: "italic",
  display: "swap",
  preload: false,
});

const ld = (o) => ({ __html: JSON.stringify(o).replace(/</g, "\\u003c") });

/**
 * `fullBleed`: the hero starts right under the Navbar. `fv4`: the program pages' button fixes.
 * `jsonLd`: schema objects (the program page component adds its own).
 */
export function PageShell({ metadata, themeColor, styles, fullBleed = false, fv4 = false, jsonLd = [], mainClassName, children }) {
  const { keywords: _keywords, ...m } = metadata;
  return (
    <>
      <MetaHead m={m} themeColor={themeColor} zoom>
        <link
          rel="icon"
          href="https://d32and0ii3b8oy.cloudfront.net/web/s3_main/cloud-computing/website-icon.webp"
        />
      </MetaHead>
      <Navbar popup={true} dataScienceCounselling={true} interstedInHide={true} />
      <div className={`${styles.root} ${fullBleed ? flush.flush : ""} ${jakarta.variable} ${serif.variable}`}>
        <CounsellingProvider>
          <div className={fv4 ? "v9 fv4-page" : "v9"}>
            {jsonLd.map((o, i) => (
              <script key={i} type="application/ld+json" dangerouslySetInnerHTML={ld(o)} />
            ))}
            <div id="main" className={mainClassName}>
              {children}
            </div>
            <FloatingActions whatsapp={WHATSAPP_LAUNCHER} />
            <RevealHeads />
          </div>
        </CounsellingProvider>
        <div id={V3_PORTAL_ID} className={styles.portal} />
      </div>
      <Footer />
    </>
  );
}
