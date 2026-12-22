import { Play } from "@/v3/components/icons";
import { Fragment } from "react";
import { BlurFade } from "@/v3/components/ui/blur-fade";
import { Marquee } from "@/v3/components/ui/marquee";
import { ASCI_LINE, stories } from "@/v3/content/home";
import { HIKE_NOTE } from "@/v3/content/figma-home";
import { hikeReviews, ratingLine } from "@/v3/content/home-v9";
import { realReviews } from "@/v3/content/reviews-real";
import { ReviewSourcesLine } from "@/v3/components/v9/review-sources";
import { packPolaroid, polaroids } from "@/v3/content/people";
import { ReviewCard } from "@/v3/components/v9/review-card";
import { SkillGapPolaroid } from "@/v3/components/location/skill-gap-cta";
import { HikeCard, RatingBoard } from "@/v3/components/v9/rating-proof";
import { resizedSrcSet } from "@/v3/lib/resized";

const tilts = [-3, 2.2, -1.6, 3, -2.4, 1.4];

function PolaroidCard({ p, i, copy }) {
    return (<li className="v9-pol relative shrink-0 pt-4" style={{ "--tilt": `${tilts[i % tilts.length]}deg` }}>
      {/* the clip */}
      <span aria-hidden className="absolute top-0 left-1/2 z-10 h-6 w-3.5 -translate-x-1/2 rounded-[0.25rem] bg-char shadow-[0_2px_4px_rgb(17_17_20/0.3)] after:absolute after:top-1 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full after:bg-white/40"/>
      <div className="v9-pol-sway" style={{ "--d": `${-(i * 0.9) % 5.5}s` }}>
        {/* not a link: alumni cards never send readers to LinkedIn or another page (client, 3 Dec 2026) */}
        <div className="block w-[12.5rem] rounded-[1rem] bg-white p-2.5 pb-4 shadow-[0_14px_30px_-14px_rgb(17_17_20/0.35),0_1px_2px_rgb(17_17_20/0.08)] sm:w-[13.75rem]">
          <span className="relative block">
            <span className="relative block aspect-[1/0.95] overflow-hidden rounded-[0.625rem] bg-canvas">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {/* resized for the card (about 180px wide, 200px from sm): the CDN file is 440-480px (mobile speed, 22 Dec 2026) */}
              <img src={p.src} srcSet={resizedSrcSet(p.src)} sizes="(min-width: 640px) 200px, 180px" alt={copy ? "" : `${p.name}, ${p.caption}`} width={440} height={418} loading="lazy" decoding="async" className="size-full object-cover object-top"/>
              {p.video ? (<span className="absolute top-2 right-2 inline-flex items-center gap-1 rounded-full bg-white/95 px-2 py-0.5 text-[0.6875rem] font-semibold text-char">
                  <Play aria-hidden className="size-3 fill-current"/> Watch
                </span>) : null}
            </span>
            {/* current employer's logo (client, 3 Dec 2026): a round badge sitting on the photo's bottom edge near the
                right corner, half over the photo and half over the details (client's wireframe). The card's size, tilt
                and sway are unchanged. Decorative: the company is already named in the caption. */}
            {p.logo ? (<span aria-hidden className="absolute right-3 bottom-0 z-[1] inline-flex size-9 translate-y-1/2 items-center justify-center rounded-full bg-white shadow-[0_6px_14px_-6px_rgb(17_17_20/0.5)] ring-[3px] ring-white outline outline-1 outline-[#11111414]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.logo} alt={p.company ? `${p.company} logo` : "Company logo"} width={72} height={72} loading="lazy" decoding="async" className="size-6 rounded-[22%] object-contain"/>
              </span>) : null}
          </span>
          {/* the name keeps clear of the logo badge that dips into this area */}
          <span className={`mt-3 block px-1 text-[0.9375rem] leading-tight font-bold tracking-[-0.015em] text-char ${p.logo ? "pr-12" : ""}`}>{p.name}</span>
          <span className="mt-1 block px-1 text-[0.8125rem] leading-snug text-smoke">{p.caption}</span>
        </div>
      </div>
    </li>);
}

/**
 * Real learners as polaroids hanging on a string, drifting slowly; shared by every program layout.
 * `exclude`: names shown elsewhere on the same page, so no face repeats.
 */
export function PolaroidStrip({ className, exclude, cta, photosOnly, lead }) {
    // `photosOnly`: real photos only, no video-testimonial thumbnails (their play icon is printed into the image
    // and there is no video to open), so no "Watch" or play marks (city page, client 3 Dec 2026)
    // `lead`: real alumni-pack slugs shown first, e.g. the DevOps learners on the Cloud page (Cloud & DevOps Masters V3,
    // 18 Dec 2026); left out, the strip is as before
    const first = (lead ?? []).map(packPolaroid).filter((p) => !!p);
    const list = [...first, ...polaroids.filter((p) => !first.some((f) => f.name === p.name))].filter((p) => !exclude?.includes(p.name) && !(photosOnly && p.video));
    return (<div className={`relative ${className ?? ""}`}>
      <span aria-hidden className="absolute inset-x-0 top-[1.375rem] h-px bg-[#d6d6d1]"/>
      <div className="v9-pol-row v9-fade-x relative">
        <Marquee lean repeat={2} pauseOnHover className="items-start p-0 pb-8 [--duration:170s] [--gap:1.75rem]">
          <ul className="flex items-start gap-7" aria-label="Learner stories">
            {list.map((p, i) => (<Fragment key={p.name}>
                <PolaroidCard p={p} i={i}/>
                {/* "This could be you": an open frame after every 6th learner */}
                {cta && (i + 1) % 6 === 0 ? <SkillGapPolaroid cta={cta} tilt={((i + 1) / 6) % 2 ? 1.8 : -1.8}/> : null}
              </Fragment>))}
          </ul>
        </Marquee>
      </div>
    </div>);
}

/**
 * Real Stories, Real Success. Lead: real learners as polaroids hanging on a string, drifting slowly
 * (Magic UI marquee), each swaying on its clip; hover pauses the strip and straightens the card.
 * Below: written reviews, platform ratings, salary-hike cards and the footnotes.
 */
/** `ratingAs`: the "Courses Top Rated in:" line's tag (default h3, as live); "p" keeps it out of the heading outline
 *  (FDE V4 on-page SEO, client 8 Dec 2026) */
/** `sub`: a page's own line under the heading (FDE V7, 9 Dec 2026); default the shared line */
/** `photosOnly`, `reviews` (this page's own written reviews) and `lead` (alumni shown first in the photo strip): set only
 *  by the Cloud & DevOps Masters page (18 Dec 2026); left out, the section is as before. `exclude`, `cta`: the strip's
 *  own options, passed through (Cloud & DevOps role pages, 22 Dec 2026) */
export function Stories({ plain, ratingAs, sub, photosOnly, reviews = realReviews, lead, exclude, cta } = {}) {
    return (<section aria-labelledby="stories-title" className={`v9-panel overflow-hidden ${plain ? "v9-panel--plain" : ""}`}>
      <div className="v9-pad">
        <BlurFade inView className="v9-wrap flex flex-col items-center text-center">
          <p className="v9-tag">What our learners are saying</p>
          <h2 id="stories-title" className="v9-h2 mt-4">
            {stories.h2}
          </h2>
          <p className="v9-lede mt-4">{sub ?? stories.sub}</p>
        </BlurFade>

        {/* polaroids on a string */}
        <PolaroidStrip className="mt-12" photosOnly={photosOnly} lead={lead} exclude={exclude} cta={cta}/>

        {/* written reviews: full-width slow loop with faded edges, so no card ends in a hard cut */}
        <div className="v9-fade-x relative mt-8">
          <Marquee lean repeat={2} pauseOnHover reverse className="items-stretch p-0 py-4 [--duration:240s] [--gap:1rem]">
            <ul className="flex items-stretch gap-4" aria-label="Learner reviews from Google, Course Report, Trustpilot and MouthShut">
            {/* real 4-5 star reviews from Google, Course Report, Trustpilot and MouthShut (content/reviews-real.ts);
            they replace the Figma review cards, which could not be found on any review platform */}
            {reviews.map((r) => (<li key={r.source + r.name} className="w-[min(82vw,21rem)] shrink-0">
                <ReviewCard quote={r.quote} name={r.name} role={r.role} source={r.source} stars={r.stars} initials={r.initials}/>
              </li>))}
            </ul>
          </Marquee>
        </div>
        <div className="v9-wrap mt-2">
          <ReviewSourcesLine />
        </div>

        <div className="v9-wrap mt-8">
          {/* ratings scoreboard beside four hike stories; one card language, equal heights */}
          <div className="grid gap-4 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)]">
            <RatingBoard items={ratingLine.map((r) => ({ platform: r.platform, value: r.value }))} sub="Discover what our learners say about us" className="h-full" titleAs={ratingAs}/>
            <ul className="grid auto-rows-fr gap-4 sm:grid-cols-2" aria-label="Salary hikes after career transitions">
              {hikeReviews.map((h) => (<li key={h.name + h.hike}>
                  <HikeCard hike={h.hike} from={h.from} to={h.to} name={h.name} company={h.role} initials={h.initials}/>
                </li>))}
            </ul>
          </div>
          <p className="mt-5 text-[0.8125rem] text-smoke">
            {/* no "Read all alumni reviews" link: the reviews page is not finished (client, 3 Dec 2026) */}
            *{HIKE_NOTE} {ASCI_LINE}
          </p>
        </div>
      </div>
    </section>);
}
