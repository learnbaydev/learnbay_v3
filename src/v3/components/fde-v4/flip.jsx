"use client";

import { motion, useReducedMotion } from "motion/react";
import { Children, createContext, isValidElement, useContext, useEffect, useRef, useState } from "react";
import { cn } from "@/v3/lib/utils";

/**
 * FDE V4 card flip (client, 8 Dec 2026: "the content will be hidden, and when the users visit the section and
 * scroll ... it will flip and reveal the content. Basically it's a card flip animation").
 *
 * A real two-sided card, the standard CSS 3D flip (W3Schools card flip, David DeSandro's "card flip"):
 * - the card sets the perspective; its inner layer keeps 3D for both faces (transform-style: preserve-3d)
 * - both faces share one grid cell (the card is as tall as the taller face) and hide when turned away
 *   (backface-visibility: hidden, with the -webkit- prefix Safari still needs)
 * - the back face starts turned half a turn (rotateY 180deg), so it faces the reader when the card has turned
 *
 * Cards flip as a set (client, 8 Dec 2026: "all the black cards should be first loaded, and once all the 6 cards are
 * loaded, after one scroll every card should flip ... all the cards are flipping at the same time"): a FlipGroup
 * shows every cover until the whole set is on screen, and one scroll later (its bottom edge 100px, about one wheel
 * step, above the screen's bottom) turns all its cards together in one 0.8s move. A set taller than the screen turns
 * once its top has risen to 15% of the screen instead. Scrolling back until the set's foot leaves the screen turns
 * them back. Transform only, GPU composited. The back (the content) is what screen readers get; the cover is
 * aria-hidden. Reduced motion: the content side, no turn.
 */
/** how many cards of the set face their content side: 0 = all covers, Infinity = all turned */
const FlipState = createContext(0);
/** a card's place in its set, for `sequence` sets */
const FlipIndex = createContext(0);

/** one wheel step (px): how far above the bottom edge an all-at-once set turns */
const STEP = 100;
/** the site header and a little air: a held set never sits under it */
const HEAD = 88;

/**
 * `sequence` (client, 8 Dec 2026: "Why choose Learnbay ... Every card should flip with one scroll each", and for the
 * admission steps "the card should flip one at a time with one flip per one scroll"): one wheel gesture turns one
 * card, however far that gesture would have moved the page. The page comes to rest with the set at its hold line
 * (centred in the space under the header, or just inside the bottom edge when that is higher), and stays there while
 * each scroll turns the next card, in order; after the last the page scrolls on. Scrolling back stops there again and
 * turns them back in reverse. A gesture is a run of wheel events: a trackpad swipe with its inertia counts once
 * (a new one after a short pause, or every 0.9s while it runs on). Scrollbar, keyboard and touch scrolling are not
 * held: the set turns over once it has passed the hold line and back once it has left the screen. A set that cannot
 * fit on the screen (phones) turns all at once instead, as the other sets do. Reduced motion: no hold.
 */
export function FlipGroup({ as = "ul", className, children, sequence }) {
    const ref = useRef(null);
    const [count, setCount] = useState(0);
    const countRef = useRef(0);
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const put = (n) => {
            countRef.current = n;
            setCount(n);
        };
        // the hold line for a sequence set, or null when the set does not fit the screen
        const line = () => {
            const r = el.getBoundingClientRect();
            const vh = window.innerHeight;
            const room = vh - HEAD - 24;
            if (!sequence || r.height > room)
                return null;
            const seen = Math.round(vh - r.height - 24);
            const hold = Math.round(HEAD + (room + 24 - r.height) / 2);
            return { r, t: Math.min(seen, hold), vh };
        };
        let raf = 0;
        let lastWheel = 0;
        let lastStep = 0;
        let prevTop = null;
        const check = () => {
            raf = 0;
            const h = line();
            if (h && sequence) {
                const top = h.r.top;
                const was = prevTop;
                prevTop = top;
                // a wheel scroll already under way (smooth scrolling) can carry the set over its line between two wheel
                // events: bring it back to the line, so the cards still turn one per scroll
                const n0 = countRef.current;
                if (!reduce && was !== null && performance.now() - lastWheel < 400) {
                    const overDown = n0 < sequence && was > h.t + 4 && top < h.t - 4;
                    const overUp = n0 > 0 && was < h.t - 4 && top > h.t + 4;
                    if (overDown || overUp) {
                        window.scrollTo({ top: window.scrollY + (top - h.t), behavior: "instant" });
                        prevTop = h.t;
                        return;
                    }
                }
                // not held (scrollbar, keys, touch): turned once past the line, covers again once off the screen below
                if (h.r.top < h.t - 8 && countRef.current < sequence)
                    put(sequence);
                else if (h.r.top > h.vh) {
                    if (countRef.current !== 0)
                        put(0);
                }
                return;
            }
            const r = el.getBoundingClientRect();
            const vh = window.innerHeight;
            const tall = r.height > vh * 0.8;
            const turn = r.bottom <= vh - STEP || (tall && r.top <= vh * 0.15);
            // back to covers only once the set's foot has left the screen again
            const back = r.bottom > vh && (!tall || r.top > vh * 0.15);
            const v = countRef.current;
            const n = turn ? Infinity : back ? 0 : v;
            if (n !== v)
                put(n);
        };
        const onScroll = () => {
            if (!raf)
                raf = requestAnimationFrame(check);
        };

        const onWheel = (e) => {
            if (!sequence || reduce || e.ctrlKey)
                return;
            if (e.target?.closest?.("[role=dialog]"))
                return;
            const h = line();
            if (!h)
                return;
            const dy = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * h.vh : e.deltaY;
            if (!dy)
                return;
            const now = performance.now();
            const fresh = now - lastWheel > 180 || now - lastStep > 900;
            lastWheel = now;
            const top = h.r.top;
            const n = countRef.current;
            const held = Math.abs(top - h.t) <= 4;
            const down = dy > 0;
            if (held) {
                if (down ? n >= sequence : n <= 0)
                    return; // done: the page scrolls on
                e.preventDefault();
                if (fresh) {
                    lastStep = now;
                    put(down ? n + 1 : n - 1);
                }
                return;
            }
            // arriving: this gesture would carry the set over its line, so it stops there instead (no turn yet)
            const arrive = down ? n < sequence && top > h.t && top - dy <= h.t + 4 : n > 0 && top < h.t && top - dy >= h.t - 4;
            if (arrive) {
                e.preventDefault();
                lastStep = now;
                window.scrollTo({ top: window.scrollY + (top - h.t), behavior: "smooth" });
            }
        };

        raf = requestAnimationFrame(check);
        window.addEventListener("scroll", onScroll, { passive: true });
        window.addEventListener("resize", onScroll);
        if (sequence)
            window.addEventListener("wheel", onWheel, { passive: false });
        return () => {
            cancelAnimationFrame(raf);
            window.removeEventListener("scroll", onScroll);
            window.removeEventListener("resize", onScroll);
            window.removeEventListener("wheel", onWheel);
        };
    }, [sequence]);
    const Tag = as;
    const items = Children.toArray(children).map((c, i) => (<FlipIndex.Provider key={isValidElement(c) && c.key != null ? c.key : i} value={i}>
      {c}
    </FlipIndex.Provider>));
    return (<FlipState.Provider value={count}>
      <Tag ref={ref} className={className}>
        {items}
      </Tag>
    </FlipState.Provider>);
}

function Faces({ front, back, faceClassName }) {
    const reduce = useReducedMotion();
    const on = useContext(FlipIndex) < useContext(FlipState);
    const face = "[grid-area:1/1] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";
    return (
    // fv4-flip*: phones show the content side only, no cover and no turn (fv4.css, client 9 Dec 2026: the phone version)
    <div className="fv4-flip h-full [perspective:1600px]">
      <motion.div className="fv4-flip-in grid h-full [transform-style:preserve-3d]" initial={false} animate={reduce ? { rotateY: 180 } : on ? { rotateY: 180, scale: [1, 0.95, 1] } : { rotateY: 0, scale: [1, 0.95, 1] }} 
    // a slight dip at the edge-on moment, so the turn reads as a card lifting off the page
    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} style={{ willChange: "transform" }}>
        <div aria-hidden className={cn(face, "fv4-flip-front", faceClassName)}>
          {front}
        </div>
        <div className={cn(face, "fv4-flip-back [transform:rotateY(180deg)]", faceClassName)}>{back}</div>
      </motion.div>
    </div>);
}

export function FlipCard({ as = "li", className, ...rest }) {
    const Tag = as;
    return (<Tag className={className}>
      <Faces {...rest}/>
    </Tag>);
}
