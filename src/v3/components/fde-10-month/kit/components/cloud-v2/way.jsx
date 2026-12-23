// Private copy for the FDE Career Transition page (22 Dec 2026), from src/components/cloud-v2/way.tsx: this branch's own copy serves its other pages unchanged.
import { Award, Building2, CalendarClock, Check, Infinity as InfinityIcon, MessagesSquare, Pause, Rocket, Route, Sparkles, Target, Users, X } from "@/v3/components/icons";
import { SectionHead } from "@/v3/components/v9/cta";
import { cn } from "@/v3/lib/utils";
// white content card and the dark tile, as in ../fde-v4/why.tsx
const card = "rounded-[1.5rem] bg-[#fff] p-6 ring-1 ring-black/[0.06] shadow-[0_1px_2px_rgb(0_0_0/0.04)] sm:rounded-[1.75rem] sm:p-8";
const dark = "rounded-[1.5rem] bg-[#1d1d1f] p-6 text-[#f5f5f7] [background-image:radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [background-size:1.125rem_1.125rem] sm:rounded-[1.75rem] sm:p-10";
const h3 = "text-[1.375rem] leading-tight font-extrabold tracking-[-0.03em] sm:text-[1.75rem]";
const num = (i) => String(i + 1).padStart(2, "0");
function Chip({ Icon, tone }) {
    return (<span aria-hidden className={cn("inline-flex size-11 shrink-0 items-center justify-center rounded-2xl text-[#1d1d1f] sm:size-12", tone)}>
      <Icon strokeWidth={1.8} className="size-5 sm:size-6"/>
    </span>);
}
// the "Also included" icons, by what the line is about
const includedIcon = (t) => /3\+ years|flexi pass/i.test(t) ? InfinityIcon : /pause/i.test(t) ? Pause : /batch/i.test(t) ? CalendarClock : /project mentors/i.test(t) ? Users : /mock interview/i.test(t) ? MessagesSquare : /referral/i.test(t) ? Rocket : /client room/i.test(t) ? Building2 : /deploy/i.test(t) ? Rocket : /doubt/i.test(t) ? MessagesSquare : /AI Platform/i.test(t) ? Sparkles : Award;
export function CloudV2Way({ copy: c }) {
    // the role-based pages (no custom track) are shorter on phones: rows two by two, one-row steps, small "also included" pills
    const tight = !c.track;
    return (<section aria-labelledby="way-title" className="v9-panel v9-panel--plain">
      <div className="v9-wrap v9-pad">
        <SectionHead id="way-title" tag={c.tag} title={c.title} lede={c.lede}/>

        {/* the traditional way against the Learnbay way (brochure p4) */}
        {c.traditional && c.learnbay ? (<div className="mt-8 grid gap-3 sm:mt-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <div className={card}>
            <div className="flex items-center gap-3">
              <Chip Icon={X} tone="bg-t-peach"/>
              <h3 className={h3}>{c.traditional.head}</h3>
            </div>
            <ul className="mt-6 grid gap-2">
              {c.traditional.items.map((x) => (<li key={x} className="flex items-center gap-2.5 rounded-[1rem] bg-[#f5f5f7] px-4 py-3 text-[0.9875rem] font-semibold tracking-[-0.02em] text-[#6e6e73]">
                  <X aria-hidden strokeWidth={2.6} className="size-4 shrink-0 text-[#c2410c]"/>
                  {x}
                </li>))}
            </ul>
          </div>
          <div className={card}>
            <div className="flex items-center gap-3">
              <Chip Icon={Check} tone="bg-t-mint"/>
              <h3 className={h3}>{c.learnbay.head}</h3>
            </div>
            <ol className="mt-6 grid gap-2 sm:grid-cols-2">
              {c.learnbay.items.map((x, i) => (<li key={x.title} className="flex gap-3 rounded-[1rem] bg-[#f5f5f7] px-4 py-3.5">
                  <span className="text-[0.875rem] font-extrabold text-sapphire tabular-nums">{num(i)}</span>
                  <span className="min-w-0">
                    <span className="block text-[0.9875rem] leading-snug font-bold tracking-[-0.02em] text-[#1d1d1f]">{x.title}</span>
                    <span className="mt-0.5 block text-[0.875rem] leading-relaxed text-[#6e6e73]">{x.body}</span>
                  </span>
                </li>))}
            </ol>
          </div>
        </div>) : null}

        {/* Customise your own track (p9) and BYOP (p10) */}
        <div className={cn("grid gap-3", c.track && "lg:grid-cols-2", c.traditional && c.learnbay ? "mt-3" : "mt-8 sm:mt-10")}>
          {c.track ? (<article className={card}>
            <div className="flex items-center gap-3">
              <Chip Icon={Route} tone="bg-t-sky"/>
              <h3 className={h3}>{c.track.title}</h3>
            </div>
            <p className="mt-5 text-[1.125rem] leading-snug font-bold tracking-[-0.02em] text-[#1d1d1f]">{c.track.line}</p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#6e6e73] sm:text-base">{c.track.body}</p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {c.track.options.map((o) => (<li key={o} className="rounded-full bg-sapphire-tint px-4 py-2 text-[0.875rem] font-bold text-sapphire-deep">
                  {o}
                </li>))}
            </ul>
            <p className="mt-5 text-[0.875rem] leading-relaxed text-[#6e6e73]">{c.track.note}</p>
          </article>) : null}
          <article className={card}>
            <div className="flex items-center gap-3">
              <Chip Icon={Target} tone="bg-t-lilac"/>
              <h3 className={h3}>{c.byop.title}</h3>
            </div>
            <p className="mt-5 text-[1.125rem] leading-snug font-bold tracking-[-0.02em] text-[#1d1d1f]">{c.byop.line}</p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#6e6e73] sm:text-base">{c.byop.body}</p>
            <dl className={cn("mt-5 grid gap-2", c.byop.rows.length === 4 ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3")}>
              {c.byop.rows.map((r) => (<div key={r.label} className={cn("rounded-[1rem] bg-[#f5f5f7] px-4 py-3", c.byop.rows.length === 4 && r.items.length !== 2 && "max-sm:col-span-2")}>
                  <dt className="text-[0.75rem] font-bold tracking-[0.06em] text-sapphire uppercase">{r.label}</dt>
                  {r.items.map((x) => (<dd key={x} className="mt-1 text-[0.9375rem] leading-snug font-semibold text-[#1d1d1f]">
                      {x}
                    </dd>))}
                </div>))}
            </dl>
            <p className="mt-5 text-[0.875rem] leading-relaxed text-[#6e6e73]">{c.byop.note}</p>
          </article>
        </div>

        {/* the AI Co-Lab experience (p11), on the dark tile */}
        <article className={cn(dark, "mt-3 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12")}>
          <div>
            <div className="flex items-center gap-3">
              <Chip Icon={Users} tone="bg-t-yellow"/>
              <h3 className={cn(h3, "text-[#f5f5f7]")}>{c.colab.title}</h3>
            </div>
            <p className="mt-5 text-[1.125rem] leading-snug font-bold tracking-[-0.02em]">{c.colab.line}</p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#a1a1a6] sm:text-base">{c.colab.body}</p>
            <p className="mt-6 text-[0.75rem] font-bold tracking-[0.06em] text-[#a1a1a6] uppercase">{c.colab.gainHead}</p>
            <ul className="mt-3 grid gap-2">
              {c.colab.gains.map((g) => (<li key={g} className="flex items-start gap-2.5 text-[0.9375rem] leading-snug font-medium">
                  <span aria-hidden className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-sapphire text-white">
                    <Check strokeWidth={3} className="size-3"/>
                  </span>
                  {g}
                </li>))}
            </ul>
            <p className="mt-6 text-[0.875rem] leading-relaxed text-[#a1a1a6]">{c.colab.partners}</p>
          </div>
          <ol className={cn("grid gap-3 self-center sm:grid-cols-2", tight && "max-sm:gap-2")}>
            {c.colab.steps.map((s, i) => (<li key={s.title} className={cn("rounded-[1.25rem] bg-[rgb(255_255_255/0.06)] p-5 ring-1 ring-[rgb(255_255_255/0.1)]", tight && "max-sm:grid max-sm:grid-cols-[2.25rem_minmax(0,1fr)] max-sm:gap-x-2 max-sm:p-3.5")}>
                <span className={cn("text-[2rem] leading-none font-extrabold tracking-[-0.04em] text-[#6e8bff] tabular-nums", tight && "max-sm:row-span-2 max-sm:text-[1.375rem]")}>{num(i)}</span>
                <h4 className={cn("mt-3 text-[1.0625rem] leading-tight font-bold tracking-[-0.02em]", tight && "max-sm:mt-0.5")}>{s.title}</h4>
                <p className={cn("mt-1.5 text-[0.875rem] leading-relaxed text-[#a1a1a6]", tight && "max-sm:mt-1 max-sm:leading-snug")}>{s.body}</p>
              </li>))}
          </ol>
        </article>

        {/* also included (p5), as the Why section's highlight tiles */}
        <h3 className={cn(h3, tight ? "mt-8 sm:mt-10" : "mt-12 sm:mt-16")}>{c.included.head}</h3>
        <ul className={cn("mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4", tight && "max-sm:mt-4 max-sm:flex max-sm:flex-wrap max-sm:gap-2")}>
          {c.included.items.map((t) => {
            const Icon = includedIcon(t);
            return (<li key={t} className={cn("flex items-center gap-3 rounded-[1.25rem] bg-white px-4 py-4 text-[#1d1d1f] ring-1 ring-black/[0.06]", tight && "max-sm:gap-2 max-sm:rounded-full max-sm:py-1.5 max-sm:pr-3.5 max-sm:pl-1.5")}>
                <span aria-hidden className={cn("inline-flex size-9 shrink-0 items-center justify-center rounded-[0.75rem] bg-sapphire-tint text-sapphire-deep", tight && "max-sm:size-7 max-sm:rounded-full")}>
                  <Icon strokeWidth={1.9} className="size-[1.125rem]"/>
                </span>
                <span className={cn("text-[0.9375rem] leading-snug font-semibold tracking-[-0.01em]", tight && "max-sm:text-[0.875rem]")}>{t}</span>
              </li>);
        })}
        </ul>
      </div>
    </section>);
}
