// Private copy for the FDE Career Transition page (22 Dec 2026), from src/components/fde-v4/accelerator.tsx: this branch's own copy serves its other pages unchanged.
import { ArrowUpRight, Check, ChevronRight, GraduationCap, Headset, Plus, X } from "@/v3/components/icons";
import { CounsellingButton } from "@/v3/components/site/counselling-provider";
import { Dot, SectionHead } from "@/v3/components/v9/cta";
import { cn } from "@/v3/lib/utils";
// the site's parts, as in ./why.tsx and ../cloud-v2/way.tsx
const card = "rounded-[1.5rem] bg-[#fff] p-6 ring-1 ring-black/[0.06] shadow-[0_1px_2px_rgb(0_0_0/0.04)] sm:rounded-[1.75rem] sm:p-8";
const dark = "rounded-[1.5rem] bg-[#1d1d1f] p-6 text-[#f5f5f7] [background-image:radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [background-size:1.125rem_1.125rem] sm:rounded-[1.75rem] sm:p-10";
const h3 = "text-[1.375rem] leading-tight font-extrabold tracking-[-0.03em] sm:text-[1.75rem]";
const sub = "text-[clamp(1.5rem,1.2rem+1vw,2.125rem)] leading-tight font-extrabold tracking-[-0.03em] text-[#1d1d1f]";
const label = "text-[0.75rem] font-bold tracking-[0.06em] uppercase";
const body = "text-[0.9375rem] leading-relaxed text-[#6e6e73] sm:text-base";
const row = "rounded-[1rem] bg-[#f5f5f7] px-4 py-3";
const num = (i) => String(i + 1).padStart(2, "0");
const tones = ["bg-t-yellow", "bg-t-mint", "bg-t-lilac", "bg-t-peach", "bg-t-sky", "bg-t-pink"];
function Chip({ Icon, tone }) {
    return (<span aria-hidden className={cn("inline-flex size-11 shrink-0 items-center justify-center rounded-2xl text-[#1d1d1f] sm:size-12", tone)}>
      <Icon strokeWidth={1.8} className="size-5 sm:size-6"/>
    </span>);
}
/* ------------------------------------------------------------------------------------------------------------------ */
/* Which program fits you (p10), how we're different (p8), you skip / you learn (p11)                                 */
/* ------------------------------------------------------------------------------------------------------------------ */
export function FdeV2Program({ c }) {
    return (<section aria-labelledby="fit-program-title" className="v9-panel v9-panel--plain">
      <div className="v9-wrap v9-pad">
        <SectionHead id="fit-program-title" tag={c.tag} title={c.title} lede={c.lede}/>

        <ol className="mt-8 grid gap-2 sm:mt-10 md:grid-cols-2">
          {c.questions.map((q, i) => (<li key={q} className="flex items-start gap-3 rounded-[1.25rem] bg-white px-5 py-4 ring-1 ring-black/[0.06]">
              <span className="text-[0.875rem] font-extrabold text-sapphire tabular-nums">Q{i + 1}</span>
              <span className="text-[1rem] leading-snug font-semibold tracking-[-0.01em] text-[#1d1d1f]">{q}</span>
            </li>))}
        </ol>

        <ul className="mt-3 grid gap-3 md:grid-cols-3">
          {c.options.map((o) => {
            const ours = Boolean(o.badge);
            return (<li key={o.name} className={cn(ours ? dark : card, "flex flex-col !p-6 sm:!p-7")}>
                <div className="flex items-center justify-between gap-3">
                  <span className={cn(label, ours ? "text-[#a1a1a6]" : "text-sapphire")}>{o.when}</span>
                  {o.badge ? <span className="shrink-0 rounded-full bg-sapphire px-3 py-1 text-[0.75rem] font-bold text-white">{o.badge}</span> : null}
                </div>
                <p className={cn("mt-5 text-[1.75rem] leading-none font-extrabold tracking-[-0.04em]", ours ? "text-[#6e8bff]" : "text-[#1d1d1f]")}>{o.length}</p>
                <h3 className={cn("mt-3 text-[1.25rem] leading-tight font-extrabold tracking-[-0.025em]", ours ? "text-[#f5f5f7]" : "text-[#1d1d1f]")}>{o.name}</h3>
                <p className={cn("mt-2 text-[0.9375rem] leading-relaxed", ours ? "text-[#a1a1a6]" : "text-[#6e6e73]")}>{o.body}</p>
                {o.href ? (<a href={o.href} className="mt-auto inline-flex items-center gap-1.5 pt-5 text-[0.9375rem] font-bold text-sapphire hover:underline">
                    See {o.name} <ArrowUpRight aria-hidden strokeWidth={2.2} className="size-4"/>
                  </a>) : null}
              </li>);
        })}
        </ul>
        {c.unsureCta ? (<div className="mt-3 flex flex-col gap-5 rounded-[1.5rem] bg-white p-5 ring-1 ring-black/[0.06] sm:p-6 md:flex-row md:items-center md:justify-between md:gap-8">
            <div className="flex items-center gap-4">
              <Chip Icon={Headset} tone="bg-t-mint"/>
              <div>
                <h3 className="text-[1.125rem] leading-snug font-extrabold tracking-[-0.02em] text-[#1d1d1f] sm:text-[1.25rem]">{c.unsureCta.ask}</h3>
                <p className="mt-1 text-[0.9375rem] leading-snug text-[#6e6e73]">{c.unsure}</p>
              </div>
            </div>
            <CounsellingButton className="v9-cta w-full shrink-0 justify-between md:w-auto" program={c.unsureCta.program} programTitle={c.unsureCta.programTitle}>
              {c.unsureCta.label}
              <Dot />
            </CounsellingButton>
          </div>) : (<p className="mt-4 text-[0.9375rem] font-semibold text-[#1d1d1f]">{c.unsure}</p>)}

        {/* how we're different (p8): the brochure's side by side */}
        <h3 className={cn(sub, "mt-12 sm:mt-16")}>{c.compare.title}</h3>
        <div className={cn(card, "mt-6 !p-3 sm:!p-4")}>
          <div aria-hidden className="hidden grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)] gap-3 px-4 pt-2 pb-3 md:grid">
            <span />
            <span className={cn(label, "text-[#6e6e73]")}>Most AI courses</span>
            <span className={cn(label, "text-sapphire")}>This program</span>
          </div>
          <dl className="grid gap-2">
            {c.compare.rows.map((r) => (<div key={r.label} className={cn(row, "grid gap-1.5 md:grid-cols-[11rem_minmax(0,1fr)_minmax(0,1fr)] md:items-center md:gap-3")}>
                <dt className="text-[0.875rem] font-bold text-[#1d1d1f]">{r.label}</dt>
                <dd className="flex items-start gap-2 text-[0.9375rem] text-[#6e6e73]">
                  <X aria-hidden strokeWidth={2.6} className="mt-1 size-3.5 shrink-0 text-[#c2410c]"/>
                  <span>
                    <span className="md:hidden">Most AI courses: </span>
                    {r.them}
                  </span>
                </dd>
                <dd className="flex items-start gap-2 text-[0.9375rem] font-semibold text-[#1d1d1f]">
                  <Check aria-hidden strokeWidth={3} className="mt-1 size-3.5 shrink-0 text-sapphire"/>
                  {r.us}
                </dd>
              </div>))}
          </dl>
        </div>

        {/* you skip / you learn (p11) */}
        <h3 className={cn(sub, "mt-12 sm:mt-16")}>{c.skip.title}</h3>
        <p className={cn(body, "mt-3 max-w-[48rem]")}>{c.skip.lede}</p>
        <div className="mt-6 grid gap-3 lg:grid-cols-2">
          <div className={card}>
            <p className={cn(label, c.skip.build ? "text-sapphire" : "text-[#c2410c]")}>{c.skip.skipHead}</p>
            <ul className="mt-4 grid gap-2">
              {c.skip.skips.map((s) => (<li key={s.name} className={cn(row, "flex items-center justify-between gap-3")}>
                  {c.skip.build ? (<span className="flex items-center gap-2.5 text-[0.9875rem] font-semibold text-[#1d1d1f]">
                      <Check aria-hidden strokeWidth={3} className="size-4 shrink-0 text-sapphire"/>
                      {s.name}
                    </span>) : (<span className="flex items-center gap-2.5 text-[0.9875rem] font-semibold text-[#6e6e73] line-through decoration-[#c2410c]/60">
                    <X aria-hidden strokeWidth={2.6} className="size-4 shrink-0 text-[#c2410c]"/>
                    {s.name}
                  </span>)}
                  <span className="shrink-0 text-[0.875rem] font-bold text-[#1d1d1f]">{s.note}</span>
                </li>))}
            </ul>
            <p className="mt-4 flex items-center justify-between rounded-[1rem] bg-t-mint px-4 py-3.5 text-[#1d1d1f]">
              <span className="text-[0.9875rem] font-bold">{c.skip.saved.label}</span>
              <span className="text-[1.5rem] leading-none font-extrabold tracking-[-0.03em]">{c.skip.saved.value}</span>
            </p>
          </div>
          <div className={card}>
            <p className={cn(label, "text-sapphire")}>{c.skip.learnHead}</p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {c.skip.learns.map((l) => (<li key={l} className={cn(row, "flex items-center gap-2.5 text-[0.9875rem] font-semibold text-[#1d1d1f]")}>
                  <Plus aria-hidden strokeWidth={2.6} className="size-4 shrink-0 text-sapphire"/>
                  {l}
                </li>))}
            </ul>
            <p className="mt-4 rounded-[1rem] bg-sapphire-tint px-4 py-3.5 text-[0.9875rem] leading-snug font-bold text-sapphire-deep">{c.skip.math}</p>
          </div>
        </div>
        {/* the callout for learners who need the basics: the yellow tone with an icon chip, the program in bold */}
        {c.skip.more ? (<p className="mt-3 flex items-center gap-3 rounded-[1.25rem] bg-t-yellow px-4 py-4 text-[#1d1d1f] sm:gap-4 sm:px-6">
            <span aria-hidden className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-white/70 sm:size-11">
              <GraduationCap strokeWidth={1.9} className="size-5"/>
            </span>
            <span className="text-[0.9875rem] leading-snug sm:text-[1.0625rem]">
              <span className="font-extrabold">{c.skip.more.ask}</span> {c.skip.more.go}{" "}
              <strong className="font-extrabold underline decoration-[#1d1d1f]/30 decoration-2 underline-offset-4">{c.skip.more.name}</strong>.
            </span>
          </p>) : null}
      </div>
    </section>);
}
/* ------------------------------------------------------------------------------------------------------------------ */
/* The 32-week roadmap (p13)                                                                                          */
/* ------------------------------------------------------------------------------------------------------------------ */
export function FdeV2Path({ c }) {
    return (<section aria-labelledby="path-title" className="v9-panel v9-panel--plain">
      <div className="v9-wrap v9-pad">
        <SectionHead id="path-title" tag={c.tag} title={c.title} lede={c.lede}/>
        {/* six stages sit 3 + 3 (10-month program) */}
        <ol className={cn("mt-8 grid gap-3 sm:mt-10", c.terms.length === 6 ? "md:grid-cols-2 lg:grid-cols-3" : "lg:grid-cols-5")}>
          {c.terms.map((t, i) => {
            const mile = c.milestones.find((m) => m.after === i);
            const last = i === c.terms.length - 1;
            return (<li key={t.n} className="flex flex-col gap-3">
                <div className={cn(last ? dark : card, "flex h-full flex-col !p-5 sm:!p-6")}>
                  <div className="flex items-center justify-between gap-3">
                    <span className={cn("inline-flex size-10 items-center justify-center rounded-full text-[1.0625rem] font-extrabold", last ? "bg-sapphire text-white" : tones[i])}>{t.n}</span>
                    <span className={cn("text-[0.8125rem] font-bold", last ? "text-[#a1a1a6]" : "text-[#6e6e73]")}>{t.length}</span>
                  </div>
                  <p className={cn(label, "mt-4", last ? "text-[#6e8bff]" : "text-sapphire")}>{t.label ?? `Term ${t.n}`} · {t.weeks}</p>
                  <h3 className={cn("mt-1.5 text-[1.1875rem] leading-tight font-extrabold tracking-[-0.025em]", last ? "text-[#f5f5f7]" : "text-[#1d1d1f]")}>{t.theme}</h3>
                  <p className={cn("mt-2 text-[0.875rem] leading-relaxed", last ? "text-[#a1a1a6]" : "text-[#6e6e73]")}>{t.topics}</p>
                  <p className={cn("mt-auto pt-4 text-[0.875rem] font-bold", last ? "text-[#f5f5f7]" : "text-[#1d1d1f]")}>
                    <span className={cn("rounded-full px-3 py-1", last ? "bg-[rgb(255_255_255/0.1)]" : "bg-sapphire-tint text-sapphire-deep")}>
                      {last || (t.label && !t.label.startsWith("Term")) ? t.project : `Client project: ${t.project}`}
                    </span>
                  </p>
                </div>
                {mile ? (<div className="flex items-center gap-3 rounded-[1.25rem] bg-t-mint px-4 py-3 text-[#1d1d1f] lg:hidden">
                    <Check aria-hidden strokeWidth={3} className="size-4 shrink-0"/>
                    <span className="text-[0.9375rem] leading-snug">
                      <strong className="font-extrabold">
                        {mile.when}: {mile.title}.
                      </strong>{" "}
                      {mile.body}
                    </span>
                  </div>) : null}
              </li>);
        })}
        </ol>
        {/* desktop: the milestones under the row, on a 32-week bar */}
        <div aria-hidden className="mt-4 hidden lg:block">
          <div className="relative h-2 rounded-full bg-[#e8e8ed]">
            <span className="absolute inset-y-0 left-0 w-[81.25%] rounded-full bg-sapphire" style={c.done ? { width: `${c.done}%` } : undefined}/>
            <span className="absolute inset-y-0 left-[81.25%] right-0 rounded-full bg-[#1d1d1f]" style={c.done ? { left: `${c.done}%` } : undefined}/>
          </div>
        </div>
        <ul className="mt-4 hidden gap-3 lg:grid lg:grid-cols-2">
          {c.milestones.map((m) => (<li key={m.when} className="flex items-center gap-3 rounded-[1.25rem] bg-t-mint px-5 py-4 text-[#1d1d1f]">
              <Check aria-hidden strokeWidth={3} className="size-5 shrink-0"/>
              <span className="text-[1rem] leading-snug">
                <strong className="font-extrabold">
                  {m.when}: {m.title}.
                </strong>{" "}
                {m.body}
              </span>
            </li>))}
        </ul>
      </div>
    </section>);
}
/* ------------------------------------------------------------------------------------------------------------------ */
/* Real client work: the 4 client projects (pp14-17), the Client Room (p18), AI Co-Lab (p19)                          */
/* ------------------------------------------------------------------------------------------------------------------ */
export function FdeV2ClientWork({ c }) {
    return (<section aria-labelledby="client-work-title" className="v9-panel v9-panel--plain">
      <div className="v9-wrap v9-pad">
        <SectionHead id="client-work-title" tag={c.tag} title={c.title} lede={c.lede}/>

        <h3 className={cn(sub, "mt-10 sm:mt-14")}>{c.projectsTitle}</h3>
        <p className={cn(body, "mt-3 max-w-[52rem]")}>{c.projectsLede}</p>
        {/* phones: a sideways swipe, one card and a peek of the next */}
        <ol className="-mx-[var(--v9-gutter)] mt-6 flex snap-x snap-mandatory scroll-px-[var(--v9-gutter)] gap-3 overflow-x-auto px-[var(--v9-gutter)] pb-2 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-4">
          {c.projects.map((p, i) => (<li key={p.name} className={cn(card, "flex w-[82%] shrink-0 snap-start flex-col !p-6 md:w-auto")}>
              <div className="flex items-center justify-between gap-3">
                <Chip Icon={p.Icon} tone={tones[i]}/>
                <span className="text-right">
                  <span className={cn(label, "block text-sapphire")}>{p.term}</span>
                  <span className="block text-[0.8125rem] font-semibold text-[#6e6e73]">{p.industry}</span>
                </span>
              </div>
              <h4 className="mt-5 text-[1.375rem] leading-tight font-extrabold tracking-[-0.03em] text-[#1d1d1f]">{p.name}</h4>
              <p className="mt-1 text-[0.9375rem] leading-snug font-semibold text-[#1d1d1f]">{p.line}</p>
              <dl className="mt-4 grid gap-2 text-[0.875rem] leading-relaxed">
                <div>
                  <dt className={cn(label, "text-[#6e6e73]")}>The problem</dt>
                  <dd className="mt-0.5 text-[#1d1d1f]">{p.problem}</dd>
                </div>
                <div>
                  <dt className={cn(label, "text-[#6e6e73]")}>You build</dt>
                  <dd className="mt-0.5 text-[#1d1d1f]">{p.build}</dd>
                </div>
                <div className="mt-1 rounded-[0.875rem] bg-t-peach px-3.5 py-2.5">
                  <dt className={cn(label, "text-[#1d1d1f]")}>The twist</dt>
                  <dd className="mt-0.5 font-semibold text-[#1d1d1f]">{p.twist}</dd>
                </div>
              </dl>
            </li>))}
        </ol>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-3 rounded-[1.25rem] bg-white px-5 py-4 ring-1 ring-black/[0.06]">
          <p className="text-[0.9375rem] font-bold text-[#1d1d1f]">{c.loop.head}</p>
          <ol className="flex flex-wrap items-center gap-1.5">
            {c.loop.steps.map((s, i) => (<li key={s} className="flex items-center gap-1.5">
                <span className="rounded-full bg-sapphire-tint px-3 py-1 text-[0.875rem] font-bold text-sapphire-deep">{s}</span>
                {i < c.loop.steps.length - 1 ? <ChevronRight aria-hidden strokeWidth={2.4} className="size-4 text-[#a1a1a6]"/> : null}
              </li>))}
          </ol>
        </div>
        <p className="mt-3 text-[0.8125rem] text-[#6e6e73]">{c.note}</p>

        {/* the Client Room (p18), on the dark tile */}
        <article className={cn(dark, "mt-12 grid gap-8 sm:mt-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12")}>
          <div>
            <p className={cn(label, "text-[#6e8bff]")}>The Client Room</p>
            <h3 className="mt-3 text-[clamp(1.625rem,1.3rem+1.2vw,2.375rem)] leading-tight font-extrabold tracking-[-0.03em]">{c.room.title}</h3>
            <p className="mt-4 text-[1.125rem] leading-snug font-bold">{c.room.line}</p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#a1a1a6] sm:text-base">{c.room.body}</p>
            <p className={cn(label, "mt-6 text-[#a1a1a6]")}>{c.room.scoredHead}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {c.room.scored.map((s) => (<li key={s} className="rounded-full bg-[rgb(255_255_255/0.08)] px-3.5 py-1.5 text-[0.875rem] font-semibold ring-1 ring-[rgb(255_255_255/0.12)]">
                  {s}
                </li>))}
            </ul>
          </div>
          <ol className="grid grid-cols-2 gap-2 self-center sm:gap-3">
            {c.room.steps.map((s, i) => (<li key={s.title} className="rounded-[1.25rem] bg-[rgb(255_255_255/0.06)] p-4 ring-1 ring-[rgb(255_255_255/0.1)] sm:p-5">
                <span className="text-[1.5rem] leading-none font-extrabold tracking-[-0.04em] text-[#6e8bff] tabular-nums sm:text-[2rem]">{num(i)}</span>
                <h4 className="mt-3 text-[1.0625rem] leading-tight font-bold tracking-[-0.02em]">{s.title}</h4>
                <p className="mt-1.5 text-[0.875rem] leading-relaxed text-[#a1a1a6]">{s.body}</p>
              </li>))}
          </ol>
        </article>

        {/* AI Co-Lab (p19) */}
        <article className={cn(card, "mt-3 grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12")}>
          <div>
            <p className={cn(label, "text-sapphire")}>{c.colab.line}</p>
            <h3 className={cn(h3, "mt-3 text-[#1d1d1f]")}>{c.colab.title}</h3>
            <p className={cn(body, "mt-3")}>{c.colab.body}</p>
            <p className={cn(label, "mt-6 text-[#6e6e73]")}>{c.colab.gainHead}</p>
            <ul className="mt-3 grid gap-2">
              {c.colab.gains.map((g) => (<li key={g} className="flex items-start gap-2.5 text-[0.9375rem] leading-snug font-semibold text-[#1d1d1f]">
                  <span aria-hidden className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-sapphire text-white">
                    <Check strokeWidth={3} className="size-3"/>
                  </span>
                  {g}
                </li>))}
            </ul>
          </div>
          <ol className="grid grid-cols-2 gap-2 self-center sm:gap-3">
            {c.colab.steps.map((s, i) => (<li key={s.title} className={cn(row, "p-4 sm:p-5")}>
                <span className="text-[1.5rem] leading-none font-extrabold tracking-[-0.04em] text-sapphire tabular-nums sm:text-[2rem]">{num(i)}</span>
                <h4 className="mt-3 text-[1.0625rem] leading-tight font-bold tracking-[-0.02em] text-[#1d1d1f]">{s.title}</h4>
                <p className="mt-1.5 text-[0.875rem] leading-relaxed text-[#6e6e73]">{s.body}</p>
              </li>))}
          </ol>
        </article>
      </div>
    </section>);
}
/* ------------------------------------------------------------------------------------------------------------------ */
/* Build your own: BYOP (p20), the Entrepreneurship & Consultative Track (p21), Customise your track (p22)              */
/* ------------------------------------------------------------------------------------------------------------------ */
export function FdeV2BuildOwn({ c }) {
    const { byop, track, custom } = c;
    return (<section aria-labelledby="build-own-title" className="v9-panel v9-panel--plain">
      <div className="v9-wrap v9-pad">
        <SectionHead id="build-own-title" tag={c.tag} title={c.title} lede={c.lede}/>

        <div className="mt-8 grid gap-3 sm:mt-10 lg:grid-cols-2">
          {/* BYOP */}
          <article className={card}>
            <p className={cn(label, "text-sapphire")}>{byop.title}</p>
            <h3 className={cn(h3, "mt-3 text-[#1d1d1f]")}>{byop.line}</h3>
            <p className={cn(body, "mt-3")}>{byop.body}</p>
            <dl className="mt-5 grid gap-2 sm:grid-cols-3">
              {byop.rows.map((r) => (<div key={r.label} className={row}>
                  <dt className={cn(label, "text-sapphire")}>{r.label}</dt>
                  {r.items.map((x) => (<dd key={x} className="mt-1 text-[0.9375rem] leading-snug font-semibold text-[#1d1d1f]">
                      {x}
                    </dd>))}
                </div>))}
            </dl>
            <p className={cn(label, "mt-6 text-[#6e6e73]")}>{byop.ideasHead}</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {byop.ideas.map((x) => (<li key={x} className="rounded-full bg-sapphire-tint px-3.5 py-1.5 text-[0.875rem] font-bold text-sapphire-deep">
                  {x}
                </li>))}
            </ul>
            <ol className={cn("mt-6 grid gap-1.5", byop.ladder.length === 6 ? "grid-cols-3 sm:grid-cols-6 lg:grid-cols-3 xl:grid-cols-6" : "grid-cols-5")}>
              {byop.ladder.map((s, i) => (<li key={s.when} className={cn("rounded-[0.875rem] px-2 py-2.5 text-center", i === byop.ladder.length - 1 ? "bg-[#1d1d1f] text-[#f5f5f7]" : "bg-[#f5f5f7] text-[#1d1d1f]")}>
                  <span className={cn("block text-[0.6875rem] font-bold tracking-[0.04em] uppercase", i === byop.ladder.length - 1 ? "text-[#a1a1a6]" : "text-sapphire")}>{s.when}</span>
                  <span className="mt-0.5 block text-[0.8125rem] leading-tight font-bold sm:text-[0.875rem]">{s.what}</span>
                </li>))}
            </ol>
          </article>

          {/* Entrepreneurship & Consultative Track */}
          <article className={card}>
            <p className={cn(label, "text-sapphire")}>{track.title}</p>
            <h3 className={cn(h3, "mt-3 text-[#1d1d1f]")}>{track.line}</h3>
            <p className={cn(body, "mt-3")}>{track.body}</p>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {track.paths.map((p, k) => (<div key={p.head} className={row}>
                  <div className="flex items-center gap-2.5">
                    <span aria-hidden className={cn("inline-flex size-8 items-center justify-center rounded-xl text-[#1d1d1f]", tones[k + 1])}>
                      <p.Icon strokeWidth={1.9} className="size-4"/>
                    </span>
                    <span className={cn(label, "text-sapphire")}>{p.head}</span>
                  </div>
                  <p className="mt-2.5 text-[1rem] leading-snug font-bold text-[#1d1d1f]">{p.title}</p>
                  <ol className="mt-2 grid gap-1">
                    {p.steps.map((s, i) => (<li key={s} className="flex gap-2 text-[0.875rem] leading-snug text-[#1d1d1f]">
                        <span className="font-extrabold text-sapphire tabular-nums">{num(i)}</span>
                        {s}
                      </li>))}
                  </ol>
                </div>))}
            </div>
            <p className={cn(label, "mt-6 text-[#6e6e73]")}>{track.helpHead}</p>
            <ul className="mt-3 grid gap-2 sm:grid-cols-3">
              {track.help.map((h) => (<li key={h.title} className="text-[0.875rem] leading-snug">
                  <span className="block font-bold text-[#1d1d1f]">{h.title}</span>
                  <span className="text-[#6e6e73]">{h.body}</span>
                </li>))}
            </ul>
            <p className="mt-5 rounded-[1rem] bg-sapphire-tint px-4 py-3 text-[0.9375rem] leading-snug font-bold text-sapphire-deep">{track.leave}</p>
          </article>
        </div>

        {/* Customise your track (p22) */}
        <article className={cn(card, "mt-3")}>
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-10">
            <div>
              <p className={cn(label, "text-sapphire")}>{custom.title}</p>
              <h3 className={cn(h3, "mt-3 text-[#1d1d1f]")}>{custom.line}</h3>
              <p className={cn(body, "mt-3")}>{custom.body}</p>
              <ul className="mt-5 grid gap-2">
                {custom.choices.map((x, i) => (<li key={x.title} className={cn(row, "flex items-start gap-3")}>
                    <span aria-hidden className={cn("mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-xl text-[#1d1d1f]", tones[i + 2])}>
                      <x.Icon strokeWidth={1.9} className="size-4"/>
                    </span>
                    <span className="text-[0.9375rem] leading-snug">
                      <span className="block font-bold text-[#1d1d1f]">{x.title}</span>
                      <span className="text-[#6e6e73]">{x.body}</span>
                    </span>
                  </li>))}
              </ul>
            </div>
            <div>
              <p className={cn(label, "text-[#6e6e73]")}>{custom.exampleHead}</p>
              <ol className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                {custom.core.map((m, i) => (<li key={m} className="flex items-start gap-2 rounded-[0.75rem] bg-[#f5f5f7] px-2.5 py-2 text-[0.8125rem] leading-tight font-semibold text-[#1d1d1f]">
                    <span className="font-extrabold text-sapphire tabular-nums">{num(i)}</span>
                    {m}
                  </li>))}
                {custom.extras.map((x) => (<li key={x.name} className="col-span-1 flex flex-col rounded-[0.75rem] bg-[#1d1d1f] px-2.5 py-2 text-[#f5f5f7] sm:col-span-2">
                    <span className="text-[0.6875rem] font-bold tracking-[0.04em] text-[#6e8bff] uppercase">+ {x.tag}</span>
                    <span className="text-[0.875rem] leading-tight font-bold">{x.name}</span>
                  </li>))}
              </ol>
            </div>
          </div>
        </article>

        {/* also included, as the Why section's highlight tiles */}
        <h3 className={cn(sub, "mt-12 sm:mt-16")}>{c.includedHead}</h3>
        <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {c.included.map((t) => (<li key={t.title} className="flex items-center gap-3 rounded-[1.25rem] bg-white px-4 py-4 text-[#1d1d1f] ring-1 ring-black/[0.06]">
              <span aria-hidden className="inline-flex size-9 shrink-0 items-center justify-center rounded-[0.75rem] bg-sapphire-tint text-sapphire-deep">
                <t.Icon strokeWidth={1.9} className="size-[1.125rem]"/>
              </span>
              <span className="text-[0.9375rem] leading-snug font-semibold tracking-[-0.01em]">{t.title}</span>
            </li>))}
        </ul>
      </div>
    </section>);
}
