
/**
 * Per-page wording packs for the six FDE location pages (client, 7 Dec 2026: "at least 70% uniqueness").
 * The course is the same everywhere (same modules, projects, fee, certificates, placement terms); each page says it
 * in its own words, so no two pages repeat the same sentences.
 *
 * Import rule: files in fde-pack/ and fde-local/ import only from this file and ../../types, never from
 * bangalore-fde.ts or fde-city-kit.ts (those import the packs, and a cycle would break the build).
 */

export const k = (t) => ({ t, b: 1 });
export const link = (t, href) => ({ t, href });
/** an external source: nofollow, opens in a new tab */
export const src = (t, href) => ({ t, href, nofollow: 1 });
