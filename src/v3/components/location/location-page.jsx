import { ASSET } from "@/v3/lib/asset";
import { Fragment } from "react";
import { Award, BadgeCheck, Briefcase, Building2, CalendarDays, Check, ExternalLink, GraduationCap, ChevronDown, MapPin, MessagesSquare, Phone, PlayCircle, Plus, Star, Target, UserRound, } from "@/v3/components/icons";
import { ProjectsMore } from "./projects-more";

/** alumni faces beside the hero's Google rating (real learners from the alumni pack) */
const HERO_FACES = ["jaya", "shubham", "preksha", "arvind"];
import { AutoPopupProgram, CounsellingButton } from "@/v3/components/site/counselling-provider";
import { PaymentMethods } from "@/v3/components/site/payment-methods";
import { CertMotion } from "@/v3/components/v9/cert-motion";
import { ProgramNav } from "@/v3/components/program/program-nav";
import { CtaCounsel, Dot, SectionHead } from "@/v3/components/v9/cta";
import { FormPhotoSplit } from "@/v3/components/v9/contact";
import { FaqTabs } from "@/v3/components/v9/faq";
import { ASCI_LINE, contact, ratings } from "@/v3/content/home";
import { mapsSearch } from "@/v3/content/contact";
import { areaInterest, collabMarks, labFor } from "@/v3/content/locations";
import { realStories } from "@/v3/content/locations/stories";
import { cn } from "@/v3/lib/utils";
import { DemoDialogButton, DemoPopupHost, SkillGapPopupHost } from "./skill-gap-cta";
import { ReviewCard } from "@/v3/components/v9/review-card";
import { Marquee } from "@/v3/components/ui/marquee";
import { realReviews } from "@/v3/content/reviews-real";
import { ReviewSourcesLine } from "@/v3/components/v9/review-sources";
import { PolaroidStrip } from "@/v3/components/v9/stories";
import { RatingBoard, RatingTiles } from "@/v3/components/v9/rating-proof";
import { Expandable } from "./expandable";
import { ProseBlock, RichText } from "./prose";
import { LocationSummaryCard } from "./summary-card";
import { DEMO_ID, DemoForm, DemoLink, VISIT_ID, WhatsAppLink } from "./demo-form";
import { WhatsAppGlyph } from "@/v3/components/site/floating-actions";
import { BatchList, nextBatchShort, nextBatchText } from "./batches";
import { BatchToggle } from "./batch-toggle";
import { SkillJump } from "@/v3/components/site/skill-jump";
import { ScrollGate } from "@/v3/components/site/scroll-pin";
import { skillJumpFor } from "@/v3/content/skill-jump";
import { formatDate, kindLabel } from "@/v3/content/locations/batches";
import { ArrowRight, Clock, TrendingUp, Users } from "@/v3/components/icons";

const tiles = [
    "bg-t-yellow",
    "bg-t-mint",
    "bg-t-lilac",
    "bg-t-peach",
    "bg-t-sky",
    "bg-t-pink",
];
const anchor = "scroll-mt-[8.5rem]";

const highlightIcon = (t) => {
    const s = t.toLowerCase();
    if (s.includes("classroom"))
        return Building2;
    if (s.includes("learners"))
        return Users;
    if (s.includes("hike"))
        return TrendingUp;
    if (s.includes("hiring"))
        return Briefcase;
    if (s.includes("hours"))
        return Clock;
    if (s.includes("doubt"))
        return MessagesSquare;
    if (s.includes("job") || s.includes("interview"))
        return Briefcase;
    if (s.includes("certific"))
        return Award;
    if (s.includes("professional"))
        return UserRound;
    return BadgeCheck;
};

/** Words in a section's prose: long sections are clipped behind "Read more". */
const sectionWords = (s) => s.blocks.reduce((n, b) => {
    if (b.k === "p" || b.k === "lead")
        return (n +
            b.r
                .map((x) => (typeof x === "string" ? x : x.t))
                .join("")
                .split(/\s+/).length);
    if (b.k === "ul" || b.k === "ol")
        return (n +
            b.items
                .flat()
                .map((x) => (typeof x === "string" ? x : x.t))
                .join(" ")
                .split(/\s+/).length);
    return n + 12;
}, 0);

/**
 * Location program page (city / country): live H1, lede and CTAs with a program-summary card,
 * the live highlights, learner stories, fee and scholarship, then the live long-form guide
 * (About the Program, Domain, Certification, Modules, Job assist, Projects, Alumni) behind a sticky
 * in-page nav, the tabbed FAQ and the counselling form.
 */
export function LocationProgramPage({ d, batches = [], }) {
    const x = d.extra;
    // hero line: the next batch first, once Learnbay has sent the dates
    const nextShort = nextBatchShort(batches);
    const heroNote = x ? [...(nextShort ? [nextShort] : []), ...x.heroNote] : [];
    const nextText = nextBatchText(batches);
    const slots = {
        ...(nextText ? { nextBatch: nextText } : {}),
        ...(x?.visitForm
            ? {
                // the visit form beside the map: "where it is" and "book it" in one glance
                visitForm: (<div className="loc-wide loc-visit mt-6! grid max-w-[60rem] items-stretch gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
              <div id={VISIT_ID} className="scroll-mt-28 rounded-[1.5rem] bg-white p-5 shadow-[var(--shadow-v9)] ring-1 ring-hair sm:p-7">
                <DemoForm f={x.visitForm} note={[]} source={`location:${d.path}`}/>
              </div>
              {labFor(d) ? <ProseBlock b={{ k: "map", query: labFor(d).address, title: `Map: Learnbay classroom in ${labFor(d).city}` }}/> : null}
            </div>),
            }
            : {}),
    };
    const toDates = (list) => list.map((b) => ({ start: b.start, label: formatDate(b.start, { weekday: true }), kind: kindLabel[b.kind], time: b.time }));
    const interest = d.extra?.interest ?? areaInterest[d.area];
    const preset = { program: interest, programTitle: d.hero.h1 };
    const lab = labFor(d);
    const marks = collabMarks(d);
    const sections = d.sections.filter((s) => s.id !== "FAQ" &&
        (s.blocks.length || s.modules || s.projects || s.reviews || s.certs));
    const navLabel = (id, fallback) => d.nav.find((n) => n.id === id)?.label ?? fallback;
    const nav = x?.menu ?? [
        ...(d.fee ? [{ id: "fees", label: "Fees" }] : []),
        ...sections.map((s) => ({ id: s.id, label: navLabel(s.id, s.label) })),
        ...(d.faq.groups.length
            ? [{ id: "FAQ", label: navLabel("FAQ", "FAQ") }]
            : []),
    ];

    /* ---------------- Fee & scholarship ---------------- */
    const feeAfter = x?.feeAfter;
    const feeIdx = feeAfter ? sections.findIndex((s) => s.id === feeAfter) : -1;
    const feeSection = (plainBg) => d.fee ? (<section id="fees" aria-labelledby="fee-title" className={cn("v9-panel", plainBg && "v9-panel--plain", anchor)}>
        <div className="v9-wrap v9-pad">
          <SectionHead id="fee-title" tag="Fees" title={d.fee.h2} lede={d.fee.sub}/>
          <div className="mt-10 grid gap-3 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
            <div className="flex flex-col rounded-[1.75rem] bg-t-yellow p-7 sm:p-9">
              <p className="text-sm font-semibold">{x?.feeMonthly ? "Program fee, on no-cost EMI" : d.fee.label}</p>
              {x?.feeMonthly ? (<>
                  <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
                    <span className="text-lg font-semibold">From</span>
                    <span className="text-[clamp(2.75rem,2.1rem+2.4vw,4.25rem)] leading-none font-extrabold tracking-[-0.045em] tabular-nums">{x.feeMonthly.amount}</span>
                    <span className="text-lg font-semibold">/month</span>
                  </p>
                  <p className="mt-2 text-[0.9375rem] font-medium text-char/80">{x.feeMonthly.note}</p>
                  <p className="mt-4 inline-flex items-baseline gap-2 self-start rounded-full bg-white/70 px-3.5 py-1.5 text-sm font-semibold">
                    Total fee {d.fee.amount.replace(/₹\s+/, "₹")} {d.fee.gst}
                  </p>
                </>) : (<p className="mt-2 flex flex-wrap items-baseline gap-x-2">
                <span className="text-[clamp(2.75rem,2.1rem+2.4vw,4.25rem)] leading-none font-extrabold tracking-[-0.045em] tabular-nums">
                  {d.fee.amount.replace(/₹\s+/, "₹")}
                </span>
                {d.fee.gst ? (<span className="text-lg font-semibold">{d.fee.gst}</span>) : null}
              </p>)}
              {x?.feeNote ? (<p className="mt-3 max-w-[40ch] text-[1rem] leading-snug font-medium text-char/85">
                  {x.feeNote}
                </p>) : null}
              {nextText && !x?.schedule ? (<p className="mt-3 inline-flex items-center gap-2 self-start rounded-full bg-white/70 px-3 py-1.5 text-sm font-semibold">
                  <CalendarDays aria-hidden strokeWidth={2} className="size-4 text-sapphire"/>
                  Next batch: {nextText}
                </p>) : null}
              {d.fee.paymentHead ? (<div className="mt-6">
                  <p className="text-[0.9375rem] font-semibold">
                    {d.fee.paymentHead}
                  </p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {d.fee.paymentOptions.map((o) => (<li key={o} className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-sm font-semibold">
                        <Check aria-hidden strokeWidth={2.6} className="size-4 text-sapphire"/>
                        {o}
                      </li>))}
                  </ul>
                </div>) : d.fee.emiLabel ? (<p className="mt-6 inline-flex items-center gap-2 self-start rounded-full bg-white px-3 py-1.5 text-sm font-semibold">
                  <BadgeCheck aria-hidden strokeWidth={2} className="size-4 text-sapphire"/>
                  {d.fee.emiLabel}
                </p>) : null}
              <PaymentMethods className="mt-4" emi={!!d.fee.emiLabel} india={d.fee.amount.includes("₹")}/>
              <div className="mt-auto flex flex-wrap gap-2 pt-8">
                <CtaCounsel {...preset}>Apply Now</CtaCounsel>
                {d.fee.emiLabel ? (<CounsellingButton className="v9-ghost" intent="emi" {...preset}>
                    Check EMI Options
                  </CounsellingButton>) : null}
              </div>
            </div>
            <div className="flex flex-col rounded-[1.75rem] bg-t-mint p-7 sm:p-9">
              <span aria-hidden className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/80">
                <Award strokeWidth={1.8} className="size-6"/>
              </span>
              <h3 className="mt-6 text-2xl font-bold tracking-[-0.025em]">
                {d.fee.scholarship.title}
              </h3>
              {d.fee.scholarship.body ? (<p className="mt-3 max-w-[44ch] text-[1.0625rem] leading-relaxed text-char/85">
                  {d.fee.scholarship.body}
                </p>) : null}
              {x?.scholarshipForm ? (
        // inline: the visitor applies here instead of in a popup
        <DemoForm f={x.scholarshipForm} note={[]} source={`location:${d.path}`} onTint className="mt-6"/>) : d.fee.scholarship.cta ? (<div className="mt-auto pt-8">
                  <CtaCounsel {...preset}>{d.fee.scholarship.cta}</CtaCounsel>
                </div>) : null}
            </div>
          </div>
          {x?.schedule ? (<BatchToggle s={x.schedule} dates={{ online: toDates(batches.filter((b) => b.mode === "Live online")), classroom: toDates(batches.filter((b) => b.mode !== "Live online")) }} whatsappText={x.whatsappText}/>) : (<BatchList batches={batches}/>)}
        </div>
      </section>) : null;

    return (<>
      <AutoPopupProgram program={interest}/>
      {/* ---------------- Hero ---------------- */}
      <section id="hero" aria-labelledby="loc-title" className="v9-panel overflow-hidden">
        {/* bottom padding = the standard section padding (v9-pad), so the hero, the skill-gap panel and the
            sections below share one rhythm; the top stays tighter, just under the header */}
        <div className="v9-wrap pt-8 pb-[clamp(3.4rem,6.8vw,6.375rem)] sm:pt-10">
          <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
            <div className="@container flex flex-col items-start">
              {/* visible breadcrumb, the same trail as the BreadcrumbList schema */}
              {x?.breadcrumb ? (<nav aria-label="Breadcrumb" className="mb-4">
                  <ol className="m-0 flex list-none flex-wrap items-center gap-x-1.5 gap-y-1 pl-0 text-[0.8125rem] text-smoke">
                    {x.breadcrumb.map((c, i, all) => (<li key={c.href} className="inline-flex items-center gap-1.5">
                        {i < all.length - 1 ? (<>
                            <a href={c.href} className="underline-offset-4 hover:text-sapphire hover:underline">
                              {c.name}
                            </a>
                            <span aria-hidden>›</span>
                          </>) : (<span aria-current="page" className="font-semibold text-char">
                            {c.name}
                          </span>)}
                      </li>))}
                  </ol>
                </nav>) : null}
              {d.hero.eyebrow ? (<p className="v9-tag inline-flex items-center gap-1.5">
                  {x?.heroFacts ? <MapPin aria-hidden strokeWidth={2.2} className="size-4 shrink-0"/> : null}
                  {d.hero.eyebrow}
                </p>) : null}
              <h1 id="loc-title" className="v9-h1 mt-5 max-w-[20ch] text-[clamp(2.25rem,1.4rem+2.8vw,3.875rem)]!">
                {d.hero.h1}
                {/* the space keeps the heading text "...Bangalore with Placement..." for Google and screen readers */}
                {d.hero.h1Span ? " " : null}
                {d.hero.h1Span ? (<span className="mt-2 block text-[0.62em] leading-[1.1] text-sapphire">
                    {d.hero.h1Span}
                  </span>) : null}
              </h1>
              <p className="v9-lede mt-5 max-w-[56ch]">
                <RichText r={d.hero.lede}/>
              </p>
              {x?.heroFacts || x?.heroTrust ? (
        // proof bar: fee, placement, Google rating with alumni faces (the form sits beside it)
        // one row when the text column is at least 40rem wide; otherwise the rating drops to a second row
        <ul className="mt-7 grid w-full max-w-[44rem] grid-cols-2 overflow-hidden rounded-[1.25rem] border border-hair bg-white @min-[40rem]:flex">
                  {(x.heroFacts ?? []).map((f, i) => (<li key={f.title} className={cn("flex flex-col justify-center px-4 py-3.5 whitespace-nowrap @min-[40rem]:shrink-0 @min-[40rem]:px-3.5", i > 0 && "border-l border-hair")}>
                      <span className="text-[1rem] leading-tight font-bold tracking-[-0.01em] text-char tabular-nums">{f.title}</span>
                      <span className="mt-1 text-[0.8125rem] leading-snug text-smoke">{f.sub}</span>
                    </li>))}
                  {x.heroTrust ? (<li className="col-span-2 flex items-center gap-2.5 border-t border-hair px-4 py-3.5 @min-[40rem]:min-w-0 @min-[40rem]:flex-1 @min-[40rem]:border-t-0 @min-[40rem]:border-l @min-[40rem]:px-3.5">
                      <span aria-hidden className="flex shrink-0 -space-x-2">
                        {HERO_FACES.map((k) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={k} src={realStories[k].photo} alt={`${realStories[k].name}, Learnbay learner`} width={36} height={36} decoding="async" fetchpriority="low" className="size-8 rounded-full object-cover ring-2 ring-white"/>))}
                      </span>
                      <span className="min-w-0">
                        {/* plain text, not a link: the rating never sends readers off the page (client, 3 Dec 2026) */}
                        <span className="inline-flex items-center gap-x-1.5 text-[0.9375rem] leading-tight font-bold whitespace-nowrap text-char">
                          <span aria-hidden className="inline-flex gap-px">
                            {[0, 1, 2, 3, 4].map((i) => (<Star key={i} strokeWidth={0} className="size-3 fill-[#f5a623]"/>))}
                          </span>
                          {x.heroTrust.rating} {x.heroTrust.source}
                        </span>
                        <span className="mt-1 block text-[0.8125rem] leading-snug text-smoke">{x.heroTrust.learners}</span>
                      </span>
                    </li>) : null}
                </ul>) : x ? (<>
                  <div className="mt-8 flex w-full flex-wrap items-center gap-3">
                    {x.heroCta.label ? (<DemoLink className="v9-cta max-sm:w-full">
                        {x.heroCta.label}
                        <Dot />
                      </DemoLink>) : null}
                    <CounsellingButton intent="brochure" className={cn(x.heroCta.label ? "v9-ghost max-sm:flex-1" : "v9-cta max-sm:w-full")} {...preset}>
                      Download Syllabus
                      {x.heroCta.label ? null : <Dot icon="download"/>}
                    </CounsellingButton>
                    {x.heroCta.introVideo ? (<a href={x.heroCta.introVideo} target="_blank" rel="nofollow noopener" className="inline-flex min-h-11 items-center gap-2 rounded-full px-2 text-[0.9375rem] font-semibold text-char underline-offset-4 hover:underline max-sm:w-full max-sm:justify-center">
                        <PlayCircle aria-hidden strokeWidth={2} className="size-6 text-flame-deep"/>
                        Intro Video
                        <span className="visually-hidden">
                          {" "}
                          (opens YouTube in a new tab)
                        </span>
                      </a>) : null}
                  </div>
                  {heroNote.length ? (<p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.9375rem] font-semibold text-char">
                      {heroNote.map((n) => (<span key={n} className="inline-flex items-center gap-1.5">
                          <BadgeCheck aria-hidden strokeWidth={2} className="size-4 text-[#15803d]"/>
                          {n}
                        </span>))}
                    </p>) : null}
                </>) : (<div className="mt-8 flex flex-wrap items-center gap-3">
                  <CtaCounsel intent="brochure" {...preset}>
                    Download Syllabus
                  </CtaCounsel>
                  <CounsellingButton className="v9-ghost" {...preset}>
                    Apply Now
                  </CounsellingButton>
                </div>)}
              {marks.length ? (<div className={cn("mt-8 flex flex-wrap items-center gap-x-5 gap-y-3", marks.length > 2 && "gap-y-4")}>
                  <span className={cn("text-[0.875rem] text-smoke", marks.length > 2 && "basis-full")}>
                    {d.hero.collabLabel ?? "In Collaboration With"}
                  </span>
                  {marks.map((l) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={l.src} src={l.src} alt={l.alt} width={l.width} height={l.height} className="h-7 w-auto" style={l.h ? { height: l.h } : undefined}/>))}
                </div>) : null}
            </div>
            {x ? (<div id={DEMO_ID} className="v9-card v9-card--line loc-hero-form w-full scroll-mt-28 p-5 sm:p-8">
                <DemoForm f={x.heroForm ?? x.demoForm} note={[]} source={`location:${d.path}`} headingLevel="h2"/>
              </div>) : (<LocationSummaryCard d={d}/>)}
          </div>

          {/* live highlights */}
          {d.hero.highlights.length ? (<ul className={cn("mt-10 grid grid-cols-2 gap-2 rounded-[1.75rem] bg-canvas p-2", d.hero.highlights.length === 5
                ? "lg:grid-cols-5 [&>li:last-child]:max-lg:col-span-2"
                : "lg:grid-cols-4")}>
              {d.hero.highlights.map((h) => {
                const Icon = highlightIcon(h);
                return (<li key={h} className="flex items-center gap-2.5 rounded-[1.25rem] bg-white px-3 py-3 sm:gap-3 sm:px-4 sm:py-3.5">
                    <span aria-hidden className="inline-flex size-8 shrink-0 items-center justify-center rounded-[0.75rem] bg-sapphire-tint text-sapphire-deep sm:size-9">
                      <Icon strokeWidth={1.9} className="size-[1.125rem]"/>
                    </span>
                    <span className="text-[0.875rem] leading-snug font-semibold tracking-[-0.01em] sm:text-[0.9375rem]">
                      {h}
                    </span>
                  </li>);
            })}
            </ul>) : null}
          {x?.heroFootnote ? <p className="mt-3 text-[0.8125rem] text-smoke">{x.heroFootnote}</p> : null}
        </div>
      </section>

      {/* ---------------- Related pages: a few internal links, quiet so they never compete with the hero's form ---------------- */}
      {x?.related?.length ? (<nav aria-label="Related pages" className="v9-wrap mt-4 px-[var(--v9-edge)] sm:px-0">
          <ul className="flex list-none flex-wrap items-center gap-x-2 gap-y-2 pl-0 text-[0.875rem]">
            <li className="mr-1 font-semibold text-smoke">Explore:</li>
            {x.related.map((l) => (<li key={l.href}>
                <a href={l.href} {...(l.external ? { target: "_blank", rel: "nofollow noopener noreferrer" } : {})} className="inline-flex items-center gap-1 rounded-full border border-hair bg-white px-3 py-1.5 font-semibold text-char transition-colors hover:border-sapphire hover:text-sapphire-deep">
                  {l.label}
                  <ArrowRight aria-hidden strokeWidth={2} className="size-3.5"/>
                </a>
              </li>))}
          </ul>
        </nav>) : null}

      {/* ---------------- Skill gap: from today's role to the target role ---------------- */}
      {x?.skillJump ? (
        // the build plays once, quickly, when it comes into view; scrolling is never held
        <ScrollGate className="mt-[var(--v9-edge)]">
          <section aria-label="Close your AI skill gap" className="v9-panel overflow-hidden">
            <div className="v9-wrap v9-pad">
              <SkillJump className="text-char" data={skillJumpFor(x.skillJump)} scrub cta={<DemoDialogButton label="Check Your AI Skill Gap Now" form={{ ...x.demoForm, formLocation: "city_skilljump" }} className="v9-cta">
                    <Dot />
                  </DemoDialogButton>}/>
            </div>
          </section>
        </ScrollGate>) : null}

      {/* ---------------- Learner stories ---------------- */}
      {d.stories ? <Stories d={d}/> : null}

      {/* fee & scholarship: here by default; SEO-brief pages place it lower (after the value is shown) */}
      {!feeAfter ? feeSection(false) : null}

      {nav.length > 1 ? <ProgramNav items={nav} {...preset}/> : null}

      {/* ---------------- The live guide ---------------- */}
      {sections.map((sec, i) => {
            const label = navLabel(sec.id, sec.label);
            const long = sectionWords(sec) > 650;
            const body = (<div className="loc-prose">
            {sec.blocks.map((b, j) => (<ProseBlock key={j} b={b} slots={slots} special={(sb) => (<SpecialBlock sec={sec} b={sb} preset={preset} trust={!!x}/>)}/>))}
          </div>);
            const pos = feeIdx >= 0 && i > feeIdx ? i + 1 : i;
            const plain = pos % 2 === 1;
            // bare sections (e.g. the ratings band) don't take a number
            const num = sections.slice(0, i + 1).filter((s) => !s.bare).length;
            if (sec.bare && sec.head)
                // FAQ-style band: heading column on the left, the blocks on the right
                return (<Fragment key={sec.id}>
              {/* placeholder height close to the real one (see "end of page" in location.css) */}
              <section id={sec.id} aria-labelledby={`${sec.id}-title`} className={cn("v9-panel", plain && "v9-panel--plain", anchor)} style={{ containIntrinsicSize: "auto 38rem" }}>
                <div className="v9-wrap v9-pad grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:items-center lg:gap-16">
                  <div>
                    <SectionHead id={`${sec.id}-title`} tag={sec.head.tag} title={sec.head.title} lede={sec.head.lede}/>
                    {sec.head.cta ? (<a href={sec.head.cta.href} className="v9-ghost mt-7 inline-flex gap-2">
                        {sec.head.cta.label}
                        <ArrowRight aria-hidden strokeWidth={2} className="size-4"/>
                      </a>) : null}
                  </div>
                  <div className="min-w-0">
                    {sec.blocks.map((b, j) => (<SpecialBlock key={j} sec={sec} b={b} preset={preset} trust={!!x}/>))}
                  </div>
                </div>
              </section>
              {i === feeIdx ? feeSection((i + 1) % 2 === 1) : null}
            </Fragment>);
            if (sec.bare)
                return (<Fragment key={sec.id}>
              <section id={sec.id} aria-label={label} className={cn("v9-panel", plain && "v9-panel--plain", anchor)}>
                <div className="v9-wrap v9-pad">
                  <div className="loc-prose loc-bare mx-auto max-w-[56rem] [&>*:first-child]:mt-0!">
                    {sec.blocks.map((b, j) => (<ProseBlock key={j} b={b} slots={slots} special={(sb) => <SpecialBlock sec={sec} b={sb} preset={preset} trust={!!x}/>}/>))}
                  </div>
                </div>
              </section>
              {i === feeIdx ? feeSection((i + 1) % 2 === 1) : null}
            </Fragment>);
            return (<Fragment key={sec.id}>
            <section id={sec.id} aria-label={label} className={cn("v9-panel", plain && "v9-panel--plain", anchor)} style={plain
                    ? { "--loc-fade": "#ebebe6" }
                    : undefined}>
              <div className="v9-wrap v9-pad grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
                <div>
                  <div className="lg:sticky lg:top-[9.5rem]">
                    <p className="text-[0.8125rem] font-bold tracking-[0.08em] text-smoke tabular-nums">
                      {String(num).padStart(2, "0")}
                    </p>
                    <p className="mt-2 text-[clamp(1.25rem,1.1rem+0.5vw,1.625rem)] leading-tight font-extrabold tracking-[-0.025em]">
                      {label}
                    </p>
                  </div>
                </div>
                <div className="min-w-0">
                  {long ? <Expandable label={label}>{body}</Expandable> : body}
                </div>
              </div>
            </section>
            {i === feeIdx ? feeSection((i + 1) % 2 === 1) : null}
          </Fragment>);
        })}

      {d.cityText.length && !x ? (<section aria-label="More about this course" className="v9-panel">
          <div className="v9-wrap v9-pad">
            <div className="loc-prose">
              {d.cityText.map((b, j) => (<ProseBlock key={j} b={b}/>))}
            </div>
          </div>
        </section>) : null}

      {/* ---------------- FAQ ---------------- */}
      {d.faq.groups.length ? (<section id="FAQ" aria-labelledby="faq-title" className={cn("v9-panel", anchor)} style={{ containIntrinsicSize: "auto 88rem" }}>
          <div className="v9-wrap v9-pad grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
            {/* the heading stays in view while the questions scroll (desktop), like the section labels */}
            <div>
              <div className="lg:sticky lg:top-[9.5rem]">
                <SectionHead id="faq-title" tag={d.faq.h4 ?? "FAQs"} title={x?.faqTitle ?? navLabel("FAQ", "Frequently Asked Questions")} lede={d.faq.sub}/>
              </div>
            </div>
            <FaqTabs groups={d.faq.groups} idPrefix="lfaq"/>
          </div>
        </section>) : null}

      {/* every "Check Your AI Skill Gap" link on the page opens this popup */}
      {x ? <SkillGapPopupHost form={{ ...x.demoForm, formLocation: "city_popup" }}/> : null}
      {/* the phone/tablet sticky bar's "Book a Demo Session" opens the hero's demo form in a popup */}
      {x?.heroForm ? <DemoPopupHost form={{ ...x.heroForm, formLocation: "city_sticky" }}/> : null}

      {/* ---------------- Closing: one decision, three ways to take it ---------------- */}
      {x?.closing ? (<section id="contact" aria-labelledby="support-title" className="v9-panel scroll-mt-24 bg-pale-blue!">
          <div className="v9-wrap v9-pad flex flex-col items-start gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[40rem]">
              <h2 id="support-title" className="v9-h2">
                {x.closing.title}
              </h2>
              <p className="v9-lede mt-3">{x.closing.body}</p>
              {x.closing.related ? (<p className="mt-4 text-[0.9375rem] leading-relaxed text-smoke [&_a]:font-semibold [&_a]:text-sapphire-deep [&_a]:underline [&_a]:underline-offset-4">
                  <RichText r={x.closing.related}/>
                </p>) : null}
            </div>
            <div className="flex w-full flex-wrap gap-2 lg:w-auto lg:justify-end">
              <DemoLink className="v9-cta max-sm:w-full">
                {x.heroCta.label ?? x.demoForm.title ?? "Check Your AI Skill Gap"}
                <Dot />
              </DemoLink>
              <WhatsAppLink href={contact.whatsapp} text={x.whatsappText} className="v9-ghost gap-2 bg-white! max-sm:flex-1">
                <WhatsAppGlyph className="size-5 text-[#25D366]"/>
                WhatsApp us
                <span className="visually-hidden"> (opens in a new tab)</span>
              </WhatsAppLink>
              <a href={contact.phoneHref} className="v9-ghost gap-2 bg-white! tabular-nums max-sm:flex-1">
                <Phone aria-hidden strokeWidth={2} className="size-4 text-sapphire"/>
                Call us
              </a>
            </div>
          </div>
        </section>) : (<section id="contact" aria-labelledby="support-title" className="v9-panel scroll-mt-24 bg-pale-blue!">
        <div className="v9-wrap v9-pad">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-end">
            <div>
              {d.support?.tag ? (<p className="v9-tag bg-white!">{d.support.tag}</p>) : null}
              <h2 id="support-title" className="v9-h2 mt-4">
                {d.support?.top ?? "Got more questions?"}
              </h2>
              {d.support?.title ? (<p className="mt-3 text-xl font-bold tracking-[-0.02em]">
                  {d.support.title}
                </p>) : null}
              {d.support?.body ? (<p className="v9-lede mt-3">{d.support.body}</p>) : null}
              <div className="mt-6 flex flex-wrap gap-2">
                {(d.support?.links ?? []).map((l) => l.href?.startsWith("tel:") ? (<a key={l.label} href={l.href} className="v9-ghost gap-2 bg-white! tabular-nums">
                      <Phone aria-hidden strokeWidth={2} className="size-4 text-sapphire"/>
                      {l.label}
                    </a>) : l.href ? (<WhatsAppLink key={l.label} href={l.href} text={x?.whatsappText} className="v9-cta">
                      <WhatsAppGlyph className="-mr-1 size-[1.125rem] text-[#25D366]"/>
                      {l.label}
                      <span className="visually-hidden">
                        {" "}
                        on WhatsApp (opens in a new tab)
                      </span>
                      <Dot />
                    </WhatsAppLink>) : null)}
              </div>
            </div>
            {lab ? (<div className="rounded-[1.5rem] bg-white p-6 shadow-[var(--shadow-v9)] sm:p-7">
                <p className="flex items-center gap-2 text-sm font-semibold text-smoke">
                  <MapPin aria-hidden strokeWidth={2} className="size-4 text-flame-deep"/>
                  {lab.hq
                    ? "Head office and Project Innovation Lab"
                    : "Project Innovation Lab"}
                </p>
                <p className="mt-2 text-xl font-bold tracking-[-0.02em]">
                  {lab.city}
                </p>
                <p className="mt-1 text-[0.9875rem] leading-relaxed text-smoke">
                  {lab.address}
                </p>
                <a href={mapsSearch(lab.address)} target="_blank" rel="nofollow noopener" className="mt-4 inline-flex min-h-10 items-center gap-1.5 text-sm font-semibold text-sapphire-deep hover:underline">
                  Open in Google Maps
                  <ExternalLink aria-hidden strokeWidth={2} className="size-4"/>
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </div>) : null}
          </div>
          <div className="mt-12">
            <FormPhotoSplit program={interest} source={`location:${d.path}`}/>
          </div>
        </div>
      </section>)}

      {/* SEO-brief pages: the areas served, as quiet small print just above the footer */}
      {d.cityText.length && x ? <AreasServed blocks={d.cityText} city={d.placeName || lab?.city || "your city"} head={x.areasHead}/> : null}
    </>);
}

/* ------------------------------------------------------------------ */

/** Section-specific blocks inside the live prose: modules, certificates, projects, reviews, buttons. */
function SpecialBlock({ sec, b, preset, trust, }) {
    if (b.k === "modules" && sec.modules?.length)
        return <Modules sec={sec}/>;
    if (b.k === "certs" && sec.certs?.length)
        return <Certs sec={sec}/>;
    if (b.k === "projects" && sec.projects?.length)
        return <Projects sec={sec}/>;
    if (b.k === "reviews" && sec.reviews?.length)
        return trust ? <TrustReviews sec={sec}/> : <Reviews sec={sec}/>;
    if (b.k === "moves" && b.tiles)
        return <RatingTiles items={ratings.items}/>;
    if (b.k === "moves")
        return <AlumniMoves items={b.items} plain={!!b.plain}/>;
    if (b.k === "tools")
        return <ToolStack groups={b.groups}/>;
    if (b.k !== "button")
        return null;
    if (b.href?.startsWith("#"))
        return (<div className="pt-2">
        <DemoLink className={b.primary ? "v9-cta" : "v9-ghost"}>
          {b.label}
          {b.primary ? <Dot /> : null}
        </DemoLink>
      </div>);
    if (!b.href)
        return (<div className="flex flex-wrap items-center gap-3 pt-2">
        <CtaCounsel intent="brochure" size="sm" {...preset}>
          {b.label}
        </CtaCounsel>
        {b.demo ? <DemoDialogButton label={b.demo.label} form={b.demo.form} className="v9-ghost v9-ghost--sm"/> : null}
      </div>);
    const external = /^https?:/.test(b.href);
    return (<div className="pt-2">
      <a href={b.href} 
    // long labels wrap on phones instead of running off the screen
    className={b.primary ? "v9-cta" : "v9-ghost gap-2 text-center whitespace-normal max-sm:w-full max-sm:justify-center"} {...(external ? { target: "_blank", rel: "nofollow noopener" } : {})}>
        {b.label}
        {external ? (<ExternalLink aria-hidden strokeWidth={2} className="size-4"/>) : (<ArrowRight aria-hidden strokeWidth={2} className="size-4 shrink-0"/>)}
        {external ? (<span className="visually-hidden"> (opens in a new tab)</span>) : null}
      </a>
    </div>);
}

function Stories({ d }) {
    const s = d.stories;
    if (s.kind === "real") {
        const people = s.people.map((k) => realStories[k]).filter(Boolean);
        return (<section aria-labelledby="stories-title" className="v9-panel v9-panel--plain">
        <div className="v9-wrap v9-pad">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHead id="stories-title" tag="Learner stories" title={s.h2} lede={s.sub}/>
            {s.stats.length ? (<div className="flex gap-3">
                {s.stats.map((st, i) => (<div key={st.label} className={cn("min-w-[9.5rem] rounded-[1.5rem] p-5", i === 0 ? "bg-white" : "bg-sapphire text-white")}>
                    <h2 className="text-[clamp(2rem,1.7rem+1vw,2.75rem)] leading-none font-extrabold tracking-[-0.04em] tabular-nums">
                      {st.value}
                    </h2>
                    <p className={cn("mt-2 text-[0.875rem] leading-snug font-medium", i === 0 ? "text-smoke" : "text-white/85")}>
                      {st.label}
                    </p>
                  </div>))}
              </div>) : null}
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {people.map((p, i) => (<li key={p.name}>
                <StoryCard name={p.name} meta={`${p.role} · ${p.employer}`} hike={p.hike} quote={p.quote} photo={p.photo} tile={tiles[i % tiles.length]}/>
              </li>))}
          </ul>
          <p className="mt-4 text-[0.8125rem] text-smoke">{ASCI_LINE}</p>
        </div>
      </section>);
    }
    if (d.extra)
        // SEO-brief pages: the site's polaroid strip of real alumni (photos and videos) in place of the quote cards
        return (<section aria-labelledby="stories-title" className="v9-panel v9-panel--plain overflow-hidden">
        <div className="v9-pad">
          <div className="v9-wrap">
            <SectionHead id="stories-title" tag="Learner stories" title={s.title ?? "Our Alumni Speak"} lede={s.sub}/>
          </div>
          <PolaroidStrip className="mt-10" photosOnly exclude={d.extra?.stripExclude} cta={d.extra?.stripCta ? { ...d.extra.stripCta, form: { ...d.extra.demoForm, formLocation: "city_strip" } } : undefined}/>
          {/* written reviews in the home page's card and loop style: real 4-5 star reviews from Google, Course
                Report, Trustpilot and MouthShut (content/reviews-real.ts), each with its own score and platform */}
          <div className="v9-fade-x relative mt-8">
            <Marquee lean repeat={2} pauseOnHover reverse className="items-stretch p-0 py-4 [--duration:240s] [--gap:1rem]">
              <ul className="flex items-stretch gap-4" aria-label="Learner reviews from Google, Course Report, Trustpilot and MouthShut">
                {shuffled(realReviews, d.extra?.reviewShuffle).map((r) => (<li key={r.source + r.name} className="w-[min(82vw,21rem)] shrink-0">
                    <ReviewCard quote={r.quote} name={r.name} role={r.role} source={r.source} stars={r.stars} initials={r.initials}/>
                  </li>))}
              </ul>
            </Marquee>
          </div>
          <div className="v9-wrap mt-4 flex flex-wrap items-center justify-between gap-3">
            {/* no "Read full reviews" link: the reviews page is not finished (client, 3 Dec 2026) */}
            <ReviewSourcesLine className="max-w-[46rem] text-[0.8125rem] leading-relaxed text-smoke"/>
          </div>
        </div>
      </section>);
    return (<section aria-labelledby="stories-title" className="v9-panel v9-panel--plain">
      <div className="v9-wrap v9-pad">
        <SectionHead id="stories-title" tag="Learner stories" title={s.title ?? "Our Alumni Speak"} lede={s.sub}/>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {s.items.map((p, i) => (<li key={p.name}>
              <StoryCard name={p.name} meta={p.org} hike={p.hike} quote={p.quote} photo={p.photo} tile={tiles[i % tiles.length]}/>
            </li>))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          {s.items.some((p) => p.hike) ? (<p className="text-[0.8125rem] text-smoke">{ASCI_LINE}</p>) : (<span />)}
          {/* no "Read full reviews" link: the reviews page is not finished (client, 3 Dec 2026) */}
        </div>
      </div>
    </section>);
}

function StoryCard({ name, meta, hike, quote, photo, }) {
    return (<ReviewCard quote={quote} name={name} role={meta} photo={photo} highlight={hike}/>);
}

function Modules({ sec }) {
    const mods = sec.modules;
    return (<ol className="loc-wide mt-2! flex max-w-[52rem] list-none! flex-col gap-2! pl-0!" aria-label="Modules">
      {mods.map((m, i) => (<li key={m.title + i} className="pl-0! before:hidden!">
          <details className="loc-mod group rounded-[1.25rem] bg-white/55 ring-1 ring-hair open:bg-white open:shadow-[var(--shadow-v9)] open:ring-transparent" open={i === 0}>
            <summary className="flex min-h-14 items-center gap-4 px-5 py-4">
              <span aria-hidden className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-white text-[0.8125rem] font-bold text-char ring-1 ring-hair tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              {/* an H3 (headings run H2 syllabus > H3 module > H4 chapter, no skipped level); looks as before */}
              <h3 className="m-0! min-w-0 flex-1 text-[1.0625rem]! leading-snug! font-bold! tracking-[-0.015em]! text-char">
                {m.title}
              </h3>
              {m.duration ? (<span className="hidden shrink-0 rounded-full bg-canvas px-3 py-1 text-[0.8125rem] font-semibold text-smoke sm:inline-flex">
                  {m.duration}
                </span>) : null}
              <span aria-hidden className="loc-mod-icon inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-canvas text-char">
                <Plus strokeWidth={2.2} className="size-4"/>
              </span>
            </summary>
            <div className="px-5 pb-5 sm:pl-[4.25rem]">
              {m.duration ? (<p className="mb-2 text-[0.8125rem] font-semibold text-smoke sm:hidden">
                  {m.duration}
                </p>) : null}
              {m.body ? (<p className="text-[0.9875rem] leading-relaxed text-smoke">
                  {m.body}
                </p>) : null}
              {m.chapters?.length ? (
            // the program page's full syllabus for this module, shown in full when the module is open
            // (client, 3 Dec 2026): every chapter with every topic
            <>
                  <p className="mt-3 text-[0.8125rem] font-semibold tracking-[0.02em] text-sapphire-deep">
                    {m.chapters.length} {m.chapters.length === 1 ? "chapter" : "chapters"} · {m.chapters.reduce((n, c) => n + c.topics.length, 0)} topics
                  </p>
                  <div className="mt-4 grid gap-x-8 gap-y-6 border-t border-hair pt-5 sm:grid-cols-2">
                    {m.chapters.map((c) => (<div key={c.title}>
                        <h4 className="mt-0! mb-0! text-[0.9375rem] leading-snug font-bold text-char">{c.title}</h4>
                        <ul className="mt-2! flex! list-none! flex-col! gap-1.5! pl-0!" aria-label={`${c.title}: topics`}>
                          {c.topics.map((t) => (
                    // CSS tick (.lb-tickmark in v9.css, pops in when the module opens): 207 of these on the page
                    <li key={t} className="flex gap-2 pl-0! text-[0.875rem] leading-snug text-smoke before:hidden!">
                              <span aria-hidden className="lb-tickmark"/>
                              <span>{t}</span>
                            </li>))}
                        </ul>
                      </div>))}
                  </div>
                </>) : m.topics?.length ? (<ul className="loc-chips mt-3! gap-1.5!" aria-label={`${m.title}: topics`}>
                  {m.topics.map((t) => (<li key={t} className="rounded-full bg-sapphire-tint px-3 py-1 pl-3! text-[0.8125rem] leading-snug font-semibold text-sapphire-deep before:hidden!">
                      {t}
                    </li>))}
                </ul>) : null}
            </div>
          </details>
        </li>))}
    </ol>);
}

function Certs({ sec }) {
    if (sec.certFrame)
        return (<ul className="loc-wide loc-frames mt-8! grid max-w-[60rem] list-none! gap-x-8! gap-y-10! pl-0! sm:grid-cols-2">
        {sec.certs.map((c) => (<li key={c.src} className="pl-0! before:hidden!">
            <figure className="loc-frame-fig">
                <div className="loc-frame">
                  <div className="loc-frame-mat">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={c.src} alt={c.alt} width={c.width ?? 720} height={c.height ?? 510} loading="lazy" decoding="async"/>
                  </div>
                </div>
                {c.title ? (<figcaption className="loc-frame-label">
                    <strong>{c.title}</strong>
                    <span>Sample</span>
                  </figcaption>) : null}
            </figure>
          </li>))}
      </ul>);
    return (<ul className={cn("loc-wide mt-6! grid max-w-[52rem] list-none! gap-3! pl-0! sm:grid-cols-2", sec.certs.length % 3 === 0 && "max-w-[60rem] lg:grid-cols-3")}>
      {sec.certs.map((c, i) => (<li key={c.src} className="pl-0! before:hidden!">
          <CertMotion i={i} float={false} className="h-full" cardClassName="h-full rounded-[1.25rem]">
            <figure className="h-full overflow-hidden rounded-[1.25rem] bg-white p-3 ring-1 ring-hair">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={c.src} alt={c.alt || "Sample certificate"} width={720} height={510} loading="lazy" decoding="async" className="h-auto w-full rounded-[0.75rem] bg-white object-contain"/>
              {c.alt ? (<figcaption className="px-1 pt-2.5 text-[0.8125rem] font-medium text-smoke">
                  {c.alt.replace(/^Learnbay - /, "")}
                </figcaption>) : null}
            </figure>
          </CertMotion>
        </li>))}
    </ul>);
}

/** A stable 0-1 "random" number from a string, so the scatter is the same on server and client. */
const jitter = (key) => {
    let h = 2166136261;
    for (let i = 0; i < key.length; i++)
        h = Math.imul(h ^ key.charCodeAt(i), 16777619);
    return ((h >>> 0) % 1000) / 1000;
};

/**
 * Industry logos for a project card's empty corner (decorative): each one scattered at its own
 * tilt, height offset and size, so the pair reads loose rather than lined up.
 */
/** pixel sizes of the wordmark logos used as project-card brands (public/images/figma) */
const WORDMARK_SIZE = {
    "/images/figma/co-axa.webp": { width: 123, height: 54 },
    "/images/figma/co-deloitte.webp": { width: 289, height: 54 },
    "/images/figma/co-kpmg.webp": { width: 136, height: 54 },
    "/images/figma/co-pwc.webp": { width: 112, height: 54 },
    "/images/figma/co-microsoft.webp": { width: 253, height: 54 },
};

/** a readable company name for a brand logo's alt text: "goldmansachs" or ".../co-kpmg.webp" → "Goldman Sachs" / "KPMG" */
const BRAND_NAMES = {
    abb: "ABB", abbvie: "AbbVie", airbnb: "Airbnb", airtel: "Airtel", axa: "AXA", bmw: "BMW", bookingdotcom: "Booking.com",
    deloitte: "Deloitte", dhl: "DHL", fedex: "FedEx", generalelectric: "General Electric", goldmansachs: "Goldman Sachs",
    gsk: "GSK", hsbc: "HSBC", ikea: "IKEA", jio: "Jio", kpmg: "KPMG", metlife: "MetLife", microsoft: "Microsoft",
    paypal: "PayPal", phonepe: "PhonePe", pwc: "PwC", sap: "SAP", schneiderelectric: "Schneider Electric", tcs: "TCS",
    ups: "UPS", youtube: "YouTube",
};
const brandName = (b) => {
    const key = b.split("/").pop().replace(/\.\w+$/, "").replace(/^co-/, "");
    return BRAND_NAMES[key] ?? key.charAt(0).toUpperCase() + key.slice(1);
};

function Brands({ list, top }) {
    if (!list?.length)
        return null;
    return (<span aria-hidden className={cn("loc-brands", top && "loc-brands--top")}>
      {list.map((b) => {
            const r = (jitter(b + "r") - 0.5) * 24; // -12 to 12 deg
            const y = (jitter(b + "y") - 0.5) * 10; // -5 to 5 px
            const k = 0.88 + jitter(b + "s") * 0.24; // 0.88 to 1.12
            const x = jitter(b + "x") * 6; // 0 to 6 px of extra gap
            return (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={b} src={/^(\/|https?:)/.test(b) ? b : `${ASSET}/images/industry-logos/${b}.svg`} alt={`${brandName(b)} logo`} 
            // a size before load (no layout shift): the icon SVGs are square, the wordmarks use their file size;
            // CSS sets the drawn height
            {...(/^(\/|https?:)/.test(b) ? (WORDMARK_SIZE[b.replace(ASSET, "")] ?? {}) : { width: 26, height: 26 })} loading="lazy" decoding="async" style={{ transform: `translateY(${y.toFixed(1)}px) rotate(${r.toFixed(1)}deg) scale(${k.toFixed(2)})`, marginLeft: `${x.toFixed(1)}px` }}/>);
        })}
    </span>);
}

/** a fixed reorder from a seed (same on server and client, so no hydration mismatch); no seed keeps the order */
function shuffled(list, seed) {
    if (!seed)
        return list;
    const out = [...list];
    let s = seed;
    const rand = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
}

function Projects({ sec }) {
    const list = sec.projects;
    // cards past `projectsVisible` stay in the HTML (crawlable) and show on "View more"
    const visible = sec.projectsVisible && sec.projectsVisible < list.length ? sec.projectsVisible : list.length;
    const gridId = `loc-proj-grid-${sec.id}`;
    return (<>
    <ul id={gridId} className={cn("loc-proj-grid loc-wide mt-6! grid list-none! gap-3! pl-0! sm:grid-cols-2", list.length % 3 === 0 && "lg:grid-cols-3")}>
      {list.map((p, i) => (<li key={(p.title ?? "") + i} className={cn("pl-0! before:hidden!", i >= visible && "loc-proj-more")}>
          <article className="loc-proj relative flex h-full flex-col rounded-[1.25rem] bg-white p-6 shadow-[var(--shadow-v9)]">
            {p.tag || p.brands?.length ? (<div className="mb-3 flex items-center justify-between gap-3">
                {p.tag ? (<span className="inline-flex shrink-0 rounded-full bg-sapphire-tint px-2.5 py-1 text-[0.75rem] font-bold tracking-[0.04em] text-sapphire-deep uppercase">
                    {p.tag}
                  </span>) : null}
                {/* multinationals in this industry, in the empty corners: soft focus, sharpening on hover (decorative, not clients or partners) */}
                <Brands list={p.brands?.slice(0, 2)} top/>
              </div>) : null}
            {p.kicker || p.result ? (<span className="mb-1.5 text-[0.75rem] font-bold tracking-[0.08em] text-sapphire uppercase">
                {p.kicker ?? `Capstone ${String(i + 1).padStart(2, "0")}`}
              </span>) : null}
            <div className="flex items-center gap-3">
              {p.logo ? (<span className="inline-flex h-11 w-16 shrink-0 items-center justify-center rounded-[0.75rem] bg-canvas p-2">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={p.logo} alt={p.title ? `${p.title} logo` : "Project logo"} width={96} height={48} loading="lazy" decoding="async" className="max-h-full w-auto object-contain"/>
                </span>) : null}
              {p.title ? (<h3 className="m-0! text-[1.0625rem]! leading-snug font-bold tracking-[-0.015em]">
                  {p.title}
                </h3>) : null}
            </div>
            {p.challenge ? (<p className="mt-3! mb-0! text-[0.9375rem] leading-relaxed text-char">
                <span className="font-bold">The challenge: </span>
                {p.challenge}
              </p>) : null}
            {p.body ? (<p className={cn("text-[0.9375rem] leading-relaxed text-smoke", p.challenge ? "mt-2.5! mb-0!" : "mt-3!")}>
                {p.challenge ? <span className="font-bold text-char">You build: </span> : null}
                {p.body}
              </p>) : null}
            {p.result ? (<div className="mt-4 rounded-[0.875rem] bg-sapphire-tint px-4 py-3">
                <p className="m-0! flex items-center gap-1.5 text-[0.75rem] font-bold tracking-[0.06em] text-sapphire-deep uppercase">
                  <Target aria-hidden className="size-4 shrink-0"/>
                  Result to hit
                </p>
                <p className="mt-1! mb-0! text-[0.875rem] leading-snug font-semibold text-char">{p.result}</p>
              </div>) : null}
            {p.uses || (p.brands?.length ?? 0) > 2 ? (<div className="mt-auto flex items-end justify-between gap-3 pt-4">
                {p.uses ? <p className="m-0! text-[0.8125rem] font-semibold text-char/70">{p.uses}</p> : <span />}
                <Brands list={p.brands?.slice(2, 4)}/>
              </div>) : null}
          </article>
        </li>))}
    </ul>
    {visible < list.length ? <ProjectsMore target={gridId} more={list.length - visible}/> : null}
    </>);
}

/**
 * Reviews with proof: the site's real platform ratings (Course Report, SwitchUp, Google, LinkedIn)
 * above the alumni quotes, each on a soft tile with a large photo so the person is the first thing seen.
 */
function TrustReviews({ sec }) {
    const tones = ["bg-t-sky", "bg-t-mint", "bg-t-peach", "bg-t-lilac"];
    return (<div className="loc-wide mt-6! max-w-[56rem]">
      <RatingBoard title="Courses top rated on" titleAs="p" sub="Ratings from learners on independent review sites" items={ratings.items} layout="grid"/>
      <ul className={cn("mt-3! grid list-none! gap-3! pl-0!", sec.reviews.length % 3 === 0 ? "md:grid-cols-3" : "sm:grid-cols-2")}>
        {sec.reviews.map((r, i) => (<li key={r.name + i} className="pl-0! before:hidden!">
            <figure className={cn("flex h-full flex-col rounded-[1.5rem] p-6 sm:p-7", tones[i % tones.length])}>
              <figcaption className="flex items-center gap-4">
                {r.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={r.photo} alt={`${r.name}, Learnbay alumnus`} width={128} height={128} loading="lazy" decoding="async" className="size-16 shrink-0 rounded-2xl object-cover object-top ring-4 ring-white/70"/>) : null}
                <span>
                  <span className="block text-[1.0625rem] font-bold tracking-[-0.015em] text-char">
                    {r.name}
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-[0.8125rem] font-semibold text-char/70">
                    <GraduationCap aria-hidden strokeWidth={2} className="size-4 text-sapphire"/>
                    Learnbay alumnus
                  </span>
                </span>
              </figcaption>
              <blockquote className="mt-5 text-[1rem] leading-relaxed text-char/90">
                &ldquo;{r.quote}&rdquo;
              </blockquote>
            </figure>
          </li>))}
      </ul>
    </div>);
}

/** Platform ratings, then real alumni moves into AI roles: photo, from -> to, company, LinkedIn. */
/** The plain text of a rich paragraph's spans: [label, body] (the source puts the label in bold). */
const paraParts = (b) => {
    if (b.k !== "p")
        return null;
    const label = b.r.find((x) => typeof x !== "string");
    const body = b.r.filter((x) => typeof x === "string").join("");
    return { label: label && typeof label !== "string" ? label.t.trim() : "", body: body.replace(/^\s*:\s*/, "").trim() };
};

const AREAS_SHOWN = 24;

/**
 * The areas this classroom serves (word for word from the live page's lists): localities as chips
 * with their PIN codes, the first few shown and the rest behind "Show all", then the "Locations
 * offered" phrases as quieter tags. Every chip is in the HTML, so crawlers read the full list.
 */
function AreasServed({ blocks, city, head }) {
    const [areasP, offeredP] = blocks.map(paraParts);
    const areas = areasP ? [...areasP.body.matchAll(/\s*([^,\[\]]+?)\s*\[(\d{6})\]/g)].map((m) => ({ name: m[1].trim(), pin: m[2] })) : [];
    const offered = offeredP ? offeredP.body.replace(/\.$/, "").split(/\s*,\s*/).filter(Boolean) : [];
    if (areas.length < 5) {
        return (<section aria-label={`Areas we serve in ${city}`} className="v9-panel">
        <div className="v9-wrap py-8 sm:py-10">
          <div className="loc-areas">
            {blocks.map((b, j) => (<ProseBlock key={j} b={b}/>))}
          </div>
        </div>
      </section>);
    }
    const extra = areas.length - AREAS_SHOWN;
    return (<section aria-labelledby="areas-title" className="v9-panel" style={{ containIntrinsicSize: "auto 40rem" }}>
      <div className="v9-wrap v9-pad grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
        {/* the heading stays in view while the area list scrolls (desktop), like the FAQ */}
        <div>
          <div className="lg:sticky lg:top-[9.5rem]">
            <SectionHead id="areas-title" tag="Areas we serve" title={head?.title ?? `AI Classes Near You in ${city}`} lede={head?.lede ?? `Learners join our BTM Layout lab and live online classes from ${areas.length}+ localities across ${city}.`}/>
          </div>
        </div>
        <div className="loc-areas-wrap min-w-0">
          <h3 className="loc-areas-label">{areasP?.label || `Locations in ${city}`}</h3>
          <input id="areas-all" type="checkbox" className="loc-areas-toggle visually-hidden" aria-label={`Show all ${areas.length} areas`}/>
          <ul className="loc-area-list">
            {areas.map((a, i) => (
        // CSS pin (.lb-pinmark in v9.css, bounces on hover): ~75 of these on the page
        <li key={a.name + a.pin} className={cn("loc-area", i >= AREAS_SHOWN && "is-extra")}>
                <span aria-hidden className="lb-pinmark"/>
                {a.name}
                <span className="loc-area-pin">{a.pin}</span>
              </li>))}
          </ul>
          {extra > 0 ? (<label htmlFor="areas-all" className="loc-areas-more v9-ghost v9-ghost--sm mt-4 inline-flex cursor-pointer gap-2">
              <span className="when-closed">Show all {areas.length} areas</span>
              <span className="when-open">Show fewer areas</span>
              <ChevronDown aria-hidden strokeWidth={2} className="loc-areas-chev size-4"/>
            </label>) : null}
          {offered.length ? (<>
              <h3 className="loc-areas-label mt-8!">{offeredP?.label || "Locations offered"}</h3>
              <ul className="loc-offered-list">
                {offered.map((o) => (<li key={o}>{o}</li>))}
              </ul>
            </>) : null}
        </div>
      </div>
    </section>);
}

/** Tools & tech stack: one card, a labelled row per group, each tool a logo chip (or a lettered tile). */
function ToolStack({ groups }) {
    return (<div className="loc-wide mt-6! overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-hair">
      {groups.map((g) => (<div key={g.label} className="grid gap-3 border-b border-hair px-5 py-5 last:border-b-0 sm:grid-cols-[10.5rem_minmax(0,1fr)] sm:items-center sm:gap-6 sm:px-7">
          <p className="m-0! text-[0.75rem]! font-bold tracking-[0.08em] text-smoke! uppercase">{g.label}</p>
          <ul className="loc-tools m-0! list-none! pl-0!">
            {g.items.map((t) => (
            // explicit padding (important) so the copy's bullet-list indent can't change it: 5px top, bottom and left
            <li key={t.name} className="loc-tool py-[0.3125rem]! pr-[0.875rem]! pl-[0.3125rem]! before:hidden!">
                {/* every logo sits in the same small white tile, so chips line up whatever the logo's shape */}
                <span aria-hidden className={cn("loc-tool-ic", t.fill && "loc-tool-ic--fill", !t.logo && "loc-tool-ic--mono")}>
                  {t.logo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={t.logo} alt={`${t.name} logo`} width={24} height={24} loading="lazy" decoding="async"/>) : ((t.mono ?? t.name[0]))}
                </span>
                {t.name}
              </li>))}
          </ul>
        </div>))}
    </div>);
}

function AlumniMoves({ items, plain }) {
    return (<div className={cn("loc-wide mt-6! max-w-[56rem]", plain && "mx-auto")}>
      <RatingBoard title={plain ? null : "Courses top rated on"} titleAs="p" sub={plain ? null : "Ratings from learners on independent review sites"} items={ratings.items} layout="grid"/>
      {items.length ? (<ul className={cn("mt-3! grid list-none! gap-3! pl-0! sm:grid-cols-2", items.length % 3 === 0 && "lg:grid-cols-3")}>
        {items.map((a) => (<li key={a.name} className="pl-0! before:hidden!">
            <figure className="flex h-full flex-row overflow-hidden rounded-[1.5rem] bg-white ring-1 ring-hair sm:flex-col">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={a.photo} alt={`${a.name}, Learnbay alumnus`} width={480} height={600} loading="lazy" decoding="async" className="w-28 shrink-0 object-cover object-top sm:aspect-[4/3] sm:w-full"/>
              <figcaption className="flex min-w-0 flex-1 flex-col gap-1 p-4">
                <span className="text-[1.0625rem] font-bold tracking-[-0.015em] text-char">{a.name}</span>
                <span className="text-[0.875rem] leading-snug text-smoke">
                  {a.from} <span aria-hidden className="text-sapphire">→</span>
                  <span className="visually-hidden"> to </span> <strong className="font-semibold text-char">{a.to}</strong>
                </span>
                {a.company ? <span className="text-[0.8125rem] font-semibold text-char/75">{a.company}</span> : null}
                {/* no LinkedIn or alumni-page link: alumni cards never send readers off the page (client, 3 Dec 2026) */}
              </figcaption>
            </figure>
          </li>))}
      </ul>) : null}
    </div>);
}

function Reviews({ sec }) {
    return (<ul className="loc-wide mt-6! grid list-none! gap-3! pl-0! sm:grid-cols-2">
      {sec.reviews.map((r, i) => (<li key={r.name + i} className="pl-0! before:hidden!">
          <StoryCard name={r.name} meta={null} hike={null} quote={r.quote} photo={r.photo} tile={tiles[(i + 2) % tiles.length]}/>
        </li>))}
    </ul>);
}
