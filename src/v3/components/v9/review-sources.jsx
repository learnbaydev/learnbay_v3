import { REVIEW_SOURCES } from "@/v3/content/reviews-real";

const nameCls = "font-semibold text-char";

/**
 * Where the review cards come from. Names only, no links: reviews never send readers off the page
 * (client, 3 Dec 2026). Scores only for the two platforms that state one: Google and Course Report
 * (Trustpilot and MouthShut are named, not scored; see content/reviews-real.ts for why).
 */
export function ReviewSourcesLine({ className }) {
    const s = REVIEW_SOURCES;
    return (<p className={className ?? "text-[0.8125rem] leading-relaxed text-smoke"}>
      Real reviews from <span className={nameCls}>Google</span> ({s.google.rating}/5, {s.google.count} reviews),{" "}
      <span className={nameCls}>Course Report</span> ({s.courseReport.rating}/5, {s.courseReport.count} reviews),{" "}
      <span className={nameCls}>Trustpilot</span> and <span className={nameCls}>MouthShut</span>.
    </p>);
}
