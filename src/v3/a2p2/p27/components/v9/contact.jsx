import { asset } from "@/v3/a2p2/lib/asset";
import { AnimateIcon } from "@/v3/vendor/animate-ui/icons";
import { Mail as MailIcon } from "@/v3/components/animate-ui/icons/mail";
import { Phone as PhoneIcon } from "@/v3/components/animate-ui/icons/phone";
import { Headset, MapPin } from "@/v3/a2p2/components/icons";
import { CounsellingForm } from "@/v3/a2p2/components/v9/counselling-form";
import { contact, contactSection, footer } from "@/v3/a2p2/content/home";
import { faq } from "@/v3/a2p2/content/figma-home";
/**
 * Reference 33 split: the counselling form on white (left) and a large photo panel with notched
 * corners (right), a glass chip, the italic serif line and two glass info chips. The photo is the
 * AI-generated counsellor stand-in (images/generated/MANIFEST.md): labelled "Learnbay counsellor" only.
 */
export function FormPhotoSplit({ program, title, lead, headingLevel = "h3", source, own }) {
    return (<div className="grid gap-3 rounded-[2rem] bg-white p-3 shadow-[var(--shadow-v9)] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)]">
      <div className="px-3 py-6 sm:px-8 sm:py-10 lg:px-10">
        {own ?? <CounsellingForm defaultProgram={program} title={title} lead={lead} headingLevel={headingLevel} source={source} className="mx-auto max-w-[27.5rem]"/>}
      </div>
      <figure className="v9-notch relative isolate min-h-[27.5rem] max-lg:order-first max-lg:min-h-[22rem] max-sm:min-h-[29rem]">
        {/* Only the photo is clipped to the rounded box. The white notches sit on top, unclipped and 2px past
            the edge, so the photo's soft edge is fully covered (clipping both left a grey hairline). */}
        <div className="absolute inset-0 -z-10 overflow-hidden rounded-[inherit]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={asset("/images/generated/counsellor-pro-w960.webp")} srcSet={asset("/images/generated/counsellor-pro-w640.webp 640w, /images/generated/counsellor-pro-w960.webp 960w")} sizes="(min-width: 1024px) 600px, 100vw" alt="A Learnbay counsellor on a video call" width={960} height={1200} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover object-[62%_20%]"/>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(17_17_20/0.78)_0%,rgb(17_17_20/0.3)_42%,transparent_65%)]"/>
        </div>
        <span aria-hidden className="v9-notch-cut v9-notch-cut--tl"/>
        <span aria-hidden className="v9-notch-cut v9-notch-cut--br"/>
        {/* top right: the counsellor "calling you back" card (pulsing phone, live voice bars) */}
        <p className="v9-glass absolute top-5 right-5 inline-flex items-center gap-3 rounded-[1rem] bg-char/35! py-2 pr-3.5 pl-2 text-[0.8125rem] leading-tight">
          <span aria-hidden className="relative inline-flex size-9 items-center justify-center rounded-full bg-[#16a34a] text-white">
            <span className="v9-ring-pulse absolute inset-0 rounded-full bg-[#16a34a]"/>
            <Headset strokeWidth={2} className="relative size-4"/>
          </span>
          <span>
            <span className="block font-semibold">Learnbay counsellor</span>
            <span className="mt-0.5 flex items-center gap-1.5 text-[0.75rem] text-white/75">
              Calling you back
              <span aria-hidden className="flex h-3 items-end gap-[2px]">
                {[0, 1, 2, 3, 4].map((k) => (<span key={k} className="v9-voice w-[2px] rounded-full bg-[#4ade80]" style={{ animationDelay: `${k * 0.12}s` }}/>))}
              </span>
            </span>
          </span>
        </p>
        <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-8">
          <p className="max-w-[17ch] text-[clamp(1.625rem,1.2rem+1.5vw,2.5rem)] leading-[1.08] font-extrabold tracking-[-0.035em] text-balance text-white">
            Talk to a counsellor in{" "}
            <span className="relative inline-block text-t-yellow">
              under 5 minutes.
              {/* hand-drawn underline that draws itself */}
              <svg aria-hidden viewBox="0 0 200 14" preserveAspectRatio="none" className="absolute -bottom-2 left-0 h-3 w-full overflow-visible">
                <path className="v9-underline" pathLength={1} d="M2 9 C 40 3, 90 3, 130 7 S 185 11, 198 5" fill="none" stroke="#ffcc3d" strokeWidth="3.5" strokeLinecap="round"/>
              </svg>
            </span>
          </p>
          {(() => {
            const [fast, weekend] = faq.card.meta.split(" · ");
            return (<ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {/* response time: a stopwatch ring sweeping round to 5 minutes */}
                <li className="v9-glass flex items-center gap-3 rounded-[1rem] p-2.5 pr-3.5">
                  <span aria-hidden className="relative inline-flex size-12 shrink-0 items-center justify-center">
                    <svg viewBox="0 0 48 48" className="absolute inset-0 size-full -rotate-90">
                      <circle cx="24" cy="24" r="20" fill="none" stroke="rgb(255 255 255 / 0.18)" strokeWidth="4"/>
                      <circle className="v9-timer" cx="24" cy="24" r="20" fill="none" stroke="#ffcc3d" strokeWidth="4" strokeLinecap="round" pathLength={1}/>
                    </svg>
                    <span className="text-[0.75rem] leading-none font-extrabold">
                      5<span className="text-[0.5625rem] font-semibold">m</span>
                    </span>
                  </span>
                  <span className="text-[0.8125rem] leading-snug font-semibold">{fast}</span>
                </li>
                {/* weekend slots: a mini week with Saturday and Sunday lit */}
                <li className="v9-glass flex items-center gap-3 rounded-[1rem] p-2.5 pr-3.5">
                  <span aria-hidden className="flex shrink-0 gap-[3px]">
                    {["M", "T", "W", "T", "F", "S", "S"].map((d, k) => (<span key={k} className={k > 4 ? "v9-day-lit inline-flex h-7 w-[1.125rem] items-center justify-center rounded-md bg-t-yellow text-[0.625rem] font-extrabold text-char" : "inline-flex h-7 w-[1.125rem] items-center justify-center rounded-md bg-white/12 text-[0.625rem] font-bold text-white/55"} style={k > 4 ? { animationDelay: `${(k - 5) * 0.25}s` } : undefined}>
                        {d}
                      </span>))}
                  </span>
                  <span className="text-[0.8125rem] leading-snug font-semibold">{weekend}</span>
                </li>
              </ul>);
        })()}
        </figcaption>
      </figure>
    </div>);
}
/** Contact (Snappy, Weprog, ref 33): a pale-blue band, the heading, phone and email, three info columns, then the split form. */
/** `form`: the split form's own title, lead, heading level and lead source for a page (Applied AI V3, 14 Dec 2026: V1's
 *  "Talk to our team directly" form); left out, the form keeps its defaults */
export function Contact({ program, form, own }) {
    return (<section id="contact" aria-labelledby="contact-title" className="v9-panel scroll-mt-24 bg-pale-blue!">
      <div className="v9-wrap v9-pad">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-end">
          <div>
            <p className="v9-tag bg-white!">{contactSection.lead}</p>
            <h2 id="contact-title" className="v9-h2 mt-4">
              {contactSection.h2}
            </h2>
            <p className="v9-lede mt-4">{contactSection.body}.</p>
            <div className="mt-6 flex flex-col gap-1 text-lg font-semibold">
              <AnimateIcon animateOnHover asChild>
    <a href={`mailto:${contact.email}`} className="inline-flex min-h-10 items-center gap-2.5 hover:text-sapphire">
                <MailIcon aria-hidden size={20} strokeWidth={2} className="text-sapphire"/>
                {contact.email}
              </a>
    </AnimateIcon>
              <AnimateIcon animateOnHover asChild>
    <a href={contact.phoneHref} className="inline-flex min-h-10 items-center gap-2.5 tabular-nums hover:text-sapphire">
                <PhoneIcon aria-hidden size={20} strokeWidth={2} className="text-sapphire"/>
                {contact.phoneDisplay}
              </a>
    </AnimateIcon>
            </div>
          </div>
          <ul className="grid gap-6 sm:grid-cols-3">
            <li>
              <h3 className="font-bold">Call or WhatsApp</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-smoke">
                Speak to an academic counsellor on{" "}
                <a href={contact.whatsapp} target="_blank" rel="nofollow noopener" className="font-semibold text-char underline underline-offset-2">
                  WhatsApp
                </a>{" "}
                or by phone.
              </p>
            </li>
            <li>
              <h3 className="font-bold">Visit a lab</h3>
              <p className="mt-1.5 text-[0.9375rem] leading-relaxed text-smoke">Project Innovation Labs in {footer.labs.items.length} cities, head office in BTM Layout, Bengaluru.</p>
            </li>
            <li>
              <h3 className="flex items-center gap-1.5 font-bold">
                <MapPin aria-hidden strokeWidth={2} className="size-4"/>
                Find us
              </h3>
              <a href={footer.hq.map} target="_blank" rel="nofollow noopener" className="mt-1.5 block text-[0.9375rem] leading-relaxed text-smoke hover:text-char">
                {footer.hq.address}
                <span className="visually-hidden"> (opens map in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>
        <div className="mt-12">
          <FormPhotoSplit program={program} {...form} own={own}/>
        </div>
      </div>
    </section>);
}
