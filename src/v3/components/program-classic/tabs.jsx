"use client";
import { ScrollRow } from "@/v3/components/v9/scroll-row";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/v3/lib/utils";
/**
 * Pill tabs over panels. Every panel is in the server HTML; inactive ones carry hidden="until-found"
 * (indexable, and find-in-page opens them via beforematch). Arrow keys move between tabs.
 */
export function Tabs({ labels, panels, idPrefix, label, className }) {
    const [tab, setTab] = useState(0);
    const tabs = useRef([]);
    const root = useRef(null);
    useEffect(() => {
        root.current?.querySelectorAll("[data-tab-idx][hidden]").forEach((n) => n.setAttribute("hidden", "until-found"));
    });
    useEffect(() => {
        const el = root.current;
        if (!el)
            return;
        const onMatch = (e) => {
            const i = e.target.closest("[data-tab-idx]")?.dataset.tabIdx;
            if (i != null)
                setTab(Number(i));
        };
        el.addEventListener("beforematch", onMatch, true);
        return () => el.removeEventListener("beforematch", onMatch, true);
    }, []);
    const onKey = (e, i) => {
        const n = labels.length;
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
    return (<div ref={root} className={className}>
      <ScrollRow role="tablist" aria-label={label} className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {labels.map((l, i) => (<button key={`${l}-${i}`} ref={(el) => {
                tabs.current[i] = el;
            }} id={`${idPrefix}-tab-${i}`} role="tab" type="button" aria-selected={tab === i} aria-controls={`${idPrefix}-panel-${i}`} tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)} onKeyDown={(e) => onKey(e, i)} className={cn("v9-pill shrink-0 whitespace-nowrap", tab === i && "border-char! bg-char! text-white!")}>
            {l}
          </button>))}
      </ScrollRow>
      {panels.map((p, i) => (<div key={i} id={`${idPrefix}-panel-${i}`} role="tabpanel" aria-labelledby={`${idPrefix}-tab-${i}`} data-tab-idx={i} hidden={tab !== i} className="mt-6">
          {p}
        </div>))}
    </div>);
}
