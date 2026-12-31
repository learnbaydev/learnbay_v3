import Navbar from '@/components/Global/Navbar/Navbar';
import Footer from '@/components/Global/Footer/Footer';
import { V3Root } from '@/v3/V3Root';
import { MetaHead } from '@/v3/lib/meta-head';
import { gateFdeLinks } from '@/v3/content/fde-release';
import { articleMetadata } from '@/v3/components/article-copy/route';
import { ArticleCopyPage } from '@/v3/components/article-copy/article-page';
import { responsive } from '@/v3/components/article-copy/responsive';
import styles from '@/v3/styles/blog-p27.module.css';

/**
 * The seven course guides of the 2027 program pages (`layout: v3`, `v3styles: p27`; reference branch A2P2-31-Dec, 31 Dec 2026).
 * As BlogV3Guide.jsx, with that branch's stylesheet: article data in, the site's own Navbar and Footer around it.
 */
export default function BlogV3P27({ article: found }) {
  // composed server-side in pages/blogs/[slug].js getStaticProps (plain data)
  if (!found) return null;
  // no links to FDE pages that are not live yet (see src/v3/content/fde-release.js)
  const a = gateFdeLinks(found);
  const cover = responsive(a.cover.src, "(min-width: 1024px) 34rem, 100vw");
  const preloads = [
    ...[a.author, a.reviewer]
      .filter((p) => p?.photo)
      .map((p) => ({ href: p.photo })),
    ...(cover?.srcSet
      ? [{ imageSrcSet: cover.srcSet, imageSizes: "100vw" }]
      : []),
  ];
  return (
    <>
      <MetaHead m={articleMetadata(a)} preloads={preloads}>
        <link
          rel="icon"
          href="https://d32and0ii3b8oy.cloudfront.net/web/s3_main/cloud-computing/website-icon.webp"
        />
      </MetaHead>
      <Navbar popup={true} dataScience={true} interstedInHide={true} />
      <V3Root styles={styles}>
        <ArticleCopyPage a={a} />
      </V3Root>
      <Footer />
    </>
  );
}
