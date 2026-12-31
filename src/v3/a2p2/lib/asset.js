import { ASSET } from "@/v3/lib/asset";

/**
 * Where the 2027 pages' pictures are served from. The source site serves them from /images; here most are on the CDN
 * (ASSET), and the ones added with this release ship in this repo's public folder (public/adlearnbay/v3), so the pages do
 * not wait for a CDN upload. Takes one path, or a srcset with several; full https://www.learnbay.co/images/ addresses
 * (share pictures, schema) stay full.
 */
const LOCAL = "/adlearnbay/v3";
const SITE = "https://www.learnbay.co";
/** path starts of the files that ship with the site */
const SHIPPED = [
  "/images/share/p27-",
  "/images/about/krishna-kumar-",
  "/images/about/abhishek-gupta-team",
  "/images/iit-patna-vishlesan-logo-400.webp",
  "/images/certs/capstone-w880.webp",
  "/images/certs/iit-patna-w880.webp",
  "/images/tools/apachespark.svg",
  "/images/tools/apacheairflow.svg",
  "/images/tools/apachekafka.svg",
  "/images/tools/groq.webp",
  "/images/tools/microsoft.svg",
  "/images/tools/powerautomate.webp",
  "/images/tools/replit.svg",
  "/images/tools/ultravox.webp",
  "/images/tools/uipath.webp",
  "/images/tools/jira.svg",
  "/images/tools/perplexity.svg"
];
const place = (p) => (SHIPPED.some((s) => p.startsWith(s)) ? `${LOCAL}${p}` : `${ASSET}${p}`);

export const asset = (s) => {
  if (s === "/india-dots.svg") return `${LOCAL}/images/india-dots.svg`;
  if (s.startsWith(`${SITE}/images/`)) {
    const at = place(s.slice(SITE.length));
    return at.startsWith("/") ? `${SITE}${at}` : at;
  }
  return s.replace(/(^|[\s,("'])(\/images\/[^\s,)"']+)/g, (m, before, p) => before + place(p));
};
