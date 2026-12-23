// Private copy for the FDE Career Transition page (22 Dec 2026), from src/components/site/skill-jump.tsx: this branch's own copy serves its other pages unchanged.
"use client";
import { usePathname } from "next/navigation";
import { Fragment, useEffect, useRef, useState } from "react";
import { BarChart3, BrainCircuit, Briefcase, Check, Cloud, Code2, Cpu, Database, Globe2, Layers, LineChart, Network, Rocket, Shield, Sparkles, Target, UserRound, Wrench, Zap } from "@/v3/components/icons";
import { defaultJump } from "@/v3/content/skill-jump";
/**
 * Footer motion graphic: "close the skill gap". A product-style UI sequence, CSS only.
 * A "Today" role card is wired to a "Next" role card by a thin rail. Four skill blocks snap onto the
 * rail one by one (the program's own skills, see content/skill-jump.ts) as a sapphire line fills along it
 * and each block gets a green check. When the line reaches the far card it lifts with a sapphire ring,
 * an "Offer received" chip appears and a rising sparkline draws in. 6s loop (skill-jump-fast.css): build, 3s hold,
 * cross-fade back to the start. Animates transform and opacity (plus stroke-dashoffset for the line).
 * Base styles are the finished state, so prefers-reduced-motion just drops the animations.
 * The loop starts the first time the band scrolls into view and pauses while it is off-screen.
 * Layout: horizontal (blocks alternate above/below the rail) from a 52rem container, vertical below.
 */
const ICONS = {
    code: Code2,
    database: Database,
    brain: BrainCircuit,
    sparkles: Sparkles,
    cloud: Cloud,
    layers: Layers,
    wrench: Wrench,
    rocket: Rocket,
    shield: Shield,
    globe: Globe2,
    network: Network,
    cpu: Cpu,
    chart: BarChart3,
    trend: LineChart,
    target: Target,
    briefcase: Briefcase,
    zap: Zap,
};
const SIDES = ["up", "down", "up", "down"];
const STEPS = ["Live classes", "Projects", "Mentor reviews"];
/** this page stays exactly as it is (client, 9 Dec 2026), so it keeps the first, slower loop */
const UNCHANGED = "/datascience/bangalore/data-science-course-training-in-bangalore";
/** `scrub`: the build is driven by scroll (ScrollGate's --pin-p) instead of playing on a loop. */
/** `cta`: shown in place of the closing line (e.g. a "Check Your AI Skill Gap Now" button). */
export function SkillJump({ className, data = defaultJump, scrub = false, cta }) {
    const skills = data.skills.map((k, i) => ({ name: k.name, Icon: ICONS[k.icon], side: SIDES[i] }));
    const label = `From today's ${data.from} role to ${data.to}: ${data.skills.map((k) => k.name).join(", ")} are added one by one, closing the skill gap, and the journey ends with an offer received.`;
    const ref = useRef(null);
    const [run, setRun] = useState(0);
    const [paused, setPaused] = useState(false);
    const fast = usePathname() !== UNCHANGED && !scrub;
    useEffect(() => {
        const el = ref.current;
        if (!el || typeof IntersectionObserver === "undefined")
            return;
        let first = true;
        const io = new IntersectionObserver(([e]) => {
            setPaused(!e.isIntersecting);
            if (e.isIntersecting && first) {
                first = false;
                setRun((n) => n + 1); // remount the scene so the loop starts fresh on first view
            }
        }, { threshold: 0.2 });
        io.observe(el);
        return () => io.disconnect();
    }, []);
    return (<figure ref={ref} className={`sj ${scrub ? "sj--scrub" : ""} ${fast ? "sj--fast" : ""} ${className ?? ""}`} data-paused={paused && !scrub ? "true" : undefined}>
      <div className="sj-stage" role="img" aria-label={label}>
        <div key={run} className="sj-scene" aria-hidden="true">
          {/* ── Today ── */}
          <div className="sj-card sj-from">
            <div className="sj-top">
              <span className="sj-av">
                <UserRound strokeWidth={1.75}/>
              </span>
              <span className="sj-who">
                <span className="sj-lbl">Today</span>
                <span className="sj-role">{data.from}</span>
              </span>
            </div>
            <span className="sj-chip sj-chip--mute">4 skills to go</span>
            <svg className="sj-spark" viewBox="0 0 160 36" fill="none">
              <path d="M2 30 H158" stroke="#d6d6cf" strokeWidth="1"/>
              <path d="M4 25 C 30 24, 46 26.5, 70 25.5 S 118 24, 154 25" stroke="#B4B4B0" strokeWidth="2" strokeLinecap="round"/>
              <circle cx="154" cy="25" r="3" fill="#B4B4B0"/>
            </svg>
            <span className="sj-port sj-port--out"/>
          </div>

          {/* ── the track ── */}
          <div className="sj-track">
            <div className="sj-head">
              <span className="sj-head-a">Skill gap</span>
              <span className="sj-head-b">Skills built</span>
            </div>
            <div className="sj-lane">
              <span className="sj-seg sj-seg-0">
                <span className="sj-fill"/>
              </span>
              {skills.map(({ name, Icon, side }, i) => (<Fragment key={name}>
                  <span className={`sj-node sj-node--${side} sj-n${i + 1}`}>
                    <span className="sj-dot"/>
                    <span className="sj-dot-on"/>
                    <span className="sj-stem"/>
                    <span className="sj-slot">
                      <span className="sj-skill">
                        <span className="sj-ico">
                          <Icon strokeWidth={2}/>
                        </span>
                        <span className="sj-name">{name}</span>
                        <span className="sj-chk">
                          <Check strokeWidth={3}/>
                        </span>
                      </span>
                    </span>
                  </span>
                  <span className={`sj-seg sj-seg-${i + 1}`}>
                    <span className="sj-fill"/>
                  </span>
                </Fragment>))}
            </div>
            <div className="sj-steps">
              {STEPS.map((s) => (<span key={s}>{s}</span>))}
            </div>
          </div>

          {/* ── Next ── */}
          <div className="sj-card sj-to">
            <span className="sj-ring"/>
            <div className="sj-top">
              <span className="sj-av sj-av--next">
                <UserRound strokeWidth={1.75}/>
              </span>
              <span className="sj-who">
                <span className="sj-lbl">Next</span>
                <span className="sj-role">{data.to}</span>
              </span>
            </div>
            <span className="sj-chip sj-chip--ok">
              Offer received
              <Check strokeWidth={3}/>
            </span>
            <svg className="sj-spark" viewBox="0 0 160 36" fill="none">
              <defs>
                <linearGradient id="sj-spark-fill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#1F4FE0" stopOpacity="0.16"/>
                  <stop offset="1" stopColor="#1F4FE0" stopOpacity="0"/>
                </linearGradient>
              </defs>
              <path d="M2 30 H158" stroke="#d6d6cf" strokeWidth="1"/>
              <path className="sj-area" d="M4 28 C 26 27.5, 40 25, 58 22 S 92 18, 108 13 S 138 7, 154 5 V 30 H 4 Z" fill="url(#sj-spark-fill)"/>
              <path className="sj-line" pathLength={1} d="M4 28 C 26 27.5, 40 25, 58 22 S 92 18, 108 13 S 138 7, 154 5" stroke="#1F4FE0" strokeWidth="2" strokeLinecap="round"/>
              <circle className="sj-end" cx="154" cy="5" r="3.5" fill="#FF5B1F"/>
            </svg>
            <span className="sj-port sj-port--in"/>
            <span className="sj-port sj-port--in sj-port-on"/>
          </div>
        </div>
      </div>
      {cta ? <div className="sj-cta">{cta}</div> : <figcaption className="sj-caption">Close the skill gap. Make the jump.</figcaption>}
    </figure>);
}
