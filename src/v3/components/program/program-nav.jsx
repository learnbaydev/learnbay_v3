"use client";

import { useEffect, useRef, useState } from "react";
import { CounsellingButton } from "@/v3/components/site/counselling-provider";
import { cn } from "@/v3/lib/utils";

/**
 * Floating in-page nav pill under the site header, with scroll-spy (active section = dark chip).
 * On phones the chips scroll horizontally inside the pill and the Apply button is dropped
 * (the bottom counselling bar carries it), so nothing stacks.
 */
export function ProgramNav({ items, program, programTitle }) {
    const [active, setActive] = useState(items[0]?.id);
    const listRef = useRef(null);

    useEffect(() => {
        const els = items.map((i) => document.getElementById(i.id)).filter(Boolean);
        const onScroll = () => {
            const line = window.innerHeight * 0.35;
            let cur = items[0]?.id;
            for (const el of els)
                if (el.getBoundingClientRect().top <= line)
                    cur = el.id;
            setActive(cur);
        };
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, [items]);

    // keep the active chip visible on narrow screens
    useEffect(() => {
        const el = listRef.current?.querySelector(`[data-id="${active}"]`);
        const list = listRef.current;
        if (!el || !list || list.scrollWidth <= list.clientWidth)
            return;
        // only follow the reader once they have scrolled; scrolling during load would end LCP measurement
        if (window.scrollY < 100)
            return;
        const left = Math.max(0, el.offsetLeft - 16);
        if (Math.abs(list.scrollLeft - left) < 4)
            return;
        list.scrollTo({ left, behavior: "smooth" });
    }, [active]);

    return (
    // A floating pill (like the main menu) that sits just under the header while scrolling, instead of a
    // full-width strip wedged between the rounded panels. The outer band ignores clicks; the pill doesn't.
    <nav aria-label="On this page" className="pointer-events-none sticky top-[calc(var(--nav-h)+0.5rem)] z-[250] my-[clamp(0.5rem,1.1vw,1rem)] px-[clamp(0.5rem,1.1vw,1rem)]">
      <div className="pointer-events-auto mx-auto flex w-fit max-w-full items-center gap-1 rounded-full bg-white/90 p-1 shadow-[var(--shadow-v9-chip)] ring-1 ring-black/5 backdrop-blur-md">
        <ul ref={listRef} className="flex min-w-0 items-center gap-0.5 overflow-x-auto [scrollbar-width:none]">
          {items.map((i) => (<li key={i.id} data-id={i.id} className="shrink-0">
              <a href={`#${i.id}`} aria-current={active === i.id ? "true" : undefined} className={cn("inline-flex min-h-10 items-center rounded-full px-4 text-[0.875rem] font-medium whitespace-nowrap transition-colors duration-200", active === i.id ? "bg-char text-white" : "text-char/75 hover:bg-canvas hover:text-char")}>
                {i.label}
              </a>
            </li>))}
        </ul>
        <CounsellingButton className="ml-1 hidden min-h-10 shrink-0 items-center rounded-full bg-sapphire px-4 text-[0.875rem] font-semibold text-white transition-colors duration-200 hover:bg-sapphire-deep md:inline-flex" program={program} programTitle={programTitle}>
          Apply Now
        </CounsellingButton>
      </div>
    </nav>);
}
