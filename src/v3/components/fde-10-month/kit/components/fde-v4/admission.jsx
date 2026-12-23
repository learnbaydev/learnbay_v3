// Private copy for the FDE Career Transition page (22 Dec 2026), from src/components/fde-v4/admission.tsx: this branch's own copy serves its other pages unchanged.
import { CalendarCheck, PhoneCall, UserRound } from "@/v3/components/icons";
import { cn } from "@/v3/lib/utils";
import { FlipCard, FlipGroup } from "@/v3/components/fde-10-month/kit/components/fde-v4/flip";
/**
 * FDE V4 admission steps (client, 8 Dec 2026: "all the cards will be visible but empty. Once scroll, each of the card
 * flips and shows the identity from left to right"). The same three step cards as V1 (colour tile, icon, number,
 * step name), each on the back of a blank dark card; once the row is on screen all
 * the cards turn together (./flip). Heading and the demo button stay the program page's own.
 */
const ICONS = [PhoneCall, UserRound, CalendarCheck];
const TILES = ["bg-t-yellow", "bg-t-mint", "bg-t-lilac"];
// the blank side: V4's dark cover (#1d1d1f with a faint dot grid), as on the why cards
const cover = "h-full rounded-[1.75rem] bg-[#1d1d1f] [background-image:radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [background-size:1.125rem_1.125rem]";
/** `icons`: a page's own icons, one per step (role-based cloud pages, 22 Dec 2026: four steps) */
export function FdeV4Admission({ steps, icons = ICONS }) {
    return (
    // four steps (FDE copy V2, 19 Dec 2026: the brochure's demo class, test, interview, offer) sit 2 + 2, then in one row
    <FlipGroup as="ol" className={cn("mt-10 grid gap-3", steps.length === 4 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3")}>
      {steps.map((st, i) => {
            const Icon = icons[i] ?? PhoneCall;
            return (<FlipCard key={st.title} front={<div className={cover}/>} back={<div className={cn("flex h-full flex-col rounded-[1.75rem] p-7", TILES[i % TILES.length])}>
                <div className="flex items-center justify-between">
                  <span aria-hidden className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/80">
                    <Icon strokeWidth={1.8} className="size-6"/>
                  </span>
                  <span className="text-[2.5rem] leading-none font-extrabold tracking-[-0.05em] text-char/70">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <h3 className="mt-6 text-2xl font-bold tracking-[-0.025em]">{st.title}</h3>
                {st.line ? <p className="mt-2 text-[0.9375rem] leading-relaxed text-char/80">{st.line}</p> : null}
              </div>}/>);
        })}
    </FlipGroup>);
}
