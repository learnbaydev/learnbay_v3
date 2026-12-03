"use client";

import { useEffect, useRef, useState } from "react";

/** Desktop table of contents: sticky list of the article's H2s, the section in view is marked. */
export function TocRail({ items }) {
    const [active, setActive] = useState(null);
    const navRef = useRef(null);

    useEffect(() => {
        const els = items.map((it) => document.getElementById(it.id)).filter((e) => !!e);
        if (!els.length)
            return;
        const onScroll = () => {
            const y = window.innerHeight * 0.28;
            let cur = null;
            for (const el of els) {
                if (el.getBoundingClientRect().top <= y)
                    cur = el.id;
                else
                    break;
            }
            setActive(cur);
        };
        let raf = 0;
        const tick = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(onScroll);
        };
        onScroll();
        window.addEventListener("scroll", tick, { passive: true });
        window.addEventListener("resize", tick);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", tick);
            window.removeEventListener("resize", tick);
        };
    }, [items]);

    // Keep the marked entry visible inside a long, scrollable rail (moves the rail only, never the page).
    useEffect(() => {
        const nav = navRef.current;
        const link = active ? nav?.querySelector(`a[href="#${CSS.escape(active)}"]`) : null;
        if (!nav || !link)
            return;
        const top = link.getBoundingClientRect().top - nav.getBoundingClientRect().top + nav.scrollTop;
        if (top < nav.scrollTop + 40 || top + link.offsetHeight > nav.scrollTop + nav.clientHeight - 40) {
            nav.scrollTop = Math.max(0, top - nav.clientHeight / 3);
        }
    }, [active]);

    return (<nav ref={navRef} className="ar-toc" aria-label="In this article">
      <p className="ar-eyebrow">In this article</p>
      <ol>
        {items.map((it, i) => (<li key={it.id}>
            <a href={`#${it.id}`} aria-current={active === it.id ? "location" : undefined}>
              <span aria-hidden>{String(i + 1).padStart(2, "0")}</span>
              {it.text}
            </a>
          </li>))}
      </ol>
    </nav>);
}

/** Thin reading-progress bar under the header (transform only; static under reduced motion). */
export function ReadingProgress() {
    const [p, setP] = useState(0);
    useEffect(() => {
        const el = document.querySelector("[data-article-body]");
        if (!el)
            return;
        let raf = 0;
        const on = () => {
            const r = el.getBoundingClientRect();
            const total = r.height - window.innerHeight * 0.6;
            setP(Math.min(1, Math.max(0, -r.top / Math.max(1, total))));
        };
        const tick = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(on);
        };
        on();
        window.addEventListener("scroll", tick, { passive: true });
        window.addEventListener("resize", tick);
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", tick);
            window.removeEventListener("resize", tick);
        };
    }, []);
    return (<div className="ar-progress" aria-hidden>
      <span style={{ transform: `scaleX(${p})` }}/>
    </div>);
}
