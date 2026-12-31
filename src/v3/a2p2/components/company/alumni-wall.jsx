"use client";
import { useMemo, useState } from "react";
import { ArrowRight } from "@/v3/a2p2/components/icons";
import { FaLinkedinIn } from "react-icons-v5/fa6";
import { families } from "@/v3/a2p2/content/company/reviews";
const FIRST = 18;
/**
 * Filterable wall of real alumni (client's pack): role-family and company chips over portrait cards.
 * Every card is in the server HTML; filtered-out and not-yet-expanded cards carry `hidden`.
 */
export function AlumniWall({ alumni, companies }) {
    const [filter, setFilter] = useState({ kind: "all" });
    const [expanded, setExpanded] = useState(false);
    const counts = useMemo(() => {
        const m = new Map();
        for (const a of alumni)
            m.set(a.family, (m.get(a.family) ?? 0) + 1);
        return m;
    }, [alumni]);
    const match = (a) => (filter.kind === "all" ? true : filter.kind === "family" ? a.family === filter.id : a.company === filter.name);
    const matching = alumni.filter(match);
    const capped = filter.kind === "all" && !expanded;
    const visible = new Set((capped ? matching.slice(0, FIRST) : matching).map((a) => a.slug));
    const isOn = (f) => JSON.stringify(f) === JSON.stringify(filter);
    const pick = (f) => {
        setFilter(f);
        setExpanded(false);
    };
    return (<div>
      <div className="flex flex-col gap-3">
        <div role="group" aria-label="Filter by current role" className="flex flex-wrap gap-2">
          <button type="button" aria-pressed={isOn({ kind: "all" })} onClick={() => pick({ kind: "all" })} className="v9-pill">
            All alumni <span className="ml-1.5 text-[0.8125rem] opacity-70">{alumni.length}</span>
          </button>
          {families
            .filter((f) => counts.get(f.id))
            .map((f) => (<button key={f.id} type="button" aria-pressed={isOn({ kind: "family", id: f.id })} onClick={() => pick({ kind: "family", id: f.id })} className="v9-pill">
                {f.label} <span className="ml-1.5 text-[0.8125rem] opacity-70">{counts.get(f.id)}</span>
              </button>))}
        </div>
        {companies.length ? (<div role="group" aria-label="Filter by company" className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[0.875rem] font-semibold text-smoke">Companies</span>
            {companies.map((c) => (<button key={c.name} type="button" aria-pressed={isOn({ kind: "company", name: c.name })} onClick={() => pick({ kind: "company", name: c.name })} className="v9-pill min-h-10! px-3.5! text-[0.875rem]!">
                {c.name} <span className="ml-1.5 text-[0.75rem] opacity-70">{c.n}</span>
              </button>))}
          </div>) : null}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {matching.length} alumni
      </p>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
        {alumni.map((a) => (<li key={a.slug} hidden={!visible.has(a.slug)} className="group relative flex flex-col overflow-hidden rounded-[1.25rem] bg-white shadow-[var(--shadow-v9)]">
            <div className="relative overflow-hidden bg-hair">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.portrait} alt={`${a.name}, ${a.to} at ${a.company}`} width={480} height={600} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-[var(--ease-v9)] group-hover:scale-[1.03]"/>
              <span className="absolute top-2.5 left-2.5 max-w-[calc(100%-1.25rem)] truncate rounded-full bg-white/95 px-2.5 py-1 text-[0.75rem] font-semibold text-char shadow-[0_0.25rem_0.75rem_-0.375rem_rgb(17_17_20/0.35)]">
                {a.company}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-3.5 sm:p-4">
              <h3 className="text-[0.9875rem] leading-tight font-bold tracking-[-0.01em]">
                {a.linkedin ? (<a href={a.linkedin} target="_blank" rel="noopener" className="after:absolute after:inset-0 focus-visible:outline-none">
                    {a.name}
                    <span className="sr-only"> on LinkedIn (opens in a new tab)</span>
                  </a>) : (a.name)}
              </h3>
              <p className="mt-2 text-[0.8125rem] leading-snug text-smoke">{a.from}</p>
              <p className="mt-0.5 flex items-start gap-1.5 text-[0.8125rem] leading-snug font-semibold text-char">
                <ArrowRight aria-hidden strokeWidth={2.4} className="mt-[0.2em] size-3.5 shrink-0 text-flame"/>
                {a.to}
              </p>
              {a.linkedin ? (<span aria-hidden className="mt-auto inline-flex items-center gap-1.5 pt-3 text-[0.75rem] font-semibold text-sapphire">
                  <FaLinkedinIn className="size-3"/> View profile
                </span>) : null}
            </div>
          </li>))}
      </ul>

      {capped && matching.length > FIRST ? (<div className="mt-8 flex justify-center">
          <button type="button" onClick={() => setExpanded(true)} className="v9-ghost">
            Show all {matching.length} alumni
          </button>
        </div>) : null}
    </div>);
}
