import heroBadge from "@/v3/styles/hero-badge.module.css";
import heroH1 from "@/v3/styles/hero-h1.module.css";
import { BadgeCheck, ChevronDown, ChevronRight, Clock, Download, TrendingUp, Users, Zap } from "@/v3/components/icons";
import { Dot } from "@/v3/components/v9/cta";
import { HIKE_NOTE } from "@/v3/content/figma-home";
import { ASCI_LINE } from "@/v3/content/home";
import { CounsellingButton } from "@/v3/components/site/counselling-provider";
import { marksFor } from "@/v3/content/locations";
import { cn } from "@/v3/lib/utils";
import { HeroSwap } from "./interactive";
import { newLineFit } from "@/v3/lib/one-line";

/**
 * The FDE V3 top of page, shared by V3 and V4 (client, 7 Dec 2026: "create a v4 ... just keep the v3 hero section"):
 * the EMI ribbon, the sticky course-sections nav, and the hero (program name with the CTAs, fading
 * to the promise line). Each part expects the fv3 custom properties (`.fv3` or `.fv3-vars`) above
 * it; the ribbon and hero also expect `.fv3` type, the nav carries its own font so it can stick page-long.
 */

/** "Scope, Build and Deploy AI Inside Client Systems." -> ["Scope, Build and", "Deploy AI Inside", "Client Systems."] */
export const phrasesOf = (line, parts = 3) => {
    const w = line.split(/\s+/).filter(Boolean);
    const size = Math.ceil(w.length / parts);
    return Array.from({ length: Math.ceil(w.length / size) }, (_, i) => w.slice(i * size, (i + 1) * size).join(" "));
};
const presetOf = (d) => ({ program: d.interest, programTitle: d.breadcrumb[d.breadcrumb.length - 1].label });

/** `title`: a shorter program name for the first screen (V4, client 7 Dec 2026: "use only Forward Deployed Engineer Course") */
/**
 * `phrased` (V4 only, client 7 Dec 2026): the promise line shows in three one-line parts, one after another on scroll.
 *   Since 8 Dec 2026 the full first screen comes first, on load, and the phrases follow it, one per scroll.
 * `lineApart` (V4, client 8 Dec 2026: "Swipe these two sections"): the full first screen alone, with no pinned stage;
 *   the promise line builds further down the page instead (components/fde-v4/promise-line.tsx), after the roadmap.
 * `ctaFirst={false}` (V4, client 8 Dec 2026: "Swap attachment 3 and attachment 4 and make the Apply now and Download
 *   brochure bigger and clearly visible"): the New line first, then the two buttons, large. The proof bar (alumni faces,
 *   Google rating, EMI, hiring partners) was removed 15 Dec 2026 (client: "remove from all course pages, it looks clutter").
 * `collab`: "In Collaboration With" marks under the CTAs (V4).
 * `intro`: one line under the name in place of the course line and the fee line (V4).
 * `highlights`: the city pages' four-tile highlight strip under the partner logos (V4, client 7 Dec 2026), with the
 *   self-reported note for a starred figure.
 * The V3 3D laptop after the hero was removed with V3 (client, 7 Dec 2026: "Remove that laptop mockup section"; its code
 *   was deleted 10 Dec 2026 as unused, so it no longer ships in the page's scripts).
 */
/** the city pages' highlight strip icons, by what the line is about */
const highlightIcon = (t) => (/learners/i.test(t) ? Users : /hike/i.test(t) ? TrendingUp : /hours/i.test(t) ? Clock : BadgeCheck);

export function FdeV3Hero({ data: d, kit, title, phrased = false, lineApart = false, ctaFirst = true, collab, intro, highlights }) {
    const preset = presetOf(d);
    // V4's full-screen hero, centred (client, 9 Dec 2026: "Make this center align"); the breadcrumb stays on the left
    const centred = phrased && lineApart;
    // the two actions: V1's pill and link; large on V4, after the proof (`ctaFirst={false}`)
    const ctas = ctaFirst ? (<div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 sm:mt-6">
      <CounsellingButton className="fv3-btn" {...preset}>
        Apply Now
      </CounsellingButton>
      <CounsellingButton className="fv3-link" intent="brochure" {...preset}>
        Download Syllabus
        <ChevronRight aria-hidden strokeWidth={2.4} className="size-4"/>
      </CounsellingButton>
    </div>) : (
    // the site's buttons on a dark hero (client, 9 Dec 2026: "follow this button style ... same brand"): .v9-dark-ink
    // turns the ink pill white, the orange arrow circle stays, and the outline pill goes white-on-black; large on V4
    <div className={cn("v9-dark-ink !mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4", centred && "sm:justify-center")}>
      <CounsellingButton className="v9-cta fv4-cta-lg justify-between" {...preset}>
        Apply Now
        <Dot />
      </CounsellingButton>
      <CounsellingButton className="v9-ghost fv4-cta-lg" intent="brochure" {...preset}>
        <Download aria-hidden strokeWidth={2.2} className="size-5"/>
        {/* V4's label (client, 8 Dec 2026: "Rename to Brochure"); V1 and V3 keep "Download Syllabus" */}
        Download Brochure
      </CounsellingButton>
    </div>);
    // the course line, fee, CTAs, proof bar and New tag: under the name on the first screen, and again under the
    // full promise line once the phrases have played (V4, client 7 Dec 2026: "bring everything back ... just below this line")
    const extras = (
    // V4's closing frame carries more (partners, highlight strip), so its gaps are tighter to keep it in one screen
    <div className={cn("fv3-anim-rise flex flex-col [animation-delay:0.2s]", centred ? "items-center text-center" : "items-start", phrased ? "mt-5" : "mt-6 sm:mt-10")}>
      {intro ? (
        // V4 (client, 7 Dec 2026): one line on who it is for and what they get, in place of the course line and fee line
        // on phones the size follows the screen width so the line sits in 3 lines from 360px to 430px wide (client,
        // 14 Dec 2026: "make this in 3 line in mobile version"); measured: 3.85vw is 13.9px at 360 and 16.6px at 430
        <p className="max-w-[46rem] text-balance text-[clamp(0.8125rem,3.85vw,1.0625rem)] leading-snug font-semibold text-[#f5f5f7] sm:text-[1.3125rem]">{intro}</p>) : (<>
          <p className="text-[1.0625rem] font-semibold text-[#f5f5f7] sm:text-[1.3125rem]">{d.hero.points[0]}</p>
          <p className="mt-2 text-[1.0625rem] text-[#86868b]">
            From {d.fee.fee} {d.fee.gst} or no-cost EMI from {kit.feeMonthly.amount}/month
          </p>
        </>)}
      {ctaFirst ? ctas : null}
      {d.hero.tagline ? (
        // V4: `!` because fv3.css zeroes paragraph margins (unlayered)
        <p style={phrased ? newLineFit(d.hero.tagline).style : undefined} className={cn("inline-flex items-center text-[0.875rem] text-[#86868b]", phrased && newLineFit(d.hero.tagline).className, phrased ? "hero-new !mt-6 gap-2.5" : "mt-5 gap-2 sm:mt-6")}>
          <span className="rounded-full bg-[#ff9f0a] px-2 py-0.5 text-[0.75rem] font-semibold text-[#1d1d1f]">New</span>
          {d.hero.tagline}
        </p>) : null}
      {ctaFirst ? null : ctas}
      {/* "In Collaboration With" marks on a white strip so each keeps its colours (V4, client 7 Dec 2026) */}
      {collab?.length ? (<div className={phrased ? "mt-5" : "mt-6 sm:mt-8"}>
          <span className="block text-[0.875rem] text-[#86868b]">In Collaboration With</span>
          <div className="mt-3 flex w-fit max-w-full flex-wrap items-center gap-x-5 gap-y-4 rounded-2xl bg-white px-5 py-3.5">
            {marksFor(collab).map((l) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={l.src} src={l.src} alt={l.alt} width={l.width} height={l.height} className="h-7 w-auto" style={l.h ? { height: l.h } : undefined}/>))}
          </div>
        </div>) : null}
      {highlights?.length ? (<>
          {/* the Bangalore FDE page's highlight strip (client, 7 Dec 2026: "add attachment 2"), in V4's palette */}
          <ul className="mt-6 grid w-full grid-cols-2 gap-2 rounded-[1.75rem] bg-canvas p-2 lg:grid-cols-4">
            {highlights.map((h) => {
                const Icon = highlightIcon(h);
                return (<li key={h} className="flex items-center gap-2.5 rounded-[1.25rem] bg-white px-3 py-3 text-[#1d1d1f] sm:gap-3 sm:px-4 sm:py-3.5">
                  <span aria-hidden className="inline-flex size-8 shrink-0 items-center justify-center rounded-[0.75rem] bg-sapphire-tint text-sapphire-deep sm:size-9">
                    <Icon strokeWidth={1.9} className="size-[1.125rem]"/>
                  </span>
                  <span className="text-[0.875rem] leading-snug font-semibold tracking-[-0.01em] sm:text-[0.9375rem]">{h}</span>
                </li>);
            })}
          </ul>
          {highlights.some((h) => h.includes("*")) ? (
            // `!` because fv3.css zeroes paragraph margins (unlayered), which left the note touching the tiles; the
            // side inset lines it up with the tiles' own edge inside the strip (client, 8 Dec 2026)
            <p className="!mt-4 px-2 text-[0.75rem] leading-relaxed text-[#86868b]">
              *{HIKE_NOTE} {ASCI_LINE}
            </p>) : null}
        </>) : null}
    </div>);
    const crumbs = (className) => (<nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1 text-[0.75rem] text-[#86868b]">
        {d.breadcrumb.map((b, i) => (<li key={b.href} className="flex items-center gap-1">
            {i > 0 ? <ChevronRight aria-hidden strokeWidth={2} className="size-3"/> : null}
            {i < d.breadcrumb.length - 1 ? (<a href={b.href} className="inline-flex min-h-8 items-center hover:text-[#f5f5f7]">
                {b.label}
              </a>) : (<span aria-current="page" className="text-[#f5f5f7]/80">
                {b.label}
              </span>)}
          </li>))}
      </ol>
    </nav>);
    const name = title ?? d.hero.h1;
    return (<section id="top" aria-labelledby="program-title" 
    // V4 (client, 8 Dec 2026: "Make this as the hero section of the web page", then "Full first screen on V4"): the
    // hero fills the first screen under the site header, its content centred, and the roadmap waits for the first scroll
    className={cn("scroll-mt-32 overflow-x-clip pt-6", phrased && lineApart ? "flex min-h-[calc(100svh-var(--fv3-top,4.5rem))] flex-col pb-6" : "pb-16 sm:pb-24")}>
      {phrased ? null : crumbs("fv3-wide")}
      {/* first screen: the program name alone, large (V4: the full first screen); scrolling fades it out and brings the
            promise line in (client, 7 Dec 2026) */}
      {phrased && lineApart ? (<div className="fv3-wide flex flex-1 flex-col">
          {crumbs()}
          <div className="my-auto py-[clamp(1.5rem,5svh,3.5rem)] text-center">
            {d.hero.badge ? (<p className={`${heroBadge.badge} fv3-anim-rise`}>
                <Zap aria-hidden strokeWidth={1.5}/>
                {d.hero.badge}
              </p>) : null}
            {/* `!` because fv3.css zeroes heading margins (unlayered), which left the centred name's box on the left edge
                (client, 9 Dec 2026: "why heading ... not center align here") */}
            <h1 id="program-title" className={`${heroH1.heroH1} fv3-hero-title fv3-anim-rise !mx-auto max-w-[16ch] text-balance`}>
              {/* phones (client, 9 Dec 2026: "it should be in like 3 lines. Forward deployed in 1 line, engineer in 1
                line, and then FDE course in 1 line"): the name in three set lines (fde-v4/fv4.css); from 768px the
                spans run inline and the name wraps as before. The text itself is unchanged */}
              {name.startsWith("Forward Deployed Engineer ") ? (<>
                  <span className="fv3-h1-line">Forward Deployed</span> <span className="fv3-h1-line">Engineer</span>{" "}
                  <span className="fv3-h1-line">{name.slice("Forward Deployed Engineer ".length)}</span>
                </>) : (name)}
            </h1>
            {extras}
          </div>
        </div>) : (<div className="fv3-wide">
        <HeroSwap first={phrased ? (
            // V4 (client, 8 Dec 2026: "Attachment 1 should be the hero section ... which should load once the web page
            // is loaded, and once it is scrolled, then the attachment 2 should start"): the full first screen on load,
            // breadcrumb, the name, the line under it, CTAs, proof bar, partners and highlights
            <>
                {crumbs()}
                <h1 id="program-title" className={`${heroH1.heroH1} fv3-hero-title fv3-anim-rise mt-4 max-w-[16ch] text-balance sm:mt-6`}>
                  {name}
                </h1>
                {extras}
              </>) : (<>
                <h1 id="program-title" className={`${heroH1.heroH1} fv3-hero-title fv3-anim-rise max-w-[16ch] text-balance`}>
                  {name}
                </h1>
                {extras}
              </>)} second={phrased ? (<p className="visually-hidden">{d.hero.points[1]}.</p>) : (<p className="fv3-hero-title max-w-[17ch] text-balance [font-family:var(--font-v9)]">{d.hero.points[1]}.</p>)} phrases={phrased ? phrasesOf(`${d.hero.points[1]}.`) : undefined} 
        // V4: the phrases build in one line after the first screen, one per scroll
        build={phrased} phraseClassName={phrased ? "fv3-hero-final [font-family:var(--font-v9)]" : "fv3-hero-title [font-family:var(--font-v9)]"} cue={<ChevronDown aria-hidden strokeWidth={2} className="fv3-anim-bob size-7 text-[#86868b]"/>}/>
      </div>)}
    </section>);
}
