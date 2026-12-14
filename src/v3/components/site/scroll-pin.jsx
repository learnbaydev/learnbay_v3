"use client";

import { useEffect, useRef } from "react";

/** scroll distance (px) that completes the build once it has started: about one wheel flick */
const SCROLL_PX = 240;
/** if the visitor stops scrolling, the build still finishes on its own in this time */
const PLAY_MS = 1600;
/** the sticky header's height: the graphic counts as "on screen" below it */
const HEADER = 72;

const easeOut = (t) => 1 - (1 - t) ** 3;

/**
 * Plays a one-time animation (SkillJump with `scrub`), writing progress 0 to 1 to `--pin-p`.
 * It starts only once the whole graphic is on screen, then completes within the visitor's next
 * scroll (SCROLL_PX), or on its own in PLAY_MS if they stop. Scrolling is never held. Arriving from
 * below, or with prefers-reduced-motion, it shows the finished state straight away.
 */
export function ScrollGate({ children, className, travel = false }) {
    const box = useRef(null);
    /* `travel` (FDE V4, client 8 Dec 2026: "Make the animation smooth. It should look like it's covering the journey.
       Right now, it's like one scroll animation complete"): progress follows the graphic up the screen instead of
       finishing in one flick. 0 when its middle reaches the bottom edge, 1 when its middle is at 40% of the screen
       (about 60% of a screen of scrolling, the graphic in view throughout), eased towards the scroll position each
       frame so wheel steps glide. Scrolling back rewinds it. Reduced motion: finished state. */
    useEffect(() => {
        if (!travel)
            return;
        const node = box.current;
        if (!node)
            return;
        const el = node;
        const art = el.querySelector(".sj, [data-travel-art]") ?? el;
        const set = (v) => el.style.setProperty("--pin-p", v.toFixed(4));
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return set(1);
        const target = () => {
            const r = art.getBoundingClientRect();
            const mid = r.top + r.height / 2;
            const vh = window.innerHeight;
            const from = vh;
            const to = vh * 0.4;
            return Math.min(1, Math.max(0, (from - mid) / (from - to)));
        };
        let p = target();
        set(p);
        let raf = 0;
        let last = 0;
        const tick = (now) => {
            const dt = last ? Math.min(64, now - last) : 16;
            last = now;
            const t = target();
            // frame-rate independent ease: closes ~90% of the gap in 0.2s
            p += (t - p) * (1 - Math.exp(-dt / 90));
            if (Math.abs(t - p) < 0.001)
                p = t;
            set(p);
            raf = p === t ? 0 : requestAnimationFrame(tick);
            if (!raf)
                last = 0;
        };
        const onScroll = () => {
            if (!raf)
                raf = requestAnimationFrame(tick);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            cancelAnimationFrame(raf);
        };
    }, [travel]);
    useEffect(() => {
        if (travel)
            return;
        const node = box.current;
        if (!node)
            return;
        const el = node;
        // the graphic itself (the grey card), not the panel's padding
        const art = el.querySelector(".sj, [data-travel-art]") ?? el;
        const set = (p) => el.style.setProperty("--pin-p", p.toFixed(4));
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return set(1);
        // already scrolled past it (reload lower down, or a deep link): show it finished
        if (art.getBoundingClientRect().bottom < HEADER)
            return set(1);
        set(0);

        let started = false;
        let startY = 0;
        let t0 = 0;
        let p = 0;
        let raf = 0;

        const fullyVisible = () => {
            const r = art.getBoundingClientRect();
            const room = window.innerHeight - HEADER;
            // its top has gone under the header (a fast scroll skipped the fully-visible moment): start now
            if (r.top < HEADER && r.bottom > HEADER)
                return true;
            // taller than the screen (small phones): start once it fills the view
            if (r.height >= room)
                return r.top <= HEADER + 8;
            return r.top >= HEADER - 1 && r.bottom <= window.innerHeight + 1;
        };

        const stop = () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            cancelAnimationFrame(raf);
        };

        const tick = (now) => {
            raf = 0;
            if (!started)
                return;
            const byScroll = Math.min(1, Math.abs(window.scrollY - startY) / SCROLL_PX);
            const byTime = Math.min(1, (now - t0) / PLAY_MS);
            p = Math.max(p, easeOut(Math.max(byScroll, byTime)));
            set(p);
            if (p >= 1)
                return stop();
            raf = requestAnimationFrame(tick);
        };

        function onScroll() {
            if (!started) {
                if (art.getBoundingClientRect().bottom < HEADER) {
                    set(1); // flew past it (menu jump): no animation
                    return stop();
                }
                if (!fullyVisible())
                    return;
                started = true;
                startY = window.scrollY;
                t0 = performance.now();
            }
            if (!raf)
                raf = requestAnimationFrame(tick);
        }

        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        onScroll(); // already fully in view on load
        return stop;
    }, [travel]);
    return (<div ref={box} className={className}>
      {children}
    </div>);
}
