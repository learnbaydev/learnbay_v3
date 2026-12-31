import { ReviewCard } from "@/v3/a2p2/components/v9/review-card";
import { RatingBoard } from "@/v3/a2p2/components/v9/rating-proof";
import { Fragment } from "react";
import { Star } from "@/v3/a2p2/components/icons";
import { FaGoogle, FaLinkedinIn } from "react-icons-v5/fa6";
import { CounsellingForm } from "@/v3/a2p2/components/v9/counselling-form";
import { PanelTabs } from "@/v3/a2p2/components/company/panel-tabs";
import { AlumniWall } from "@/v3/a2p2/components/company/alumni-wall";
import { counselCopy, platformReviews, ratings, reviewsHero, wallAlumni, wallCompanies, wallCopy, words } from "@/v3/a2p2/content/company/reviews";
import { cn } from "@/v3/lib/utils";
import { heroH1 } from "@/v3/lib/hero-h1";
function PlatformMark({ id, className }) {
    if (id === "google")
        return <FaGoogle aria-hidden className={cn("text-[#4285f4]", className)}/>;
    if (id === "linkedin")
        return <FaLinkedinIn aria-hidden className={cn("text-[#0a66c2]", className)}/>;
    return (<span aria-hidden className={cn("inline-flex items-center justify-center rounded-[0.375rem] text-[0.625rem] font-extrabold text-white", id === "switchup" ? "bg-[#e5412d]" : "bg-[#2f9e44]", className)}>
      {id === "switchup" ? "S" : "CR"}
    </span>);
}
function Stars({ value }) {
    return (<span className="inline-flex items-center gap-0.5" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (<Star key={i} strokeWidth={0} className={cn("size-3.5", i < Math.round(value) ? "fill-[#f5a524]" : "fill-hair")}/>))}
    </span>);
}
/** "Courses Top Rated in" ratings card (live figures). `as` sets the heading level for the host page. */
export function PlatformRatings({ as: H = "h3", className }) {
    return (<RatingBoard title={ratings.h3} titleAs={H} sub={ratings.lede} items={ratings.platforms.map((p) => ({ platform: p.name, value: p.rating }))} className={className}/>);
}
export function ReviewsHero() {
    return (<section aria-labelledby="reviews-h1" className="v9-panel overflow-hidden">
      <div className="v9-wrap grid items-center gap-12 pt-[clamp(2.5rem,6vw,5.5rem)] pb-[clamp(3rem,6vw,6rem)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-14">
        <div>
          <p className="v9-tag">{reviewsHero.tag}</p>
          <h1 id="reviews-h1" className={`v9-h1 ${heroH1(reviewsHero.h1, "half")} mt-5 max-w-[20ch]`}>
            {reviewsHero.h1}
          </h1>
          <p className="v9-lede mt-5 max-w-[62ch]">{reviewsHero.lede}</p>
          <dl className="mt-9 grid max-w-[36rem] grid-cols-3 gap-2">
            {reviewsHero.stats.map((s) => (<div key={s.label} className="flex flex-col-reverse rounded-[1.25rem] bg-canvas px-4 py-4 sm:px-5">
                <dt className="mt-1 text-[0.8125rem] leading-snug text-smoke">{s.label}</dt>
                <dd className="text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-none font-extrabold tracking-[-0.04em]">{s.value}</dd>
              </div>))}
          </dl>
        </div>
        <div className="relative">
          <div aria-hidden className="absolute -inset-x-[4%] top-[8%] -bottom-[6%] rounded-[2rem] bg-t-yellow"/>
          <PlatformRatings className="relative"/>
        </div>
      </div>
    </section>);
}
export function AlumniWallSection() {
    return (<section id="alumni" aria-labelledby="alumni-h" className="v9-panel scroll-mt-20">
      <div className="v9-wrap v9-pad">
        <div data-reveal-head className="flex flex-col gap-4">
          <h2 id="alumni-h" className="v9-h2">
            {wallCopy.h2}
          </h2>
          <p className="v9-lede">{wallCopy.lede}</p>
          <p className="text-[0.875rem] text-smoke">{wallCopy.note}</p>
        </div>
        <div className="mt-10">
          <AlumniWall alumni={wallAlumni} companies={wallCompanies}/>
        </div>
      </div>
    </section>);
}
/** Counselling form under the live H2 "Get Ahead with Industry-Leading Courses". */
export function ReviewsCounsel() {
    return (<section aria-labelledby="counsel-h" className="v9-panel">
      <div className="v9-wrap v9-pad grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
        <div>
          <h2 id="counsel-h" data-reveal-head className="v9-h2 max-w-[14ch]">
            {counselCopy.h2}
          </h2>
          <ul className="mt-8 flex flex-col gap-3">
            {reviewsHero.stats.map((s) => (<li key={s.label} className="flex items-baseline gap-4 border-b border-hair pb-3">
                <span className="w-[5.5rem] shrink-0 text-[1.75rem] leading-none font-extrabold tracking-[-0.035em]">{s.value}</span>
                <span className="text-smoke">{s.label}</span>
              </li>))}
          </ul>
        </div>
        <div className="v9-card v9-card--line p-5 sm:p-8">
          <CounsellingForm title={counselCopy.formTitle} headingLevel="h3" source="reviews" submitLabel={counselCopy.submit}/>
        </div>
      </div>
    </section>);
}
/** LinkedIn, Google, Course Report and SwitchUp reviews: the live screenshots, one tab per platform. */
export function PlatformReviews() {
    const rating = (id) => ratings.platforms.find((p) => p.id === id)?.rating;
    return (<section aria-labelledby="platform-reviews-h" className="v9-panel">
      <div className="v9-wrap v9-pad">
        <PanelTabs idPrefix="platform" label="Review platforms" labels={platformReviews.map((p) => (<Fragment key={p.id}>
              <PlatformMark id={p.id} className="size-4"/>
              {p.label}
            </Fragment>))}>
          {platformReviews.map((p, idx) => {
            const H = p.level;
            const r = rating(p.id);
            return (<div key={p.id}>
                <div className="flex flex-wrap items-end justify-between gap-4">
                  <H id={idx === 0 ? "platform-reviews-h" : undefined} className={H === "h2" ? "v9-h2" : "v9-h2 text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)]!"}>
                    {p.heading}
                  </H>
                  {r ? (<p className="inline-flex items-center gap-2 rounded-full bg-canvas px-4 py-2 text-[0.9375rem] font-semibold">
                      <Stars value={r}/> {r} out of 5 on {p.label}
                    </p>) : null}
                </div>
                <ul className="mt-8 columns-1 gap-4 sm:columns-2 lg:columns-3">
                  {p.shots.map((s) => (<li key={s.src} className="mb-4 break-inside-avoid overflow-hidden rounded-[1.25rem] bg-white ring-1 ring-hair">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={s.src} alt={s.alt} width={s.w} height={s.h} loading="lazy" decoding="async" className="h-auto w-full"/>
                    </li>))}
                </ul>
              </div>);
        })}
        </PanelTabs>
      </div>
    </section>);
}
export function WordsFromAlumni() {
    return (<section aria-labelledby="words-h" className="v9-panel">
      <div className="v9-wrap v9-pad">
        <h2 id="words-h" data-reveal-head className="v9-h2">
          {words.heading}
        </h2>
        <ul className="mt-12 grid gap-4 lg:grid-cols-3">
          {words.quotes.map((q, i) => (<li key={q.name}>
              <ReviewCard quote={q.text} name={q.name} photo={q.photo}/>
            </li>))}
        </ul>
      </div>
    </section>);
}
