"use client";
import { ScrollRow } from "@/v3/components/v9/scroll-row";
import { useEffect, useRef, useState } from "react";
import { Plus } from "@/v3/components/icons";
import { tagFor } from "@/v3/components/program-classic/head";
import { cn } from "@/v3/lib/utils";
/**
 * FAQ tabs + accordion for classic program pages. Same behaviour as the v9 FaqTabs, but each question
 * keeps its live heading level (the live page marks most questions up as H2). All panels and answers
 * are in the server HTML; closed ones use hidden="until-found".
 */
export function ClassicFaq({ groups, idPrefix = "cfaq" }) {
    const [tab, setTab] = useState(0);
    const [openQ, setOpenQ] = useState(groups[0]?.items[0]?.q ?? null);
    const tabs = useRef([]);
    const root = useRef(null);
    useEffect(() => {
        root.current?.querySelectorAll("[data-tab-idx][hidden], [data-q][hidden]").forEach((n) => n.setAttribute("hidden", "until-found"));
    });
    useEffect(() => {
        const el = root.current;
        if (!el)
            return;
        const onMatch = (e) => {
            const t = e.target;
            const panel = t.closest("[data-tab-idx]");
            if (panel?.dataset.tabIdx)
                setTab(Number(panel.dataset.tabIdx));
            if (t.dataset.q != null)
                setOpenQ(t.dataset.q);
        };
        el.addEventListener("beforematch", onMatch, true);
        return () => el.removeEventListener("beforematch", onMatch, true);
    }, []);
    const onKey = (e, i) => {
        const n = groups.length;
        let next = -1;
        if (e.key === "ArrowRight" || e.key === "ArrowDown")
            next = (i + 1) % n;
        if (e.key === "ArrowLeft" || e.key === "ArrowUp")
            next = (i - 1 + n) % n;
        if (e.key === "Home")
            next = 0;
        if (e.key === "End")
            next = n - 1;
        if (next < 0)
            return;
        e.preventDefault();
        setTab(next);
        tabs.current[next]?.focus();
    };
    return (<div ref={root}>
      {groups.length > 1 ? (<ScrollRow role="tablist" aria-label="FAQ topics" className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {groups.map((g, i) => (<button key={g.id} ref={(el) => {
                    tabs.current[i] = el;
                }} id={`${idPrefix}-tab-${g.id}`} role="tab" type="button" aria-selected={tab === i} aria-controls={`${idPrefix}-panel-${g.id}`} tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)} onKeyDown={(e) => onKey(e, i)} className={cn("v9-pill shrink-0 whitespace-nowrap", tab === i && "border-char! bg-char! text-white!")}>
              {g.label}
            </button>))}
        </ScrollRow>) : null}
      {groups.map((g, i) => (<div key={g.id} id={`${idPrefix}-panel-${g.id}`} role={groups.length > 1 ? "tabpanel" : undefined} aria-labelledby={groups.length > 1 ? `${idPrefix}-tab-${g.id}` : undefined} data-tab-idx={i} hidden={tab !== i} className={groups.length > 1 ? "mt-6" : undefined}>
          <ul className="flex flex-col gap-2.5">
            {g.items.map((it, j) => {
                const open = openQ === it.q;
                const id = `${idPrefix}-${g.id}-${j}`;
                const Q = tagFor(it.level, "h3");
                return (<li key={`${it.q}-${j}`} className={cn("rounded-[1.25rem] transition-colors duration-200", open ? "bg-white shadow-[var(--shadow-v9)]" : "bg-canvas")}>
                  <Q className="text-[1.0625rem] leading-snug font-semibold tracking-[-0.015em]">
                    <button type="button" aria-expanded={open} aria-controls={`${id}-a`} id={`${id}-q`} onClick={() => setOpenQ(open ? null : it.q)} className="flex min-h-14 w-full items-center justify-between gap-6 px-5 py-4 text-left sm:px-6">
                      {it.q}
                      <span aria-hidden className={cn("inline-flex size-9 shrink-0 items-center justify-center rounded-full transition-[background-color,transform] duration-300", open ? "rotate-45 bg-flame text-white" : "bg-white text-char")}>
                        <Plus strokeWidth={2.2} className="size-4"/>
                      </span>
                    </button>
                  </Q>
                  <div id={`${id}-a`} role="region" aria-labelledby={`${id}-q`} data-q={it.q} hidden={!open} className="px-5 pb-5 sm:px-6">
                    <p className="max-w-[68ch] text-[0.9875rem] leading-relaxed text-smoke">{it.a}</p>
                    {it.list ? (<ul className="mt-3 flex list-disc flex-col gap-1 pl-5 text-[0.9875rem] leading-relaxed text-smoke">
                        {it.list.map((x) => (<li key={x}>{x}</li>))}
                      </ul>) : null}
                  </div>
                </li>);
            })}
          </ul>
        </div>))}
    </div>);
}
