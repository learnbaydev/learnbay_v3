import Navbar from '@/components/Global/Navbar/Navbar';
import Footer from '@/components/Global/Footer/Footer';
import { V3Root } from '@/v3/V3Root';
import { MetaHead } from '@/v3/lib/meta-head';
import { collabMarks } from '@/v3/content/locations';
import {
  courseCityPage,
  locationBatches,
  locationPageMetadata,
  LocationView,
} from '@/v3/components/location/route';
import base from '@/v3/content/locations/data/datascience__hyderabad__artificial-intelligence-ai-course-training-hyderabad.json';
import { applyHyderabadAi } from '@/v3/content/locations/course-city/cities/ai-hyderabad';
import styles from '@/v3/styles/city.module.css';

/*
 * /datascience/hyderabad/artificial-intelligence-ai-course-training-hyderabad: the v3 design (release 2026-12-11, set existing-pages, ported from the reference repo's course-city kit),
 * between the site's own Navbar and Footer. The page is this URL's live data run through
 * src/v3/content/locations/course-city/cities/ai-hyderabad.js; only the date-dependent batch list comes through
 * getStaticProps (re-checked hourly so past batches drop off).
 */
const build = () => courseCityPage(base, applyHyderabadAi);

export default function ArtificialIntelligenceAiCourseTrainingHyderabadPage({ batches }) {
  const d = build();
  // the hero's partner marks, preloaded as on the source page
  const preloads = collabMarks(d).map((m) => ({ href: m.src }));
  return (
    <>
      <MetaHead m={locationPageMetadata(d)} preloads={preloads}>
        <link
          rel="icon"
          href="https://d32and0ii3b8oy.cloudfront.net/web/s3_main/cloud-computing/website-icon.webp"
        />
      </MetaHead>
      <Navbar popup={true} dataScience={true} interstedInHide={true} />
      <V3Root styles={styles}>
        <LocationView d={d} batches={batches} />
      </V3Root>
      <Footer />
    </>
  );
}

export function getStaticProps() {
  return { props: { batches: locationBatches(build()) }, revalidate: 3600 };
}
