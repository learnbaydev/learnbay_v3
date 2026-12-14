"use client";
import { useEffect, useRef, useState } from "react";
/**
 * The Masters pages' tab row (Woolf style). The tab of the section on screen is highlighted while the reader scrolls
 * (client, 10 Dec 2026: "the nav ... do not get highlighted as to where I am"); on narrow screens the row also
 * slides so the highlighted tab stays visible. Plain anchor links, so it works before JavaScript loads.
 */
export function WfTabs({ items }) {
    const [active, setActive] = useState(items[0]?.id ?? "");
    const row = useRef(null);
    useEffect(() => {
        const els = items.map((t) => document.getElementById(t.id)).filter((e) => !!e);
        if (!els.length)
            return;
        let frame = 0;
        const pick = () => {
            frame = 0;
            // the section whose top has passed a line just under the sticky header and tab row
            const line = window.innerHeight * 0.3;
            let current = els[0].id;
            for (const el of els)
                if (el.getBoundingClientRect().top <= line)
                    current = el.id;
            // above the first section (the header): nothing is highlighted
            if (els[0].getBoundingClientRect().top > line)
                current = "";
            setActive(current);
        };
        const onScroll = () => {
            if (!frame)
                frame = requestAnimationFrame(pick);
        };
        pick();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (frame)
                cancelAnimationFrame(frame);
        };
    }, [items]);
    // keep the highlighted tab in view inside the scrolling row (phones / tablets)
    useEffect(() => {
        const ul = row.current;
        const a = ul?.querySelector(`a[href="#${CSS.escape(active)}"]`);
        if (!ul || !a || ul.scrollWidth <= ul.clientWidth)
            return;
        const left = a.offsetLeft - ul.clientWidth / 2 + a.offsetWidth / 2;
        ul.scrollTo({ left, behavior: "smooth" });
    }, [active]);
    return (<nav aria-label="On this page" className="wf-tabs">
      <ul ref={row} className="wf-wrap">
        {items.map((t) => (<li key={t.id}>
            <a href={`#${t.id}`} aria-current={active === t.id ? "location" : undefined} className={active === t.id ? "is-active" : undefined}>
              {t.label}
            </a>
          </li>))}
      </ul>
    </nav>);
}
