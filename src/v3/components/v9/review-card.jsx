import { BadgeCheck, Quote } from "@/v3/components/icons";
import { cn } from "@/v3/lib/utils";

const initialsOf = (name) => name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase())
    .join("");

/**
 * One review card for the whole site, so reviews read the same everywhere.
 * Rhythm: proof first (rating + where it was posted), then the words, then who said it on a hairline footer.
 * The quote area flexes, so cards in a row share one height and every footer lines up.
 */
export function ReviewCard({ quote, name, role, source, stars, photo, initials, highlight, nameAs = "span", className }) {
    const Name = nameAs;
    const text = quote.trim().replace(/^[“"]+|[”"]+$/g, "");
    return (<figure className={cn("flex h-full flex-col rounded-[1.5rem] bg-white p-6 shadow-[var(--shadow-v9)] sm:p-7", className)}>
      <div className="flex min-h-7 items-center justify-between gap-3">
        {stars ? (<p className="flex items-center gap-2" role="img" aria-label={`${stars} out of 5 stars`}>
            {/* one CSS element for the 5 stars (fills in on load); was 5 SVG components per card */}
            <span aria-hidden className="lb-stars" style={{ "--r": stars }}/>
            <span aria-hidden className="text-[0.8125rem] font-bold tabular-nums">
              {stars.toFixed(1)}
            </span>
          </p>) : (<span aria-hidden className="inline-flex size-8 items-center justify-center rounded-full bg-sapphire/10 text-sapphire">
            <Quote strokeWidth={2.2} className="size-4"/>
          </span>)}
        {highlight ? (<span className="shrink-0 rounded-full bg-t-mint px-2.5 py-1 text-[0.75rem] font-bold whitespace-nowrap">{highlight}</span>) : source ? (<span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-canvas px-2.5 py-1 text-[0.75rem] font-semibold whitespace-nowrap text-char/75">
            <BadgeCheck aria-hidden strokeWidth={2.2} className="size-3.5 text-sapphire"/>
            {source}
          </span>) : null}
      </div>

      <blockquote className="mt-5 flex-1 text-[1.0625rem] leading-[1.6] font-medium tracking-[-0.005em] text-pretty text-char">
        <p>&ldquo;{text}&rdquo;</p>
      </blockquote>

      <figcaption className="mt-6 flex items-center gap-3 border-t border-hair pt-4">
        {photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={photo} alt={`${name}, Learnbay learner`} width={80} height={80} loading="lazy" decoding="async" className="size-10 shrink-0 rounded-full bg-canvas object-cover object-top"/>) : (<span aria-hidden className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-sapphire/10 text-[0.8125rem] font-bold text-sapphire">
            {initials ?? initialsOf(name)}
          </span>)}
        <span className="min-w-0 leading-tight">
          <Name className="block text-[0.9375rem] font-bold tracking-[-0.01em] text-char">{name}</Name>
          {role ? <span className="mt-0.5 line-clamp-1 block text-[0.8125rem] text-smoke">{role}</span> : null}
        </span>
      </figcaption>
    </figure>);
}
