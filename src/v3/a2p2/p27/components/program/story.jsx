"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useTransform } from "motion/react";
import { KeepWords } from "@/v3/a2p2/components/site/keep-words";
import { cn } from "@/v3/lib/utils";
const STEP_MS = 7000;
/** scroll mode: page height given to each step while the tabs stay pinned */
const STEP_SVH = 70;
const HEADER = 72;
/** scroll mode: the active tab's underline fills with the reader's scroll through that step */
function ScrollFill({ p, i, n }) {
    const scaleX = useTransform(p, (v) => Math.min(1, Math.max(0, v * n - i)));
    return <motion.span className="block h-full origin-left bg-sapphire" style={{ scaleX }}/>;
}
/**
 * "From Learning to Placement" as a calm step switcher (client: the old pinned scroll story felt stuck).
 * Four tabs with a progress line that auto-advances; click to jump, hover/focus pauses, and it stops
 * off screen or under reduced motion. Normal page scrolling throughout. Every chapter is in the server
 * HTML; inactive ones carry `hidden`.
 *
 * `scroll` (FDE V4, client 7 Dec 2026: "by scrolling, the tab will be changed, Learn, build, ship, get hired.
 * Animation must be smooth and user-friendly"): on desktop (lg and up) the tabs and panel pin under the header and
 * each step takes a stretch of scroll; the underline fills with that scroll, panels cross-fade, and a tab click
 * scrolls smoothly to its step. Below lg, or before hydration, it stays the step switcher above.
 */
export function Story({ chapters, head, scroll = false }) {
    const [active, setActive] = useState(0);
    const [pin, setPin] = useState(false);
    const track = useRef(null);
    const p = useMotionValue(0);
    const [held, setHeld] = useState(false);
    const [visible, setVisible] = useState(false);
    const [reduce, setReduce] = useState(false);
    const ref = useRef(null);
    const tabs = useRef([]);
    const n = chapters.length;
    useEffect(() => {
        setReduce(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
        const el = ref.current;
        if (!el)
            return;
        const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
        io.observe(el);
        return () => io.disconnect();
    }, []);
    // scroll mode: pin on wide screens only, and follow the reader's scroll through the track
    useEffect(() => {
        if (!scroll)
            return;
        const mq = window.matchMedia("(min-width: 64rem)");
        const sync = () => setPin(mq.matches);
        sync();
        mq.addEventListener("change", sync);
        return () => mq.removeEventListener("change", sync);
    }, [scroll]);
    useEffect(() => {
        if (!pin)
            return;
        let raf = 0;
        const read = () => {
            raf = 0;
            const el = track.current;
            if (!el)
                return;
            const r = el.getBoundingClientRect();
            const range = r.height - (window.innerHeight - HEADER);
            const v = range > 0 ? Math.min(1, Math.max(0, (HEADER - r.top) / range)) : 0;
            p.set(v);
            setActive(Math.min(n - 1, Math.floor(v * n)));
        };
        const onScroll = () => {
            if (!raf)
                raf = requestAnimationFrame(read);
        };
        read();
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        return () => {
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            if (raf)
                cancelAnimationFrame(raf);
        };
    }, [pin, n, p]);
    /** scroll mode: bring step i into view (a little past its start so the tab is clearly on) */
    const go = (i) => {
        const el = track.current;
        if (!el)
            return setActive(i);
        const top = el.getBoundingClientRect().top + window.scrollY - HEADER;
        const range = el.offsetHeight - (window.innerHeight - HEADER);
        window.scrollTo({ top: top + ((i + 0.12) / n) * range, behavior: reduce ? "auto" : "smooth" });
    };
    const pick = (i) => (pin ? go(i) : setActive(i));
    const running = visible && !held && !reduce && !pin;
    useEffect(() => {
        if (!running)
            return;
        const t = window.setTimeout(() => setActive((v) => (v + 1) % n), STEP_MS);
        return () => window.clearTimeout(t);
    }, [running, active, n]);
    const onKey = (e, i) => {
        let next = -1;
        if (e.key === "ArrowRight" || e.key === "ArrowDown")
            next = (i + 1) % n;
        if (e.key === "ArrowLeft" || e.key === "ArrowUp")
            next = (i - 1 + n) % n;
        if (e.key === "Home")
            next = 0;
        if (e.key === "End")
            next = n - 1;
        if (next < 0)
            return;
        e.preventDefault();
        pick(next);
        tabs.current[next]?.focus();
    };
    return (<div ref={ref} className="relative" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
      {head ? <div data-reveal-head className="mb-10 sm:mb-12">{head}</div> : null}

      <div ref={track} style={pin ? { height: `calc(100svh - ${HEADER}px + ${(n - 1) * STEP_SVH}svh)` } : undefined}>
      <div className={cn(pin && "sticky flex h-[calc(100svh-4.5rem)] flex-col justify-center py-6")} style={pin ? { top: HEADER } : undefined}>
      {/* step tabs */}
      <div role="tablist" aria-label="From learning to placement" className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {chapters.map((c, i) => {
            const on = i === active;
            return (<button key={c.id} ref={(el) => {
                    tabs.current[i] = el;
                }} id={`story-tab-${c.id}`} role="tab" type="button" aria-selected={on} aria-controls={`story-panel-${c.id}`} tabIndex={on ? 0 : -1} onClick={() => pick(i)} onKeyDown={(e) => onKey(e, i)} className={cn("relative overflow-hidden rounded-[1rem] px-4 py-3.5 text-left transition-[background-color,box-shadow] duration-300", on ? "bg-white shadow-[var(--shadow-v9-chip)] ring-1 ring-black/5" : "bg-canvas hover:bg-white/70")}>
              <span className={cn("block text-[0.8125rem] font-semibold tabular-nums", on ? "text-sapphire" : "text-smoke")}>{c.n}</span>
              <span className={cn("mt-0.5 block text-[1.0625rem] font-bold tracking-[-0.015em]", on ? "text-char" : "text-char/70")}>{c.word}</span>
              {/* progress line: fills while this step is showing */}
              <span aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] bg-transparent">
                {pin ? (<ScrollFill p={p} i={i} n={n}/>) : on ? (<span key={active} className="v9-story-progress block h-full origin-left bg-sapphire" style={{ animationDuration: `${STEP_MS}ms`, animationPlayState: running ? "running" : "paused" }}/>) : null}
              </span>
            </button>);
        })}
      </div>

      {/* panels: switcher mode shows one at a time; scroll mode stacks them in one cell and cross-fades */}
      <div className={cn("mt-8 sm:mt-10", pin && "grid")}>
        {chapters.map((c, i) => (<div key={c.id} id={`story-panel-${c.id}`} role="tabpanel" aria-labelledby={`story-tab-${c.id}`} hidden={pin ? undefined : i !== active} aria-hidden={pin && i !== active ? true : undefined} inert={(pin && i !== active ? true : undefined) ? "" : undefined} className={cn("grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16", pin
                ? cn("col-start-1 row-start-1 transition-[opacity,transform,filter] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none", 
                // the old step leaves quickly, then the new one rises in, so the two never sit on top of each other
                i === active
                    ? "translate-y-0 opacity-100 blur-[0px] delay-[200ms] duration-[600ms]"
                    : cn("pointer-events-none opacity-0 blur-[2px] duration-[220ms]", i < active ? "-translate-y-4" : "translate-y-4"))
                : "v9-swap")}>
            <div>
              <p className="text-sm font-semibold text-brand">
                {c.n} · {c.word}
              </p>
              <p className="mt-4 text-[clamp(3.5rem,2.3rem+5vw,7.5rem)] leading-[0.9] font-bold tracking-[-0.055em] text-ink-strong">{c.big}</p>
              <p className="mt-5 max-w-[22ch] text-[clamp(1.5rem,1.2rem+1vw,2.25rem)] leading-[1.15] font-bold tracking-[-0.03em] text-ink"><KeepWords>{c.title}</KeepWords></p>
              <div className="mt-5 max-w-[46ch] text-lg leading-relaxed text-body">{c.body}</div>
            </div>
            <div className="min-w-0">{c.visual}</div>
          </div>))}
      </div>
      </div>
      </div>
    </div>);
}
