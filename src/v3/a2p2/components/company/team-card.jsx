"use client";
import { useId, useState } from "react";
import { FaLinkedinIn } from "react-icons-v5/fa6";
import { ChevronDown } from "@/v3/a2p2/components/icons";
import { cn } from "@/v3/lib/utils";
/**
 * One leader in "Our Core Team", in the About page's own language (client, 14 Dec 2026: "think like a designer and
 * make it go good with the webpage design"):
 * - the card is the Vision and Mission tile: the photo on top (the client's studio portrait, 14 Dec 2026, whole at its own 1490 x 1054 shape)
 *   with a white caption card overlapping its foot, so the two leaders read as the page's second pair;
 * - the caption is the hero's pull quote: the flame quote mark, the line, then the name and role.
 * The line is a sentence of the leader's own live-page message, word for word; the full message sits behind
 * "Read full message" (always in the HTML, only hidden until opened).
 */
export function TeamCard({ leader, priority = false }) {
    const [open, setOpen] = useState(false);
    const msgId = useId();
    return (<article className="tc-card group relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-canvas">
      <div className="relative aspect-[1490/1054] overflow-hidden bg-char">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={leader.card ? `${leader.card}.webp` : leader.photo} srcSet={leader.card ? `${leader.card}-800.webp 800w, ${leader.card}.webp 1490w` : undefined} sizes="(min-width: 48rem) 50vw, 100vw" alt={`${leader.name}, ${leader.role}, Learnbay`} width={1490} height={1054} loading={priority ? "eager" : "lazy"} decoding="async" className="size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"/>
        <span className="absolute top-4 left-4 rounded-full bg-white px-3.5 py-1.5 text-[0.8125rem] font-semibold text-char shadow-[var(--shadow-v9-chip)]">
          {leader.role}
        </span>
      </div>

      <figure className="relative mx-3 -mt-10 mb-3 flex flex-1 flex-col rounded-[1.25rem] bg-white p-6 shadow-[var(--shadow-v9-chip)] sm:mx-4 sm:mb-4 sm:p-7">
        <span aria-hidden className="block h-[2.5rem] text-[4.5rem] leading-[1] font-extrabold text-flame select-none">
          &ldquo;
        </span>
        {leader.quote ? (<blockquote className="text-[clamp(1.125rem,1rem+0.4vw,1.375rem)] leading-[1.4] font-medium tracking-[-0.015em] text-pretty text-char">
            <p>{leader.quote}</p>
          </blockquote>) : null}
        <div id={msgId} hidden={!open} className="mt-4 text-[0.9375rem] leading-relaxed text-smoke">
          <p>{leader.message}</p>
        </div>
        <button type="button" aria-expanded={open} aria-controls={msgId} onClick={() => setOpen((o) => !o)} className="mt-3 inline-flex min-h-10 items-center gap-1.5 self-start rounded-full text-[0.9375rem] font-semibold text-sapphire-deep hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapphire">
          {open ? "Show less" : "Read full message"}
          <ChevronDown aria-hidden strokeWidth={2.25} className={cn("size-4 transition-transform duration-300", open && "rotate-180")}/>
        </button>

        <figcaption className="mt-auto pt-5">
          <div className="flex items-center justify-between gap-4 border-t border-hair pt-5">
            <span className="flex min-w-0 items-center">
              {/* no rule before the name (client, 14 Dec 2026: "why this dash you have used, remove it") */}
              <span className="min-w-0">
                <span className="block text-[1.125rem] leading-tight font-bold tracking-[-0.015em] text-char">{leader.name}</span>
                <span className="mt-0.5 block text-[0.875rem] text-smoke">{leader.role}, Learnbay</span>
              </span>
            </span>
            <a href={leader.linkedin} target="_blank" rel="noopener" aria-label={`${leader.name} on LinkedIn (opens in a new tab)`} className="tc-in-link shrink-0 rounded-[0.6rem] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sapphire">
              {/* LinkedIn's own mark in its brand blue (client, 11 Dec 2026); animated in ./team-card.css */}
              <span className="tc-in relative grid size-10 place-items-center overflow-hidden rounded-[0.6rem] bg-[#0A66C2] text-white">
                <FaLinkedinIn aria-hidden className="relative size-[1.125rem]"/>
              </span>
            </a>
          </div>
        </figcaption>
      </figure>
    </article>);
}
