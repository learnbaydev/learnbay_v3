"use client";
import { ScrollRow } from "@/v3/a2p2/components/v9/scroll-row";
import { Children, useRef, useState } from "react";
import { cn } from "@/v3/lib/utils";
/**
 * Pill tabs over server-rendered panels. Every panel is in the server HTML; inactive ones carry
 * `hidden` (never conditionally rendered), so all copy stays indexable. Arrow keys move between tabs.
 */
export function PanelTabs({ labels, children, idPrefix, label, className, tone = "light", }) {
    const [tab, setTab] = useState(0);
    const refs = useRef([]);
    const panels = Children.toArray(children);
    const n = labels.length;
    const onKey = (e, i) => {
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
        refs.current[next]?.focus();
    };
    return (<div className={className}>
      <ScrollRow role="tablist" aria-label={label} className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
        {labels.map((l, i) => (<button key={i} ref={(el) => {
                refs.current[i] = el;
            }} id={`${idPrefix}-tab-${i}`} role="tab" type="button" aria-selected={tab === i} aria-controls={`${idPrefix}-panel-${i}`} tabIndex={tab === i ? 0 : -1} onClick={() => setTab(i)} onKeyDown={(e) => onKey(e, i)} className={cn("v9-pill shrink-0 gap-2 whitespace-nowrap", tone === "canvas" && "border-transparent bg-canvas", tab === i && "border-char! bg-char! text-white!")}>
            {l}
          </button>))}
      </ScrollRow>
      {panels.map((p, i) => (<div key={i} id={`${idPrefix}-panel-${i}`} role="tabpanel" aria-labelledby={`${idPrefix}-tab-${i}`} hidden={tab !== i} tabIndex={0} className="mt-8 focus-visible:outline-offset-4">
          {p}
        </div>))}
    </div>);
}
