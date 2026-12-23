import Navbar from '@/components/Global/Navbar/Navbar';
import Footer from '@/components/Global/Footer/Footer';
import { V3Root } from '@/v3/V3Root';
import { MetaHead } from '@/v3/lib/meta-head';
import { FloatingActions } from '@/v3/components/site/floating-actions';
import { RevealHeads } from '@/v3/components/home/reveal-heads';
import { CloudV2Page } from '@/v3/components/cloud-v2/cloud-v2-page';
import {
  mastersCopyV2,
  mastersDataV2,
} from '@/v3/components/cloud-v2/copy/ai-powered-cloud-devops-masters-certification-v2';
import { INDEXABLE, WHATSAPP_LAUNCHER } from '@/v3/components/location/route';
import { programJsonLd, programMetadata } from '@/v3/content/programs/json-ld';
import { aiPoweredCloudDevopsMastersCertification } from '@/v3/content/programs/ai-powered-cloud-devops-masters-certification';
import styles from '@/v3/styles/cloud.module.css';
import flush from '@/v3/styles/flush-top.module.css';

// the hero sits right under the Navbar (no strip of page colour above it)
const rootStyles = { ...styles, root: `${styles.root} ${flush.flush}` };

/*
 * AI-Powered Cloud & DevOps Masters (CloudMaster): the reference's V3 page (release-2026-12-18/cloudmaster-program,
 * syllabus and figures from the final 2027 brochure), made the final page on this URL (client, 18 Dec 2026: "we will
 * accept only V3 as final"). Between the site's own Navbar and Footer, with no V1/V2/V3 switch. Copy and schema come
 * from src/v3/components/cloud-v2/copy/ai-powered-cloud-devops-masters-certification-v2.js.
 */
const data = mastersDataV2(aiPoweredCloudDevopsMastersCertification);
// no meta keywords on the v3 pages (house rule); everything else as the reference. MetaHead reads share images as
// { url } objects (the reference passes the bare URL)
const { keywords: _keywords, ...base } = programMetadata(data);
const image = { url: data.meta.ogImage };
const metadata = {
  ...base,
  openGraph: { ...base.openGraph, images: [image] },
  twitter: { ...base.twitter, images: [image] },
};
const ld = (o) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') });

export default function AiPoweredCloudDevopsMastersCertificationPage() {
  return (
    <>
      <MetaHead m={{ ...metadata, robots: INDEXABLE }}>
        <link
          rel="icon"
          href="https://d32and0ii3b8oy.cloudfront.net/web/s3_main/cloud-computing/website-icon.webp"
        />
      </MetaHead>
      <Navbar popup={true} interstedInHide={true} thankYou="/Thank-you-cloud" />
      <V3Root styles={rootStyles}>
        <div className="v9 fv4-page">
          {programJsonLd(data).map((o, i) => (
            <script key={i} type="application/ld+json" dangerouslySetInnerHTML={ld(o)} />
          ))}
          <div id="main">
            <CloudV2Page
              data={data}
              copy={mastersCopyV2}
              source="program:/cloud-and-devops/ai-powered-cloud-devops-masters-certification"
              syllabusPlain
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
