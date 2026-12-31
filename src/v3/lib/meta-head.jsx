import Head from "next/head";

/**
 * learnbay_v3 port: renders a Next app-router `Metadata` object (as the source's generateMetadata returns it)
 * as pages-router <Head> tags, in the order Next 16 emits them, so the cloned pages keep the exact same
 * head: title, description, author, keywords, robots, other, canonical, Open Graph, Twitter.
 */
const SITE = "https://www.learnbay.co";
const abs = (u) => (typeof u === "string" && u.startsWith("/") ? `${SITE}${u}` : u);

const robotsContent = (r) => {
    if (!r) return null;
    const parts = [r.index ? "index" : "noindex", r.follow ? "follow" : "nofollow"];
    if (r.nocache) parts.push("nocache");
    return parts.join(", ");
};
const googleBotContent = (g) => {
    if (!g) return null;
    const parts = [g.index ? "index" : "noindex", g.follow ? "follow" : "nofollow"];
    if (g["max-video-preview"] !== undefined) parts.push(`max-video-preview:${g["max-video-preview"]}`);
    if (g["max-image-preview"] !== undefined) parts.push(`max-image-preview:${g["max-image-preview"]}`);
    if (g["max-snippet"] !== undefined) parts.push(`max-snippet:${g["max-snippet"]}`);
    return parts.join(", ");
};

/* `themeColor`: a page's own browser colour; `zoom`: pinch-zoom allowed (the 2027 pages, 31 Dec 2026) */
export function MetaHead({ m, preloads = [], themeColor = "#ebebe6", zoom = false, children }) {
    const title = typeof m.title === "object" && m.title ? m.title.absolute : m.title;
    const og = m.openGraph ?? {};
    const tw = m.twitter ?? {};
    const ogImages = og.images ?? [];
    const twImages = tw.images ?? [];
    const tags = [];
    const meta = (k, attrs) => tags.push(<meta key={k} {...attrs} />);

    tags.push(<meta key="viewport" name="viewport" content={zoom ? "width=device-width, initial-scale=1" : "width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no"} />);
    preloads.forEach((p, i) => tags.push(<link key={`pl${i}`} rel="preload" as="image" {...p} />));
    meta("theme-color", { name: "theme-color", content: themeColor });
    tags.push(<title key="title">{title}</title>);
    if (m.description) meta("description", { name: "description", content: m.description });
    (m.authors ?? []).forEach((a, i) => {
        if (a.url) tags.push(<link key={`au${i}`} rel="author" href={a.url} />);
        meta(`aun${i}`, { name: "author", content: a.name });
    });
    if (m.keywords) meta("keywords", { name: "keywords", content: Array.isArray(m.keywords) ? m.keywords.join(",") : m.keywords });
    if (m.robots) {
        meta("robots", { name: "robots", content: robotsContent(m.robots) });
        if (m.robots.googleBot) meta("googlebot", { name: "googlebot", content: googleBotContent(m.robots.googleBot) });
    }
    Object.entries(m.other ?? {}).forEach(([k, v]) => meta(`o-${k}`, { name: k, content: v }));
    if (m.alternates?.canonical) tags.push(<link key="canonical" rel="canonical" href={abs(m.alternates.canonical)} />);

    if (og.title) meta("og:title", { property: "og:title", content: og.title });
    if (og.description) meta("og:description", { property: "og:description", content: og.description });
    if (og.url) meta("og:url", { property: "og:url", content: abs(og.url) });
    if (og.siteName) meta("og:site_name", { property: "og:site_name", content: og.siteName });
    if (og.locale) meta("og:locale", { property: "og:locale", content: og.locale });
    ogImages.forEach((im, i) => {
        meta(`ogi${i}`, { property: "og:image", content: abs(im.url) });
        if (im.type) meta(`ogit${i}`, { property: "og:image:type", content: im.type });
        if (im.width) meta(`ogiw${i}`, { property: "og:image:width", content: String(im.width) });
        if (im.height) meta(`ogih${i}`, { property: "og:image:height", content: String(im.height) });
        if (im.alt) meta(`ogia${i}`, { property: "og:image:alt", content: im.alt });
    });
    if (og.type) meta("og:type", { property: "og:type", content: og.type });
    if (og.publishedTime) meta("a:pt", { property: "article:published_time", content: og.publishedTime });
    if (og.modifiedTime) meta("a:mt", { property: "article:modified_time", content: og.modifiedTime });
    (og.authors ?? []).forEach((a, i) => meta(`a:au${i}`, { property: "article:author", content: a }));

    if (tw.card) meta("twitter:card", { name: "twitter:card", content: tw.card });
    if (tw.site) meta("twitter:site", { name: "twitter:site", content: tw.site });
    if (tw.creator) meta("twitter:creator", { name: "twitter:creator", content: tw.creator });
    if (tw.title) meta("twitter:title", { name: "twitter:title", content: tw.title });
    if (tw.description) meta("twitter:description", { name: "twitter:description", content: tw.description });
    twImages.forEach((im, i) => {
        meta(`twi${i}`, { name: "twitter:image", content: abs(im.url) });
        if (im.alt) meta(`twia${i}`, { name: "twitter:image:alt", content: im.alt });
        if (im.width) meta(`twiw${i}`, { name: "twitter:image:width", content: String(im.width) });
        if (im.height) meta(`twih${i}`, { name: "twitter:image:height", content: String(im.height) });
    });

    return (
        <Head>
            {tags}
            {children}
        </Head>
    );
}
