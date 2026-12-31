import { PageShell } from "@/v3/a2p2-pages/page-shell";
import { LAB_PINS } from "@/v3/a2p2-pages/lab-pins";
import { FormPhotoSplit } from "@/v3/a2p2/components/v9/contact";
import { LabsMap } from "@/v3/a2p2/components/contact/labs-map";
import { AboutHero, AcademicStructure, CoreTeam, PlacementHighlights, VisionMission } from "@/v3/a2p2/components/company/about";
import { aboutMeta, team } from "@/v3/a2p2/content/company/about";
import { contactFacts, labsSection } from "@/v3/a2p2/content/contact";
import { orgFacts, organizationLd, pageMetadata, SITE } from "@/v3/a2p2/content/company/org";
import { p27Metadata } from "@/v3/a2p2/components/program-2027/seo";
import styles from "@/v3/styles/p27-company.module.css";

// indexable, with its own share picture (client, 31 Dec 2026; components/program-2027/seo.ts)
const metadata = p27Metadata(pageMetadata(aboutMeta), "about");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${aboutMeta.canonical}#page`,
      url: aboutMeta.canonical,
      name: aboutMeta.title,
      description: aboutMeta.description,
      inLanguage: "en-IN",
      isPartOf: { "@type": "WebSite", name: "Learnbay", url: `${SITE}/` },
      about: { "@id": `${SITE}/#organization` },
      mainEntity: { "@id": `${SITE}/#organization` },
      breadcrumb: { "@id": `${aboutMeta.canonical}#breadcrumb` },
    },
    // schema only, never shown on the page (client, 31 Dec 2026)
    {
      "@type": "BreadcrumbList",
      "@id": `${aboutMeta.canonical}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "About Us", item: aboutMeta.canonical },
      ],
    },
    /* SEO pass (31 Dec 2026): who Learnbay is, since when, where and how to reach it, for Google and AI answers.
       Every value is one the site already prints: the legal name in the footer ("Learnbay by Learnvista Pvt. Ltd."),
       "since 2015" (site-wide learner figure, footer copyright from 2015), the phone, WhatsApp and email of the
       contact page, the NASSCOM membership and the fields named on this page, and the seven addresses of the labs map. */
    {
      ...organizationLd,
      legalName: orgFacts.legalName,
      alternateName: ["Learnbay by Learnvista Pvt. Ltd.", "Learnvista Private Limited", "Learn Bay"],
      foundingDate: "2015",
      email: contactFacts.email,
      telephone: "+91-7795687988",
      contactPoint: [
        { "@type": "ContactPoint", contactType: "admissions", telephone: "+91-7795687988", email: contactFacts.email, areaServed: "IN", availableLanguage: ["English"] },
        { "@type": "ContactPoint", contactType: "customer support", telephone: "+91-6366841343", areaServed: "IN", availableLanguage: ["English"] },
      ],
      memberOf: { "@type": "Organization", name: "NASSCOM", alternateName: "National Association of Software and Service Companies" },
      knowsAbout: ["GenAI", "Agentic AI", "Data science", "Cloud and DevOps", "Software development"],
      location: labsSection.labs.map((l) => ({
        "@type": "Place",
        name: l.hq ? `Learnbay head office, ${l.city}` : `Learnbay Project Innovation Lab, ${l.city}`,
        address: l.address,
      })),
      founder: { "@type": "Person", name: "Krishna Kumar", jobTitle: "Founder", sameAs: team.leaders[0].linkedin },
      employee: team.leaders.map((l) => ({ "@type": "Person", name: l.name, jobTitle: l.role, sameAs: l.linkedin, image: l.photo })),
    },
  ],
};

/** /about-us: the live story (quote, vision, mission), the academic structure, the core team and the labs. */
export default function AboutUsPage() {
  return (
    <PageShell metadata={metadata} themeColor="#ebebe6" styles={styles} jsonLd={[jsonLd]} mainClassName="pb-[var(--v9-edge)]">
        <AboutHero />
        <VisionMission />
        <AcademicStructure />
        <CoreTeam />
        <PlacementHighlights />
        <section id="labs" aria-labelledby="labs-h" className="v9-panel scroll-mt-20">
          <div className="v9-wrap v9-pad">
            <div data-reveal-head className="mb-10 flex flex-col gap-4 lg:mb-14">
              <p className="v9-tag self-start">{labsSection.tag}</p>
              <h2 id="labs-h" className="v9-h2 max-w-[18ch]">
                {labsSection.h2}
              </h2>
              <p className="v9-lede">{labsSection.lede}</p>
            </div>
            <LabsMap positions={LAB_PINS} />
          </div>
        </section>
        <section aria-label="Free counselling" className="v9-panel v9-panel--plain">
          <div className="v9-wrap py-[clamp(1.5rem,3vw,2.5rem)]">
            <FormPhotoSplit title="Free Counselling with Experts" headingLevel="h2" source="about-us" />
          </div>
        </section>
    </PageShell>
  );
}
