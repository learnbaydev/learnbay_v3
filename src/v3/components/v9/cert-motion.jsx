"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/v3/lib/utils";

/**
 * One certificate, animated the same way on every page (client: the program-page collage motion,
 * everywhere a certificate section appears). Transform/opacity only, tuned to be smooth: it rises in
 * with a long soft ease-out when it scrolls into view (staggered by `i`), optionally drifts gently
 * (`float`, for collages; off in grids), a slow light gleam sweeps across it now and then, and on hover
 * it lifts a touch. Everything is still under reduced motion.
 *
 * `className` positions/rotates the certificate (outer box); `cardClassName` styles the card itself
 * (radius, padding, background, shadow) and clips the gleam.
 */
export function CertMotion({ children, i = 0, float = true, className, cardClassName, }) {
    const reduce = useReducedMotion();
    return (<motion.div className={cn("group/cert", className)} initial={reduce ? false : { opacity: 0, y: 28, scale: 0.96 }} whileInView={{ opacity: 1, y: 0, scale: 1 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1], delay: 0.1 + i * 0.16, opacity: { duration: 0.9, ease: "easeOut", delay: 0.1 + i * 0.16 } }}>
      <div className={float ? "v9-cert-bob" : undefined} style={float ? { "--d": `${-i * 2.4}s` } : undefined}>
        <div className={cn("relative overflow-hidden transition-[transform,box-shadow] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/cert:-translate-y-1.5 group-hover/cert:scale-[1.03]", cardClassName)}>
          {children}
          <span aria-hidden className="v9-cert-shine" style={{ "--d": `${2 + i * 2.6}s` }}/>
        </div>
      </div>
    </motion.div>);
}
