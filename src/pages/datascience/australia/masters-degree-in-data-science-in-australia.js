import Navbar from '@/components/Global/Navbar/Navbar';
import Footer from '@/components/Global/Footer/Footer';
import { V3Root } from '@/v3/V3Root';
import { MetaHead } from '@/v3/lib/meta-head';
import { locationPageMetadata, MastersView } from '@/v3/components/location/route';
import base from '@/v3/content/locations/data/datascience__australia__masters-degree-in-data-science-in-australia.json';
import styles from '@/v3/styles/city.module.css';

/*
 * /datascience/australia/masters-degree-in-data-science-in-australia: the online MSc (Woolf) page in the Woolf-style v3 template (release 2026-12-11, set existing-pages,
 * ported from the reference repo), between the site's own Navbar and Footer. It renders the approved live copy as
 * is (client, 10 Dec 2026: Woolf compliance guide). Woolf's Badge and Block are hidden for now (client, 14 Dec 2026):
 * SHOW_WOOLF_EMBEDS in src/v3/components/location/masters-page.jsx brings them back.
 */
export default function MastersDegreeInDataScienceInAustraliaPage() {
  const d = structuredClone(base);
  return (
    <>
      <MetaHead m={locationPageMetadata(d)}>
        <link
          rel="icon"
          href="https://d32and0ii3b8oy.cloudfront.net/web/s3_main/cloud-computing/website-icon.webp"
        />
      </MetaHead>
      <Navbar popup={true} dataScience={true} interstedInHide={true} />
      <V3Root styles={styles}>
        <MastersView d={d} />
      </V3Root>
      <Footer />
    </>
  );
}
