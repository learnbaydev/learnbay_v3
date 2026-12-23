import Navbar from '@/components/Global/Navbar/Navbar';
import Footer from '@/components/Global/Footer/Footer';
import { V3Root } from '@/v3/V3Root';
import { MetaHead } from '@/v3/lib/meta-head';
import { FloatingActions } from '@/v3/components/site/floating-actions';
import { RevealHeads } from '@/v3/components/home/reveal-heads';
import { CloudV2Page } from '@/v3/components/cloud-v2/cloud-v2-page';
import { INDEXABLE, WHATSAPP_LAUNCHER } from '@/v3/components/location/route';
import { programJsonLd, programMetadata } from '@/v3/content/programs/json-ld';
import { itopsCopy } from '@/v3/components/cloud-v2/copy/cloud-computing-and-devops-for-it-support-and-it-operations';
import { cloudComputingAndDevopsForItSupportAndItOperations as course } from '@/v3/content/programs/cloud-computing-and-devops-for-it-support-and-it-operations';
import { withBrochure } from '@/v3/components/cloud-v2/brochure';
import { withoutIbm } from '@/v3/components/cloud-v2/without-ibm';
import { itopsSyllabus } from '@/v3/components/cloud-v2/syllabus/it-support-and-it-operations';
import styles from '@/v3/styles/cloud-role.module.css';
import flush from '@/v3/styles/flush-top.module.css';

// the hero sits right under the Navbar (no strip of page colour above it)
const rootStyles = { ...styles, root: `${styles.root} ${flush.flush}` };

/*
 * Cloud & DevOps for IT support and IT operations: the reference's V2 page (website_2027 CND_OtherPagesANDblogs, 22 Dec 2026), in the FDE
 * course page's design, with the 2027 role brochure's syllabus, capstones, eligibility, career support, admission and
 * FAQ, and no IBM. Between the site's own Navbar and Footer, with no version switch. Indexable (client, 22 Dec 2026:
 * "All these pages shall be indexable").
 */
const data = withBrochure(withoutIbm({ ...course, syllabus: { ...course.syllabus, modules: itopsSyllabus } }, "IT Operations"), 'itops');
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

export default function CloudComputingAndDevopsForItSupportAndItOperationsPage() {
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
              copy={itopsCopy}
              source="program:/cloud-and-devops/cloud-computing-and-devops-for-it-support-and-it-operations"
              syllabusFrom={1}
              fit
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
