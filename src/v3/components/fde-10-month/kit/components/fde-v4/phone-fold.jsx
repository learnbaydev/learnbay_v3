// Private copy for the FDE Career Transition page (22 Dec 2026), from src/components/fde-v4/phone-fold.tsx: this branch's own copy serves its other pages unchanged.
import { ChevronDown } from "@/v3/components/icons";
import { cn } from "@/v3/lib/utils";
/**
 * A phone-only "show more" for copy V2 pages (client, 18 Dec 2026: "Make them mobile friendly - looks too much verbose",
 * then "It shall not impact on SERP or AI ranking"). CSS only (fv4.css, `.pfold`): every word stays in the page's HTML,
 * as crawlers read it; on phones the `.pfold-more` parts wait behind this row until it is tapped, and from tablets up
 * the row is hidden and everything shows as before. No script, so nothing is rendered late.
 */
export function PhoneFoldToggle({ label, className }) {
    return (<label className={cn("pfold-toggle cursor-pointer items-center justify-between gap-3 font-bold", className)}>
      <input type="checkbox" className="sr-only"/>
      <span>{label}</span>
      <ChevronDown aria-hidden strokeWidth={2.2} className="size-5 shrink-0"/>
    </label>);
}
