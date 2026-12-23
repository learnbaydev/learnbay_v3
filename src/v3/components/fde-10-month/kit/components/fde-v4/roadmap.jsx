// Private copy for the FDE Career Transition page (22 Dec 2026), from src/components/fde-v4/roadmap.tsx: this branch's own copy serves its other pages unchanged.
"use client";
import { useEffect, useRef } from "react";
import { BrainCircuit, Briefcase, Check, Cloud, Code2, Database, Sparkles, UserRound } from "@/v3/components/icons";
import { SKILLS } from "@/v3/components/fde-v4/roadmap-skills";
/**
 * FDE V4 skills roadmap under the hero (client, 8 Dec 2026: their file "Forward Deployed Engineer Roadmap", board
 * "Skills roadmap from the syllabus", replacing V1's SkillJump on V4 only): the "Today" card, a line with the six
 * syllabus skills alternating above and below it, and the "Goal" card.
 * Styled as the Bangalore AI city page's skill graphic since 9 Dec 2026 (client: "this looks so clutter, keep the
 * content same but follow the design style that you have used in the AI banagalore city page"): a soft inset stage
 * with a faded dot grid, white cards (the role under the avatar row, so "Forward Deployed Engineer" keeps to two lines) with a small trend line, a dashed rail, compact
 * skill blocks with an icon tile, and a blue ring on the goal card. Same words as before.
 * The build plays on its own loop, as the Bangalore graphic does (client, 9 Dec 2026: "Loop like Bangalore"): the line
 * fills, each skill lights and gets a green tick as the line reaches it, the goal card rings, it holds, fades and
 * starts again (6s, roadmap.css). It starts the first time the board is on screen and pauses while it is off screen.
 * With no script or with reduced motion it shows the finished board. Below 64rem it stacks vertically. The skill-gap ask and button under it come from ./skill-check.tsx.
 */
const STEPS = ["Live classes", "Projects", "Mentor reviews"];
/** one icon per skill, in SKILLS order (the Bangalore graphic's icon tiles) */
const ICONS = [Code2, Sparkles, Database, BrainCircuit, Cloud, Briefcase];
/** node positions along the line from 80rem: a little wider around "Deployment & LLMOps", the longest block, so it
 *  clears "Enterprise RAG" on the same side at 1280 to 2560 (even spacing left them 3px apart at 1280) */
const AT = [0.13, 0.27, 0.41, 0.55, 0.715, 0.86];
export function FdeV4Roadmap({ skills = SKILLS, icons = ICONS, from = "Software Developer", goal = "Forward Deployed Engineer", duration = "12 months", terms, heading } = {}) {
    const Head = heading ? "h2" : "p";
    const n = skills.length;
    const ref = useRef(null);
    // arm the loop paused at its empty start (no finished board flashing before it), play it while on screen
    // (data-run / data-paused, read by roadmap.css)
    useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
        el.setAttribute("data-paused", "");
        el.setAttribute("data-run", "");
        const io = new IntersectionObserver(([e]) => el.toggleAttribute("data-paused", !e.isIntersecting), { threshold: 0.2 });
        io.observe(el);
        return () => io.disconnect();
    }, []);
    return (<figure ref={ref} className="fv4r" aria-labelledby="fv4r-title">
      <div className="fv4r-board">
        <Head id="fv4r-title" className="fv4r-head">
          {heading ?? "Skills you'll build"}
        </Head>

        <div className="fv4r-card fv4r-from">
          <div className="fv4r-top">
            <span className="fv4r-av" aria-hidden>
              <UserRound strokeWidth={1.75}/>
            </span>
            <span className="fv4r-lbl">Today</span>
          </div>
          <p className="fv4r-role">{from}</p>
          <span className="fv4r-chip">{n} skills to build</span>
          <svg className="fv4r-spark" viewBox="0 0 160 36" fill="none" aria-hidden>
            <path d="M2 30 H158" stroke="#d6d6cf" strokeWidth="1"/>
            <path d="M4 25 C 30 24, 46 26.5, 70 25.5 S 118 24, 154 25" stroke="#B4B4B0" strokeWidth="2" strokeLinecap="round"/>
            <circle cx="154" cy="25" r="3" fill="#B4B4B0"/>
          </svg>
        </div>

        <div className="fv4r-track">
          <span className="fv4r-line" aria-hidden>
            <span className="fv4r-fill"/>
          </span>
          <span className="fv4r-start" aria-hidden/>
          <span className="fv4r-end" aria-hidden/>
          <ol className="fv4r-list">
            {skills.map((s, i) => {
            const Icon = icons[i] ?? Code2;
            return (<li key={s} className="fv4r-step" data-side={i % 2 ? "down" : "up"} style={{ "--i": i, "--t": (i + 1) / (n + 1), "--t2": AT[i] ?? (i + 1) / (n + 1) }}>
                  <span className="fv4r-node" aria-hidden/>
                  <span className="fv4r-stem" aria-hidden/>
                  <span className="fv4r-pill">
                    <span className="fv4r-ico" aria-hidden>
                      <Icon strokeWidth={2}/>
                    </span>
                    {terms?.[i] ? (<span className="fv4r-txt">
                        <span>{s}</span>
                        <span className="fv4r-term">{terms[i]}</span>
                      </span>) : (<span>{s}</span>)}
                    <span className="fv4r-chk" aria-hidden>
                      <Check strokeWidth={3}/>
                    </span>
                  </span>
                </li>);
        })}
          </ol>
        </div>

        <div className="fv4r-card fv4r-to">
          <span className="fv4r-glow" aria-hidden/>
          <div className="fv4r-top">
            <span className="fv4r-av fv4r-av--goal" aria-hidden>
              <UserRound strokeWidth={1.75}/>
            </span>
            <span className="fv4r-lbl">Goal</span>
          </div>
          <p className="fv4r-role">{goal}</p>
          <span className="fv4r-chip fv4r-chip--goal">
            Target role
            <Check strokeWidth={3} aria-hidden/>
          </span>
          <svg className="fv4r-spark" viewBox="0 0 160 36" fill="none" aria-hidden>
            <defs>
              <linearGradient id="fv4r-spark-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1F4FE0" stopOpacity="0.16"/>
                <stop offset="1" stopColor="#1F4FE0" stopOpacity="0"/>
              </linearGradient>
            </defs>
            <path d="M2 30 H158" stroke="#d6d6cf" strokeWidth="1"/>
            <path className="fv4r-area" d="M4 28 C 26 27.5, 40 25, 58 22 S 92 18, 108 13 S 138 7, 154 5 V 30 H 4 Z" fill="url(#fv4r-spark-fill)"/>
            <path className="fv4r-trend" d="M4 28 C 26 27.5, 40 25, 58 22 S 92 18, 108 13 S 138 7, 154 5" stroke="#1F4FE0" strokeWidth="2" strokeLinecap="round"/>
            <circle className="fv4r-tip" cx="154" cy="5" r="3.5" fill="#FF5B1F"/>
          </svg>
        </div>

        <p className="fv4r-steps">
          <span className="fv4r-dur">{duration}</span>
          {STEPS.map((s) => (<span key={s} className="fv4r-sep">
              {s}
            </span>))}
        </p>
      </div>
    </figure>);
}
