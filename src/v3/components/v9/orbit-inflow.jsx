"use client";
import { useEffect, useRef } from "react";
/** the canvas extends this far past the art box on every side (fraction of the box), so wide rings are never cut */
export const ORBIT_BLEED = 0.14;
const SAPPHIRE = "31,79,224";
const ORANGE = "255,91,31";
const RINGS = [
    { tilt: -0.35, inc: 1.15, speed: 0.0042, nodes: 3, warm: true },
    { tilt: 0.55, inc: 1.3, speed: -0.0034, nodes: 2, warm: false },
    { tilt: 1.6, inc: 1.22, speed: 0.0026, nodes: 3, warm: false },
];
const CODE_CHARS = "01{}()<>[]/=;:+*#$&|_λΣ∫01ABCDEF0123456789".split("");
export function OrbitInflow({ orbit, target, code = false, dark = false, mask, className }) {
    const ref = useRef(null);
    useEffect(() => {
        const cv = ref.current;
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
        // the art box inside the bled canvas: every 0..1 position is measured against the box, not the canvas
        let bw = 0;
        let bh = 0;
        let px = 0;
        let py = 0;
        let raf = 0;
        let running = false;
        let t = 0;
        const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
        let streams = [];
        let ripples = [];
        let glyphs = [];
        const pick = () => CODE_CHARS[(Math.random() * CODE_CHARS.length) | 0];
        const hits = {}; // code mode: when each client system last received a deploy
        const RING = dark ? "143,170,255" : SAPPHIRE;
        // figure silhouette for occlusion
        let maskImg = null;
        if (mask) {
            const im = new Image();
            im.src = mask;
            im.onload = () => (maskImg = im);
        }
        // where the portrait is drawn inside the box: square box = full box (contain); phones (5:4 box) =
        // cover with object-position 55% 22%, same as the <img>
        const portraitRect = () => {
            if (Math.abs(bw - bh) < 2)
                return { x: px, y: py, s: bw };
            const sz = Math.max(bw, bh);
            return { x: px + (bw - sz) * 0.55, y: py + (bh - sz) * 0.22, s: sz };
        };
        // matrix rain (dark code mode): slow falling columns of faint green characters behind everything
        const rain = Array.from({ length: 30 }, (_, i) => ({ col: i, y: Math.random(), sp: 0.0012 + Math.random() * 0.0016, chars: Array.from({ length: 12 }, () => pick()) }));
        const size = () => {
            const r = cv.getBoundingClientRect();
            const dpr = Math.min(2, window.devicePixelRatio || 1);
            w = r.width;
            h = r.height;
            cv.width = Math.round(w * dpr);
            cv.height = Math.round(h * dpr);
            bw = w / (1 + 2 * ORBIT_BLEED);
            bh = h / (1 + 2 * ORBIT_BLEED);
            px = bw * ORBIT_BLEED;
            py = bh * ORBIT_BLEED;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        const ringPoint = (ri, a) => {
            const ring = RINGS[ri];
            const R = orbit.r * Math.min(bw, bh);
            const x0 = Math.cos(a) * R;
            const y0 = Math.sin(a) * R * Math.cos(ring.inc);
            const z0 = Math.sin(a) * Math.sin(ring.inc);
            const ang = ring.tilt + tilt.x * 0.25;
            const ct = Math.cos(ang);
            const st = Math.sin(ang);
            return { x: px + orbit.x * bw + x0 * ct - y0 * st, y: py + orbit.y * bh + x0 * st + y0 * ct + tilt.y * 6, z: z0 };
        };
        const nodeAngle = (ri, n) => t * RINGS[ri].speed + (n / RINGS[ri].nodes) * Math.PI * 2;
        const frame = () => {
            t += 1;
            ctx.clearRect(0, 0, w, h);
            const tx = px + target.x * bw;
            const ty = py + target.y * bh;
            // matrix rain first, so the rings, the figure erase and the code all sit on top of it
            if (code && dark) {
                const fs = Math.max(10, Math.min(13, bw / 40));
                ctx.font = `600 ${fs}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                for (const c of rain) {
                    if (!reduce)
                        c.y += c.sp;
                    if (c.y > 1.25)
                        c.y = -0.1;
                    if (Math.random() < 0.03)
                        c.chars[(Math.random() * c.chars.length) | 0] = pick();
                    const x = px + ((c.col + 0.5) / rain.length) * bw;
                    for (let k = 0; k < c.chars.length; k++) {
                        const y = py + c.y * bh - k * fs * 1.25;
                        if (y < py - fs || y > py + bh)
                            continue;
                        const a = (k === 0 ? 0.32 : 0.16 * (1 - k / c.chars.length)) * (1 - Math.abs(x - (px + bw * 0.5)) / (bw * 0.75));
                        ctx.fillStyle = `rgba(${k === 0 ? "134,239,172" : "34,197,94"},${Math.max(0, a).toFixed(3)})`;
                        ctx.fillText(c.chars[k], x, y);
                    }
                }
            }
            // rings (depth-faded)
            RINGS.forEach((_, ri) => {
                for (let k = 0; k < 96; k++) {
                    const p1 = ringPoint(ri, (k / 96) * Math.PI * 2);
                    const p2 = ringPoint(ri, ((k + 1) / 96) * Math.PI * 2);
                    const front = (p1.z + 1) / 2;
                    ctx.strokeStyle = `rgba(${RING},${(dark ? 0.12 : 0.05) + front * (dark ? 0.32 : 0.2)})`;
                    ctx.lineWidth = 0.6 + front * 0.7;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            });
            // nodes: emit streams into the head and ripples outward
            RINGS.forEach((ring, ri) => {
                for (let n = 0; n < ring.nodes; n++) {
                    const p = ringPoint(ri, nodeAngle(ri, n));
                    const front = (p.z + 1) / 2;
                    const warm = ring.warm && n === 0;
                    if (!code && !reduce && front > 0.35 && Math.random() < 0.05 && streams.length < 46) {
                        // a curved path: control point pushed sideways from the straight line
                        const mx = (p.x + tx) / 2;
                        const my = (p.y + ty) / 2;
                        const dx = tx - p.x;
                        const dy = ty - p.y;
                        const bend = (Math.random() * 2 - 1) * 0.35;
                        streams.push({ ring: ri, node: n, sx: p.x, sy: p.y, cx: mx - dy * bend, cy: my + dx * bend, t: 0, speed: 0.008 + Math.random() * 0.006, warm: warm || Math.random() < 0.08, trail: [] });
                    }
                    if (!code && !reduce && Math.random() < 0.006)
                        ripples.push({ x: p.x, y: p.y, r: 3, a: 0.5 * (0.4 + front), warm });
                    if (code) {
                        // FDE: each orbit node is a client system (a small server card); a fresh deploy turns it green
                        const since = t - (hits[`${ri}-${n}`] ?? -999);
                        const lit = since < 70 ? 1 - since / 70 : 0;
                        const s2 = (6 + front * 4) * (1 + lit * 0.25);
                        if (lit > 0) {
                            ctx.strokeStyle = `rgba(22,163,74,${(0.5 * lit).toFixed(3)})`;
                            ctx.lineWidth = 1.2;
                            ctx.beginPath();
                            ctx.arc(p.x, p.y, s2 * (1.4 + (1 - lit) * 1.6), 0, Math.PI * 2);
                            ctx.stroke();
                        }
                        ctx.fillStyle = lit > 0
                            ? `rgba(${Math.round((dark ? 20 : 255) + ((dark ? 22 : 22) - (dark ? 20 : 255)) * lit)},${Math.round((dark ? 24 : 255) + (163 - (dark ? 24 : 255)) * lit)},${Math.round((dark ? 40 : 255) + (74 - (dark ? 40 : 255)) * lit)},0.96)`
                            : dark ? "rgba(20,24,40,0.92)" : "rgba(255,255,255,0.96)";
                        ctx.strokeStyle = `rgba(${lit > 0.3 ? "34,197,94" : RING},${0.45 + front * 0.45})`;
                        ctx.lineWidth = 1.2;
                        ctx.beginPath();
                        ctx.roundRect(p.x - s2, p.y - s2 * 0.8, s2 * 2, s2 * 1.6, s2 * 0.35);
                        ctx.fill();
                        ctx.stroke();
                        ctx.strokeStyle = `rgba(${lit > 0.3 ? "255,255,255" : RING},${0.35 + front * 0.4})`;
                        ctx.lineWidth = 1;
                        for (const k of [-0.3, 0.25]) {
                            ctx.beginPath();
                            ctx.moveTo(p.x - s2 * 0.55, p.y + s2 * k);
                            ctx.lineTo(p.x + s2 * 0.55, p.y + s2 * k);
                            ctx.stroke();
                        }
                        continue;
                    }
                    const r = 2.2 + front * 2.6;
                    const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 3.4);
                    g.addColorStop(0, `rgba(255,255,255,${0.55 + front * 0.45})`);
                    g.addColorStop(0.3, warm ? `rgba(${ORANGE},${0.35 + front * 0.6})` : `rgba(${SAPPHIRE},${0.3 + front * 0.6})`);
                    g.addColorStop(1, `rgba(${SAPPHIRE},0)`);
                    ctx.fillStyle = g;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, r * 3.4, 0, Math.PI * 2);
                    ctx.fill();
                }
            });
            // ripples (the waves)
            ripples = ripples.filter((rp) => {
                rp.r += 0.9;
                rp.a *= 0.965;
                if (rp.a < 0.02)
                    return false;
                ctx.strokeStyle = rp.warm ? `rgba(${ORANGE},${rp.a})` : `rgba(${SAPPHIRE},${rp.a})`;
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
                ctx.stroke();
                return true;
            });
            // the person stands in front of the orbit: erase rings, nodes, ripples and rain where she is
            if (maskImg) {
                const pr = portraitRect();
                ctx.globalCompositeOperation = "destination-out";
                ctx.drawImage(maskImg, pr.x, pr.y, pr.s, pr.s);
                ctx.globalCompositeOperation = "source-over";
            }
            // streams of light flowing into the head
            streams = streams.filter((s) => {
                s.t += s.speed;
                if (s.t >= 1)
                    return false;
                const e = s.t;
                const x = (1 - e) * (1 - e) * s.sx + 2 * (1 - e) * e * s.cx + e * e * tx;
                const y = (1 - e) * (1 - e) * s.sy + 2 * (1 - e) * e * s.cy + e * e * ty;
                s.trail.push({ x, y });
                if (s.trail.length > 14)
                    s.trail.shift();
                const alpha = Math.min(1, s.t * 5) * (1 - s.t) * 0.85; // fade in, then dissolve into the head
                const col = s.warm ? ORANGE : SAPPHIRE;
                if (s.trail.length > 2) {
                    ctx.beginPath();
                    ctx.moveTo(s.trail[0].x, s.trail[0].y);
                    for (let i = 1; i < s.trail.length; i++)
                        ctx.lineTo(s.trail[i].x, s.trail[i].y);
                    ctx.strokeStyle = `rgba(${col},${alpha * 0.55})`;
                    ctx.lineWidth = 1.1;
                    ctx.lineCap = "round";
                    ctx.stroke();
                }
                ctx.fillStyle = `rgba(${col},${alpha})`;
                ctx.beginPath();
                ctx.arc(x, y, 1.6, 0, Math.PI * 2);
                ctx.fill();
                return true;
            });
            // matrix code: born in the open brain, swept out along a curve onto a ring, then carried round it
            if (code) {
                if (!reduce && glyphs.length < (dark ? 90 : 42) && Math.random() < (dark ? 0.45 : 0.2)) {
                    const ring = (Math.random() * RINGS.length) | 0;
                    const a = Math.random() * Math.PI * 2;
                    const e = ringPoint(ring, a);
                    const sx = tx + (Math.random() - 0.5) * bw * 0.16;
                    const sy = ty + (Math.random() - 0.5) * bh * 0.08;
                    const mx = (sx + e.x) / 2;
                    const my = (sy + e.y) / 2;
                    const bend = (Math.random() * 2 - 1) * 0.3;
                    glyphs.push({ ring, a, sx, sy, cx: mx - (e.y - sy) * bend, cy: my + (e.x - sx) * bend - bh * 0.05, t: 0, launch: 0.0055 + Math.random() * 0.0035, life: 220 + Math.random() * 160, age: 0, chars: [pick(), pick(), pick(), pick(), pick()], warm: Math.random() < 0.07, trail: [] });
                }
                ctx.font = `600 ${Math.max(9, Math.min(12, bw / 44))}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                glyphs = glyphs.filter((g) => {
                    let x;
                    let y;
                    let front = 1;
                    if (g.t < 1) {
                        g.t = Math.min(1, g.t + g.launch);
                        const e = ringPoint(g.ring, g.a);
                        const k = g.t;
                        x = (1 - k) * (1 - k) * g.sx + 2 * (1 - k) * k * g.cx + k * k * e.x;
                        y = (1 - k) * (1 - k) * g.sy + 2 * (1 - k) * k * g.cy + k * k * e.y;
                    }
                    else {
                        g.age += 1;
                        if (g.age > g.life) {
                            // deployed: the code lands in the nearest client system on its ring, which pulses green
                            const p = ringPoint(g.ring, g.a);
                            let best = 0;
                            let bd = Infinity;
                            for (let n = 0; n < RINGS[g.ring].nodes; n++) {
                                const q = ringPoint(g.ring, nodeAngle(g.ring, n));
                                const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
                                if (d < bd) {
                                    bd = d;
                                    best = n;
                                }
                            }
                            hits[`${g.ring}-${best}`] = t;
                            return false;
                        }
                        g.a += RINGS[g.ring].speed * 1.25;
                        const p = ringPoint(g.ring, g.a);
                        x = p.x;
                        y = p.y;
                        front = (p.z + 1) / 2;
                    }
                    if (Math.random() < 0.04)
                        g.chars[(Math.random() * g.chars.length) | 0] = pick(); // matrix flicker
                    g.trail.unshift({ x, y });
                    if (g.trail.length > 33)
                        g.trail.pop();
                    // keep the face clear: code fades away where it crosses the face (right of the orbit centre)
                    // measured in portrait coordinates, so it also holds on phones where the portrait is cropped
                    const pr = portraitRect();
                    const fx = ((x - pr.x) / pr.s - (orbit.x + 0.24)) / 0.13;
                    const fy = ((y - pr.y) / pr.s - orbit.y) / 0.22;
                    const face = Math.min(1, Math.max(0.06, Math.sqrt(fx * fx + fy * fy) - 0.35));
                    const fade = Math.min(1, g.t * 4) * (g.t < 1 ? 1 : 1 - g.age / g.life) * (0.35 + front * 0.65) * face;
                    // Matrix green (client): deep green head character, brighter green trail; readable on the light canvas
                    const col = dark ? "34,197,94" : "22,163,74";
                    // a short column of characters strung along the path behind the head glyph (every 8th frame apart)
                    for (let k = 0; k < 5; k++) {
                        const q = g.trail[k * 8];
                        if (!q)
                            break;
                        ctx.fillStyle = `rgba(${k === 0 ? (dark ? "187,247,208" : "21,128,61") : col},${(fade * (k === 0 ? 0.95 : 0.6 - k * 0.1)).toFixed(3)})`;
                        ctx.fillText(g.chars[k], q.x, q.y);
                    }
                    return true;
                });
            }
            tilt.x += (tilt.tx - tilt.x) * 0.06;
            tilt.y += (tilt.ty - tilt.y) * 0.06;
            box.style.setProperty("--mx", tilt.x.toFixed(3));
            box.style.setProperty("--my", tilt.y.toFixed(3));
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
        const host = box.parentElement ?? box;
        const onMove = (e) => {
            const r = cv.getBoundingClientRect();
            tilt.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
            tilt.ty = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
        };
        const onLeave = () => {
            tilt.tx = 0;
            tilt.ty = 0;
        };
        size();
        if (reduce) {
            t = 200;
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
    }, [orbit.x, orbit.y, orbit.r, target.x, target.y, code, dark, mask]);
    return <canvas ref={ref} aria-hidden className={className}/>;
}
