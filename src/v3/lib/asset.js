/**
 * Base URL for every image of the v3 pages (Bangalore AI city page + Bangalore AI blog).
 * The files live in public/adlearnbay/v3/images/… and are mirrored 1:1 in S3 at adlearnbay/v3/images/….
 *
 * Now (served from /public):  "/adlearnbay/v3"
 * After the S3 upload:        "https://d32and0ii3b8oy.cloudfront.net/adlearnbay/v3"
 */
export const ASSET = "/adlearnbay/v3";
