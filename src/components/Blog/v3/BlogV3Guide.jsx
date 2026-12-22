import Navbar from '@/components/Global/Navbar/Navbar';
import Footer from '@/components/Global/Footer/Footer';
import { V3Root } from '@/v3/V3Root';
import { MetaHead } from '@/v3/lib/meta-head';
import { gateFdeLinks } from '@/v3/content/fde-release';
import { articleMetadata } from '@/v3/components/article-copy/route';
import { ArticleCopyPage } from '@/v3/components/article-copy/article-page';
import { responsive } from '@/v3/components/article-copy/responsive';
import styles from '@/v3/styles/blog-guide.module.css';

/**
 * Blog layout v3 (`layout: v3` in the post's frontmatter), with the 22 Dec 2026 reference stylesheet (`v3styles: guide`:
 * the five Cloud & DevOps career-switch guides; the other v3 blogs keep blog.module.css). Otherwise as BlogV3.jsx: the redesigned article template ported from
 * the 2027 site (src/v3/components/article-copy), between the site's own Navbar and Footer. It owns the
 * whole <head> (title, meta, canonical, Open Graph) and JSON-LD, built from the article data.
 */
export default function BlogV3Guide({ article: found }) {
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
