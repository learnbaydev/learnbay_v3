import { ASSET } from "@/v3/lib/asset";
const COPIES = {
    "https://d32and0ii3b8oy.cloudfront.net/adlearnbay/BestAiCourseinBangaloreImage1.webp": { name: "best-ai-courses-bangalore-cover" },
    // client, 3 Dec 2026: "zoom in the graph... visible, clean and uncropped": just the comparison table, cut
    // from the banner (every row and column kept), so its ticks read at article width
    "https://learnbay-s3.s3.us-east-2.amazonaws.com/adlearnbay/SyllabusDepthMatrix3.webp": { name: "syllabus-depth-table", w: 1800, h: 1117 },
    "https://learnbay-s3.s3.us-east-2.amazonaws.com/adlearnbay/Decisionflowchart4.webp": { name: "ai-course-decision-flowchart" },
};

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
