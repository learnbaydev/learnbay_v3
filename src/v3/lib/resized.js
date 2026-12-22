/**
 * srcSet through Next's image optimizer (/_next/image) for a CDN image that only exists at one, larger size.
 * The optimizer resizes it and serves AVIF or WebP (next.config.js `images`); widths must be in Next's default
 * imageSizes / deviceSizes (16-384, 640+). Mobile speed (22 Dec 2026): the alumni photos were 440-480px files shown
 * at about 180px.
 */
export const optimized = (src, w, q = 75) => `/_next/image?url=${encodeURIComponent(src)}&w=${w}&q=${q}`;

export const resizedSrcSet = (src, widths = [256, 384]) =>
    src && /^https:\/\/d32and0ii3b8oy\.cloudfront\.net\//.test(src) ? widths.map((w) => `${optimized(src, w)} ${w}w`).join(", ") : undefined;
