"use client";
import { motion, useReducedMotion } from "motion/react";
import { KeepWords } from "@/v3/a2p2/components/site/keep-words";
import { Check, XMark } from "@/v3/a2p2/components/icons";
import { SectionHead } from "@/v3/a2p2/components/v9/cta";
/**
 * FDE V4 comparison (client, 9 Dec 2026: "Make this actually look more balanced ... when someone visits this particular
 * section while scrolling, all the blue ticks is in motion, but cross icons will be in red color and also give it
 * motion"). The same rows as the shared table (content/programs/*.ts, comparison), on V4's black panel: a quieter
 * frame, one continuous blue column for Learnbay, every cell centred on the row so labels and answers line up, and
 * the same type size across a row. As the table scrolls into view each row's marks pop in, top to bottom, the blue
 * tick then the red cross; each then draws itself (the site's animated icons, which also replay on hover and on a
 * slow loop). Reduced motion: the marks are simply there.
 */
/** `neutral`: two programs side by side, both good choices (10-month program, 22 Dec 2026): no ticks or crosses */
export function FdeV4Compare({ data, neutral, tag = "Compare" }) {
    const still = useReducedMotion();
    const pop = (delay) => still
        ? // the server cannot know the setting and sends the marks hidden: start from the same state, then show them at once
            { initial: { scale: 0.3, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { duration: 0 } }
        : {
            initial: { scale: 0.3, opacity: 0 },
            whileInView: { scale: 1, opacity: 1 },
            viewport: { once: true, margin: "0px 0px -12% 0px" },
            transition: { type: "spring", stiffness: 460, damping: 22, delay },
        };
    const [feature, ours, others] = data.columns;
    const cols = "grid grid-cols-2 md:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)_minmax(0,1fr)]";
    return (<section aria-labelledby="compare-title" className="v9-panel">
      <div className="v9-wrap v9-pad">
        <SectionHead id="compare-title" tag={tag} title={<KeepWords>{data.h2}</KeepWords>} center/>
        <div className="relative mx-auto mt-10 max-w-[65rem] overflow-hidden rounded-[1.75rem] bg-[#0b0b0d] shadow-[0_0_0_1px_rgb(255_255_255/0.1)]">
          {/* the Learnbay column, one continuous band from the header to the last row */}
          <div aria-hidden className="pointer-events-none absolute inset-y-0 right-1/2 left-0 bg-[rgb(31_79_224/0.13)] shadow-[inset_1px_0_0_rgb(110_139_255/0.28),inset_-1px_0_0_rgb(110_139_255/0.28)] md:right-[calc(100%*1/3)] md:left-[calc(100%*0.82/3)]"/>
          <div className={`${cols} relative items-center border-b border-[rgb(255_255_255/0.1)]`}>
            <p className="hidden px-6 py-5 text-[0.9375rem] font-semibold text-[#86868b] md:block">{feature}</p>
            <p className="px-5 py-5 text-[1.0625rem] font-bold tracking-[-0.02em] text-[#f5f5f7] sm:px-6">
              <span className="mr-2 inline-block size-2 rounded-full bg-[#6e8bff] align-middle" aria-hidden/>
              {ours}
            </p>
            <p className="px-5 py-5 text-[1.0625rem] font-bold tracking-[-0.02em] text-[#86868b] sm:px-6">{others}</p>
          </div>
          <dl className="relative">
            {data.rows.map((r, i) => (<div key={r.feature} className={`${cols} items-center border-b border-[rgb(255_255_255/0.07)] last:border-0`}>
                <dt className="col-span-2 px-5 pt-4 text-[0.875rem] font-semibold text-[#a1a1a6] sm:px-6 md:col-span-1 md:py-5 md:text-[0.9375rem] md:text-[#f5f5f7]">
                  <KeepWords>{r.feature}</KeepWords>
                </dt>
                <dd className="flex items-center gap-3 px-5 py-4 text-[0.9375rem] leading-snug font-medium text-[#f5f5f7] sm:px-6 md:py-5">
                  {neutral ? null : (<motion.span aria-hidden {...pop(i * 0.09)} className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[#1f4fe0] text-[#fff] shadow-[0_0.25rem_0.75rem_-0.25rem_rgb(31_79_224/0.8)]">
                    <Check strokeWidth={3} className="size-3.5"/>
                  </motion.span>)}
                  <span className="min-w-0"><KeepWords>{r.ours}</KeepWords></span>
                </dd>
                <dd className="flex items-center gap-3 px-5 py-4 text-[0.9375rem] leading-snug text-[#a1a1a6] sm:px-6 md:py-5">
                  {neutral ? null : (<motion.span aria-hidden {...pop(i * 0.09 + 0.05)} className="inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-[rgb(255_69_58/0.14)] text-[#ff5a4f] shadow-[inset_0_0_0_1px_rgb(255_69_58/0.4)]">
                    <XMark strokeWidth={3} className="size-3.5"/>
                  </motion.span>)}
                  <span className="min-w-0"><KeepWords>{r.others}</KeepWords></span>
                </dd>
              </div>))}
          </dl>
        </div>
      </div>
    </section>);
}
