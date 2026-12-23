// Private copy for the FDE Career Transition page (22 Dec 2026), from src/components/fde-v4/flip.tsx: this branch's own copy serves its other pages unchanged.
"use client";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { cn } from "@/v3/lib/utils";
/**
 * FDE V4 card flip (client, 8 Dec 2026: "the content will be hidden, and when the users visit the section and
 * scroll ... it will flip and reveal the content").
 *
 * A real two-sided card, the standard CSS 3D flip: both faces share one grid cell (the card is as tall as the taller
 * face) and hide when turned away; the back face starts half a turn round, so it faces the reader once the card turns.
 *
 * Fast and together (client, 21 Dec 2026: "the flip animation in all the pages sucks, its one by one make it fast and
 * smooth"): every card of a set turns at once, in 0.45s. The page is never held. The turn is one CSS transition on
 * transform, so the browser's compositor runs it and it stays smooth while the page scrolls.
 *
 * On every visit (client, 21 Dec 2026: "when i visit that section, cards is already fiped ... make it flip when visiting
 * that section"): the covers show while the set comes up the screen, and it turns as it reaches the middle, in front of
 * the reader and while they scroll. It never waits for the page to stop: that turned the cards when they were already
 * leaving under the header ("when i scroll this mush then the cards get flipped, this is a bad experience"). It turns
 * back, unseen, once the set is wholly off screen, so the next visit starts from the covers again.
 * The back (the content) is what screen readers get; the cover is aria-hidden. Reduced motion: the content, no turn.
 */
const FlipState = createContext(false);
/** the middle of the screen, as shares of its height: a set coming up turns once its own middle is above LOW, one
 *  coming down once it is below HIGH. On a short laptop
 *  screen that is the moment the whole set is in view, well clear of the header and the section bar */
const HIGH = 0.45;
const LOW = 0.72;
/** a tall set goes by its first part on screen, at most this share of the screen */
const PART = 0.55;
/** ms: the least time the covers show (a jump straight to the section); a reader who stops short of the middle */
const COVER = 200;
const STOPPED = 300;
export function FlipGroup({ as = "ul", className, children }) {
    const ref = useRef(null);
    const [on, setOn] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el)
            return;
        let timer = 0;
        let frame = 0;
        let since = 0;
        let done = false;
        let below = true;
        const turn = () => {
            done = true;
            window.clearTimeout(timer);
            setOn(true);
        };
        const check = (stopped) => {
            frame = 0;
            if (done || !since)
                return;
            const { top, bottom, height } = el.getBoundingClientRect();
            const screen = window.innerHeight;
            const half = Math.min(height, screen * PART) / 2;
            const middle = below ? top + half <= screen * LOW : bottom - half >= screen * HIGH;
            const seen = Math.min(bottom, screen) - Math.max(top, 0) >= Math.min(height, screen) * 0.7;
            const wait = COVER - (performance.now() - since);
            window.clearTimeout(timer);
            if (middle && wait <= 0)
                turn();
            else if (middle)
                timer = window.setTimeout(() => check(false), wait);
            else if (seen && stopped)
                turn();
            else
                timer = window.setTimeout(() => check(true), STOPPED);
        };
        const onScroll = () => {
            if (!frame)
                frame = requestAnimationFrame(() => check(false));
        };
        const stop = () => {
            window.clearTimeout(timer);
            cancelAnimationFrame(frame);
            frame = 0;
            since = 0;
            window.removeEventListener("scroll", onScroll);
        };
        const io = new IntersectionObserver((entries) => {
            const e = entries[entries.length - 1];
            // off screen, or in a section the browser is not drawing (content-visibility, fv4.css): back to the covers
            if (!e.isIntersecting || !e.boundingClientRect.height) {
                stop();
                done = false;
                setOn(false);
            }
            else if (!since) {
                since = performance.now();
                below = e.boundingClientRect.top + e.boundingClientRect.bottom > window.innerHeight;
                window.addEventListener("scroll", onScroll, { passive: true });
                check(false);
            }
        });
        io.observe(el);
        return () => {
            stop();
            io.disconnect();
        };
    }, []);
    const Tag = as;
    return (<FlipState.Provider value={on}>
      <Tag ref={ref} className={className}>
        {children}
      </Tag>
    </FlipState.Provider>);
}
function Faces({ front, back, faceClassName }) {
    const on = useContext(FlipState);
    const face = "[grid-area:1/1] [backface-visibility:hidden] [-webkit-backface-visibility:hidden]";
    return (
    // fv4-flip*: phones show the content side only, no cover and no turn (fv4.css, client 9 Dec 2026: the phone version)
    <div className="fv4-flip h-full [perspective:1600px]">
      <div data-on={on || undefined} className="fv4-flip-in grid h-full ease-[cubic-bezier(0.35,0,0.15,1)] will-change-transform [transform-style:preserve-3d] data-on:transition-transform data-on:duration-[450ms] data-on:[transform:rotateY(180deg)] motion-reduce:[transform:rotateY(180deg)] motion-reduce:transition-none!">
        <div aria-hidden className={cn(face, "fv4-flip-front", faceClassName)}>
          {front}
        </div>
        <div className={cn(face, "fv4-flip-back [transform:rotateY(180deg)]", faceClassName)}>{back}</div>
      </div>
    </div>);
}
export function FlipCard({ as = "li", className, ...rest }) {
    const Tag = as;
    return (<Tag className={className}>
      <Faces {...rest}/>
    </Tag>);
}
