// Private copy for the FDE Career Transition page (22 Dec 2026), from src/components/cloud-v2/core-projects.tsx: this branch's own copy serves its other pages unchanged.
"use client";
import { ASSET } from "@/v3/lib/asset";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, FlaskConical, Hammer, Sparkles, Users } from "@/v3/components/icons";
import { ConsoleBody, slugOf } from "@/v3/components/fde-10-month/kit/components/fde-v4/projects";
import { CtaCounsel, SectionHead } from "@/v3/components/v9/cta";
import { cn } from "@/v3/lib/utils";
import { ICONS, logoOf } from "@/v3/components/fde-10-month/kit/components/cloud-v2/capstones";
import { CORE_DETAILS } from "@/v3/components/fde-10-month/kit/components/cloud-v2/capstones-data";
/**
 * The industry projects board of the five role-based Cloud & DevOps pages (client, 21 Dec 2026: "from no point of view
 * its look like project section. fix that, just like the fde course page"): the FDE page's board (../fde-v4/projects.tsx),
 * with its filter, list with a mark per project, open brief, typed console and portfolio row.
 * The brochure gives each core project one sentence, a name and its tools, so what FDE's brief says in "What you ship"
 * and "Target outcome" is drawn here instead: the parts named in that sentence, joined up in order
 * (./capstones-data.ts, CORE_DETAILS). All six briefs are in the HTML and share one grid cell from 1024px, so the board
 * keeps its height. Phones: the list is one row to swipe.
 */
const AUTOPLAY_MS = 7000;
const EXTRAS = [
    { Icon: Sparkles, top: "AI Co-Lab", sub: "A real client deployment" },
    { Icon: Hammer, top: "BYOP", sub: "Bring your own project" },
    { Icon: Users, top: "Project mentors", sub: "Dedicated to your projects" },
    { Icon: FlaskConical, top: "Hands-on labs", sub: "Inside the modules" },
];
export function CloudCoreProjects({ projects, note, program, programTitle, board: own }) {
    const details = own?.details ?? CORE_DETAILS;
    const reduce = !!useReducedMotion();
    const items = projects.stages.flatMap((s) => s.items);
    const groups = [...new Set(items.map((p) => p.industry))];
    const [group, setGroup] = useState(null);
    const [active, setActive] = useState(0);
    const shown = items.map((_, k) => k).filter((k) => !group || items[k].industry === group);
    const last = shown[shown.length - 1];
    const next = shown[(shown.indexOf(active) + 1) % shown.length];
    // as on the FDE board: the next project every 7s while the section is on screen; hover pauses, any input stops it
    const section = useRef(null);
    const inView = useInView(section, { amount: 0.3 });
    const board = useRef(null);
    const seen = useInView(board, { once: true, amount: 0.25 });
    const [hover, setHover] = useState(false);
    const [stopped, setStopped] = useState(false);
    useEffect(() => {
        if (reduce || stopped || hover || !inView)
            return;
        const t = window.setTimeout(() => setActive(next), AUTOPLAY_MS);
        return () => window.clearTimeout(t);
    }, [active, next, inView, stopped, hover, reduce]);
    // phones: the open project's tile stays in view in the swipe row (the row scrolls, never the page)
    const row = useRef(null);
    const tabs = useRef(new Map());
    useEffect(() => {
        const el = row.current;
        const tab = tabs.current.get(active);
        if (!el || !tab || el.scrollWidth <= el.clientWidth + 1)
            return;
        el.scrollTo({ left: tab.offsetLeft - 4, behavior: reduce ? "auto" : "smooth" });
    }, [active, reduce]);
    const onKey = (e) => {
        const i = shown.indexOf(active);
        const n = shown.length;
        const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key];
        if (to === undefined)
            return;
        e.preventDefault();
        const k = shown[(to + n) % n];
        setActive(k);
        tabs.current.get(k)?.focus({ preventScroll: true });
    };
    const at = projects.h2.indexOf(":") + 1;
    const spring = reduce ? { duration: 0 } : { type: "spring", stiffness: 420, damping: 36 };
    return (<section ref={section} id="projects" aria-labelledby="projects-title" className="v9-panel scroll-mt-[8.5rem]">
      <div className="v9-wrap v9-pad">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead id="projects-title" tag="Hands-on, portfolio-ready" title={<>
                {projects.h2.slice(0, at)}
                <span className="block text-[#1f4fe0]">{projects.h2.slice(at).trim()}</span>
              </>} lede={<p className="max-w-[60ch]">{projects.lede}</p>} className="[&_h2]:max-w-none"/>
          <CtaCounsel intent="brochure" className="self-start lg:self-auto" program={program} programTitle={programTitle}>
            Project Handbook
          </CtaCounsel>
        </div>

        <div ref={board} className="mt-10 rounded-[2rem] bg-[#f5f5f7] p-3 sm:p-4" onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)} onPointerDown={() => setStopped(true)} onFocusCapture={() => setStopped(true)}>
          {/* from 768px; on phones the six tiles are one swipe away */}
          <div className="mb-4 hidden flex-wrap items-center justify-between gap-x-6 gap-y-3 px-1 pt-1 md:flex">
            <div role="group" aria-label="Filter projects" className="inline-flex flex-wrap gap-1 rounded-full bg-[#e8e8ed] p-1">
              {[null, ...groups].map((g) => {
            const on = g === group;
            const count = g ? items.filter((p) => p.industry === g).length : items.length;
            return (<button key={g ?? "all"} type="button" aria-pressed={on} onClick={() => {
                    setGroup(g);
                    setActive(g ? items.findIndex((p) => p.industry === g) : 0);
                }} className={cn("relative shrink-0 rounded-full px-3 py-2 text-[0.8125rem] font-semibold whitespace-nowrap transition-[background-color,color,box-shadow] duration-150 xl:px-4 xl:text-[0.875rem]", on ? "bg-[#1d1d1f] text-white shadow-[0_1px_2px_rgb(0_0_0/0.12),0_4px_10px_-4px_rgb(0_0_0/0.3)]" : "bg-white text-[#424245] hover:text-[#1d1d1f]")}>
                    {g ? g.replace(/ project$/, "") : "All projects"}
                    <span className={cn("ml-1.5 text-[0.75rem] tabular-nums", on ? "text-white/60" : "text-[#86868b]")}>{count}</span>
                  </button>);
        })}
            </div>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[0.875rem] text-[#6e6e73]">
              <li>
                <span className="font-bold text-[#1d1d1f] tabular-nums">{items.length}</span> {own?.label ?? "core projects"}
              </li>
              <li>
                <span className="font-bold text-[#1d1d1f] tabular-nums">4</span> capstones
              </li>
            </ul>
          </div>

          <div className="grid gap-3 sm:gap-4 lg:grid-cols-[19rem_minmax(0,1fr)] xl:grid-cols-[22rem_minmax(0,1fr)]">
            <div ref={row} role="tablist" aria-label="Core projects" onKeyDown={onKey} className="cv2core-list relative flex min-w-0 gap-1.5 max-lg:-mx-1 max-lg:snap-x max-lg:snap-proximity max-lg:scroll-px-1 max-lg:overflow-x-auto max-lg:px-1 max-lg:pb-1 max-lg:[scrollbar-width:none] lg:flex-col lg:self-start max-lg:[&::-webkit-scrollbar]:hidden">
              {shown.map((k) => {
            const p = items[k];
            const on = k === active;
            return (<button key={p.title} ref={(el) => {
                    if (el)
                        tabs.current.set(k, el);
                    else
                        tabs.current.delete(k);
                }} type="button" role="tab" id={`cv2core-tab-${k}`} aria-selected={on} aria-controls={`cv2core-panel-${k}`} tabIndex={on ? 0 : -1} onClick={() => setActive(k)} className={cn("group relative flex items-center gap-3 rounded-[1rem] px-3.5 py-2.5 text-left transition-colors duration-300 max-lg:w-[17.5rem] max-lg:max-w-[88%] max-lg:shrink-0 max-lg:snap-start lg:w-full", on ? "" : "bg-white/50 hover:bg-white/85", k === last && "max-lg:mr-1")}>
                    {on ? (<motion.span layoutId="cv2core-active" transition={spring} aria-hidden className="absolute inset-0 rounded-[1rem] bg-white shadow-[0_1px_2px_rgb(0_0_0/0.06),0_0.75rem_1.75rem_-1rem_rgb(0_0_0/0.18)]"/>) : null}
                    <Mark mark={details[p.title].mark} className="size-10 rounded-[0.75rem]" glyph="size-5"/>
                    <span className="relative min-w-0 flex-1">
                      <span className={cn("block text-[0.875rem] leading-snug font-semibold tracking-[-0.01em]", on ? "text-[#1d1d1f]" : "text-[#424245]")}>{p.title}</span>
                      <span className="mt-0.5 block truncate text-[0.75rem] text-[#6e6e73]">{p.industry}</span>
                    </span>
                    <ArrowRight aria-hidden strokeWidth={2} className={cn("relative size-4 shrink-0 transition-[transform,color,opacity] duration-300 max-lg:hidden", on ? "text-[#1f4fe0]" : "text-[#86868b] opacity-0 group-hover:translate-x-0.5 group-hover:opacity-100")}/>
                  </button>);
        })}
            </div>

            <div className="grid min-w-0">
              {items.map((p, k) => {
            const on = k === active;
            const d = details[p.title];
            return (<div key={p.title} role="tabpanel" id={`cv2core-panel-${k}`} aria-labelledby={`cv2core-tab-${k}`} inert={!on} data-on={(on && seen) || undefined} className={cn("cv2core-panel flex min-w-0 flex-col gap-5 rounded-[1.5rem] bg-white p-5 shadow-[0_1px_2px_rgb(0_0_0/0.04)] [grid-area:1/1] sm:p-6", !on && "max-lg:hidden lg:invisible")}>
                    <div className="grid flex-1 gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] xl:gap-6">
                      <div className="cv2core-text min-w-0">
                        <p className="flex items-center gap-2.5 text-[0.8125rem] font-semibold text-[#1f4fe0]">
                          <Mark mark={d.mark} className="size-7 rounded-[0.5rem]" glyph="size-4"/>
                          {p.industry}
                        </p>
                        <h3 className="mt-3 text-[clamp(1.25rem,1rem+0.9vw,2rem)] leading-[1.15] font-bold tracking-[-0.03em] text-balance text-[#1d1d1f]">{p.title}</h3>
                        <p className="mt-2 text-[1rem] leading-normal text-pretty text-[#424245]">{p.brief}</p>
                        <ul aria-label="Tools" className="mt-4 flex flex-wrap gap-1.5">
                          {p.stack.map((t) => {
                    const logo = logoOf(t);
                    return (<li key={t} className={cn("inline-flex items-center gap-1.5 rounded-full bg-[#f5f5f7] py-1 pr-3 text-[0.8125rem] leading-snug font-medium text-[#1d1d1f]", logo ? "pl-1" : "min-h-8 pl-3")}>
                                {logo ? (<span aria-hidden className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#fff]">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={`${ASSET}/images/tools/${logo}.svg`} alt="" width={16} height={16} loading="lazy" decoding="async" className="size-4 object-contain"/>
                                  </span>) : null}
                                {t}
                              </li>);
                })}
                        </ul>
                      </div>

                      {/* the FDE board's console: the project as a short command run (decorative) */}
                      <div aria-hidden className="hidden min-h-[12rem] min-w-0 flex-col overflow-hidden rounded-[1rem] bg-[#1d1d1f] lg:flex">
                        <div className="flex items-center gap-1.5 border-b border-white/[0.08] px-3.5 py-2.5">
                          <span className="size-2 rounded-full bg-[#ff5f57]"/>
                          <span className="size-2 rounded-full bg-[#febc2e]"/>
                          <span className="size-2 rounded-full bg-[#28c840]"/>
                          <p className="ml-2 min-w-0 flex-1 truncate text-center font-mono text-[0.6875rem] text-[#a1a1a6]">learnbay - {slugOf(p.title)}</p>
                        </div>
                        <ConsoleBody key={on ? "on" : "off"} lines={d.run} status={["Deployed"]} run={on && seen} instant={reduce}/>
                      </div>
                    </div>

                    {/* the project itself: the parts its brief names, joined up in order */}
                    <div className="rounded-[1.125rem] bg-[#eef3ff] px-4 py-4 sm:px-5 lg:pt-5 lg:pb-6">
                      <p className="text-[0.8125rem] font-semibold text-[#1d1d1f]">What you build</p>
                      <ol className="cv2core-flow mt-3 lg:mt-4" style={{ "--n": d.flow.length }}>
                        {d.flow.map(([label, icon], j) => {
                    const Icon = ICONS[icon];
                    return (<li key={label} style={{ "--k": j }}>
                              <span aria-hidden className="cv2core-node">
                                <Icon aria-hidden strokeWidth={1.8} className="size-5"/>
                              </span>
                              <span className="min-w-0 text-[0.8125rem] leading-tight font-semibold text-balance text-[#1d1d1f]">{label}</span>
                            </li>);
                })}
                      </ol>
                    </div>
                  </div>);
        })}
            </div>
          </div>

          <div className="mt-3 flex flex-col gap-4 rounded-[1.5rem] bg-white px-6 py-4 sm:mt-4 lg:flex-row lg:items-center lg:gap-8">
            <p className="shrink-0 text-[1rem] leading-snug font-bold tracking-[-0.015em] text-[#1d1d1f]">{projects.footnote}</p>
            <ul className="grid flex-1 grid-cols-2 gap-x-6 gap-y-3 max-[22.4375rem]:grid-cols-1 md:grid-cols-4">
              {(own?.extras ?? EXTRAS).map((x) => (<li key={x.top} className="flex items-center gap-2.5">
                  <span aria-hidden className="inline-flex size-8 shrink-0 items-center justify-center rounded-[0.625rem] bg-[#dfe8ff] text-[#1f4fe0]">
                    <x.Icon aria-hidden strokeWidth={1.9} className="size-4"/>
                  </span>
                  <span className="min-w-0 text-[0.8125rem] leading-tight">
                    <span className="block font-semibold text-[#1d1d1f]">{x.top}</span>
                    <span className="block text-[#6e6e73]">{x.sub}</span>
                  </span>
                </li>))}
            </ul>
          </div>
        </div>

        {note ? <p className="mt-5 text-[0.875rem] leading-relaxed text-[#6e6e73]">{note}</p> : null}
      </div>
    </section>);
}
/** a project's mark: its own tool's logo on white, or its icon on its own colour */
function Mark({ mark, className, glyph }) {
    if ("logo" in mark)
        return (<span aria-hidden className={cn("relative inline-flex shrink-0 items-center justify-center bg-[#fff] shadow-[0_0_0_1px_rgb(0_0_0/0.08)]", className)}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`${ASSET}/images/tools/${mark.logo}.svg`} alt="" width={24} height={24} loading="lazy" decoding="async" className="size-[62%] object-contain"/>
      </span>);
    const Icon = ICONS[mark.icon];
    return (<span aria-hidden className={cn("relative inline-flex shrink-0 items-center justify-center text-[#fff]", className)} style={{ background: mark.tone }}>
      <Icon aria-hidden strokeWidth={1.9} className={glyph}/>
    </span>);
}
