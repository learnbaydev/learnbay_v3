"use client";
import { useEffect, useRef, useState } from "react";
import { useInView, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { cn } from "@/v3/lib/utils";
export function NumberTicker({ value, startValue = 0, direction = "up", delay = 0, className, decimalPlaces = 0, renderFinal = false, ...props }) {
    const ref = useRef(null);
    const motionValue = useMotionValue(direction === "down" ? value : startValue);
    const springValue = useSpring(motionValue, {
        damping: 26,
        stiffness: 110,
    });
    const isInView = useInView(ref, { once: true, margin: "0px" });
    const reduce = useReducedMotion();
    // With renderFinal, only count when the number starts below the fold, so it is never
    // caught mid-count on screen at load (or in a screenshot taken without scrolling).
    const [armed, setArmed] = useState(!renderFinal);
    useEffect(() => {
        if (!renderFinal || !ref.current)
            return;
        if (ref.current.getBoundingClientRect().top > window.innerHeight)
            setArmed(true);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    const format = (n) => Intl.NumberFormat("en-US", {
        minimumFractionDigits: decimalPlaces,
        maximumFractionDigits: decimalPlaces,
    }).format(Number(n.toFixed(decimalPlaces)));
    // With renderFinal, the HTML holds the final value; reset to the start only
    // when it is about to count (in view, motion allowed), so it counts once.
    useEffect(() => {
        if (!renderFinal || !armed || reduce || !isInView || !ref.current)
            return;
        ref.current.textContent = format(direction === "down" ? value : startValue);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [renderFinal, armed, reduce, isInView]);
    useEffect(() => {
        let timer = null;
        if (isInView && armed && !(renderFinal && reduce)) {
            timer = setTimeout(() => {
                motionValue.set(direction === "down" ? startValue : value);
            }, delay * 1000);
        }
        return () => {
            if (timer !== null) {
                clearTimeout(timer);
            }
        };
    }, [motionValue, isInView, armed, delay, value, direction, startValue, renderFinal, reduce]);
    useEffect(() => springValue.on("change", (latest) => {
        if (ref.current && armed) {
            ref.current.textContent = format(latest);
        }
    }), 
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [springValue, decimalPlaces, armed]);
    return (<span ref={ref} className={cn("inline-block tabular-nums", className)} {...props}>
      {renderFinal ? format(value) : startValue}
    </span>);
}
