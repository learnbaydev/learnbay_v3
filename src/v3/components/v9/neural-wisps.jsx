"use client";
import { useEffect, useRef } from "react";
const SAPPHIRE_RGB = "31,79,224";
export function NeuralWisps({ emitter = { x: 0.55, y: 0.33, rx: 0.16, ry: 0.14 }, drift = -2.35, count = 130, orbit, className }) {
    const ref = useRef(null);
    useEffect(() => {
        const cv = ref.current;
        // the 3D tilt vars go on the art box (.v9-art) so both the portrait and wisp layers can read them
        const box = cv?.closest(".v9-art") ?? cv?.parentElement;
        if (!cv || !box)
            return;
        const ctx = cv.getContext("2d");
        if (!ctx)
            return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const fine = window.matchMedia("(pointer: fine)").matches;
        let w = 0;
        let h = 0;
        let raf = 0;
        let running = false;
        let t = 0;
        const mouse = { x: -9999, y: -9999, on: false };
        const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
        let signals = [];
        const size = () => {
            const r = cv.getBoundingClientRect();
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            w = r.width;
            h = r.height;
            cv.width = Math.round(w * dpr);
            cv.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        const spawn = (p) => {
            const a = Math.random() * Math.PI * 2;
            const rr = Math.sqrt(Math.random());
            const np = p ?? { x: 0, y: 0, vx: 0, vy: 0, age: 0, life: 0, trail: [], hue: 0, w: 1, base: -Math.PI / 2 };
            np.x = (emitter.x + Math.cos(a) * emitter.rx * rr) * w;
            np.y = (emitter.y + Math.sin(a) * emitter.ry * rr) * h;
            np.vx = 0;
            np.vy = 0;
            // each filament rises in its own direction: straight up +/- ~65deg, biased outward by where it
            // left the head, so the stream fans out like a plume instead of flowing one way
            const side = Math.cos(a) * rr; // -1 (left of the emitter) .. 1 (right)
            np.base = -Math.PI / 2 + side * 0.75 + (Math.random() * 2 - 1) * 0.45;
            np.age = 0;
            np.life = 160 + Math.random() * 240;
            np.trail = [];
            const r = Math.random();
            np.hue = r < 0.06 ? 2 : r < 0.6 ? 0 : 1; // orange sparks / sapphire / silver
            np.w = 0.6 + Math.random() * 1.1;
            return np;
        };
        // gentle wobble around each filament's own heading (no single shared direction)
        const wobble = (x, y) => 0.35 * Math.sin(x * 0.006 + t * 0.0016) * Math.cos(y * 0.007 - t * 0.0012) + 0.2 * Math.sin((x + y) * 0.004 + t * 0.001);
        let ps = [];
        const init = () => {
            ps = Array.from({ length: count }, () => {
                const p = spawn();
                p.age = Math.random() * p.life;
                return p;
            });
            signals = [];
        };
        // Orbits: three tilted rings around the head. Each point's depth (z) dims it behind the head and
        // brightens it in front; glowing nodes travel along every ring.
        const RINGS = [
            { tilt: -0.35, inc: 1.15, speed: 0.0042, nodes: 3, warm: 0 },
            { tilt: 0.55, inc: 1.3, speed: -0.0034, nodes: 2, warm: 1 },
            { tilt: 1.6, inc: 1.22, speed: 0.0026, nodes: 3, warm: 0 },
        ];
        const ringPoint = (ring, a) => {
            const R = (orbit?.r ?? 0.35) * Math.min(w, h);
            const x0 = Math.cos(a) * R;
            const y0 = Math.sin(a) * R * Math.cos(ring.inc); // flatten into an ellipse (inclination)
            const z0 = Math.sin(a) * Math.sin(ring.inc);
            const ct = Math.cos(ring.tilt + tilt.x * 0.25);
            const st = Math.sin(ring.tilt + tilt.x * 0.25);
            return { x: (orbit?.x ?? 0.6) * w + x0 * ct - y0 * st, y: (orbit?.y ?? 0.42) * h + x0 * st + y0 * ct + tilt.y * 6, z: z0 };
        };
        const drawOrbits = () => {
            for (const ring of RINGS) {
                // ring path in short segments so depth can fade it
                for (let k = 0; k < 96; k++) {
                    const a1 = (k / 96) * Math.PI * 2;
                    const a2 = ((k + 1) / 96) * Math.PI * 2;
                    const p1 = ringPoint(ring, a1);
                    const p2 = ringPoint(ring, a2);
                    const front = (p1.z + 1) / 2; // 0 back .. 1 front
                    ctx.strokeStyle = `rgba(${SAPPHIRE_RGB},${0.05 + front * 0.22})`;
                    ctx.lineWidth = 0.6 + front * 0.7;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
                for (let n = 0; n < ring.nodes; n++) {
                    const a = t * ring.speed + (n / ring.nodes) * Math.PI * 2;
                    const p = ringPoint(ring, a);
                    const front = (p.z + 1) / 2;
                    const warm = ring.warm && n === 0;
                    const r = 2.2 + front * 2.6;
                    const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3.2);
                    g.addColorStop(0, `rgba(255,255,255,${0.5 + front * 0.5})`);
                    g.addColorStop(0.3, warm ? `rgba(255,91,31,${0.35 + front * 0.6})` : `rgba(${SAPPHIRE_RGB},${0.3 + front * 0.6})`);
                    g.addColorStop(1, "rgba(31,79,224,0)");
                    ctx.fillStyle = g;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, r * 3.2, 0, Math.PI * 2);
                    ctx.fill();
                }
            }
        };
        const rgba = (hue, a) => (hue === 2 ? `rgba(255,91,31,${a})` : hue === 0 ? `rgba(31,79,224,${a})` : `rgba(110,130,185,${a})`);
        const LINK = 64; // px: synapse distance
        const step = () => {
            t += 1;
            ctx.clearRect(0, 0, w, h);
            if (orbit)
                drawOrbits();
            // move
            for (const p of ps) {
                const k0 = p.age / p.life;
                // spread widens as it rises: the heading swings further outward with age
                const ang = p.base + (p.base + Math.PI / 2) * k0 * 0.6 + wobble(p.x, p.y);
                const sp = 0.3 + k0 * 1.1;
                let ax = Math.cos(ang) * sp;
                let ay = Math.sin(ang) * sp;
                if (mouse.on) {
                    const dx = p.x - mouse.x;
                    const dy = p.y - mouse.y;
                    const d2 = dx * dx + dy * dy;
                    if (d2 < 140 * 140) {
                        const d = Math.sqrt(d2) || 1;
                        const f = (1 - d / 140) * 2.2;
                        // swirl around the pointer (tangential) with a little pull
                        ax += (-dy / d) * f - (dx / d) * f * 0.25;
                        ay += (dx / d) * f - (dy / d) * f * 0.25;
                    }
                }
                p.vx = p.vx * 0.86 + ax * 0.14 * 6;
                p.vy = p.vy * 0.86 + ay * 0.14 * 6;
                p.x += p.vx * 0.35;
                p.y += p.vy * 0.35;
                p.age += 1;
                p.trail.push({ x: p.x, y: p.y });
                if (p.trail.length > 16)
                    p.trail.shift();
                if (p.age > p.life || p.x < -30 || p.y < -30 || p.x > w + 30 || p.y > h + 30)
                    spawn(p);
            }
            // synapses: link close particles; occasionally fire a signal along one
            ctx.lineWidth = 0.6;
            for (let i = 0; i < ps.length; i++) {
                const a = ps[i];
                const ka = a.age / a.life;
                if (ka < 0.08 || ka > 0.85)
                    continue;
                for (let j = i + 1; j < ps.length; j++) {
                    const b = ps[j];
                    const dx = a.x - b.x;
                    const dy = a.y - b.y;
                    const d2 = dx * dx + dy * dy;
                    if (d2 > LINK * LINK)
                        continue;
                    const d = Math.sqrt(d2);
                    const near = mouse.on && Math.hypot(a.x - mouse.x, a.y - mouse.y) < 160 ? 1.8 : 1;
                    ctx.strokeStyle = `rgba(31,79,224,${(1 - d / LINK) * 0.16 * near})`;
                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                    if (signals.length < 6 && Math.random() < 0.0009)
                        signals.push({ a: i, b: j, t: 0 });
                }
            }
            signals = signals.filter((s) => {
                s.t += 0.035;
                const a = ps[s.a];
                const b = ps[s.b];
                if (!a || !b || s.t >= 1)
                    return false;
                const x = a.x + (b.x - a.x) * s.t;
                const y = a.y + (b.y - a.y) * s.t;
                const g = ctx.createRadialGradient(x, y, 0, x, y, 7);
                g.addColorStop(0, "rgba(255,255,255,0.95)");
                g.addColorStop(0.35, "rgba(31,79,224,0.55)");
                g.addColorStop(1, "rgba(31,79,224,0)");
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(x, y, 7, 0, Math.PI * 2);
                ctx.fill();
                return true;
            });
            // filaments + heads
            for (const p of ps) {
                const k = p.age / p.life;
                let alpha = Math.min(1, k * 6) * (1 - k) * 0.6;
                if (mouse.on) {
                    const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
                    if (d < 140)
                        alpha = Math.min(1, alpha * (1 + (1 - d / 140) * 1.4));
                }
                if (p.trail.length > 2) {
                    ctx.beginPath();
                    ctx.moveTo(p.trail[0].x, p.trail[0].y);
                    for (let i = 1; i < p.trail.length; i++)
                        ctx.lineTo(p.trail[i].x, p.trail[i].y);
                    ctx.strokeStyle = rgba(p.hue, alpha * 0.55);
                    ctx.lineWidth = p.w;
                    ctx.lineCap = "round";
                    ctx.stroke();
                }
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.w * (p.hue === 2 ? 1.7 : 1.15), 0, Math.PI * 2);
                ctx.fillStyle = rgba(p.hue, Math.min(1, alpha * 1.6));
                ctx.fill();
            }
            // ease the 3D tilt toward the pointer
            tilt.x += (tilt.tx - tilt.x) * 0.06;
            tilt.y += (tilt.ty - tilt.y) * 0.06;
            box.style.setProperty("--mx", tilt.x.toFixed(3));
            box.style.setProperty("--my", tilt.y.toFixed(3));
        };
        const loop = () => {
            if (!running)
                return;
            step();
            raf = requestAnimationFrame(loop);
        };
        const start = () => {
            if (running || reduce)
                return;
            running = true;
            raf = requestAnimationFrame(loop);
        };
        const stop = () => {
            running = false;
            cancelAnimationFrame(raf);
        };
        const host = box.parentElement ?? box; // track the pointer over the whole hero visual
        const onMove = (e) => {
            const r = cv.getBoundingClientRect();
            mouse.x = e.clientX - r.left;
            mouse.y = e.clientY - r.top;
            mouse.on = true;
            tilt.tx = Math.max(-1, Math.min(1, (mouse.x / r.width) * 2 - 1));
            tilt.ty = Math.max(-1, Math.min(1, (mouse.y / r.height) * 2 - 1));
        };
        const onLeave = () => {
            mouse.on = false;
            tilt.tx = 0;
            tilt.ty = 0;
        };
        size();
        init();
        if (reduce)
            for (let i = 0; i < 180; i++)
                step();
        // start after the page has loaded, so the effect never competes with content on slow networks
        const begin = () => {
            const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
            io.observe(cv);
            cleanupIo = () => io.disconnect();
        };
        let cleanupIo = () => { };
        if (document.readyState === "complete")
            begin();
        else
            window.addEventListener("load", begin, { once: true });
        if (fine && !reduce) {
            host.addEventListener("pointermove", onMove);
            host.addEventListener("pointerleave", onLeave);
        }
        const ro = new ResizeObserver(() => {
            size();
            init();
            if (reduce)
                for (let i = 0; i < 180; i++)
                    step();
        });
        ro.observe(cv);
        return () => {
            stop();
            cleanupIo();
            window.removeEventListener("load", begin);
            ro.disconnect();
            host.removeEventListener("pointermove", onMove);
            host.removeEventListener("pointerleave", onLeave);
        };
    }, [emitter.x, emitter.y, emitter.rx, emitter.ry, drift, count, orbit?.x, orbit?.y, orbit?.r]);
    return <canvas ref={ref} aria-hidden className={className}/>;
}
