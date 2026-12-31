"use client";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
/**
 * Certificates as large floating cards. Motion, all transform/opacity: they deal in from a stacked pile
 * when the section comes into view, then drift gently out of step (float), a light gleam sweeps across
 * each in turn (shine), and the one under the pointer lifts, straightens and comes to the front. A subtle
 * scroll parallax sits on top. Everything is still under reduced motion.
 */
export function CertFloat({ certs }) {
    const ref = useRef(null);
    const reduce = useReducedMotion();
    const { scrollYProgress: raw } = useScroll({ target: ref, offset: ["start end", "end start"] });
    const scrollYProgress = useSpring(raw, { stiffness: 55, damping: 22, mass: 0.6 });
    const y0 = useTransform(scrollYProgress, [0, 1], [30, -30]);
    const y1 = useTransform(scrollYProgress, [0, 1], [-16, 22]);
    const y2 = useTransform(scrollYProgress, [0, 1], [44, -44]);
    const ys = [y0, y1, y2, y1];
    const place = [
        "left-0 top-[6%] w-[58%] -rotate-3 z-10",
        "right-0 top-0 w-[46%] rotate-2 z-0",
        "left-[18%] bottom-0 w-[60%] rotate-1 z-20",
        "right-[2%] bottom-[8%] w-[38%] -rotate-2 z-30",
    ];
    // where each card starts in the pile (toward the centre of the collage) before it deals out
    const pile = [
        { x: "16%", y: "14%", r: 3 },
        { x: "-18%", y: "18%", r: -3 },
        { x: "5%", y: "-12%", r: -2 },
        { x: "-22%", y: "-16%", r: 3 },
    ];
    const dealt = { opacity: 1, scale: 1, x: 0, y: 0, rotate: 0 };
    return (<div ref={ref} className="relative mx-auto aspect-[5/4] w-full max-w-[40rem]">
      {/* filter: programs with fewer than four live certificates pass undefined slots */}
      {certs.filter(Boolean).slice(0, 4).map((c, i) => (<motion.div key={c.src} 
        // 0, not undefined: the server's HTML has the parallax offset, and only a value makes Motion clear it
        style={{ y: reduce ? 0 : ys[i] }} className={`group/cert absolute ${place[i]} transition-[rotate] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] hover:z-40 hover:rotate-0`}>
          <motion.div 
        // the server sends the pile either way; reduced motion shows the dealt cards at once
        initial={{ opacity: 0, scale: 0.9, x: pile[i].x, y: pile[i].y, rotate: pile[i].r }} {...(reduce ? { animate: dealt } : { whileInView: dealt })} viewport={{ once: true, amount: 0.35 }} transition={reduce ? { duration: 0 } : { duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.15 + i * 0.2, opacity: { duration: 0.9, ease: "easeOut", delay: 0.15 + i * 0.2 } }}>
            <div className="v9-cert-bob" style={{ "--d": `${-i * 2.4}s` }}>
              <div className="relative overflow-hidden rounded-[0.875rem] border border-black/5 bg-white p-1.5 shadow-cert transition-[transform,box-shadow] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover/cert:-translate-y-1.5 group-hover/cert:scale-[1.03] group-hover/cert:shadow-[var(--shadow-v9-lift)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={c.src} alt={c.alt} width={c.width} height={c.height} loading="lazy" decoding="async" className="block w-full rounded-[0.625rem]"/>
                <span aria-hidden className="v9-cert-shine" style={{ "--d": `${2 + i * 2.6}s` }}/>
              </div>
            </div>
          </motion.div>
        </motion.div>))}
    </div>);
}
