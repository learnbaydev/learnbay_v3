import Navbar from '@/components/Global/Navbar/Navbar';
import Footer from '@/components/Global/Footer/Footer';
import { V3Root } from '@/v3/V3Root';
import { MetaHead } from '@/v3/lib/meta-head';
import { FloatingActions } from '@/v3/components/site/floating-actions';
import { RevealHeads } from '@/v3/components/home/reveal-heads';
import { Fde10MonthPage } from '@/v3/components/fde-10-month/fde-10-month-page';
import { INDEXABLE, WHATSAPP_LAUNCHER } from '@/v3/components/location/route';
import { programJsonLd, programMetadata } from '@/v3/components/fde-10-month/kit/content/programs/json-ld';
import { fde10Program } from '@/v3/content/programs/fde-10-month/program';
import styles from '@/v3/styles/fde-career-transition.module.css';
import flush from '@/v3/styles/flush-top.module.css';

// the hero sits right under the Navbar (no strip of page colour above it)
const rootStyles = { ...styles, root: `${styles.root} ${flush.flush}` };

/*
 * The FDE Career Transition Program (10 months, its 2027 brochure), from the reference's FDEAccelerator branch (client,
 * 22 Dec 2026). Indexable (client: "Make it indexable"), in the sitemap and llms.txt, not in the menu. Between the site's
 * own Navbar and Footer, with the site's WhatsApp button. The page uses its own copies of the shared parts it was built on
 * (src/v3/components/fde-10-month/kit), so the FDE Accelerator page and every other page stay as they were.
 * No meta keywords on the v3 pages (house rule).
 */
const { keywords: _keywords, ...base } = programMetadata(fde10Program);
const metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [{ url: fde10Program.meta.ogImage }] },
  twitter: { ...base.twitter, images: [{ url: fde10Program.meta.ogImage }] },
  robots: INDEXABLE,
};
const ld = (o) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') });

export default function FdeCareerTransitionProgramPage() {
  return (
    <>
      <MetaHead m={metadata}>
        <link
          rel="icon"
          href="https://d32and0ii3b8oy.cloudfront.net/web/s3_main/cloud-computing/website-icon.webp"
        />
      </MetaHead>
      <Navbar popup={true} dataScienceCounselling={true} interstedInHide={true} />
      <V3Root styles={rootStyles}>
        <div className="v9 fv4-page">
          {programJsonLd(fde10Program).map((o, i) => (
            <script key={i} type="application/ld+json" dangerouslySetInnerHTML={ld(o)} />
          ))}
          <div id="main">
            <Fde10MonthPage />
          </div>
          <FloatingActions whatsapp={WHATSAPP_LAUNCHER} />
          <RevealHeads />
        </div>
      </V3Root>
      <Footer />
    </>
  );
}
