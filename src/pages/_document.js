import NextDocument, { Html, Head, Main, NextScript } from 'next/document';

const ORG_ID = 'https://www.learnbay.co/#organization';

// Frozen until the end of December 2026 (client): its markup must not change at all.
const FROZEN_PAGES = ['/datascience/bangalore/data-science-course-training-in-bangalore'];

/** True when the page prints its own full Learnbay Organization node (v3 city pages, blogs, MSc pages). */
const hasOwnOrganization = (html) =>
  (html.match(/<script[^>]*application\/ld\+json[^>]*>[\s\S]*?<\/script>/g) || []).some((block) =>
    new RegExp(`"@id":"${ORG_ID}","name":"Learnbay"`).test(block)
  );

/*
 * The site-wide Organization block. It used to have no @id, so on pages with their own Organization node search
 * engines saw a second, unnamed Learnbay (SEO check, 17 Dec 2026). Now it is left out on those pages, and
 * carries the same @id everywhere else.
 */
export default function Document({ ownOrganization, frozen }) {
  return (
    <Html lang="en">
      <Head>
        <meta name="robots" content="index, follow" />
        <meta name="robots" content="ALL" />

        {/* <link
          rel="preload"
          href="https://d32and0ii3b8oy.cloudfront.net/web/V4/HomePage/mbl_home_two.webp"
          as="image"
        />
        <link
          rel="preload"
          href="https://d32and0ii3b8oy.cloudfront.net/web/s3_main/BG_Home_1.webp"
          as="image"
        />
        <link
          rel="preload"
          href="https://d32and0ii3b8oy.cloudfront.net/web/V4/HomePage/logo_mix_mbl.webp"
          as="image"
        />
        <link
          rel="preload"
          href="https://d32and0ii3b8oy.cloudfront.net/web/s3_main/ibm_mix_logo.webp"
          as="image"
        /> */}

        {!ownOrganization && (
        <script
          defer
          async
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: ` {
              "@context": "https://schema.org",
              "@type": "Organization",${frozen ? '' : `
              "@id": "${ORG_ID}",`}
              "url": "https://www.learnbay.co/",
              "sameAs": [
                "https://www.facebook.com/learnbay/",
                "https://twitter.com/Learnbay",
                "https://www.instagram.com/learnbayofficial/",
                "https://www.youtube.com/channel/UC-ntE_GnjjiUuKYqih9ENYA",
                "https://www.linkedin.com/company/learnbay/"
              ],
              "logo": "https://learnbay-wb.s3.ap-south-1.amazonaws.com/main/learnbayMain/learnbay-logo.png",
              "name": "Learnbay",
              "description": "Achieve your professional goals with Learnbay's IBM, Microsoft, and IIT-certified Data Science, Gen AI & Agentic AI courses. Enroll now.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "2nd Floor, 6, Outer Ring Rd, Dollar Scheme Colony, 1st Phase, BTM 1st Stage",
                "addressLocality": "Bangalore",
                "addressRegion": "Karnataka",
                "postalCode": "560068",
                "addressCountry": "IN"
              },
              "numberOfEmployees": {
                "@type": "QuantitativeValue",
                "value": 265
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "email": "contacts@learnbay.co",
                "telephone": "(+91) 77956 87988"
              }
            } `,
          }}
        />
        )}
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}

Document.getInitialProps = async (ctx) => {
  const initialProps = await NextDocument.getInitialProps(ctx);
  const frozen = FROZEN_PAGES.includes(ctx.pathname);
  return { ...initialProps, frozen, ownOrganization: !frozen && hasOwnOrganization(initialProps.html || '') };
};
