import Script from "next/script";
/**
 * Woolf's Badge and Block, as Woolf's guide gives them ("Learnbay: Woolf Badge and Block update", The Woolf Team,
 * 31 Oct 2026; client, 10 Dec 2026: "follow the guide for the three pages or future pages of masters").
 * The markup is Woolf's code unchanged, so Woolf can confirm it is live: only `data-skin` may change (light / dark).
 * The fallback link is Woolf's own (no nofollow or new tab added: the guide says not to change anything else).
 * The script loads once per page however many embeds there are (next/script dedupes by src).
 */
const SRC = "https://woolf.education/embed/v1.js";
export function WoolfBadge({ skin = "light" }) {
    return (<>
      <Script src={SRC} strategy="lazyOnload"/>
      <div data-woolf-embed="badge" data-college="learnbay" data-skin={skin}>
        <a href="https://woolf.education/verify/learnbay#badge">Check Learnbay&apos;s status with Woolf</a>
      </div>
    </>);
}
/** full width: the guide asks for its own section, in the part that explains the degree, above the FAQ */
export function WoolfBlock() {
    return (<>
      <Script src={SRC} strategy="lazyOnload"/>
      <div data-woolf-embed="block" data-college="learnbay">
        <a href="https://woolf.education/verify/learnbay#block">Check Learnbay&apos;s status with Woolf</a>
      </div>
    </>);
}
