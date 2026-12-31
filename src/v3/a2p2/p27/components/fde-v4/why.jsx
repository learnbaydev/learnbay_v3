import { KeepWords } from "@/v3/a2p2/components/site/keep-words";
import { Award, Briefcase, Check, Cpu, Infinity as InfinityIcon, Layers, MessagesSquare, Rocket, Users, X } from "@/v3/a2p2/components/icons";
import { HIKE_NOTE } from "@/v3/a2p2/content/figma-home";
import { ASCI_LINE } from "@/v3/a2p2/content/home";
import { marksFor } from "@/v3/a2p2/content/locations";
import { CtaCounsel, SectionHead } from "@/v3/a2p2/components/v9/cta";
import { cn } from "@/v3/lib/utils";
import { FlipCard, FlipGroup } from "@/v3/a2p2/p27/components/fde-v4/flip";
import { PhoneFoldToggle } from "@/v3/a2p2/components/fde-v4/phone-fold";
/**
 * FDE V4 "Why choose Learnbay?" (client, 7 Dec 2026: "Replace the V4 section ... with the content of [the V5 Why
 * Learnbay block], but sticking to the design style and theme of [the V4 colour tiles]"). Content is the FDE
 * course's own Why / Who / Fit copy (as on V5, generic: no city); the look is V1's bento: tag pill, big heading.
 * Balanced (client, 8 Dec 2026: "This section looks so colorful. balance it and make the cards scroll to flip"):
 * white cards on the grey panel, the pastel kept only in each card's icon chip, so nine full-colour tiles no longer
 * compete. Each card is two-sided (client, 8 Dec 2026: "the content will be hidden ... it will flip and reveal the
 * content"): a dark cover with the icon and the card's number, turning on scroll to the white content side (./flip).
 * Every set turns all its cards at once, in under half a second (client, 21 Dec 2026).
 */
const WHY = [
    { Icon: Briefcase, title: "Client work, not just code", body: "Discovery, scoping, demos and handover, practised on real briefs." },
    { Icon: Rocket, title: "80+ guided projects", body: "Plus AI Co-Lab work with AI startups and your own project (BYOP)." },
    { Icon: Layers, title: "Deploy what you build", body: "Cloud, Kubernetes, LLMOps and AIOps, so it runs in production." },
    { Icon: Users, title: "1:1 mentor support", body: "A dedicated project mentor and doubt sessions whenever you need them." },
    { Icon: InfinityIcon, title: "3-year Flexi Pass", body: "Unlimited access to classes and material for 3 years." },
    { Icon: Award, title: "IIT Patna, IBM, Microsoft", body: "Three certificates recruiters recognise, plus an AI Co-Lab project certificate." },
];
const WHO = [
    { Icon: Cpu, title: "Software developers", body: "Backend and full-stack engineers who want to build and ship AI for clients." },
    { Icon: Layers, title: "Architects and admins", body: "Solution architects and system admins moving into AI deployment." },
    { Icon: MessagesSquare, title: "Support engineers", body: "Support and implementation engineers who already work with clients." },
];
const YES = ["You have 1+ year of experience in IT", "You like working with clients as much as with code", "You want to deploy AI, not just prototype it", "You want a portfolio, not just a certificate"];
const NO = ["You have no IT experience yet", "You want a job promise in 3 months", "You only want recorded videos"];
const tiles = ["bg-t-yellow", "bg-t-mint", "bg-t-lilac", "bg-t-peach", "bg-t-sky", "bg-t-pink"];
/** the people's icons take the page's own colour (each design recolours these two classes) */
const WHO_CHIP = "bg-sapphire-tint text-sapphire-deep";
// content side: white card, hairline ring; the hover deepens the shadow only (the flip owns the transform)
// phones (client, 9 Dec 2026: the phone version): tighter padding, the icon beside the title and line, no cover (fv4.css)
const card = "flex h-full flex-row gap-4 rounded-[1.5rem] bg-[#fff] p-5 sm:flex-col sm:gap-0 sm:rounded-[1.75rem] sm:p-7 ring-1 ring-black/[0.06] shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-shadow duration-300 hover:shadow-[0_1.25rem_2.5rem_-1.25rem_rgb(0_0_0/0.18)]";
// cover side: Apple's #1d1d1f tile with a faint dot grid
const cover = "flex h-full flex-col justify-between rounded-[1.75rem] bg-[#1d1d1f] p-7 text-[#f5f5f7] [background-image:radial-gradient(rgb(255_255_255/0.08)_1px,transparent_1px)] [background-size:1.125rem_1.125rem]";
const num = (i) => String(i + 1).padStart(2, "0");
const sub = "text-[clamp(1.5rem,1.2rem+1vw,2.125rem)] leading-tight font-extrabold tracking-[-0.03em]";
function Tile({ Icon, title, body, tone, i }) {
    return (<FlipCard front={<div className={cover}>
          <span className={cn("inline-flex size-12 items-center justify-center rounded-2xl text-[#1d1d1f]", tone)}>
            <Icon strokeWidth={1.8} className="size-6"/>
          </span>
          <span className="mt-10 text-[3.25rem] leading-none font-extrabold tracking-[-0.04em] text-[#f5f5f7] tabular-nums">{num(i)}</span>
        </div>} back={<div className={card}>
          <span aria-hidden className={cn("inline-flex size-11 shrink-0 items-center justify-center rounded-2xl sm:size-12", tone)}>
            <Icon strokeWidth={1.8} className="size-5 sm:size-6"/>
          </span>
          <div className="min-w-0">
            {/* h3 under the section's H2 (SEO pass, 19 Dec 2026: was an h4, a skipped level); v9.css styles h3 and h4 alike */}
            <h3 className="text-[1.1875rem] leading-tight font-extrabold tracking-[-0.025em] text-[#1d1d1f] sm:mt-6 sm:text-2xl sm:tracking-[-0.03em]"><KeepWords>{title}</KeepWords></h3>
            <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-[#6e6e73] sm:mt-3 sm:text-base"><KeepWords>{body}</KeepWords></p>
          </div>
        </div>}/>);
}
/**
 * The partner marks and the four highlights, moved here from the hero (client, 8 Dec 2026: "Move attachment 2 to why
 * learnbay section"): the proof right under the section heading, before the cards. Same content as in the hero: the
 * "In Collaboration With" marks on white so each keeps its colours, the highlight tiles and the self-reported note.
 */
function Proof({ collab, highlights }) {
    if (!collab?.length && !highlights?.length)
        return null;
    return (<div className="mt-10">
      {collab?.length ? (<div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <p className="text-[0.9375rem] font-semibold text-[#6e6e73]">In Collaboration With</p>
          <div className="flex w-fit max-w-full flex-wrap items-center gap-x-6 gap-y-4 rounded-2xl bg-white px-5 py-3.5 ring-1 ring-black/[0.06]">
            {marksFor(collab).map((l) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={l.src} src={l.src} alt={l.alt} width={l.width} height={l.height} loading="lazy" className="h-7 w-auto" style={l.h ? { height: l.h } : undefined}/>))}
          </div>
        </div>) : null}
      {highlights?.length ? (<>
          <ul className="whyc-figs mt-5">
            {highlights.map((h) => {
                const [, n, rest] = h.match(/^([\d,.]+(?:K?[+%]?\*?|-month))\s+(.+)$/) ?? [];
                return (<li key={h}>
                  {n ? <strong>{n}</strong> : null} <span><KeepWords className="inline!">{rest ?? h}</KeepWords></span>
                </li>);
            })}
          </ul>
          {highlights.some((h) => h.includes("*")) ? (<p className="mt-3 text-[0.75rem] leading-relaxed text-[#6e6e73]">
              *{HIKE_NOTE} {ASCI_LINE}
            </p>) : null}
        </>) : null}
    </div>);
}
/** `whoBody`: a page's own body for a "Who" card, by title; `yesAdd`: extra "for you if" points (FDE V7, 9 Dec 2026) */
/** Each group of cards has its own look, on every page (client, 30 Dec 2026: "these all cards looks same ... add some
 *  contrast", then "apply these in all the pages"): ./why-contrast.css */
/** `cta`: the page's own Apply Now (the button of its hero) under the fit lists, opening the form with the program filled in
 *  (client, 31 Dec 2026: "add CTA in this section for all the pages"). The live FDE pages have none. */
/** `fold`: on phones the fit lists wait behind one tap row (copy V2 pages, 18 Dec 2026; ./phone-fold.tsx) */
export function FdeV4Why({ collab, highlights, whoBody, yesAdd, copy, fold, cta } = {}) {
    const whyList = copy?.why ?? WHY;
    const who = (copy?.who ?? WHO).map((w) => (whoBody?.[w.title] ? { ...w, body: whoBody[w.title] } : w));
    const yes = [...(copy?.yes ?? YES), ...(yesAdd ?? [])];
    const no = copy?.no ?? NO;
    return (<section aria-labelledby="why-title" className="v9-panel v9-panel--plain whyc">
      <div className="v9-wrap v9-pad">
        <SectionHead id="why-title" tag={copy?.tag ?? "Built for working professionals"} title={copy?.title ?? "Why choose Learnbay?"} lede={copy?.lede ?? "Because an FDE is hired for what they have deployed, not what they have watched. Learnbay's FDE course ends every module in a project, and the last stretch is real client work: discovery, a prototype, a pilot and a handover."}/>
        <Proof collab={collab} highlights={highlights}/>
        {/* each set of cards shows its covers until most of the set is on screen, then all turn together (./flip) */}
        <FlipGroup className="whyc-why mt-8 grid gap-3 sm:mt-10 lg:grid-cols-3">
          {whyList.map((it, i) => (<Tile key={it.title} {...it} tone={cn(tiles[i % tiles.length], "text-[#1d1d1f]")} i={i}/>))}
        </FlipGroup>

        <h3 className={cn(sub, "mt-12 sm:mt-16")}>{copy?.whoTitle ?? "Who Is This Course For?"}</h3>
        <FlipGroup className="whyc-who mt-7 grid gap-3 lg:grid-cols-3">
          {who.map((it, i) => (<Tile key={it.title} {...it} tone={WHO_CHIP} i={i}/>))}
        </FlipGroup>

        <div className={cn(fold && "pfold")}>
        <h3 className={cn(sub, "mt-12 sm:mt-16")}>{copy?.fitTitle ?? "Is this FDE course right for you?"}</h3>
        {fold ? (<PhoneFoldToggle label={`Show the checklist (${yes.length + no.length} points)`} className="mt-6 rounded-[1.25rem] bg-[#fff] px-5 py-4 text-[1rem] text-[#1d1d1f] ring-1 ring-black/[0.06]"/>) : null}
        <FlipGroup as="div" className={cn("mt-7 grid gap-3 lg:grid-cols-2 whyc-fit", fold && "pfold-more")}>
          {[
            { tone: "bg-t-mint", Icon: Check, head: "This course is for you if", list: yes, mark: "text-sapphire" },
            { tone: "bg-t-peach", Icon: X, head: "Skip it if", list: no, mark: "text-[#c2410c]" },
        ].map((c) => (<FlipCard as="div" key={c.head} front={<div className={cover}>
                  <span className={cn("inline-flex size-12 items-center justify-center rounded-2xl", c.tone)}>
                    <c.Icon strokeWidth={2.2} className={cn("size-6", c.mark)}/>
                  </span>
                  <span className="mt-10 block">
                    <span className="block text-2xl leading-tight font-extrabold tracking-[-0.03em]">{c.head}</span>
                    <span className="mt-2 block text-[0.9375rem] text-[#a1a1a6]">{c.list.length} points</span>
                  </span>
                </div>} back={
            // the fit lists stay stacked on phones: heading row, then the list (not the icon-beside layout of the tiles)
            <div className={cn(card, "fv4-fit flex-col gap-0")}>
              <div className="flex items-center gap-3">
                <span aria-hidden className={cn("inline-flex size-12 items-center justify-center rounded-2xl", c.tone)}>
                  <c.Icon strokeWidth={2.2} className={cn("size-6", c.mark)}/>
                </span>
                <h4 className="text-2xl leading-tight font-extrabold tracking-[-0.03em] text-[#1d1d1f]">{c.head}</h4>
              </div>
              <ul className="mt-6 grid gap-2">
                {c.list.map((x) => (<li key={x} className="flex items-center gap-2.5 rounded-[1rem] bg-[#f5f5f7] px-4 py-3 text-[0.9875rem] font-bold tracking-[-0.02em] text-[#1d1d1f]">
                    <c.Icon aria-hidden strokeWidth={2.6} className={cn("size-4 shrink-0", c.mark)}/>
                    <span className="min-w-0"><KeepWords>{x}</KeepWords></span>
                  </li>))}
              </ul>
            </div>}/>))}
        </FlipGroup>
        </div>
        {cta ? (<div className="whyc-cta">
            <p>Does this sound like you?</p>
            <CtaCounsel {...cta}>Apply Now</CtaCounsel>
          </div>) : null}
      </div>
    </section>);
}
