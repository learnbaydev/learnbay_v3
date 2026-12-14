"use client";
import { useEffect, useRef } from "react";
import { ORBIT_BLEED } from "@/v3/components/v9/orbit-inflow";
const GLOBE = "165,200,255";
const GREEN = "34,197,94";
const GREEN_HEAD = "187,247,208";
const CODE_CHARS = "01{}()<>[]/=;:+*#$&|_λΣ01ABCDEF0123456789".split("");
/** icosphere: vertices on the unit sphere and its edges, subdivided `level` times */
function icosphere(level) {
    const t = (1 + Math.sqrt(5)) / 2;
    let verts = [
        [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0], [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t], [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
    ].map((v) => norm(v));
    let faces = [
        [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11], [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
        [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9], [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
    ];
    for (let l = 0; l < level; l++) {
        const cache = new Map();
        const mid = (a, b) => {
            const k = a < b ? `${a}-${b}` : `${b}-${a}`;
            const hit = cache.get(k);
            if (hit != null)
                return hit;
            const va = verts[a];
            const vb = verts[b];
            verts.push(norm([(va[0] + vb[0]) / 2, (va[1] + vb[1]) / 2, (va[2] + vb[2]) / 2]));
            cache.set(k, verts.length - 1);
            return verts.length - 1;
        };
        const next = [];
        for (const [a, b, c] of faces) {
            const ab = mid(a, b);
            const bc = mid(b, c);
            const ca = mid(c, a);
            next.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
        }
        faces = next;
        verts = [...verts];
    }
    const edges = new Set();
    for (const [a, b, c] of faces)
        for (const [p, q] of [[a, b], [b, c], [c, a]])
            edges.add(p < q ? `${p}-${q}` : `${q}-${p}`);
    return { verts, edges: [...edges].map((e) => e.split("-").map(Number)) };
}
function norm(v) {
    const l = Math.hypot(v[0], v[1], v[2]);
    return [v[0] / l, v[1] / l, v[2] / l];
}
function rng(seed) {
    let s = seed;
    return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
}
export function GeoCore({ center, r, outer: outerMax = 1.7, face = { x: 0.84, y: 0.42, rx: 0.12, ry: 0.2 }, mask, className }) {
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
        const lite = !fine || window.innerWidth < 1024;
        const step = lite ? 2 : 1; // lite draws every other display frame and moves twice as far per frame
        const R = rng(11);
        const pick = () => CODE_CHARS[(Math.random() * CODE_CHARS.length) | 0];
        // geometry
        const fine2 = icosphere(2); // fine mesh
        const seams = icosphere(1); // brighter panel seams
        const dust = Array.from({ length: lite ? 220 : 420 }, () => norm([R() * 2 - 1, R() * 2 - 1, R() * 2 - 1]));
        // outer polyhedron: irregular vertices around the globe, each wired to its nearest neighbours
        const outer = Array.from({ length: 10 }, (_, i) => {
            const y = 1 - (i + 0.5) * (2 / 10);
            const rad = Math.sqrt(1 - y * y);
            const th = i * 2.399963 + R() * 0.6;
            const k = outerMax - 0.32 + R() * 0.32;
            return [Math.cos(th) * rad * k, y * k * 0.92, Math.sin(th) * rad * k];
        });
        const outerEdges = [];
        outer.forEach((a, i) => {
            outer
                .map((b, j) => ({ j, d: Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) }))
                .filter((o) => o.j !== i)
                .sort((p, q) => p.d - q.d)
                .slice(0, 3)
                .forEach(({ j }) => {
                if (!outerEdges.some(([p, q]) => (p === i && q === j) || (p === j && q === i)))
                    outerEdges.push([i, j]);
            });
        });
        // spokes: each outer vertex to its nearest seam vertex on the globe (the code runs along these)
        const spokes = outer.map((o) => {
            let best = 0;
            let bd = Infinity;
            seams.verts.forEach((v, k) => {
                const d = Math.hypot(o[0] - v[0], o[1] - v[1], o[2] - v[2]);
                if (d < bd) {
                    bd = d;
                    best = k;
                }
            });
            return best;
        });
        // code riding the globe surface
        const surface = Array.from({ length: lite ? 32 : 46 }, () => ({ p: norm([R() * 2 - 1, R() * 2 - 1, R() * 2 - 1]), ch: pick() }));
        let w = 0;
        let h = 0;
        let bw = 0;
        let bh = 0;
        let px = 0;
        let py = 0;
        let raf = 0;
        let running = false;
        let t = 0;
        const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
        const cam = { ry: 0, rx: 0.32 };
        const hits = outer.map(() => -999);
        let trains = [];
        const rainCols = lite ? 18 : 30;
        const rain = Array.from({ length: rainCols }, (_, i) => ({ col: i, y: Math.random(), sp: 0.0012 + Math.random() * 0.0016, chars: Array.from({ length: lite ? 9 : 12 }, () => pick()) }));
        let maskImg = null;
        if (mask) {
            const im = new Image();
            im.src = mask;
            im.onload = () => (maskImg = im);
        }
        const size = () => {
            const b = cv.getBoundingClientRect();
            const dpr = lite ? 1 : Math.min(2, window.devicePixelRatio || 1);
            w = b.width;
            h = b.height;
            cv.width = Math.round(w * dpr);
            cv.height = Math.round(h * dpr);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            bw = w / (1 + 2 * ORBIT_BLEED);
            bh = h / (1 + 2 * ORBIT_BLEED);
            px = bw * ORBIT_BLEED;
            py = bh * ORBIT_BLEED;
        };
        const portraitRect = () => {
            if (Math.abs(bw - bh) < 2)
                return { x: px, y: py, s: bw };
            const sz = Math.max(bw, bh);
            return { x: px + (bw - sz) * 0.55, y: py + (bh - sz) * 0.22, s: sz };
        };
        // project a unit-space point: rotate (Y then X), mild perspective, centred on the brain
        const project = ([x, y, z]) => {
            const cy = Math.cos(cam.ry);
            const sy = Math.sin(cam.ry);
            const x1 = x * cy - z * sy;
            const z1 = x * sy + z * cy;
            const cx = Math.cos(cam.rx);
            const sx = Math.sin(cam.rx);
            const y2 = y * cx - z1 * sx;
            const z2 = y * sx + z1 * cx;
            const pr = portraitRect();
            const k = r * pr.s * (4 / (4 + z2));
            return { x: pr.x + center.x * pr.s + x1 * k, y: pr.y + center.y * pr.s + y2 * k, z: z2 };
        };
        const depth = (z) => Math.max(0.12, Math.min(1, 0.6 - z * 0.45)); // front (negative z) brighter
        const frame = () => {
            t += step;
            tilt.x += (tilt.tx - tilt.x) * 0.06 * step;
            tilt.y += (tilt.ty - tilt.y) * 0.06 * step;
            cam.ry = t * 0.0022 + tilt.x * 0.35;
            cam.rx = 0.32 + tilt.y * 0.12;
            ctx.clearRect(0, 0, w, h);
            const fs = Math.max(9, Math.min(12, bw / 46));
            ctx.font = `600 ${fs}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            // 1) matrix rain far behind
            for (const c of rain) {
                if (!reduce)
                    c.y += c.sp * step;
                if (c.y > 1.25)
                    c.y = -0.1;
                if (Math.random() < 0.03 * step)
                    c.chars[(Math.random() * c.chars.length) | 0] = pick();
                const x = px + ((c.col + 0.5) / rain.length) * bw;
                for (let k = 0; k < c.chars.length; k++) {
                    const y = py + c.y * bh - k * fs * 1.25;
                    if (y < py - fs || y > py + bh)
                        continue;
                    const a = (k === 0 ? 0.3 : 0.15 * (1 - k / c.chars.length)) * (1 - Math.abs(x - (px + bw * 0.5)) / (bw * 0.75));
                    ctx.fillStyle = `rgba(${k === 0 ? GREEN_HEAD : GREEN},${Math.max(0, a).toFixed(3)})`;
                    ctx.fillText(c.chars[k], x, y);
                }
            }
            // She is the centre: the globe is drawn in two passes around her. BACK (the far half, z > 0) goes
            // first and is then erased by her silhouette, so it passes behind her; FRONT (the near half) is
            // drawn after, lighter, and fades out over her face.
            const pr = portraitRect();
            const c0 = project([0, 0, 0]);
            const rad = r * pr.s;
            const fv = fine2.verts.map(project);
            const sv = seams.verts.map((v) => project([v[0] * 1.01, v[1] * 1.01, v[2] * 1.01]));
            const ov = outer.map(project);
            const faceFade = (x, y) => {
                const fx = ((x - pr.x) / pr.s - face.x) / face.rx;
                const fy = ((y - pr.y) / pr.s - face.y) / face.ry;
                return Math.min(1, Math.max(0, Math.sqrt(fx * fx + fy * fy) - 0.55) * 1.6);
            };
            const pass = (front) => {
                const inPass = (z) => (front ? z <= 0 : z > 0);
                const k = front ? 0.62 : 1; // the near half is lighter, so she reads through it
                const fa = (x, y) => (front ? faceFade(x, y) : 1);
                // segments are queued by colour/alpha (alpha rounded to 1/40) and stroked as one path per group
                const queue = new Map();
                const seg = (p, q, col, alpha) => {
                    const z = (p.z + q.z) / 2;
                    if (!inPass(z))
                        return;
                    const f = fa((p.x + q.x) / 2, (p.y + q.y) / 2);
                    if (f <= 0.01)
                        return;
                    const a = Math.round(alpha * depth(z) * k * f * 40);
                    if (a <= 0)
                        return;
                    const key = `${col}|${a}`;
                    let list = queue.get(key);
                    if (!list)
                        queue.set(key, (list = []));
                    list.push(p.x, p.y, q.x, q.y);
                };
                const flush = (lw) => {
                    ctx.lineWidth = lw;
                    for (const [key, list] of queue) {
                        const [col, a] = key.split("|");
                        ctx.strokeStyle = `rgba(${col},${(Number(a) / 40).toFixed(3)})`;
                        ctx.beginPath();
                        for (let n = 0; n < list.length; n += 4) {
                            ctx.moveTo(list[n], list[n + 1]);
                            ctx.lineTo(list[n + 2], list[n + 3]);
                        }
                        ctx.stroke();
                    }
                    queue.clear();
                };
                if (!front) {
                    // soft inner light and the lit rim belong to the globe as a whole: behind her
                    const core = ctx.createRadialGradient(c0.x + rad * 0.2, c0.y + rad * 0.25, 0, c0.x, c0.y, rad * 1.05);
                    core.addColorStop(0, "rgba(120,160,255,0.14)");
                    core.addColorStop(0.7, "rgba(90,130,255,0.06)");
                    core.addColorStop(1, "rgba(90,130,255,0)");
                    ctx.fillStyle = core;
                    ctx.beginPath();
                    ctx.arc(c0.x, c0.y, rad * 1.05, 0, Math.PI * 2);
                    ctx.fill();
                    const rimG = ctx.createLinearGradient(c0.x - rad, c0.y - rad, c0.x + rad, c0.y + rad);
                    rimG.addColorStop(0, "rgba(165,200,255,0.05)");
                    rimG.addColorStop(0.65, "rgba(165,200,255,0.35)");
                    rimG.addColorStop(1, "rgba(220,235,255,0.95)");
                    ctx.strokeStyle = rimG;
                    ctx.lineWidth = 2;
                    ctx.shadowColor = "rgba(150,190,255,0.8)";
                    ctx.shadowBlur = 14;
                    ctx.beginPath();
                    ctx.arc(c0.x, c0.y, rad, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.shadowBlur = 0;
                }
                for (const [a, b] of fine2.edges)
                    seg(fv[a], fv[b], GLOBE, 0.22);
                flush(0.6);
                for (const [a, b] of seams.edges)
                    seg(sv[a], sv[b], GLOBE, 0.75);
                flush(1.4);
                for (const d of dust) {
                    const p = project(d);
                    if (!inPass(p.z))
                        continue;
                    const f = fa(p.x, p.y);
                    ctx.fillStyle = `rgba(${GLOBE},${(0.35 * depth(p.z) * k * f).toFixed(3)})`;
                    ctx.fillRect(p.x, p.y, 1.2, 1.2);
                }
                // code riding the globe surface
                for (const sc of surface) {
                    if (front && Math.random() < 0.02 * step)
                        sc.ch = pick();
                    const p = project([sc.p[0] * 1.02, sc.p[1] * 1.02, sc.p[2] * 1.02]);
                    if (!inPass(p.z))
                        continue;
                    const f = fa(p.x, p.y);
                    const al = (front ? 0.9 * depth(p.z) : 0.35) * f;
                    if (al <= 0.01)
                        continue;
                    ctx.fillStyle = `rgba(${p.z < -0.4 ? GREEN_HEAD : GREEN},${al.toFixed(3)})`;
                    ctx.fillText(sc.ch, p.x, p.y);
                }
                // outer polyhedron and spokes
                for (const [a, b] of outerEdges)
                    seg(ov[a], ov[b], GLOBE, 0.42);
                flush(1);
                ctx.setLineDash([2, 4]);
                ov.forEach((o, i) => seg(sv[spokes[i]], o, GLOBE, 0.24));
                flush(1);
                ctx.setLineDash([]);
                // trains of code out along the spokes (drawn with their vertex's pass)
                for (const tr of trains) {
                    const o = ov[tr.spoke];
                    if (!inPass(o.z))
                        continue;
                    const st = sv[spokes[tr.spoke]];
                    for (let q = 0; q < 5; q++) {
                        const u = tr.t - q * 0.05;
                        if (u < 0)
                            break;
                        const x = st.x + (o.x - st.x) * u;
                        const y = st.y + (o.y - st.y) * u;
                        const f = fa(x, y);
                        if (f <= 0.01)
                            continue;
                        ctx.fillStyle = `rgba(${q === 0 ? GREEN_HEAD : GREEN},${((q === 0 ? 0.95 : 0.65 - q * 0.12) * f).toFixed(3)})`;
                        ctx.fillText(tr.chars[q], x, y);
                    }
                }
                // vertices (client systems): flash green when code lands
                ov.forEach((o, i) => {
                    if (!inPass(o.z))
                        return;
                    const f = fa(o.x, o.y);
                    if (f <= 0.01)
                        return;
                    const since = t - hits[i];
                    const lit = since >= 0 && since < 80 ? 1 - since / 80 : 0;
                    const rr = 2.2 + lit * 2;
                    const g = ctx.createRadialGradient(o.x, o.y, 0, o.x, o.y, rr * 5);
                    g.addColorStop(0, lit > 0 ? `rgba(${GREEN_HEAD},${0.9 * f})` : `rgba(255,255,255,${0.95 * f})`);
                    g.addColorStop(0.35, lit > 0 ? `rgba(${GREEN},${(0.5 * lit + 0.2) * f})` : `rgba(${GLOBE},${0.35 * f})`);
                    g.addColorStop(1, "rgba(165,200,255,0)");
                    ctx.fillStyle = g;
                    ctx.beginPath();
                    ctx.arc(o.x, o.y, rr * 5, 0, Math.PI * 2);
                    ctx.fill();
                    if (lit > 0) {
                        ctx.strokeStyle = `rgba(${GREEN},${(0.6 * lit * f).toFixed(3)})`;
                        ctx.beginPath();
                        ctx.arc(o.x, o.y, 6 + (1 - lit) * 18, 0, Math.PI * 2);
                        ctx.stroke();
                    }
                });
            };
            // advance the code trains once per frame
            if (!reduce && trains.length < (lite ? 10 : 16) && Math.random() < 0.07 * step) {
                trains.push({ spoke: (Math.random() * outer.length) | 0, t: 0, sp: 0.004 + Math.random() * 0.003, chars: Array.from({ length: 5 }, () => pick()) });
            }
            trains = trains.filter((tr) => {
                tr.t += tr.sp * step;
                if (Math.random() < 0.04 * step)
                    tr.chars[(Math.random() * 5) | 0] = pick();
                if (tr.t >= 1) {
                    hits[tr.spoke] = t;
                    return false;
                }
                return true;
            });
            pass(false);
            if (maskImg) {
                ctx.globalCompositeOperation = "destination-out";
                ctx.drawImage(maskImg, pr.x, pr.y, pr.s, pr.s);
                ctx.globalCompositeOperation = "source-over";
            }
            pass(true);
            box.style.setProperty("--mx", tilt.x.toFixed(3));
            box.style.setProperty("--my", tilt.y.toFixed(3));
        };
        let last = 0;
        const loop = (now) => {
            if (!running)
                return;
            // lite: about 30 draws a second (each moves `step` frames' worth, so the speed is unchanged)
            if (!lite || now - last >= 30) {
                last = now;
                frame();
            }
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
            const b = cv.getBoundingClientRect();
            tilt.tx = Math.max(-1, Math.min(1, ((e.clientX - b.left) / b.width) * 2 - 1));
            tilt.ty = Math.max(-1, Math.min(1, ((e.clientY - b.top) / b.height) * 2 - 1));
        };
        const onLeave = () => {
            tilt.tx = 0;
            tilt.ty = 0;
        };
        size();
        t = 120;
        frame();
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
    }, [center.x, center.y, r, outerMax, face.x, face.y, face.rx, face.ry, mask]);
    return <canvas ref={ref} aria-hidden className={className}/>;
}
