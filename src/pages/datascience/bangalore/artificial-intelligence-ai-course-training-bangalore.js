import Navbar from '@/components/Global/Navbar/Navbar';
import Footer from '@/components/Global/Footer/Footer';
import { V3Root } from '@/v3/V3Root';
import { MetaHead } from '@/v3/lib/meta-head';
import { ASSET } from '@/v3/lib/asset';
import {
  getLocationPage,
  locationBatches,
  locationPageMetadata,
  LocationView,
} from '@/v3/components/location/route';
import styles from '@/v3/styles/city.module.css';

/*
 * AI Courses & Training in Bangalore: the v3 design (ported from the 2027 site, src/v3), between the
 * site's own Navbar and Footer. The page data is composed in src/v3/content/locations; only the
 * date-dependent batch list comes through getStaticProps (re-checked hourly so past batches drop off).
 */
const AREA = 'datascience';
const PLACE = 'bangalore';
const SLUG = 'artificial-intelligence-ai-course-training-bangalore';

// the hero's partner marks, preloaded as on the source page
const PRELOADS = [
  'figma/partner-ibm.webp',
  'figma/partner-microsoft.webp',
  'iit-patna-vishlesan-logo.webp',
  'figma/partner-nasscom.webp',
].map((f) => ({ href: `${ASSET}/images/${f}` }));

export default function AiCourseBangalore({ batches }) {
  const d = getLocationPage(AREA, PLACE, SLUG);
  return (
    <>
      <MetaHead m={locationPageMetadata(d)} preloads={PRELOADS}>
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
  const d = getLocationPage(AREA, PLACE, SLUG);
  return { props: { batches: locationBatches(d) }, revalidate: 3600 };
}
