import Navbar from '@/components/Global/Navbar/Navbar';
import Footer from '@/components/Global/Footer/Footer';
import { V3Root } from '@/v3/V3Root';
import { MetaHead } from '@/v3/lib/meta-head';
import { FloatingActions } from '@/v3/components/site/floating-actions';
import { RevealHeads } from '@/v3/components/home/reveal-heads';
import { ClassicProgramPage } from '@/v3/components/program-classic/classic-page';
import { ORG_NODE } from '@/v3/components/article-copy/json-ld';
import { INDEXABLE, WHATSAPP_LAUNCHER } from '@/v3/components/location/route';
import { classicJsonLd, classicMetadata } from '@/v3/content/program-classic/json-ld';
// audit patch (10 Dec 2026) over the generated page: house rules, heading order, India-wide sections
import { dataScienceCourseTrainingInIndiaPage as data } from '@/v3/content/program-classic/data-science-course-training-in-india-patch';
import styles from '@/v3/styles/classic.module.css';

/*
 * Data Science Course Training in India (the DS India hub): the v3 "classic program" design (release 2026-12-11,
 * set existing-pages, ported from the reference repo), between the site's own Navbar and Footer. Copy and schema
 * come from src/v3/content/program-classic/data-science-course-training-in-india(-patch).js.
 */
// the share tags the page missed (SEO check, 17 Dec 2026)
const base = classicMetadata(data);
const image = { url: data.meta.ogImage, width: 1200, height: 630, type: 'image/webp', alt: data.meta.title };
const metadata = {
  ...base,
  openGraph: { ...base.openGraph, siteName: 'Learnbay', locale: 'en_IN', images: [image] },
  twitter: { ...base.twitter, images: [{ url: image.url, alt: image.alt }] },
  other: { 'twitter:domain': 'learnbay.co', 'twitter:url': data.meta.canonical },
};
const SCHEDULE = (duration, repeatCount, byDay) => ({
  '@type': 'Schedule',
  duration,
  repeatFrequency: 'Weekly',
  repeatCount,
  byDay: byDay.map((d) => `https://schema.org/${d}`),
  scheduleTimezone: 'Asia/Kolkata',
});
/** Course names Learnbay by @id (the Organization below) and its online instance. */
const course = (o) =>
  o['@type'] === 'Course'
    ? {
        ...o,
        inLanguage: 'en-IN',
        provider: { '@id': ORG_NODE['@id'] },
        // courseSchedule from the page's study-week section (Semrush, 18 Dec 2026: a CourseInstance needs a schedule or
        // workload): weekdays 2 hours a day Monday to Friday, weekends 3.5 hours a day; the length is the entry
        // program's (Foundational, 6 months on weekdays, 8 on weekends)
        hasCourseInstance: [
          { '@type': 'CourseInstance', name: 'Live online, weekday batch', courseMode: 'Online', courseSchedule: SCHEDULE('PT10H', 26, ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']) },
          { '@type': 'CourseInstance', name: 'Live online, weekend batch', courseMode: 'Online', courseSchedule: SCHEDULE('PT7H', 35, ['Saturday', 'Sunday']) },
        ],
      }
    : o;
const ld = (o) => ({ __html: JSON.stringify(o).replace(/</g, '\\u003c') });

export default function DataScienceCourseTrainingInIndiaPage() {
  return (
    <>
      <MetaHead m={{ ...metadata, robots: INDEXABLE }}>
        <link
          rel="icon"
          href="https://d32and0ii3b8oy.cloudfront.net/web/s3_main/cloud-computing/website-icon.webp"
        />
      </MetaHead>
      <Navbar popup={true} dataScience={true} interstedInHide={true} />
      <V3Root styles={styles}>
        <div className="v9">
          {/* + the full Learnbay Organization (5 official profiles), as on the city pages (final audit, 10 Dec 2026) */}
          {[...classicJsonLd(data).map(course), { '@context': 'https://schema.org', ...ORG_NODE }].map((o, i) => (
            <script key={i} type="application/ld+json" dangerouslySetInnerHTML={ld(o)} />
          ))}
          <div id="main">
            <ClassicProgramPage d={data} />
          </div>
          <FloatingActions whatsapp={WHATSAPP_LAUNCHER} />
          <RevealHeads />
        </div>
      </V3Root>
      <Footer />
    </>
  );
}
