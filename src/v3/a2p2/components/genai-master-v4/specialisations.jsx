"use client";
import { useEffect, useRef, useState } from "react";
import { Briefcase, Check, ChevronDown, HeartPulse, Megaphone, Plus, Users, Wallet, Wrench } from "@/v3/a2p2/components/icons";
import { ToolPill } from "@/v3/a2p2/components/program-2027/marks";
import { KeepWords } from "@/v3/a2p2/components/site/keep-words";
import { CtaCounsel, SectionHead } from "@/v3/a2p2/components/v9/cta";
import { cn } from "@/v3/lib/utils";
const ICONS = { hr: Users, bfsi: Wallet, manufacturing: Wrench, marketing: Megaphone, healthcare: HeartPulse };
/**
 * "Choose your specialisation" (brochure, pp. 5 and 36 to 51) on the dark stage of the 2027 pages' capstones, built as the tracks
 * of ../applied-ai-v3/tracks.tsx (its .aat styles): a tile per industry, and the open one's roles, topics and systems in a white
 * card beside its three capstones, a row each that opens in place, one at a time. All five are in the HTML, one shown;
 * find-in-page can still open the closed ones.
 */
export function Specialisations({ items, capstones, program, programTitle }) {
    const [active, setActive] = useState(0);
    const root = useRef(null);
    const row = useRef(null);
    const tabs = useRef([]);
    const n = items.length;
    // React writes hidden="": the closed ones become hidden="until-found", so find-in-page and text links reach them
    useEffect(() => {
        root.current?.querySelectorAll("[data-track][hidden]").forEach((el) => el.setAttribute("hidden", "until-found"));
    });
    useEffect(() => {
        const el = root.current;
        if (!el)
            return;
        const onMatch = (e) => {
            const k = e.target.dataset.track;
            if (k != null)
                setActive(Number(k));
        };
        el.addEventListener("beforematch", onMatch, true);
        return () => el.removeEventListener("beforematch", onMatch, true);
    }, []);
    const open = (k) => {
        setActive(k);
        const el = row.current;
        const tab = tabs.current[k];
        // phones: the open tile stays in view in the swipe row (the row scrolls, never the page)
        if (el && tab && el.scrollWidth > el.clientWidth + 1)
            el.scrollTo({ left: tab.offsetLeft - 4, behavior: "smooth" });
    };
    const onKey = (e) => {
        const to = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: n - 1 }[e.key];
        if (to === undefined)
            return;
        e.preventDefault();
        const k = (to + n) % n;
        open(k);
        tabs.current[k]?.focus({ preventScroll: true });
    };
    return (<section id="capstone-projects" aria-labelledby="specialisations-title" className="v9-panel scroll-mt-[8.5rem]">
      <div className="v9-wrap v9-pad">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead id="specialisations-title" tag="5 specialisations" title="Choose the Industry You Know" lede="Each one has its own topics, roles and three capstones. You pick one capstone and make it your own."/>
          <CtaCounsel intent="brochure" className="self-start lg:self-auto" program={program} programTitle={programTitle}>
            Download Brochure
          </CtaCounsel>
        </div>

        <div ref={row} role="tablist" aria-label="Specialisations" onKeyDown={onKey} className="p27-scroll relative mt-8 flex gap-2 max-lg:snap-x max-lg:snap-proximity max-lg:overflow-x-auto lg:grid lg:grid-cols-[1fr_1fr_1.45fr_1fr_1fr]">
          {items.map((t, k) => {
            const Icon = ICONS[t.key];
            const on = k === active;
            return (<button key={t.key} ref={(el) => {
                    tabs.current[k] = el;
                }} type="button" role="tab" id={`gms-tab-${k}`} aria-selected={on} aria-controls={`gms-panel-${k}`} tabIndex={on ? 0 : -1} onClick={() => open(k)} className={cn("p27-focus flex items-center gap-3 rounded-[1rem] p-2.5 pr-3 text-left transition-colors duration-200 max-lg:w-[11rem] max-lg:max-w-[72%] max-lg:shrink-0 max-lg:snap-start max-lg:flex-col max-lg:items-start max-lg:gap-4 max-lg:p-3.5", on ? "bg-(--p-accent) text-(--p-night)" : "bg-[rgb(255_255_255/0.05)] text-[#f5f5f7] hover:bg-[rgb(255_255_255/0.1)]")}>
                <span aria-hidden className={cn("inline-flex size-10 shrink-0 items-center justify-center rounded-[0.75rem]", on ? "bg-(--p-night) text-(--p-accent)" : "bg-[rgb(255_255_255/0.08)] text-(--p-accent)")}>
                  <Icon strokeWidth={1.8} className="size-5"/>
                </span>
                <span className="min-w-0 text-[1rem] leading-tight font-semibold tracking-[-0.01em] text-balance max-lg:mt-auto max-lg:text-[1.0625rem] max-lg:leading-[1.2] max-lg:font-bold max-lg:tracking-[-0.02em]">
                  <KeepWords>{t.name}</KeepWords>
                </span>
              </button>);
        })}
        </div>

        <div ref={root} className="mt-3 rounded-[1.75rem] bg-(--p-card) p-3 sm:p-4">
          {items.map((t, k) => (
        // no padding here: hidden="until-found" keeps an element's own padding
        <div key={t.key} id={`gms-panel-${k}`} role="tabpanel" aria-labelledby={`gms-tab-${k}`} data-track={k} hidden={k !== active} data-on={k === active || undefined} className="p27-panel">
              <One t={t} capstones={t.capstones.map((x) => capstones.find((y) => y.title === x))}/>
            </div>))}
        </div>
      </div>
    </section>);
}
function One({ t, capstones }) {
    return (<div className="aat">
      {/* bg-[#fff] also gives the card the page's accents (program-2027.css) */}
      <div className="aat-cap bg-[#fff]">
        <h3 className="aat-title">
          <KeepWords>{`AI for ${t.name}`}</KeepWords>
        </h3>
        <p className="aat-short">{`For ${t.who}.`}</p>
        <h4 className="aat-sub">Roles to aim for</h4>
        <ul className="aat-parts gms-roles">
          {t.roles.map((r) => (<li key={r}>
              <span aria-hidden className="aat-ico">
                <Briefcase strokeWidth={1.9} className="size-[1.125rem]"/>
              </span>
              <span className="aat-name min-w-0">{r}</span>
            </li>))}
        </ul>
        <h4 className="aat-sub">What you learn in weeks 24-26</h4>
        <ul className="gms-learn">
          {t.learn.map((x) => (<li key={x}>
              <Check aria-hidden strokeWidth={2.8} className="mt-0.5 size-4 shrink-0 text-(--a)"/>
              <span className="min-w-0">
                <KeepWords>{x}</KeepWords>
              </span>
            </li>))}
        </ul>
        <p className="gms-know">
          <span className="font-bold text-[#1d1d1f]">Systems you may know: </span>
          {t.systems.join(", ")}
        </p>
      </div>

      <div className="aat-terms">
        <h3 className="aat-head">Your capstone: choose one of three</h3>
        <div className="aat-list">
          {capstones.map((x, i) => (
        // the rows of a specialisation share a name, so opening one closes the other
        <details key={x.title} name={`gms-${t.key}`} open={i === 0} className="group rounded-[1rem] bg-[rgb(255_255_255/0.07)] transition-colors duration-200 open:bg-[rgb(255_255_255/0.11)] hover:bg-[rgb(255_255_255/0.11)]">
              <summary className="gms-row p27-focus flex cursor-pointer list-none items-center gap-3 rounded-[1rem] px-3.5 py-2.5 [&::-webkit-details-marker]:hidden">
                <span className="min-w-0 flex-1 text-[1.0625rem] leading-snug font-semibold tracking-[-0.01em] text-balance">
                  <KeepWords>{x.title}</KeepWords>
                </span>
                <ChevronDown aria-hidden strokeWidth={2.2} className="size-5 shrink-0 text-[#c9c4d4] transition-transform duration-200 group-open:rotate-180"/>
              </summary>
              <div className="aat-open">
                <p className="aat-label">The challenge</p>
                <p className="aat-do">{x.challenge}</p>
                <p className="aat-label mt-3">What you will build</p>
                <p className="aat-do">{x.build}</p>
                <div className="aat-get">
                  <Check aria-hidden strokeWidth={2.8} className="mt-0.5 size-4 shrink-0 text-(--p-accent)"/>
                  <p>
                    <span className="aat-label">What you will show</span>
                    <span className="block">{x.show}</span>
                  </p>
                </div>
                <ul aria-label="Built with" className="gms-tools">
                  {x.tools.map((y) => (<ToolPill key={y} name={y} dark/>))}
                </ul>
              </div>
            </details>))}
        </div>
        <div className="aat-own">
          <span aria-hidden className="aat-dot aat-dot--on">
            <Plus strokeWidth={2.2} className="size-[1.125rem]"/>
          </span>
          <p>
            <span className="aat-own-t">Bring your own project</span>
            Work on a problem you care about, with expert guidance.
          </p>
        </div>
      </div>
    </div>);
}
