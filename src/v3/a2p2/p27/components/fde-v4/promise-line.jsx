"use client";
import { useEffect, useRef, useState } from "react";
import { BuildPhrase } from "@/v3/a2p2/components/fde-v3/interactive";
/** scroll points, in pixels of travel past the pin (negative: before the line reaches the middle of the screen). Each
    is one wheel step (100 to 125px) after the last, so every scroll adds one phrase */
const POINTS = [-150, -30, 90];
/** how long the finished line holds in the middle before the page moves on (120 left a long blank above it as it
    left, client 9 Dec 2026: "too much negative space") */
const HOLD = 48;
/**
 * FDE V4 promise line, after the roadmap and skill gap card (client, 8 Dec 2026: "Swipe these two sections", the line
 * "Scope, Build and Deploy AI Inside Client Systems." and the roadmap card; it was the hero's second screen). The line
 * scrolls up, stops in the vertical middle of the screen and builds there one phrase per scroll, as it did in the hero
 * ("for each scroll it should give the complete text"), then moves on with the page. Only the line itself pins, so
 * there is no blank screen above or below it. Readers and search get the whole line as text.
 */
export function FdeV4PromiseLine({ line, phrases, label = "What you will do as an FDE" }) {
    const box = useRef(null);
    const stage = useRef(null);
    const [top, setTop] = useState();
    const [step, setStep] = useState(0);
    // phones (client, 9 Dec 2026: "Fix the spacing in the mobile view. There's too much negative space in this section"):
    // the line does not pin; it sits in the page and builds as it comes into view, so no held stretch leaves a blank
    // screen above it. The phone layout itself is CSS (max-md:), this ref only switches the build trigger
    const phone = useRef(false);
    const check = () => {
        const b = box.current;
        const s = stage.current;
        if (!b || !s)
            return;
        if (phone.current) {
            const r = s.getBoundingClientRect();
            if (r.top < window.innerHeight * 0.8)
                setStep(phrases.length);
            else if (r.top > window.innerHeight)
                setStep(0);
            return;
        }
        const travel = (parseFloat(getComputedStyle(s).top) || 0) - b.getBoundingClientRect().top;
        let n = 0;
        while (n < phrases.length && travel >= (POINTS[n] ?? POINTS[POINTS.length - 1] + (n - POINTS.length + 1) * 120))
            n++;
        setStep(n);
    };
    useEffect(() => {
        const s = stage.current;
        if (!s)
            return;
        const mq = window.matchMedia("(max-width: 47.99rem)");
        phone.current = mq.matches;
        const onMq = () => {
            phone.current = mq.matches;
            check();
        };
        mq.addEventListener("change", onMq);
        // the line's box pins with its middle on the middle of the screen under the site header (--fv3-top)
        const place = () => {
            setTop(`calc((100svh + var(--fv3-top, 4.5rem)) / 2 - ${Math.round(s.offsetHeight / 2)}px)`);
            check();
        };
        place();
        const ro = new ResizeObserver(place);
        ro.observe(s);
        // read straight off the scroll event, and once more on the next frame: the roadmap above moves as the page
        // scrolls, so the line's place can settle a frame after the event
        let raf = 0;
        const onScroll = () => {
            check();
            cancelAnimationFrame(raf);
            raf = requestAnimationFrame(check);
        };
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => {
            ro.disconnect();
            mq.removeEventListener("change", onMq);
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", onScroll);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const hold = Math.max(...POINTS.slice(0, phrases.length)) + HOLD;
    return (<section aria-label={label} className="fv3 [--fv3-top:4.5rem] pt-[clamp(1.5rem,3svh,2.5rem)] pb-[clamp(1.5rem,3svh,2.5rem)] max-md:py-1">
      <div ref={box} className="fv3-wide">
        <div ref={stage} className="sticky max-md:static" style={{ top: top ?? "50svh" }}>
          <p className="visually-hidden">{line}</p>
          <p aria-hidden className="fv3-hero-final [font-family:var(--font-v9)]">
            {phrases.map((t, i) => (<BuildPhrase key={t + i} on={step > i} text={t}/>))}
          </p>
        </div>
        {/* the stretch the line stays pinned for (a sticky box cannot move into its parent's padding, so a spacer) */}
        <div aria-hidden className="max-md:hidden" style={{ height: hold }}/>
      </div>
    </section>);
}
