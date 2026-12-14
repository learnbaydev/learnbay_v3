import { Check, ChevronRight } from "@/v3/components/icons";
import { CtaCounsel } from "@/v3/components/v9/cta";
import { HeroShowcase } from "@/v3/components/v9/hero-showcase";
import { showcaseFor } from "@/v3/content/program-showcase";
/**
 * Classic program hero: live H1, tagline and points on the left; a "program at a glance" card on the
 * right built only from this program's real data (its modules and durations, fee, certification
 * marks). No lead form in the hero: the CTAs open the shared counselling dialog.
 */
export function ClassicHero({ d }) {
    const h = d.hero;
    const preset = { program: d.interest, programTitle: d.breadcrumb[d.breadcrumb.length - 1].label };
    const fee = h.facts.find((f) => /fee/i.test(f.label))?.value;
    const duration = h.facts.find((f) => /duration/i.test(f.label))?.value;
    const show = showcaseFor(d.slug);
    const mods = d.glance.modules.slice(0, 6);
    const more = d.glance.moduleCount - mods.length;
    return (<section id="hero" aria-labelledby="program-title" className="v9-panel overflow-hidden">
      <div className="v9-wrap pt-5 pb-10 sm:pt-7 lg:pb-14">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-[0.8125rem] text-smoke">
            {d.breadcrumb.map((b, i) => (<li key={b.href} className="flex items-center gap-1">
                {i > 0 ? <ChevronRight aria-hidden strokeWidth={2} className="size-3.5"/> : null}
                {i < d.breadcrumb.length - 1 ? (<a href={b.href} className="inline-flex min-h-10 items-center hover:text-sapphire">
                    {b.label}
                  </a>) : (<span aria-current="page" className="font-semibold text-char">
                    {b.label}
                  </span>)}
              </li>))}
          </ol>
        </nav>

        <div className="mt-4 grid items-center gap-10 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-14">
          <div className="flex min-w-0 flex-col items-start">
            {h.tagline ? <p className="v9-tag">{h.tagline}</p> : null}
            <h1 id="program-title" className="v9-h1 mt-5 max-w-[20ch] text-[clamp(2.125rem,1.4rem+2.6vw,3.625rem)]!">
              {h.h1}
            </h1>
            {h.sub ? <p className="v9-lede mt-5 max-w-[46ch]">{h.sub}</p> : null}
            {h.points.length ? (<ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {h.points.map((p) => (<li key={p} className="flex items-start gap-2.5 text-[1rem] leading-snug font-medium">
                    <span aria-hidden className="mt-[0.0625rem] inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-sapphire text-white">
                      <Check strokeWidth={3} className="size-3.5"/>
                    </span>
                    {p}
                  </li>))}
              </ul>) : null}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CtaCounsel intent="brochure" {...preset}>
                Download Syllabus
              </CtaCounsel>
              <CtaCounsel intent="callback" tone="blue" {...preset}>
                {h.counselLabel ?? "Free Career Counselling"}
              </CtaCounsel>
            </div>
            {h.certLogos.length ? (<div className="mt-8 flex flex-wrap items-center gap-4">
                <span className="text-[0.875rem] text-smoke">{h.certLabel}</span>
                {h.certLogos.map((l) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={l.alt} src={l.src} alt={l.alt} width={l.width} height={l.height} className="h-6 w-auto"/>))}
              </div>) : null}
          </div>

          {/* hero visual: the track showcase (3D scene or artwork) when there is one, else the glance card */}
          {show ? <HeroShowcase show={show} priority/> : (<div className="relative mx-auto w-full max-w-[34rem]">
            <div aria-hidden className="absolute -inset-4 -z-10 rounded-[2.25rem] bg-[radial-gradient(80%_70%_at_80%_10%,#dfe8ff_0%,transparent_70%),radial-gradient(70%_60%_at_0%_100%,#ffe4d6_0%,transparent_70%)]"/>
            <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-[var(--shadow-v9-lift)] ring-1 ring-black/5">
              <div className="flex items-center justify-between gap-3 border-b border-hair px-5 py-4 sm:px-6">
                <div>
                  <p className="text-[0.8125rem] font-semibold text-smoke">Program at a glance</p>
                  <p className="text-[1.0625rem] leading-tight font-bold tracking-[-0.015em] text-char">
                    {d.glance.moduleCount ? `${d.glance.moduleCount} modules` : "Curriculum"}
                    {duration ? ` · ${duration}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  {h.certLogos.map((l) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={l.alt} src={l.src} alt="" width={l.width} height={l.height} className="h-5 w-auto"/>))}
                </div>
              </div>
              {mods.length ? (<ol className="relative px-3 py-3 sm:px-4" aria-label="Program modules">
                  <span aria-hidden className="absolute top-6 bottom-6 left-[1.9rem] w-px bg-hair sm:left-[2.15rem]"/>
                  {mods.map((m, i) => (<li key={`${m.title}-${i}`} className="v9-path-row relative flex items-center gap-3 rounded-[0.875rem] px-3 py-2.5" style={{ "--loop": `${(mods.length * 1.8).toFixed(1)}s`, "--d": `${(i * 1.8).toFixed(1)}s` }}>
                      <span className="v9-path-dot relative z-10 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-[0.75rem] font-bold text-char tabular-nums ring-1 ring-hair">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="min-w-0 flex-1 truncate text-[0.9375rem] font-semibold tracking-[-0.01em] text-char" title={m.title}>
                        {m.title}
                      </span>
                      {m.duration ? <span className="shrink-0 text-[0.8125rem] text-smoke tabular-nums">{m.duration}</span> : null}
                    </li>))}
                  {more > 0 ? <li className="px-3 pt-1 pb-1 pl-[3.25rem] text-[0.8125rem] text-smoke">+ {more} more in the syllabus</li> : null}
                </ol>) : null}
              {fee || h.facts.length ? (<dl className="grid grid-cols-2 gap-px border-t border-hair bg-hair">
                  {h.facts.slice(0, 4).map((f, i, all) => (
                // an odd last fact spans the row, so no empty grey cell is left behind
                <div key={f.label} className={`flex flex-col-reverse bg-white px-5 py-3.5 sm:px-6 ${i === all.length - 1 && all.length % 2 ? "col-span-2" : ""}`}>
                      <dt className="mt-0.5 text-[0.8125rem] text-smoke">{f.label}</dt>
                      <dd className="text-[0.9375rem] leading-snug font-bold tracking-[-0.01em] text-char">{f.value}</dd>
                    </div>))}
                </dl>) : null}
            </div>
          </div>)}
        </div>

        {/* with a showcase, the glance facts run full width below the hero row (same pattern as GenAI) */}
        {show ? (<div className="relative -mt-10 overflow-hidden rounded-[1.5rem] bg-white shadow-[var(--shadow-v9)] ring-1 ring-black/5 sm:mt-6 lg:mt-8">
            <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-hair px-5 py-3.5 sm:px-6">
              <p className="text-[0.9875rem] leading-tight font-bold tracking-[-0.015em] text-char">
                <span className="font-semibold text-smoke">Program at a glance · </span>
                {d.glance.moduleCount ? `${d.glance.moduleCount} modules` : "Curriculum"}
                {duration ? ` · ${duration}` : ""}
              </p>
              <div className="flex items-center gap-4">
                {h.certLogos.map((l) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={l.alt} src={l.src} alt="" width={l.width} height={l.height} className="h-5 w-auto"/>))}
                <a href="#curriculum" className="shrink-0 text-[0.8125rem] font-semibold text-sapphire underline decoration-sapphire/30 underline-offset-[0.25em] hover:decoration-sapphire">
                  See the full curriculum →
                </a>
              </div>
            </div>
            {h.facts.length ? (<dl className="grid grid-cols-2 gap-px bg-hair lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">
                {h.facts.slice(0, 4).map((f, i, all) => (<div key={f.label} className={`flex flex-col-reverse bg-white px-5 py-4 sm:px-6 ${i === all.length - 1 && all.length % 2 ? "max-lg:col-span-2" : ""}`}>
                    <dt className="mt-0.5 text-[0.8125rem] text-smoke">{f.label}</dt>
                    <dd className="text-[0.9875rem] leading-snug font-bold tracking-[-0.01em] text-char">{f.value}</dd>
                  </div>))}
              </dl>) : null}
          </div>) : null}
      </div>
    </section>);
}
