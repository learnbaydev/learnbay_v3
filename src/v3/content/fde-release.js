import { isArticleSlug } from "@/v3/content/articles/slugs";
import { FDE_PAGES_BUILT } from "@/v3/content/locations";

/**
 * FDE pages ship on different days, each from its own release branch (client, 7 Dec 2026: Hyderabad 7, Pune 8,
 * Delhi 9, Chennai 10 Dec). A link to an FDE city page, FDE blog or FDE guide that is not in this build would land
 * on a 404, so such links render only when that page is built here:
 *   - a link inside text keeps its words and loses the link;
 *   - a link-list item ({ label, href }) is dropped, and a link group left empty goes with it.
 * Nothing to edit per release: a page's own files and its line in the registry (locations/index.ts or
 * articles/index.ts) are enough, and every link to it switches on in the same build.
 */
const FDE_LINK = /^(?:https:\/\/www\.learnbay\.co)?\/(?:artificial-intelligence\/forward-deployed-engineer-course-in-([a-z]+)|blogs\/(best-forward-deployed-engineer-courses-in-[a-z]+|what-is-a-forward-deployed-engineer|forward-deployed-engineer-salary-in-india|forward-deployed-engineer-roadmap))\/?(?:[?#].*)?$/;

/** false only for a link to an FDE page that is not in this build */
export function fdeLinkLive(href) {
    const m = href.match(FDE_LINK);
    if (!m)
        return true;
    return m[1] ? FDE_PAGES_BUILT.has(m[1]) : isArticleSlug(m[2]);
}

const ANCHOR = /<a\b[^>]*?\bhref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g;
const DROP = Symbol("drop");
const isPlain = (v) => !!v && typeof v === "object" && Object.getPrototypeOf(v) === Object.prototype;

function walk(v, inArray) {
    if (typeof v === "string")
        return v.includes("<a") ? v.replace(ANCHOR, (all, href, text) => (fdeLinkLive(href) ? all : text)) : v;
    if (Array.isArray(v)) {
        const out = v.map((x) => walk(x, true)).filter((x) => x !== DROP);
        return out.length === v.length && out.every((x, i) => x === v[i]) ? v : out;
    }
    if (!isPlain(v))
        return v;
    let changed = false;
    const out = {};
    for (const [k, x] of Object.entries(v)) {
        const y = walk(x, false);
        // a group whose links all went (e.g. "FDE course in other cities") goes too
        if (inArray && Array.isArray(x) && x.length > 0 && Array.isArray(y) && y.length === 0)
            return DROP;
        if (y !== x)
            changed = true;
        out[k] = y;
    }
    if (typeof v.href === "string" && !fdeLinkLive(v.href)) {
        // a link inside text ({ t, href }) keeps its words; a list item ({ label, href }) is dropped
        if ("t" in v || !inArray) {
            delete out.href;
            delete out.nofollow;
            return out;
        }
        return DROP;
    }
    return changed ? out : v;
}

/** the page or article data with every link to an unbuilt FDE page removed (see above) */
export function gateFdeLinks(data) {
    const out = walk(data, false);
    return (out === DROP ? data : out);
}
