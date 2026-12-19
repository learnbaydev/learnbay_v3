
/**
 * Hero lines that stay on one line on a phone (client, 15 Dec 2026: "in mobile, don't use 2 lines for 1 point, make this
 * changes in mobile version of all the pages"). The words never change; the type size follows the longest line, worked
 * out here from the font's own letter widths, so it is right before any script runs. Styles: .pt-fit and .new-fit in
 * app/v9.css, phones only.
 */

/** Plus Jakarta Sans letter widths in hundredths of an em, characters 32 to 126 (the wider of weights 500 and 600) */
const WIDTHS = "18 34 46 87 65 102 77 29 35 35 52 64 33 57 35 48 72 39 60 61 65 62 60 55 63 60 35 37 64 64 64 56 93 69 69 78 74 61 58 82 74 27 39 67 54 87 74 88 65 88 65 65 53 71 68 101 64 65 58 38 48 38 64 64 37 58 67 61 67 61 40 66 59 25 25 57 25 92 59 65 67 67 36 51 41 59 55 86 54 57 47 37 36 37 64"
    .split(" ")
    .map(Number);
/** the letter-spacing .pt-fit and .new-fit set */
const TRACKING = -0.025;

const lineEm = (t) => [...t].reduce((w, c) => w + (WIDTHS[c.charCodeAt(0) - 32] ?? 100) / 100 + TRACKING, 0);

/** for a list of points: every point takes the size at which the longest one fits */
export const pointsFit = (points) => ({ "--pt-em": Math.max(...points.map(lineEm)).toFixed(2) });

/** for the "New" line: only when one line still leaves readable type (about 12px at 375px); a longer one keeps two lines */
export function newLineFit(t) {
    const em = lineEm(t);
    return em <= 24 ? { className: "new-fit", style: { "--pt-em": em.toFixed(2) } } : {};
}
