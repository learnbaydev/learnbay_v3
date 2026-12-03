import { FaGoogle, FaLinkedinIn } from "react-icons-v5/fa6";
import { BadgeCheck, Star, TrendingUp } from "@/v3/components/icons";
import { cn } from "@/v3/lib/utils";

/**
 * Shared proof blocks, so ratings and salary hikes look the same on every page:
 *  - RatingBoard: "Courses Top Rated in" as a scoreboard card (platform mark, name, stars, score).
 *  - HikeCard: one salary-hike story with a fixed rhythm (figure, from, to, who) so a grid of them lines up.
 */

const idOf = (platform) => platform.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");

export function PlatformMark({ platform, className }) {
    const id = idOf(platform);
    if (id === "google")
        return <FaGoogle aria-hidden className={cn("text-[#4285f4]", className)}/>;
    if (id === "linkedin")
        return <FaLinkedinIn aria-hidden className={cn("text-[#0a66c2]", className)}/>;
    const mark = id === "switchup" ? { t: "S", bg: "bg-[#e5412d]" } : id === "course-report" ? { t: "CR", bg: "bg-[#1f7a34]" } : id === "trustpilot" ? { t: "★", bg: "bg-[#00b67a]" } : { t: platform.charAt(0), bg: "bg-sapphire" };
    return (<span aria-hidden className={cn("inline-flex items-center justify-center rounded-[0.375rem] text-[0.625rem] leading-none font-extrabold text-white", mark.bg, className)}>
      {mark.t}
    </span>);
}

function Stars({ value }) {
    return (<span className="inline-flex items-center gap-0.5" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (<Star key={i} strokeWidth={0} className={cn("size-3.5", i < Math.round(value) ? "fill-[#f5a623]" : "fill-[#e2e2dc]")}/>))}
    </span>);
}

/** Scoreboard of platform ratings. `title` keeps the host page's live heading text and level. */
export function RatingBoard({ title = "Courses Top Rated in:", titleAs: T = "h3", sub, items, layout = "list", className, }) {
    return (<div className={cn("flex flex-col rounded-[1.5rem] bg-white p-6 shadow-[var(--shadow-v9)] sm:p-7", className)}>
      {title || sub ? (<div className="flex items-start justify-between gap-4">
          <div>
            {title ? <T className="text-lg leading-tight font-bold tracking-[-0.015em]">{title}</T> : null}
            {sub ? <p className="mt-1 text-[0.875rem] text-smoke">{sub}</p> : null}
          </div>
          <BadgeCheck aria-hidden strokeWidth={2} className="size-6 shrink-0 text-sapphire"/>
        </div>) : null}
      <dl className={cn(layout === "list"
            ? "mt-4 flex flex-1 flex-col justify-between divide-y divide-hair"
            : cn("mt-5 grid gap-px overflow-hidden rounded-[1rem] bg-hair ring-1 ring-hair", layout === "row" ? "grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-2"))}>
        {items.map((r) => {
            const num = typeof r.value === "number" ? r.value : r.value && /^\d/.test(r.value) ? parseFloat(r.value) : null;
            return (<div key={r.platform} className={cn("flex items-center justify-between gap-3", layout === "list" ? "py-3.5" : "bg-white px-4 py-4")}>
              <dt className="flex min-w-0 items-center gap-2.5 text-[0.9375rem] font-semibold">
                <PlatformMark platform={r.platform} className="size-5 shrink-0"/>
                <span className="truncate">{r.platform}</span>
              </dt>
              <dd className="flex shrink-0 items-center gap-2">
                {num != null ? (<>
                    <Stars value={num}/>
                    <span className="text-[1.125rem] leading-none font-extrabold tabular-nums">{r.value}</span>
                  </>) : (<span className="rounded-full bg-sapphire/10 px-2.5 py-1 text-[0.8125rem] font-bold text-sapphire">{r.value ?? "Learner posts"}</span>)}
              </dd>
            </div>);
        })}
      </dl>
    </div>);
}

/** One salary-hike story: figure + label, from (muted) and to (bold) on their own lines, then who. */
export function HikeCard({ hike, from, to, name, company, initials, className }) {
    return (<figure className={cn("flex h-full flex-col rounded-[1.5rem] bg-white p-6 shadow-[var(--shadow-v9)]", className)}>
      <div className="flex items-start justify-between gap-3">
        <p className="text-[clamp(2rem,1.7rem+1vw,2.5rem)] leading-none font-extrabold tracking-[-0.045em]">{hike}</p>
        <span className="inline-flex items-center gap-1 rounded-full bg-[#e7f6ec] px-2.5 py-1 text-[0.75rem] font-bold text-[#15803d]">
          <TrendingUp aria-hidden strokeWidth={2.4} className="size-3.5"/>
          hike*
        </span>
      </div>
      <p className="mt-4 flex-1 text-[0.9375rem] leading-snug">
        <span className="block text-smoke">{from}</span>
        <span className="mt-0.5 block font-bold">
          <span aria-hidden className="text-sapphire">→ </span>
          <span className="visually-hidden">to </span>
          {to}
        </span>
      </p>
      <figcaption className="mt-5 flex items-center gap-2.5 border-t border-hair pt-4 text-[0.8125rem]">
        <span aria-hidden className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-sapphire/10 text-[0.6875rem] font-bold text-sapphire">
          {initials ?? name.split(/\s+/).slice(0, 2).map((w) => w[0]).join("")}
        </span>
        <span className="min-w-0 truncate">
          <span className="font-bold text-char">{name}</span>
          {company ? <span className="text-smoke"> · {company}</span> : null}
        </span>
      </figcaption>
    </figure>);
}

const TILE = {
    linkedin: { bg: "bg-t-sky/25", ring: "ring-[#0a66c2]/10" },
    "course-report": { bg: "bg-t-mint/25", ring: "ring-[#2f9e44]/10" },
    switchup: { bg: "bg-t-peach/25", ring: "ring-[#e5412d]/10" },
    google: { bg: "bg-t-yellow/25", ring: "ring-[#f5a623]/15" },
};

/**
 * Ratings as four soft-tinted score cards (2 x 2): the platform's mark and name on top, then a large
 * score with stars, or "Top Rated" with a check where the platform gives a badge instead of a score.
 */
export function RatingTiles({ items, className }) {
    return (<ul className={cn("m-0! grid list-none! grid-cols-1 gap-3 p-0! min-[420px]:grid-cols-2", className)}>
      {items.map((r) => {
            const id = idOf(r.platform);
            const t = TILE[id] ?? { bg: "bg-canvas", ring: "ring-hair" };
            const n = typeof r.value === "number" ? r.value : Number.parseFloat(String(r.value ?? ""));
            const scored = Number.isFinite(n);
            return (<li key={r.platform} className={cn("m-0! flex flex-row items-center justify-between gap-3 rounded-[1.25rem] p-4! ring-1 transition-transform duration-300 before:hidden! hover:-translate-y-0.5 min-[420px]:min-h-[9.5rem] min-[420px]:flex-col min-[420px]:items-stretch min-[420px]:rounded-[1.5rem] min-[420px]:p-5! sm:p-6!", t.bg, t.ring)}>
            <span className="flex items-center gap-2.5">
              <span className="inline-flex size-10 items-center justify-center rounded-[0.75rem] bg-white shadow-[0_1px_2px_rgb(17_17_20/0.08)]">
                <PlatformMark platform={r.platform} className="size-6 text-[0.6875rem]"/>
              </span>
              <span className="text-[0.9375rem] font-semibold text-char">{r.platform}</span>
            </span>
            {scored ? (<span className="flex items-end justify-between gap-2 max-[419px]:flex-col max-[419px]:items-end max-[419px]:gap-1 min-[420px]:mt-4">
                <span className="text-[1.75rem] leading-none font-extrabold tracking-[-0.04em] text-char tabular-nums min-[420px]:text-[2.5rem]">
                  {n.toFixed(1)}
                  <span className="ml-1 text-[0.9375rem] font-semibold tracking-normal text-smoke">/ 5</span>
                </span>
                <span className="min-[420px]:pb-1.5">
                  <Stars value={n}/>
                  <span className="visually-hidden">{`Rated ${n} out of 5 on ${r.platform}`}</span>
                </span>
              </span>) : (<span className="flex items-center gap-2 text-[1.25rem] leading-none font-extrabold tracking-[-0.03em] text-char min-[420px]:mt-4 min-[420px]:text-[1.625rem]">
                <BadgeCheck aria-hidden strokeWidth={2} className="size-6 text-[#0a66c2] min-[420px]:size-7"/>
                {r.value ?? "Top Rated"}
              </span>)}
          </li>);
        })}
    </ul>);
}
