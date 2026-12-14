import { AUTHOR, a, ext, h2, h3, p, quick, readTime } from "../fde-blog-kit";
/**
 * Shared helpers for the retargets (course-city plan 3.1 #12 and the Blogs sheet, client approval 9 Dec 2026).
 * A retarget keeps every block and FAQ of the live article and puts an answer-first opening in front of it.
 * House rules applied to the whole article: no long dashes (published text gets a normal hyphen) and never
 * the word "free" (each blog lists its own neutral replacement in `fix`).
 */
export { a, ext, h2, h3, p, quick };
export const MODIFIED = "2026-12-09T00:00:00+05:30";
/** sources read on 9 Dec 2026, cited inline as "(Publisher, Mon YYYY)" */
const SOURCES = {
    ibm: ["https://www.ibm.com/think/topics/generative-ai", "IBM, Oct 2026"],
    attention: ["https://arxiv.org/abs/1706.03762", "arXiv, Jun 2017"],
    ddpm: ["https://arxiv.org/abs/2006.11239", "arXiv, Jun 2020"],
    react: ["https://arxiv.org/abs/2210.03629", "arXiv, Oct 2022"],
    mckinsey: ["https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai", "McKinsey, Aug 2026"],
    gartner: [
        "https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027",
        "Gartner, Jun 2025",
    ],
    agents: ["https://www.anthropic.com/engineering/building-effective-agents", "Anthropic, Dec 2024"],
    mcp: ["https://www.anthropic.com/news/model-context-protocol", "Anthropic, Nov 2024"],
    owasp: ["https://genai.owasp.org/llm-top-10/", "OWASP, 2025"],
    nist: ["https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-generative-artificial-intelligence", "NIST, Jul 2024"],
    isc2India: ["https://www.isc2.org/insights/2026/09/research-india-cybersecurity-workforce-reaches-a-turning-point-skills-ai", "ISC2, Sep 2026"],
    isc2: ["https://www.isc2.org/Insights/2025/12/2025-ISC2-Cybersecurity-Workforce-Study", "ISC2, Dec 2025"],
    comptia: ["https://www.comptia.org/en-us/certifications/secai/", "CompTIA, 2026"],
    giac: ["https://www.giac.org/about/press/announcements/sans-giac-launch-ai-focused-cybersecurity-certifications/", "SANS and GIAC, 2026"],
    bls: ["https://www.bls.gov/ooh/math/data-scientists.htm", "US BLS, Nov 2026"],
    wef: ["https://www.weforum.org/publications/the-future-of-jobs-report-2025/in-full/3-skills-outlook/", "World Economic Forum, Jan 2025"],
    pwc: ["https://www.pwc.com/gx/en/news-room/press-releases/2026/pwc-2026-ai-jobs-barometer.html", "PwC, 2026"],
};
/** an inline citation: "(Publisher, Mon YYYY)" with the publisher linked (nofollow, new tab) */
export const cite = (k) => `(${ext(SOURCES[k][0], SOURCES[k][1])})`;
export const h4 = (text) => ({ type: "h4", text });
export const ul = (items) => ({ type: "ul", items });
export const ol = (items) => ({ type: "ol", items });
export const table = (head, rows, caption) => ({ type: "table", head, rows, ...(caption ? { caption } : {}) });
export const checklist = (items, twoCol = false) => ({
    type: "checklist",
    twoCol,
    items: items.map(([title, html, cross]) => ({ title, html, cross: !!cross })),
});
const URL_KEYS = new Set(["href", "src", "url", "@id", "item", "image", "ogImage", "canonical"]);
const DASHES = [
    [/\s[–—]\s/g, " - "],
    [/[–—]/g, "-"],
];
/** every string in a value, with long dashes made normal hyphens and the blog's own replacements applied */
export function scrub(v, fix = []) {
    const rules = [...DASHES, ...fix];
    const one = (s) => rules.reduce((o, [f, t]) => (typeof f === "string" ? o.split(f).join(t) : o.replace(f, t)), s);
    // learnbay_v3: URL fields keep their characters (a CDN file name with an en dash 404s as a hyphen), as in
    // comparison-blog-kit.js
    const walk = (x, key = "") => typeof x === "string"
        ? (URL_KEYS.has(key) ? x : one(x))
        : Array.isArray(x)
            ? x.map((y) => walk(y, key))
            : x && typeof x === "object"
                ? Object.fromEntries(Object.entries(x).map(([k, y]) => [k, walk(y, k)]))
                : x;
    return walk(v);
}
/** index of the heading with this id (throws, so a regenerated article that lost a heading fails loudly) */
export function at(bs, id) {
    const i = bs.findIndex((b) => (b.type === "h2" || b.type === "h3") && b.id === id);
    if (i < 0)
        throw new Error(`retarget: heading #${id} not found`);
    return i;
}
/** the blocks from the heading `from` (inclusive) up to the heading `to` (exclusive), or to the end */
export const section = (bs, from, to) => bs.slice(at(bs, from), to ? at(bs, to) : undefined);
/** the same blocks without separators (hr) */
export const noHr = (bs) => bs.filter((b) => b.type !== "hr");
/** an H2/H3 with new text, keeping its id (deep links keep working) */
export function retitle(b, text) {
    if (b.type !== "h2" && b.type !== "h3")
        throw new Error("retarget: retitle needs a heading");
    return { ...b, text };
}
/** sub-headings demoted to H4 (an H3 inside a numbered H3 skill reads as a sub-point) */
export const demote = (bs) => bs.map((b) => (b.type === "h3" ? h4(b.text) : b));
/** the live Q&As without their "1." numbering, then the new ones */
const unnumber = (it) => ({ ...it, q: it.q.replace(/^\s*\d+\.\s*/, "") });
export function retargeted(art, r) {
    const blocks = scrub([...r.lead, ...(r.body ?? art.blocks)], r.fix);
    const live = (r.faqLive ?? art.faq?.items ?? []).map(unnumber);
    const faq = art.faq
        ? scrub({ ...art.faq, items: [...live, ...r.faqAdd] }, r.fix)
        : { heading: "FAQs", live: null, id: "faqs", items: scrub(r.faqAdd, r.fix), source: "retarget" };
    return {
        ...art,
        title: r.title,
        h1: r.h1,
        description: r.description,
        keywords: r.keywords,
        standfirst: r.standfirst,
        modified: MODIFIED,
        readTime: readTime(blocks),
        blocks,
        faq,
        // E-E-A-T (10 Dec 2026 final audit): the live author is the same person as the comparison blogs' author, so the
        // article schema and byline get her approved job title, bio and photo too. Facts already on the site, nothing new.
        author: art.author && AUTHOR && art.author.name === AUTHOR.name ? { ...AUTHOR, ...art.author, jobTitle: art.author.jobTitle || AUTHOR.jobTitle, bio: art.author.bio || AUTHOR.bio, photo: art.author.photo || AUTHOR.photo } : art.author,
    };
}
