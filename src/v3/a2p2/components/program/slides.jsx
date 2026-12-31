"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "@/v3/a2p2/components/icons";
/** Full-width scroll-snap slides with arrows, a counter and keyboard support (the rail scrolls with arrow keys). */
export function Slides({ label, children, count }) {
    const ref = useRef(null);
    const [i, setI] = useState(0);
    const measure = useCallback(() => {
        const el = ref.current;
        if (el)
            setI(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
    }, []);
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        el.addEventListener("scroll", measure, { passive: true });
        return () => el.removeEventListener("scroll", measure);
    }, [measure]);
    const go = (to) => {
        const el = ref.current;
        if (!el)
            return;
        el.scrollTo({ left: Math.max(0, Math.min(count - 1, to)) * el.clientWidth, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    };
    const btn = "inline-flex size-12 items-center justify-center rounded-full border border-line bg-white text-ink transition-[background-color,border-color,opacity] duration-200 ease-brand hover:border-line-strong hover:bg-grey-1 disabled:cursor-default disabled:opacity-40";
    return (<div>
      {/* the rail is a scroll box, so it clips whatever paints outside it: room on every side keeps the card
            shadows whole (padding = negative margin, so layout is unchanged; gap = 2 x inline padding keeps one
            slide per clientWidth for the arrows and the counter) */}
      <ul ref={ref} aria-label={label} tabIndex={0} className="rail -mx-4 -mt-6 -mb-12 gap-8 px-4 pt-6 pb-12 scroll-px-4 outline-offset-[-0.5rem] sm:-mx-6 sm:gap-12 sm:px-6 sm:scroll-px-6 [&>li]:w-full">
        {children}
      </ul>
      <div className="mt-8 flex items-center justify-between gap-4">
        <p className="text-sm text-body" aria-live="polite">
          {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </p>
        <div className="flex gap-2">
          <button type="button" className={btn} onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous project">
            <ChevronLeft aria-hidden strokeWidth={2} className="size-5"/>
          </button>
          <button type="button" className={btn} onClick={() => go(i + 1)} disabled={i >= count - 1} aria-label="Next project">
            <ChevronRight aria-hidden strokeWidth={2} className="size-5"/>
          </button>
        </div>
      </div>
    </div>);
}
