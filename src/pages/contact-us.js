import { PageShell } from "@/v3/a2p2-pages/page-shell";
import { LAB_PINS } from "@/v3/a2p2-pages/lab-pins";
import { CounsellingForm } from "@/v3/a2p2/components/v9/counselling-form";
import { ScribbleWord } from "@/v3/a2p2/components/contact/scribble-word";
import { HeroActions } from "@/v3/a2p2/components/contact/hero-actions";
import { ContactChannels, ContactTrio, ContactVisit } from "@/v3/a2p2/components/contact/contact-channels";
import { LabsMap } from "@/v3/a2p2/components/contact/labs-map";
import { contactFacts, contactHero, contactJsonLd, contactMeta, contactPageLd, formCard, labsSection } from "@/v3/a2p2/content/contact";
import { p27Metadata } from "@/v3/a2p2/components/program-2027/seo";
import styles from "@/v3/styles/p27-company.module.css";

// indexable, with its own share picture (client, 31 Dec 2026; components/program-2027/seo.ts)
const metadata = p27Metadata(
  {
    title: contactMeta.title,
    description: contactMeta.description,
    alternates: { canonical: contactMeta.canonical },
    openGraph: { url: contactMeta.canonical, type: "website", title: contactMeta.title, description: contactMeta.description },
    twitter: { card: "summary", site: "@Learnbay", title: contactMeta.title, description: contactMeta.description },
  },
  "contact",
);

/** ContactPage + the Organization in one graph (SEO pass, 31 Dec 2026); /submit-info keeps the Organization alone. */
const contactGraph = {
  "@context": "https://schema.org",
  "@graph": [
    contactPageLd,
    { ...contactJsonLd, "@context": undefined },
    // schema only, never shown on the page (client, 31 Dec 2026)
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.learnbay.co/" },
        { "@type": "ListItem", position: 2, name: "Contact Us", item: "https://www.learnbay.co/contact-us" },
      ],
    },
  ],
};

/** /contact-us (reference 34): hero with contact tiles, team row, next steps beside the shared form, and the lab map. */
export default function ContactUsPage() {
  return (
    <PageShell metadata={metadata} themeColor="#ebebe6" styles={styles} jsonLd={[contactGraph]} mainClassName="pb-[var(--v9-edge)]">
        {/* Hero, people row and the contact form share one white panel, as in the reference */}
        <div className="v9-panel overflow-hidden">
          {/* Hero with the ways to reach Learnbay beside it (client, 11 Dec 2026, idea 4): headline left, the call /
              WhatsApp / email tiles right, all above the fold. Live H1, H2 (circled "Help") and lede unchanged. */}
          <section
            id="hero"
            aria-labelledby="contact-h2"
            className="v9-wrap flex flex-col items-center pt-[clamp(2.55rem,5.95vw,5.525rem)] text-center"
          >
            {/* centred (client, 14 Dec 2026: "try center align for the text"): headline, lede and buttons centred, the
                three ways in as a row of cards under them (ContactTrio). */}
            <h1 className="v9-tag">{contactHero.h1}</h1>
            <h2 id="contact-h2" className="v9-h1 mx-auto mt-5 max-w-[16ch]">
              {contactHero.h2Before}
              <ScribbleWord>{contactHero.h2Circled}</ScribbleWord>
              {contactHero.h2After}
            </h2>
            <p className="v9-lede mx-auto mt-5 max-w-[48rem] text-balance">{contactHero.lede}</p>
            <div className="mt-8">
              <HeroActions className="justify-center" />
            </div>
            <div className="mt-[clamp(2.5rem,5vw,4rem)] flex w-full justify-center">
              <ContactTrio />
            </div>
          </section>

          {/* the alumni polaroid strip was here; removed on the client's ask (14 Dec 2026: "remove this from contact us page") */}

          <section
            id="get-in-touch"
            aria-labelledby="get-in-touch-h"
            className="v9-wrap scroll-mt-24 py-[clamp(2.975rem,5.95vw,5.95rem)]"
          >
            <h2 id="get-in-touch-h" className="sr-only">
              Get in touch
            </h2>
            {/* rebalanced (client, 14 Dec 2026): steps panel and form card side by side at the same height, the visit
                details in one strip under both */}
            <div className="mx-auto grid max-w-[70rem] gap-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-6">
              <ContactChannels />
              <div className="v9-card v9-card--line p-5 sm:p-8">
                <CounsellingForm title={formCard.title} headingLevel="h3" showEmail={false} />
                <p className="mt-6 border-t border-hair pt-5 text-center text-[0.875rem] text-smoke">
                  {formCard.note}{" "}
                  <a href={`mailto:${contactFacts.email}`} className="font-semibold text-char underline underline-offset-[0.25em] hover:text-sapphire">
                    {contactFacts.email}
                  </a>
                </p>
              </div>
            </div>
            <div className="mx-auto mt-5 max-w-[70rem] lg:mt-6">
              <ContactVisit />
            </div>
          </section>
        </div>

        <section id="labs" aria-labelledby="labs-h" className="v9-panel scroll-mt-20">
          <div className="v9-wrap v9-pad">
            <div className="mb-10 flex flex-col gap-4 lg:mb-14">
              <p className="v9-tag self-start">{labsSection.tag}</p>
              <h2 id="labs-h" className="v9-h2 max-w-[18ch]">
                {labsSection.h2}
              </h2>
              <p className="v9-lede">{labsSection.lede}</p>
            </div>
            <LabsMap positions={LAB_PINS} />
          </div>
        </section>
    </PageShell>
  );
}
