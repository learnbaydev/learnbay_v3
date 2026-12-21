import Navbar from '@/components/Global/Navbar/Navbar';
import Footer from '@/components/Global/Footer/Footer';
import { V3Root } from '@/v3/V3Root';
import { MetaHead } from '@/v3/lib/meta-head';
import { ASSET } from '@/v3/lib/asset';
import { FloatingActions } from '@/v3/components/site/floating-actions';
import { RevealHeads } from '@/v3/components/home/reveal-heads';
import { FdeV4Page } from '@/v3/components/fde-v4/fde-v4-page';
import { INDEXABLE, WHATSAPP_LAUNCHER } from '@/v3/components/location/route';
import { programJsonLd, programMetadata } from '@/v3/content/programs/json-ld';
import { fdeProgram } from '@/v3/content/programs/forward-deployed-engineer-course';
import {
  EMI_FROM,
  FDE_ACCELERATOR_COPY,
  fdeAcceleratorData,
} from '@/v3/content/programs/fde-accelerator/course';
import { FDE_PROJECTS } from '@/v3/content/programs/fde-accelerator/projects';
import { FDE_LEAD_KIT, fdeProjectSlides } from '@/v3/content/programs/fde-lead-kit';
import { fdeLinkLive } from '@/v3/content/fde-release';
import styles from '@/v3/styles/fde.module.css';
import flush from '@/v3/styles/flush-top.module.css';
import speed from '@/v3/styles/fde-roadmap-speed.module.css';

// the hero sits right under the Navbar (no strip of page colour above it)
const rootStyles = { ...styles, root: `${styles.root} ${flush.flush} ${speed.fast}` };

/*
 * The FDE course page: the Forward Deployed AI Engineer Accelerator (the 2027 brochure), from the reference's
 * FDEAccelerator branch (client, 19 Dec 2026: "make the FDE page update and live too today"). Between the site's own
 * Navbar and Footer, with the site's WhatsApp button. Words, figures, projects and schema come from
 * src/v3/content/programs/fde-accelerator; the lead kit's figures follow the brochure too.
 */
const KIT = {
  ...FDE_LEAD_KIT,
  heroFacts: [
    { title: `${EMI_FROM}/month`, sub: 'No-cost EMI' },
    { title: '350+ hiring partners', sub: 'Placement assistance' },
  ],
  heroTrust: { ...FDE_LEAD_KIT.heroTrust, learners: '40,000+ professionals upskilled' },
  feeMonthly: { amount: EMI_FROM, note: '+ GST, on no-cost EMI.' },
  projects: FDE_PROJECTS,
};
const full = fdeAcceleratorData({
  ...fdeProgram,
  projects: {
    ...fdeProjectSlides(KIT),
    note: '4 client projects for everyone, a build in every module, 1 of 5 industry capstones, an AI Co-Lab brief and your own project.',
  },
});
/* "Read the full guide" goes to /blogs/what-is-a-forward-deployed-engineer, which ships with the FDE blog set
   (4 Jan): until that blog is in the build the link is left out, then it shows by itself (content/fde-release.js) */
const data =
  full.answer?.more && !fdeLinkLive(full.answer.more.href)
    ? { ...full, answer: { ...full.answer, more: undefined } }
    : full;

/* the live page's OG/Twitter title and description, kept (as the reference); no meta keywords on the v3 pages
   (house rule). MetaHead reads share images as { url } objects. */
const OG_TITLE = 'Forward Deployed AI Engineer Program - Learnbay';
const OG_DESCRIPTION =
  'Become a Forward Deployed Engineer with Advanced AI Capabilities. Live, project-led, with a specialization track and placement assistance.';
const { keywords: _keywords, ...base } = programMetadata(data);
const image = { url: data.meta.ogImage };
const metadata = {
  ...base,
  openGraph: { ...base.openGraph, title: OG_TITLE, description: OG_DESCRIPTION, images: [image] },
  twitter: { ...base.twitter, title: OG_TITLE, description: OG_DESCRIPTION, images: [image] },
  robots: INDEXABLE,
};
/* the hero photo is the page's largest paint (a CSS background): fetch the right one with the HTML, on the same
   48rem breakpoint as the CSS */
const PRELOADS = [
  { href: `${ASSET}/images/fde-v4/hero-engineer-phone-780.webp`, media: '(max-width: 47.99rem)', fetchpriority: 'high' },
  { href: `${ASSET}/images/fde-v4/hero-engineer-1536.webp`, media: '(min-width: 48rem)', fetchpriority: 'high' },
];
const ld = (o) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') });

export default function ForwardDeployedEngineerCoursePage() {
  return (
    <>
      <MetaHead m={metadata} preloads={PRELOADS}>
        <link
          rel="icon"
          href="https://d32and0ii3b8oy.cloudfront.net/web/s3_main/cloud-computing/website-icon.webp"
        />
      </MetaHead>
      <Navbar popup={true} dataScienceCounselling={true} interstedInHide={true} />
      <V3Root styles={rootStyles}>
        {/* fv4-page: the button fixes reach the footer's buttons too (fv4.css) */}
        <div className="v9 fv4-page">
          {programJsonLd(data).map((o, i) => (
            <script key={i} type="application/ld+json" dangerouslySetInnerHTML={ld(o)} />
          ))}
          <div id="main">
            <FdeV4Page
              data={data}
              kit={KIT}
              collab={['microsoft', 'iitPatna', 'ibm', 'nasscom']}
              copy={FDE_ACCELERATOR_COPY}
            />
          </div>
          <FloatingActions whatsapp={WHATSAPP_LAUNCHER} />
          <RevealHeads />
        </div>
      </V3Root>
      <Footer />
    </>
  );
}
