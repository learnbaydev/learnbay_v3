// Private copy for the FDE Career Transition page (22 Dec 2026), from src/components/fde-v4/flagship.tsx: this branch's own copy serves its other pages unchanged.
"use client";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { AudioLines, BadgeCheck, BarChart3, BookOpen, Bot, BrainCircuit, Captions, ChevronDown, CircleAlert, CircleCheck, Cloud, CloudUpload, Code2, Cpu, Database, FileText, FlaskConical, GitPullRequest, GitPullRequestArrow, Globe2, Layers, LineChart, LockKeyhole, Mail, Maximize, MessageSquareText, MessagesSquare, MonitorPlay, Network, Play, Radio, Rocket, Route, ScanEye, ScanText, Search, Shield, Sparkles, Target, TrendingUp, Users, Video, Volume2, Wallet, Wrench, Zap, } from "@/v3/components/icons";
import { VideoFacade } from "@/v3/components/location/video-facade";
import { YouTubeFacade } from "@/v3/components/location/yt-facade";
import { CtaCounsel, SectionHead } from "@/v3/components/v9/cta";
import { cn } from "@/v3/lib/utils";
import { FLAGSHIP_PROJECTS, FLAGSHIP_PROOFS } from "@/v3/components/fde-10-month/kit/components/fde-v4/flagship-data";
import { STACK } from "@/v3/components/fde-v4/flagship-stack";
/** the tab marks, as on the Capstone tab of the industry projects (./projects.tsx) */
const TAB_ICONS = [AudioLines, ScanText, Bot, GitPullRequestArrow, LockKeyhole, ScanEye];
/** one icon per pipeline step, drawn from what the step does */
const STEP_ICONS = [
    [Radio, MessageSquareText, BrainCircuit, AudioLines, Rocket], // listen, transcribe, think, speak, ship
    [CloudUpload, ScanText, FileText, Shield, Route, TrendingUp], // ingest, read, extract, verify, route, learn
    [MessagesSquare, Route, Network, Wrench, BadgeCheck, CircleCheck], // intake, route, plan, act, approve, resolve
    [Network, Target, Shield, Code2, FlaskConical, GitPullRequest], // understand, plan, protect, transform, verify, deliver
    [Database, BrainCircuit, LineChart, Zap, Cloud, LockKeyhole], // data, train, evaluate, optimize, serve, govern
    [Video, Search, CircleAlert, Zap, MessageSquareText, TrendingUp], // capture, detect, unknown, act, explain, improve
];
/* Icons for projects that are not the FDE file's six, keyed by `short` (18 Dec 2026: the FDE copy-V2 draft capstones
   and the Cloud & DevOps V3 capstones). A project not listed here keeps the icon of its position, as before. */
const TAB_BY_SHORT = {
    "Knowledge AI": BookOpen,
    "Data Agent": Database,
    Platform: Layers,
    Migration: CloudUpload,
    "Supply chain": Shield,
    Multicloud: Cloud,
    AIOps: LineChart,
    FinOps: Wallet,
    "LLM infra": Cpu,
    // FDE copy V2 (19 Dec 2026, the FDE Accelerator brochure): VaaniOS for a bank, then the five elective capstones
    "Voice agent": AudioLines,
    "BFSI capstone": Shield,
    "Retail capstone": BarChart3,
    "SaaS capstone": Layers,
    "Healthcare capstone": FileText,
    "Manufacturing capstone": Wrench,
};
const STEPS_BY_SHORT = {
    "Knowledge AI": [CloudUpload, Layers, Search, MessageSquareText, Shield, LineChart], // connect, index, retrieve, answer, guard, evaluate
    "Data Agent": [Database, Layers, MessageSquareText, Code2, Shield, BarChart3], // connect, model, ask, query, check, deliver
    Platform: [Cloud, Layers, Rocket, GitPullRequest, Shield], // provision, template, deliver, release, govern
    Migration: [Search, Layers, Database, Code2, Route], // assess, land, replicate, modernise, cut over
    "Supply chain": [Search, Shield, BadgeCheck, CircleCheck, LockKeyhole], // scan code, build and scan, sign, admit, run safely
    Multicloud: [Target, Code2, Shield, Database, FlaskConical], // design, codify, guard, replicate, drill
    AIOps: [Radio, CircleAlert, Network, BrainCircuit, Wrench], // instrument, detect, correlate, diagnose, act
    FinOps: [Wallet, Search, Zap, GitPullRequest, LineChart], // allocate, find waste, optimise, propose, track
    "LLM infra": [Cpu, TrendingUp, BarChart3, LineChart, Rocket], // serve, scale, meter, observe, release
    "Voice agent": [Radio, MessageSquareText, LockKeyhole, Search, AudioLines, Users], // speak, transcribe, verify, answer, reply, hand off
    "BFSI capstone": [Mail, ScanText, Route, BadgeCheck, LockKeyhole, BarChart3], // ingest, extract, route, approve, protect, report
    "Retail capstone": [Search, Database, Target, MessageSquareText, FlaskConical, Rocket], // search, stock, suggest, talk, evaluate, roll out
    "SaaS capstone": [Layers, MonitorPlay, Wrench, Wallet, Shield, FlaskConical], // isolate, copilot, act, meter, cap, evaluate
    "Healthcare capstone": [Cpu, FileText, Users, LockKeyhole, ScanEye, LineChart], // serve, draft, review, protect, check, monitor
    "Manufacturing capstone": [BookOpen, Radio, BrainCircuit, FileText, Shield, BarChart3], // manuals, alarms, diagnose, work order, safety, report
};
const PROOF_ICONS = [Code2, Globe2, BarChart3, Users];
/** the file's step and sprint lines follow a "Label:" and start lower case; on their own line they start with a capital */
const cap = (t) => t.charAt(0).toUpperCase() + t.slice(1);
/** the video id from a YouTube watch, share, shorts or embed link (or a bare id) */
function youTubeId(url) {
    const m = url.trim().match(/(?:youtu\.be\/|v=|\/embed\/|\/shorts\/)([\w-]{11})/) ?? url.trim().match(/^([\w-]{11})$/);
    return m ? m[1] : null;
}
/** `lede`: a page's own line under the heading (FDE V7, 9 Dec 2026); default V4's */
/* `projects`, `title`, `tag`, `proofs`: another course's own six flagship projects and words (copy V2 of the Cloud &
   DevOps masters page, 18 Dec 2026); left out, the FDE projects and words stay, so the FDE page is unchanged */
/* `imageOnly`: each project shows its thumbnail as a plain image, with no video, play button or player bar (FDE copy V2
   and Cloud masters V3, client 18 Dec 2026: "remove videos from both pages keep just the thumbnail as image and no play
   button - simple image"); the teasers stay in public/videos */
export function FdeV4Flagship({ program, programTitle, lede, projects, title, tag, proofs, imageOnly }) {
    const list = projects ?? FLAGSHIP_PROJECTS;
    const [active, setActive] = useState(0);
    const tabs = useRef([]);
    const still = useReducedMotion();
    const onKey = (e) => {
        const n = list.length;
        const go = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: n - 1 }[e.key];
        if (go === undefined)
            return;
        e.preventDefault();
        const k = (go + n) % n;
        setActive(k);
        tabs.current[k]?.focus();
    };
    return (<section id="capstone-projects" aria-labelledby="flagship-title" className="v9-panel scroll-mt-[8.5rem]">
      <div className="v9-wrap v9-pad">
        <SectionHead id="flagship-title" tag={tag ?? "Capstone projects"} title={title ?? "6 Flagship Projects. Built, Fine-tuned, Deployed."} lede={lede ?? "Each one covers a different AI modality, is built on open-source models, gets fine-tuned, deployed and wrapped in an application layer, and can be reused across several industries."}/>

        {/* the project switcher; five projects fill their rows: 5, 3 + 2, or 2 + 2 + 1 (10-month FDE program, 22 Dec 2026) */}
        <div role="tablist" aria-label="Flagship projects" className={cn("mt-10 grid grid-cols-2 gap-2", list.length === 5 ? "max-sm:[&>*:last-child]:col-span-2 sm:max-xl:grid-cols-6 sm:max-xl:[&>*]:col-span-2 sm:max-xl:[&>*:nth-child(n+4)]:col-span-3 xl:grid-cols-5" : "sm:grid-cols-3 xl:grid-cols-6")}>
          {list.map((q, k) => {
            const Icon = TAB_BY_SHORT[q.short] ?? TAB_ICONS[k] ?? Sparkles;
            const on = k === active;
            return (<button key={q.name} ref={(el) => {
                    tabs.current[k] = el;
                }} type="button" role="tab" id={`fv4f-tab-${k}`} aria-selected={on} aria-controls="fv4f-panel" tabIndex={on ? 0 : -1} onClick={() => setActive(k)} onKeyDown={onKey} className={cn("fv4f-tab relative isolate flex items-center gap-3 rounded-[1.125rem] p-2.5 pr-3 text-left max-[23.4375rem]:gap-2 max-[23.4375rem]:pr-2", on ? "" : "shadow-[0_0_0_1px_rgb(255_255_255/0.09)] hover:bg-[rgb(255_255_255/0.04)]")}>
                {/* the selected tab is a white card that glides to the tab picked (client, 9 Dec 2026: "the selected one
                    will look in white"); one shared element, so it moves rather than blinks. Reduced motion: it jumps */}
                {on ? (<motion.span aria-hidden layoutId="fv4f-tab-on" transition={still ? { duration: 0 } : { type: "spring", stiffness: 380, damping: 34, mass: 0.9 }} className="absolute inset-0 -z-10 rounded-[1.125rem] bg-[#fff] shadow-[0_0.75rem_2rem_-1rem_rgb(255_255_255/0.45)]"/>) : null}
                <span aria-hidden className={cn("inline-flex size-10 shrink-0 items-center justify-center rounded-[0.75rem] transition-colors duration-200", on ? "bg-[#1f4fe0] text-[#fff]" : "bg-[rgb(255_255_255/0.06)] text-[#a1a1a6]")}>
                  <Icon aria-hidden strokeWidth={1.8} className="size-5"/>
                </span>
                <span className="min-w-0">
                  <span className={cn("block text-[0.875rem] leading-tight font-semibold transition-colors duration-200", on ? "text-[#111114]" : "text-[#d2d2d7]")}>{q.short}</span>
                  <span className={cn("mt-0.5 block truncate text-[0.75rem] transition-colors duration-200", on ? "text-[#55555c]" : "text-[#86868b]")}>{q.name.split(":")[0]}</span>
                </span>
              </button>);
        })}
        </div>

        <div id="fv4f-panel" role="tabpanel" aria-labelledby={`fv4f-tab-${active}`} tabIndex={0} className="mt-3 rounded-[2rem] bg-[#161617] p-3 shadow-[0_0_0_1px_rgb(255_255_255/0.07)] sm:p-4">
          <AnimatePresence mode="wait" initial={false}>
            <Panel key={active} p={list[active]} k={active} program={program} programTitle={programTitle} imageOnly={imageOnly}/>
          </AnimatePresence>
        </div>

        {/* shared footer: the four proofs of delivery and the brochure */}
        <div className="mt-10 grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-10">
          <div>
            <p className="text-[1.0625rem] font-semibold tracking-[-0.01em] text-[#f5f5f7]">Every project ends with the same four proofs of delivery</p>
            <ul className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-4">
              {(proofs ?? FLAGSHIP_PROOFS).map((t, k) => {
            const Icon = PROOF_ICONS[k];
            return (<li key={t} className="flex items-center gap-3 rounded-[1.125rem] bg-[#161617] p-3 pr-4 shadow-[0_0_0_1px_rgb(255_255_255/0.07)]">
                    <span aria-hidden className="inline-flex size-10 shrink-0 items-center justify-center rounded-[0.75rem] bg-[rgb(110_139_255/0.16)] text-[#6e8bff]">
                      <Icon aria-hidden strokeWidth={1.8} className="size-5"/>
                    </span>
                    <span className="text-[0.875rem] leading-snug font-medium text-[#d2d2d7]">{t}</span>
                  </li>);
        })}
            </ul>
          </div>
          <CtaCounsel intent="brochure" program={program} programTitle={programTitle}>
            Project Handbook
          </CtaCounsel>
        </div>
        <p className="mt-5 text-[0.8125rem] leading-relaxed text-[#86868b]">Latency, accuracy and data-size figures are project targets, not guarantees.</p>
      </div>
    </section>);
}
function Panel({ p, k, program, programTitle, imageOnly }) {
    const reduce = useReducedMotion();
    const [brand, ...rest] = p.title.split(": ");
    // phones (client, 9 Dec 2026: the phone version): the build details (how it works, build journey, industries, tools
    // by layer) fold under one toggle, so a project reads as its pitch, video, deliverables and why it stands out first;
    // nothing is removed. From 768px everything shows as before. A new project starts folded (the panel is keyed).
    const [more, setMore] = useState(false);
    const fold = more ? "contents" : "contents max-md:hidden";
    return (<motion.div initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="grid gap-3">
      {/* what it is, beside the project's video */}
      <div className="grid items-center gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="p-3 sm:p-5 lg:p-6">
          <h3 className="text-[clamp(2rem,1.55rem+1.5vw,3rem)] leading-none font-bold tracking-[-0.045em] text-[#f5f5f7]">{brand}</h3>
          <p className="mt-3 text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-snug font-semibold tracking-[-0.02em] text-[#6e8bff]">{rest.join(": ")}</p>
          <p className="mt-4 max-w-[60ch] text-[1rem] leading-relaxed text-[#a1a1a6]">{p.oneLiner}</p>
          <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[rgb(255_255_255/0.1)] pt-6">
            {[...p.meta.slice(1), { label: "Signature skill", value: p.signature }, p.meta[0]].map((m) => (<div key={m.label} className="min-w-0">
                <dt className="text-[0.75rem] text-[#86868b]">{m.label}</dt>
                <dd className="mt-1 text-[0.9375rem] leading-snug font-semibold text-[#f5f5f7]">{m.value}</dd>
              </div>))}
          </dl>
        </div>
        {/* the project's video in place of the client brief (client, 8 Dec 2026: "In the client brief section, remove that
            part and make the section for embedded YouTube video") */}
        <ProjectVideo p={p} imageOnly={imageOnly}/>
      </div>

      {/* the working cards are white on the dark stage (client, 8 Dec 2026: "How it works, build journey, one engine many
            industries, deliverables, tools by layer, all should be in white card") */}
      <button type="button" aria-expanded={more} aria-controls={`fv4f-more-${k}`} onClick={() => setMore((v) => !v)} className="fv4f-more inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 text-[0.9375rem] font-semibold text-[#f5f5f7] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.18)] md:hidden">
        {more ? "Hide how it's built" : "Show how it's built"}
        <ChevronDown aria-hidden strokeWidth={2.2} className={cn("size-4 transition-transform duration-200", more && "rotate-180")}/>
      </button>
      <div id={`fv4f-more-${k}`} className={fold}>
        <Flow p={p} k={k}/>
      </div>

      <div className="grid gap-3 lg:grid-cols-3">
        <div className={fold}>
          <Journey p={p}/>
        </div>
        <div className={fold}>
          <Industries p={p}/>
        </div>
        <div className="flex flex-col rounded-[1.5rem] bg-[#fff] p-6">
          <CardHead title="Deliverables" aside="For your GitHub and résumé"/>
          <ul className="mt-5 grid gap-3">
            {p.deliverables.map((d) => (<li key={d} className="flex items-start gap-2.5 text-[0.875rem] leading-snug text-[#424245]">
                <CircleCheck aria-hidden strokeWidth={2} className="mt-px size-[1.125rem] shrink-0 text-[#1f4fe0]"/>
                {d}
              </li>))}
          </ul>
          {/* client, 8 Dec 2026: "the deliverable card Add a CTA for download project details"; it opens the brochure form,
            like the section's Project Handbook */}
          {/* centred in the card (client, 8 Dec 2026) */}
          <div className="mt-auto flex justify-center pt-6">
            <CtaCounsel intent="brochure" size="sm" program={program} programTitle={programTitle}>
              Download Project Details
            </CtaCounsel>
          </div>
        </div>
      </div>

      <div className={cn("rounded-[1.5rem] bg-[#fff] p-6 sm:p-8", !more && "max-md:hidden")}>
        <CardHead title="Tools by layer" aside={p.toolsAside ?? "Open-source first"}/>
        <Stack p={p}/>
      </div>

      {/* compact (client, 9 Dec 2026: "Reduce the height of this section"): tighter padding, a smaller tile, closer lines */}
      <div className="flex items-start gap-3.5 rounded-[1.25rem] bg-[rgb(110_139_255/0.1)] px-4 py-3.5 shadow-[inset_0_0_0_1px_rgb(110_139_255/0.22)] sm:px-5 sm:py-4">
        <span aria-hidden className="inline-flex size-8 shrink-0 items-center justify-center rounded-[0.625rem] bg-[#1f4fe0] text-[#fff]">
          <Sparkles aria-hidden strokeWidth={1.8} className="size-4"/>
        </span>
        <div>
          <p className="text-[0.9375rem] leading-tight font-semibold text-[#f5f5f7]">Why it stands out</p>
          {/* the file's line follows "Why it stands out:", so it starts lower case; here it stands as its own sentence */}
          <p className="mt-1 max-w-[80ch] text-[0.9375rem] leading-snug text-[#d2d2d7]">{cap(p.why)}</p>
          {p.note ? <p className="mt-1 text-[0.8125rem] leading-snug text-[#86868b]">{p.note}</p> : null}
        </div>
      </div>
    </motion.div>);
}
const STACK_ICONS = {
    audio: AudioLines,
    brain: BrainCircuit,
    voice: Volume2,
    network: Network,
    globe: Globe2,
    database: Database,
    scan: ScanText,
    eye: ScanEye,
    shield: Shield,
    flask: FlaskConical,
    code: Code2,
    pr: GitPullRequest,
    mail: Mail,
    wrench: Wrench,
    chart: BarChart3,
    cpu: Cpu,
    layers: Layers,
    zap: Zap,
    bot: Bot,
    users: Users,
    route: Route,
    lock: LockKeyhole,
    file: FileText,
    target: Target,
    sparkles: Sparkles,
    upload: CloudUpload,
    screen: MonitorPlay,
};
/**
 * Tools by layer as logo chips (client, 9 Dec 2026: "Use logos for the tool by layer sections ... the text looks so
 * heavy. Make it clean"): each layer is a quiet grey label over a row of light chips, the tool's real logo on a white
 * disc, its name in ink and any detail in grey (./flagship-stack.ts). One column on phones and tablets, then two
 * (1024px) and three (1280px) flowing columns that pack the layers without gaps, so the card stays close to its old
 * height. A layer missing from the stack file shows the file's own text.
 */
function Stack({ p }) {
    const own = p.stack ?? STACK[p.short] ?? {};
    return (<div className="mt-6 gap-x-10 lg:columns-2 xl:columns-3">
      {p.tools.map((t) => {
            const tools = own[t.layer] ?? t.tools.map((n) => ({ n, i: "layers" }));
            return (<div key={t.layer} className="min-w-0 break-inside-avoid border-t border-[#efeff2] py-4">
            <p className="text-[0.8125rem] font-medium text-[#6e6e73]">{t.layer}</p>
            <ul className="mt-2.5 flex flex-wrap gap-1.5">
              {tools.map((x) => {
                    const Icon = x.i ? STACK_ICONS[x.i] : null;
                    return (<li key={x.n + (x.d ?? "")} className="inline-flex max-w-full min-w-0 items-center gap-2 rounded-[0.875rem] bg-[#f5f5f7] py-1 pr-3 pl-1 text-[0.8125rem] leading-snug">
                    <span aria-hidden className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-[#fff] shadow-[inset_0_0_0_1px_rgb(0_0_0/0.06)]">
                      {x.l ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={x.l} alt="" width={16} height={16} loading="lazy" decoding="async" className="size-[1.125rem] object-contain"/>) : Icon ? (<Icon aria-hidden strokeWidth={1.8} className="size-3.5 text-[#6e6e73]"/>) : null}
                    </span>
                    <span className="min-w-0">
                      <span className="font-medium text-[#1d1d1f]">{x.n}</span>
                      {x.d ? <span className="text-[#86868b]"> {x.d}</span> : null}
                    </span>
                  </li>);
                })}
            </ul>
          </div>);
        })}
    </div>);
}
/** the client's thumbnail for a project (16:9 WebP at 960 and 1920 wide); the video sits in about half the content width
 *  from 1024px up, the full width below */
const posterOf = (p) => ({
    src: `${p.thumb}-1920.webp`,
    srcSet: `${p.thumb}-960.webp 960w, ${p.thumb}-1920.webp 1920w`,
    sizes: "(min-width: 64rem) 50vw, 100vw",
});
/** the project's YouTube video (the site's facade: the player loads only on play), on the client's own thumbnail.
 *  Until the client's link is in ./flagship-data.ts, a still player holds the place (client, 8 Dec 2026: "Wherever
 *  there is a YouTube video embedding, put a mockup for the time being"; then "Replace all the icons of the thumbnail
 *  for the video section with this placeholder", their file "FDE_project_thumbnails_no_play_button"): the thumbnail,
 *  a play button in its clear centre and a player bar. Decorative and not clickable; no running time or view count is
 *  shown, since there is no video yet. */
function ProjectVideo({ p, imageOnly }) {
    const id = youTubeId(p.video);
    const poster = posterOf(p);
    if (imageOnly)
        return (<div className="relative aspect-video w-full overflow-hidden rounded-[1.5rem] bg-[#f5f5f7]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={poster.src} srcSet={poster.srcSet} sizes={poster.sizes} alt={p.title} width={1920} height={1080} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover"/>
      </div>);
    if (id)
        return <YouTubeFacade id={id} title={p.title} poster={poster}/>;
    // a teaser hosted on the site (public/videos, client 18 Dec 2026): plays on click, captions from the .vtt beside it
    if (/\.mp4$/i.test(p.video))
        return <VideoFacade src={p.video} captions={p.video.replace(/\.mp4$/i, ".vtt")} title={p.title} duration={p.videoLength} poster={poster}/>;
    return (<div aria-hidden className="@container relative aspect-video w-full overflow-hidden rounded-[1.5rem] bg-[#f5f5f7] shadow-[inset_0_0_0_1px_rgb(255_255_255/0.08)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={poster.src} srcSet={poster.srcSet} sizes={poster.sizes} alt="" width={1920} height={1080} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover"/>
      {/* play, in the thumbnail's clear centre */}
      <span className="absolute top-1/2 left-1/2 inline-flex size-[max(3.25rem,12cqw)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#1f4fe0] text-[#fff] shadow-[0_0.75rem_2rem_rgb(31_79_224/0.45)]">
        <svg viewBox="0 0 24 24" className="ml-[0.6cqw] size-[42%]" fill="currentColor">
          <path d="M8 5.5v13a1 1 0 0 0 1.52.85l10.4-6.5a1 1 0 0 0 0-1.7L9.52 4.65A1 1 0 0 0 8 5.5Z"/>
        </svg>
      </span>
      {/* the player bar */}
      <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(to_top,rgb(0_0_0/0.55),transparent)] px-[4cqw] pt-[6cqw] pb-[3cqw]">
        <div className="relative h-[3px] rounded-full bg-[rgb(255_255_255/0.4)]">
          <span className="absolute inset-y-0 left-0 w-[3%] rounded-full bg-[#6e8bff]"/>
          <span className="absolute top-1/2 left-[3%] size-[9px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#6e8bff]"/>
        </div>
        <div className="mt-[2cqw] flex items-center gap-[3cqw] text-[#fff]">
          <Play aria-hidden strokeWidth={2} className="size-[max(0.875rem,3cqw)]"/>
          <Volume2 aria-hidden strokeWidth={2} className="size-[max(0.875rem,3cqw)]"/>
          <span className="ml-auto"/>
          <Captions aria-hidden strokeWidth={2} className="size-[max(0.875rem,3cqw)]"/>
          <Maximize aria-hidden strokeWidth={2} className="size-[max(0.875rem,3cqw)]"/>
        </div>
      </div>
    </div>);
}
function CardHead({ title, aside }) {
    return (<div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <h4 className="text-[1.0625rem] font-semibold tracking-[-0.01em] text-[#1d1d1f]">{title}</h4>
      <p className="text-[0.8125rem] text-[#6e6e73]">{aside}</p>
    </div>);
}
/** the file's pipeline as a flow: one node per step on a line, a light travelling along it and each node lighting as
 *  it passes (CSS, ./flagship.css; still under reduced motion) */
function Flow({ p, k }) {
    const n = p.pipeline.length;
    const edge = `calc((100% - ${n - 1} * 1rem) / ${n} / 2)`;
    return (<div className="rounded-[1.5rem] bg-[#fff] p-6 sm:p-8">
      <CardHead title="How it works" aside={p.modality}/>
      <ol className="fv4f-flow relative mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))]" style={{ "--n": n, "--t": `${n * 1.15}s` }}>
        <span aria-hidden className="fv4f-track absolute top-6 hidden lg:block" style={{ left: edge, right: edge }}>
          <span className="fv4f-run"/>
        </span>
        {p.pipeline.map((s, j) => {
            const Icon = (STEPS_BY_SHORT[p.short] ?? STEP_ICONS[k])?.[j] ?? Sparkles;
            return (<li key={s.step} className="relative flex flex-col items-center text-center" style={{ "--k": j }}>
              <span className="fv4f-node relative isolate inline-flex size-12 items-center justify-center rounded-full bg-[#fff] text-[#1f4fe0] shadow-[0_0_0_1px_rgb(0_0_0/0.1)]">
                <Icon aria-hidden strokeWidth={1.8} className="size-5"/>
              </span>
              <p className="mt-4 text-[0.9375rem] font-semibold text-[#1d1d1f]">{s.step}</p>
              <p className="mt-1.5 max-w-[26ch] text-[0.8125rem] leading-snug text-[#6e6e73]">{cap(s.text)}</p>
            </li>);
        })}
      </ol>
    </div>);
}
/** the build sprints in order; the open one shows its detail */
function Journey({ p }) {
    const [open, setOpen] = useState(0);
    return (<div className="rounded-[1.5rem] bg-[#fff] p-6">
      <CardHead title="Build journey" aside={p.journeyAside ?? `${p.journey.length} sprints, scoping to go-live`}/>
      <ol className="mt-4 grid gap-0.5">
        {p.journey.map((j, i) => {
            const on = i === open;
            return (<li key={j.title}>
              <button type="button" aria-expanded={on} onClick={() => setOpen(i)} className={cn("flex w-full items-start gap-3 rounded-[0.875rem] px-2.5 py-2 text-left transition-colors duration-200", on ? "bg-[#f5f5f7]" : "hover:bg-[#fafafc]")}>
                <span aria-hidden className={cn("mt-px inline-flex size-6 shrink-0 items-center justify-center rounded-full text-[0.6875rem] font-bold tabular-nums transition-colors duration-200", on ? "bg-[#1f4fe0] text-[#fff]" : "bg-[#f5f5f7] text-[#6e6e73]")}>
                  {i + 1}
                </span>
                <span className="min-w-0">
                  <span className={cn("block text-[0.875rem] leading-snug font-semibold", on ? "text-[#1d1d1f]" : "text-[#424245]")}>
                    <span className="visually-hidden">Sprint {i + 1}: </span>
                    {j.title}
                  </span>
                  {on ? <span className="fv4f-fade mt-1 block text-[0.8125rem] leading-snug text-[#6e6e73]">{cap(j.text)}</span> : null}
                </span>
              </button>
            </li>);
        })}
      </ol>
    </div>);
}
/** one engine, many industries: the file's use-case table as a switcher that steps through itself while in view
 *  (stops for good once the visitor picks one; still under reduced motion) */
function Industries({ p }) {
    const [on, setOn] = useState(0);
    const [held, setHeld] = useState(false);
    const ref = useRef(null);
    const seen = useInView(ref, { amount: 0.6 });
    const reduce = useReducedMotion();
    useEffect(() => {
        if (held || reduce || !seen)
            return;
        const t = window.setInterval(() => setOn((v) => (v + 1) % p.cases.length), 3200);
        return () => window.clearInterval(t);
    }, [held, reduce, seen, p.cases.length]);
    const c = p.cases[on];
    return (<div ref={ref} className="flex flex-col rounded-[1.5rem] bg-[#fff] p-6">
      <CardHead title="One engine, many industries" aside={`${p.cases.length} use cases`}/>
      <div className="mt-5 flex flex-wrap gap-1.5" role="group" aria-label="Industries">
        {p.cases.map((x, i) => (<button key={x.industry} type="button" aria-pressed={i === on} onClick={() => {
                setOn(i);
                setHeld(true);
            }} className={cn("rounded-full px-3 py-1.5 text-[0.8125rem] leading-none font-medium transition-colors duration-200", 
            // the selected industry is the site's ink pill, as the Bangalore page's toggles (9 Dec 2026)
            i === on ? "bg-[#111114] text-[#fff]" : "bg-[#f5f5f7] text-[#424245] hover:bg-[#e8e8ed]")}>
            {x.industry}
          </button>))}
      </div>
      {/* the use case on a dark inner card, in contrast to the white card around it (client, 8 Dec 2026) */}
      <div aria-live="polite" className="mt-4 flex flex-1 flex-col rounded-[1.125rem] bg-[#1d1d1f] p-5 shadow-[0_0.75rem_1.75rem_-1rem_rgb(0_0_0/0.45)]">
        <div key={on} className="fv4f-fade flex flex-1 flex-col">
          <p className="text-[clamp(1.375rem,1.2rem+0.5vw,1.75rem)] leading-tight font-bold tracking-[-0.035em] text-[#f5f5f7]">{c.industry}</p>
          <p className="mt-4 text-[0.75rem] text-[#86868b]">{p.caseHead}</p>
          <p className="mt-1 text-[1rem] leading-snug font-semibold tracking-[-0.01em] text-[#d2d2d7]">{c.use}</p>
          <div aria-hidden className="min-h-5 flex-1"/>
          <div className="flex items-start gap-2.5 border-t border-[rgb(255_255_255/0.1)] pt-4">
            <span aria-hidden className="inline-flex size-8 shrink-0 items-center justify-center rounded-[0.625rem] bg-[rgb(110_139_255/0.16)] text-[#6e8bff]">
              <TrendingUp aria-hidden strokeWidth={2} className="size-4"/>
            </span>
            <p className="min-w-0">
              <span className="block text-[0.75rem] text-[#86868b]">KPI tracked</span>
              <span className="block text-[0.9375rem] leading-snug font-semibold text-[#6e8bff]">{c.kpi}</span>
            </p>
          </div>
        </div>
      </div>
    </div>);
}
