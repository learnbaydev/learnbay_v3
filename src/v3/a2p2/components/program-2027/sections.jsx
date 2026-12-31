import { ArrowRight, Check } from "@/v3/a2p2/components/icons";
import { KeepWords } from "@/v3/a2p2/components/site/keep-words";
import { CtaCounsel, SectionHead } from "@/v3/a2p2/components/v9/cta";
import { cn } from "@/v3/lib/utils";
import { iconOf, ToolPill } from "@/v3/a2p2/components/program-2027/marks";
import { ToolCards } from "@/v3/a2p2/components/program-2027/tool-cards";
/**
 * The brochure pages the FDE design has no section for: "Problems you will solve", "What you will be able to do" with
 * "Roles to aim for", the tracks, "AI Co-Lab" with the program's own theme, and the tools with what each is used for.
 * Built from the Why section's parts (../fde-v4/why.tsx): white cards with a hairline ring, pastel icon tiles and the dark
 * tile with the dot grid.
 */
const card = "rounded-[1.5rem] bg-[#fff] text-[#1d1d1f] ring-1 ring-black/[0.06] shadow-[0_1px_2px_rgb(0_0_0/0.04)]";
const dark = "bg-[#1d1d1f] text-[#f5f5f7] [background-image:radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [background-size:1.125rem_1.125rem]";
const tones = ["bg-t-yellow", "bg-t-mint", "bg-t-lilac", "bg-t-peach", "bg-t-sky"];
const h3 = "text-[1.375rem] leading-tight font-extrabold tracking-[-0.03em] sm:text-[1.625rem]";
function Term({ children, onDark }) {
    return <span className={cn("inline-flex w-fit shrink-0 rounded-full px-2.5 py-1 text-[0.75rem] leading-none font-semibold whitespace-nowrap", onDark ? "bg-[rgb(255_255_255/0.1)] text-(--a)" : "bg-(--a-tint) text-(--a-deep)")}>{children}</span>;
}
export function Problems({ copy: c }) {
    return (<section id="problems" aria-labelledby="problems-title" className="v9-panel scroll-mt-[8.5rem]">
      <div className="v9-wrap v9-pad">
        <SectionHead id="problems-title" tag={c.tag ?? "Problems you will solve"} title={c.title} lede={c.lede}/>
        <ul className={cn("p27-row mt-8 grid gap-3 md:grid-cols-6", c.items.length === 4 ? "xl:grid-cols-4" : "xl:grid-cols-5")}>
          {c.items.map((p, i) => {
            const Icon = iconOf(p.build);
            return (<li key={p.build} className={cn(card, "flex flex-col p-5 xl:col-span-1", c.items.length > 4 && i < c.items.length - 2 ? "md:col-span-2" : "md:col-span-3")}>
                <p className="text-[1.0625rem] leading-snug font-semibold tracking-[-0.015em] text-balance"><KeepWords>{p.problem}</KeepWords></p>
                <div className="mt-auto pt-5">
                  <div className={cn("flex items-center gap-3 rounded-[1rem] p-3", tones[i])}>
                    <span aria-hidden className="inline-flex size-9 shrink-0 items-center justify-center rounded-[0.75rem] bg-white/80">
                      <Icon strokeWidth={1.8} className="size-[1.125rem]"/>
                    </span>
                    <p className="min-w-0 text-[0.875rem] leading-tight">
                      <span className="block text-[0.75rem] text-[#1d1d1f]/70">{c.tag ? "Your project" : "You build"}</span>
                      <span className="font-bold tracking-[-0.01em]"><KeepWords>{p.build}</KeepWords></span>
                    </p>
                  </div>
                </div>
              </li>);
        })}
        </ul>
      </div>
    </section>);
}
export function Outcomes({ copy: c, does, roles }) {
    return (<section id="outcomes" aria-labelledby="outcomes-title" className="v9-panel v9-panel--plain scroll-mt-[8.5rem]">
      <div className="v9-wrap v9-pad">
        <SectionHead id="outcomes-title" tag="What you will be able to do" title={c.title} lede={c.lede}/>
        <div className={cn("mt-8 grid gap-3", roles && "lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]")}>
          <ol className={cn(card, "grid content-between px-5 sm:px-7", !roles && "lg:grid-cols-2 lg:gap-x-12")}>
            {does.map((t, i) => (<li key={t} className={cn("flex gap-4 border-b border-[#ececf0] py-4 last:border-b-0 sm:gap-5 sm:py-5", !roles && does.length % 2 === 1 && "lg:last:col-span-2")}>
                <span aria-hidden className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-(--a-fill) text-white">
                  <Check strokeWidth={3} className="size-3.5"/>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
                    <span className="block min-w-0 text-[1.0625rem] leading-snug font-bold tracking-[-0.02em] sm:flex-1 sm:text-[1.125rem]"><KeepWords>{c.how[i].title ?? t}</KeepWords></span>
                    <Term>{c.how[i].terms}</Term>
                  </span>
                  <span className="mt-1 block text-[0.9375rem] leading-snug text-[#55555b]">{c.how[i].title ? t : c.how[i].body}</span>
                </span>
              </li>))}
          </ol>
          {roles ? (<div className={cn(dark, "p27-dark flex flex-col rounded-[1.5rem] p-6 sm:p-7")}>
              <h3 className={h3}>{roles.title}</h3>
              <ul className="mt-4 grid flex-1 content-between">
                {roles.items.map((r) => (<li key={r.title} className="border-b border-white/[0.12] py-3 last:border-b-0 last:pb-0">
                    <p className="flex items-start justify-between gap-3">
                      <span className="min-w-0 text-[1rem] leading-snug font-bold tracking-[-0.015em]">{r.title}</span>
                      {r.terms ? <Term onDark>{r.terms}</Term> : null}
                    </p>
                    <p className="mt-1 text-[0.875rem] leading-snug text-[#c7c7cc]">{r.body}</p>
                  </li>))}
              </ul>
            </div>) : null}
        </div>
      </div>
    </section>);
}
export function Tracks({ copy: c }) {
    return (<section id="tracks" aria-labelledby="tracks-title" className="v9-panel scroll-mt-[8.5rem]">
      <div className="v9-wrap v9-pad">
        <SectionHead id="tracks-title" tag={c.tag} title={c.title} lede={c.lede}/>
        <ul className={cn("p27-row mt-8 grid gap-3", c.items.length === 2 ? "md:grid-cols-2" : "lg:grid-cols-3")}>
          {c.items.map((t, i) => {
            const Icon = iconOf(t.title);
            return (<li key={t.title} className={cn(card, "flex flex-col p-6 sm:p-7")}>
                <div className="flex items-center gap-3.5">
                  <span aria-hidden className={cn("inline-flex size-12 shrink-0 items-center justify-center rounded-2xl", tones[i])}>
                    <Icon strokeWidth={1.8} className="size-6"/>
                  </span>
                  <h3 className="min-w-0 text-[1.375rem] leading-tight font-extrabold tracking-[-0.03em]">{t.title}</h3>
                </div>
                {t.who ? <p className="mt-4 text-[0.9375rem] leading-snug font-semibold text-(--a-deep)">{t.who}</p> : null}
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-[#55555b]">{t.body}</p>
                {t.points?.length ? (<ul className="mt-4 grid gap-2">
                    {t.points.map((p) => (<li key={p} className="flex items-start gap-2.5 text-[0.9375rem] leading-snug font-medium">
                        <Check aria-hidden strokeWidth={2.8} className="mt-0.5 size-4 shrink-0 text-(--a)"/>
                        {p}
                      </li>))}
                  </ul>) : null}
              </li>);
        })}
        </ul>
      </div>
    </section>);
}
/** the four AI Co-Lab steps on the dark tile, and the program's own theme beside them */
export function CoLab({ copy: c, theme: t, program, programTitle }) {
    return (<section id={c.tag ? (/agent team/i.test(c.tag) ? "agent-team" : "your-plan") : "ai-co-lab"} aria-labelledby="colab-title" className="v9-panel scroll-mt-[8.5rem]">
      <div className="v9-wrap v9-pad">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead id="colab-title" tag={c.tag ?? "AI Co-Lab"} title={c.title} lede={c.line}/>
          <CtaCounsel className="self-start lg:self-auto" program={program} programTitle={programTitle}>
            Book a Call
          </CtaCounsel>
        </div>
        <div className={cn(dark, "p27-dark mt-8 rounded-[1.5rem] p-5 sm:rounded-[1.75rem] sm:p-8")}>
          <ol className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4 xl:gap-4">
            {c.steps.map((s, i) => (<li key={s.title} className="relative flex gap-4 xl:flex-col xl:gap-3">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-(--a) text-[1.0625rem] font-extrabold text-(--p-night) tabular-nums">{i + 1}</span>
                {i < c.steps.length - 1 ? <ArrowRight aria-hidden strokeWidth={2} className="absolute top-3 right-4 hidden size-5 text-white/40 xl:block"/> : null}
                <span className="min-w-0">
                  <span className="block text-[1.0625rem] leading-tight font-bold tracking-[-0.02em]"><KeepWords>{s.title}</KeepWords></span>
                  <span className="mt-1 block text-[0.9375rem] leading-snug text-[#c7c7cc]"><KeepWords>{s.body}</KeepWords></span>
                </span>
              </li>))}
          </ol>
          {c.gains.length ? (<ul aria-label="What you gain" className="mt-6 flex flex-wrap gap-x-6 gap-y-2 border-t border-white/[0.12] pt-5">
              {c.gains.map((g) => (<li key={g} className="flex items-start gap-2.5 text-[0.9375rem] leading-snug font-semibold">
                  <Check aria-hidden strokeWidth={2.8} className="mt-0.5 size-4 shrink-0 text-(--a)"/>
                  {g}
                </li>))}
            </ul>) : null}
        </div>
        {t ? (<div className="mt-10">
            <h3 className={h3}>{t.title}</h3>
            <p className="mt-2 text-[1rem] leading-relaxed text-[#6e6e73]">{t.line}</p>
            <ul className={cn("p27-row mt-5 grid gap-3 sm:grid-cols-2", t.items.length === 3 ? "lg:grid-cols-3" : "xl:grid-cols-4")}>
              {t.items.map((x) => (<li key={x.title} className={cn(card, "flex flex-col items-start p-5")}>
                  <p className="text-[1.0625rem] leading-snug font-bold tracking-[-0.02em]">{x.title}</p>
                  <p className="mt-1.5 mb-4 text-[0.9375rem] leading-snug text-[#55555b]">{x.body}</p>
                  {x.terms ? (<span className="mt-auto">
                      <Term>{x.terms}</Term>
                    </span>) : null}
                </li>))}
            </ul>
          </div>) : null}
      </div>
    </section>);
}
/** every tool of the brochure, in its groups, each group with what it is used for */
export function Tools({ copy: c }) {
    // the programs taught in modules: the brochure's tools by module, with large logos
    const steps = c.groups.map((g) => g.label.match(/^(Module \d+): (.+)$/));
    if (steps.every((m) => !!m))
        return <ToolCards tag="Tools you will work with" title={c.title} lede={c.lede} groups={c.groups.map((g, i) => ({ step: steps[i][1], title: steps[i][2], use: g.use, items: g.items }))}/>;
    return (<section aria-labelledby="tools-title" className="v9-panel">
      <div className="v9-wrap v9-pad">
        <SectionHead id="tools-title" tag="Tools you will work with" title={c.title} lede={c.lede}/>
        <ul className={cn("p27-tools mt-8 grid gap-3 md:grid-cols-2", c.groups.length % 3 === 0 && "xl:grid-cols-3")}>
          {c.groups.map((g, i) => (<li key={g.label} className={cn(card, "p27-tool flex flex-col", c.groups.length % 2 === 1 && i === c.groups.length - 1 && (c.groups.length % 3 === 0 ? "md:max-xl:col-span-2" : "md:col-span-2"))}>
              <h3 className="text-[1.125rem] leading-tight font-bold tracking-[-0.02em]">{g.label}</h3>
              <p className="mt-1 text-[0.9375rem] leading-snug text-[#55555b]">{g.use}</p>
              <ul aria-label={g.label} className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {g.items.map((t) => (<ToolPill key={t} name={t}/>))}
              </ul>
            </li>))}
        </ul>
      </div>
    </section>);
}
/** "Before you join", under the three admission steps */
export function BeforeYouJoin({ items }) {
    return (<div className="mt-8">
      <h3 className="text-[1.25rem] leading-tight font-bold tracking-[-0.025em]">Before you join</h3>
      <ul className="mt-4 grid gap-x-8 gap-y-4 sm:grid-cols-2 xl:grid-cols-4">
        {items.map((b) => (<li key={b.title} className="flex gap-3">
            <Check aria-hidden strokeWidth={2.8} className="mt-0.5 size-5 shrink-0 text-(--a)"/>
            <p className="min-w-0 text-[0.9375rem] leading-snug">
              <span className="block font-bold tracking-[-0.01em]">{b.title}</span>
              <span className="mt-0.5 block text-[#6e6e73]"><KeepWords>{b.body}</KeepWords></span>
            </p>
          </li>))}
      </ul>
    </div>);
}
