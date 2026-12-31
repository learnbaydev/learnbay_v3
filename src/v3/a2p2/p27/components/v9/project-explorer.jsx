"use client";
import { asset } from "@/v3/a2p2/lib/asset";
import { useId, useState } from "react";
import { KeepWords } from "@/v3/a2p2/components/site/keep-words";
import { ArrowRight, Briefcase, Hammer, Target } from "@/v3/a2p2/components/icons";
import { cn } from "@/v3/lib/utils";
/**
 * Project explorer for a program page: one tab per stage (terms, specialisation, capstone), and inside each a
 * numbered list of projects beside the open project's brief, build, target and stack. Every stage and every
 * project is in the server HTML (hidden ones carry `hidden`), so search engines read all of them. No hours on
 * the cards (client, 4 Dec 2026).
 */
export function ProjectExplorer({ stages }) {
    const uid = useId();
    const [stage, setStage] = useState(0);
    const [open, setOpen] = useState(() => stages.map(() => 0));
    // running project numbers across stages (Project 01 ... 20)
    const starts = stages.reduce((acc, s, i) => [...acc, i === 0 ? 0 : acc[i - 1] + stages[i - 1].items.length], []);
    const move = (dir) => {
        const next = (stage + dir + stages.length) % stages.length;
        setStage(next);
        document.getElementById(`${uid}-tab-${next}`)?.focus();
    };
    return (<div className="mt-10">
      {/* stage tabs: scroll sideways on phones */}
      <div className="-mx-[var(--v9-edge)] overflow-x-auto px-[var(--v9-edge)] sm:mx-0 sm:px-0 [&::-webkit-scrollbar]:hidden">
        <div role="tablist" aria-label="Project stages" className="inline-flex min-w-full gap-2 rounded-[1.25rem] bg-white p-1.5 ring-1 ring-hair sm:min-w-0">
          {stages.map((s, i) => {
            const on = i === stage;
            return (<button key={s.id} id={`${uid}-tab-${i}`} role="tab" type="button" aria-selected={on} aria-controls={`${uid}-panel-${i}`} tabIndex={on ? 0 : -1} onClick={() => setStage(i)} onKeyDown={(e) => {
                    if (e.key === "ArrowRight")
                        move(1);
                    if (e.key === "ArrowLeft")
                        move(-1);
                }} className={cn("flex min-h-14 shrink-0 flex-col items-start justify-center rounded-[0.875rem] px-4 py-2 text-left transition-colors duration-200", on ? "bg-char text-white" : "text-char hover:bg-canvas")}>
                <span className="text-[0.9375rem] leading-tight font-bold whitespace-nowrap">
                  {s.label}
                  <span className={cn("ml-1.5 rounded-full px-1.5 py-px text-[0.75rem] font-bold tabular-nums", on ? "bg-white/15" : "bg-canvas")}>{s.items.length}</span>
                </span>
                <span className={cn("mt-0.5 text-[0.75rem] leading-tight whitespace-nowrap", on ? "text-white/70" : "text-smoke")}>{s.theme}</span>
              </button>);
        })}
        </div>
      </div>

      {stages.map((s, si) => {
            const cur = open[si];
            const n = s.items.length;
            return (<div key={s.id} id={`${uid}-panel-${si}`} role="tabpanel" aria-labelledby={`${uid}-tab-${si}`} hidden={si !== stage} className="mt-5">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.9375rem] text-smoke">
              <span className="font-bold text-char">
                {s.label}: {s.theme}
              </span>
              <span className="inline-flex items-center rounded-full bg-sapphire-tint px-2.5 py-0.5 text-[0.8125rem] font-semibold text-sapphire-deep">{s.pick}</span>
            </p>
            {/* phones: an accordion (each project opens under its own title). Desktop: the list on the left, the
                    open project's detail on the right (every detail sits in column 2, spanning all the list's rows) */}
            <div className="mt-4 grid gap-2 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-x-4 lg:gap-y-2">
              {s.items.map((p, pi) => {
                    const on = pi === cur;
                    const num = String(starts[si] + pi + 1).padStart(2, "0");
                    return (<div key={p.title} className="contents">
                    <button type="button" aria-expanded={on} aria-controls={`${uid}-p-${si}-${pi}`} onClick={() => setOpen((o) => o.map((v, k) => (k === si ? pi : v)))} className={cn("group flex w-full items-center gap-3 rounded-[1rem] px-4 py-3.5 text-left ring-1 transition-[background-color,box-shadow] duration-200 lg:col-start-1 lg:[grid-row:var(--r)]", on ? "bg-white shadow-[var(--shadow-v9)] ring-sapphire/35" : "bg-white/60 ring-hair hover:bg-white")} style={{ "--r": pi + 1 }}>
                      <span className={cn("text-[0.8125rem] font-bold tabular-nums", on ? "text-sapphire" : "text-smoke")}>{num}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[0.9875rem] leading-snug font-bold tracking-[-0.01em] text-char max-lg:text-balance"><KeepWords>{p.title}</KeepWords></span>
                        <span className="mt-0.5 block text-[0.8125rem] text-smoke">{p.industry}</span>
                      </span>
                      <ArrowRight aria-hidden strokeWidth={2} className={cn("size-4 shrink-0 transition-transform", on ? "translate-x-0.5 text-sapphire" : "text-smoke/60 group-hover:translate-x-0.5")}/>
                    </button>
                    <article id={`${uid}-p-${si}-${pi}`} hidden={!on} className="rounded-[1.5rem] bg-white p-6 shadow-[var(--shadow-v9)] ring-1 ring-black/5 sm:p-8 lg:col-start-2 lg:self-start lg:[grid-row:1/span_var(--n)]" style={{ "--n": n }}>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="text-[0.75rem] font-bold tracking-[0.08em] text-sapphire uppercase">
                          Project {num} · {p.industry}
                        </p>
                        {p.brands.length ? (<span aria-hidden className="flex items-center gap-2 opacity-70">
                            {p.brands.slice(0, 3).map((b) => (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img key={b} src={asset(`/images/industry-logos/${b}.svg`)} alt="" width={22} height={22} loading="lazy" decoding="async" className="size-[1.375rem] object-contain"/>))}
                          </span>) : null}
                      </div>
                      <h3 className="mt-3 text-[clamp(1.375rem,1.15rem+0.8vw,1.875rem)] leading-[1.15] font-extrabold tracking-[-0.03em]"><KeepWords>{p.title}</KeepWords></h3>
                      <dl className="mt-5 grid gap-4">
                        <div className="flex gap-3">
                          <span aria-hidden className="inline-flex size-9 shrink-0 items-center justify-center rounded-[0.75rem] bg-t-peach">
                            <Briefcase strokeWidth={1.9} className="size-[1.125rem]"/>
                          </span>
                          <div>
                            <dt className="text-[0.8125rem] font-bold tracking-[0.04em] text-smoke uppercase">Client brief</dt>
                            <dd className="mt-1 text-[1rem] leading-relaxed text-char">{p.brief}</dd>
                          </div>
                        </div>
                        <div className="flex gap-3">
                          <span aria-hidden className="inline-flex size-9 shrink-0 items-center justify-center rounded-[0.75rem] bg-t-mint">
                            <Hammer strokeWidth={1.9} className="size-[1.125rem]"/>
                          </span>
                          <div>
                            <dt className="text-[0.8125rem] font-bold tracking-[0.04em] text-smoke uppercase">What you ship</dt>
                            <dd className="mt-1 text-[1rem] leading-relaxed text-char">{p.build}</dd>
                          </div>
                        </div>
                      </dl>
                      <div className="mt-5 rounded-[1rem] bg-sapphire-tint px-4 py-3.5">
                        <p className="flex items-center gap-1.5 text-[0.75rem] font-bold tracking-[0.06em] text-sapphire-deep uppercase">
                          <Target aria-hidden className="size-4 shrink-0"/>
                          Target to hit
                        </p>
                        <p className="mt-1 text-[0.9875rem] leading-snug font-semibold text-char"><KeepWords>{p.result}</KeepWords></p>
                      </div>
                      <p className="mt-5 text-[0.9375rem] leading-snug text-smoke">
                        <span className="font-bold text-char">Proves to employers: </span>
                        {p.proves.join(", ")}
                      </p>
                      <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Stack">
                        {p.stack.map((t) => (<li key={t} className="rounded-full bg-canvas px-3 py-1 text-[0.8125rem] font-semibold text-char/80">
                            {t}
                          </li>))}
                      </ul>
                    </article>
                  </div>);
                })}
            </div>
          </div>);
        })}
    </div>);
}
