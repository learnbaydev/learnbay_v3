
const TEXT = new Set(["p", "ul", "ol", "table", "note", "checklist"]);
const isHeading = (b) => b.type === "h2" || b.type === "h3";

/**
 * Adds each sentence as a paragraph after the last text block (paragraph, list, table, note) of its section, so it
 * reads as the section's closing line and never lands after a lead card. Throws if a section or its text is
 * missing, so a changed article cannot drop a link silently. The panel goes at the end of the body (before the
 * FAQ, which the template renders after the body).
 */
export function addInterlinks(source, links, panel) {
    const blocks = [...source];
    const inserts = [];
    for (const l of links) {
        const start = blocks.findIndex((b) => isHeading(b) && b.id === l.section);
        if (start < 0)
            throw new Error(`blog-interlinks: no section "${l.section}"`);
        let end = blocks.findIndex((b, j) => j > start && isHeading(b));
        if (end < 0)
            end = blocks.length;
        let at = -1;
        for (let j = start + 1; j < end; j++)
            if (TEXT.has(blocks[j].type))
                at = j;
        if (at < 0)
            throw new Error(`blog-interlinks: no text in section "${l.section}"`);
        inserts.push({ at, block: { type: "p", html: l.html } });
    }
    // bottom up, so earlier positions stay valid; two sentences for one spot keep their order
    inserts
        .map((x, i) => ({ ...x, i }))
        .sort((x, y) => y.at - x.at || y.i - x.i)
        .forEach(({ at, block }) => blocks.splice(at + 1, 0, block));
    return [...blocks, panel];
}

/** an internal link, as inline HTML */
export const ln = (href, text) => `<a href="${href}">${text}</a>`;
