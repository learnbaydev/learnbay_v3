import { cn } from "@/v3/lib/utils";
/** The live heading level of a section (live H2s stay H2s, live H4 section titles stay H4s). */
export function tagFor(level, fallback = "h2") {
    return level && level >= 1 && level <= 6 ? `h${level}` : fallback;
}
/** Section head in the v9 style, keeping the live heading level. */
export function Head({ h, id, tag, lede, center, className, size = "lg", }) {
    if (!h && !lede)
        return null;
    const T = tagFor(h?.level);
    return (<div className={cn("flex flex-col gap-4", center && "items-center text-center", className)}>
      {tag ? <p className="v9-tag">{tag}</p> : null}
      {h ? (<T id={id} className={cn(size === "lg" ? "v9-h2" : "text-[clamp(1.5rem,1.2rem+1vw,2rem)] leading-tight font-extrabold tracking-[-0.03em]", "max-w-[24ch]", center && "mx-auto")}>
          {h.text}
        </T>) : null}
      {lede ? <div className={cn("v9-lede", center && "mx-auto")}>{lede}</div> : null}
    </div>);
}
/** A heading element at a live level with free styling. */
export function H({ level, className, children, id }) {
    const T = tagFor(level, "h3");
    return (<T id={id} className={className}>
      {children}
    </T>);
}
