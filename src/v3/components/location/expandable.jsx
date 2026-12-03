"use client";

import { useId, useState } from "react";
import { ChevronDown } from "@/v3/components/icons";
import { cn } from "@/v3/lib/utils";

/**
 * Long live copy, shown in full in the server HTML but visually clipped to a comfortable height
 * until the reader asks for the rest. Nothing is removed from the DOM; tabbing to a link inside the
 * clipped part opens it.
 */
export function Expandable({ children, label, className }) {
    const [open, setOpen] = useState(false);
    const id = useId();
    return (<div className={cn("loc-expand", className)} data-open={open || undefined}>
      <div id={id} className="loc-expand-body" onFocusCapture={(e) => {
            if (open)
                return;
            const box = e.currentTarget.getBoundingClientRect();
            if (e.target.getBoundingClientRect().bottom > box.bottom)
                setOpen(true);
        }}>
        {children}
      </div>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)} className="v9-ghost loc-expand-btn">
        {open ? "Show less" : `Read more: ${label}`}
        <ChevronDown aria-hidden strokeWidth={2} className={cn("size-4 transition-transform duration-300", open && "rotate-180")}/>
      </button>
    </div>);
}
