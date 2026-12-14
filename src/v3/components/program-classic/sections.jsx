import { Award, BadgeCheck, Briefcase, CheckCircle2, Clock, FileText, GraduationCap, IndianRupee, Layers, MessagesSquare, PhoneCall, Target, Users } from "@/v3/components/icons";
import { Marquee } from "@/v3/components/ui/marquee";
import { CtaCounsel, CtaLink } from "@/v3/components/v9/cta";
import { copiesFor } from "@/v3/components/v9/mentors";
import { PaymentMethods } from "@/v3/components/site/payment-methods";
import { CertMotion } from "@/v3/components/v9/cert-motion";
import { ClassicFaq } from "@/v3/components/program-classic/faq";
import { ReviewCard } from "@/v3/components/v9/review-card";
import { PolaroidStrip } from "@/v3/components/v9/stories";
import { RatingBoard } from "@/v3/components/v9/rating-proof";
import { H, Head } from "@/v3/components/program-classic/head";
import { ProseFold } from "@/v3/components/program-classic/prose";
import { ClassicSyllabus } from "@/v3/components/program-classic/syllabus";
import { Tabs } from "@/v3/components/program-classic/tabs";
import { alumni, mentorsLive, polaroids, tileBg } from "@/v3/content/people";
import { realAlumni } from "@/v3/content/alumni-real";
import { cn } from "@/v3/lib/utils";
const tiles = ["bg-t-yellow", "bg-t-mint", "bg-t-lilac", "bg-t-peach", "bg-t-sky", "bg-t-pink"];
const anchor = "scroll-mt-[8.5rem]";
function Panel({ id, labelledby, plain, children, className }) {
    return (<section id={id} aria-labelledby={labelledby} className={cn("v9-panel", plain && "v9-panel--plain", id && anchor, className)}>
      <div className="v9-wrap v9-pad">{children}</div>
    </section>);
}
/* ---------------------------------------------------------------- stats + roles */
export function StatsSection({ s, c }) {
    return (<section aria-label="Program highlights" className="v9-panel v9-panel--plain">
      <div className="v9-wrap py-[clamp(1.75rem,3vw,2.75rem)]">
        <dl className="grid gap-2 sm:grid-cols-3">
          {s.items.map((x, i) => (<div key={x.label} className={cn("flex flex-col-reverse rounded-[1.5rem] px-6 py-5", tiles[(i + c.i) % tiles.length])}>
              <dt className="mt-1 text-[0.9375rem] font-medium text-char/80">{x.label}</dt>
              <dd className="text-[clamp(2rem,1.6rem+1.4vw,2.75rem)] leading-none font-extrabold tracking-[-0.045em]">{x.value}</dd>
            </div>))}
        </dl>
      </div>
    </section>);
}
export function RolesSection({ s }) {
    return (<Panel>
      <div className="grid gap-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
        <div className="v9-card p-6 sm:p-8">
          <h4 className="flex items-center gap-2.5 text-xl font-bold tracking-[-0.02em]">
            <Target aria-hidden strokeWidth={1.8} className="size-5 text-sapphire"/>
            {s.rolesTitle}
          </h4>
          <ul className="mt-5 divide-y divide-hair">
            {s.roles.map((r) => (<li key={r.role} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3.5">
                <span className="text-[1.0625rem] font-semibold">{r.role}</span>
                {r.pay ? (<span className="inline-flex items-center gap-1 rounded-full bg-sapphire-tint px-3 py-1 text-[0.875rem] font-bold text-sapphire-deep tabular-nums">
                    <IndianRupee aria-hidden strokeWidth={2.2} className="size-3.5"/>
                    {r.pay}
                  </span>) : null}
              </li>))}
          </ul>
        </div>
        <div className="rounded-[1.75rem] bg-t-mint p-6 sm:p-8">
          <h4 className="flex items-center gap-2.5 text-xl font-bold tracking-[-0.02em]">
            <Briefcase aria-hidden strokeWidth={1.8} className="size-5"/>
            {s.assistTitle}
          </h4>
          <ul className="mt-5 grid gap-2">
            {s.assist.map((a) => (<li key={a} className="flex items-center gap-3 rounded-[1rem] bg-white/85 px-4 py-3 text-[1rem] font-semibold">
                <CheckCircle2 aria-hidden strokeWidth={2} className="size-5 shrink-0 text-sapphire"/>
                {a}
              </li>))}
          </ul>
        </div>
      </div>
    </Panel>);
}
/* ---------------------------------------------------------------- highlight cards */
export function HighlightsSection({ s, c }) {
    const id = `hl-${c.i}`;
    return (<Panel labelledby={id}>
      <Head h={s.heading} id={id} tag="Why this program" lede={s.lede}/>
      <ul className="mt-10 grid gap-3 md:grid-cols-3">
        {s.items.map((it, i) => (<li key={it.title} className={cn("flex flex-col rounded-[1.75rem] p-7", tiles[i % tiles.length])}>
            <span aria-hidden className="inline-flex size-11 items-center justify-center rounded-2xl bg-white/80 text-lg font-extrabold">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="mt-6 text-[1.375rem] leading-tight font-extrabold tracking-[-0.025em]">{it.title.replace(/:$/, "")}</h3>
            <p className="mt-2 text-[0.9875rem] leading-relaxed text-char/80">{it.body}</p>
          </li>))}
      </ul>
    </Panel>);
}
export function WhySection({ s, c }) {
    const id = `why-${c.i}`;
    const Icon = [Layers, Target, Award, Briefcase];
    return (<Panel labelledby={id} plain>
      <Head h={s.heading} id={id} tag="Why Learnbay"/>
      <ul className="mt-10 grid gap-3 lg:grid-cols-2">
        {s.items.map((it, i) => {
            const I = Icon[i] ?? CheckCircle2;
            return (<li key={it.title} className={cn("flex flex-col rounded-[1.75rem] p-7 sm:p-8", tiles[i % tiles.length])}>
              <span aria-hidden className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/80">
                <I strokeWidth={1.8} className="size-6"/>
              </span>
              <h5 className="mt-6 text-2xl leading-tight font-extrabold tracking-[-0.03em]">{it.title}</h5>
              <p className="mt-2 text-base leading-relaxed text-char/80">{it.body}</p>
              {it.chips?.length ? (<ul className="mt-5 flex flex-wrap gap-2">
                  {it.chips.map((x) => (<li key={x} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold">
                      {x}
                    </li>))}
                </ul>) : null}
              {it.extra ? <p className="mt-5 inline-flex self-start rounded-full bg-white px-3.5 py-1.5 text-sm font-semibold">{it.extra}</p> : null}
              {it.note ? <p className="mt-auto pt-6 text-sm text-char/75">{it.note}</p> : null}
            </li>);
        })}
      </ul>
    </Panel>);
}
/* ---------------------------------------------------------------- proof */
export function StoriesSection({ s, c }) {
    const id = `st-${c.i}`;
    return (<section aria-labelledby={id} className="v9-panel v9-panel--plain overflow-hidden">
      <div className="v9-pad">
        <div className="v9-wrap flex flex-col items-center text-center">
          <p className="v9-tag">What our learners are saying</p>
          {s.heading ? (<H level={s.heading.level} id={id} className="v9-h2 mt-4">
              {s.heading.text}
            </H>) : null}
          {s.sub ? <p className="v9-lede mt-4">{s.sub}</p> : null}
        </div>
        {/* same polaroid strip as every other program page (client: the success stories must match) */}
        <PolaroidStrip className="mt-12"/>
        {s.stats.length ? (<div className="v9-wrap mt-10 grid gap-3 sm:grid-cols-2">
            {s.stats.map((x, i) => (<div key={x.value} className={cn("flex items-center gap-5 rounded-[1.75rem] px-7 py-6", tiles[(i + c.i + 2) % tiles.length])}>
                <h2 className="text-[clamp(2.5rem,2rem+2vw,3.75rem)] leading-none font-extrabold tracking-[-0.05em]">{x.value}</h2>
                <p className="text-lg leading-snug font-semibold">{x.label}</p>
              </div>))}
          </div>) : null}
      </div>
    </section>);
}
export function RatingsSection({ s, c }) {
    const [hear, spot] = s.headings;
    // Real alumni who are NOT already in the story strip or the spotlight trio on this page, so no face repeats.
    const shown = new Set([...polaroids.map((p) => p.name), ...alumni.map((a) => a.name)]);
    const tiles = ["sky", "pink", "yellow", "mint", "lilac", "peach"];
    const people = realAlumni
        .filter((a) => a.complete && a.now && !shown.has(a.name) && a.company !== "Learnbay")
        .slice(0, 8)
        .map((a, i) => ({ name: a.name, to: a.now, employer: a.company ?? undefined, linkedin: a.linkedin ?? undefined, portrait: a.portrait, photo: a.portrait, tile: tiles[i % tiles.length] }));
    return (<Panel plain>
      {/* live heading text and level kept; same scoreboard card as every other page */}
      <RatingBoard title={s.ratingsTitle?.text ?? null} titleAs={s.ratingsTitle ? `h${Math.min(4, Math.max(2, s.ratingsTitle.level))}` : "p"} sub={s.sub} items={s.platforms.map((p) => ({ platform: p.platform, value: p.value }))} layout="row"/>
      {hear ? (<div className="mt-12">
          <H level={hear.level} id={`hear-${c.i}`} className="v9-h2">
            {hear.text}
          </H>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {people.map((a) => (<li key={a.name} className={cn("overflow-hidden rounded-[1.5rem]", tileBg[a.tile])}>
                <a href={a.linkedin ?? "/reviews"} target={a.linkedin ? "_blank" : undefined} rel="noopener" className="group block">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={a.portrait ?? a.photo} alt={`${a.name}, Learnbay alumnus`} width={400} height={500} loading="lazy" decoding="async" className="aspect-[4/5] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"/>
                  <div className="bg-white px-4 py-3">
                    <p className="text-[0.9375rem] font-bold">{a.name}</p>
                    <p className="mt-0.5 line-clamp-2 text-[0.8125rem] leading-snug text-smoke">
                      {a.to}
                      {a.employer ? ` · ${a.employer}` : ""}
                    </p>
                  </div>
                </a>
              </li>))}
          </ul>
        </div>) : null}
      {spot ? (<div className="mt-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <H level={spot.level} className="v9-h2">
              {spot.text}
            </H>
            <CtaLink href="/reviews" size="sm">
              Read alumni reviews
            </CtaLink>
          </div>
          <ul className="mt-8 grid gap-3 md:grid-cols-3">
            {alumni.slice(0, 3).map((a) => (<li key={a.name} className={cn("flex items-center gap-5 rounded-[1.75rem] p-5", tileBg[a.tile])}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={a.photo} alt={`${a.name}, Learnbay alumnus`} width={120} height={120} loading="lazy" className="size-24 shrink-0 rounded-[1.25rem] object-cover object-top"/>
                <div className="min-w-0">
                  <p className="text-lg font-bold tracking-[-0.02em]">{a.name}</p>
                  <p className="mt-1 text-[0.875rem] leading-snug text-char/80">
                    {a.from} → <strong className="font-semibold text-char">{a.to}</strong>
                  </p>
                  {a.employer ? <p className="mt-1 text-[0.8125rem] font-semibold">{a.employer}</p> : null}
                </div>
              </li>))}
          </ul>
        </div>) : null}
    </Panel>);
}
export function TestimonialsSection({ s, c }) {
    const id = `tm-${c.i}`;
    return (<Panel labelledby={s.heading ? id : undefined} plain>
      {s.heading ? <Head h={s.heading} id={id} tag="Learners"/> : <p className="v9-tag">What learners say</p>}
      <ul className="mt-8 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {s.items.map((t) => (<li key={t.name}>
            <ReviewCard quote={t.text} name={t.name} nameAs="h3"/>
          </li>))}
      </ul>
    </Panel>);
}
/* ---------------------------------------------------------------- who + career services */
export function WhoForSection({ s, c }) {
    const id = `who-${c.i}`;
    const Icon = [GraduationCap, Briefcase, Users, Target];
    return (<Panel labelledby={id}>
      <Head h={s.heading} id={id} tag="Eligibility" lede={s.lede} size="md"/>
      <dl className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {s.items.map((x, i) => {
            const I = Icon[i] ?? CheckCircle2;
            return (<div key={x.label} className="v9-card v9-card--line flex flex-col p-6">
              <dt className="flex items-center gap-2.5 text-sm font-bold tracking-wide text-sapphire uppercase">
                <I aria-hidden strokeWidth={2} className="size-4"/>
                {x.label}
              </dt>
              <dd className="mt-3 text-[1.0625rem] leading-snug font-semibold">{x.body}</dd>
            </div>);
        })}
      </dl>
    </Panel>);
}
export function ProjectLabSection({ s, c }) {
    const id = `lab-${c.i}`;
    return (<Panel labelledby={id} plain>
      {s.heading ? (<H level={s.heading.level} id={id} className="v9-h2 max-w-[22ch]">
          {s.heading.text}
        </H>) : null}
      <Tabs className="mt-8" idPrefix={id} label={s.heading?.text ?? "ProjectLab"} labels={s.tabs.map((t) => t.title)} panels={s.tabs.map((t, i) => (<div key={t.title} className="grid gap-3 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
            <div className={cn("flex flex-col justify-between rounded-[1.75rem] p-7", tiles[i % tiles.length])}>
              <p className="text-2xl leading-tight font-extrabold tracking-[-0.03em]">{t.title}</p>
              {t.stat ? (<p className="mt-8">
                  <span className="block text-[3rem] leading-none font-extrabold tracking-[-0.05em]">{t.stat.value}</span>
                  <span className="mt-2 block text-[0.9875rem] leading-snug font-medium text-char/80">{t.stat.label}</span>
                </p>) : null}
            </div>
            <div className="v9-card p-7">
              {t.listTitle ? <p className="text-lg font-bold">{t.listTitle}</p> : null}
              {t.points.length ? (<ul className="mt-4 flex flex-col gap-3">
                  {t.points.map((p) => (<li key={p} className="flex gap-3 text-[1rem] leading-relaxed">
                      <CheckCircle2 aria-hidden strokeWidth={2} className="mt-0.5 size-5 shrink-0 text-sapphire"/>
                      {p}
                    </li>))}
                </ul>) : null}
              {t.chips.length ? (<ul className="flex flex-wrap gap-2">
                  {t.chips.map((x) => (<li key={x} className="rounded-full bg-canvas px-3.5 py-1.5 text-sm font-semibold">
                      {x.charAt(0) + x.slice(1).toLowerCase()}
                    </li>))}
                </ul>) : null}
              {t.images.length ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={t.images[0]} alt={`${t.title} sample`} width={350} height={212} loading="lazy" className="mx-auto mt-2 w-full max-w-[24rem] rounded-[1rem]"/>) : null}
              {t.cta ? (<CtaCounsel intent="brochure" size="sm" className="mt-6" program={c.program} programTitle={c.programTitle}>
                  {t.cta}
                </CtaCounsel>) : null}
            </div>
          </div>))}/>
    </Panel>);
}
export function CareerProSection({ s, c }) {
    const id = `pro-${c.i}`;
    const title = s.heading ? s.heading.text.replace(new RegExp(`\\s*${s.badge}$`), "") : "";
    const Icon = [MessagesSquare, PhoneCall, FileText, Clock];
    return (<Panel labelledby={id}>
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center">
        <div>
          <p className="v9-tag">Career services</p>
          {s.heading ? (<H level={s.heading.level} id={id} className="v9-h2 mt-4 max-w-[20ch]">
              {title}
              {s.badge ? <span className="ml-3 inline-flex translate-y-[-0.2em] rounded-full bg-flame px-3 py-1 align-middle text-[0.45em] font-bold tracking-wide text-white">{s.badge}</span> : null}
            </H>) : null}
          <ul className="mt-8 grid gap-2 sm:grid-cols-2">
            {s.points.map((p, i) => {
            const I = Icon[i] ?? CheckCircle2;
            return (<li key={p} className="flex items-center gap-3 rounded-[1.125rem] bg-canvas px-4 py-3.5 text-[1rem] font-semibold">
                  <I aria-hidden strokeWidth={1.9} className="size-5 shrink-0 text-sapphire"/>
                  {p}
                </li>);
        })}
          </ul>
        </div>
        {s.logos.length ? (<div className="rounded-[1.75rem] bg-canvas p-6 sm:p-8">
            <p className="text-lg font-bold">{s.hiredAt}</p>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={s.logos[0].src} alt="Companies where Learnbay alumni were hired" width={s.logos[0].width} height={s.logos[0].height} loading="lazy" className="mt-5 w-full rounded-[1rem] bg-white"/>
          </div>) : null}
      </div>
    </Panel>);
}
export function CounselSection({ s, c }) {
    return (<section aria-label="Counselling" className="v9-panel bg-pale-blue!">
      <div className="v9-wrap flex flex-col items-start gap-5 py-[clamp(2rem,4vw,3.25rem)] md:flex-row md:items-center md:justify-between">
        <div>
          {s.heading ? <H level={s.heading.level} className="text-[clamp(1.375rem,1.1rem+1vw,1.875rem)] leading-tight font-extrabold tracking-[-0.03em]">{s.heading.text}</H> : null}
          {s.body ? <p className="mt-2 max-w-[52ch] text-smoke">{s.body}</p> : null}
        </div>
        <CtaCounsel intent="callback" program={c.program} programTitle={c.programTitle}>
          {s.cta || "Talk to a counsellor"}
        </CtaCounsel>
      </div>
    </section>);
}
export function JourneySection({ s, c }) {
    const id = `jr-${c.i}`;
    return (<Panel labelledby={id} plain>
      <Head h={s.heading} id={id} tag="How it works" lede={s.lede}/>
      <ol className={cn("mt-10 grid gap-3 sm:grid-cols-2", s.steps.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4")}>
        {s.steps.map((st, i) => (<li key={st.title} className="relative flex flex-col rounded-[1.75rem] bg-white p-7 shadow-[var(--shadow-v9)]">
            <span className="text-[2.5rem] leading-none font-extrabold tracking-[-0.05em] text-sapphire tabular-nums">{String(i + 1).padStart(2, "0")}</span>
            <p className="mt-5 text-xl font-bold tracking-[-0.02em]">{st.title}</p>
            {st.body ? <p className="mt-2 text-[0.9375rem] leading-relaxed text-smoke">{st.body}</p> : null}
          </li>))}
      </ol>
      {s.note ? <p className="mt-6 text-[0.9875rem] text-smoke">{s.note}</p> : null}
    </Panel>);
}
/* ---------------------------------------------------------------- curriculum, tools, certificates */
export function SyllabusSection({ s, c }) {
    const id = `syl-${c.i}`;
    return (<section id="curriculum" aria-labelledby={id} className={cn("v9-panel", anchor)}>
      <div className="v9-wrap v9-pad">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="v9-tag">Curriculum</p>
            {s.heading ? (<H level={s.heading.level} id={id} className="v9-h2 mt-4">
                {s.heading.text}
              </H>) : null}
            {s.lede ? <p className="v9-lede mt-4">{s.lede}</p> : null}
          </div>
          <CtaCounsel intent="brochure" className="self-start lg:self-auto" program={c.program} programTitle={c.programTitle}>
            Download Syllabus
          </CtaCounsel>
        </div>
        <div className="mt-10">
          <ClassicSyllabus modules={s.modules} level={s.moduleLevel ?? 2} idPrefix={`${id}-m`}/>
        </div>
        {s.prerequisite ? <p className="mt-6 text-[0.9375rem] text-smoke">{s.prerequisite}</p> : null}
      </div>
    </section>);
}
export function ToolsSection({ s, c }) {
    const id = `tools-${c.i}`;
    return (<Panel labelledby={id} plain>
      <Head h={s.heading} id={id} tag="Tools"/>
      {s.names?.length ? (<ul className="mt-8 flex flex-wrap gap-2">
          {s.names.map((n) => (<li key={n} className="rounded-full bg-white px-4 py-2 text-[0.9375rem] font-semibold shadow-[var(--shadow-v9)]">
              {n}
            </li>))}
        </ul>) : null}
      {s.images.length ? (<div className="mt-8 overflow-hidden rounded-[1.75rem] bg-white p-4 shadow-[var(--shadow-v9)] sm:p-8">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={s.images[0].src} alt="Programming languages and tools covered in the program" width={s.images[0].width} height={s.images[0].height} loading="lazy" className="mx-auto w-full max-w-[60rem]"/>
        </div>) : null}
    </Panel>);
}
export function CertificatesSection({ s, c }) {
    const id = `cert-${c.i}`;
    return (<section id="certification" aria-labelledby={id} className={cn("v9-panel", anchor)}>
      <div className="v9-wrap v9-pad">
        {s.eyebrow ? <H level={s.eyebrow.level} className="v9-tag">{s.eyebrow.text}</H> : <p className="v9-tag">Certification</p>}
        {s.heading ? (<H level={s.heading.level} id={id} className="v9-h2 mt-4 max-w-[22ch]">
            {s.heading.text}
          </H>) : null}
        {s.lede ? <p className="v9-lede mt-4">{s.lede}</p> : null}
        <Tabs className="mt-8" idPrefix={id} label="Certificates" labels={s.tabs.map((t) => t.tab)} panels={s.tabs.map((t, i) => (<div key={t.tab} className="grid items-center gap-8 rounded-[2rem] bg-canvas p-6 sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div>
                <H level={s.titleLevel} id={s.eyebrow && i === 0 ? id : undefined} className="text-[clamp(1.5rem,1.2rem+1vw,2.125rem)] leading-tight font-extrabold tracking-[-0.03em]">
                  {t.title}
                </H>
                <ul className="mt-6 flex flex-col gap-3">
                  {t.points.map((p) => (<li key={p} className="flex gap-3 text-[1.0625rem] leading-relaxed">
                      <BadgeCheck aria-hidden strokeWidth={1.8} className="mt-1 size-5 shrink-0 text-sapphire"/>
                      {p}
                    </li>))}
                </ul>
              </div>
              {t.gallery?.length ? (<ul className="grid gap-3 sm:grid-cols-3 lg:col-span-2 lg:row-start-2">
                  {t.gallery.map((g, gi) => (<li key={g.caption}>
                      <CertMotion i={gi} float={false} className="h-full" cardClassName="h-full rounded-[1.25rem] bg-white p-2 shadow-[var(--shadow-v9)]">
                        {g.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={g.image.src} alt={g.image.alt} width={g.image.width} height={g.image.height} loading="lazy" className="w-full rounded-[0.875rem]"/>) : null}
                        <p className="px-2 pt-3 pb-1 text-[0.9375rem] font-semibold">{g.caption}</p>
                      </CertMotion>
                    </li>))}
                </ul>) : null}
              {t.image ? (<CertMotion cardClassName="rounded-[1.25rem] bg-white p-2 shadow-[var(--shadow-v9-lift)]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.image.src} alt={t.image.alt} width={t.image.width} height={t.image.height} loading="lazy" className="w-full rounded-[0.875rem]"/>
                </CertMotion>) : null}
            </div>))}/>
      </div>
    </section>);
}
/* ---------------------------------------------------------------- fee */
export function FeeSection({ s, c }) {
    const id = `fee-${c.i}`;
    return (<section id="fees" aria-labelledby={id} className={cn("v9-panel v9-panel--plain", anchor)}>
      <div className="v9-wrap v9-pad">
        <Head h={s.heading} id={id} tag="Fees" center/>
        <div className={cn("mx-auto mt-10 grid max-w-[60rem] gap-3", (s.scholarship || s.benefits.length) && "lg:grid-cols-2")}>
          <div className="flex flex-col rounded-[1.75rem] bg-t-yellow p-7 sm:p-9">
            <p className="text-sm font-semibold">{s.feeLabel || "Program Fee"}</p>
            <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
              <span className="text-[clamp(2.75rem,2.1rem+2.4vw,4.25rem)] leading-none font-extrabold tracking-[-0.045em]">{s.fee}</span>
              <span className="text-lg font-semibold">{s.gst}</span>
            </p>
            {s.emi ? (<p className="mt-4 inline-flex items-center gap-2 self-start rounded-full bg-white px-3 py-1.5 text-sm font-semibold">
                <BadgeCheck aria-hidden strokeWidth={2} className="size-4 text-sapphire"/>
                {s.emi}
              </p>) : null}
            <PaymentMethods className="mt-5"/>
            <div className="mt-auto flex flex-wrap gap-2 pt-8">
              <CtaLink href="/submit-info">Apply Now</CtaLink>
              <CtaCounsel intent="callback" tone="blue" program={c.program} programTitle={c.programTitle}>
                Check EMI Options
              </CtaCounsel>
            </div>
          </div>
          {s.benefits.length ? (<div className="v9-card p-7 sm:p-9">
              {s.mode ? <h4 className="text-xl font-bold tracking-[-0.02em]">{s.mode}</h4> : null}
              <ul className="mt-5 flex flex-col gap-3">
                {s.benefits.map((b) => (<li key={b} className="flex gap-3 text-[1rem] leading-relaxed">
                    <CheckCircle2 aria-hidden strokeWidth={2} className="mt-0.5 size-5 shrink-0 text-sapphire"/>
                    {b}
                  </li>))}
              </ul>
            </div>) : null}
          {s.scholarship ? (<div className="v9-card flex flex-col p-7 sm:p-9">
              <p className="text-xl font-bold tracking-[-0.02em]">{s.scholarship.title}</p>
              <p className="mt-3 leading-relaxed text-smoke">{s.scholarship.body}</p>
              {s.scholarship.cta ? (<CtaCounsel intent="callback" size="sm" className="mt-auto self-start pt-0" program={c.program} programTitle={c.programTitle}>
                  {s.scholarship.cta}
                </CtaCounsel>) : null}
            </div>) : null}
        </div>
        {s.notes?.map((n) => (<p key={n} className="mx-auto mt-4 max-w-[60rem] text-sm text-smoke">
            {n}
          </p>))}
      </div>
    </section>);
}
/* ---------------------------------------------------------------- mentors, career tabs, placement, projects */
export function MentorsSection({ s, c }) {
    const id = `mentors-${c.i}`;
    const people = s.names.map((n) => mentorsLive.find((m) => m.name === n)).filter(Boolean);
    return (<section id="mentors" aria-labelledby={id} className={cn("v9-panel overflow-hidden", anchor)}>
      <div className="v9-pad">
        <div className="v9-wrap flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="v9-tag">Mentors</p>
            {s.heading ? (<H level={s.heading.level} id={id} className="v9-h2 mt-4">
                {s.heading.text}
              </H>) : null}
          </div>
          {s.sub ? <p className="v9-lede lg:max-w-[40ch]">{s.sub}</p> : null}
        </div>
        <div className="v9-fade-x mt-10">
          {/* enough copies to fill a 2560px screen (narrowest pill 13rem + 0.75rem gap = 220px; pills hug their content since 11 Dec 2026), so a short list never leaves a blank tail */}
          <Marquee repeat={copiesFor(people.length, 220)} pauseOnHover className="p-0 [--duration:55s] [--gap:0.75rem]">
            <ul className="flex gap-3">
              {people.map((m) => (<li key={m.name} className={cn("flex h-[6.5rem] w-max min-w-[13rem] max-w-[min(78vw,19rem)] shrink-0 items-center justify-between gap-5 rounded-full py-2 pr-2 pl-7", tileBg[m.tile])}>
                  <div className="min-w-0">
                    <p className="truncate text-lg leading-tight font-bold tracking-[-0.02em]">{m.name}</p>
                    <p className="mt-1 text-[0.875rem] text-char/80">{m.company ?? "Learnbay mentor"}</p>
                  </div>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.photo} alt={`${m.name}, Learnbay mentor`} width={88} height={88} loading="lazy" decoding="async" className="size-[5.5rem] shrink-0 rounded-full border-4 border-white/70 object-cover object-top"/>
                </li>))}
            </ul>
          </Marquee>
        </div>
      </div>
    </section>);
}
export function CareerTabsSection({ s, c }) {
    const id = `ct-${c.i}`;
    const Icon = [Briefcase, MessagesSquare, FileText, PhoneCall];
    return (<Panel labelledby={id} plain>
      <Head h={s.heading} id={id} tag="Placement support"/>
      <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {s.tabs.map((t, i) => {
            const I = Icon[i] ?? Briefcase;
            return (<li key={t.title} className="v9-card v9-card--line flex flex-col p-6">
              <span aria-hidden className={cn("inline-flex size-12 items-center justify-center rounded-2xl", tiles[i % tiles.length])}>
                <I strokeWidth={1.8} className="size-6"/>
              </span>
              <h4 className="mt-5 text-xl font-bold tracking-[-0.02em]">{t.title}</h4>
              <ul className="mt-3 flex flex-col gap-2">
                {t.points.map((p) => (<li key={p} className="text-[0.9375rem] leading-relaxed text-smoke">
                    {p}
                  </li>))}
              </ul>
            </li>);
        })}
      </ul>
    </Panel>);
}
export function PlacementCellSection({ s, c }) {
    const id = `pc-${c.i}`;
    return (<Panel labelledby={id}>
      <Head h={s.heading} id={id} tag="Placements" lede={s.sub}/>
      <ul className="mt-8 flex flex-wrap gap-2">
        {s.roles.map((r) => (<li key={r} className="rounded-full bg-canvas px-4 py-2 text-[0.9375rem] font-semibold">
            {r}
          </li>))}
      </ul>
    </Panel>);
}
export function ProjectsSection({ s, c }) {
    const id = `pj-${c.i}`;
    return (<section id="projects" aria-labelledby={id} className={cn("v9-panel v9-panel--plain", anchor)}>
      <div className="v9-wrap v9-pad">
        <p className="v9-tag">Projects</p>
        {s.heading ? (<H level={s.heading.level} id={id} className="v9-h2 mt-4">
            {s.heading.text}
          </H>) : null}
        {s.sub ? <p className="v9-lede mt-4">{s.sub}</p> : null}
        <ul className="mt-10 grid gap-3 md:grid-cols-2">
          {s.items.map((p, i) => (<li key={`${p.title}-${i}`} className="flex flex-col rounded-[1.75rem] bg-white p-7 shadow-[var(--shadow-v9)] sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <span className={cn("inline-flex rounded-full px-3 py-1 text-sm font-bold", tiles[i % tiles.length])}>{p.rank || `Project ${String(i + 1).padStart(2, "0")}`}</span>
                {p.duration ? (<span className="inline-flex items-center gap-1.5 text-sm font-semibold text-smoke">
                    <Clock aria-hidden strokeWidth={2} className="size-4 text-sapphire"/>
                    {p.duration}
                  </span>) : null}
              </div>
              <h3 className="mt-5 text-[1.375rem] leading-tight font-extrabold tracking-[-0.025em]">{p.title}</h3>
              <p className="mt-3 text-[0.9875rem] leading-relaxed text-smoke">{p.body}</p>
              {p.tools?.length ? <p className="mt-3 text-sm font-semibold">{p.tools.join(" · ")}</p> : null}
              {p.outcome ? (<p className="mt-auto pt-5 text-[0.9375rem] leading-relaxed">
                  <strong className="font-semibold">Outcome:</strong> {p.outcome}
                </p>) : null}
            </li>))}
        </ul>
      </div>
    </section>);
}
/* ---------------------------------------------------------------- faq, prose, generic */
export function FaqSection({ s, c }) {
    const id = `faq-${c.i}`;
    return (<section id="faq" aria-labelledby={id} className={cn("v9-panel", anchor)}>
      <div className="v9-wrap v9-pad grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
        <div>
          <p className="v9-tag">FAQ</p>
          {s.heading ? (<H level={s.heading.level} id={id} className="v9-h2 mt-4">
              {s.heading.text}
            </H>) : null}
          {s.sub ? <p className="v9-lede mt-4">{s.sub}</p> : null}
        </div>
        <ClassicFaq groups={s.groups} idPrefix={id}/>
      </div>
    </section>);
}
export function ProseSection({ s, c }) {
    return (<section aria-label="About this program" className="v9-panel">
      <div className="v9-wrap v9-pad">
        <div className="mx-auto max-w-[48rem] rounded-[2rem] bg-white">
          <ProseFold>
            <div className="lb-prose">
              {s.blocks.map((b, i) => {
            if (b.tag === "ul" || b.tag === "ol") {
                const L = b.tag;
                return (<L key={i}>
                      {b.items.map((x, j) => (<li key={j} dangerouslySetInnerHTML={{ __html: x }}/>))}
                    </L>);
            }
            if (b.tag === "table") {
                return (<div key={i} className="overflow-x-auto">
                      <table>
                        <tbody>
                          {b.rows.map((r, j) => (<tr key={j}>
                              {r.map((cell, k) => (<td key={k} dangerouslySetInnerHTML={{ __html: cell }}/>))}
                            </tr>))}
                        </tbody>
                      </table>
                    </div>);
            }
            const T = (["h1", "h2", "h3", "h4", "h5", "h6", "p"].includes(b.tag) ? b.tag : "p");
            return <T key={i} dangerouslySetInnerHTML={{ __html: b.html ?? "" }}/>;
        })}
            </div>
          </ProseFold>
        </div>
      </div>
    </section>);
}
export function CardsSection({ s, c }) {
    const id = `cards-${c.i}`;
    return (<Panel labelledby={id} plain={c.i % 2 === 1}>
      <Head h={s.heading} id={id} lede={s.lede}/>
      {s.chips?.length ? (<ul className="mt-8 flex flex-wrap gap-2">
          {s.chips.map((x) => (<li key={x}>
              <H level={s.chipLevel ?? 3} className="rounded-full bg-sapphire-tint px-4 py-2 text-[0.9375rem] font-semibold text-sapphire-deep">
                {x}
              </H>
            </li>))}
        </ul>) : null}
      <ul className={cn("mt-10 grid gap-3", s.layout === "wide" ? "lg:grid-cols-2" : "sm:grid-cols-2", s.layout !== "wide" && s.items.length % 3 === 0 && "lg:grid-cols-3", s.layout !== "wide" && s.items.length === 4 && "lg:grid-cols-4")}>
        {s.items.map((it, i) => (<li key={`${it.title}-${i}`} className={cn("flex flex-col rounded-[1.75rem] p-7", i % 2 === 0 ? "bg-white shadow-[var(--shadow-v9)]" : tiles[i % tiles.length])}>
            {it.title ? (<H level={it.level ?? 3} className="text-xl leading-tight font-extrabold tracking-[-0.025em]">
                {it.title}
              </H>) : null}
            {it.body ? <p className="mt-2 text-[0.9875rem] leading-relaxed text-char/80">{it.body}</p> : null}
            {it.points?.length ? (<ul className="mt-4 flex flex-col gap-2">
                {it.points.map((p) => (<li key={p} className="flex gap-2.5 text-[0.9375rem] leading-relaxed">
                    <CheckCircle2 aria-hidden strokeWidth={2} className="mt-0.5 size-4.5 shrink-0 text-sapphire"/>
                    {p}
                  </li>))}
              </ul>) : null}
            {it.groups?.length ? (<div className="mt-5 grid gap-3 sm:grid-cols-2">
                {it.groups.map((g, k) => (<div key={g.title} className={cn("rounded-[1.25rem] p-5", k === 0 ? "bg-canvas" : "bg-sapphire-tint")}>
                    <H level={g.level} className="text-[0.9375rem] font-bold">
                      {g.title}
                    </H>
                    <ul className="mt-3 flex flex-col gap-1.5">
                      {g.points.map((p) => (<li key={p} className="text-[0.9375rem] leading-relaxed text-char/85">
                          {p}
                        </li>))}
                    </ul>
                  </div>))}
              </div>) : null}
          </li>))}
      </ul>
    </Panel>);
}
export function ToolGroupsSection({ s, c }) {
    const id = `tg-${c.i}`;
    return (<Panel labelledby={id} plain>
      <Head h={s.heading} id={id} tag="Tools" lede={s.lede}/>
      <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {s.groups.map((g) => (<div key={g.title} className="v9-card p-6">
            <H level={g.level} className="text-lg font-bold tracking-[-0.015em]">
              {g.title}
            </H>
            <ul className="mt-4 flex flex-wrap items-center gap-3">
              {g.logos.map((l) => (<li key={l.src} className="flex h-14 w-[5.5rem] items-center justify-center rounded-[0.875rem] bg-canvas p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={l.src} alt={l.alt} width={l.width} height={l.height} loading="lazy" className="max-h-full w-auto max-w-full object-contain"/>
                </li>))}
            </ul>
          </div>))}
      </div>
    </Panel>);
}
export function ListSection({ s, c }) {
    const id = `list-${c.i}`;
    return (<Panel labelledby={id}>
      <Head h={s.heading} id={id} lede={s.lede}/>
      <ul className="mt-8 flex flex-wrap gap-2">
        {s.items.map((x) => (<li key={x} className="rounded-full bg-canvas px-4 py-2 text-[0.9375rem] font-semibold">
            {x}
          </li>))}
      </ul>
    </Panel>);
}
