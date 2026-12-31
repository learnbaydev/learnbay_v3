import { ArrowUpRight, Download, Phone } from "@/v3/a2p2/components/icons";
import { CounsellingButton } from "@/v3/a2p2/components/site/counselling-provider";
import { cn } from "@/v3/lib/utils";
/** Which icon a CTA's circle should carry, from its label: downloads get the download arrow, callbacks a phone. */
export function iconFor(label, intent) {
    const t = typeof label === "string" ? label : "";
    if (intent === "brochure" || /download|brochure|syllabus|ebook/i.test(t))
        return "download";
    if (/callback/i.test(t))
        return "phone";
    return "arrow";
}
export function Dot({ icon = "arrow" }) {
    return (<span aria-hidden className={cn("v9-dot", icon !== "arrow" && `v9-dot--${icon}`)}>
      {icon === "download" ? <Download strokeWidth={2.25}/> : icon === "phone" ? <Phone strokeWidth={2.25}/> : <ArrowUpRight strokeWidth={2.25}/>}
    </span>);
}
/** Pill link with the orange arrow circle. */
export function CtaLink({ href, children, className, size = "md", tone = "ink", ...rest }) {
    return (<a href={href} className={cn("v9-cta", size === "sm" && "v9-cta--sm", tone === "blue" && "v9-cta--blue", className)} {...rest}>
      {children}
      <Dot icon={iconFor(children)}/>
    </a>);
}
/** Pill button that opens the counselling dialog. */
export function CtaCounsel({ children, className, size = "md", tone = "ink", program, programTitle, intent, }) {
    return (<CounsellingButton className={cn("v9-cta", size === "sm" && "v9-cta--sm", tone === "blue" && "v9-cta--blue", className)} program={program} programTitle={programTitle} intent={intent}>
      {children}
      <Dot icon={iconFor(children, intent)}/>
    </CounsellingButton>);
}
/** Section head: optional soft tag, the H2, a lede. Left or centred. */
export function SectionHead({ id, tag, title, lede, center, className, as: H = "h2", }) {
    return (<div className={cn("flex flex-col gap-4", center && "items-center text-center", className)}>
      {tag ? <p className="v9-tag">{tag}</p> : null}
      <H id={id} className={cn("v9-h2 max-w-[22ch]", center && "mx-auto")}>
        {title}
      </H>
      {lede ? <div className={cn("v9-lede", center && "mx-auto")}>{lede}</div> : null}
    </div>);
}
