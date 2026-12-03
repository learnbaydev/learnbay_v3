"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "@/v3/components/icons";
import { cn } from "@/v3/lib/utils";

/**
 * A horizontal row (tabs, chips) that can be wider than its column.
 * When it overflows, the cut edge fades out and a round arrow button appears on that side, so it is
 * obvious there is more; the arrows page the row smoothly. A clicked tab slides fully into view.
 * When everything fits, it renders exactly like a plain row (no fades, no buttons).
 * Every prop goes to the scrolling element, so role="tablist" and aria-* stay where they were.
 */
export function ScrollRow({ className, children, onClickCapture, ...props }) {
    const ref = React.useRef(null);
    const [edges, setEdges] = React.useState({ left: false, right: false });

    const measure = React.useCallback(() => {
        const el = ref.current;
        if (!el)
            return;
        const max = el.scrollWidth - el.clientWidth;
        setEdges({ left: el.scrollLeft > 2, right: el.scrollLeft < max - 2 });
    }, []);

    React.useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        Array.from(el.children).forEach((c) => ro.observe(c));
        el.addEventListener("scroll", measure, { passive: true });
        return () => {
            ro.disconnect();
            el.removeEventListener("scroll", measure);
        };
    }, [measure]);

    const page = (dir) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.7, behavior: "smooth" });

    const fade = "3.5rem";
    const mask = edges.left || edges.right
        ? `linear-gradient(to right, ${edges.left ? "transparent 0, #000 " + fade : "#000 0"}, ${edges.right ? "#000 calc(100% - " + fade + "), transparent 100%" : "#000 100%"})`
        : undefined;

    return (<div className="relative min-w-0">
      <div ref={ref} {...props} className={cn("v9-noscroll scroll-smooth", className)} style={{ ...props.style, maskImage: mask, WebkitMaskImage: mask }} onClickCapture={(e) => {
            onClickCapture?.(e);
            const tab = e.target.closest("[role=tab], button, a");
            tab?.scrollIntoView({ inline: "nearest", block: "nearest", behavior: "smooth" });
        }}>
        {children}
      </div>
      {["left", "right"].map((side) => edges[side] ? (<button key={side} type="button" tabIndex={-1} aria-label={side === "left" ? "Show earlier topics" : "Show more topics"} onClick={() => page(side === "left" ? -1 : 1)} className={cn("absolute top-1/2 z-10 inline-flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white text-char shadow-[var(--shadow-v9-chip)] transition-transform hover:scale-105 active:scale-95", side === "left" ? "-left-1" : "-right-1")}>
            {side === "left" ? <ChevronLeft strokeWidth={2.2} className="size-4"/> : <ChevronRight strokeWidth={2.2} className="size-4"/>}
          </button>) : null)}
    </div>);
}
