"use client";
import { useEffect, useRef } from "react";
/**
 * Lean marquee helper: the server sends ONE track (search engines and screen readers get each item once,
 * and the page is lighter); this adds the visual copies the loop needs in the browser, marked aria-hidden +
 * inert like the server-rendered copies were, and lines their CSS animation clocks up with the original so
 * the loop stays seamless.
 */
export function MarqueeClones({ count }) {
    const mark = useRef(null);
    useEffect(() => {
        const host = mark.current?.parentElement;
        const first = host?.querySelector(":scope > .marquee-track");
        if (!host || !first || count < 1)
            return;
        const made = [];
        const clone = () => {
            for (let i = 0; i < count; i++) {
                const c = first.cloneNode(true);
                c.setAttribute("aria-hidden", "true");
                c.setAttribute("inert", "");
                c.classList.add("motion-reduce:hidden");
                c.querySelectorAll("[id]").forEach((el) => el.removeAttribute("id"));
                host.insertBefore(c, mark.current);
                made.push(c);
            }
            // same point in the loop as the original track
            const t = first.getAnimations()[0]?.currentTime;
            if (t != null)
                for (const c of made)
                    for (const a of c.getAnimations())
                        a.currentTime = t;
        };
        // speed (22 Dec 2026): the copies are made when the strip comes within about two screens, not during the page's
        // first load, where cloning and reading the animation clock cost a full style pass per strip on a phone
        const io = new IntersectionObserver((entries) => {
            if (!entries.some((e) => e.isIntersecting))
                return;
            io.disconnect();
            clone();
        }, { rootMargin: "200% 0px" });
        io.observe(host);
        return () => {
            io.disconnect();
            made.forEach((c) => c.remove());
        };
    }, [count]);
    return <span ref={mark} hidden/>;
}
