import { ArrowUpRight } from "@/v3/a2p2/components/icons";
import { AnimateIcon } from "@/v3/vendor/animate-ui/icons";
import { Mail } from "@/v3/components/animate-ui/icons/mail";
import { MapPin } from "@/v3/components/animate-ui/icons/map-pin";
import { WhatsAppGlyph } from "@/v3/a2p2/components/site/floating-actions";
import { Phone } from "@/v3/components/animate-ui/icons/phone";
import { channels, contactFacts, labsSection, nextSteps } from "@/v3/a2p2/content/contact";
const row = "group inline-flex min-h-11 items-center gap-3 text-[0.9375rem] font-semibold tracking-[-0.01em] text-char " +
    "underline decoration-transparent underline-offset-[0.3em] transition-[text-decoration-color] duration-200 hover:decoration-char";
const ico = "inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-canvas text-char [&_svg]:size-[1.0625rem]";
function Group({ tile, icon, title, body, children }) {
    return (<div className="flex gap-4 sm:gap-5">
      <span aria-hidden className={`inline-flex size-12 shrink-0 items-center justify-center rounded-[1rem] text-char [&_svg]:size-[1.375rem] ${tile}`}>
        {icon}
      </span>
      <div className="min-w-0">
        <h3 className="text-[1.125rem] leading-tight font-bold tracking-[-0.02em] text-char">{title}</h3>
        <p className="mt-1.5 max-w-[42ch] text-[0.9375rem] leading-relaxed text-smoke">{body}</p>
        {children ? <div className="mt-2 flex flex-col items-start">{children}</div> : null}
      </div>
    </div>);
}
const trio = "group relative flex flex-col items-center rounded-[1.5rem] border border-hair bg-white px-6 py-5 text-center transition-[transform,border-color,box-shadow] duration-500 ease-v9 " +
    "hover:-translate-y-1 hover:border-transparent hover:shadow-v9 motion-reduce:transition-none motion-reduce:hover:translate-y-0";
function TrioCard({ href, external, color, icon, title, value, body }) {
    return (<AnimateIcon animateOnHover asChild>
      <a href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})} className={trio}>
        <span aria-hidden className={`inline-flex size-11 items-center justify-center rounded-[0.875rem] text-char [&_svg]:size-5 ${color}`}>
          {icon}
        </span>
        <span className="mt-3 block text-[0.875rem] font-medium text-smoke">{title}</span>
        <span className="mt-1 block text-[clamp(1.125rem,1rem+0.4vw,1.375rem)] leading-tight font-extrabold tracking-[-0.025em] [overflow-wrap:anywhere] text-char tabular-nums">
          {value}
        </span>
        <span className="mt-1.5 block max-w-[32ch] text-[0.875rem] leading-relaxed text-smoke">{body}</span>
        {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
        {/* the arrow sits in the corner, as on the earlier tiles (client, 14 Dec 2026: "reduce the height of the cards") */}
        <ArrowUpRight aria-hidden strokeWidth={2.2} className="absolute top-5 right-5 size-4 text-flame transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>
      </a>
    </AnimateIcon>);
}
/**
 * Hero, under the centred headline (client, 14 Dec 2026: "try center align for the text and think for better ideas"):
 * the three ways in (call, WhatsApp, email) as three equal cards in a row, centred, each with its icon chip in the home
 * tile colours, the number or address large, and the icon animating on hover. Same numbers, email and copy.
 */
export function ContactTrio() {
    return (<div className="grid w-full max-w-[28rem] gap-4 lg:max-w-[64rem] lg:grid-cols-3 lg:gap-5">
      <TrioCard href={contactFacts.phoneHref} color="bg-t-yellow" icon={<Phone strokeWidth={1.9}/>} title={channels.call.title} value={contactFacts.phoneDisplay} body={channels.call.body}/>
      <TrioCard href={contactFacts.whatsappHref} external color="bg-t-mint" 
    // the WhatsApp logo (client, 14 Dec 2026: "use whatsapp logo here in contact us page")
    icon={<WhatsAppGlyph />} title="WhatsApp us" value={contactFacts.whatsappDisplay} body={channels.chat.body}/>
      <TrioCard href={`mailto:${contactFacts.email}`} color="bg-t-lilac" icon={<Mail strokeWidth={1.9}/>} title="Email us" value={contactFacts.email} body="Write to us about programs, fees, batches or anything else."/>
    </div>);
}
/**
 * Beside the form (client, 11 Dec 2026, idea 5): what happens after the form (the Bayo chat link was removed, client, 31 Dec 2026).
 * Rebalanced (client, 14 Dec 2026: "this can be more balanced and better"): the steps sit in a canvas panel as tall as
 * the form card; the visit details moved to a full-width strip under both (ContactVisit).
 * Call, WhatsApp and email sit in the hero (ContactTrio).
 */
export function ContactChannels() {
    return (<div className="flex h-full flex-col justify-between gap-8 rounded-[1.75rem] bg-canvas p-6 sm:p-8 lg:p-10">
      <div>
        <h3 className="text-[clamp(1.5rem,1.25rem+0.8vw,2rem)] leading-tight font-extrabold tracking-[-0.03em] text-char">{nextSteps.title}</h3>
        <ol className="mt-6 flex flex-col">
          {nextSteps.steps.map((st, i) => (<li key={st.title} className="relative flex gap-4 pb-7 last:pb-0">
              {/* the line joining the steps */}
              {i < nextSteps.steps.length - 1 ? <span aria-hidden className="absolute top-10 bottom-1 left-[1.1875rem] w-px bg-hair"/> : null}
              <span aria-hidden className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-char text-[0.9375rem] font-bold text-white tabular-nums">
                {i + 1}
              </span>
              <div className="min-w-0 pt-1.5">
                <p className="text-[1.0625rem] leading-tight font-bold tracking-[-0.015em] text-char">{st.title}</p>
                <p className="mt-1.5 max-w-[42ch] text-[0.9375rem] leading-relaxed text-smoke">{st.body}</p>
              </div>
            </li>))}
        </ol>
      </div>
    </div>);
}
/**
 * Under the steps and the form, full width (client, 14 Dec 2026, rebalance): the visit details that used to sit under
 * the steps, side by side: what and where, the head office card (opens Google Maps) and the six lab cities (to the map).
 * Same copy, address and links as before.
 */
export function ContactVisit() {
    const otherCities = labsSection.labs.filter((l) => !l.hq);
    return (<div className="grid gap-6 rounded-[1.75rem] border border-hair p-6 sm:p-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-10">
      <Group tile="bg-t-lilac" icon={<MapPin strokeWidth={1.9} animateOnView animateOnViewOnce/>} title={channels.visit.title} body={channels.visit.body}/>
      <a href={contactFacts.hq.map} target="_blank" rel="noopener" className="group block rounded-[1.25rem] bg-canvas p-5 transition-shadow duration-300 hover:shadow-v9">
        <span className="flex items-center gap-1.5 text-[0.9375rem] font-bold text-char">
          {contactFacts.hq.label}
          <ArrowUpRight aria-hidden strokeWidth={2.2} className="size-4 text-flame transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"/>
        </span>
        <address className="mt-1 text-[0.875rem] leading-relaxed text-smoke not-italic">{contactFacts.hq.address}</address>
        <span className="sr-only"> (opens Google Maps in a new tab)</span>
      </a>
      <div>
        <p className="text-[0.875rem] font-semibold text-smoke">Project Innovation Labs</p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {otherCities.map((l) => (<li key={l.id}>
              <a href="#labs" className="inline-flex min-h-9 items-center rounded-full border border-hair bg-white px-3.5 text-[0.8125rem] font-medium text-char transition-colors duration-200 hover:border-char">
                {l.city}
              </a>
            </li>))}
        </ul>
      </div>
    </div>);
}
