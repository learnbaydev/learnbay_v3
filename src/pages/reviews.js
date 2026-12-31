import { PageShell } from "@/v3/a2p2-pages/page-shell";
import { AlumniWallSection, PlatformReviews, ReviewsCounsel, ReviewsHero, WordsFromAlumni } from "@/v3/a2p2/components/company/reviews";
import { reviewsMeta } from "@/v3/a2p2/content/company/reviews";
import { organizationLd, pageMetadata, SITE } from "@/v3/a2p2/content/company/org";
import { p27Metadata } from "@/v3/a2p2/components/program-2027/seo";
import styles from "@/v3/styles/p27-reviews.module.css";

// indexable, with its own share picture (client, 31 Dec 2026; components/program-2027/seo.ts)
const metadata = p27Metadata(pageMetadata(reviewsMeta), "reviews");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${reviewsMeta.canonical}#page`,
      url: reviewsMeta.canonical,
      name: reviewsMeta.title,
      description: reviewsMeta.description,
      inLanguage: "en-IN",
      isPartOf: { "@type": "WebSite", name: "Learnbay", url: `${SITE}/` },
      publisher: { "@id": `${SITE}/#organization` },
    },
    organizationLd,
  ],
};

/** /reviews: live stats and platform ratings, the real alumni wall, counselling, platform reviews, alumni words.
 *  No skill-gap animation band above the footer (client, 31 Dec 2026). */
export default function ReviewsPage() {
  return (
    <PageShell metadata={metadata} themeColor="#ebebe6" styles={styles} jsonLd={[jsonLd]} mainClassName="pb-[var(--v9-edge)]">
        <ReviewsHero />
        <AlumniWallSection />
        <ReviewsCounsel />
        <PlatformReviews />
        <WordsFromAlumni />
    </PageShell>
  );
}
