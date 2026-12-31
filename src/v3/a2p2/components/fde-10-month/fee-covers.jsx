import { BadgeCheck, Check } from "@/v3/a2p2/components/icons";
/** Beside the fee card: what the fee covers (brochure, p. 67), in the scholarship card's place and form (this program's
 *  brochure offers no scholarship). */
export function FeeCovers({ items, title = "The fee covers" }) {
    return (<div className="flex flex-col rounded-[1.75rem] bg-t-mint p-7 sm:p-9">
      <span aria-hidden className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/80">
        <BadgeCheck strokeWidth={1.8} className="size-6"/>
      </span>
      <h3 className="mt-6 text-2xl font-bold tracking-[-0.025em]">{title}</h3>
      <ul className="mt-5 grid gap-3">
        {items.map((t) => (<li key={t} className="flex items-start gap-3 text-[1.0625rem] leading-snug font-medium">
            <Check aria-hidden strokeWidth={2.6} className="mt-0.5 size-5 shrink-0 text-sapphire"/>
            {t}
          </li>))}
      </ul>
    </div>);
}
