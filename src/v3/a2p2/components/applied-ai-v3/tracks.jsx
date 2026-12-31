"use client";
import { useEffect, useRef, useState } from "react";
import { BadgeCheck, Bot, Briefcase, CalendarCheck, Check, ChevronDown, Database, FileText, Globe2, HeartPulse, IndianRupee, Mail, MapPin, Megaphone, MessageCircle, Plus, Table2, UserRound, Users, Wallet, Wrench, Zap } from "@/v3/a2p2/components/icons";
import { KeepWords } from "@/v3/a2p2/components/site/keep-words";
import { CtaCounsel, SectionHead } from "@/v3/a2p2/components/v9/cta";
import { cn } from "@/v3/lib/utils";
const ICONS = { managers: Briefcase, marketing: Megaphone, hr: Users, bfsi: Wallet, healthcare: HeartPulse, manufacturing: Wrench };
/** a part of the capstone website, by what it is */
const PARTS = { site: Globe2, form: Mail, chat: MessageCircle, data: Database, desk: Table2, status: MapPin, agent: Zap, review: BadgeCheck, summary: FileText, calc: IndianRupee, book: CalendarCheck };
/**
 * "Choose your track" (brochure, pp. 6 and 30 to 59) on the dark stage of the 2027 pages' capstones
 * (../program-2027/capstone-board.tsx): a tile per track, and the open track's capstone in a white card beside its projects, a row
 * per term that opens in place, one at a time. All six tracks are in the HTML, one shown; the closed ones take no room, so a
 * shorter track leaves no gap, and find-in-page can still open them (as in ../v9/faq.tsx). The section has the capstone stage's
 * id, which is what gives it the dark panel and its buttons (fde-v4/fv4.css, program-2027.css).
 */
export function Tracks({ tracks, program, programTitle }) {
    const [active, setActive] = useState(0);
    const root = useRef(null);
    const row = useRef(null);
    const tabs = useRef([]);
    const n = tracks.length;
    // React writes hidden="": the closed tracks become hidden="until-found", so find-in-page and text links reach them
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
    return (<section id="capstone-projects" aria-labelledby="tracks-title" className="v9-panel scroll-mt-[8.5rem]">
      <div className="v9-wrap v9-pad">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead id="tracks-title" tag="6 career tracks" title="Choose Your Career Track" lede="Managers and leaders, marketing, HR, BFSI, healthcare, or manufacturing and supply chain: pick the one closest to your work. Each track has its own projects and its own capstone."/>
          <CtaCounsel intent="brochure" className="self-start lg:self-auto" program={program} programTitle={programTitle}>
            Download Brochure
          </CtaCounsel>
        </div>

        <div ref={row} role="tablist" aria-label="Career tracks" onKeyDown={onKey} className="p27-scroll relative mt-8 flex gap-2 max-lg:snap-x max-lg:snap-proximity max-lg:overflow-x-auto lg:grid lg:grid-cols-3">
          {tracks.map((t, k) => {
            const Icon = ICONS[t.key];
            const on = k === active;
            return (<button key={t.key} ref={(el) => {
                    tabs.current[k] = el;
                }} type="button" role="tab" id={`aai-tab-${k}`} aria-selected={on} aria-controls={`aai-panel-${k}`} tabIndex={on ? 0 : -1} onClick={() => open(k)} className={cn("p27-focus flex items-center gap-3 rounded-[1rem] p-2.5 pr-3 text-left transition-colors duration-200 max-lg:w-[11rem] max-lg:max-w-[72%] max-lg:shrink-0 max-lg:snap-start max-lg:flex-col max-lg:items-start max-lg:gap-4 max-lg:p-3.5", on ? "bg-(--p-accent) text-(--p-night)" : "bg-[rgb(255_255_255/0.05)] text-[#f5f5f7] hover:bg-[rgb(255_255_255/0.1)]")}>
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
          {tracks.map((t, k) => (
        // no padding here: hidden="until-found" keeps an element's own padding
        <div key={t.key} id={`aai-panel-${k}`} role="tabpanel" aria-labelledby={`aai-tab-${k}`} data-track={k} hidden={k !== active} data-on={k === active || undefined} className="p27-panel">
              <Track t={t}/>
            </div>))}
        </div>
      </div>
    </section>);
}
/** the open track (its styles: applied-ai-v3.css, .aat): the capstone's parts as a name and a few words each, the projects as a
 *  sentence and what it gives (client, 31 Dec 2026: the text looked cluttered) */
function Track({ t }) {
    const { capstone: c } = t;
    const p = t.projects;
    return (<div className="aat">
      {/* bg-[#fff] also gives the card the violet accents (program-2027.css) */}
      <div className="aat-cap bg-[#fff]">
        <p className="aat-kicker">{`${t.name} capstone, weeks 21-24`}</p>
        <h3 className="aat-title">
          <KeepWords>{c.title}</KeepWords>
        </h3>
        <p className="aat-short">{c.short}</p>
        <h4 className="aat-sub">What your website includes</h4>
        <ul className="aat-parts">
          {c.includes.map((x) => {
            const Icon = PARTS[x.part];
            return (<li key={x.name}>
                <span aria-hidden className="aat-ico">
                  <Icon strokeWidth={1.9} className="size-[1.125rem]"/>
                </span>
                <span className="min-w-0">
                  <span className="aat-name">{x.name}</span>
                  <span className="aat-line">{x.line}</span>
                </span>
              </li>);
        })}
        </ul>
      </div>

      <div className="aat-terms">
        <h3 className="aat-head">{`${t.name}: projects by term`}</h3>
        <div className="aat-list">
          <Term t={t} n={1} title={p[1].title} open>
            <Do text={p[1].body}/>
            <Get text={p[1].gets}/>
          </Term>
          <Term t={t} n={2} title={p[2].title}>
            <Do text={p[2].body}/>
            <Get text={p[2].gets}/>
          </Term>
          <Term t={t} n={3} title={p[3].title}>
            <Do text={p[3].body}/>
            <Get text={p[3].gets}/>
          </Term>
          <Term t={t} n={4} title="Your AI agent team and your voice agent">
            <p className="aat-label">Your AI agent team: three agents that work like colleagues</p>
            <ul className="aat-agents">
              {t.team.agents.map((a) => (<Agent key={a.name} Icon={Bot}>
                  <span className="font-semibold">{a.name}</span>
                  <span className="block text-[#d9d6e0]">{a.does}</span>
                </Agent>))}
              <Agent Icon={UserRound} last>
                <span className="font-semibold">{t.team.approves}</span>
              </Agent>
            </ul>
            <p className="aat-label mt-4">Your voice agent</p>
            <Do text={t.team.voice}/>
            <Get text={t.team.gets}/>
          </Term>
          <Term t={t} n={5} title={p[5].title}>
            <Do text={p[5].body}/>
            <Get text={p[5].gets}/>
          </Term>
          <Term t={t} n={6} title={p[6].title}>
            <Do text={p[6].body}/>
            <Get text={p[6].gets}/>
          </Term>
          {t.brief ? (<Term t={t} n={7} title={t.brief.title}>
              <Do text={t.brief.body}/>
              <p className="aat-label mt-4">What you do, and what you hand in</p>
              <ol className="aat-agents">
                {t.brief.steps.map((s, i) => (<li key={s.hands}>
                    <span aria-hidden className="aat-dot font-bold tabular-nums">
                      {i + 1}
                    </span>
                    <span className="min-w-0">
                      <span className="font-semibold">{s.hands}</span>
                      <span className="block text-[#d9d6e0]">{s.does}</span>
                    </span>
                  </li>))}
              </ol>
            </Term>) : null}
        </div>
        <div className="aat-own">
          <span aria-hidden className="aat-dot aat-dot--on">
            <Plus strokeWidth={2.2} className="size-[1.125rem]"/>
          </span>
          <p>
            <span className="aat-own-t">Bring your own project</span>
            Use one from your own work or business for any term, and as your capstone.
          </p>
        </div>
      </div>
    </div>);
}
/** one term's project; the rows of a track share a name, so opening one closes the other */
function Term({ t, n, title, open, children }) {
    return (<details name={`aai-${t.key}`} open={open} className="group rounded-[1rem] bg-[rgb(255_255_255/0.07)] transition-colors duration-200 open:bg-[rgb(255_255_255/0.11)] hover:bg-[rgb(255_255_255/0.11)]">
      <summary className="aat-row p27-focus flex cursor-pointer list-none items-center gap-3 rounded-[1rem] px-3.5 py-2.5 [&::-webkit-details-marker]:hidden">
        <span className="shrink-0 rounded-full bg-[rgb(255_255_255/0.1)] px-2.5 py-1 text-[0.75rem] leading-none font-semibold whitespace-nowrap text-(--p-accent)">{`Term ${n}`}</span>
        <span className="min-w-0 flex-1 text-[1rem] leading-snug font-semibold tracking-[-0.01em] text-balance">
          <KeepWords>{title}</KeepWords>
        </span>
        <ChevronDown aria-hidden strokeWidth={2.2} className="size-5 shrink-0 text-[#c9c4d4] transition-transform duration-200 group-open:rotate-180"/>
      </summary>
      <div className="aat-open">{children}</div>
    </details>);
}
function Do({ text }) {
    return <p className="aat-do">{text}</p>;
}
function Get({ text }) {
    return (<div className="aat-get">
      <Check aria-hidden strokeWidth={2.8} className="mt-0.5 size-4 shrink-0 text-(--p-accent)"/>
      <p>
        <span className="aat-label">What you get</span>
        <span className="block">{text}</span>
      </p>
    </div>);
}
function Agent({ Icon, last, children }) {
    return (<li>
      <span aria-hidden className={cn("aat-dot", last && "aat-dot--on")}>
        <Icon strokeWidth={1.9} className="size-[1.125rem]"/>
      </span>
      <span className="min-w-0">{children}</span>
    </li>);
}
