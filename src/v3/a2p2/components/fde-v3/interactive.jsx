"use client";
import { Children, useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { motion, MotionConfig, useMotionValueEvent, useScroll, useSpring, useTransform } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play, Plus, X } from "@/v3/a2p2/components/icons";
import { cn } from "@/v3/lib/utils";
/**
 * FDE V3 interactive pieces, written to behave like the reference page's components (client, 7 Dec 2026):
 * Reveal (copy fades up as it enters), Gallery (horizontal cards with paddle arrows), TabFade (a glass tab bar with
 * a sliding indicator that cross-fades panels), ChipViewer (a stage whose "+" chips open a card and swap the scene)
 * and Highlights (auto-advancing full-width cards with a dot nav that fills, and play/pause).
 */
const EASE = [0.25, 0.1, 0.25, 1];
export function Reveal({ children, className, delay = 0, as = "div" }) {
    const C = as === "li" ? motion.li : as === "header" ? motion.header : motion.div;
    return (<MotionConfig reducedMotion="user">
      <C className={className} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "0px 0px -12% 0px" }} transition={{ duration: 0.9, ease: EASE, delay }}>
        {children}
      </C>
    </MotionConfig>);
}
/* ------------------------------------------------------------------ */
/* Gallery: cards in a row, first card on the content edge, paddles     */
/* ------------------------------------------------------------------ */
export function Gallery({ children, label, className, itemClassName }) {
    const ref = useRef(null);
    const [edge, setEdge] = useState({ start: true, end: false });
    const update = useCallback(() => {
        const el = ref.current;
        if (!el)
            return;
        setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8 });
    }, []);
    useEffect(() => {
        update();
        const el = ref.current;
        if (!el)
            return;
        el.addEventListener("scroll", update, { passive: true });
        window.addEventListener("resize", update);
        return () => {
            el.removeEventListener("scroll", update);
            window.removeEventListener("resize", update);
        };
    }, [update]);
    const page = (dir) => {
        const el = ref.current;
        if (!el)
            return;
        const first = el.querySelector(":scope > li");
        const step = first ? first.offsetWidth + 20 : el.clientWidth * 0.8;
        el.scrollBy({ left: dir * step, behavior: "smooth" });
    };
    return (<div className={className}>
      <ul ref={ref} aria-label={label} className="fv3-scroller flex snap-x snap-mandatory gap-5 overflow-x-auto px-[max(calc((100%-var(--fv3-wide))/2),1rem)] pb-2 [scroll-padding-inline:max(calc((100%-var(--fv3-wide))/2),1rem)]">
        {Children.map(children, (c) => (<li className={cn("shrink-0 snap-start", itemClassName)}>{c}</li>))}
      </ul>
      <div className="fv3-wide mt-6 flex justify-end gap-4.5">
        <button type="button" className="fv3-round" aria-label="Previous" disabled={edge.start} onClick={() => page(-1)}>
          <ChevronLeft aria-hidden strokeWidth={2.4} className="size-4"/>
        </button>
        <button type="button" className="fv3-round" aria-label="Next" disabled={edge.end} onClick={() => page(1)}>
          <ChevronRight aria-hidden strokeWidth={2.4} className="size-4"/>
        </button>
      </div>
    </div>);
}
/* ------------------------------------------------------------------ */
/* TabFade: panels cross-fade; a glass tab bar with a sliding indicator  */
/* ------------------------------------------------------------------ */
export function TabFade({ tabs, label, className, barClassName, tone = "dark", barTop }) {
    const [on, setOn] = useState(0);
    const id = useId();
    const bar = useRef(null);
    const [ind, setInd] = useState({ left: 0, width: 0 });
    useLayoutEffect(() => {
        const measure = () => {
            const b = bar.current?.querySelector(`[data-i="${on}"]`);
            if (b)
                setInd({ left: b.offsetLeft, width: b.offsetWidth });
        };
        measure();
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, [on]);
    const key = (e, i) => {
        const n = e.key === "ArrowRight" ? (i + 1) % tabs.length : e.key === "ArrowLeft" ? (i - 1 + tabs.length) % tabs.length : -1;
        if (n < 0)
            return;
        e.preventDefault();
        setOn(n);
        bar.current?.querySelector(`[data-i="${n}"]`)?.focus();
    };
    return (<div className={cn("flex flex-col", className)}>
      <div className={cn("grid", barTop && "order-last")}>
        {tabs.map((t, i) => (<div key={t.label} id={`${id}-p${i}`} role="tabpanel" aria-labelledby={`${id}-t${i}`} hidden={false} aria-hidden={i !== on} inert={(i !== on) ? "" : undefined} className={cn("[grid-area:1/1] transition-opacity duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)]", i === on ? "opacity-100" : "pointer-events-none opacity-0")}>
            {t.panel}
          </div>))}
      </div>
      <div className={cn("flex justify-start", barTop ? "mb-10" : "mt-10", barClassName)}>
        <div className="fv3-scroller max-w-full overflow-x-auto rounded-full">
          <div ref={bar} role="tablist" aria-label={label} className="fv3-platter relative flex w-max gap-0.5 rounded-full p-1">
            <span aria-hidden className={cn("absolute top-1 bottom-1 rounded-full transition-[left,width] duration-300 ease-out", tone === "dark" ? "bg-[#f5f5f7]" : "bg-[#1d1d1f]")} style={{ left: ind.left, width: ind.width }}/>
            {tabs.map((t, i) => (<button key={t.label} data-i={i} id={`${id}-t${i}`} type="button" role="tab" aria-selected={i === on} aria-controls={`${id}-p${i}`} tabIndex={i === on ? 0 : -1} onClick={() => setOn(i)} onKeyDown={(e) => key(e, i)} className={cn("relative z-10 min-h-9 rounded-full px-4 text-[0.875rem] whitespace-nowrap transition-colors duration-200", tone === "dark" ? (i === on ? "text-[#1d1d1f]" : "text-white/80 hover:text-white") : i === on ? "text-white" : "text-[#1d1d1f]/72 hover:text-[#1d1d1f]")}>
                {t.label}
              </button>))}
          </div>
        </div>
      </div>
    </div>);
}
/* ------------------------------------------------------------------ */
/* ChipViewer: a stage; "+" chips open a card and swap the scene         */
/* ------------------------------------------------------------------ */
export function ChipViewer({ items, className }) {
    const [on, setOn] = useState(null);
    const shown = on ?? 0;
    return (<div className={cn("relative", className)}>
      <div className="grid overflow-hidden rounded-[28px] bg-[#0b0b0c] ring-1 ring-white/8">
        {items.map((it, i) => (<div key={it.label} aria-hidden={i !== shown} className={cn("[grid-area:1/1] transition-opacity duration-700", i === shown ? "opacity-100" : "opacity-0")}>
            {it.scene}
          </div>))}
      </div>
      {/* chips: a column over the stage on large screens, a row under it on small ones */}
      <ul className="mt-5 flex flex-wrap gap-2.5 lg:absolute lg:top-1/2 lg:left-6 lg:mt-0 lg:w-[20rem] lg:-translate-y-1/2 lg:flex-col lg:items-start">
        {items.map((it, i) => {
            const open = on === i;
            return (<li key={it.label}>
              <button type="button" aria-expanded={open} onClick={() => setOn(open ? null : i)} className={cn("fv3-platter text-left transition-[border-radius,padding] duration-300", open ? "flex w-full max-w-[20rem] flex-col gap-2 rounded-[22px] p-5" : "inline-flex min-h-11 items-center gap-2.5 rounded-full py-1.5 pr-5 pl-1.5")}>
                {open ? (<>
                    <span className="flex items-start justify-between gap-4">
                      <span className="text-[1.0625rem] leading-snug font-semibold text-white">{it.title}</span>
                      <span aria-hidden className="fv3-round size-7 shrink-0">
                        <X strokeWidth={2.4} className="size-3.5"/>
                      </span>
                    </span>
                    <span className="text-[0.9375rem] leading-[1.45] text-white/75">{it.body}</span>
                  </>) : (<>
                    <span aria-hidden className="inline-flex size-8 items-center justify-center rounded-full bg-white text-[#1d1d1f]">
                      <Plus strokeWidth={2.6} className="size-4"/>
                    </span>
                    <span className="text-[1.0625rem] font-semibold text-white">{it.label}</span>
                  </>)}
              </button>
            </li>);
        })}
      </ul>
    </div>);
}
/* ------------------------------------------------------------------ */
/* Highlights: full-width cards that auto-advance; the active dot fills */
/* ------------------------------------------------------------------ */
const DWELL = 7000;
export function Highlights({ items }) {
    const track = useRef(null);
    const [on, setOn] = useState(0);
    const [playing, setPlaying] = useState(true);
    const [inView, setInView] = useState(false);
    const [tick, setTick] = useState(0); // restarts the dot's fill when a card is chosen
    const go = useCallback((i) => {
        const el = track.current;
        const card = el?.children[i];
        if (!el || !card)
            return;
        el.scrollTo({ left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2, behavior: "smooth" });
        setOn(i);
        setTick((t) => t + 1);
    }, []);
    // play only while on screen; reduced motion starts paused
    useEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            setPlaying(false);
        const el = track.current;
        if (!el)
            return;
        const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.4 });
        io.observe(el);
        return () => io.disconnect();
    }, []);
    useEffect(() => {
        if (!playing || !inView)
            return;
        const t = window.setTimeout(() => go((on + 1) % items.length), DWELL);
        return () => window.clearTimeout(t);
    }, [playing, inView, on, tick, go, items.length]);
    // keep the dot in step when the visitor swipes
    useEffect(() => {
        const el = track.current;
        if (!el)
            return;
        let raf = 0;
        const onScroll = () => {
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(() => {
                const mid = el.scrollLeft + el.clientWidth / 2;
                let best = 0;
                let dist = Infinity;
                Array.from(el.children).forEach((c, i) => {
                    const h = c;
                    const d = Math.abs(h.offsetLeft + h.offsetWidth / 2 - mid);
                    if (d < dist) {
                        dist = d;
                        best = i;
                    }
                });
                setOn((cur) => (cur === best ? cur : best));
            });
        };
        el.addEventListener("scroll", onScroll, { passive: true });
        return () => el.removeEventListener("scroll", onScroll);
    }, []);
    const finished = !playing && on === items.length - 1;
    return (<div>
      <ul ref={track} aria-label="Program highlights" className="fv3-scroller flex snap-x snap-mandatory gap-5 overflow-x-auto px-[max(calc((100%-var(--fv3-wide))/2),1rem)]">
        {items.map((it, i) => (<li key={it.lead} aria-roledescription="slide" aria-label={`${i + 1} of ${items.length}`} className="relative aspect-[4/5] w-[var(--fv3-wide)] shrink-0 snap-center overflow-hidden rounded-[28px] bg-[#0b0b0c] sm:aspect-[1260/612] sm:min-h-[26rem]">
            <div aria-hidden className="absolute inset-0">
              {it.scene}
            </div>
            <p className="fv3-caption relative z-10 max-w-[26rem] p-7 sm:p-12">
              <span className="text-white">{it.lead}</span> {it.rest}
            </p>
          </li>))}
      </ul>
      <div className="mt-7 flex items-center justify-center gap-3.5">
        <div className="fv3-platter flex h-14 items-center gap-2.5 rounded-full px-6">
          {items.map((it, i) => (<button key={it.lead} type="button" aria-label={`Show highlight ${i + 1}: ${it.lead}`} aria-current={i === on || undefined} onClick={() => go(i)} className={cn("relative h-2 overflow-hidden rounded-full bg-white/36 transition-[width] duration-500", i === on ? "w-12" : "w-2 hover:bg-white/60")}>
              {i === on ? (<span key={`${on}-${tick}-${playing && inView}`} aria-hidden className="absolute inset-0 origin-left rounded-full bg-[#f5f5f7]" style={playing && inView ? { animation: `fv3-fill ${DWELL}ms linear forwards` } : { transform: "scaleX(1)" }}/>) : null}
            </button>))}
        </div>
        <button type="button" className="fv3-platter inline-flex size-14 items-center justify-center rounded-full text-white/85 hover:text-white" aria-label={playing ? "Pause highlights" : finished ? "Replay highlights" : "Play highlights"} onClick={() => {
            if (finished)
                go(0);
            setPlaying((p) => !p);
        }}>
          {playing ? <Pause aria-hidden strokeWidth={2.4} className="size-5"/> : <Play aria-hidden strokeWidth={2.4} className="size-5"/>}
        </button>
      </div>
    </div>);
}
/* ------------------------------------------------------------------ */
/* PixelField: the reference's "Strength in numbers" backdrop           */
/* ------------------------------------------------------------------ */
/**
 * A dim RGB sub-pixel matrix across the section with a small, bright patch of lit pixels. On a mouse the patch follows
 * the pointer on a fast, well-damped spring, with a slower, wider halo trailing behind it, so any movement lights the
 * matrix like a comet (client, 7 Dec 2026: "a bit small like the apple design, fast and smooth"). Without a pointer
 * (touch, or the mouse outside) the patch drifts across the section with the scroll. Pure CSS gradients and masks
 * driven by motion values; no canvas, no images. Decorative layers only, so aria-hidden.
 */
export function PixelField({ children, className, labelledBy }) {
    const ref = useRef(null);
    const size = useRef({ w: 1, h: 1 });
    const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
    // lead spot: fast and tight; trail: slower and wider, so a moving cursor leaves a glow behind
    const lx = useSpring(0, { stiffness: 520, damping: 42, mass: 0.6 });
    const ly = useSpring(0, { stiffness: 520, damping: 42, mass: 0.6 });
    const tx = useSpring(0, { stiffness: 90, damping: 22, mass: 1 });
    const ty = useSpring(0, { stiffness: 90, damping: 22, mass: 1 });
    const hover = useRef(false);
    const place = (x, y) => {
        lx.set(x);
        ly.set(y);
        tx.set(x);
        ty.set(y);
    };
    const fromScroll = (v) => {
        const { w, h } = size.current;
        return [w * (0.15 + 0.7 * v), h * (0.8 - 0.5 * v)];
    };
    useMotionValueEvent(scrollYProgress, "change", (v) => {
        if (hover.current)
            return;
        const [x, y] = fromScroll(v);
        place(x, y);
    });
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        const ro = new ResizeObserver(() => {
            size.current = { w: el.clientWidth || 1, h: el.clientHeight || 1 };
            if (!hover.current) {
                const [x, y] = fromScroll(scrollYProgress.get());
                lx.jump(x);
                ly.jump(y);
                tx.jump(x);
                ty.jump(y);
            }
        });
        ro.observe(el);
        return () => ro.disconnect();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const lit = useTransform([lx, ly, tx, ty], ([a, b, c, d]) => `radial-gradient(circle 9rem at ${a}px ${b}px, #000 0%, rgb(0 0 0 / 0.75) 40%, transparent 100%), radial-gradient(circle 17rem at ${c}px ${d}px, rgb(0 0 0 / 0.45) 0%, transparent 100%)`);
    const glow = useTransform([lx, ly, tx, ty], ([a, b, c, d]) => `radial-gradient(circle 7rem at ${a}px ${b}px, rgb(110 139 255 / 0.2), transparent 70%), radial-gradient(circle 18rem at ${c}px ${d}px, rgb(41 98 255 / 0.12), transparent 70%)`);
    return (<MotionConfig reducedMotion="user">
      <section ref={ref} aria-labelledby={labelledBy} className={cn("relative isolate overflow-hidden bg-black", className)} onPointerMove={(e) => {
            if (e.pointerType !== "mouse")
                return;
            const r = e.currentTarget.getBoundingClientRect();
            hover.current = true;
            place(e.clientX - r.left, e.clientY - r.top);
        }} onPointerLeave={() => {
            hover.current = false;
            const [x, y] = fromScroll(scrollYProgress.get());
            place(x, y);
        }}>
        <div aria-hidden className="fv3-pixels pointer-events-none absolute inset-0 -z-10 opacity-[0.2]"/>
        <motion.div aria-hidden className="fv3-pixels fv3-pixels--lit pointer-events-none absolute inset-0 -z-10 will-change-[mask-image]" style={{ maskImage: lit, WebkitMaskImage: lit }}/>
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 -z-10" style={{ backgroundImage: glow }}/>
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_75%_at_50%_50%,transparent_60%,#000_100%)]"/>
        {children}
      </section>
    </MotionConfig>);
}
/* ------------------------------------------------------------------ */
/* HeroSwap: program name fades out, the promise line fades in          */
/* ------------------------------------------------------------------ */
/**
 * Client, 7 Dec 2026: "when I scroll, the FDE program name will fade out and this section will come". Both lines sit
 * in one pinned frame under the sticky bars; the scroll through the frame cross-fades them (the reference's hero
 * copy hand-off). Scroll-linked only; both lines stay in the DOM for readers and search.
 */
/** one phrase of the promise line: rises in on its own stretch of scroll, then lifts away for the next (the last stays) */
function HeroPhrase({ q, i, n, text, className }) {
    const seg = 0.78 / n;
    const a = 0.22 + i * seg;
    const last = i === n - 1;
    const at = last ? [a, a + 0.06] : [a, a + 0.06, a + seg - 0.06, a + seg];
    const opacity = useTransform(q, at, last ? [0, 1] : [0, 1, 1, 0]);
    const y = useTransform(q, at, last ? [48, 0] : [48, 0, 0, -40]);
    return (<motion.span aria-hidden className={cn("col-start-1 row-start-1 block whitespace-nowrap", className)} style={{ opacity, y }}>
      {text}
    </motion.span>);
}
/** build mode: one phrase's words play in together once its scroll point is passed, then stay in their place in the
    line; scrolling back above that point takes them out again */
export function BuildPhrase({ on, delay = 0, text }) {
    return (<>
      {text.split(" ").map((w, j) => (<span key={j}>
          {/* each word is its own box so the line still wraps between words */}
          <motion.span className="inline-block" initial={false} animate={on ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: 28, filter: "blur(6px)" }} transition={{ duration: on ? 0.5 : 0.25, delay: on ? delay + j * 0.05 : 0, ease: [0.22, 1, 0.36, 1] }}>
            {w}
          </motion.span>{" "}
        </span>))}
    </>);
}
/** build mode's scroll points, in pixels of page scroll (the hero is the top of the page): the hero hands over to the
    first phrase at LEAD and each further phrase comes GAP later. Set so one wheel step (100 to 125px) gives exactly
    one more phrase: steps at 100, 200, 300 or 125, 250, 375 each cross one point */
const LEAD = 30;
const FIRST_GAP = 130;
const GAP = 110;
const pointOf = (i) => (i === 0 ? LEAD : LEAD + FIRST_GAP + (i - 1) * GAP);
/**
 * `phrases`: the promise line in short parts, one line each, shown one after another as the reader scrolls (client,
 * 7 Dec 2026: "first it will show 'Scope, build and' then after next scroll 'deploy AI inside' and after next scroll
 * 'client systems.' all in one line one after the another"). `second` then carries the whole line for screen readers.
 * `build` (V4): `first` is the full first screen (breadcrumb, name, CTAs, proof bar, partners, highlights) and shows
 * on load; the first scroll takes it away and brings "Scope, Build and", and each next scroll adds the next phrase in
 * the same line, where they stay (client, 8 Dec 2026: "Attachment 1 should be the hero section ... which should load
 * once the web page is loaded, and once it is scrolled, then the attachment 2 should start ... for each scroll it
 * should give the complete text ... a bit faster than what is already there"). Each hand-over plays in full once its
 * scroll point is passed rather than following the scroll, over a 150svh stretch (was 440svh).
 */
export function HeroSwap({ first, second, cue, phrases, phraseClassName, build = false }) {
    const ref = useRef(null);
    const stageRef = useRef(null);
    const firstRef = useRef(null);
    const lineRef = useRef(null);
    const built = Boolean(build && phrases?.length);
    /* build mode: the pinned stage is a full screen tall and the finished line sits in its middle. `tail` is the empty
       stage under the line, pulled back from the page after the hero so the next section follows the line, not a blank
       half screen (client, 8 Dec 2026: "fix this spacing issue in v4") */
    const [tail, setTail] = useState(0);
    /* build mode: on short screens (1024x768 laptops) the first screen is taller than the pinned stage, so it scales
       down just enough to fit (never up), from its top left corner, and the whole hero shows on load */
    const [fit, setFit] = useState(1);
    /* when the first screen is taller than the pinned stage (phones, short laptop windows), the stage grows by the
       difference and pins by its bottom edge, so the reader scrolls the whole first screen into view before it fades
       (client, 7 Dec 2026: the proof bar and the New line must not sit below a pinned fold) */
    const [lift, setLift] = useState(0);
    const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
    const k = useRef(0);
    const q = useTransform(p, (v) => Math.min(1, Math.max(0, (v - k.current) / (1 - k.current))));
    const out1 = phrases?.length ? [0.03, 0.24] : [0.04, 0.42];
    // build mode: 0 = the hero, 1 to n = that many phrases in the line
    const [step, setStep] = useState(0);
    const { scrollY } = useScroll();
    useMotionValueEvent(scrollY, "change", (v) => {
        if (!built || !phrases)
            return;
        let n = 0;
        while (n < phrases.length && v >= pointOf(n))
            n++;
        setStep(n);
    });
    const o1 = useTransform(q, out1, [1, 0]);
    const y1 = useTransform(q, out1, [0, -48]);
    const s1 = useTransform(q, out1, [1, 0.97]);
    const o2 = useTransform(q, [0.4, 0.78], [0, 1]);
    const y2 = useTransform(q, [0.4, 0.78], [56, 0]);
    const oc = useTransform(p, [0, 0.12], [1, 0]);
    // the faded copy must not catch clicks over the line that replaces it
    const pe1 = useTransform(o1, (v) => (v < 0.15 ? "none" : "auto"));
    const pe2 = useTransform(o2, (v) => (v < 0.15 ? "none" : "auto"));
    useEffect(() => {
        const stage = stageRef.current;
        const el = firstRef.current;
        const box = ref.current;
        if (!stage || !el || !box)
            return;
        const measure = () => {
            if (built) {
                const f = Math.min(1, (stage.offsetHeight - el.offsetTop - 12) / el.offsetHeight);
                setFit((v) => (Math.abs(v - f) < 0.002 ? v : f));
                const line = lineRef.current;
                if (line) {
                    const spare = Math.max(0, Math.floor(stage.offsetHeight - line.offsetTop - line.offsetHeight));
                    setTail((t) => (t === spare ? t : spare));
                }
                k.current = 0;
                return;
            }
            const pad = parseFloat(getComputedStyle(stage).paddingTop) || 0;
            // the stage's own height without the lift, against what the first screen needs (plus room for the cue)
            const need = pad + el.offsetHeight + (cue ? 64 : 24);
            const next = Math.max(0, Math.ceil(need - (stage.offsetHeight - lift)));
            if (next !== lift)
                setLift(next);
            const travel = box.offsetHeight - window.innerHeight;
            k.current = travel > 0 ? Math.min(0.5, next / travel) : 0;
        };
        measure();
        const ro = new ResizeObserver(measure);
        ro.observe(el);
        if (lineRef.current)
            ro.observe(lineRef.current);
        window.addEventListener("resize", measure);
        return () => {
            ro.disconnect();
            window.removeEventListener("resize", measure);
        };
    }, [lift, cue, built]);
    const ease = [0.22, 1, 0.36, 1];
    return (<div ref={ref} className="relative" style={{ height: built ? "150svh" : `calc(${phrases?.length ? 230 + 70 * (phrases.length - 1) : 230}svh + ${lift}px)`, marginBottom: tail ? -tail : undefined }}>
      <div ref={stageRef} 
    // build mode: the stage's empty foot overlaps the next section (see `tail`), so only its layers take clicks;
    // one row exactly the stage's height, and the same space under it as above, so the line sits in the middle
    className={cn("sticky grid items-start pt-[clamp(0.75rem,5svh,4.5rem)]", built && "pointer-events-none grid-rows-[minmax(0,1fr)] pb-[clamp(0.75rem,5svh,4.5rem)]")} style={{ top: `calc(var(--fv3-top, 7.75rem) - ${built ? 0 : lift}px)`, height: `calc(100svh - var(--fv3-top, 7.75rem) + ${built ? 0 : lift}px)` }}>
        {built && phrases ? (<>
            {/* the full first screen, on load; the first scroll lifts it away */}
            <motion.div ref={firstRef} inert={(step > 0 ? true : undefined) ? "" : undefined} className={cn("col-start-1 row-start-1", step > 0 ? "pointer-events-none" : "pointer-events-auto")} style={{ scale: fit, transformOrigin: "0 0" }} initial={false} animate={step > 0 ? { opacity: 0, y: -40 } : { opacity: 1, y: 0 }} transition={{ duration: step > 0 ? 0.35 : 0.45, ease }}>
              {first}
            </motion.div>
            {/* the promise line, vertically centred and left aligned (client, 8 Dec 2026: "keep it in the vertically
                middle"); the first phrase waits for the hero to leave */}
            <div ref={lineRef} className="pointer-events-none col-start-1 row-start-1 self-center">
              {second}
              <p aria-hidden className={phraseClassName}>
                {phrases.map((t, i) => (<BuildPhrase key={t + i} on={step > i} delay={i === 0 ? 0.2 : 0} text={t}/>))}
              </p>
            </div>
          </>) : (<motion.div ref={firstRef} className="col-start-1 row-start-1 origin-left" style={{ opacity: o1, y: y1, scale: s1, pointerEvents: pe1 }}>
            {first}
          </motion.div>)}
        {phrases?.length && !built ? (<div className="col-start-1 row-start-1 grid">
            {second}
            {phrases.map((t, i) => (<HeroPhrase key={t + i} q={q} i={i} n={phrases.length} text={t} className={phraseClassName}/>))}
          </div>) : null}
        {phrases?.length ? null : (<motion.div className="col-start-1 row-start-1" style={{ opacity: o2, y: y2, pointerEvents: pe2 }}>
            {second}
          </motion.div>)}
        {/* the scroll cue sits under a name-only first screen; build mode's first screen fills the stage */}
        {cue && !built ? (<motion.div className="pointer-events-none absolute bottom-6 left-0" style={{ opacity: oc }}>
            {cue}
          </motion.div>) : null}
      </div>
    </div>);
}
