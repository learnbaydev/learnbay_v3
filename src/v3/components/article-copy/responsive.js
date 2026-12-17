import { ASSET } from "@/v3/lib/asset";
const COPIES = {
    "https://d32and0ii3b8oy.cloudfront.net/adlearnbay/BestAiCourseinBangaloreImage1.webp": { name: "best-ai-courses-bangalore-cover" },
    // client, 3 Dec 2026: "zoom in the graph... visible, clean and uncropped": just the comparison table, cut
    // from the banner (every row and column kept), so its ticks read at article width
    "https://learnbay-s3.s3.us-east-2.amazonaws.com/adlearnbay/SyllabusDepthMatrix3.webp": { name: "syllabus-depth-table", w: 1800, h: 1117 },
    "https://learnbay-s3.s3.us-east-2.amazonaws.com/adlearnbay/Decisionflowchart4.webp": { name: "ai-course-decision-flowchart" },
    // the Bangalore FDE blog's cover (made for it, 3 Dec 2026, from a real BTM Layout classroom photo)
    [`${ASSET}/images/blog/best-fde-courses-bangalore-cover-1200.webp`]: { name: "best-fde-courses-bangalore-cover" },
    // the other FDE city blog covers, one design each (client, 11 Dec 2026: "the design and the content shall vary")
    [`${ASSET}/images/blog/best-fde-courses-delhi-cover-1200.webp`]: { name: "best-fde-courses-delhi-cover" },
    [`${ASSET}/images/blog/best-fde-courses-pune-cover-1200.webp`]: { name: "best-fde-courses-pune-cover" },
    [`${ASSET}/images/blog/best-fde-courses-hyderabad-cover-1200.webp`]: { name: "best-fde-courses-hyderabad-cover" },
    [`${ASSET}/images/blog/best-fde-courses-chennai-cover-1200.webp`]: { name: "best-fde-courses-chennai-cover" },
    [`${ASSET}/images/blog/best-fde-courses-india-cover-1200.webp`]: { name: "best-fde-courses-india-cover" },
};

/**
 * Related-article card thumbnails ("Read our next article") on the Bangalore AI and FDE blogs. The CDN originals
 * run up to 4800 px and 200 KB for a card about 18rem wide, so these local 640 / 1200 copies stand in.
 * `thumb(src)` gives the card img its src + srcSet when a copy exists, else nothing (the original stays).
 */
const THUMBS = {
    "https://d32and0ii3b8oy.cloudfront.net/adlearnbay/Best+AI+Course+in+India+With+Placement+Support+_++After+Comparing+50%2B%2C+Here+Are+The+9+That+Stand+Out).webp": "best-ai-course-india-thumb",
    "https://d32and0ii3b8oy.cloudfront.net/adlearnbay/v3/images/blogs/banners/best-generative-ai-agentic-ai-courses-2027.webp": "best-genai-agentic-courses-2027-thumb",
    "https://d32and0ii3b8oy.cloudfront.net/adlearnbay/How+to+Choose+an+AI+Course+in+India+The+5-Learning-Models+Framework.webp": "choose-ai-course-india-thumb",
    "https://d32and0ii3b8oy.cloudfront.net/adlearnbay/FdeHero191026.webp": "fde-hero-thumb",
    "https://d32and0ii3b8oy.cloudfront.net/adlearnbay/v3/images/blogs/banners/ai-jobs-in-india-6-high-value-roles.webp": "ai-jobs-in-india-thumb",
    "https://d32and0ii3b8oy.cloudfront.net/adlearnbay/BestAiCourseinBangaloreImage1.webp": "best-ai-courses-bangalore-cover",
};

export function thumb(src, sizes = "(min-width: 1024px) 24rem, (min-width: 640px) 46vw, 92vw") {
    const name = THUMBS[src];
    if (!name)
        return {};
    const at = (w) => `${ASSET}/images/blog/${name}-${w}.webp`;
    return { src: at(640), srcSet: `${at(640)} 640w, ${at(1200)} 1200w`, sizes };
}

export function responsive(src, sizes = "(min-width: 1024px) 46rem, 100vw") {
    const c = COPIES[src];
    if (!c)
        return {};
    const at = (w) => `${ASSET}/images/blog/${c.name}-${w}.webp`;
    return {
        src: at(1200),
        srcSet: `${at(640)} 640w, ${at(1200)} 1200w, ${at(1800)} 1800w`,
        sizes,
        ...(c.w && c.h ? { width: c.w, height: c.h } : {}),
    };
}
