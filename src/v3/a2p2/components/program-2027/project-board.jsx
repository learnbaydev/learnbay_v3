"use client";
import { useRef, useState } from "react";
import { ArrowRight, Bot, CircleCheck, Hammer, MessagesSquare, UserRound } from "@/v3/a2p2/components/icons";
import { KeepWords } from "@/v3/a2p2/components/site/keep-words";
import { CtaCounsel, SectionHead } from "@/v3/a2p2/components/v9/cta";
import { weeksOf } from "@/v3/a2p2/content/programs/program-2027/build";
import { cn } from "@/v3/lib/utils";
import { iconOf, ToolPill } from "@/v3/a2p2/components/program-2027/marks";
/** the "What you get" card of each project, in the site's own pastels */
const TONES = ["bg-t-yellow", "bg-t-mint", "bg-t-lilac", "bg-t-peach"];
/**
 * The hands-on projects, as the FDE page's board (../fde-v4/projects.tsx, ../cloud-v2/core-projects.tsx): the program's parts
 * as tabs, a list with a mark per project, and the open project. The brochure gives a project its name, one or two lines, its
 * tools and its term, so what the board draws is that: the term's modules, joined up in order, ending in the project.
 * All projects are in the HTML. Phones: the list is one row to swipe.
 */
export function ProjectBoard({ copy: c, terms, unit = "Term", program, programTitle }) {
    /** "Term 1", or "Skills from Term 1" */
    const from = c.from ?? "";
    const items = terms.flatMap((t) => t.projects.map((p) => {
        // a project of one track is built from that track's modules
        const [, track = "", title = p.title] = p.title.match(/^(.+? Track): (.+)$/) ?? [];
        const learn = t.modules.map((m) => m.title).filter((m) => !track || m.startsWith(track));
        return { ...p, name: title, track, term: t.n, weeks: weeksOf(p.week ?? t.weeks), learn: learn.map((m) => m.replace(/^.+? Track: /, "")) };
    }));
    const [group, setGroup] = useState(0);
    const inGroup = (g) => items.map((_, k) => k).filter((k) => c.groups[g].terms.includes(items[k].term));
    const shown = inGroup(group);
    const [active, setActive] = useState(0);
    const tabs = useRef(new Map());
    const row = useRef(null);
    const open = (k) => {
        setActive(k);
        const el = row.current;
        const tab = tabs.current.get(k);
        // phones: the open tile stays in view in the swipe row (the row scrolls, never the page)
        if (el && tab && el.scrollWidth > el.clientWidth + 1)
            el.scrollTo({ left: tab.offsetLeft - 4, behavior: "smooth" });
    };
    const onKey = (e) => {
        const i = shown.indexOf(active);
        const n = shown.length;
        const to = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: n - 1 }[e.key];
        if (to === undefined)
            return;
        e.preventDefault();
        const k = shown[(to + n) % n];
        open(k);
        tabs.current.get(k)?.focus({ preventScroll: true });
    };
    return (<section id="projects" aria-labelledby="projects-title" className="v9-panel scroll-mt-[8.5rem]">
      <div className="v9-wrap v9-pad">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead id="projects-title" tag="Hands-on projects" title={c.title} lede={c.lede}/>
          <CtaCounsel intent="brochure" className="self-start lg:self-auto" program={program} programTitle={programTitle}>
            Download Syllabus
          </CtaCounsel>
        </div>

        <div className="mt-8 rounded-[2rem] bg-[#f5f5f7] p-3 sm:p-4">
          {c.groups.length > 1 ? (<div role="group" aria-label="Parts of the program" className="p27-scroll mb-3 flex gap-1.5 overflow-x-auto sm:mb-4">
            {c.groups.map((g, i) => (<button key={g.label} type="button" aria-pressed={i === group} onClick={() => {
                    setGroup(i);
                    setActive(inGroup(i)[0]);
                    row.current?.scrollTo({ left: 0 });
                }} className={cn("p27-focus min-h-10 shrink-0 rounded-full px-4 py-2 text-[0.875rem] font-semibold whitespace-nowrap transition-colors duration-150", i === group ? "bg-(--p-night) text-white" : "bg-white text-[#424245] hover:text-[#1d1d1f]")}>
                {g.label}
                <span className={cn("ml-1.5 text-[0.75rem] tabular-nums", i === group ? "text-white/70" : "text-[#6e6e73]")}>{inGroup(i).length}</span>
              </button>))}
          </div>) : null}

          <div className="grid gap-3 sm:gap-4 lg:grid-cols-[19rem_minmax(0,1fr)] xl:grid-cols-[22rem_minmax(0,1fr)]">
            <div ref={row} role="tablist" aria-label="Projects" onKeyDown={onKey} className="p27-scroll relative flex min-w-0 gap-1.5 max-lg:snap-x max-lg:snap-proximity max-lg:overflow-x-auto lg:flex-col">
              {shown.map((k) => {
            const p = items[k];
            const on = k === active;
            const Icon = iconOf(p.name);
            return (<button key={p.title} ref={(el) => {
                    if (el)
                        tabs.current.set(k, el);
                    else
                        tabs.current.delete(k);
                }} type="button" role="tab" id={`p27-tab-${k}`} aria-selected={on} aria-controls={`p27-panel-${k}`} tabIndex={on ? 0 : -1} onClick={() => open(k)} className={cn("p27-focus group flex items-center gap-3 rounded-[1rem] px-3.5 py-2.5 text-left transition-colors duration-200 max-lg:grid max-lg:grid-cols-[auto_minmax(0,1fr)] max-lg:grid-rows-[auto_1fr] max-lg:gap-x-2.5 max-lg:gap-y-4 max-lg:p-3.5 max-lg:w-[14rem] max-lg:max-w-[78%] max-lg:shrink-0 max-lg:snap-start lg:w-full", shown.length === 1 && "max-lg:!w-full max-lg:!max-w-full", 
                // four projects: the list is as tall as the open one
                p.gets && shown.length <= 4 && "lg:flex-1", on ? "bg-white shadow-[0_1px_2px_rgb(0_0_0/0.06),0_0.75rem_1.75rem_-1rem_rgb(0_0_0/0.18)]" : "bg-white/50 hover:bg-white/85")}>
                    <span aria-hidden className={cn("inline-flex size-10 shrink-0 items-center justify-center rounded-[0.75rem] transition-colors duration-200", on ? "bg-(--a-fill) text-white" : "bg-(--a-tint) text-(--a-deep)")}>
                      <Icon strokeWidth={1.9} className="size-5"/>
                    </span>
                    {/* phones: the name under the icon, over the full width, as in ./capstone-board.tsx */}
                    <span className="min-w-0 flex-1 max-lg:contents">
                      <span className={cn("block text-[0.9375rem] leading-snug font-semibold tracking-[-0.01em] max-lg:col-span-2 max-lg:row-start-2 max-lg:self-end max-lg:text-[1.0625rem] max-lg:leading-[1.2] max-lg:font-bold text-balance max-lg:tracking-[-0.02em]", on ? "text-[#1d1d1f]" : "text-[#424245]")}><KeepWords>{p.name}</KeepWords></span>
                      <span className="mt-0.5 block text-[0.75rem] text-[#6e6e73] max-lg:col-start-2 max-lg:row-start-1 max-lg:mt-0 max-lg:self-center max-lg:text-[0.8125rem] max-lg:font-medium">{p.track ? `${unit} ${p.term}, ${p.track}` : `${from}${unit} ${p.term}`}</span>
                    </span>
                    <ArrowRight aria-hidden strokeWidth={2} className={cn("size-4 shrink-0 text-(--a) transition-opacity duration-200 max-lg:hidden", on ? "" : "opacity-0 group-hover:opacity-100")}/>
                  </button>);
        })}
            </div>

            <div className="grid min-w-0">
              {items.map((p, k) => {
            const on = k === active;
            return (<div key={p.title} role="tabpanel" id={`p27-panel-${k}`} aria-labelledby={`p27-tab-${k}`} inert={(!on) ? "" : undefined} data-on={on || undefined} className={cn("p27-panel flex min-w-0 flex-col justify-between gap-6 rounded-[1.5rem] bg-white p-5 shadow-[0_1px_2px_rgb(0_0_0/0.04)] [grid-area:1/1] sm:p-7", !on && "max-lg:hidden lg:invisible")}>
                    <div className="min-w-0">
                      <p className="text-[0.875rem] font-semibold text-(--a)">{`${from}${unit} ${p.term}, ${p.weeks.toLowerCase()}`}</p>
                      <h3 className="mt-2 text-[clamp(1.375rem,1.1rem+0.9vw,2rem)] leading-[1.12] font-bold tracking-[-0.03em] text-balance text-[#1d1d1f]"><KeepWords>{p.name}</KeepWords></h3>
                      {p.gets ? (
                // the updated brochures print a project as two columns: what you do, and what you get
                <div className="mt-5 grid gap-5 xl:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] xl:gap-7">
                          <div className="min-w-0">
                            <p className="text-[0.875rem] font-bold text-[#1d1d1f]">What you do</p>
                            {p.board ? (<>
                                <ul className="mt-2.5 flex flex-col gap-2.5">
                                  {p.board.does.map((s) => (<li key={s} className="flex gap-3 text-[1rem] leading-[1.45] text-pretty text-[#1d1d1f]">
                                      <span aria-hidden className="mt-[0.5625rem] size-1.5 shrink-0 rounded-full bg-(--a)"/>
                                      <span className="min-w-0"><KeepWords>{s}</KeepWords></span>
                                    </li>))}
                                </ul>
                                {p.board.ask ? (<p className="mt-3.5 ml-4.5 flex w-fit max-w-full items-start gap-2 rounded-[1rem] rounded-tl-[0.25rem] bg-[#f5f5f7] px-3.5 py-2.5 text-[0.9375rem] leading-snug font-semibold text-pretty text-[#1d1d1f]">
                                    <MessagesSquare aria-hidden strokeWidth={2} className="mt-0.5 size-4 shrink-0 text-(--a)"/>
                                    <span className="min-w-0">{`"${p.board.ask}"`}</span>
                                  </p>) : null}
                                {p.board.note ? <p className="mt-3.5 ml-4.5 text-[0.875rem] font-medium text-[#6e6e73]">{p.board.note}</p> : null}
                              </>) : (<p className="mt-1.5 max-w-[62ch] text-[1rem] leading-relaxed text-pretty text-[#424245]">{p.body}</p>)}
                          </div>
                          <div className={cn("flex min-w-0 flex-col rounded-[1.125rem] p-5 text-[#1d1d1f]", TONES[k % 4])}>
                            <p className="flex items-center gap-2 text-[0.875rem] font-bold">
                              <CircleCheck aria-hidden strokeWidth={2.2} className="size-5 shrink-0"/>
                              What you get
                            </p>
                            <p className="mt-2 text-[1.125rem] leading-snug font-bold tracking-[-0.02em] text-pretty"><KeepWords>{p.board?.gets ?? p.gets}</KeepWords></p>
                          </div>
                        </div>) : (<p className="mt-3 max-w-[60ch] text-[1.0625rem] leading-relaxed text-pretty text-[#424245]">{p.body}</p>)}
                      {p.tools.length ? (<>
                          <p className="mt-5 text-[0.8125rem] font-semibold text-[#6e6e73]">Built with</p>
                          <ul className="mt-2 flex flex-wrap gap-1.5">
                            {p.tools.map((t) => (<ToolPill key={t} name={t}/>))}
                          </ul>
                        </>) : null}
                    </div>
                    <div className="rounded-[1.125rem] bg-(--a-tint) px-4 py-4 sm:px-5">
                      <p className="text-[0.8125rem] font-semibold text-[#1d1d1f]">{p.flow?.title ?? "What you learn first, then build"}</p>
                      <ol className="p27-flow mt-3" data-choices={p.flow?.choices || undefined} style={{ "--n": p.flow?.steps.length ?? p.learn.length + 1 }}>
                        {(p.flow?.steps ?? [...p.learn, p.name]).map((label, j, all) => {
                    const last = j === all.length - 1 && !p.flow?.choices;
                    // an agent team: three agents, then the person; a brief or a report ends in what you hand in
                    const team = p.flow && / agent team$/.test(p.name);
                    const Icon = team ? (last ? UserRound : Bot) : last && !p.flow ? Hammer : iconOf(label);
                    return (<li key={label} data-last={last || undefined}>
                              <span aria-hidden className="p27-node">
                                <Icon strokeWidth={1.9} className="size-[1.125rem]"/>
                              </span>
                              <span className={cn("min-w-0 text-[0.8125rem] leading-tight text-balance text-[#1d1d1f]", last || p.flow?.notes ? "font-bold" : "font-medium")}>
                                <KeepWords>{label}</KeepWords>
                                {p.flow?.notes?.[j] ? <span className="mt-1 block max-w-[24ch] leading-snug font-medium text-pretty text-[#424245] max-md:max-w-none"><KeepWords>{p.flow.notes[j]}</KeepWords></span> : null}
                              </span>
                            </li>);
                })}
                      </ol>
                    </div>
                  </div>);
        })}
            </div>
          </div>
        </div>
      </div>
    </section>);
}
