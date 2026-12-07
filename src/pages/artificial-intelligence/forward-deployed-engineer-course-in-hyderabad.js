import Navbar from '@/components/Global/Navbar/Navbar';
import Footer from '@/components/Global/Footer/Footer';
import { V3Root } from '@/v3/V3Root';
import { MetaHead } from '@/v3/lib/meta-head';
import { ASSET } from '@/v3/lib/asset';
import {
  getFdeCityPage,
  locationBatches,
  locationPageMetadata,
  LocationView,
} from '@/v3/components/location/route';
import styles from '@/v3/styles/city.module.css';

/*
 * Forward Deployed Engineer Course in Hyderabad: the v3 design (ported from the 2027 site's 7 Dec 2026 FDE release),
 * between the site's own Navbar and Footer. The page data is src/v3/content/locations/pilot/fde-hyderabad.js on the
 * shared fde-city-kit.js, built on the Hyderabad AI page's base data; only the date-dependent batch list comes
 * through getStaticProps (re-checked hourly so past batches drop off).
 */

// the hero's partner marks, preloaded as on the source page
const PRELOADS = [
  'iit-patna-vishlesan-logo.webp',
  'figma/partner-ibm.webp',
  'figma/partner-microsoft.webp',
  'figma/partner-nasscom.webp',
].map((f) => ({ href: `${ASSET}/images/${f}` }));

export default function FdeCourseHyderabad({ batches }) {
  const d = getFdeCityPage('hyderabad');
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
  return { props: { batches: locationBatches(getFdeCityPage('hyderabad')) }, revalidate: 3600 };
}
