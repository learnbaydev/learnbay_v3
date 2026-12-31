"use client";
import { useRef, useState } from "react";
import { CircleAlert, Hammer, MonitorPlay } from "@/v3/a2p2/components/icons";
import { KeepWords } from "@/v3/a2p2/components/site/keep-words";
import { CtaCounsel, SectionHead } from "@/v3/a2p2/components/v9/cta";
import { cn } from "@/v3/lib/utils";
import { iconOf, ToolPill } from "@/v3/a2p2/components/program-2027/marks";
/**
 * The 12 capstones a learner picks one from, on the dark stage of the FDE and cloud pages' capstone sections. Each shows what
 * the brochure prints: the challenge, what you build, what you show and the tools. All 12 are in the HTML, one shown.
 */
export function CapstoneBoard({ copy: c, capstones, program, programTitle }) {
    const list = c.areas.flatMap((a) => a.items.map((title) => ({ ...capstones.find((x) => x.title === title), area: a.label })));
    const [active, setActive] = useState(0);
    const row = useRef(null);
    const tabs = useRef([]);
    const open = (k) => {
        setActive(k);
        const el = row.current;
        const tab = tabs.current[k];
        if (el && tab && el.scrollWidth > el.clientWidth + 1)
            el.scrollTo({ left: tab.offsetLeft - 4, behavior: "smooth" });
    };
    const onKey = (e) => {
        const n = list.length;
        const to = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: n - 1 }[e.key];
        if (to === undefined)
            return;
        e.preventDefault();
        const k = (to + n) % n;
        open(k);
        tabs.current[k]?.focus({ preventScroll: true });
    };
    return (<section id="capstone-projects" aria-labelledby="capstones-title" className="v9-panel scroll-mt-[8.5rem]">
      <div className="v9-wrap v9-pad">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHead id="capstones-title" tag="Your capstone" title={c.title} lede={c.lede}/>
          <CtaCounsel intent="brochure" className="self-start lg:self-auto" program={program} programTitle={programTitle}>
            Download Brochure
          </CtaCounsel>
        </div>

        <div ref={row} role="tablist" aria-label="Capstones" onKeyDown={onKey} className="p27-scroll relative mt-8 flex gap-2 max-lg:snap-x max-lg:snap-proximity max-lg:overflow-x-auto lg:grid lg:grid-cols-3 xl:grid-cols-4">
          {list.map((x, k) => {
            const Icon = iconOf(x.title);
            const on = k === active;
            return (
            // phones: icon and area on top, the name under them over the tile's full width in even lines, so a name of any
            // length reads as one title (client, 30 Dec 2026); laptops: the icon beside the name, as before
            <button key={x.title} ref={(el) => {
                    tabs.current[k] = el;
                }} type="button" role="tab" id={`p27cap-tab-${k}`} aria-selected={on} aria-controls={`p27cap-panel-${k}`} tabIndex={on ? 0 : -1} onClick={() => open(k)} className={cn("p27-focus flex items-center gap-3 rounded-[1rem] p-2.5 pr-3 text-left transition-colors duration-200 max-lg:grid max-lg:grid-cols-[auto_minmax(0,1fr)] max-lg:grid-rows-[auto_1fr] max-lg:gap-x-2.5 max-lg:gap-y-4 max-lg:p-3.5 max-lg:w-[14rem] max-lg:max-w-[78%] max-lg:shrink-0 max-lg:snap-start", on ? "bg-(--p-accent) text-(--p-night)" : "bg-[rgb(255_255_255/0.05)] text-[#f5f5f7] hover:bg-[rgb(255_255_255/0.1)]")}>
                <span aria-hidden className={cn("inline-flex size-10 shrink-0 items-center justify-center rounded-[0.75rem]", on ? "bg-(--p-night) text-(--p-accent)" : "bg-[rgb(255_255_255/0.08)] text-(--p-accent)")}>
                  <Icon strokeWidth={1.8} className="size-5"/>
                </span>
                <span className="min-w-0 max-lg:contents">
                  <span className="block text-[0.9375rem] leading-tight font-semibold tracking-[-0.01em] max-lg:col-span-2 max-lg:row-start-2 max-lg:self-end max-lg:text-[1.0625rem] max-lg:leading-[1.2] max-lg:font-bold text-balance max-lg:tracking-[-0.02em]"><KeepWords>{x.title}</KeepWords></span>
                  <span className={cn("mt-1 block text-[0.75rem] leading-tight max-lg:col-start-2 max-lg:row-start-1 max-lg:mt-0 max-lg:self-center max-lg:text-[0.8125rem] max-lg:font-medium", on ? "text-(--p-night)" : "text-(--p-mute)")}>{x.area}</span>
                </span>
              </button>);
        })}
        </div>

        <div className="mt-3 grid rounded-[1.75rem] bg-(--p-card) p-3 sm:p-4">
          {list.map((x, k) => {
            const on = k === active;
            return (<div key={x.title} id={`p27cap-panel-${k}`} role="tabpanel" aria-labelledby={`p27cap-tab-${k}`} inert={(!on) ? "" : undefined} data-on={on || undefined} className={cn("p27-panel flex min-w-0 flex-col gap-4 [grid-area:1/1]", !on && "max-lg:hidden lg:invisible")}>
                <div className="flex flex-col gap-4 p-2 sm:p-3 lg:flex-row lg:items-center lg:justify-between lg:gap-8">
                  <h3 className="min-w-0 text-[clamp(1.5rem,1.2rem+1.1vw,2.25rem)] leading-[1.1] font-bold tracking-[-0.035em] text-balance text-[#f5f5f7]"><KeepWords>{x.title}</KeepWords></h3>
                  <ul aria-label="Tools" className="flex flex-wrap gap-1.5 lg:max-w-[46%] lg:justify-end">
                    {x.tools.map((t) => (<ToolPill key={t} name={t} dark/>))}
                  </ul>
                </div>
                <div className="grid flex-1 gap-3 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.3fr)_minmax(0,0.85fr)]">
                  <Part Icon={CircleAlert} head="The challenge" className="bg-[rgb(255_255_255/0.08)] text-[#f5f5f7]" icon="bg-[rgb(255_255_255/0.12)] text-(--p-accent)">
                    {x.challenge}
                  </Part>
                  <Part Icon={Hammer} head="What you will build" className="bg-[#fff] text-[#1d1d1f]" icon="bg-(--p-ink) text-white">
                    {x.build}
                  </Part>
                  <Part Icon={MonitorPlay} head="What you will show" className="bg-(--p-accent) text-(--p-night)" icon="bg-(--p-night) text-(--p-accent)">
                    {x.show}
                  </Part>
                </div>
              </div>);
        })}
        </div>
      </div>
    </section>);
}
function Part({ Icon, head, children, className, icon }) {
    return (<div className={cn("flex gap-3.5 rounded-[1.25rem] p-5 lg:flex-col lg:gap-4 lg:p-6", className)}>
      <span aria-hidden className={cn("inline-flex size-10 shrink-0 items-center justify-center rounded-full", icon)}>
        <Icon strokeWidth={1.9} className="size-5"/>
      </span>
      <div className="min-w-0">
        <p className="text-[0.875rem] font-semibold opacity-80">{head}</p>
        <p className="mt-1 text-[1.0625rem] leading-snug font-semibold tracking-[-0.01em] text-pretty"><KeepWords>{children}</KeepWords></p>
      </div>
    </div>);
}
