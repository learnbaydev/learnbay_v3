// Private copy for the FDE Career Transition page (22 Dec 2026), from src/lib/hero-h1.ts: this branch's own copy serves its other pages unchanged.
/**
 * The class every hero H1 carries: the shared size (src/app/hero-h1.css), or its one smaller variant (80%) for long names.
 * Do not set hero heading sizes on individual pages.
 *
 * A name is long when, at the full size, it would run past 3 lines from 768px up or past 4 lines on phones. That depends
 * only on how many characters fit beside whatever shares the row, so each hero says how wide its heading is
 * (measured on all 176 pages, 21 Dec 2026).
 */
const LIMIT = {
    /** the heading has the whole row (the centred course heroes, the policy pages) */
    full: 54,
    /** the heading shares the row with a form, a picture or a card */
    half: 41,
    /** the student projects hero: a wider picture leaves less room */
    narrow: 40,
};
export function heroH1(h1, width) {
    return h1.trim().length > LIMIT[width] ? "hero-h1 hero-h1--long" : "hero-h1";
}
