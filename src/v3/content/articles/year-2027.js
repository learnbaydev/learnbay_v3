/**
 * 2027 sweep (18 Dec 2026). The site has moved to 2027, but several blogs still frame "2026" as the year the reader
 * is choosing for: "best AI courses in Pune for 2026", "the 2026 stack", "AI trends 2026", "in 2026 and beyond".
 * This pass rewrites only that edition-year wording, after the article is built, so the reference data and the
 * retargets that match its exact wording stay untouched.
 *
 * Not changed: dated facts ("read on 9 Dec 2026", "opened in 2026", "the 2026 salary data"), report and policy names
 * ("Jobs on the Rise 2026", "GCC Policy 2026"), video titles, and every id, href and image path, so anchors and links
 * keep working.
 */

/** blogs where 2026 is used as the edition year; FDE, city and new guides cite dated facts and are left alone */
export const YEAR_2027_SLUGS = new Set([
    "8-most-demanded-data-science-tools",
    "accelerate-data-science-careers-in-agentic-ai",
    "agentic-ai-projects-that-get-you-hired",
    "best-ai-courses-in-bangalore-with-placement-assistance",
    "best-ai-courses-in-delhi",
    "best-ai-courses-in-india-compared",
    "best-ai-courses-in-pune",
    "best-domains-for-data-science-and-ai",
    "best-generative-ai-agentic-ai-courses",
    "data-analyst-course-fee-guide",
    "data-science-roadmap-beginner-to-specialist",
    "how-to-choose-best-ai-course-in-india-with-placement",
    "impact-of-ai-on-indias-job-market",
    "latest-data-science-trends",
    "step-by-step-generative-ai-learning-path",
    "top-ai-trends",
    "top-generative-ai-skills-to-get-hired",
    "top-indian-women-in-ai-global-impact",
]);

/**
 * Each pattern matches only the digits "2026", with the edition-year wording around it as lookarounds, so only the
 * year changes (capitalisation and the rest of the sentence stay as written). Matching runs on the visible text, so
 * a link or <strong> in the middle of a phrase does not hide it.
 */
const IN = "(?:roadmap|certification program|career|careers|career growth|dream role|portfolio|skills|jobs|job market|roles|course|courses|Course|Courses|Program|program|AI careers)";
const RULES = [
    /2026(?= and [Bb]eyond)/g,
    /(?<=\b(?:[Tt]he|current) )2026(?= (?:[Ss]tack|AI stack|syllabus|terms|topics|AI terms)\b)/g,
    /(?<=[Cc]over the )2026(?= [Ss]tack)/g,
    /2026(?= stack depth)/g,
    /(?<=current for )2026/g,
    /(?<=best AI courses in (?:Delhi NCR|Pune) for )2026/g,
    /(?<=Top 5 AI courses in Pune for )2026/g,
    /(?<=strongest programs in )2026/g,
    /(?<=strongest )2026(?= programs)/g,
    /(?<=AI trends (?:in )?)2026/gi,
    /(?<=data science trends in )2026/gi,
    /(?<=Trends That You Must Know in )2026/g,
    /(?<=blog )2026(?= Latest)/g,
    /2026(?= [Uu]pdate\b| [Ee]dition\b)/g,
    new RegExp(`(?<=\\b${IN} in )2026`, "g"),
    /(?<=(?:course|courses) in India in )2026/g,
    /(?<=Generative AI in )2026/g,
    /(?<=[Tt]heir [Cc]osts in )2026/g,
    /(?<=Comparison for )2026/g,
    /(?<=world in )2026/g,
    /(?<=(?:redefine their skills|future-proof your skills|future-proof your career|get ahead|[Mm]atters|AI age|Hiring Game|generative AI skills|learners) in )2026/g,
    /(?<=by the year )2026/g,
    /(?<=Why the )2026(?= decision)/g,
    /(?<=Why )2026(?= differs)/g,
    /(?<=what a )2026(?= hiring manager)/g,
    /(?<=Pick for (?:Delhi NCR|Pune) in )2026/g,
    /(?<=AI Courses in Bangalore (?:in )?)2026(?=: )/g,
    /(?<=Best Domains for Data Science and AI in )2026/g,
    /(?<=certification program in India in )2026/g,
    /2026(?= is the right year)/g,
];
/** "different from 2025" follows the decision year up by one */
const AFTER = [/(?<=Why the 2027 decision is different from )2025/g];
/** YouTube titles keep their real names */
const KEEP = /[Pp]ick an AI [Cc]ourse in 2026|ranked for 2026/;

/** swap matched years in the visible text of s; tags are kept out of the match but do not split a phrase */
function swap(s, rules, from, to) {
    const map = [];
    let text = "";
    let inTag = false;
    for (let i = 0; i < s.length; i++) {
        const ch = s[i];
        if (ch === "<") inTag = true;
        if (!inTag) { map.push(i); text += ch; }
        if (ch === ">") inTag = false;
    }
    const hits = new Set();
    for (const re of rules)
        for (const m of text.matchAll(re))
            if (map[m.index + 3] - map[m.index] === 3) hits.add(map[m.index]);
    if (!hits.size) return s;
    let out = "";
    for (let i = 0; i < s.length; i++) {
        if (hits.has(i)) { out += to; i += 3; }
        else out += s[i];
    }
    return out;
}

export function sweep2027(s) {
    if (!s.includes("2026") || KEEP.test(s.replace(/<[^>]+>/g, ""))) return s;
    return swap(swap(s, RULES, "2026", "2027"), AFTER, "2025", "2026");
}

/** ids, links and images stay; alt text and captions describe images that may show 2026, so they stay too */
const SKIP_KEYS = new Set(["id", "href", "src", "url", "image", "ogImage", "canonical", "published", "modified", "date", "slug", "anchor", "videoId", "embed", "alt", "caption"]);

function walk(v, key) {
    if (typeof v === "string")
        return SKIP_KEYS.has(key) || /^(https?:|\/|#)/.test(v) ? v : sweep2027(v);
    if (Array.isArray(v))
        return v.map((x) => walk(x, key));
    if (v && typeof v === "object") {
        const out = {};
        for (const [k, x] of Object.entries(v))
            out[k] = walk(x, k);
        return out;
    }
    return v;
}

export function applyYear2027(slug, article) {
    return article && YEAR_2027_SLUGS.has(slug) ? walk(article, "") : article;
}
