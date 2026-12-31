import { Award } from "@/v3/a2p2/components/icons";
import { DemoForm } from "@/v3/a2p2/components/location/demo-form";
/**
 * FDE V4 scholarship card in the fee section (client, 9 Dec 2026: "add scholarship, from here also, just like you have
 * added in the ai courses in Bangalore city pages"). The Bangalore AI page's scholarship card, word for word: the mint
 * tile with the award mark, its title (live page data, fee.scholarship.title) and its line (content/locations/pilot/
 * bangalore-ai.ts, fee.scholarship.body), and the eligibility form inline, no popup. The form is the FDE lead kit's
 * own scholarship form (same button, intent and thank-you copy as Bangalore AI, sent for the FDE program), without
 * the Online / Offline toggle, as on the FDE city pages (fde-city-kit.ts). Since 9 Dec 2026 placed and built as on the
 * Bangalore AI page (client: "arrange it in the way that you have done in the ai bangalore page"): the mint card beside
 * the fee card (program-page `feeSide`), the copy on top and the form right in the card (onTint), no inner white box.
 */
const TITLE = "Scholarship"; // client, 9 Dec 2026: "Change the heading of the form from Scholarship Details to just Scholarship"
const BODY = "Get up to 25% off the fee, based on a quick profile review.";
export function FdeV4Scholarship({ form, source = "program:/artificial-intelligence/forward-deployed-engineer-course" }) {
    return (<div className="flex flex-col rounded-[1.75rem] bg-t-mint p-7 sm:p-9">
      <span aria-hidden className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/80">
        <Award strokeWidth={1.8} className="size-6"/>
      </span>
      <h3 className="mt-6 text-2xl font-bold tracking-[-0.025em]">{TITLE}</h3>
      <p className="mt-3 max-w-[44ch] text-[1.0625rem] leading-relaxed text-char/85">{BODY}</p>
      {/* inline: the visitor applies here instead of in a popup */}
      <DemoForm f={{ ...form, noMode: 1 }} note={[]} source={source} onTint className="mt-6"/>
    </div>);
}
