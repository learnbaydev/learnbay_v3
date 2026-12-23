import { BlurFade } from "@/v3/components/ui/blur-fade";
import { SectionHead } from "@/v3/components/v9/cta";
import { cn } from "@/v3/lib/utils";
const FIGURES = [
    ["28.1%", "India's public cloud spending growth in 2026"],
    ["96%", "Forecast growth in AI-optimised cloud infrastructure spending"],
    ["90%", "Tech professionals now using AI at work"],
];
// each step stands a little taller and a little deeper in colour than the one before it; on phones, one short row each
const STEP = [
    "md:min-h-[6.5rem] bg-[#eaf1ff] text-[#1d1d1f]",
    "md:min-h-[8rem] bg-[#d3e2ff] text-[#1d1d1f]",
    "md:min-h-[9.5rem] bg-[#b4ceff] text-[#1d1d1f]",
    "md:min-h-[11rem] bg-[#1f5fe0] text-white",
    "md:min-h-[12.5rem] bg-[#0b2f7d] text-white",
];
const card = "rounded-[1.5rem] bg-[#fff] text-[#1d1d1f] ring-1 ring-black/[0.06] shadow-[0_1px_2px_rgb(0_0_0/0.04)]";
const tones = ["bg-t-yellow", "bg-t-mint", "bg-t-lilac", "bg-t-peach", "bg-t-sky", "bg-t-pink"];
export function CloudRoleNow({ copy: c }) {
    return (<section id="why-now" aria-labelledby="why-now-title" className="v9-panel scroll-mt-[8.5rem]">
      <div className="v9-wrap v9-pad">
        <SectionHead id="why-now-title" tag="Why Cloud & DevOps now?" title={c.title} lede={c.lede}/>

        {c.steps ? (<div className="mt-8 grid gap-3 xl:grid-cols-[minmax(0,1.75fr)_minmax(0,1fr)]">
          <div className={cn(card, "flex flex-col p-5 sm:p-6")}>
            <h3 className="text-[1.0625rem] font-bold tracking-[-0.02em]">{c.stepsHead}</h3>
            <ol className="mt-4 grid flex-1 gap-1.5 md:grid-cols-5 md:items-end md:gap-2">
              {c.steps.map(([name, body], i) => (<li key={name} className="min-w-0">
                  <BlurFade inView delay={i * 0.06} duration={0.35}>
                    <div className={cn("grid min-w-0 grid-cols-[6.5rem_minmax(0,1fr)] items-center gap-x-3 rounded-[0.875rem] px-3.5 py-2.5 md:flex md:flex-col md:items-stretch md:justify-end md:rounded-[1rem] md:px-3 md:py-3", STEP[i])}>
                      {i === 0 ? (<span className="col-span-2 mb-2 w-fit rounded-full bg-[#1f5fe0] px-2.5 py-1 text-[0.75rem] leading-none font-semibold whitespace-nowrap text-white md:mb-auto">You are here</span>) : null}
                      <span className="block text-[1rem] leading-tight font-bold tracking-[-0.02em] [overflow-wrap:break-word]">{name}</span>
                      <span className={cn("block text-[0.8125rem] leading-snug md:mt-1", i > 2 ? "text-white/85" : "text-[#3a3a3f]")}>{body}</span>
                    </div>
                  </BlurFade>
                </li>))}
            </ol>
          </div>
          <div className={cn(card, "flex flex-col p-5 sm:p-6")}>
            <dl className="grid flex-1 max-md:divide-y max-md:divide-[#ececf0] md:max-xl:grid-cols-3 md:max-xl:gap-6 xl:auto-rows-fr xl:divide-y xl:divide-[#ececf0]">
              {FIGURES.map(([n, t]) => (<div key={n} className="grid grid-cols-[6.25rem_minmax(0,1fr)] items-center gap-3 py-3 md:max-xl:grid-cols-1 md:max-xl:content-start md:max-xl:gap-2 md:max-xl:py-0">
                  <dt className="order-2 text-[0.9375rem] leading-snug text-[#55555b]">{t}</dt>
                  <dd className="order-1 text-[2rem] leading-none font-extrabold tracking-[-0.04em] text-[#1f5fe0] tabular-nums">{n}</dd>
                </div>))}
            </dl>
            <p className="mt-3 text-[0.75rem] leading-snug text-[#6e6e73]">Sources: Gartner, June and August 2026. Google Cloud DORA report, 2025.</p>
          </div>
        </div>) : null}

        {c.knowHead ? <h3 className="mt-8 text-[clamp(1.375rem,1.1rem+0.9vw,1.875rem)] leading-tight font-extrabold tracking-[-0.03em]">{c.knowHead}</h3> : null}
        <ul className={cn(c.knowHead ? "mt-5" : "mt-8", "grid gap-3 sm:grid-cols-2 lg:grid-cols-3")}>
          {c.know.map((k, i) => (<li key={k.title} className={cn(card, "flex gap-3.5 p-3.5 sm:p-5")}>
              <span aria-hidden className={cn("inline-flex size-11 shrink-0 items-center justify-center rounded-2xl text-[#1d1d1f]", tones[i])}>
                <k.Icon strokeWidth={1.8} className="size-5"/>
              </span>
              <span className="min-w-0">
                <span className="block text-[1.0625rem] leading-tight font-bold tracking-[-0.02em]">{k.title}</span>
                <span className="mt-1 block text-[0.9375rem] leading-snug text-[#55555b]">{k.body}</span>
              </span>
            </li>))}
        </ul>
      </div>
    </section>);
}
