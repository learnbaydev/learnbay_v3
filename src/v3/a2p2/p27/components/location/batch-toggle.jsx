"use client";
import { useId, useState } from "react";
import { Building2, CalendarDays, Clock, MonitorPlay } from "@/v3/a2p2/components/icons";
import { Dot } from "@/v3/a2p2/components/v9/cta";
import { cn } from "@/v3/lib/utils";
import { DEMO_ID, DemoLink, VISIT_ID } from "@/v3/a2p2/components/location/demo-form";
import { DEMO_EVENT } from "@/v3/a2p2/p27/components/location/skill-gap-cta";
/**
 * Batches & timings: one switch between Live Online and the BTM classroom / hybrid, each with its
 * schedule, next dates (when Learnbay has published them), the seat cap and the matching next step.
 * Both panels are in the server HTML (the inactive one is hidden), so crawlers read all timings.
 */
export function BatchToggle({ s, dates, classroomDemo, }) {
    const [tab, setTab] = useState("online");
    const uid = useId();
    const tabs = [
        { id: "online", label: s.online.title },
        { id: "classroom", label: s.classroom.title },
    ];
    const move = (dir) => {
        const i = tabs.findIndex((t) => t.id === tab);
        const next = tabs[(i + dir + tabs.length) % tabs.length].id;
        setTab(next);
        document.getElementById(`${uid}-tab-${next}`)?.focus();
    };
    return (<div className="mt-3 rounded-[1.75rem] bg-white p-5 ring-1 ring-hair sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h3 className="flex items-center gap-2 text-xl font-bold tracking-[-0.02em]">
            <CalendarDays aria-hidden strokeWidth={1.9} className="size-5 text-sapphire"/>
            Batches &amp; timings
          </h3>
          <p className="mt-1 text-[0.9375rem] text-smoke">{s.flexi}</p>
        </div>
        {/* the "25 seats per batch · batches filling" pill was removed at the client's request (3 Dec 2026);
            seat counts still show on each batch row */}
      </div>

      {/* segmented switch: a white pill slides under the chosen mode */}
      <div role="tablist" aria-label="Choose how you learn" className="relative mt-6 grid w-full grid-cols-2 rounded-full bg-white p-1 shadow-[0_2px_8px_-4px_rgb(17_17_20/0.12)] ring-1 ring-[#e3e3df] sm:w-[26rem]">
        <span aria-hidden className="absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-char shadow-[0_1px_2px_rgb(17_17_20/0.3),0_6px_14px_-8px_rgb(17_17_20/0.5)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none" style={{ transform: tab === "online" ? "translateX(0)" : "translateX(100%)" }}/>
        {tabs.map((t) => {
            const on = tab === t.id;
            const Icon = t.id === "online" ? MonitorPlay : Building2;
            return (<button key={t.id} id={`${uid}-tab-${t.id}`} role="tab" type="button" aria-selected={on} aria-controls={`${uid}-panel-${t.id}`} tabIndex={on ? 0 : -1} onClick={() => setTab(t.id)} onKeyDown={(e) => {
                    if (e.key === "ArrowRight")
                        move(1);
                    if (e.key === "ArrowLeft")
                        move(-1);
                }} className={cn("relative z-10 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full px-2 text-[0.8125rem] leading-tight font-semibold whitespace-nowrap transition-colors duration-200 sm:gap-2 sm:px-3 sm:text-[0.9375rem]", on ? "text-white" : "text-smoke hover:text-char")}>
              <Icon aria-hidden strokeWidth={2} className={cn("size-[1.125rem] shrink-0 transition-colors max-[400px]:hidden", on ? "text-white" : "text-smoke/70")}/>
              {t.label}
            </button>);
        })}
      </div>

      {tabs.map((t) => {
            const panel = t.id === "online" ? s.online : s.classroom;
            const list = dates[t.id];
            return (<div key={t.id} id={`${uid}-panel-${t.id}`} role="tabpanel" aria-labelledby={`${uid}-tab-${t.id}`} hidden={tab !== t.id} className="mt-5">
            <ul className="grid gap-2 sm:grid-cols-2">
              {panel.rows.map((r) => (<li key={r.label} className="flex items-start gap-3 rounded-[1.125rem] bg-canvas p-4">
                  <span aria-hidden className="inline-flex size-9 shrink-0 items-center justify-center rounded-[0.75rem] bg-white text-sapphire">
                    <Clock strokeWidth={1.9} className="size-[1.125rem]"/>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-bold tracking-[-0.01em]">{r.label}</span>
                      {/* the seat cap only, which is always true (client, 7 Dec 2026: no seats-left counts) */}
                      {r.batch && s.seats > 0 ? (<span className="inline-flex items-center rounded-full bg-sapphire-tint px-2 py-0.5 text-[0.75rem] font-bold text-sapphire-deep">
                          {s.seats} seats per batch
                        </span>) : null}
                    </span>
                    <span className="mt-0.5 block text-[0.9375rem] leading-snug text-smoke">{r.detail}</span>
                  </span>
                </li>))}
            </ul>

            <div className="mt-4">
              <p className="text-sm font-semibold text-smoke">Next batches</p>
              {list.length ? (<ul className="mt-2 flex flex-wrap gap-2">
                  {list.map((b) => (<li key={b.start + b.kind} className="inline-flex items-center gap-2 rounded-full bg-sapphire-tint px-3.5 py-1.5 text-sm font-semibold text-sapphire-deep">
                      <time dateTime={b.start}>{b.label}</time>
                      <span className="font-medium text-sapphire-deep/75">
                        · {b.kind}
                        {b.time ? ` · ${b.time}` : ""}
                      </span>
                    </li>))}
                </ul>) : (<p className="mt-1 text-[0.9375rem] text-char">New dates are being finalised. Ask us on WhatsApp to hear first.</p>)}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2">
              {t.id === "online" ? (
                // opens the skill-gap popup (see SkillGapPopupHost), same as every "Check Your AI Skill Gap"
                <DemoLink target={DEMO_ID} className="v9-cta v9-cta--sm">
                  Check Your AI Skill Gap
                  <Dot />
                </DemoLink>) : classroomDemo || s.classroom.demo ? (<button type="button" aria-haspopup="dialog" onClick={() => window.dispatchEvent(new CustomEvent(DEMO_EVENT))} className="v9-cta v9-cta--sm">
                  {s.classroom.cta ?? "Book a Hybrid Demo"}
                  <Dot />
                </button>) : (<DemoLink target={VISIT_ID} className="v9-cta v9-cta--sm">
                  {s.classroom.cta ?? "Visit BTM & Hold Your Seat"}
                  <Dot />
                </DemoLink>)}
            </div>
          </div>);
        })}
    </div>);
}
