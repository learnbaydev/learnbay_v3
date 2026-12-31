import { asset } from "@/v3/a2p2/lib/asset";
import { Check, ScanEye, Target } from "@/v3/a2p2/components/icons";
import { TeamCard } from "@/v3/a2p2/components/company/team-card";
import { CtaCounsel } from "@/v3/a2p2/components/v9/cta";
import { NumberTicker } from "@/v3/a2p2/components/ui/number-ticker";
import { HIKE_NOTE } from "@/v3/a2p2/content/figma-home";
import { ASCI_LINE } from "@/v3/a2p2/content/home";
import { aboutHero, academic, placementHighlights, team, visionMission } from "@/v3/a2p2/content/company/about";
import { cn } from "@/v3/lib/utils";
/**
 * Hero in the client's reference layout (11 Dec 2026, a portfolio hero): the founder's portrait large in the middle,
 * melting into the panel at its foot; the live H1 bottom-left under the tag; on the right a line from the founder's
 * own live-page message and the two actions. The portrait is Krishna Kumar's cut-out photo the client
 * sent on 11 Dec 2026 (public/images/about/krishna-kumar-portrait*.webp; the client picked the founder for this spot).
 */
export function AboutHero() {
    const founder = team.leaders[0];
    const line = aboutHero.founderLine;
    // the live quote "“Knowledge is power,”- (Francis Bacon)" split at its credit, so the credit can sit on its own line
    const cut = aboutHero.quote.indexOf("- (");
    const quote = cut > 0 ? aboutHero.quote.slice(0, cut) : aboutHero.quote;
    const credit = cut > 0 ? aboutHero.quote.slice(cut) : "";
    return (<section aria-labelledby="about-h1" className="v9-panel overflow-hidden">
      <div className="v9-wrap relative pt-[clamp(2rem,4vw,3.5rem)] pb-[clamp(2.5rem,4.5vw,4rem)]">
        {/* one grid for the photo and both text blocks, so they size together: phones stack photo, headline, quote;
            1024 to 1279 puts the headline over the founder's quote beside the photo; 1280 and up sets headline, photo
            and quote in one row, all centred on the photo, which stands on the panel's foot */}
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:gap-x-[clamp(1.5rem,3vw,3rem)] lg:gap-y-8 lg:[grid-template-areas:'text_photo'_'quote_photo'] xl:grid-cols-[minmax(0,5fr)_minmax(0,4.6fr)_minmax(0,3.4fr)] xl:items-center xl:[grid-template-areas:'text_photo_quote']">
        {/* the portrait: centred, bottom-aligned on large screens; its lower third fades into the panel. Static, no
            cursor effect (client, 11 Dec 2026: "remove that black and white cursor movement effect"). Colour on the face,
            collar and tie, easing into black and white down the jacket (client, 11 Dec 2026, their reference: "color
            and black effects like the attached image"): a greyscale copy under a colour copy whose mask is an ellipse
            round the head and shoulders. Both images share one srcSet, so the photo downloads once. */}
        <div className="relative isolate mx-auto w-[min(78vw,22rem)] origin-bottom transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] hover:scale-[1.04] motion-reduce:transition-none motion-reduce:hover:scale-100 [mask-image:linear-gradient(to_bottom,#000_58%,transparent_97%)] lg:-mb-[clamp(2.5rem,4.5vw,4rem)] lg:w-full lg:self-end lg:[grid-area:photo]">
          {/* the Core Team cards' effect (client, 14 Dec 2026: "add same effects as you have given in Our core team
            cards", after the glow and rings were turned down): a slow 4% zoom on hover, from his foot so he stays planted. It
            sits on this masked frame, not the photo inside, so the mask grows with him and the head is never cut off */}
          <div className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element -- a sized cut-out with its own srcSet */}
          <img src={asset("/images/about/krishna-kumar-portrait.webp")} srcSet={asset("/images/about/krishna-kumar-portrait-640.webp 640w, /images/about/krishna-kumar-portrait.webp 1066w")} sizes="(min-width: 64rem) 34rem, min(78vw, 22rem)" alt={`${founder.name}, ${founder.role} of Learnbay`} width={1066} height={1375} fetchpriority="high" className="block h-auto w-full [filter:grayscale(1)_contrast(1.04)]"/>
          {/* eslint-disable-next-line @next/next/no-img-element -- the colour copy of the same file */}
          <img src={asset("/images/about/krishna-kumar-portrait.webp")} srcSet={asset("/images/about/krishna-kumar-portrait-640.webp 640w, /images/about/krishna-kumar-portrait.webp 1066w")} sizes="(min-width: 64rem) 34rem, min(78vw, 22rem)" alt="" aria-hidden width={1066} height={1375} className="absolute inset-0 h-full w-full [mask-image:radial-gradient(ellipse_58%_40%_at_54%_22%,#000_55%,transparent_100%)]"/>
          </div>
        </div>

        {/* text placement, third pass (client, 11 Dec 2026: "I still don't like the text alignment, placement, and
            style"): both columns centred on the portrait's height instead of sinking to its foot, so the panel reads
            as one balanced row. Left: tag, the H1 and the two actions together (headline and action as one group).
            Right: the founder's line as a pull quote, a large flame quote mark over it and his name set under a short
            rule. Every word is as before; only placement and type change. */}

          {/* a size container, so the quote can be sized to keep "“Knowledge is power,”" on one line (client, 11 Dec
            2026: "make this in one line") at every width: the line is about 10.7em wide, so 9.1cqi leaves room */}
          <div className="relative [container-type:inline-size] max-lg:-mt-16 lg:self-end lg:[grid-area:text] xl:self-center">
            <p className="v9-tag self-start">{aboutHero.tag}</p>
            {/* the live H1, word for word: the quote alone in blue, Francis Bacon as a small credit under it, then the
            promise in black */}
            <h1 id="about-h1" className="mt-5 text-char">
              <span className="block text-[min(9.1cqi,3.75rem)] leading-[1.05] font-extrabold tracking-[-0.04em] whitespace-nowrap text-sapphire">
                {quote}
              </span>
              <span className="mt-2 block text-[0.9375rem] font-medium tracking-[-0.005em] text-smoke">{credit}</span>
              <span className="mt-[clamp(1rem,1.6vw,1.5rem)] block max-w-[22ch] text-[min(clamp(1.625rem,1.25rem+1.15vw,2.375rem),6.6cqi)] leading-[1.14] font-bold tracking-[-0.03em] text-balance">
                {aboutHero.rest}
              </span>
            </h1>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <CtaCounsel>Talk to a counsellor</CtaCounsel>
              <a href="#team" className="v9-ghost">
                Meet the team
              </a>
            </div>
          </div>

          <figure className="max-w-[24rem] lg:self-start lg:[grid-area:quote] xl:self-center xl:justify-self-end">
            <span aria-hidden className="block h-[2.5rem] text-[4.5rem] leading-[1] font-extrabold text-flame">
              &ldquo;
            </span>
            <blockquote className="text-[clamp(1.125rem,1rem+0.4vw,1.375rem)] leading-[1.4] font-medium tracking-[-0.015em] text-balance text-char">
              <p>{line}</p>
            </blockquote>
            {/* no rule before the name (client, 14 Dec 2026: "remove this dash from the hero section") */}
            <figcaption className="mt-5 flex items-center text-[0.875rem]">
              <span>
                <span className="font-semibold text-char">{founder.name}</span>
                <span className="text-smoke">, {founder.role}</span>
              </span>
            </figcaption>
          </figure>
        </div>
      </div>
    </section>);
}
/**
 * Vision and Mission as two statements (client, 11 Dec 2026, idea 1): one white panel, the two live statements set
 * large and split by a hairline, each with its two commitments below. Copy unchanged.
 */
export function VisionMission() {
    // picture-led tiles (client, 11 Dec 2026: "still looks so text heavy ... not to just place text in the box"): each
    // tile is a real photo from Learnbay's BTM Layout classroom (the same files and alt text the Bangalore city pages
    // use) with the statement on a white caption card overlapping the photo's foot, as the home bento sets its captions
    // on photos; the card sits under the people so their faces stay in view. Every word of the statements and points is the live page's.
    const looks = [
        {
            Icon: ScanEye,
            chip: "bg-t-sky",
            photo: asset("/images/btm/btm-classroom-live-class"),
            alt: "A live class at Learnbay's BTM Layout classroom in Bangalore, with a mentor at the screen and learners on laptops",
            pos: "50% 55%",
        },
        {
            Icon: Target,
            chip: "bg-t-peach",
            photo: asset("/images/btm/btm-batch-photo"),
            alt: "A batch of Learnbay learners together at the BTM Layout classroom in Bangalore",
            pos: "50% 72%",
        },
    ];
    return (<section aria-label="Vision and mission" className="v9-panel">
      <ul className="v9-wrap v9-pad grid gap-4 md:grid-cols-2">
        {visionMission.map((v, i) => {
            const k = looks[i % looks.length];
            return (<li key={v.title} className="group relative isolate flex flex-col overflow-hidden rounded-[1.75rem] bg-canvas">
              <div className="relative aspect-[4/3] overflow-hidden lg:aspect-[16/10]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${k.photo}.webp`} srcSet={`${k.photo}-w640.webp 640w, ${k.photo}.webp 1280w`} sizes="(min-width: 48rem) 50vw, 100vw" alt={k.alt} width={1280} height={854} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100" style={{ objectPosition: k.pos }}/>
                <span aria-hidden className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_45%,rgb(17_17_20/0.35))]"/>
              </div>
              <div className="relative mx-3 -mt-10 mb-3 flex-1 rounded-[1.25rem] bg-white p-5 shadow-[var(--shadow-v9-chip)] sm:mx-4 sm:mb-4 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <span aria-hidden className={cn("inline-flex size-10 items-center justify-center rounded-full text-char", k.chip)}>
                    <k.Icon strokeWidth={1.9} className="size-5"/>
                  </span>
                  {/* h2 (SEO audit, 31 Dec 2026): the first heading after the page h1, so Vision and Mission are section heads; same look */}
                  <h2 className="text-[1rem] font-bold tracking-[-0.01em] text-char">{v.title}</h2>
                </div>
                <p className="mt-4 text-[clamp(1.125rem,1rem+0.45vw,1.4375rem)] leading-[1.3] font-bold tracking-[-0.02em] text-balance text-char">{v.body}</p>
                <ul className="mt-4 flex flex-col border-t border-hair pt-3">
                  {v.points.map((p) => (<li key={p} className="flex items-start gap-2.5 py-1.5 text-[0.9375rem] leading-snug text-smoke">
                      <Check aria-hidden strokeWidth={2.4} className="mt-0.5 size-4 shrink-0 text-sapphire"/>
                      {p}
                    </li>))}
                </ul>
              </div>
            </li>);
        })}
      </ul>
    </section>);
}
/**
 * a sample certificate filling its canvas mat, with a thin even border of mat around it (client, 14 Dec 2026: "make
 * the certificate fit to the certificate holder"). Every certificate sits in the same box (the degree's A4-landscape
 * shape, white behind it), so the IBM and Woolf certificates show at exactly the same size ("make both the
 * certificate same size").
 */
function CertFrame({ cert }) {
    return (<div className="rounded-[1.25rem] bg-canvas p-[clamp(0.5rem,1.1vw,0.875rem)]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={cert.src} alt={cert.alt} width={cert.width} height={cert.height} loading="lazy" decoding="async" className="block aspect-[1312/928] h-auto w-full rounded-[0.75rem] bg-white object-contain shadow-[0_0.75rem_1.75rem_-1rem_rgb(17_17_20/0.3)]"/>
    </div>);
}
/**
 * Academic structure (client, 11 Dec 2026, idea 2): each partner card leads with what the learner actually receives,
 * the sample IBM certificate (already on the site). The Woolf degree card came out on 31 Dec 2026.
 */
export function AcademicStructure() {
    const { ibm } = academic;
    return (<section aria-labelledby="academic-h" className="v9-panel">
      <div className="v9-wrap v9-pad">
        <div data-reveal-head className="flex flex-col items-center gap-4 text-center">
          <p className="v9-tag">{academic.tag}</p>
          <h2 id="academic-h" className="v9-h2">
            {academic.h2}
          </h2>
        </div>
        <div className="mt-12 grid gap-4 lg:grid-cols-2">
          {/* the Woolf Master's degree card came out (client, 31 Dec 2026: the degree is no longer offered); the IBM card
            takes the whole row, its certificate beside the text on wide screens */}
          <article className="v9-card v9-card--line flex flex-col p-4 sm:p-5 lg:col-span-2 lg:grid lg:grid-cols-2 lg:items-center lg:gap-4">
            <CertFrame cert={ibm.cert}/>
            <div className="flex flex-1 flex-col px-3 pt-5 pb-3 sm:px-5 sm:pb-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={ibm.logo.src} alt={ibm.logo.alt} width={181} height={68} loading="lazy" decoding="async" className="h-9 w-auto"/>
                <p className="text-[0.875rem] font-medium text-smoke">{ibm.kicker}</p>
              </div>
              <h3 className="v9-h3 mt-4">{ibm.title}</h3>
              <p className="mt-2 text-smoke">{ibm.body}</p>
              <ul className="mt-4 flex flex-col">
                {ibm.points.map((p) => (<li key={p} className="flex items-start gap-3 border-t border-hair py-2.5 text-[0.9375rem] font-medium last:pb-0">
                    <Check aria-hidden strokeWidth={2.6} className="mt-1 size-4 shrink-0 text-sapphire"/>
                    {p}
                  </li>))}
              </ul>
            </div>
          </article>
        </div>
        {/* more partners (client, 14 Dec 2026): IIT Patna, Microsoft and NASSCOM, in the same card with the logo on the
            certificate mat, so the row reads as part of the structure above */}
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {academic.more.map((m) => (<li key={m.title} className="v9-card v9-card--line flex flex-col p-4 sm:p-5">
              <div className="flex h-28 items-center justify-center rounded-[1.25rem] bg-canvas px-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.logo.src} alt={m.logo.alt} width={m.logo.width} height={m.logo.height} loading="lazy" decoding="async" className={cn("w-auto max-w-full object-contain", m.logo.tall ? "h-14" : "h-9")}/>
              </div>
              <div className="flex flex-1 flex-col px-2 pt-5 pb-2 sm:px-3">
                <p className="text-[0.875rem] font-medium text-smoke">{m.kicker}</p>
                <h3 className="mt-1.5 text-[1.25rem] leading-snug font-bold tracking-[-0.02em] text-char">{m.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-smoke">
                  {m.body}
                  {m.link ? (<>
                      <a href={m.link.href} className="font-semibold text-sapphire underline decoration-sapphire/35 underline-offset-[0.2em] hover:decoration-sapphire">
                        {m.link.text}
                      </a>
                      .
                    </>) : null}
                </p>
              </div>
            </li>))}
        </ul>
      </div>
    </section>);
}
/**
 * Core team in the client's reference card style (11 Dec 2026, a mentors grid): three tall portrait cards in columns
 * split by fine rules, the middle one set lower; name in capitals, a meta line with LinkedIn, the role as the large
 * line (no ratings exist, so none are shown) and each leader's full live-page message behind the corner arrow.
 */
/**
 * Placement Highlights (live page block, client 14 Dec 2026): the live heading and its four labels, set in the home
 * page's stats bar (v9/proof.tsx StatsBar): one light-grey bar, four tickers, dot dividers, the hike note under it.
 */
export function PlacementHighlights() {
    return (<section aria-labelledby="placement-h" className="v9-panel">
      <div className="v9-wrap v9-pad">
        <h2 id="placement-h" data-reveal-head className="v9-h2">
          {placementHighlights.h2}
        </h2>
        <dl className="mt-10 grid grid-cols-2 gap-y-8 rounded-[1.75rem] bg-canvas px-6 py-8 sm:px-10 lg:mt-14 lg:grid-cols-4 lg:py-10">
          {placementHighlights.stats.map((s, i) => (<div key={s.label} className="relative flex flex-col-reverse items-center text-center lg:before:absolute lg:before:top-1/2 lg:before:-left-1 lg:before:size-2 lg:before:-translate-y-1/2 lg:before:rounded-full lg:before:bg-char/25 lg:first:before:hidden">
              <dt className="mt-2 text-[0.9375rem] text-smoke">
                {s.label}
                {s.hike ? "*" : ""}
              </dt>
              <dd className="text-[clamp(2.25rem,1.7rem+1.8vw,3.5rem)] leading-none font-extrabold tracking-[-0.04em] text-char">
                <NumberTicker value={s.value} renderFinal delay={i * 0.08}/>
                {s.suffix}
              </dd>
            </div>))}
        </dl>
        <p className="mt-4 text-center text-[0.8125rem] text-smoke">
          *{HIKE_NOTE} {ASCI_LINE}
        </p>
      </div>
    </section>);
}
export function CoreTeam() {
    return (<section id="team" aria-labelledby="team-h" className="v9-panel scroll-mt-20">
      <div className="v9-wrap v9-pad">
        <div data-reveal-head className="flex flex-col gap-4">
          <p className="v9-tag self-start">{team.tag}</p>
          <h2 id="team-h" className="v9-h2">
            {team.h2}
          </h2>
        </div>
        {/* two leaders (CEO card removed 14 Dec 2026): two equal cards filling the row, as the Vision and Mission pair */}
        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:mt-14">
          {team.leaders.map((l) => (<li key={l.name} className="min-w-0">
              <TeamCard leader={l}/>
            </li>))}
        </ul>
      </div>
    </section>);
}
