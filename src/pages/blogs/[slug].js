import Head from 'next/head';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/router';

import { getPostSlugs, loadPost, getNextPost } from '@/lib/blog/posts';
import { getArticle } from '@/v3/content/articles';
import ReadingProgress from '@/components/Blog/ReadingProgress';
import BlogAutoPopup from '@/components/Blog/BlogAutoPopup';

// One layout per post, picked by the `layout` key in the markdown frontmatter.
// Loading them dynamically keeps a v1 post from shipping the v2 stylesheet and
// block library, and vice versa.
const BlogV1 = dynamic(() => import('@/components/Blog/v1/BlogV1'));
const BlogV2 = dynamic(() => import('@/components/Blog/v2/BlogV2'));
const BlogV3 = dynamic(() => import('@/components/Blog/v3/BlogV3'));
// the Cloud & DevOps career guides (22 Dec 2026): v3 with the newer reference stylesheet (`v3styles: guide`)
const BlogV3Guide = dynamic(() => import('@/components/Blog/v3/BlogV3Guide'));
// the 2027 program guides (31 Dec 2026), `v3styles: p27`
const BlogV3P27 = dynamic(() => import('@/components/Blog/v3/BlogV3P27'));

const normalizeDate = (dateStr) => {
  if (!dateStr) return null;
  if (dateStr.includes('T')) return dateStr;

  // Convert DD/MM/YYYY or DD-MM-YYYY → ISO
  const [day, month, year] = dateStr.split(/[/-]/);
  return `${year}-${month}-${day}T00:00:00+05:30`;
};

const Blog = ({ postData, nextPost, article }) => {
  const router = useRouter();

  if (router.isFallback) return <div>Loading...</div>;
  if (!postData) return <div>404 - Blog Post Not Found</div>;

  // v3 owns its whole page: head, JSON-LD, reading progress and lead popups
  // come from the ported design (src/v3), so none of the shared v1/v2 chrome.
  if (postData.layout === 'v3' && postData.v3styles === 'guide') return <BlogV3Guide article={article} />;
  if (postData.layout === 'v3' && postData.v3styles === 'p27') return <BlogV3P27 article={article} />;
  if (postData.layout === 'v3') return <BlogV3 article={article} />;

  const canonicalURL = `https://www.learnbay.co${router.asPath}`;

  return (
    <>
      {/* Shared across both layouts, so the SEO markup cannot drift between
          the old and new designs. */}
      <Head>
        <title>{postData.Stitle || 'Learnbay blogs'}</title>
        <meta
          name="description"
          content={postData.description || 'Welcome to Learnbay Blogs'}
        />
        <meta
          name="keywords"
          content={postData.keywords || 'default, keywords'}
        />
        <link rel="canonical" href={postData.canonicalUrl || canonicalURL} />
        <link
          rel="icon"
          href="https://d32and0ii3b8oy.cloudfront.net/web/s3_main/cloud-computing/website-icon.webp"
        />

        {/* OG Tags */}
        <meta
          property="og:url"
          content={postData.canonicalUrl || canonicalURL}
        />
        <meta property="og:type" content="article" />
        <meta property="og:title" content={postData.Stitle || postData.title} />
        <meta property="og:description" content={postData.description} />
        <meta property="og:image" content={postData.image} />

        {/* Twitter Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:site" content="@Learnbay" />
        <meta name="twitter:creator" content="@Learnbay" />
        <meta
          property="twitter:url"
          content={postData.canonicalUrl || canonicalURL}
        />
        <meta
          name="twitter:title"
          content={postData.Stitle || postData.title}
        />
        <meta name="twitter:description" content={postData.description} />
        <meta name="twitter:image" content={postData.image} />

        {/* Author / Article Schema */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Article',
              mainEntityOfPage: {
                '@type': 'WebPage',
                '@id': postData.canonicalUrl || canonicalURL,
              },
              headline: postData.title,
              image: postData.image,
              author: {
                '@type': 'Person',
                name: postData.author,
                url: postData.authorUrl,
              },
              publisher: {
                '@type': 'Organization',
                name: 'Learnbay',
                logo: {
                  '@type': 'ImageObject',
                  url: postData.publisherLogo,
                },
              },
              datePublished: normalizeDate(postData.publishedDate),
              // `date` is the post's "last updated" date; never let it fall before publication.
              dateModified: [
                normalizeDate(postData.date),
                normalizeDate(postData.publishedDate),
              ]
                .filter(Boolean)
                .sort()
                .pop(),
            }),
          }}
        />

        {/* FAQ Schema — only injected if faqs exist */}
        {postData.faqs?.length > 0 && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: postData.faqs.map((faq) => ({
                  '@type': 'Question',
                  name: faq.question,
                  acceptedAnswer: {
                    '@type': 'Answer',
                    text: faq.answer,
                  },
                })),
              }),
            }}
          />
        )}

        {postData.jsonLd?.map((schema, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </Head>

      {/* Sit above both layouts so every blog post gets the scroll indicator
          and the scroll-triggered lead popup. */}
      <ReadingProgress />
      <BlogAutoPopup config={postData.popup} />

      {postData.layout === 'v2' ? (
        <BlogV2 post={postData} />
      ) : (
        <BlogV1 postData={postData} nextPost={nextPost} />
      )}
    </>
  );
};

export async function getStaticPaths() {
  return {
    paths: getPostSlugs().map((slug) => ({ params: { slug } })),
    fallback: 'blocking',
  };
}

export async function getStaticProps({ params }) {
  try {
    const postData = loadPost(params.slug);
    if (!postData) return { notFound: true };

    // The "Next Blog" link is a v1 affordance; v2 ends on its related-articles
    // carousel instead.
    const nextPost =
      postData.layout === 'v1' ? getNextPost(params.slug) : null;

    // v3 posts: the article is composed here, on the server, and travels as a prop (plain data), so the browser
    // never downloads the other v3 blogs' data (src/v3/content/articles/index.js)
    const article =
      postData.layout === 'v3' ? JSON.parse(JSON.stringify(getArticle(params.slug) ?? null)) : null;
    if (postData.layout === 'v3' && !article) return { notFound: true };

    return { props: { postData, nextPost, article } };
  } catch (error) {
    console.error('Error in getStaticProps:', error);
    return { notFound: true };
  }
}

export default Blog;
