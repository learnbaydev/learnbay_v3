"use client";

import { useEffect, useRef } from "react";

const VERTEX = "attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}";
/** what a wide screen draws: about 900 x 600 */
const PIXELS = 540_000;

function program(gl, fragment) {
    const p = gl.createProgram();
    for (const [type, source] of [
        [gl.VERTEX_SHADER, VERTEX],
        [gl.FRAGMENT_SHADER, fragment],
    ]) {
        const s = gl.createShader(type);
        if (!s)
            return null;
        gl.shaderSource(s, source);
        gl.compileShader(s);
        gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null;
}

/** where the breadcrumb, the words and the logos' label sit on the hero: x, y of the centre, half width, half height, with
    a little room above and below */
function wordBoxes(hero, canvas) {
    const box = canvas.getBoundingClientRect();
    const around = (els) => {
        const r = els.map((e) => e.getBoundingClientRect()).filter((b) => b.width);
        if (!r.length || !box.width || !box.height)
            return [0.5, -9, 0, 0];
        const left = Math.min(...r.map((b) => b.left)) - box.left;
        const right = Math.max(...r.map((b) => b.right)) - box.left;
        const top = Math.min(...r.map((b) => b.top)) - box.top - 12;
        const bottom = Math.max(...r.map((b) => b.bottom)) - box.top + 12;
        return [(left + right) / 2 / box.width, (top + bottom) / 2 / box.height, (right - left) / 2 / box.width, (bottom - top) / 2 / box.height];
    };
    const first = [...(hero.querySelector(".gv2-first")?.children ?? [])];
    return new Float32Array([
        ...around([...hero.querySelectorAll("nav li")]),
        // the name
        ...around(first.filter((e) => e.tagName === "H1").flatMap((h) => (h.children.length ? [...h.children] : [h]))),
        // everything under it
        ...around(first.filter((e) => e.tagName !== "H1")),
    ]);
}

export function HeroShader({ fragment, uniforms }) {
    const ref = useRef(null);

    useEffect(() => {
        const canvas = ref.current;
        const hero = canvas?.closest("#top");
        // a device that could only draw this on its processor keeps the CSS gradient
        const gl = canvas?.getContext("webgl", { antialias: false, depth: false, alpha: false, failIfMajorPerformanceCaveat: true });
        if (!canvas || !hero || !gl)
            return;

        let at = null;
        /** also run again when a phone that dropped the drawing in the background gives it back */
        const setUp = () => {
            const prog = program(gl, fragment);
            if (!prog)
                return false;
            gl.useProgram(prog);
            gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
            gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
            const a = gl.getAttribLocation(prog, "a");
            gl.enableVertexAttribArray(a);
            gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
            const u = (name) => gl.getUniformLocation(prog, name);
            for (const [name, v] of Object.entries(uniforms))
                gl[`uniform${v.length}fv`](u(name), v);
            at = { uRes: u("uRes"), uTime: u("uTime"), uCam: u("uCam"), uWords: u("uWords"), uSoft: u("uSoft"), uSmall: u("uSmall") };
            gl.viewport(0, 0, canvas.width, canvas.height);
            return true;
        };
        if (!setUp())
            return;

        const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const touch = window.matchMedia("(pointer: coarse)").matches;
        let quality = 1;
        let time = 20;
        let last = 0;
        let raf = 0;
        // pace: the average frame of the last half second, and the one before the quality was last lowered
        let frames = 0;
        let spent = 0;
        let before = 0;
        let settled = false;
        let words = wordBoxes(hero, canvas);
        // the camera's lean from the finger and the scroll, easing to its target
        const lean = { x: 0, y: 0, tx: 0, ty: 0 };

        const draw = () => {
            const w = canvas.clientWidth;
            const h = canvas.clientHeight;
            if (!w || !h || !at || gl.isContextLost())
                return;
            const scale = Math.min(Math.min(window.devicePixelRatio, 2) * 0.9, 900 / w, Math.sqrt(PIXELS / (w * h))) * quality;
            const width = Math.round(w * scale);
            const height = Math.round(h * scale);
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
                gl.viewport(0, 0, width, height);
            }
            gl.uniform2f(at.uRes, width, height);
            gl.uniform1f(at.uTime, time);
            gl.uniform4fv(at.uWords, words);
            gl.uniform1f(at.uSoft, (w < h ? Math.min(230, Math.max(56, w * 0.3 - 56)) : 90) / h);
            // under 1024px, or upright: the words fill the width
            gl.uniform1f(at.uSmall, w < h || w < 1000 ? 1 : 0);
            // FDE's cursor camera (fde-v4/hero-camera.tsx)
            const cam = (name) => Number(hero.style.getPropertyValue(name)) || 0;
            gl.uniform2f(at.uCam, cam("--cam-x") + lean.x, cam("--cam-y") + lean.y);
            gl.drawArrays(gl.TRIANGLES, 0, 3);
        };
        const frame = (now) => {
            raf = requestAnimationFrame(frame);
            const gap = now - last;
            if (gap < 15)
                return;
            // a pause (another tab, the hero off screen) does not make the light jump
            const dt = last ? Math.min(0.1, gap / 1000) : 0;
            last = now;
            time += dt;
            const ease = 1 - Math.exp(-dt / 0.22);
            lean.x += (lean.tx - lean.x) * ease;
            lean.y += (lean.ty - lean.y) * ease;
            if (dt && gap < 200 && !settled) {
                frames += 1;
                spent += gap;
                if (spent > 600) {
                    const average = spent / frames;
                    frames = spent = 0;
                    if (before && average > before * 0.85 && average < 40) {
                        // fewer pixels did not help: the browser itself keeps this pace, so the sharpness comes back
                        quality = 1;
                        settled = true;
                    }
                    else if (average > 26 && quality > 0.4) {
                        before = average;
                        quality *= 0.75;
                    }
                    else
                        before = 0;
                }
            }
            draw();
        };

        /** the name and points rise in, and the fonts arrive, after the first frame */
        const measure = () => {
            words = wordBoxes(hero, canvas);
            draw();
        };
        const later = [400, 1300].map((ms) => window.setTimeout(measure, ms));

        const onScroll = () => {
            lean.ty = Math.min(1, window.scrollY / Math.max(1, hero.offsetHeight)) * 1.4;
        };
        const onTouch = (e) => {
            const f = e.touches[0];
            lean.tx = f ? ((f.clientX / window.innerWidth) * 2 - 1) * 0.9 : 0;
        };
        if (touch && !still) {
            window.addEventListener("scroll", onScroll, { passive: true });
            for (const t of ["touchstart", "touchmove", "touchend", "touchcancel"])
                window.addEventListener(t, onTouch, { passive: true });
        }

        let onScreen = true;
        const start = () => {
            if (still || raf || !onScreen)
                return;
            last = 0;
            raf = requestAnimationFrame(frame);
        };
        const stop = () => {
            cancelAnimationFrame(raf);
            raf = 0;
        };
        const onLost = (e) => {
            // says we will take it back
            e.preventDefault();
            stop();
            delete canvas.dataset.on;
        };
        const onRestored = () => {
            if (!setUp())
                return;
            draw();
            canvas.dataset.on = "";
            start();
        };
        const ro = new ResizeObserver(measure);
        const io = new IntersectionObserver(([e]) => {
            onScreen = e.isIntersecting;
            if (onScreen)
                start();
            else
                stop();
        });
        draw();
        canvas.dataset.on = "";
        ro.observe(canvas);
        io.observe(hero);
        canvas.addEventListener("webglcontextlost", onLost);
        canvas.addEventListener("webglcontextrestored", onRestored);
        return () => {
            stop();
            later.forEach(clearTimeout);
            io.disconnect();
            ro.disconnect();
            window.removeEventListener("scroll", onScroll);
            for (const t of ["touchstart", "touchmove", "touchend", "touchcancel"])
                window.removeEventListener(t, onTouch);
            canvas.removeEventListener("webglcontextlost", onLost);
            canvas.removeEventListener("webglcontextrestored", onRestored);
        };
    }, [fragment, uniforms]);

    return (<span aria-hidden className="cv2-day">
      <canvas ref={ref}/>
    </span>);
}
