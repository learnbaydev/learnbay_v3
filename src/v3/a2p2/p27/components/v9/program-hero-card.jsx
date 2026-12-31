import { KeepWords } from "@/v3/a2p2/components/site/keep-words";
import { BadgeCheck, Building2, Clock, Layers, MonitorPlay, Route, UserRound } from "@/v3/a2p2/components/icons";
import { CtaCounsel } from "@/v3/a2p2/components/v9/cta";
/**
 * Program hero visual (client: program pages must not reuse the home hero). A "program at a glance"
 * card built only from the program's own data: its real learning path (modules + durations) with a
 * soft highlight that walks through the modules, its certification marks, and its real mentors.
 */
export function ProgramHeroCard({ d, compact }) {
    const modules = d.syllabus.modules.slice(0, compact ? 4 : 7);
    const more = d.syllabus.modules.length - modules.length;
    const duration = d.hero.facts.find((f) => /duration/i.test(f.label))?.value;
    const mentors = d.mentors.people.filter((m) => m.photo).slice(0, 5);
    const companies = [...new Set(d.mentors.people.map((m) => m.company?.alt).filter(Boolean))].slice(0, 3);
    const step = 1.8; // seconds each module stays highlighted
    const loop = `${(modules.length * step).toFixed(1)}s`;
    return (<div className="relative mx-auto w-full max-w-[34rem]">
      {/* soft colour field behind the card */}
      <div aria-hidden data-compact={compact ? "true" : undefined} className="absolute -inset-4 -z-10 rounded-[2.25rem] bg-[radial-gradient(80%_70%_at_80%_10%,#dfe8ff_0%,transparent_70%),radial-gradient(70%_60%_at_0%_100%,#ffe4d6_0%,transparent_70%)] data-[compact=true]:hidden"/>

      <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-[var(--shadow-v9-lift)] ring-1 ring-black/5">
        {/* header */}
        <div className="flex items-center justify-between gap-3 border-b border-hair px-5 py-4 sm:px-6">
          <div>
            <p className="text-[0.8125rem] font-semibold text-smoke">Your learning path</p>
            <p className="text-[1.0625rem] leading-tight font-bold tracking-[-0.015em] text-char">
              {d.syllabus.modules.length} modules{duration ? ` · ${duration}` : ""}
            </p>
          </div>
          <div className="flex items-center gap-3">
            {d.hero.certLogos.map((l) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img key={l.alt} src={l.src} alt={l.alt} width={l.width} height={l.height} className="h-5 w-auto"/>))}
          </div>
        </div>

        {/* learning path */}
        <ol className="relative px-3 py-3 sm:px-4" aria-label="Program modules">
          <span aria-hidden className="absolute top-6 bottom-6 left-[1.9rem] w-px bg-hair sm:left-[2.15rem]"/>
          {modules.map((m, i) => (<li key={m.title} className="v9-path-row relative flex items-center gap-3 rounded-[0.875rem] px-3 py-2.5" style={{ "--loop": loop, "--d": `${(i * step).toFixed(1)}s` }}>
              <span className="v9-path-dot relative z-10 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-[0.75rem] font-bold text-char ring-1 ring-hair tabular-nums">
                {String(i).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1 truncate text-[0.9375rem] font-semibold tracking-[-0.01em] text-char" title={m.title}>
                {m.title.replace(/^Module\s*\d+\s*[–—-]\s*/i, "")}
              </span>
              <span className="shrink-0 text-[0.8125rem] text-smoke tabular-nums">{m.duration}</span>
            </li>))}
          {more > 0 ? <li className="px-3 pt-1 pb-1 pl-[3.25rem] text-[0.8125rem] text-smoke">+ {more} more in the syllabus</li> : null}
        </ol>

        {/* mentors + syllabus */}
        <div className="flex flex-col gap-4 border-t border-hair bg-[#f7f7f4] px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          {mentors.length ? (<div className="flex min-w-0 items-center gap-3">
              <span className="flex shrink-0 -space-x-2.5">
                {mentors.map((m) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={m.name} src={m.photo} alt={m.name} width={36} height={36} loading="lazy" className="size-9 rounded-full object-cover ring-2 ring-white"/>))}
              </span>
              <span className="text-[0.8125rem] leading-snug">
                <span className="block font-semibold text-char">Learn from {d.mentors.people.length} industry mentors</span>
                {companies.length ? <span className="text-smoke">from {companies.join(", ")}</span> : null}
              </span>
            </div>) : (<span />)}
          <CtaCounsel intent="brochure" size="sm" program={d.interest} programTitle={d.hero.h1} className="shrink-0">
            Syllabus
          </CtaCounsel>
        </div>
      </div>
    </div>);
}
/**
 * Compact full-width "learning path" strip for programs whose hero shows artwork (GenAI): nothing
 * overlaps the art. One header row (path summary left; mentors + curriculum link right) and a slim
 * horizontal stepper with the walking highlight. Phones: the header wraps and the stepper swipes.
 */
export function ProgramPathStrip({ d, facts = [] }) {
    const modules = d.syllabus.modules;
    const duration = d.hero.facts.find((f) => /duration/i.test(f.label))?.value;
    const mentors = d.mentors.people.filter((m) => m.photo).slice(0, 4);
    const companies = [...new Set(d.mentors.people.map((m) => m.company?.alt).filter(Boolean))].slice(0, 3);
    // One calm row of facts. Duration folds into the learning-path cell; the alumni-companies fact is
    // dropped here because the very next section's heading says it.
    const cells = [
        { label: "Learning path", value: `${modules.length} modules${duration ? ` · ${duration}` : ""}`, Icon: Route },
        ...facts.filter((f) => !/duration|alumni/i.test(f.label)).map((f) => ({ ...f, Icon: specIcon(f.label) })),
    ];
    return (<div className="overflow-hidden rounded-[1.5rem] bg-white shadow-[var(--shadow-v9)] ring-1 ring-black/5">
      {/* phones: path on top, facts 2×2 · laptops: path on top, facts in one row · wide: everything in one row, sized to content */}
      <dl className="grid grid-cols-2 gap-px bg-hair lg:grid-cols-4 xl:grid-cols-(--cols)" style={{ "--cols": `repeat(${cells.length}, auto)` }}>
        {cells.map(({ label, value, Icon }, i) => (<div key={label} className={`flex items-start gap-3 bg-white px-5 py-4 sm:px-6 sm:py-5 ${i === 0 ? "col-span-2 lg:col-span-4 xl:col-span-1" : ""}`}>
            <Icon aria-hidden strokeWidth={2} className="mt-0.5 size-[1.125rem] shrink-0 text-sapphire"/>
            <div className="flex min-w-0 flex-col-reverse">
              <dt className="mt-1 text-[0.8125rem] leading-snug text-smoke">{label}</dt>
              <dd className="text-[0.9875rem] leading-snug font-bold tracking-[-0.01em] text-char"><KeepWords>{value.replace("Microsoft and IBM", "Microsoft & IBM")}</KeepWords></dd>
            </div>
          </div>))}
      </dl>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 border-t border-hair bg-[#f9f9f7] px-5 py-3 sm:px-6">
        {mentors.length ? (<span className="flex min-w-0 items-center gap-2.5">
            <span className="flex shrink-0 -space-x-2">
              {mentors.map((m) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={m.name} src={m.photo} alt={m.name} width={28} height={28} loading="lazy" className="size-7 rounded-full object-cover ring-2 ring-white"/>))}
            </span>
            <span className="text-[0.8125rem] leading-snug text-smoke">
              <span className="font-semibold text-char">{d.mentors.people.length} industry mentors</span>
              {companies.length ? ` from ${companies.join(", ")}` : ""}
            </span>
          </span>) : (<span />)}
        <a href="#curriculum" className="shrink-0 text-[0.8125rem] font-semibold text-sapphire underline decoration-sapphire/30 underline-offset-[0.25em] hover:decoration-sapphire">
          See the full curriculum →
        </a>
      </div>
    </div>);
}
/**
 * Spec bar: the program's key facts as one clean row (icon, bold value, muted label) separated by
 * hairlines. No boxes or tray. Used inside the learning-path strip (GenAI) or on its own.
 */
const specIcon = (label) => /duration/i.test(label) ? Clock : /format|mode/i.test(label) ? MonitorPlay : /eligib/i.test(label) ? UserRound : /certif/i.test(label) ? BadgeCheck : /project/i.test(label) || /portfolio/i.test(label) ? Layers : Building2;
export function SpecBar({ facts, className }) {
    return (<dl className={`grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 ${className ?? ""}`}>
      {facts.map((f, i) => {
            const Icon = specIcon(f.label);
            return (<div key={f.label} className={`flex items-start gap-2.5 px-4 py-3.5 sm:px-5 ${i % 2 ? "border-l border-hair" : ""} sm:border-l sm:border-hair ${i % 3 === 0 ? "sm:border-l-0" : ""} lg:border-l lg:border-hair ${i === 0 ? "lg:border-l-0" : ""} ${i >= 2 ? "max-sm:border-t max-sm:border-hair" : ""} ${i >= 3 ? "sm:max-lg:border-t sm:max-lg:border-hair" : ""}`}>
            <Icon aria-hidden strokeWidth={2} className="mt-0.5 size-[1.125rem] shrink-0 text-sapphire"/>
            <div className="flex min-w-0 flex-col-reverse">
              <dt className="mt-0.5 text-[0.8125rem] leading-snug text-smoke">{f.label}</dt>
              <dd className="text-[0.9375rem] leading-snug font-bold tracking-[-0.01em] text-char"><KeepWords>{f.value.replace("Microsoft and IBM", "Microsoft & IBM")}</KeepWords></dd>
            </div>
          </div>);
        })}
    </dl>);
}
