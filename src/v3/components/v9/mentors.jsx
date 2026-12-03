import { Marquee } from "@/v3/components/ui/marquee";
import { mentorsFigma, mentorsLive, tileBg } from "@/v3/content/people";
import { cn } from "@/v3/lib/utils";

/** `compact`: a shorter pill (about 5.25rem tall, smaller photo) for use inside a section rather than as its own band */
export function Pill({ m, hidden, compact }) {
    return (<li className={cn("flex shrink-0 items-center justify-between gap-3 rounded-full py-2.5 pr-2.5", compact ? "h-[5.25rem] w-[min(72vw,17rem)] pl-6" : "h-[7.75rem] w-[min(80vw,22.5rem)] pl-7", tileBg[m.tile])} aria-hidden={hidden || undefined}>
      <div className="min-w-0">
        <p className={cn("truncate leading-tight font-bold tracking-[-0.02em] text-char", compact ? "text-base" : "text-lg")}>{m.name}</p>
        <p className="mt-1 line-clamp-2 text-[0.875rem] leading-snug text-char/80">{[m.role, m.company].filter(Boolean).join(" · ") || "Learnbay mentor"}</p>
        {m.years ? <p className="mt-1 text-[0.8125rem] font-semibold text-char/80">{m.years} in industry</p> : null}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={m.photo} alt={hidden ? "" : `${m.name}, Learnbay mentor`} width={104} height={104} loading="lazy" decoding="async" className={cn("shrink-0 rounded-full object-cover object-top", compact ? "size-16 border-[3px] border-white/70" : "size-[6.5rem] border-4 border-white/70")}/>
    </li>);
}

const rowA = [mentorsFigma[0], mentorsLive[0], mentorsFigma[1], mentorsLive[1], mentorsFigma[2]];
const rowB = [mentorsLive[2], mentorsLive[3], mentorsLive[4], mentorsLive[5], mentorsLive[6]];

/** Mentors (ZenEd): colourful pill cards with photo, name, company and years; two rows drift in opposite directions. */
export function Mentors({ title = "The people who’ll be in the room with you every weekend.", lede = "Practitioners from Google, Amazon, Microsoft, Walmart, PayPal and more, who build AI and data systems for a living.", rows = [rowA, rowB], plain, } = {}) {
    return (<section id="mentors" aria-labelledby="mentors-title" className={cn("v9-panel scroll-mt-28 overflow-hidden", plain && "v9-panel--plain")}>
      <div className="v9-pad">
        <div className="v9-wrap flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="v9-tag">Industry practitioners</p>
            <h2 id="mentors-title" className="v9-h2 mt-4 max-w-[19ch]">
              {title}
            </h2>
          </div>
          <p className="v9-lede lg:max-w-[40ch]">{lede}</p>
        </div>
        <div className="v9-fade-x mt-12 flex flex-col gap-3">
          <Marquee repeat={2} pauseOnHover className="p-0 [--duration:60s] [--gap:0.75rem]">
            <ul className="flex gap-3">
              {rows[0].map((m) => (<Pill key={m.name} m={m}/>))}
            </ul>
          </Marquee>
          <Marquee repeat={2} reverse pauseOnHover className="p-0 [--duration:66s] [--gap:0.75rem]">
            <ul className="flex gap-3">
              {rows[1].map((m) => (<Pill key={m.name} m={m}/>))}
            </ul>
          </Marquee>
        </div>
      </div>
    </section>);
}
