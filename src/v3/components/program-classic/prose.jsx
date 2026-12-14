"use client";
import { useState } from "react";
import { ChevronDown } from "@/v3/components/icons";
import { cn } from "@/v3/lib/utils";
/**
 * Long SEO copy: the whole text is always in the DOM (server HTML), shown collapsed to a readable
 * preview with a gradient fade; "Read more" only lifts the height cap.
 */
export function ProseFold({ children }) {
    const [open, setOpen] = useState(false);
    return (<div>
      <div className={cn("relative overflow-hidden", !open && "max-h-[34rem]")}>
        {children}
        {!open ? <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-white to-transparent"/> : null}
      </div>
      <button type="button" onClick={() => setOpen((o) => !o)} aria-expanded={open} className="v9-ghost mt-6 inline-flex items-center gap-2">
        {open ? "Read less" : "Read more"}
        <ChevronDown aria-hidden strokeWidth={2} className={cn("size-4 transition-transform duration-300", open && "rotate-180")}/>
      </button>
    </div>);
}
