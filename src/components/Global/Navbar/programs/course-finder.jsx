"use client";
import { useState } from "react";
import { BarChart3, Briefcase, CloudUpload, Code2 } from "./icons";
import { Dot } from "./icons";
import { findCourse, finderWork, finderYears, homeOf, oneStep } from "./menu";
import { cn } from "@/v3/lib/utils";
export const menuIcon = { code: Code2, chart: BarChart3, briefcase: Briefcase, cloud: CloudUpload };
/** Two answers, one program. `show` opens the category the answer belongs to. */
export function useCourseFinder(show) {
    const [work, setWork] = useState(null);
    const [years, setYears] = useState(null);
    const match = work ? findCourse(work, years) : null;
    const answer = (w, y) => {
        setWork(w);
        setYears(y);
        const m = findCourse(w, y);
        show(m?.category ?? homeOf[w], m);
    };
    return { work, years, setYears, match, answer };
}
const pill = "min-h-10 rounded-[0.75rem] bg-white px-2 text-[0.875rem] font-semibold text-char ring-1 ring-hair transition-colors duration-150 enabled:hover:ring-sapphire aria-pressed:bg-sapphire aria-pressed:text-white aria-pressed:ring-sapphire disabled:opacity-40";
/** The finder's two questions and its answer; `large` is the phones' bottom sheet. */
export function CourseFinder({ finder: { work, years, setYears, match, answer }, onNavigate, large }) {
    const cls = cn(pill, large && "min-h-12 text-[0.9375rem]");
    return (<div className="flex flex-col gap-3">
      <div role="group" aria-label="I work in" className="grid grid-cols-2 gap-1.5">
        <p aria-hidden className="col-span-2 text-[0.8125rem] text-smoke">I work in</p>
        {finderWork.map((w) => (
        // a new field starts the second question again
        <button key={w.id} type="button" aria-pressed={work === w.id} onClick={() => answer(w.id, work === null ? years : null)} className={cn(cls, w.id === "systems" && "col-span-2")}>
            {w.label}
          </button>))}
      </div>
      <div role="group" aria-label="Experience" className="grid grid-cols-2 gap-1.5">
        <p aria-hidden className="col-span-2 text-[0.8125rem] text-smoke">Experience in years</p>
        {finderYears.map((y, i) => (<button key={y} type="button" aria-label={i ? `${y} years` : y} aria-pressed={years === i} disabled={oneStep(work)} onClick={() => (work ? answer(work, i) : setYears(i))} className={cls}>
            {i ? y : "Under 1"}
          </button>))}
      </div>
      {/* the answer keeps its room, so nothing moves when it arrives */}
      <div aria-live="polite" className="flex min-h-[3.75rem] flex-col justify-center text-[0.8125rem] leading-snug text-smoke">
        {match?.program ? (<a href={match.program.href} onClick={onNavigate} className="pm-match flex min-h-[3.75rem] items-center justify-between gap-2 rounded-[1rem] bg-sapphire py-2 pr-2 pl-3.5 text-white">
            <span className="min-w-0">
              <span className="block text-[0.75rem] text-white/85">Your best match</span>
              <span className="block text-[0.875rem] leading-tight font-bold">{match.program.title}</span>
            </span>
            <Dot />
          </a>) : match ? (<p>These programs fit. Pick the one for your job.</p>) : null}
      </div>
    </div>);
}
/** One line under a program's name: how long, and who it is for; its tag beside it. */
export function ProgramLine({ program: p, best }) {
    const [length, ...who] = p.line.split(", ");
    return (<span className="mt-0.5 flex flex-wrap items-center gap-x-2 text-[0.8125rem] leading-snug text-smoke">
      <span>
        <span className="font-semibold whitespace-nowrap text-sapphire">{length}</span>
        {who.length ? `, ${who.join(", ")}` : null}
      </span>
      <ProgramTag program={p} best={best}/>
    </span>);
}
export function ProgramTag({ program: p, best }) {
    const tag = best ? "Best match" : p.tag;
    return tag ? <span className={cn("shrink-0 rounded-full px-1.5 py-px text-[0.6875rem] font-semibold whitespace-nowrap text-white", best ? "bg-sapphire" : "bg-flame-deep")}>{tag}</span> : null;
}
