"use client";

import { useEffect } from "react";

/**
 * FDE V4 hero camera (client, 9 Dec 2026: "add 3D camera effect in the hero section ... If the cursor moves, then it
 * give a vibe that camera angle is also moving"). Writes --cam-x / --cam-y (-1 to 1) on the hero (#top); fv4.css pans,
 * tilts and turns the background photo against them. The values ease towards the cursor each frame so the move feels
 * like a camera, not a sticker. With no mouse (phones, tablets) the camera drifts slowly on its own. It runs only while
 * the hero is on screen; reduced motion keeps it still. Renders nothing.
 */
export function FdeV4HeroCamera() {
    useEffect(() => {
        const hero = document.querySelector(".fv4 #top");
        if (!hero || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
        const mouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        let tx = 0;
        let ty = 0;
        let x = 0;
        let y = 0;
        let raf = 0;
        let last = 0;
        let onScreen = true;

        const frame = (now) => {
            const dt = last ? Math.min(64, now - last) : 16;
            last = now;
            if (!mouse) {
                // a slow figure-of-eight drift, about 14s a loop
                tx = Math.sin(now / 2200) * 0.55;
                ty = Math.sin(now / 1100) * 0.3;
            }
            const k = 1 - Math.exp(-dt / 260);
            x += (tx - x) * k;
            y += (ty - y) * k;
            hero.style.setProperty("--cam-x", x.toFixed(4));
            hero.style.setProperty("--cam-y", y.toFixed(4));
            // with a mouse it rests once it has caught up with the cursor; the drift runs while the hero is on screen
            const moving = !mouse || Math.abs(tx - x) > 0.0005 || Math.abs(ty - y) > 0.0005;
            raf = onScreen && moving ? requestAnimationFrame(frame) : 0;
            if (!raf)
                last = 0;
        };
        const start = () => {
            if (!raf)
                raf = requestAnimationFrame(frame);
        };
        const onMove = (e) => {
            tx = Math.max(-1, Math.min(1, (e.clientX / window.innerWidth) * 2 - 1));
            ty = Math.max(-1, Math.min(1, (e.clientY / window.innerHeight) * 2 - 1));
            start();
        };
        const onLeave = () => {
            tx = 0;
            ty = 0;
            start();
        };
        const io = new IntersectionObserver(([e]) => {
            onScreen = e.isIntersecting;
            if (onScreen)
                start();
        });
        io.observe(hero);
        if (mouse) {
            window.addEventListener("pointermove", onMove, { passive: true });
            document.documentElement.addEventListener("pointerleave", onLeave);
        }
        start();
        return () => {
            io.disconnect();
            cancelAnimationFrame(raf);
            window.removeEventListener("pointermove", onMove);
            document.documentElement.removeEventListener("pointerleave", onLeave);
            hero.style.removeProperty("--cam-x");
            hero.style.removeProperty("--cam-y");
        };
    }, []);
    return null;
}
