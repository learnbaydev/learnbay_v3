import { ArrowUpRight, Award, BrainCircuit, Briefcase, Building2, CircleCheck, Clock, Cpu, ExternalLink, FileText, Infinity as InfinityIcon, Layers, MapPin, MessagesSquare, MonitorPlay, Rocket, Sparkles, Users, Zap } from "@/v3/components/icons";

const MODE_ICON = { online: MonitorPlay, classroom: Building2, hybrid: Layers };
import { GatedChips } from "./skill-gap-cta";
import { YouTubeFacade } from "./yt-facade";
import { DemoLink } from "./demo-form";
import { SkillGapMeter } from "./skill-gap-meter";
import { Dot } from "@/v3/components/v9/cta";
import { Marquee } from "@/v3/components/ui/marquee";
import { Pill } from "@/v3/components/v9/mentors";
import { ArrowRight, Check, XMark } from "@/v3/components/icons";

const CARD_ICON = {
    rocket: Rocket,
    brain: BrainCircuit,
    zap: Zap,
    layers: Layers,
    users: Users,
    infinity: InfinityIcon,
    briefcase: Briefcase,
    award: Award,
    file: FileText,
    chat: MessagesSquare,
    cpu: Cpu,
};
import { cn } from "@/v3/lib/utils";
import { ASSET } from "@/v3/lib/asset";

function Mark({ s }) {
    let node = s.t;
    if (s.i)
        node = <em>{node}</em>;
    if (s.b)
        node = <strong>{node}</strong>;
    if (s.href) {
        const external = /^https?:/.test(s.href);
        // a job-post citation links to our own screenshot of the post (client, 11 Dec 2026: no job-post links, posts
        // expire); it opens in a new tab like a source, but stays an internal (followed) link
        const shot = s.href.startsWith("/images/job-posts/");
        node = (<a href={shot ? `${ASSET}${s.href}` : s.href} className={external || shot ? "loc-ext" : undefined} {...(external ? { target: "_blank", rel: "nofollow noopener" } : shot ? { target: "_blank", rel: "noopener" } : {})}>
        {node}
        {external || shot ? <span className="visually-hidden"> (opens in a new tab)</span> : null}
      </a>);
    }
    return node;
}

/** Live inline copy with its bold, italic and link marks. */
export function RichText({ r }) {
    return (<>
      {r.map((s, i) => typeof s === "string" ? s : <Mark key={i} s={s}/>)}
    </>);
}

const isLinkOnly = (r) => r.length === 1 && typeof r[0] !== "string" && !!r[0].href;

/**
 * One block of live copy inside `.loc-prose`. Section-specific blocks (modules, certificates,
 * projects, reviews, buttons) are rendered by the caller through `special`.
 */
export function ProseBlock({ b, special, slots }) {
    switch (b.k) {
        case "h2":
            return <h2>{b.t}</h2>;
        case "h3":
            return <h3>{b.t}</h3>;
        case "h4":
            return <h4>{b.t}</h4>;
        case "lead":
            return (<p className="loc-lead">
          <RichText r={b.r}/>
        </p>);
        case "p":
            return (<p>
          <RichText r={b.r}/>
        </p>);
        case "ul":
        case "ol": {
            // gated chips: each opens a short form, then the brochure
            if (b.gate) {
                const items = b.items.map((it) => {
                    const s = it[0];
                    return typeof s === "string" ? { label: s, href: null } : { label: s.t, href: s.href ?? null };
                });
                return <GatedChips items={items} gate={b.gate}/>;
            }
            // a list made only of links (domain brochures) reads better as chips; `chips` allows plain ones too
            if (b.items.every(isLinkOnly) || b.chips) {
                return (<ul className="loc-chips">
            {b.items.map((it, i) => {
                        if (!isLinkOnly(it))
                            return (<li key={i}>
                    <span>
                      <RichText r={it}/>
                    </span>
                  </li>);
                        const s = it[0];
                        const external = /^https?:/.test(s.href ?? "");
                        return (<li key={i}>
                  <a href={s.href} {...(external ? { target: "_blank", rel: "nofollow noopener" } : {})}>
                    {s.t}
                    <ArrowUpRight aria-hidden strokeWidth={2} className="size-4"/>
                    {external ? <span className="visually-hidden"> (opens in a new tab)</span> : null}
                  </a>
                </li>);
                    })}
          </ul>);
            }
            const L = b.k;
            return (<L className={cn(b.cols === 2 && "loc-cols")}>
          {b.items.map((it, i) => (<li key={i}>
              <RichText r={it}/>
            </li>))}
        </L>);
        }
        case "table":
            return (<div className={cn("loc-table", b.rowHeads && "loc-table--facts", b.head.length > 3 && "loc-wide loc-table--wide")} role="region" aria-label={b.caption ?? b.head.join(", ")} tabIndex={0}>
          <table>
            {b.caption ? <caption className="visually-hidden">{b.caption}</caption> : null}
            <thead>
              <tr>
                {b.head.map((h, i) => (<th key={i} scope="col" className={cn(b.highlight === i && "loc-col-hl")}>
                    {h || <span className="visually-hidden">Compare</span>}
                  </th>))}
              </tr>
            </thead>
            <tbody>
              {b.rows
                    .filter((row) => row.every((c) => !(typeof c === "object" && "slot" in c) || slots?.[c.slot]))
                    .map((row, i) => (<tr key={i}>
                  {row.map((c, j) => {
                        const cell = typeof c === "string" ? c : "slot" in c ? slots?.[c.slot] : <RichText r={c}/>;
                        const tone = typeof c === "string" ? (/^yes\b/i.test(c) ? "loc-yes" : /^(no|rarely|usually not)\b/i.test(c) ? "loc-no" : undefined) : undefined;
                        return b.rowHeads && j === 0 ? (<th key={j} scope="row">
                        {cell}
                      </th>) : (<td key={j} className={cn(b.highlight === j && "loc-col-hl", tone)}>
                        {cell}
                      </td>);
                    })}
                </tr>))}
            </tbody>
          </table>
        </div>);
        case "cards":
            return (<ul className="loc-wide loc-cards">
          {b.items.map((c) => {
                    const Icon = CARD_ICON[c.icon];
                    return (<li key={c.title}>
                <span aria-hidden className="loc-card-icon">
                  <Icon strokeWidth={1.9} className="size-5"/>
                </span>
                <span className="loc-card-title">{c.title}</span>
                <span className="loc-card-body">{c.body}</span>
              </li>);
                })}
        </ul>);
        case "facts":
            return (<dl className="loc-wide loc-facts" aria-label={b.caption}>
          {b.items.map((f) => (<div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>))}
        </dl>);
        case "stats":
            return (<div className={cn("loc-wide loc-stats", b.items.length === 3 && "loc-stats--3")} style={{ "--n": b.items.length }}>
          <dl>
            {b.items.map((it) => (<div key={it.label}>
                <dt>{it.label}</dt>
                <dd>{it.value}</dd>
              </div>))}
          </dl>
          {b.note ? <p className="loc-stats-note">{b.note}</p> : null}
        </div>);
        case "fit":
            return (<div className="loc-wide loc-fit">
          <div>
            <p className="loc-fit-head">
              <span aria-hidden className="loc-fit-mark"><Check size={14} strokeWidth={3}/></span>This course is for you if
            </p>
            <ul>
              {b.yes.map((t) => (<li key={t} data-yes>
                  {t}
                </li>))}
            </ul>
          </div>
          <div>
            <p className="loc-fit-head">
              <span aria-hidden className="loc-fit-mark loc-fit-mark--no"><XMark size={14} strokeWidth={3}/></span>Skip it if
            </p>
            <ul>
              {b.no.map((t) => (<li key={t}>{t}</li>))}
            </ul>
          </div>
        </div>);
        case "slot":
            return slots?.[b.name] ? <>{slots[b.name]}</> : null;
        case "logos":
            return (<figure className="loc-wide loc-logos">
          <figcaption>{b.caption}</figcaption>
          <ul>
            {b.items.map((l) => (<li key={l.src}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={l.src} alt={l.alt} width={160} height={48} loading="lazy" decoding="async"/>
              </li>))}
          </ul>
        </figure>);
        case "links":
            return (<div className="loc-wide mt-6! max-w-[60rem]">
          {/* internal links (same tab, dofollow), grouped by what the reader wants next */}
          <div className="grid gap-3 md:grid-cols-3">
            {b.groups.map((g) => (<nav key={g.title} aria-label={g.title} className="rounded-[1.25rem] bg-white p-5 shadow-[var(--shadow-v9)] ring-1 ring-hair">
                <p className="m-0! text-[0.75rem] font-bold tracking-[0.08em] text-sapphire uppercase">{g.title}</p>
                <ul className="mt-3! flex! list-none! flex-col! gap-1! pl-0!">
                  {g.items.map((l) => (<li key={l.href} className="pl-0! before:hidden!">
                      <a href={l.href} className="group/l flex items-start justify-between gap-3 rounded-[0.625rem] py-2 text-[0.9375rem] leading-snug font-semibold text-char! no-underline! hover:text-sapphire-deep!">
                        <span>{l.label}</span>
                        <ArrowRight aria-hidden strokeWidth={2} className="mt-0.5 size-4 shrink-0 text-smoke transition-transform group-hover/l:translate-x-0.5"/>
                      </a>
                    </li>))}
                </ul>
              </nav>))}
          </div>
          {/* extra rows of links under the cards ("Other AI programs", "More courses in Bangalore", ...): one white
                    panel, a label column and quiet pill links per row, hairlines between rows. Same <a> links as before
                    (same anchors, same tab, dofollow); phones stack the label above its pills. */}
          {(() => {
                    const rows = Array.isArray(b.more) ? b.more : b.more ? [b.more] : [];
                    return rows.length ? (<div className="mt-3! rounded-[1.25rem] bg-white px-5 py-1 shadow-[var(--shadow-v9)] ring-1 ring-hair">
                {rows.map((row, r) => {
                            const label = row.lead.replace(/:\s*$/, "");
                            return (<nav key={row.lead} aria-label={label} className={`grid gap-x-6 gap-y-2.5 py-4 md:grid-cols-[11rem_minmax(0,1fr)] md:items-start ${r ? "border-t border-hair" : ""}`}>
                      <p className="m-0! pt-1.5 text-[0.75rem] leading-snug font-bold tracking-[0.08em] text-sapphire uppercase">{label}</p>
                      <ul className="m-0! flex! list-none! flex-row! flex-wrap! gap-2! pl-0!">
                        {row.items.map((l) => (<li key={l.href} className="pl-0! before:hidden!">
                            <a href={l.href} className="inline-flex min-h-9 items-center rounded-full bg-canvas px-3.5 py-1.5 text-[0.8125rem] leading-tight font-semibold text-char! no-underline! ring-1 ring-hair transition-colors hover:bg-white hover:text-sapphire-deep! hover:ring-sapphire/35">
                              {l.label}
                            </a>
                          </li>))}
                      </ul>
                    </nav>);
                        })}
              </div>) : null;
                })()}
        </div>);
        case "gallery":
            return (
            // same width and gap as the visit form + map row below it (.loc-visit, 60rem), so the edges line up
            <figure className="loc-wide mt-6! max-w-[60rem]">
          {/* bento: the first photo is the large tile (2x2 from 768px), the rest fill the column beside it and the row below */}
          <ul className="grid! list-none! grid-cols-2! gap-2.5! pl-0! md:grid-cols-3! md:gap-3!">
            {b.items.map((g, i) => (<li key={g.src} className={cn("group relative overflow-hidden rounded-[1rem] bg-canvas pl-0! before:hidden!", i === 0 ? "col-span-2 aspect-[3/2] md:row-span-2 md:aspect-auto" : "aspect-[4/3]", 
                    // phones (2 columns): a last photo that would sit alone takes the full row
                    i > 0 && i === b.items.length - 1 && (b.items.length - 1) % 2 === 1 && "max-md:col-span-2 max-md:aspect-[16/9]")}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} srcSet={`${g.small} 640w, ${g.src} ${g.w}w`} sizes={i === 0 ? "(min-width: 768px) 38rem, 100vw" : "(min-width: 768px) 18rem, 50vw"} alt={g.alt} width={g.w} height={g.h} loading="lazy" decoding="async" className="absolute inset-0 m-0! size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"/>
                <span className="absolute bottom-2.5 left-2.5 max-w-[calc(100%-1.25rem)] rounded-full bg-black/60 px-3 py-1 text-[0.75rem] leading-snug font-semibold text-white backdrop-blur-sm md:text-[0.8125rem]">
                  {g.caption}
                </span>
              </li>))}
          </ul>
          {b.note ? <figcaption className="mt-3 text-[0.8125rem] leading-relaxed text-smoke">{b.note}</figcaption> : null}
        </figure>);
        case "yt":
            return (<figure className="loc-wide mt-6! max-w-[48rem]">
          <YouTubeFacade id={b.id} title={b.title} duration={b.duration}/>
          {b.caption ? <figcaption className="mt-3 text-[0.9375rem] leading-relaxed text-smoke">{b.caption}</figcaption> : null}
        </figure>);
        case "modes":
            return (<div className="loc-wide mt-6! max-w-[56rem]">
          {/* from 768px each card shares the row lines (title, when, points, link) with its neighbours (subgrid), so dividers and links line up */}
          <ul className="grid! list-none! gap-3! pl-0! md:grid-cols-3 md:gap-y-0!">
            {b.items.map((m) => {
                    const Icon = MODE_ICON[m.icon];
                    return (<li key={m.title} className={cn("flex flex-col rounded-[1.25rem] bg-white p-5 pl-5! ring-1 ring-hair before:hidden! md:grid md:grid-rows-subgrid md:gap-0", m.link ? "md:row-span-4" : "md:row-span-3")}>
                  {/* same anatomy in every card: name, when, 3 points (and an optional link at the foot) */}
                  <span className="flex items-center gap-3">
                    <span aria-hidden className="inline-flex size-10 shrink-0 items-center justify-center rounded-[0.75rem] bg-sapphire-tint text-sapphire-deep">
                      <Icon strokeWidth={1.9} className="size-5"/>
                    </span>
                    <strong className="text-[1.0625rem] leading-tight font-bold tracking-[-0.015em] text-char">{m.title}</strong>
                  </span>
                  <p className="mt-4! flex gap-2 text-[0.9375rem] leading-snug text-char">
                    <Clock aria-hidden strokeWidth={2} className="mt-0.5 size-4 shrink-0 text-smoke"/>
                    <span>{m.when}</span>
                  </p>
                  <ul className="mt-4! flex! list-none! flex-col! gap-2.5! border-t border-dashed border-hair pt-4 pl-0!">
                    {m.points.map((t) => (<li key={t} className="flex gap-2 pl-0! text-[0.875rem] leading-snug text-smoke before:hidden!">
                        <CircleCheck aria-hidden strokeWidth={2.2} className="mt-px size-4 shrink-0 text-sapphire"/>
                        <span>{t}</span>
                      </li>))}
                  </ul>
                  {m.link ? (<a href={m.link.href} className="mt-auto! inline-flex items-center gap-1.5 self-start pt-5 text-[0.9375rem] font-semibold text-sapphire-deep no-underline! underline-offset-4 hover:underline! md:self-end md:justify-self-start" {...(m.link.external ? { target: "_blank", rel: "nofollow noopener" } : {})}>
                      {m.link.label}
                      {m.link.external ? <ArrowUpRight aria-hidden strokeWidth={2} className="size-4"/> : <ArrowRight aria-hidden strokeWidth={2} className="size-4"/>}
                      {m.link.external ? <span className="visually-hidden"> (opens in a new tab)</span> : null}
                    </a>) : null}
                </li>);
                })}
          </ul>
          {/* what every format shares: said once, not repeated in each card */}
          <ul className="mt-4! flex! list-none! flex-row! flex-wrap! gap-x-5! gap-y-2! pl-0!" aria-label="Every format includes">
            {b.shared.map((t) => (<li key={t} className="inline-flex items-center gap-1.5 pl-0! text-[0.9375rem] font-semibold text-char before:hidden!">
                <CircleCheck aria-hidden strokeWidth={2.2} className="size-4 shrink-0 text-[#15803d]"/>
                {t}
              </li>))}
          </ul>
          {b.gap ? (
                // skill-gap strip: the "missing link" graphic on the left; question, one line and the button
                // stacked on the right (opens the page's skill-gap popup). Phones: everything stacked, centred.
                <div className="mt-6 grid items-center gap-6 rounded-[1.25rem] bg-white p-5 text-center ring-1 ring-hair sm:p-7 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] md:gap-8 md:text-left">
              <SkillGapMeter className="mx-auto w-full max-w-[15rem] md:mx-0"/>
              <div className="min-w-0">
                <p className="m-0! text-[clamp(1.125rem,1rem+0.4vw,1.375rem)] leading-tight font-bold tracking-[-0.02em] text-char">{b.gap.title}</p>
                <p className="mt-1.5! text-[0.9375rem] leading-relaxed text-smoke">{b.gap.note}</p>
                <DemoLink className="v9-cta mt-4 no-underline! max-sm:w-full">
                  {b.gap.label}
                  <Dot />
                </DemoLink>
              </div>
            </div>) : null}
        </div>);
        case "mentors":
            return (
            // the site's mentor pills (v9 Mentors): pastel pill, photo on the right, two rows drifting in opposite directions.
            // The [&_...] overrides undo the copy's bullet-list styling for the pill lists.
            <figure className="loc-wide mt-6! max-w-[56rem] [&_li]:before:hidden! [&_li]:pl-6! [&_ul]:my-0! [&_ul]:flex-row! [&_ul]:pl-0!">
          <figcaption className="mb-4 text-[0.8125rem] font-bold tracking-[0.08em] text-smoke uppercase">{b.caption}</figcaption>
          <div className="v9-fade-x flex flex-col gap-3">
            {[b.items.slice(0, Math.ceil(b.items.length / 2)), b.items.slice(Math.ceil(b.items.length / 2))].map((row, r) => (<Marquee key={r} repeat={3} reverse={r === 1} pauseOnHover className={cn("p-0 [--gap:0.75rem]", r ? "[--duration:52s]" : "[--duration:46s]")}>
                <ul className="flex! list-none! gap-3!">
                  {row.map((m) => (<Pill key={m.name} m={m} compact/>))}
                </ul>
              </Marquee>))}
          </div>
        </figure>);
        case "note":
            return (<p className="loc-note">
          <Sparkles aria-hidden strokeWidth={2} className="loc-note-icon"/>
          <span>
            <RichText r={b.r}/>
          </span>
        </p>);
        case "flow":
            return (<ol className="loc-flow" aria-label="Program structure">
          {b.steps.map((st, i) => (<li key={st}>
              <span aria-hidden className="loc-flow-n">
                {String(i + 1).padStart(2, "0")}
              </span>
              {st}
            </li>))}
        </ol>);
        case "map":
            return (<figure className="loc-wide loc-map">
          <iframe title={b.title} src={`https://www.google.com/maps?q=${encodeURIComponent(b.query)}&z=16&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/>
          <figcaption>
            <span className="inline-flex items-start gap-2">
              <MapPin aria-hidden strokeWidth={2} className="mt-1 size-4 shrink-0 text-flame-deep"/>
              {b.query}
            </span>
            <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.query)}`} target="_blank" rel="nofollow noopener" className="loc-map-open">
              Directions
              <ExternalLink aria-hidden strokeWidth={2} className="size-4"/>
              <span className="visually-hidden"> in Google Maps (opens in a new tab)</span>
            </a>
          </figcaption>
        </figure>);
        case "video":
            return (<p>
          <a href={b.src.replace("/embed/", "/watch?v=").replace(/\?.*$/, (q) => q)} target="_blank" rel="nofollow noopener" className="loc-video-link">
            Watch on YouTube: {b.title}
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </p>);
        default:
            return special ? <>{special(b)}</> : null;
    }
}
