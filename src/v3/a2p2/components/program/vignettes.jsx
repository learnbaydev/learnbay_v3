import { Check } from "@/v3/a2p2/components/icons";
import { fig } from "@/v3/a2p2/content/assets";
/* Abstract, CSS-built vignettes. They use only real program data (module and project names) or
   neutral placeholders ("Candidate A"); no figures are implied. */
const frame = "rounded-[1.75rem] bg-white p-5 shadow-hover ring-1 ring-black/5 sm:p-7";
const bar = (w, tone = "bg-line") => <span className={`block h-2 rounded-full ${tone}`} style={{ width: w }}/>;
export function LearnVignette({ modules }) {
    return (<div className={frame} aria-hidden>
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-ink">Your live classes</p>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-error-tint px-2.5 py-1 text-xs font-semibold text-error">
          <span className="size-1.5 rounded-full bg-red"/>
          Live
        </span>
      </div>
      <ul className="mt-5 flex flex-col gap-2.5">
        {modules.slice(0, 5).map((m, i) => (<li key={m.title} className="flex items-center gap-3 rounded-[0.875rem] bg-grey-0 px-4 py-3">
            <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-white font-mono text-xs text-ink-soft">{String(i).padStart(2, "0")}</span>
            <span className="min-w-0 flex-1 truncate text-sm font-medium text-ink">{m.title.replace(/^Module \d+ – /, "")}</span>
            <span className="text-xs text-body">{m.duration}</span>
          </li>))}
      </ul>
    </div>);
}
export function BuildVignette({ titles }) {
    return (<div className="grid grid-cols-2 gap-3" aria-hidden>
      {titles.map((t, i) => (<div key={t} className={`${frame} flex min-h-[9.375rem] flex-col justify-between !p-5 ${i % 2 ? "translate-y-6" : ""}`}>
          <span className="text-3xl font-bold tracking-[-0.04em] text-muted-ink">#{i + 1}</span>
          <span className="text-[0.9375rem] leading-snug font-semibold text-ink">{t.trim()}</span>
        </div>))}
    </div>);
}
export function ShipVignette({ tools = [] }) {
    return (<div className="relative" aria-hidden>
      <div className={`${frame} mx-auto max-w-[23.75rem] -rotate-2`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={fig("cert-ai-colab.webp")} alt="" width={360} height={509} loading="lazy" className="w-full rounded-[0.75rem]"/>
      </div>
      <ul className="absolute right-0 bottom-6 flex flex-col gap-2">
        {tools.map((t) => (<li key={t} className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-white shadow-hover">
            {t}
          </li>))}
      </ul>
    </div>);
}
export function HiredVignette({ logos }) {
    return (<ul className="grid grid-cols-3 gap-3 sm:grid-cols-4" aria-label="Companies where alumni work">
      {logos.map((l) => (<li key={l.alt} className="flex aspect-[3/2] items-center justify-center rounded-[1.125rem] bg-white p-4 ring-1 ring-black/5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={l.src} alt={l.alt} width={l.width} height={l.height} loading="lazy" className="max-h-8 w-auto object-contain"/>
        </li>))}
    </ul>);
}
/* Project mocks: what each project produces, drawn abstractly */
export function ProjectMock({ i }) {
    if (i === 0)
        return (<div className={frame} aria-hidden>
        <p className="text-sm font-semibold text-ink">Candidate shortlist</p>
        <ul className="mt-5 flex flex-col gap-3">
          {["Candidate A", "Candidate B", "Candidate C", "Candidate D"].map((c, k) => (<li key={c} className="flex items-center gap-4 rounded-[0.875rem] bg-grey-0 px-4 py-3">
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-tint text-xs font-bold text-brand-ink">{c.slice(-1)}</span>
              <span className="w-28 text-sm font-medium text-ink">{c}</span>
              <span className="flex-1">{bar(`${92 - k * 16}%`, k === 0 ? "bg-brand" : "bg-blue-mid")}</span>
              {k === 0 ? <Check strokeWidth={2.6} className="size-4 text-green"/> : <span className="size-4"/>}
            </li>))}
        </ul>
      </div>);
    if (i === 1)
        return (<div className={frame} aria-hidden>
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-ink">Financial summary</p>
          <span className="rounded-full bg-tint px-2.5 py-1 text-xs font-semibold text-brand-ink">Generated</span>
        </div>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {["Balance sheet", "Cash flow", "Key insights"].map((t) => (<div key={t} className="rounded-[0.875rem] bg-grey-0 p-3">
              <p className="text-xs font-semibold text-body">{t}</p>
              <div className="mt-3 flex flex-col gap-1.5">
                {bar("90%")}
                {bar("70%")}
              </div>
            </div>))}
        </div>
        <div className="mt-4 flex flex-col gap-2 rounded-[0.875rem] bg-grey-0 p-4">
          {bar("95%", "bg-line-strong")}
          {bar("88%")}
          {bar("76%")}
          {bar("60%")}
        </div>
      </div>);
    if (i === 2)
        return (<div className={frame} aria-hidden>
        <p className="text-sm font-semibold text-ink">Project health</p>
        <div className="mt-5 grid grid-cols-3 gap-3">
          {["Timeline", "Budget", "Risks"].map((t, k) => (<div key={t} className="rounded-[0.875rem] bg-grey-0 p-4">
              <p className="text-xs font-semibold text-body">{t}</p>
              <span className={`mt-3 block size-3 rounded-full ${["bg-green", "bg-amber", "bg-brand"][k]}`}/>
            </div>))}
        </div>
        <div className="mt-4 flex h-28 items-end gap-2 rounded-[0.875rem] bg-grey-0 p-4">
          {[40, 62, 48, 75, 58, 82, 70, 90].map((h, k) => (<span key={k} className="flex-1 rounded-t-[0.25rem] bg-brand/70" style={{ height: `${h}%` }}/>))}
        </div>
      </div>);
    return (<div className={frame} aria-hidden>
      <p className="text-sm font-semibold text-ink">Feedback sentiment</p>
      <ul className="mt-5 flex flex-col gap-4">
        {[
            ["Positive", "72%", "bg-green"],
            ["Neutral", "48%", "bg-ink-faint"],
            ["Negative", "22%", "bg-red"],
        ].map(([t, w, c]) => (<li key={t}>
            <p className="text-xs font-semibold text-body">{t}</p>
            <div className="mt-2 rounded-full bg-grey-0 p-1">{bar(w, c)}</div>
          </li>))}
      </ul>
      <div className="mt-5 flex flex-wrap gap-2">
        {["Themes", "Trends", "Surveys"].map((t) => (<span key={t} className="rounded-full bg-grey-0 px-3 py-1.5 text-xs font-medium text-ink-soft">
            {t}
          </span>))}
      </div>
    </div>);
}
