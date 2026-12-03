"use client";

import { useEffect } from "react";

/**
 * One gentle reveal per section head (opacity + 12px, 400ms, once). Heads are visible in the
 * server HTML; only heads that start below the fold are held back, then released on view.
 * Does nothing under prefers-reduced-motion.
 */
export function RevealHeads() {
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
        const heads = Array.from(document.querySelectorAll("[data-reveal-head]")).filter((el) => el.getBoundingClientRect().top > window.innerHeight);
        if (!heads.length)
            return;
        const io = new IntersectionObserver((entries) => {
            for (const e of entries) {
                if (!e.isIntersecting)
                    continue;
                e.target.dataset.jsReveal = "done";
                io.unobserve(e.target);
            }
        }, { rootMargin: "0px 0px -10% 0px" });
        for (const el of heads) {
            el.dataset.jsReveal = "pending";
            io.observe(el);
        }
        return () => io.disconnect();
    }, []);
    return null;
}
