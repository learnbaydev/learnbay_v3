"use client";

import { useRef, useState } from "react";
import { ChevronDown } from "@/v3/components/icons";
import { cn } from "@/v3/lib/utils";

/**
 * "View more" for the project grid. Every card is already in the server HTML (search engines read all of
 * them); this only flips `data-open` on the grid, and CSS (`.loc-proj-grid`) shows the hidden cards.
 * Closing scrolls back to the button so the reader isn't left far below the shortened grid.
 */
export function ProjectsMore({ target, more }) {
    const [open, setOpen] = useState(false);
    const btn = useRef(null);
    const toggle = () => {
        const grid = document.getElementById(target);
        const next = !open;
        grid?.toggleAttribute("data-open", next);
        setOpen(next);
        if (!next)
            requestAnimationFrame(() => btn.current?.scrollIntoView({ block: "center" }));
    };
    return (<div className="loc-wide mt-6! flex justify-center">
      <button ref={btn} type="button" aria-controls={target} aria-expanded={open} onClick={toggle} className="inline-flex items-center gap-2 rounded-full border border-hair bg-white px-5 py-2.5 text-[0.9375rem] font-semibold text-char shadow-[var(--shadow-v9)] transition-colors hover:border-sapphire hover:text-sapphire-deep">
        {open ? "Show fewer projects" : `View ${more} more capstone projects`}
        <ChevronDown aria-hidden className={cn("size-4 transition-transform", open && "rotate-180")}/>
      </button>
    </div>);
}
