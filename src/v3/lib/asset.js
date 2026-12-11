/**
 * Base URL for every image of the v3 pages (Bangalore AI city page + Bangalore AI blog).
 * The files live in public/adlearnbay/v3/images/… and are mirrored 1:1 in S3 at adlearnbay/v3/images/….
 *
 * Served from the CDN (S3 adlearnbay/v3, uploaded 3 Dec 2026). For local work on new images, point it at
 * "/adlearnbay/v3" (public/adlearnbay/v3, not committed) until they are uploaded.
 */
export const ASSET = "https://d32and0ii3b8oy.cloudfront.net/adlearnbay/v3";
