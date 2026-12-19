"use client";

import { useEffect, useRef } from "react";

/**
 * GenAI & Agentic AI hero scene (canvas 2D with a hand-rolled 3D projection, no libraries, no images).
 *  - Core: a rotating sphere of ~560 points (the model). Points flicker orange as it "thinks".
 *  - Agents: Planner / Researcher / Coder / Reviewer orbit the core on tilted 3D rings, passing behind
 *    and in front of it with real depth.
 *  - Tools: Vector DB, Web search, APIs, Code runner and Memory sit around the edge. Pulses travel
 *    agent -> tool -> core (tool calls and hand-offs).
 *  - The pointer tilts and turns the whole system. Pauses off screen; reduced motion = one still frame.
 */
const AGENTS = ["Planner", "Researcher", "Coder", "Reviewer"];
// Tools sit top and right, clear of the program card that overlaps the bottom-left of the scene.
const TOOLS = [
    { label: "Vector DB", x: 0.16, y: 0.08 },
    { label: "Web search", x: 0.88, y: 0.1 },
    { label: "APIs", x: 0.95, y: 0.42 },
    { label: "Code runner", x: 0.9, y: 0.72 },
    { label: "Memory", x: 0.5, y: 0.03 },
];
const CORE = { x: 0.66, y: 0.35 };
const SAPPHIRE = "31,79,224";
const ORANGE = "255,91,31";

export function AgenticCore({ className }) {
    const ref = useRef(null);

    useEffect(() => {
        const cv = ref.current;
        if (!cv)
            return;
        const ctx = cv.getContext("2d");
        if (!ctx)
            return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const fine = window.matchMedia("(pointer: fine)").matches;
        const font = getComputedStyle(cv.closest(".v9") ?? document.body).fontFamily;
        let w = 0;
        let h = 0;
        let raf = 0;
        let running = false;
        let t = 0;
        const view = { rx: 0.42, ry: 0, trx: 0.42, tryy: 0 };

        // Fibonacci sphere
        const N = 560;
        const pts = Array.from({ length: N }, (_, i) => {
            const y = 1 - (i / (N - 1)) * 2;
            const r = Math.sqrt(1 - y * y);
            const th = i * Math.PI * (3 - Math.sqrt(5));
            return { x: Math.cos(th) * r, y, z: Math.sin(th) * r, heat: 0 };
        });
        // orbits: inclination (rad) + phase speed
        const orbits = AGENTS.map((label, i) => ({ label, inc: [0.35, -0.55, 0.9, -0.15][i], tilt: [0.2, 1.3, 2.4, 3.6][i], phase: i * 1.57, speed: [0.006, 0.0045, 0.0052, 0.0038][i], r: [1.45, 1.62, 1.38, 1.75][i] }));
        let pulses = [];

        const size = () => {
            const r = cv.getBoundingClientRect();
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            w = r.width;
            h = r.height;
            cv.width = Math.round(w * dpr);
            cv.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };

        // rotate a point by the current view (Y then X), then perspective-project
        const project = (x, y, z, R) => {
            const cy = Math.cos(view.ry);
            const sy = Math.sin(view.ry);
            const x1 = x * cy + z * sy;
            const z1 = -x * sy + z * cy;
            const cx = Math.cos(view.rx);
            const sx = Math.sin(view.rx);
            const y2 = y * cx - z1 * sx;
            const z2 = y * sx + z1 * cx;
            const persp = 3.2 / (3.2 + z2);
            return { x: w * CORE.x + x1 * R * persp, y: h * CORE.y + y2 * R * persp, z: z2, s: persp };
        };

        const pill = (x, y, label, s, alpha, accent) => {
            const fs = 12.5 * s;
            ctx.font = `600 ${fs}px ${font}`;
            const tw = ctx.measureText(label).width;
            const pw = tw + 30 * s;
            const ph = 26 * s;
            const rx = x - pw / 2;
            const ry = y - ph / 2;
            ctx.globalAlpha = alpha;
            ctx.shadowColor = "rgba(17,17,20,0.18)";
            ctx.shadowBlur = 14 * s;
            ctx.shadowOffsetY = 4 * s;
            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.roundRect(rx, ry, pw, ph, ph / 2);
            ctx.fill();
            ctx.shadowColor = "transparent";
            ctx.fillStyle = `rgba(${accent},1)`;
            ctx.beginPath();
            ctx.arc(rx + 12 * s, y, 3.2 * s, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#111114";
            ctx.textBaseline = "middle";
            ctx.fillText(label, rx + 20 * s, y + 0.5);
            ctx.globalAlpha = 1;
        };

        const frame = () => {
            t += 1;
            view.ry += 0.0022 + view.tryy * 0.0012; // base spin; the pointer steers it
            view.rx += (view.trx - view.rx) * 0.05;
            ctx.clearRect(0, 0, w, h);
            const R = Math.min(w, h) * 0.21;
            const cx = w * CORE.x;
            const cy = h * CORE.y;

            // soft core glow
            const g = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 1.7);
            g.addColorStop(0, `rgba(${SAPPHIRE},0.16)`);
            g.addColorStop(0.55, `rgba(${SAPPHIRE},0.05)`);
            g.addColorStop(1, `rgba(${SAPPHIRE},0)`);
            ctx.fillStyle = g;
            ctx.fillRect(0, 0, w, h);

            // orbit rings (faint) + agent positions
            const agents = orbits.map((o) => {
                const a = o.phase + t * o.speed;
                // circle in its own plane, inclined by `inc`, rotated by `tilt`
                const x0 = Math.cos(a) * o.r;
                const z0 = Math.sin(a) * o.r;
                const y0 = z0 * Math.sin(o.inc);
                const z1 = z0 * Math.cos(o.inc);
                const xr = x0 * Math.cos(o.tilt) - z1 * Math.sin(o.tilt);
                const zr = x0 * Math.sin(o.tilt) + z1 * Math.cos(o.tilt);
                return { o, p: project(xr, y0, zr, R) };
            });
            ctx.lineWidth = 1;
            for (const o of orbits) {
                ctx.beginPath();
                for (let k = 0; k <= 64; k++) {
                    const a = (k / 64) * Math.PI * 2;
                    const x0 = Math.cos(a) * o.r;
                    const z0 = Math.sin(a) * o.r;
                    const y0 = z0 * Math.sin(o.inc);
                    const z1 = z0 * Math.cos(o.inc);
                    const p = project(x0 * Math.cos(o.tilt) - z1 * Math.sin(o.tilt), y0, x0 * Math.sin(o.tilt) + z1 * Math.cos(o.tilt), R);
                    if (k === 0)
                        ctx.moveTo(p.x, p.y);
                    else
                        ctx.lineTo(p.x, p.y);
                }
                ctx.strokeStyle = `rgba(${SAPPHIRE},0.12)`;
                ctx.stroke();
            }

            // tools: fixed in the frame, linked to the nearest agent
            const tools = TOOLS.map((tl) => ({ ...tl, px: tl.x * w, py: tl.y * h }));
            ctx.setLineDash([3, 5]);
            for (const tl of tools) {
                let best = agents[0];
                let bd = Infinity;
                for (const a of agents) {
                    const d = Math.hypot(a.p.x - tl.px, a.p.y - tl.py);
                    if (d < bd) {
                        bd = d;
                        best = a;
                    }
                }
                ctx.strokeStyle = `rgba(${SAPPHIRE},0.22)`;
                ctx.beginPath();
                ctx.moveTo(tl.px, tl.py);
                ctx.lineTo(best.p.x, best.p.y);
                ctx.stroke();
                if (!reduce && pulses.length < 9 && Math.random() < 0.012)
                    pulses.push({ from: { x: best.p.x, y: best.p.y }, to: { x: tl.px, y: tl.py }, t: 0, speed: 0.018 + Math.random() * 0.01, warm: Math.random() < 0.3 });
            }
            ctx.setLineDash([]);
            // agent -> core hand-offs
            for (const a of agents) {
                if (!reduce && pulses.length < 9 && Math.random() < 0.006)
                    pulses.push({ from: { x: a.p.x, y: a.p.y }, to: { x: cx, y: cy }, t: 0, speed: 0.022, warm: false });
            }

            // agents behind the core
            const behind = agents.filter((a) => a.p.z > 0).sort((a, b) => b.p.z - a.p.z);
            for (const a of behind)
                pill(a.p.x, a.p.y, a.o.label, a.p.s * 0.92, 0.55, SAPPHIRE);

            // core sphere (back to front by depth)
            const proj = pts.map((p) => {
                if (!reduce && Math.random() < 0.0008)
                    p.heat = 1;
                p.heat *= 0.965;
                return { q: project(p.x, p.y, p.z, R), heat: p.heat };
            });
            proj.sort((a, b) => b.q.z - a.q.z);
            for (const { q, heat } of proj) {
                const depth = (1 - q.z) / 2; // 0 back .. 1 front
                const a = 0.18 + depth * 0.75;
                const rad = (0.7 + depth * 1.15) * q.s;
                ctx.fillStyle = heat > 0.08 ? `rgba(${ORANGE},${Math.min(1, a + heat)})` : `rgba(${SAPPHIRE},${a})`;
                ctx.beginPath();
                ctx.arc(q.x, q.y, rad + heat * 1.6, 0, Math.PI * 2);
                ctx.fill();
            }

            // pulses
            pulses = pulses.filter((p) => {
                p.t += p.speed;
                if (p.t >= 1)
                    return false;
                const e = p.t * p.t * (3 - 2 * p.t);
                const x = p.from.x + (p.to.x - p.from.x) * e;
                const y = p.from.y + (p.to.y - p.from.y) * e;
                const col = p.warm ? ORANGE : SAPPHIRE;
                const rg = ctx.createRadialGradient(x, y, 0, x, y, 9);
                rg.addColorStop(0, "rgba(255,255,255,1)");
                rg.addColorStop(0.3, `rgba(${col},0.75)`);
                rg.addColorStop(1, `rgba(${col},0)`);
                ctx.fillStyle = rg;
                ctx.beginPath();
                ctx.arc(x, y, 9, 0, Math.PI * 2);
                ctx.fill();
                return true;
            });

            // agents in front of the core
            const front = agents.filter((a) => a.p.z <= 0).sort((a, b) => b.p.z - a.p.z);
            for (const a of front)
                pill(a.p.x, a.p.y, a.o.label, a.p.s, 1, SAPPHIRE);

            // tool chips last (always on top)
            for (const tl of tools)
                pill(tl.px, tl.py, tl.label, 0.95, 1, ORANGE);
        };

        const loop = () => {
            if (!running)
                return;
            frame();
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

        const host = cv.parentElement ?? cv;
        const onMove = (e) => {
            const r = cv.getBoundingClientRect();
            const mx = ((e.clientX - r.left) / r.width) * 2 - 1;
            const my = ((e.clientY - r.top) / r.height) * 2 - 1;
            view.tryy = Math.max(-1, Math.min(1, mx));
            view.trx = 0.42 + Math.max(-1, Math.min(1, my)) * 0.35;
        };
        const onLeave = () => {
            view.tryy = 0;
            view.trx = 0.42;
        };

        size();
        if (reduce) {
            t = 120;
            frame();
        }
        let ioCleanup = () => { };
        const begin = () => {
            const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()));
            io.observe(cv);
            ioCleanup = () => io.disconnect();
        };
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
            if (reduce)
                frame();
        });
        ro.observe(cv);
        return () => {
            stop();
            ioCleanup();
            window.removeEventListener("load", begin);
            ro.disconnect();
            host.removeEventListener("pointermove", onMove);
            host.removeEventListener("pointerleave", onLeave);
        };
    }, []);

    return (<canvas ref={ref} role="img" aria-label="An AI model at the centre with agents (Planner, Researcher, Coder, Reviewer) orbiting it and calling tools: vector database, web search, APIs, code runner and memory" className={className}/>);
}
