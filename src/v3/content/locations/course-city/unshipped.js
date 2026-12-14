import { UNSHIPPED } from "./links";

/**
 * learnbay_v3, release 2026-12-11: the reference copy links some pages and blogs from sets that have not shipped here
 * (UNSHIPPED in ./links.js). unshipped(data) returns the page or article data with those links taken out: an inline
 * link keeps its words as plain text, a link in a list or a link row is dropped, and the AI India hub points at the
 * live AI course hub until its own page ships. Everything else is returned unchanged.
 */
const SITE = "https://www.learnbay.co";
const FALLBACK = {
    "/datascience/india/artificial-intelligence-ai-course-training-india": "/datascience/artificial-intelligence-certification-course",
};
const DROP = Symbol("drop");
const pathOf = (href) => href.replace(SITE, "").split("#")[0].replace(/\/$/, "");
const pending = (href) => typeof href === "string" && UNSHIPPED.has(pathOf(href));

const ANCHOR = /<a\b[^>]*?\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g;
function fixHtml(s) {
    if (!s.includes("<a")) return s;
    return s.replace(ANCHOR, (m, href, text) => {
        if (!pending(href)) return m;
        const to = FALLBACK[pathOf(href)];
        return to ? m.replace(`href="${href}"`, `href="${to}"`) : text;
    });
}

function walk(v) {
    if (typeof v === "string") return fixHtml(v);
    if (Array.isArray(v)) return v.map(walk).filter((x) => x !== DROP);
    if (!v || typeof v !== "object") return v;
    if (pending(v.href)) {
        const to = FALLBACK[pathOf(v.href)];
        if (to) return walk({ ...v, href: to });
        const keys = Object.keys(v);
        // an inline run ({ t, href }): keep the words
        if (typeof v.t === "string" && keys.every((k) => k === "t" || k === "href")) return v.t;
        return DROP;
    }
    const out = {};
    for (const [k, x] of Object.entries(v)) {
        const w = walk(x);
        if (w !== DROP) out[k] = w;
    }
    return out;
}

export const unshipped = (data) => walk(data);
