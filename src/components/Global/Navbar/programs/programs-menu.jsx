"use client";
import { useEffect, useRef, useState } from "react";
import { CourseFinder, menuIcon, ProgramTag, useCourseFinder } from "./course-finder";
import { menuCategories } from "./menu";
import { cn } from "@/v3/lib/utils";
/**
 * The header's Programs drop-down. Left: categories. Middle: that category's programs in their
 * groups: what each one is on the left, how long and for whom on the right. Right: the
 * "not sure?" helper, which is the two-question course finder (client's menu file, 31 Dec 2026).
 */
export function ProgramsMenu({ onNavigate, onCounsel }) {
    const [tab, setTab] = useState(menuCategories[0].id);
    const rail = useRef(null);
    const timer = useRef(undefined);
    const finder = useCourseFinder((category) => setTab(category));
    const { match } = finder;
    useEffect(() => () => clearTimeout(timer.current), []);
    const arrows = (e) => {
        const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (!step)
            return;
        e.preventDefault();
        const i = menuCategories.findIndex((c) => c.id === tab);
        const next = menuCategories[(i + step + menuCategories.length) % menuCategories.length].id;
        setTab(next);
        rail.current?.querySelector(`#panel-tab-${next}`)?.focus();
    };
    const list = (items, lit = false, roles = false) => (<ul className={cn("grid gap-3 px-3", roles && "grid-cols-2")} data-best={lit || undefined}>
      {items.map((p) => {
            const best = match?.program?.id === p.id;
            const [length, ...who] = p.line.split(", ");
            return (<li key={p.id}>
            <a href={p.href} onClick={onNavigate} data-best={best || undefined} className={cn("pm-item group/item flex h-full items-center justify-between gap-3 rounded-r-[0.875rem] border-l-[3px] border-sapphire/35 py-1.5 pr-2 pl-3.5 transition-colors duration-200 hover:border-sapphire hover:bg-canvas", best && "border-sapphire bg-sapphire-tint hover:bg-sapphire-tint")}>
              <span className="min-w-0">
                <span className="flex items-center gap-2">
                  <span className="text-[0.9375rem] leading-snug font-semibold text-char group-hover/item:text-sapphire">{p.title}</span>
                  <ProgramTag program={p} best={best}/>
                </span>
                <span className="mt-0.5 block text-[0.8125rem] leading-snug text-smoke">{p.about ?? p.line}</span>
              </span>
              {roles ? null : (<span className="shrink-0 text-right text-[0.8125rem] leading-snug text-smoke">
                  <span className="block font-semibold text-sapphire">{length}</span>
                  {who.join(", ")}
                </span>)}
            </a>
          </li>);
        })}
    </ul>);
    return (<div className="pm--panel grid max-h-[calc(100dvh-5.5rem)] grid-cols-[18rem_minmax(0,1fr)_16.5rem] overflow-hidden rounded-[1.5rem] bg-white shadow-[var(--shadow-v9-lift)] ring-1 ring-black/5">
      <div ref={rail} role="tablist" aria-orientation="vertical" aria-label="Program categories" onKeyDown={arrows} onPointerLeave={() => clearTimeout(timer.current)} className="flex min-h-0 flex-col gap-1 overflow-y-auto border-r border-hair bg-[#f7f7f4] p-3">
        {menuCategories.map((c) => {
            const Icon = menuIcon[c.icon];
            const on = c.id === tab;
            return (<button key={c.id} type="button" role="tab" id={`panel-tab-${c.id}`} aria-selected={on} aria-controls={`panel-pane-${c.id}`} tabIndex={on ? 0 : -1} onClick={() => setTab(c.id)} 
            // a short wait, so crossing the list on the way to a program does not change it
            onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse")
                        return;
                    clearTimeout(timer.current);
                    timer.current = setTimeout(() => setTab(c.id), 90);
                }} className={cn("flex w-full shrink-0 items-start gap-3 rounded-[1rem] p-3 text-left transition-colors duration-200", on ? "bg-white shadow-[var(--shadow-v9-chip)]" : "hover:bg-white/70")}>
              <span aria-hidden className={cn("inline-flex size-9 shrink-0 items-center justify-center rounded-[0.75rem] transition-colors duration-200", on ? "bg-sapphire text-white" : "bg-white text-char ring-1 ring-hair")}>
                <Icon strokeWidth={1.9} className="size-[1.125rem]"/>
              </span>
              <span className="min-w-0">
                <span className="block text-[0.9375rem] leading-tight font-semibold text-char">{c.label}</span>
                <span className="mt-0.5 block text-[0.8125rem] leading-snug text-smoke">{c.blurb}</span>
              </span>
            </button>);
        })}
      </div>

      <div className="min-h-0 overflow-y-auto p-5">
        {menuCategories.map((c) => (<div key={c.id} role="tabpanel" id={`panel-pane-${c.id}`} aria-labelledby={`panel-tab-${c.id}`} hidden={c.id !== tab}>
            {c.groups.map((g, i) => (<section key={g.label} aria-label={g.label}>
                <p className={cn("mx-3 pb-2 text-[0.8125rem] font-semibold text-smoke", i > 0 && "mt-3 border-t border-hair pt-3")}>
                  {g.label}
                  {g.note ? <span className="font-normal">, {g.note}</span> : null}
                </p>
                {list(g.items, !!g.roles && !!match && !match.program && match.category === c.id, g.roles)}
              </section>))}
          </div>))}
      </div>

      <div className="flex min-h-0 flex-col justify-between gap-2 overflow-y-auto border-l border-hair bg-[#f7f7f4] p-5">
        <div>
          <p className="pm-find-title pb-3 text-[0.9375rem] leading-snug font-bold tracking-[-0.01em] text-char">Not sure which program fits?</p>
          <CourseFinder finder={finder} onNavigate={onNavigate}/>
        </div>
        <button type="button" onClick={onCounsel} className="pm-talk v9-ghost v9-ghost--sm">
          Talk to a counsellor
        </button>
      </div>
    </div>);
}
