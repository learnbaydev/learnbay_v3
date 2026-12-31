"use client";
import { useEffect, useRef, useState } from "react";
import { KeepWords } from "@/v3/a2p2/components/site/keep-words";
import { cn } from "@/v3/lib/utils";
const short = (t) => t
    .replace(/^Module \d+ – /, "")
    .replace("Advanced Generative AI", "Advanced GenAI")
    .replace("LLMOP’s & Production Deployment", "LLMOps & Production")
    .replace("Ethics, Guardrails & Responsible AI", "Ethics & Guardrails");
/**
 * Syllabus as a vertical timeline (client: "make it vertical, left side", 2026-11-26).
 * Desktop: the module timeline runs down the left and stays pinned while the selected module's panel
 * (on the right) scrolls past; on long programs the timeline scrolls inside itself and follows the open module. Phones/tablets: the same timeline, each panel opening under its node.
 * Click or use the arrow keys. Every module panel (H2 with the exact module title, duration, units,
 * all topics) is in the server HTML exactly once; unselected panels carry `hidden`.
 * The node buttons are rendered twice (desktop rail, phone list); they hold no headings.
 */
/** `moduleAs`: each module name's heading level; "h2" keeps the live page's level, "h3" nests the modules under the
 *  syllabus H2 (FDE V4 on-page SEO, client 8 Dec 2026: "Fix heading order") */
/** `fullRail` (FDE V4, client 9 Dec 2026: "I don't want to scroll for syllabus, all the topic will be visible at once,
 *  if required increase the height of the section"): the desktop timeline shows every module in full, unpinned and
 *  without its own scroll; the section grows to fit */
/** `numberFrom`: the first module's number (0 by default, for an Induction "00"; FDE V4 starts at 1 since its induction
 *  sits inside Module 1, client 9 Dec 2026) */
/** `phoneFold` (FDE V4 phone version, client 9 Dec 2026): below 1024px, where the modules are an accordion, every module
 *  starts closed and tapping the open one closes it; from 1024px the first module is open as before */
/** `plain` (Cloud & DevOps Masters V2, client 17 Dec 2026, who sent the form): an open module reads name, duration, then its
 *  lines ("Week 1: ..."), with no "Module NN" label, repeated name or unit count; the circles carry the name's own number
 *  or letter (Module 1 = 01, Elective A = A) */
/** `tone` "blue" (with `plain`): the open panel in deep cloud blue with white text, so the electives stand apart from the
 *  modules (client, 17 Dec 2026: "add some contrast in the elective cards ... add some color in it") */
/** `idPrefix`, `label`: a second syllabus card on the same page needs its own panel ids and list name */
export function SkillMap({ modules, moduleAs: ModuleH = "h2", fullRail = false, numberFrom = 0, phoneFold = false, plain = false, idPrefix = "module", label = "Modules", tone = "light" }) {
    const [active, setActive] = useState(0);
    useEffect(() => {
        if (!phoneFold)
            return;
        const mq = window.matchMedia("(max-width: 63.99rem)");
        // after the first paint (the server renders the first module open)
        const raf = requestAnimationFrame(() => {
            if (mq.matches)
                setActive(-1);
        });
        // back on a wide screen with nothing open: open the first module, as the desktop layout always shows one
        const onChange = () => {
            if (!mq.matches)
                setActive((a) => (a < 0 ? 0 : a));
        };
        mq.addEventListener("change", onChange);
        return () => {
            cancelAnimationFrame(raf);
            mq.removeEventListener("change", onChange);
        };
    }, [phoneFold]);
    const railBtns = useRef([]);
    const listBtns = useRef([]);
    const n = modules.length;
    const blue = plain && tone === "blue";
    // a syllabus with foundation modules F1, F2 ... before Module 01 (10-month FDE program, 22 Dec 2026) keeps its own numbers:
    // they go in the circles, and the names stand without them
    const lettered = modules.some((m) => /^Module F\d/.test(m.title));
    const nameOf = (m) => (lettered ? m.title.replace(/^(?:Module F?\d+|Optional) - /, "") : m.title);
    const num = (i) => {
        if (lettered) {
            const code = modules[i].title.match(/^Module (F?\d+)\b/)?.[1];
            if (code)
                return code;
            if (/^Optional\b/.test(modules[i].title))
                return "+";
        }
        const own = plain ? modules[i].title.match(/^(?:Module|Elective) (\d+|[A-Z])\b/)?.[1] : undefined;
        // an optional add-on module ("Optional Module - ...", Cloud masters V3, 18 Dec 2026) is not counted: it shows "+"
        if (plain && !own && /^Optional\b/.test(modules[i].title))
            return "+";
        // a term's own block after the modules ("Term 5 - Client Delivery", FDE copy V2, 19 Dec 2026) is not a module: "T5"
        const term = modules[i].title.match(/^Term (\d+)\b/)?.[1];
        if (term)
            return `T${term}`;
        return own ? (/\d/.test(own) ? own.padStart(2, "0") : own) : String(i + numberFrom).padStart(2, "0");
    };
    const rail = useRef(null);
    const HEADER = 120; // sticky site header + breathing room, px
    const pending = useRef(false);
    /** Opens a module. Modules only change when the reader picks one (no scroll-triggered auto-open:
     *  the client found that unfriendly, 2026-11-26). */
    const open = (i, scroll) => {
        setActive(i);
        pending.current = scroll;
    };
    // after the new module has rendered: if the reader was deep inside a long module, bring the new
    // module's start under the header; the panel itself rises in (v9-mod-in)
    useEffect(() => {
        if (!pending.current)
            return;
        pending.current = false;
        const el = document.getElementById(`${idPrefix}-panel-${active}`);
        if (!el)
            return;
        const top = el.getBoundingClientRect().top;
        if (top < HEADER)
            window.scrollTo({ top: top + window.scrollY - HEADER, behavior: "smooth" });
    }, [active, idPrefix]);
    // keep the open module visible inside the rail when the rail is taller than the screen
    useEffect(() => {
        const r = rail.current;
        const b = railBtns.current[active];
        if (!r || !b || r.scrollHeight <= r.clientHeight)
            return;
        r.scrollTo({ top: b.offsetTop - r.clientHeight / 3, behavior: "smooth" });
    }, [active]);
    const onKey = (e, i, set) => {
        let next = -1;
        if (e.key === "ArrowDown" || e.key === "ArrowRight")
            next = Math.min(n - 1, i + 1);
        if (e.key === "ArrowUp" || e.key === "ArrowLeft")
            next = Math.max(0, i - 1);
        if (e.key === "Home")
            next = 0;
        if (e.key === "End")
            next = n - 1;
        if (next < 0)
            return;
        e.preventDefault();
        open(next, false);
        set.current[next]?.focus();
    };
    const node = (m, i, set, className) => {
        const on = i === active;
        const done = i < active;
        return (<button ref={(el) => {
                set.current[i] = el;
            }} type="button" aria-expanded={on} aria-controls={`${idPrefix}-panel-${i}`} onClick={() => phoneFold && on && set === listBtns
                ? setActive(-1)
                : open(i, (document.getElementById(`${idPrefix}-panel-${active}`)?.getBoundingClientRect().top ?? Infinity) < HEADER)} onKeyDown={(e) => onKey(e, i, set)} className={cn("group relative flex w-full items-start gap-4 rounded-[1.125rem] p-2.5 text-left transition-colors duration-200", on ? "bg-white shadow-[var(--shadow-v9-chip)]" : "hover:bg-white/60", className)}>
        {/* connector to the next node: filled once that module is reached. On phones an open module has its panel's own line
                instead, so no grey stub stands beside it (client, 30 Dec 2026: "why this extra grey line"). Both lines sit under the
                circle's centre: 2.5 of padding + half of the size-12 circle, whatever the page's spacing is */}
        {i < n - 1 && !(on && set === listBtns) ? (<span aria-hidden className="absolute top-[calc(var(--spacing)*15)] -bottom-[calc(var(--spacing)*3.5)] left-[calc(var(--spacing)*8.5-1px)] w-[2px] rounded-full bg-line">
            <span className={cn("block h-full w-full origin-top rounded-full bg-brand transition-transform duration-500 ease-brand", done ? "scale-y-100" : "scale-y-0")}/>
          </span>) : null}
        <span className={cn("relative inline-flex size-12 shrink-0 items-center justify-center rounded-full border-2 font-mono text-sm font-medium transition-[background-color,border-color,color] duration-300 ease-brand", on ? "border-brand bg-brand text-white shadow-button" : done ? "border-brand bg-white text-brand" : "border-line bg-white text-ink-soft group-hover:border-ink-faint")}>
          {num(i)}
        </span>
        <span className="flex min-w-0 flex-col pt-1">
          <span className={cn("text-[0.9875rem] leading-snug font-semibold", on ? "text-ink" : "text-ink-soft")}><KeepWords>{short(nameOf(m))}</KeepWords></span>
          <span className="mt-0.5 text-sm text-body">{m.duration}</span>
        </span>
      </button>);
    };
    return (<div className="lg:grid lg:grid-cols-[minmax(16rem,21rem)_minmax(0,1fr)] lg:items-start lg:gap-x-10">
      {/* desktop rail, pinned while the panel scrolls */}
      {/* rail: pinned, never taller than the screen; long programs scroll inside it */}
      <ol ref={rail} aria-label={label} className={cn("v9-noscroll relative hidden flex-col gap-1 lg:col-start-1 lg:row-start-1 lg:flex lg:p-1", fullRail ? "" : "overscroll-contain lg:sticky lg:top-28 lg:max-h-[calc(100vh-8.5rem)] lg:overflow-y-auto")}>
        {modules.map((m, i) => (<li key={m.title}>{node(m, i, railBtns)}</li>))}
      </ol>

      {/* phone list (nodes + inline panels); on desktop only its panels show, in the right column */}
      <ol className="flex flex-col gap-1 lg:contents">
        {modules.map((m, i) => (<li key={m.title} className="contents">
            {node(m, i, listBtns, "lg:hidden")}
            <div id={`${idPrefix}-panel-${i}`} role="region" aria-labelledby={`${idPrefix}-title-${i}`} hidden={i !== active} className={cn("mb-3 ml-[calc(var(--spacing)*8.5-1px)] border-l-2 border-brand/25 pl-7 lg:col-start-2 lg:row-start-1 lg:mb-0 lg:ml-0 lg:border-l-0 lg:pl-0", i === active && "v9-mod-in")}>
              {plain ? (<div className={cn("rounded-[1.75rem] p-6 sm:p-9", blue ? BLUE_PANEL : "bg-grey-0")}>
                  <ModuleH id={`${idPrefix}-title-${i}`} className={cn("text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] leading-tight font-bold tracking-[-0.03em]", blue ? "text-white" : "text-ink")}>
                    <KeepWords>{m.title}</KeepWords>
                  </ModuleH>
                  <p className={blue ? "mt-4 inline-flex rounded-full bg-white px-3.5 py-1 text-sm font-semibold text-[#0a3384]" : "mt-3 text-base font-semibold text-brand"}>{m.duration}</p>
                  <PlainTopics chapters={m.chapters} blue={blue}/>
                </div>) : (<div className="rounded-[1.75rem] bg-grey-0 p-6 sm:p-9">
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-brand">
                      {/^Term \d/.test(m.title) ? m.duration : lettered && num(i) === "+" ? `Optional module · ${m.duration}` : `Module ${num(i)} · ${m.duration}`}
                    </p>
                    <ModuleH id={`${idPrefix}-title-${i}`} className="mt-2 text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] leading-tight font-bold tracking-[-0.03em] text-ink">
                      <KeepWords>{nameOf(m)}</KeepWords>
                    </ModuleH>
                    <p className="mt-2 text-base text-body">{m.subtitle}</p>
                  </div>
                  <p className="text-sm text-body">
                    {m.count ?? `${m.chapters.length} ${m.chapters.length === 1 ? "unit" : "units"} · ${m.chapters.reduce((a, c) => a + c.topics.length, 0)} topics`}
                  </p>
                </div>
                <div className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-2">
                  {m.chapters.map((c) => (<div key={c.title}>
                      <h4 className="text-base font-bold text-ink"><KeepWords>{c.title}</KeepWords></h4>
                      {c.points ? (<>
                          <ul className="mt-3 flex flex-col gap-3">
                            {c.points.map((p) => (<li key={p.title} className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-body">
                                <span aria-hidden className="mt-[0.65em] size-1 shrink-0 rounded-full bg-ink-faint"/>
                                <span className="min-w-0">
                                  <strong className="block leading-snug font-semibold text-ink"><KeepWords>{p.title}</KeepWords></strong>
                                  {p.body ? <KeepWords>{p.body}</KeepWords> : null}
                                </span>
                              </li>))}
                          </ul>
                          {c.practice ? (<p className="mt-4 rounded-2xl bg-white px-4 py-3 text-[0.9375rem] leading-relaxed text-body">
                              <strong className="block font-semibold text-brand">Class practice</strong>
                              <KeepWords>{c.practice}</KeepWords>
                            </p>) : null}
                        </>) : c.topics.length ? (<ul className="mt-3 flex flex-col gap-2">
                        {c.topics.map((t, k) => (<li key={k} className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-body">
                            <span aria-hidden className="mt-[0.65em] size-1 shrink-0 rounded-full bg-ink-faint"/>
                            <span className="min-w-0"><KeepWords>{t}</KeepWords></span>
                          </li>))}
                      </ul>) : null}
                    </div>))}
                </div>
              </div>)}
            </div>
          </li>))}
      </ol>
    </div>);
}
/** the blue panel: the Cloud & DevOps hero's navy with its light in the top corner */
const BLUE_PANEL = "bg-[radial-gradient(85%_120%_at_100%_0%,#1766e0_0%,rgb(23_102_224/0.45)_38%,transparent_72%),linear-gradient(150deg,#0a3384_0%,#06204a_78%)] shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_1.5rem_2.5rem_-1.75rem_rgb(6_32_74/0.55)]";
/** An open module's lines in the `plain` form: "Week 1: ..." lines stand on their own with the week in bold; other topics
 *  keep their bullets. A chapter's name shows only where a module has more than one. */
function PlainTopics({ chapters, blue }) {
    const body = blue ? "text-white/85" : "text-body";
    const strong = blue ? "text-[#9ccfff]" : "text-ink";
    return chapters.map((c) => (<div key={c.title} className="mt-7 max-w-[46rem]">
      {chapters.length > 1 ? <h4 className={cn("mb-3 text-base font-bold", blue ? "text-white" : "text-ink")}><KeepWords>{c.title}</KeepWords></h4> : null}
      <ul className="flex flex-col gap-4">
        {c.topics.map((t, k) => {
            const week = t.match(/^(Week [\d-]+):\s*(.+)$/);
            return week ? (<li key={k} className={cn("text-base leading-relaxed", body)}>
              <strong className={cn("font-semibold", strong)}>{week[1]}:</strong> {week[2]}
            </li>) : (<li key={k} className={cn("flex gap-3 text-base leading-relaxed", body)}>
              <span aria-hidden className={cn("mt-[0.7em] size-1 shrink-0 rounded-full", blue ? "bg-[#9ccfff]" : "bg-ink-faint")}/>
              {t}
            </li>);
        })}
      </ul>
    </div>));
}
