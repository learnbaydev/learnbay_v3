"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "@/v3/components/icons";
import { tagFor } from "@/v3/components/program-classic/head";
import { cn } from "@/v3/lib/utils";
/**
 * Syllabus as a numbered path of modules. Module titles keep their live heading level (H2 on the live
 * pages). Every module's chapters are in the server HTML; closed ones are hidden="until-found".
 */
export function ClassicSyllabus({ modules, level = 2, idPrefix = "mod" }) {
    const [open, setOpen] = useState(0);
    const root = useRef(null);
    const T = tagFor(level);
    useEffect(() => {
        root.current?.querySelectorAll("[data-mod][hidden]").forEach((n) => n.setAttribute("hidden", "until-found"));
    });
    useEffect(() => {
        const el = root.current;
        if (!el)
            return;
        const onMatch = (e) => {
            const i = e.target.dataset.mod;
            if (i != null)
                setOpen(Number(i));
        };
        el.addEventListener("beforematch", onMatch, true);
        return () => el.removeEventListener("beforematch", onMatch, true);
    }, []);
    return (<ol ref={root} className="relative flex flex-col gap-2.5">
      {modules.map((m, i) => {
            const on = open === i;
            const id = `${idPrefix}-${i}`;
            const hasBody = m.chapters.some((c) => c.topics.length || c.title);
            return (<li key={`${m.title}-${i}`} className={cn("rounded-[1.5rem] transition-colors duration-200", on ? "bg-white shadow-[var(--shadow-v9)]" : "bg-canvas")}>
            <div className="relative flex items-center gap-4 px-4 py-4 sm:gap-5 sm:px-6 sm:py-5">
              <span aria-hidden className={cn("inline-flex size-11 shrink-0 items-center justify-center rounded-full text-sm font-bold tabular-nums transition-colors duration-300", on ? "bg-sapphire text-white" : "bg-white text-char ring-1 ring-hair")}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0 flex-1">
                <T className="m-0 text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-snug font-bold tracking-[-0.02em] text-char">
                  <button type="button" id={`${id}-h`} aria-expanded={on} aria-controls={`${id}-p`} onClick={() => setOpen(on ? null : i)} disabled={!hasBody} className="text-left after:absolute after:inset-0 after:content-['']">
                    {m.title}
                  </button>
                </T>
                {m.duration ? <p className="mt-0.5 text-[0.875rem] font-medium text-smoke">{m.duration}</p> : null}
              </div>
              {hasBody ? <ChevronDown aria-hidden strokeWidth={2} className={cn("size-5 shrink-0 text-smoke transition-transform duration-300", on && "rotate-180")}/> : null}
            </div>
            {hasBody ? (<div id={`${id}-p`} role="region" aria-labelledby={`${id}-h`} data-mod={i} hidden={!on} className="px-4 pb-6 sm:px-6 sm:pl-[5.25rem]">
                <div className="grid gap-x-8 gap-y-5 md:grid-cols-2">
                  {m.chapters.map((c, k) => (<div key={`${c.title}-${k}`}>
                      {c.title ? <p className="text-[0.9375rem] font-bold text-char">{c.title}</p> : null}
                      {c.topics.length ? (<ul className="mt-2 flex flex-col gap-1.5">
                          {c.topics.map((t, j) => (<li key={j} className="flex gap-2.5 text-[0.9375rem] leading-relaxed text-smoke">
                              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-sapphire"/>
                              {t}
                            </li>))}
                        </ul>) : null}
                    </div>))}
                </div>
              </div>) : null}
          </li>);
        })}
    </ol>);
}
