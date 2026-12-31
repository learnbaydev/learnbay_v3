import { KeepWords } from "@/v3/a2p2/components/site/keep-words";
import { Award, BadgeCheck, Briefcase, CalendarCheck, Check, ChevronRight, Clock, FileText, Layers, MessagesSquare, PhoneCall, Star, Target, UserRound, X } from "@/v3/a2p2/components/icons";
import { Marquee } from "@/v3/a2p2/p27/components/ui/marquee";
import { CounsellingButton } from "@/v3/a2p2/components/site/counselling-provider";
import { Story } from "@/v3/a2p2/p27/components/program/story";
import { SkillMap } from "@/v3/a2p2/p27/components/program/skill-map";
import { Slides } from "@/v3/a2p2/components/program/slides";
import { CertFloat } from "@/v3/a2p2/p27/components/program/cert-float";
import { BuildVignette, HiredVignette, LearnVignette, ProjectMock, ShipVignette } from "@/v3/a2p2/components/program/vignettes";
import { ProgramHeroCard, ProgramPathStrip, SpecBar } from "@/v3/a2p2/p27/components/v9/program-hero-card";
import { HeroShowcase } from "@/v3/components/v9/hero-showcase";
import { showcaseFor } from "@/v3/a2p2/content/program-showcase";
import { AgenticCore } from "@/v3/components/v9/agentic-core";
import { CtaCounsel, CtaLink, Dot, SectionHead } from "@/v3/a2p2/components/v9/cta";
import { Stories } from "@/v3/a2p2/p27/components/v9/stories";
import { pageReviews } from "@/v3/a2p2/p27/content/reviews-pages";
import { Mentors } from "@/v3/a2p2/p27/components/v9/mentors";
import { Contact } from "@/v3/a2p2/p27/components/v9/contact";
import { FaqTabs } from "@/v3/a2p2/p27/components/v9/faq";
import { ASCI_LINE } from "@/v3/a2p2/content/home";
import { mentorsLive, mentorsNew } from "@/v3/a2p2/p27/content/people";
import { cn } from "@/v3/lib/utils";
import { PaymentMethods } from "@/v3/a2p2/components/site/payment-methods";
import { DEMO_ID, DemoForm } from "@/v3/a2p2/components/location/demo-form";
import { DemoDialogButton, DemoPopupHost, SkillGapPopupHost } from "@/v3/a2p2/p27/components/location/skill-gap-cta";
import { BatchToggle } from "@/v3/a2p2/p27/components/location/batch-toggle";
import { SkillJump } from "@/v3/a2p2/p27/components/site/skill-jump";
import { ScrollGate } from "@/v3/components/site/scroll-pin";
import { ProjectExplorer } from "@/v3/a2p2/p27/components/v9/project-explorer";
import { skillJumpFor } from "@/v3/content/skill-jump";
import { marksFor } from "@/v3/a2p2/content/locations";
import { realStories } from "@/v3/a2p2/content/locations/stories";
import { pointsFit } from "@/v3/lib/one-line";
import { heroH1 } from "@/v3/lib/hero-h1";
/** alumni faces beside the hero's Google rating (real learners from the alumni pack), as on the city pages */
const HERO_FACES = ["jaya", "shubham", "preksha", "arvind"];
// chip positions (% of the art box) around the portrait, never over the face
const placementIcons = { briefcase: Briefcase, interview: MessagesSquare, resume: FileText, calls: PhoneCall };
const stepIcons = [PhoneCall, UserRound, CalendarCheck];
const tiles = ["bg-t-yellow", "bg-t-mint", "bg-t-lilac", "bg-t-peach", "bg-t-sky", "bg-t-pink"];
const anchor = "scroll-mt-[8.5rem]";
/**
 * Payment facts for the fee card, read from the program's own FAQ answers (the live site names no EMI
 * lender, so only what each page itself states is shown: tenures, the monthly figure, the ways to pay
 * and the interest-free loan documents).
 */
/** EMI tenures, monthly figure and payment ways read from the program's own FAQ (also used by the FDE V3 page) */
export function payFactsFrom(d) {
    const text = d.faq.groups
        .flatMap((g) => g.items.map((it) => `${it.q} ${it.a} ${(it.list ?? []).join(" ")}`))
        .filter((t) => /\bEMI\b|instal+ment|loan|payment/i.test(t))
        .join(" ");
    const months = text.match(/\b(\d{1,2}),\s*(\d{1,2}),?\s*(?:and|or|&)\s*(\d{1,2})\s*months?/i);
    const monthly = text.match(/(?:INR|Rs\.?|₹)\s*([\d,]+)\s*(?:\/|per\s*)month/i);
    const upTo = text.match(/up to\s*(\d{1,2})\s*months/i);
    const ways = [
        /credit card/i.test(text) && { key: "card", label: "Credit card EMI" },
        /\bUPI\b/.test(text) && { key: "upi", label: "UPI" },
        /internet banking|net banking/i.test(text) && { key: "bank", label: "Net banking" },
        /interest-free|no-cost emi plan|loan/i.test(text) && {
            key: "loan",
            label: "Interest-free loan",
            note: /aadha+r/i.test(text) && /pan/i.test(text) ? `With Aadhaar, PAN${/salary slip/i.test(text) ? " and salary slips" : ""}` : undefined,
        },
    ].filter(Boolean);
    return {
        tenures: months ? [months[1], months[2], months[3]] : [],
        monthly: monthly ? `₹${monthly[1]}` : undefined,
        upTo: upTo?.[1],
        ways,
    };
}
/**
 * GenAI program page, v9: the same structure and live content (hero, pinned story, skill-map
 * curriculum, project slides, fee compare, FAQ, SEO and schema) in the reference-board system:
 * light canvas panels, Plus Jakarta Sans, sapphire + orange, orange-circle pill CTAs, real alumni on
 * colour tiles. No dark bands.
 */
/** `collab`: the "In Collaboration With" logos under the hero CTAs when the lead kit is off (the kit brings its own).
 *  `heroVisual`: replaces the showcase artwork on the right of the hero, keeping its dark or light theme (FDE V2, 7 Dec 2026) */
/** `hero`: replaces the whole hero section, every section below it unchanged (FDE V4, 7 Dec 2026: the V3 hero over V1) */
/** `noStory`: leave out the "From Learning to Placement" section (FDE V4, client 7 Dec 2026: "Remove this section from v4") */
/** `tools`: fills the tools slot (after the curriculum) when the program data has no tool logos (FDE V4, client 7 Dec 2026) */
/** `skillJumpKit`: shows the skill-gap journey under the hero from this kit when the page runs without `kit` (FDE V4, client 7 Dec 2026) */
/** `skillJumpTravel`: the skill-gap build follows the graphic up the screen instead of completing in one flick (FDE V4, client 8 Dec 2026) */
/** `outline` (FDE V4 on-page SEO, client 8 Dec 2026: "Fix heading order"): syllabus modules as H3 under the syllabus H2,
 *  and the certification tag and "Courses Top Rated in:" line as text, not headings. Off: the live levels.
 *  `feeExtra`: a page's own line at the foot of the fee section (FDE V4: its city links row).
 *  `feeSide`: a card beside the fee card, laid out as the Bangalore AI city page (fee card and scholarship side by
 *  side, 1.1 : 0.9); the Live Online / Hybrid table then runs full width under them (FDE V4, client 9 Dec 2026). */
/** `compare`: a page's own comparison section in place of the shared table (FDE V4, client 9 Dec 2026) */
/** `mentorsFix`: per-page corrections to the shared mentors, by name (FDE V4, client 9 Dec 2026: Disha M. at Learnbay) */
/** `mentorsAdd`: extra mentors for this page, one at the start of each row in turn (FDE V4, client 9 Dec 2026).
   *  Every page has at least the two added on 21 Dec 2026 (mentorsNew) */
/** `skillJumpArt`: a page's own skill-gap graphic in place of SkillJump; the skill-gap button stays under it (FDE V4, client 8 Dec 2026)
 *  unless `skillJumpOwnCta`: the art carries its own skill-gap button (FDE V4's skill check under the roadmap) */
/** `admissionSteps`: a page's own admission step cards in place of the default list; heading and CTA unchanged (FDE V4, client 8 Dec 2026) */
/** `why`: replaces the "Why choose Learnbay?" colour bento (FDE V4, client 7 Dec 2026: the V5 Why / Who / Fit copy in this style) */
/** `projects`: replaces only the projects section, which keeps `id="projects"` (FDE V4, client 8 Dec 2026: tabbed project list with a detail card and console) */
/** `syllabusFrom`: the first syllabus module's number (default 0; FDE V4 starts at 1, client 9 Dec 2026) */
/** an elective in the syllabus list ("Elective A - ..."); see `syllabusPlain` */
const isElective = (m) => /^Elective [A-Z]\b/.test(m.title);
/** `syllabusFull`: the syllabus timeline shows every module at once, no inner scroll (FDE V4, client 9 Dec 2026) */
/** `syllabusPhoneFold`: on phones and tablets every syllabus module starts closed (FDE V4 phone version, 9 Dec 2026) */
/** `afterSkillJump`: a block right after the skill-gap section (FDE V4's promise line, client 8 Dec 2026) */
/** `afterAnswer`: a block right after the "What is the role" section (FDE V7, 9 Dec 2026: the developer-to-FDE shift and the projects, moved up) */
/** `storiesSub`: the stories section's line under its heading, for this page (FDE V7, 9 Dec 2026) */
const NO_COST_FROM = "No-cost EMI from";
export function ProgramPageV9({ data: d, noCostEmi, noInstalments, kit, collab, heroVisual, hero, storyScroll, noStory, why, skillJumpKit, tools, skillJumpTravel, projects, skillJumpArt, skillJumpOwnCta, admissionSteps, outline, feeExtra, feeSide, afterSkillJump, syllabusFull, syllabusFrom, syllabusPlain, mentorsAdd = mentorsNew, mentorsFix, compare, afterAnswer, storiesSub, syllabusPhoneFold, monthlyLabel = NO_COST_FROM, noLoanLine, noMonthly, feeTitle = "Fee & Batch Details", feeSwipe, storiesReviews, storiesLead, storiesExclude, storiesCta, admissionTag = "Three simple steps", feeCompare, feeCta, contactForm }) {
    const partners = kit?.collab ?? collab;
    const jumpKit = kit ?? skillJumpKit;
    const shortTitle = d.breadcrumb[d.breadcrumb.length - 1].label;
    const preset = { program: d.interest, programTitle: shortTitle };
    /* every Apply and demo button opens the pop-up form, never another page (client, 31 Dec 2026: "make sure only popup forms"). The
       FDE pages are already live and stay as they are */
    const livePage = /\/forward-deployed-engineer/.test(d.meta.canonical);
    const ov = d.overview;
    const pay = payFactsFrom(d);
    // Hero facts: no fee here (it has its own section). Instead, two proof points from the program's data.
    // hero visual: the page's own artwork (GenAI master), else the track showcase (artwork or 3D scene).
    // A page with a lead kit has the demo form there instead (light hero, as on the city pages).
    const show = kit ? undefined : d.hero.art ? { art: d.hero.art, chips: d.hero.art.chips ?? [] } : showcaseFor(d.slug);
    const source = kit ? `program:${kit.path}` : "";
    const projectTitles = kit ? kit.projects.stages.flatMap((s) => s.items.map((p) => p.title)) : d.projects.items.map((p) => p.title);
    const heroFacts = [
        ...d.hero.facts.filter((f) => !/fee|payment|emi/i.test(f.label)),
        { value: `${ov.stats[1].value.split(" ")[0]} hands-on projects`, label: "Portfolio-ready" },
        { value: `${d.alumni.h2Number} companies`, label: "Where our alumni work" },
    ];
    // "Build with LangChain, LangGraph, RAG & MCP" -> ["LangChain", "LangGraph", "RAG", "MCP"]
    const toolsFrom = (t) => t.replace(/^Build with\s+/i, "").split(/\s*(?:,|&|and)\s*/).map((x) => x.trim()).filter(Boolean).slice(0, 4);
    const chapters = [
        {
            id: "learn",
            n: "01",
            word: "Learn",
            // numbers come from each program's own data (e.g. "300+ Hours" / "400+ Hours")
            big: ov.stats[0].value.split(" ")[0],
            title: `${ov.stats[0].value.split(" ").slice(1).join(" ")} ${ov.stats[0].label}`.trim(),
            body: (<p>
          <strong className="font-semibold text-ink">
            <KeepWords>{`${ov.stats[2].value} ${ov.stats[2].label}.`}</KeepWords>
          </strong>{" "}
          {ov.stats[2].body}{" "}
          <strong className="font-semibold text-ink">
            <KeepWords>{`${ov.stats[3].value} ${ov.stats[3].label}.`}</KeepWords>
          </strong>{" "}
          {ov.stats[3].body}
        </p>),
            visual: <LearnVignette modules={d.syllabus.modules}/>,
        },
        {
            id: "build",
            n: "02",
            word: "Build",
            big: ov.stats[1].value.split(" ")[0],
            title: `${ov.stats[1].value.split(" ").slice(1).join(" ")} ${ov.stats[1].label}`.trim(),
            body: (<p>
          {ov.stats[1].body} <strong className="font-semibold text-ink">{ov.cards[1].title}:</strong> {ov.cards[1].body}
        </p>),
            // a long project list shows four, one from each part of it (FDE: a term 1, term 2, term 3 and capstone brief)
            visual: <BuildVignette titles={projectTitles.length > 6 ? projectTitles.filter((_, i) => i % 5 === 0).slice(0, 4) : projectTitles}/>,
        },
        {
            id: "ship",
            n: "03",
            word: "Ship",
            big: ov.cards[3].kicker,
            title: ov.cards[3].title,
            body: (<p>
          {ov.cards[3].body} <strong className="font-semibold text-ink">{ov.cards[2].title}.</strong> {ov.cards[2].body}
        </p>),
            visual: <ShipVignette tools={toolsFrom(ov.cards[2].title)}/>,
        },
        {
            id: "hired",
            n: "04",
            word: "Get hired",
            big: d.alumni.h2Number,
            title: ov.cards[0].title,
            body: (<>
          <p>{ov.cards[0].body}</p>
          <p className="mt-3 text-sm">{ASCI_LINE}</p>
        </>),
            visual: <HiredVignette logos={d.alumni.logos}/>,
        },
    ];
    const certNames = d.hero.certLogos.map((l) => l.alt).join(", ").replace(/, ([^,]*)$/, " and $1");
    const compareRows = [
        { label: "Format", live: "100% Live online classes", hybrid: "Online + Classroom Project Sessions" },
        { label: "Live classes", live: "Live online interactive sessions", hybrid: "Live online interactive sessions" },
        { label: "Doubt sessions", live: "1:1 online Doubt Session with experts", hybrid: "Included" },
        { label: "Capstones", live: "Online Capstone projects", hybrid: "Included" },
        { label: "Mock interviews", live: "Virtual Mock interviews", hybrid: "Included" },
        // from each program's own data, not hard-coded
        ...(ov.stats[2] ? [{ label: ov.stats[2].label || "Subscription", live: ov.stats[2].value, hybrid: ov.stats[2].hybrid ?? ov.stats[2].value }] : []),
        ...(d.hero.certLogos.length ? [{ label: "Certifications", live: certNames, hybrid: certNames }] : []),
    ];
    // the Live Online / Hybrid table: beside the fee card, or full width under it when a page passes `feeSide` (then the
    // tick sits beside its text and the rows are tighter, so the wide table stays short)
    // `feeSwipe` (copy V2 pages, 18 Dec 2026: "Make them mobile friendly"): the same table and words, in three columns
    // on every screen; phones swipe it sideways with the row labels pinned, so it is about half as tall
    const compareCard = feeSwipe ? (<div className="v9-card overflow-hidden">
        <div className="overflow-x-auto overscroll-x-contain" role="region" aria-label="Live Online and Hybrid compared" tabIndex={0}>
          <div className="min-w-[34rem] md:min-w-0">
            <div className="grid grid-cols-[8.5rem_1fr_1fr] bg-canvas md:grid-cols-[1fr_1.2fr_1.2fr]">
              <p className="sticky left-0 z-[1] bg-canvas p-4"/>
              {["Live Online", "Hybrid"].map((m) => (<p key={m} className="p-4 text-center text-lg font-bold tracking-[-0.02em]">
                  {m}
                </p>))}
            </div>
            <dl>
              {compareRows.map((r) => (<div key={r.label} className="grid grid-cols-[8.5rem_1fr_1fr] border-t border-hair md:grid-cols-[1fr_1.2fr_1.2fr]">
                  <dt className="sticky left-0 z-[1] flex items-center bg-white px-4 py-3 text-left text-sm font-semibold text-char md:px-5 md:py-3.5">{r.label}</dt>
                  {[r.live, r.hybrid].map((v, k) => (<dd key={k} className="flex items-center justify-center gap-2 px-3 py-3 text-center text-[0.875rem] md:py-3.5">
                      <Check aria-hidden strokeWidth={2.8} className="size-4 shrink-0 text-sapphire"/>
                      {v}
                    </dd>))}
                </div>))}
            </dl>
          </div>
        </div>
        <p className="border-t border-hair px-4 py-2.5 text-center text-[0.75rem] text-smoke md:hidden">Swipe to compare</p>
      </div>) : (<div className="v9-card overflow-hidden">
        <div className="grid grid-cols-2 bg-canvas md:grid-cols-[1fr_1.2fr_1.2fr]">
          <p className="hidden p-5 md:block"/>
          {["Live Online", "Hybrid"].map((m) => (<p key={m} className={cn("p-4 text-center text-lg font-bold tracking-[-0.02em]", feeSide ? "sm:py-4" : "sm:p-5")}>
              {m}
            </p>))}
        </div>
        <dl>
          {compareRows.map((r) => (<div key={r.label} className="grid grid-cols-2 border-t border-hair md:grid-cols-[1fr_1.2fr_1.2fr]">
              <dt className={cn("col-span-2 px-4 pt-4 text-center text-sm font-semibold text-smoke md:col-span-1 md:text-left md:text-char", feeSide ? "md:px-5 md:py-3.5" : "md:p-5")}>{r.label}</dt>
              {[r.live, r.hybrid].map((v, k) => (<dd key={k} className={cn("flex flex-col items-center gap-1.5 px-3 py-3.5 text-center text-[0.875rem]", feeSide ? "md:flex-row md:justify-center md:gap-2 md:py-3.5" : "md:py-5")}>
                  <Check aria-hidden strokeWidth={2.8} className="size-4 shrink-0 text-sapphire"/>
                  {v}
                </dd>))}
            </div>))}
        </dl>
      </div>);
    const half = Math.ceil(mentorsLive.length / 2);
    const mentorRow = (list) => (mentorsFix ? list.map((m) => (mentorsFix[m.name] ? { ...m, ...mentorsFix[m.name] } : m)) : list);
    return (<>
      {/* Hero: live H1 and facts left; a program-at-a-glance card (learning path, certification, mentors) right */}
      {hero ?? (<section id="hero" aria-labelledby="program-title" className={cn("v9-panel overflow-hidden", show?.dark && "v9-hero-dark")}>
        <div className="v9-wrap pt-5 pb-10 sm:pt-7 lg:pb-16">
          <div className={cn(show?.dark && "v9-dark-ink")}>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-[0.8125rem] text-smoke">
              {d.breadcrumb.map((b, i) => (<li key={b.href} className="flex items-center gap-1">
                  {i > 0 ? <ChevronRight aria-hidden strokeWidth={2} className="size-3.5"/> : null}
                  {i < d.breadcrumb.length - 1 ? (<a href={b.href} className="inline-flex min-h-10 items-center hover:text-sapphire">
                      {b.label}
                    </a>) : (<span aria-current="page" className="font-semibold text-char">
                      {b.label}
                    </span>)}
                </li>))}
            </ol>
          </nav>
          <div className="mt-4 grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
            <div className="flex flex-col items-start">
              {d.hero.tagline ? (<p className="mb-5 inline-flex items-center gap-2 rounded-full bg-canvas py-1.5 pr-4 pl-1.5 text-[0.875rem] font-semibold">
                  <span className="rounded-full bg-flame px-2.5 py-0.5 text-[0.75rem] font-bold text-char">New</span>
                  <span><KeepWords>{d.hero.tagline}</KeepWords></span>
                </p>) : null}
              <h1 id="program-title" className={`v9-h1 ${heroH1(d.hero.h1, "half")} max-w-[20ch] max-md:first:mt-2`}>
                {d.hero.h1}
              </h1>
              <ul style={pointsFit(d.hero.points)} className="pt-fit mt-5 flex flex-col gap-2">
                {d.hero.points.map((p) => (<li key={p} className="flex items-start gap-2.5 text-[1.0625rem] leading-snug font-medium">
                    <span aria-hidden className="mt-[0.0625rem] inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-sapphire text-white">
                      <Check strokeWidth={3} className="size-3.5"/>
                    </span>
                    {p}
                  </li>))}
              </ul>
              {kit ? (
            // proof bar as on the city pages: monthly fee, placement, Google rating with alumni faces
            <ul className="mt-7 grid w-full max-w-[44rem] grid-cols-2 overflow-hidden rounded-[1.25rem] border border-hair bg-white sm:flex">
                  {kit.heroFacts.map((f, i) => (<li key={f.title} className={cn("flex flex-col justify-center px-4 py-3.5 whitespace-nowrap sm:shrink-0 sm:px-3.5", i > 0 && "border-l border-hair")}>
                      <span className="text-[1rem] leading-tight font-bold tracking-[-0.01em] text-char tabular-nums">{f.title}</span>
                      <span className="mt-1 text-[0.8125rem] leading-snug text-smoke">{f.sub}</span>
                    </li>))}
                  <li className="col-span-2 flex items-center gap-2.5 border-t border-hair px-4 py-3.5 sm:min-w-0 sm:flex-1 sm:border-t-0 sm:border-l sm:px-3.5">
                    <span aria-hidden className="flex shrink-0 -space-x-2">
                      {HERO_FACES.map((k) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={k} src={realStories[k].photo} alt="" width={36} height={36} decoding="async" fetchpriority="low" className="size-8 rounded-full object-cover ring-2 ring-white"/>))}
                    </span>
                    <span className="min-w-0">
                      <span className="inline-flex items-center gap-x-1.5 text-[0.9375rem] leading-tight font-bold whitespace-nowrap text-char">
                        <span aria-hidden className="inline-flex gap-px">
                          {[0, 1, 2, 3, 4].map((i) => (<Star key={i} strokeWidth={0} className="size-3 fill-[#f5a623]"/>))}
                        </span>
                        {kit.heroTrust.rating} {kit.heroTrust.source}
                      </span>
                      <span className="mt-1 block text-[0.8125rem] leading-snug text-smoke">{kit.heroTrust.learners}</span>
                    </span>
                  </li>
                </ul>) : null}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <CtaCounsel intent="brochure" {...preset}>
                  Download Syllabus
                </CtaCounsel>
                {/* never leaves the page: the counselling form opens in place (every course page since 15 Dec 2026) */}
                <CounsellingButton className="v9-ghost" {...preset}>
                  Apply Now
                </CounsellingButton>
              </div>
              {partners?.length ? (<div className="mt-8">
                  <span className="block text-[0.875rem] text-smoke">In Collaboration With</span>
                  {/* the partners' colour marks; on a dark hero they sit on a white strip so every mark keeps its own colours */}
                  <div className={cn("mt-3 flex flex-wrap items-center gap-x-5 gap-y-4", show?.dark && "w-fit max-w-full rounded-2xl bg-white px-5 py-3.5 shadow-[0_1px_0_rgba(255,255,255,0.6)_inset]")}>
                    {marksFor(partners).map((l) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={l.src} src={l.src} alt={l.alt} width={l.width} height={l.height} className="h-7 w-auto" style={l.h ? { height: l.h } : undefined}/>))}
                  </div>
                </div>) : null}
            </div>
            {/* Program-specific hero visual: the real learning path, certification and mentors.
                Programs with hero art (GenAI) get the ethereal profile + flowing wisps behind the card. */}
            {kit ? (
            // the first fold collects the lead: the demo form, as on the city pages
            <div id={DEMO_ID} className="v9-card v9-card--line loc-hero-form w-full scroll-mt-28 p-5 sm:p-8">
                <DemoForm f={kit.heroForm} note={[]} source={source} headingLevel="h2"/>
              </div>) : d.hero.visual === "agentic" ? (<div className="relative">
                <div className="relative mx-auto aspect-square w-full max-w-[36rem] lg:mr-0 lg:ml-auto">
                  <AgenticCore className="absolute inset-0 size-full"/>
                </div>
                <div className="relative -mt-[22%] w-full sm:-mt-[18%] lg:absolute lg:bottom-[-2.5rem] lg:left-[-4.5rem] lg:mt-0 lg:w-[26.5rem]">
                  <ProgramHeroCard d={d} compact/>
                </div>
              </div>) : show ? (
            // Art or 3D scene stands alone (nothing covers it); the facts strip runs full width below.
            (heroVisual ?? <HeroShowcase show={show} priority/>)) : (<ProgramHeroCard d={d}/>)}
          </div>

          </div>
          {/* GenAI (hero art): one calm card = key facts + mentors line. Others: the spec bar alone. */}
          {show || kit ? (<div className={kit ? "mt-10" : heroVisual ? "mt-10 lg:mt-12" : "relative -mt-10 sm:mt-6 lg:mt-8"}>
              <ProgramPathStrip d={d} facts={heroFacts}/>
            </div>) : (<SpecBar facts={heroFacts} className="mt-10 rounded-[1.5rem] bg-white ring-1 ring-hair"/>)}

        </div>

        {/* Alumni in 350+ Companies */}
        <div className="v9-wrap">
          <div className="flex flex-col gap-4 border-t border-hair py-7 md:flex-row md:items-center md:gap-10">
            <div className="shrink-0 md:w-[14.375rem]">
              <h2 className="text-lg leading-snug font-bold tracking-[-0.015em]">
                {d.alumni.h2Before}
                <span className="text-sapphire">{d.alumni.h2Number}</span>
                {d.alumni.h2After}
              </h2>
              <p className="mt-1 text-[0.75rem] text-smoke">{ASCI_LINE}</p>
            </div>
            <div className="v9-fade-x min-w-0 flex-1">
              <Marquee repeat={2} pauseOnHover className="p-0 [--duration:50s] [--gap:0px]">
                <ul className="flex items-center" aria-label="Companies where alumni work">
                  {d.alumni.logos.map((l) => (<li key={l.alt} className="flex h-12 shrink-0 items-center px-6">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={l.src} alt={l.alt} width={l.width} height={l.height} loading="lazy" className="h-7 w-auto object-contain"/>
                    </li>))}
                </ul>
              </Marquee>
            </div>
          </div>
        </div>
      </section>)}

      {/* Skill gap: from today's role to the target role, right under the hero (as on the city pages; the
            footer's copy is switched off on these pages). Its button opens the skill-gap form in a popup. */}
      {jumpKit ? (<ScrollGate className="mt-[var(--v9-edge)]" travel={skillJumpTravel}>
          <section aria-label="Close your AI skill gap" className="v9-panel overflow-hidden">
            <div className="v9-wrap v9-pad">
              {skillJumpArt ? (<>
                  {skillJumpArt}
                  {skillJumpOwnCta ? null : (<div className="mt-6 flex justify-center">
                    <DemoDialogButton label="Check Your AI Skill Gap Now" form={{ ...jumpKit.skillGapForm, formLocation: "program_skilljump" }} className="v9-cta">
                      <Dot />
                    </DemoDialogButton>
                  </div>)}
                </>) : (<SkillJump className="text-char" data={skillJumpFor(jumpKit.skillJump)} scrub cta={<DemoDialogButton label="Check Your AI Skill Gap Now" form={{ ...jumpKit.skillGapForm, formLocation: "program_skilljump" }} className="v9-cta">
                    <Dot />
                  </DemoDialogButton>}/>)}
            </div>
          </section>
        </ScrollGate>) : null}
      {afterSkillJump}

      {!noStory && ov.stats.length >= 4 && ov.cards.length >= 4 ? (<>
      {/* Pinned story: Learn → Build → Ship → Get hired */}
      <section id="overview" aria-labelledby="overview-title" className={cn("v9-panel mt-[clamp(0.5rem,1.1vw,1rem)]", anchor)}>
        <div className="v9-wrap py-[clamp(2.975rem,5.95vw,5.525rem)]">
          <Story chapters={chapters} scroll={storyScroll} head={<div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
                <div>
                  <p className="v9-tag">{ov.sub}</p>
                  <h3 id="overview-title" className="v9-h2 mt-3">
                    <KeepWords>{ov.h3}</KeepWords>
                  </h3>
                </div>
                <h4 className="max-w-[30ch] text-[clamp(1.125rem,1rem+0.4vw,1.375rem)] leading-snug font-semibold tracking-[-0.02em] text-smoke lg:text-right"><KeepWords>{ov.h4}</KeepWords></h4>
              </div>}/>
        </div>
      </section>
        </>) : null}

      {/* What is the role: a short, quotable answer near the top (only where the program data has one) */}
      {d.answer ? (<section id="what-is" aria-labelledby="answer-title" className={cn("v9-panel v9-panel--plain", anchor)}>
          <div className="v9-wrap v9-pad">
            <SectionHead id="answer-title" tag={d.answer.tag} title={<KeepWords>{d.answer.h2}</KeepWords>}/>
            <p className="mt-6 max-w-[62ch] text-[clamp(1.0625rem,1rem+0.3vw,1.25rem)] leading-relaxed text-char"><KeepWords>{d.answer.lead}</KeepWords></p>
            <ul className="mt-9 grid gap-3 md:grid-cols-3">
              {d.answer.points.map((pt, i) => {
                const Icon = [Target, Layers, BadgeCheck][i] ?? Check;
                return (<li key={pt.title} className={cn("rounded-[1.5rem] p-6 sm:p-7", tiles[i])}>
                    <span aria-hidden className="inline-flex size-11 items-center justify-center rounded-2xl bg-white/80">
                      <Icon strokeWidth={1.8} className="size-5"/>
                    </span>
                    <h3 className="mt-5 text-xl leading-snug font-extrabold tracking-[-0.02em]"><KeepWords>{pt.title}</KeepWords></h3>
                    <p className="mt-2 text-[0.9875rem] leading-relaxed text-char/80">{pt.body}</p>
                  </li>);
            })}
            </ul>
            {d.answer.source || d.answer.more ? (<div className="mt-7 flex flex-col gap-3 text-[0.9375rem] leading-relaxed text-smoke md:flex-row md:items-center md:justify-between md:gap-8">
                {d.answer.source ? (<p className="max-w-[70ch]">
                    {d.answer.source.text}{" "}
                    <a href={d.answer.source.href} target="_blank" rel="nofollow noopener noreferrer" className="font-semibold text-char underline decoration-black/25 underline-offset-4 hover:decoration-black/60">
                      {d.answer.source.label}
                    </a>
                  </p>) : null}
                {d.answer.more ? (<a href={d.answer.more.href} className="inline-flex shrink-0 items-center gap-1.5 font-semibold text-sapphire-deep underline decoration-sapphire/30 underline-offset-4 hover:decoration-sapphire">
                    {d.answer.more.label}
                    <ChevronRight aria-hidden strokeWidth={2.2} className="size-4"/>
                  </a>) : null}
              </div>) : null}
          </div>
        </section>) : null}

      {afterAnswer}

      {/* Why choose Learnbay? colour bento */}
      {why ?? (<section aria-labelledby="why-title" className="v9-panel v9-panel--plain">
        <div className="v9-wrap v9-pad">
          <SectionHead id="why-title" tag="Built for working professionals" title={<KeepWords>{d.why.h2}</KeepWords>}/>
          {/* Phones: one column, first tile featured (unchanged). Desktop: four equal tiles in a row
                (2 x 2 on 1024-1279), one rhythm each: icon, title, body, then the extras pinned to the
                bottom so pills and notes line up across tiles. */}
          <ul className="mt-10 grid gap-3 lg:grid-cols-2 xl:grid-cols-4">
            {d.why.items.map((it, i) => {
                const Icon = [Layers, Target, Award, Briefcase][i] ?? Check;
                return (<li key={it.title} className={cn("flex flex-col rounded-[1.75rem] p-7 sm:p-8 lg:p-7", tiles[i])}>
                  <span aria-hidden className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/80">
                    <Icon strokeWidth={1.8} className="size-6"/>
                  </span>
                  <h3 className={cn("mt-6 font-extrabold tracking-[-0.03em]", i === 0 ? "text-[clamp(1.75rem,1.4rem+1.2vw,2.5rem)] leading-[1.08] lg:text-2xl lg:leading-tight" : "text-2xl leading-tight")}><KeepWords>{it.title}</KeepWords></h3>
                  <p className={cn("mt-3 leading-relaxed text-char/80 lg:flex-1", i === 0 ? "max-w-[44ch] text-lg lg:text-base" : "text-base")}>{it.body}</p>
                  {it.list ? (<ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:mt-5 lg:gap-2 xl:grid-cols-1">
                      {it.list.map((x) => (<li key={x} className="flex items-center gap-2.5 rounded-[1.25rem] bg-white p-5 text-xl font-bold tracking-[-0.02em] lg:rounded-[1rem] lg:px-4 lg:py-3 lg:text-[0.9875rem]">
                          <Check aria-hidden strokeWidth={2.6} className="hidden size-4 shrink-0 text-sapphire lg:block"/>
                          <span><KeepWords>{x}</KeepWords></span>
                        </li>))}
                    </ul>) : null}
                  {it.extra ? <p className="mt-5 inline-flex self-start rounded-full bg-white px-3 py-1 text-sm font-semibold lg:rounded-[0.875rem] lg:py-1.5"><KeepWords>{it.extra}</KeepWords></p> : null}
                  {/* desktop only: the career tile has no extras of its own, so it lists this page's real
                        placement services (same titles as the placement cards below) instead of empty space */}
                  {!it.list && !it.extra && !it.note && /career|placement|job/i.test(it.title) && d.placement.cards.length ? (<ul className="mt-5 hidden flex-wrap gap-2 lg:flex" aria-label="Placement support includes">
                      {d.placement.cards.map((c) => (<li key={c.title} className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-sm font-semibold">
                          <Check aria-hidden strokeWidth={2.6} className="size-3.5 text-sapphire"/>
                          {c.title}
                        </li>))}
                    </ul>) : null}
                  {it.note ? <p className="mt-auto pt-6 text-sm text-char/75 lg:pt-4 lg:text-[0.8125rem]">{it.note}</p> : null}
                </li>);
            })}
          </ul>
        </div>
      </section>)}

      {/* Placement support: four white cards (no dark band) */}
      <section aria-labelledby="placement-title" className="v9-panel">
        <div className="v9-wrap v9-pad">
          <SectionHead id="placement-title" tag="Career services" title={<>
                {d.placement.h2Before}
                <span className="text-sapphire">{d.placement.h2Key}</span>
              </>}/>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {d.placement.cards.map((c, i) => {
            const Icon = placementIcons[c.icon] ?? Briefcase;
            return (<li key={c.title} className="v9-card v9-card--line flex flex-col p-6">
                  <span aria-hidden className={cn("inline-flex size-12 items-center justify-center rounded-2xl", tiles[i])}>
                    <Icon strokeWidth={1.8} className="size-6"/>
                  </span>
                  <h3 className="mt-5 text-xl font-bold tracking-[-0.02em]"><KeepWords>{c.title}</KeepWords></h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-smoke">{c.body}</p>
                </li>);
        })}
          </ul>
        </div>
      </section>

      {/* Real Stories, Real Success: the polaroid strip (only where the live page has it) */}
      {d.stories.h2 ? <Stories plain ratingAs={outline ? "p" : undefined} sub={storiesSub} reviews={storiesReviews ?? pageReviews(d.slug)} lead={storiesLead} exclude={storiesExclude} cta={storiesCta}/> : null}

      {/* Meet Our Mentors */}
      {d.mentors.h2 ? <Mentors title={d.mentors.h2} lede={d.mentors.sub} rows={[[...mentorsAdd.filter((_, i) => i % 2 === 0), ...mentorRow(mentorsLive.slice(0, half))], [...mentorsAdd.filter((_, i) => i % 2 === 1), ...mentorRow(mentorsLive.slice(half))]]}/> : null}

      {projects ? (projects) : kit ? (
        // Projects (client, 4 Dec 2026): the count at a glance, then every brief by stage; no hours on the cards
        <section id="projects" aria-labelledby="projects-title" className={cn("v9-panel v9-panel--plain", anchor)}>
          <div className="v9-wrap v9-pad">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHead id="projects-title" tag="Hands-on, portfolio-ready" title={<KeepWords>{kit.projects.h2}</KeepWords>} lede={kit.projects.lede}/>
              {/* the FDE brochure carries every project brief; the brochure form opens in place */}
              <CtaCounsel intent="brochure" className="self-start lg:self-auto" {...preset}>
                Download Syllabus &amp; Projects
              </CtaCounsel>
            </div>
            <ul className="mt-8 grid gap-3 sm:grid-cols-3">
              {kit.projects.summary.map((s, i) => (<li key={s.label} className={cn("rounded-[1.5rem] p-6", tiles[i])}>
                  <p className="text-[clamp(2rem,1.6rem+1.4vw,2.75rem)] leading-none font-extrabold tracking-[-0.04em] tabular-nums">{s.value}</p>
                  <p className="mt-2 text-[0.9875rem] leading-snug font-semibold text-char/85">{s.label}</p>
                </li>))}
            </ul>
            <ProjectExplorer stages={kit.projects.stages}/>
            <p className="mt-6 max-w-[64ch] text-[0.9375rem] leading-relaxed text-smoke">{kit.projects.footnote}</p>
          </div>
        </section>) : d.projects.items.length > 0 ? (<>
      {/* Industry Projects: one per slide */}
      <section id="projects" aria-labelledby="projects-title" className={cn("v9-panel v9-panel--plain", anchor)}>
        <div className="v9-wrap v9-pad">
          <SectionHead id="projects-title" tag="Hands-on, portfolio-ready" title={<KeepWords>{d.projects.h2}</KeepWords>} lede={<>
                {d.projects.sub} <span className="font-semibold text-char">{d.projects.note}</span>
              </>}/>
          <div className="mt-10">
            <Slides label="Industry projects" count={d.projects.items.length}>
              {d.projects.items.map((p, i) => (<li key={p.rank}>
                  <article className="grid items-center gap-8 rounded-[2rem] bg-white p-6 shadow-[var(--shadow-v9)] sm:p-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:gap-14 lg:p-12">
                    <div>
                      <p className={cn("inline-flex rounded-full px-3 py-1 text-sm font-bold", tiles[i % tiles.length])}>Project {p.rank}</p>
                      <h3 className="mt-5 text-[clamp(1.625rem,1.3rem+1.2vw,2.5rem)] leading-[1.1] font-extrabold tracking-[-0.03em]"><KeepWords>{p.title.trim()}</KeepWords></h3>
                      <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-smoke">{p.description}</p>
                      {p.duration?.trim() ? (<p className="mt-6 inline-flex items-center gap-2 rounded-full bg-canvas px-4 py-2 text-sm font-semibold">
                          <Clock aria-hidden strokeWidth={2} className="size-4 text-sapphire"/>
                          {p.duration}
                        </p>) : null}
                    </div>
                    {/* long lists (FDE: 20 briefs) cycle the four mock visuals */}
                    <ProjectMock i={d.projects.items.length > 6 ? i % 4 : i}/>
                  </article>
                </li>))}
            </Slides>
          </div>
        </div>
      </section>
        </>) : null}

      {compare ?? (d.comparison.rows.length > 0 ? (<>
      {/* Others Vs Learnbay */}
      <section aria-labelledby="compare-title" className="v9-panel">
        <div className="v9-wrap v9-pad">
          <SectionHead id="compare-title" tag="Compare" title={<KeepWords>{d.comparison.h2}</KeepWords>} center/>
          <div className="mx-auto mt-10 max-w-[65rem] overflow-hidden rounded-[1.5rem] ring-1 ring-hair">
            <div className="grid grid-cols-2 border-b border-hair md:grid-cols-[1fr_1.2fr_1.2fr]">
              <p className="hidden p-6 text-sm font-semibold text-smoke md:block">{d.comparison.columns[0]}</p>
              <p className="bg-sapphire-tint p-5 text-lg font-bold tracking-[-0.02em] text-sapphire-deep sm:p-6">{d.comparison.columns[1]}</p>
              <p className="p-5 text-lg font-bold tracking-[-0.02em] text-smoke sm:p-6">{d.comparison.columns[2]}</p>
            </div>
            <dl>
              {d.comparison.rows.map((r) => (<div key={r.feature} className="grid grid-cols-2 border-b border-hair last:border-0 md:grid-cols-[1fr_1.2fr_1.2fr]">
                  <dt className="col-span-2 px-5 pt-5 text-sm font-semibold text-smoke sm:px-6 md:col-span-1 md:py-6 md:text-base md:text-char"><KeepWords>{r.feature}</KeepWords></dt>
                  <dd className="flex gap-2.5 bg-sapphire-tint/60 px-5 py-4 text-[0.9375rem] font-semibold sm:px-6 md:py-6">
                    <span aria-hidden className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-sapphire text-white">
                      <Check strokeWidth={3} className="size-3"/>
                    </span>
                    <span><KeepWords>{r.ours}</KeepWords></span>
                  </dd>
                  <dd className="flex gap-2.5 px-5 py-4 text-[0.9375rem] text-smoke sm:px-6 md:py-6">
                    <span aria-hidden className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-canvas">
                      <X strokeWidth={3} className="size-3"/>
                    </span>
                    <span><KeepWords>{r.others}</KeepWords></span>
                  </dd>
                </div>))}
            </dl>
          </div>
        </div>
      </section>
        </>) : null)}

      {/* Curriculum: interactive skill map */}
      <section id="curriculum" aria-labelledby="syllabus-title" className={cn("v9-panel v9-panel--plain", anchor)}>
        <div className="v9-wrap v9-pad">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHead id="syllabus-title" tag="Curriculum" title={<KeepWords>{d.syllabus.h2}</KeepWords>} lede={d.syllabus.sub}/>
            <CtaCounsel intent="brochure" className="self-start lg:self-auto" {...preset}>
              Download Syllabus
            </CtaCounsel>
          </div>
          <div className="v9-card mt-10 p-4 sm:p-8">
            <SkillMap modules={syllabusPlain ? d.syllabus.modules.filter((m) => !isElective(m)) : d.syllabus.modules} moduleAs={outline ? "h3" : undefined} fullRail={syllabusFull} numberFrom={syllabusFrom} phoneFold={syllabusPhoneFold} plain={syllabusPlain}/>
          </div>
          {/* the electives in a card of their own, under the modules (Cloud & DevOps Masters V2, client 17 Dec 2026) */}
          {syllabusPlain && d.syllabus.modules.some(isElective) ? (<div className="v9-card mt-5 p-4 sm:mt-6 sm:p-8">
              <SkillMap modules={d.syllabus.modules.filter(isElective)} moduleAs={outline ? "h3" : undefined} fullRail={syllabusFull} phoneFold={syllabusPhoneFold} plain idPrefix="elective" label="Electives" tone="blue"/>
            </div>) : null}
          {/* an empty note is dropped on the full-syllabus (FDE design) pages only; the other pages are unchanged */}
          {d.syllabus.prerequisite || !syllabusFull ? (<p className="mt-6 text-[0.9375rem] text-smoke">
            <strong className="font-semibold text-char">Note-</strong> {d.syllabus.prerequisite} *
          </p>) : null}
        </div>
      </section>

      {/* Programming languages & tools covered (live H2, where the page has it) */}
      {tools ?? (d.tools && d.tools.items.length ? (<section aria-labelledby="tools-title" className="v9-panel">
          <div className="v9-wrap v9-pad">
            <SectionHead id="tools-title" tag="Stack you'll use" title={<KeepWords>{d.tools.h2}</KeepWords>} center/>
            <ul className="mx-auto mt-10 grid max-w-[64rem] grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6">
              {d.tools.items.map((t) => (<li key={t.alt} className="flex aspect-[3/2] items-center justify-center rounded-[1.125rem] bg-canvas p-4 ring-1 ring-hair">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={t.src} alt={t.alt} width={t.width} height={t.height} loading="lazy" decoding="async" className="max-h-10 w-auto max-w-full object-contain"/>
                </li>))}
            </ul>
          </div>
        </section>) : null)}

      {/* Certification; left out where a program names no certificate (2027 programs, 29 Dec 2026) */}
      {d.certification.h2 ? (<section id="certification" aria-labelledby="cert-title" className={cn("v9-panel overflow-clip", anchor)}>
        <div className="v9-wrap v9-pad grid items-center gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            {outline ? <p className="v9-tag">{d.certification.eyebrowH3}</p> : <h3 className="v9-tag">{d.certification.eyebrowH3}</h3>}
            <h2 id="cert-title" className="v9-h2 mt-4 max-w-[16ch]">
              <KeepWords>{d.certification.h2}</KeepWords>
            </h2>
            <ul className="mt-7 flex flex-col gap-3">
              {d.certification.points.map((p) => (<li key={p} className="flex gap-3 text-[1.0625rem] leading-relaxed">
                  <BadgeCheck aria-hidden strokeWidth={1.8} className="mt-1 size-5 shrink-0 text-sapphire"/>
                  {p}
                </li>))}
            </ul>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {d.certification.others.map((o, i) => (<div key={o.title} className={cn("rounded-[1.5rem] p-6", tiles[i + 1])}>
                  <h3 className="text-lg leading-snug font-bold tracking-[-0.015em]"><KeepWords>{o.title}</KeepWords></h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-char/80"><KeepWords>{o.points.join(" ")}</KeepWords></p>
                </div>))}
            </div>
          </div>
          <CertFloat certs={[d.certification.deck[3], d.certification.deck[2], d.certification.deck[1], d.certification.deck[0]]}/>
        </div>
      </section>) : null}

      {/* Fee & Batch Details */}
      {/* the Live Online / Hybrid table: beside the fee card, or full width under it when a page passes `feeSide` */}
      <section id="fees" aria-labelledby="fee-title" className={cn("v9-panel v9-panel--plain", anchor)}>
        <div className="v9-wrap v9-pad">
          <SectionHead id="fee-title" tag="Flexible payment" title={<KeepWords>{feeTitle}</KeepWords>} lede={d.fee.emiDetail} center/>
          <div className={cn("mx-auto mt-10 grid max-w-[65rem] gap-3", feeSide ? "lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]" : "lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]")}>
            <div className="flex flex-col rounded-[1.75rem] bg-t-yellow p-7 sm:p-9">
              <p className="text-sm font-semibold">Program Fee:</p>
              <p className="mt-2 flex flex-wrap items-baseline gap-x-2">
                <span className="text-[clamp(2.75rem,2.1rem+2.4vw,4.25rem)] leading-none font-extrabold tracking-[-0.045em]">{d.fee.fee}</span>
                <span className="text-lg font-semibold">{d.fee.gst}</span>
              </p>
              {/* only when the page has an EMI line (Cloud & DevOps V2, 15 Dec 2026: the AWS page has none, so no empty pill) */}
              {d.fee.emi ? (<p className="mt-4 inline-flex items-center gap-2 self-start rounded-full bg-white px-3 py-1.5 text-sm font-semibold">
                  <BadgeCheck aria-hidden strokeWidth={2} className="size-4 text-sapphire"/>
                  {d.fee.emi}
                </p>) : null}
              {kit || (pay.monthly && !noMonthly) ? (<p className="mt-6 flex flex-wrap items-baseline gap-x-2 rounded-[1.125rem] bg-white/70 px-4 py-3">
                  <span className="text-sm font-semibold text-smoke">{monthlyLabel}</span>
                  <span className="text-[1.5rem] leading-none font-extrabold tracking-[-0.03em]">{kit ? kit.feeMonthly.amount : pay.monthly}</span>
                  <span className="text-sm font-semibold text-smoke">/month{!kit && pay.upTo ? `, up to ${pay.upTo} months` : kit ? ` ${kit.feeMonthly.note}` : ""}</span>
                </p>) : null}
              {/* no empty row where a page names no EMI plans (10-month FDE program, 22 Dec 2026) */}
              <ul className="mt-3 grid grid-cols-3 gap-2 first:mt-6 empty:hidden">
                {(d.fee.emiTiles.length ? d.fee.emiTiles : pay.tenures.map((m) => `${m}-month no-cost EMI`)).map((t) => {
            const [n, ...rest] = t.split("-");
            return (<li key={t} className="rounded-[1.125rem] bg-white p-4">
                      <p className="text-[1.75rem] leading-none font-extrabold tracking-[-0.04em]">{n}</p>
                      <p className="mt-1 text-[0.8125rem] leading-snug text-smoke">
                        <span className="visually-hidden">{n}-</span>
                        {rest.join("-")}
                      </p>
                    </li>);
        })}
              </ul>
              {/* accepted payment methods (Learnbay's own wording; see components/site/payment-methods.tsx) */}
              <PaymentMethods className="mt-3" emi={!noInstalments} noCost={noCostEmi ?? (monthlyLabel === NO_COST_FROM || Boolean(d.fee.emi))} loan={(() => {
            const l = noLoanLine ? undefined : pay.ways.find((w) => w.key === "loan");
            return l ? `Interest-free loan available${l.note ? `: ${l.note.charAt(0).toLowerCase()}${l.note.slice(1)}` : ""}.` : undefined;
        })()}/>
              <div className="mt-auto flex flex-wrap gap-2 pt-8">
                {livePage && !kit ? <CtaLink href="/submit-info">Apply Now</CtaLink> : <CtaCounsel {...preset}>Apply Now</CtaCounsel>}
                <CounsellingButton className="v9-ghost" intent={kit || (contactForm && /EMI/.test(feeCta ?? "EMI")) ? "emi" : undefined} {...preset}>
                  {feeCta ?? "Check EMI Options"}
                </CounsellingButton>
              </div>
            </div>
            {feeSide ?? compareCard}
          </div>
          {feeSide && feeCompare !== null ? <div className="mx-auto mt-3 max-w-[65rem]">{feeCompare ?? compareCard}</div> : null}
          {kit ? (<div className="mx-auto max-w-[65rem]">
              {/* scholarship: the visitor checks eligibility right here (inline form, as on the city pages) */}
              <div className="mt-3 grid items-center gap-6 rounded-[1.75rem] bg-t-mint p-7 sm:p-9 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
                <div>
                  <span aria-hidden className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/80">
                    <Award strokeWidth={1.8} className="size-6"/>
                  </span>
                  <h3 className="mt-6 text-2xl font-bold tracking-[-0.025em]">{kit.scholarship.title}</h3>
                  <p className="mt-3 max-w-[40ch] text-[1.0625rem] leading-relaxed text-char/85">{kit.scholarship.body}</p>
                </div>
                <div className="rounded-[1.25rem] bg-white p-5 sm:p-6">
                  <DemoForm f={kit.scholarshipForm} note={[]} source={source}/>
                </div>
              </div>
              <BatchToggle s={kit.schedule} dates={{ online: [], classroom: [] }} classroomDemo/>
            </div>) : null}
          {d.why.items[0]?.note ? <p className="mx-auto mt-4 max-w-[65rem] text-sm text-smoke">{d.why.items[0].note}</p> : null}
          {feeExtra}
        </div>
      </section>

      {d.admission.steps.length > 0 ? (<>
      {/* Admission Process */}
      <section aria-labelledby="admission-title" className="v9-panel">
        <div className="v9-wrap v9-pad">
          <SectionHead id="admission-title" tag={admissionTag} title={<KeepWords>{d.admission.h2}</KeepWords>} lede={d.admission.body}/>
          {admissionSteps ?? (<ol className="mt-10 grid gap-3 md:grid-cols-3">
            {d.admission.steps.map((st, i) => {
                    const Icon = stepIcons[i] ?? PhoneCall;
                    return (<li key={st.title} className={cn("flex flex-col rounded-[1.75rem] p-7", tiles[i])}>
                  <div className="flex items-center justify-between">
                    <span aria-hidden className="inline-flex size-12 items-center justify-center rounded-2xl bg-white/80">
                      <Icon strokeWidth={1.8} className="size-6"/>
                    </span>
                    <span className="text-[2.5rem] leading-none font-extrabold tracking-[-0.05em] text-char/70">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <h3 className="mt-6 text-2xl font-bold tracking-[-0.025em]"><KeepWords>{st.title}</KeepWords></h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-char/80">{st.line}</p>
                </li>);
                })}
          </ol>)}
          <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <p className="text-lg">{d.admission.next}</p>
            {kit ? (
            // the demo request opens in place (the hero's demo form), never the /demo page
            <DemoDialogButton label={d.admission.cta} form={{ ...kit.heroForm, formLocation: "program_admission" }} className="v9-cta v9-cta--sm">
                <Dot />
              </DemoDialogButton>) : livePage ? (<CtaLink href="/demo" size="sm">
                {d.admission.cta}
              </CtaLink>) : (<CtaCounsel size="sm" {...preset}>
                {d.admission.cta}
              </CtaCounsel>)}
          </div>
        </div>
      </section>

      <Contact program={d.interest} own={contactForm}/>
        </>) : null}

      {d.explore ? (<section aria-labelledby="explore-title" className="v9-panel">
          <div className="v9-wrap v9-pad">
            <SectionHead id="explore-title" tag="Near you" title={<KeepWords>{d.explore.h2}</KeepWords>} lede={d.explore.sub}/>
            <h3 className="mt-10 text-sm font-semibold tracking-[0.08em] text-smoke uppercase">{d.explore.cities.label}</h3>
            <ul className="mt-4 flex flex-wrap gap-3">
              {d.explore.cities.items.map((c) => (<li key={c.href}>
                  <a href={c.href} className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-[0.9375rem] font-semibold ring-1 ring-hair transition-colors hover:text-sapphire hover:ring-sapphire/40">
                    {c.label}
                    <ChevronRight aria-hidden strokeWidth={2.2} className="size-4 transition-transform group-hover:translate-x-0.5"/>
                  </a>
                </li>))}
            </ul>
            <h3 className="mt-10 text-sm font-semibold tracking-[0.08em] text-smoke uppercase">{d.explore.guides.label}</h3>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {d.explore.guides.items.map((g) => (<li key={g.href}>
                  <a href={g.href} className="group flex h-full flex-col rounded-[1.5rem] bg-white p-6 ring-1 ring-hair transition-colors hover:ring-sapphire/40">
                    <span className="text-lg font-bold tracking-[-0.02em] group-hover:text-sapphire"><KeepWords>{g.label}</KeepWords></span>
                    <span className="mt-2 text-[0.9375rem] leading-relaxed text-char/75">{g.note}</span>
                  </a>
                </li>))}
            </ul>
          </div>
        </section>) : null}

      {/* FAQ */}
      <section id="faq" aria-labelledby="faq-title" className={cn("v9-panel", anchor)}>
        <div className="v9-wrap v9-pad grid gap-10 lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] lg:gap-16">
          {/* the heading stays in view while a long question list scrolls (desktop), as on the AI Bangalore page (client, 14 Dec 2026) */}
          <div className="lg:sticky lg:top-[8.5rem] lg:self-start">
            <SectionHead id="faq-title" tag="Before you enrol" title={<KeepWords>{d.faq.h2}</KeepWords>} lede={d.faq.sub}/>
          </div>
          <FaqTabs groups={d.faq.groups} idPrefix="pfaq"/>
        </div>
      </section>

      {/* every "Check Your AI Skill Gap" link opens this popup; the phone sticky bar opens the demo form */}
      {kit ? <SkillGapPopupHost form={{ ...kit.skillGapForm, formLocation: "program_popup" }}/> : null}
      {kit ? <DemoPopupHost form={{ ...kit.heroForm, formLocation: "program_sticky" }}/> : null}
    </>);
}
