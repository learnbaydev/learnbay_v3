import { Inter_Tight } from "next/font/google";
import { ArrowRight, Award, BadgeCheck, BookOpen, Building2, Check, GraduationCap, MonitorPlay, Phone, Wallet, } from "@/v3/components/icons";
import { CounsellingButton } from "@/v3/components/site/counselling-provider";
import { PaymentMethods } from "@/v3/components/site/payment-methods";
import { WhatsAppGlyph } from "@/v3/components/site/floating-actions";
import { FormPhotoSplit } from "@/v3/components/v9/contact";
import { FaqTabs } from "@/v3/components/v9/faq";
import { areaInterest } from "@/v3/content/locations";
import { cn } from "@/v3/lib/utils";
import { Expandable } from "./expandable";
import { ProseBlock, RichText } from "./prose";
import { SpecialBlock, Stories } from "./location-page";
import { WhatsAppLink } from "./demo-form";
import { WoolfBadge, WoolfBlock } from "./woolf-embed";
// Woolf's Badge (hero, "verified") and Block (full-width section above the FAQ) are hidden for now
// (client, 14 Dec 2026: "need the pages without the badge and folds for now"). Set to true to bring both back unchanged.
const SHOW_WOOLF_EMBEDS = false;
import { WfTabs } from "./wf-tabs";
import { SkillJump } from "@/v3/components/site/skill-jump";
import { skillJumpFor } from "@/v3/content/skill-jump";
/**
 * The online MSc country pages (USA, Australia, Germany, and any future master's page), styled after Woolf's own
 * degree pages (client, 10 Dec 2026: "design Master pages UI more towards woolf's own design"): a dark degree
 * header with the key facts, a tab row, a grey summary card beside a narrow reading column, "\ label ---- /" rules
 * and an italic serif accent.
 *
 * Text: every word is the approved live copy (the page JSON), unchanged (client, 10 Dec 2026: Woolf's compliance
 * guide applies and "make sure to not go beyond what we have already done"). The facts in the header and the card are
 * lifted from that copy. Only markup changes: the section names become the H2s, so the copy's h2/h4 step down one.
 * Woolf's Badge sits beside the degree title and Woolf's Block has its own section above the FAQ, as the guide asks.
 */
const wf = Inter_Tight({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-wf", display: "swap" });
/** the section names are the H2s here, so the copy's own headings step down a level (no h2 -> h4 skips) */
function levelled(blocks) {
    let h3 = false;
    return blocks.map((b) => {
        if (b.k === "h2" || b.k === "h3") {
            h3 = true;
            return { k: "h3", t: b.t };
        }
        if (b.k === "h4")
            return h3 ? b : { k: "h3", t: b.t };
        return b;
    });
}
const words = (s) => s.blocks.reduce((n, b) => n + JSON.stringify(b).split(/\s+/).length, 0) + (s.modules?.length ?? 0) * 40;
/** the sample certificates, shown plainly (no scroll-in fade: it could stall and leave them faint), large and framed */
function Certificates({ sec }) {
    const list = sec.certs ?? [];
    return (<ul className={cn("loc-wide wf-certs", list.length === 3 && "wf-certs--3")}>
      {list.map((c) => (<li key={c.src}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.src} alt={c.alt || "Sample certificate"} width={c.width ?? 720} height={c.height ?? 510} loading="lazy" decoding="async"/>
        </li>))}
    </ul>);
}
/** the sample degree certificate from the page's own certificates (the Woolf one), for the header's right side */
const degreeCert = (d) => d.sections.flatMap((s) => s.certs ?? []).find((c) => /degree-woolf/.test(c.src)) ?? null;
/** "\ 01 ------------- /": Woolf's section rule */
function Rule({ n, light }) {
    return (<div aria-hidden className={cn("wf-rule", light && "wf-rule--light")}>
      <span>\{n ? ` ${n}` : ""}</span>
      <i />
      <span>/</span>
    </div>);
}
export function MastersProgramPage({ d }) {
    const preset = { program: areaInterest[d.area], programTitle: d.hero.h1 };
    const copy = JSON.stringify(d.sections);
    const ects = /90 ECTS credits at EQF level 7/.test(copy);
    const oneTime = /one-time/i.test(d.fee?.paymentHead ?? "");
    const degree = d.hero.h1.replace(/,\s*awarded by Woolf$/i, "");
    const [h1Lead, h1Accent] = d.hero.h1.split(/(?=awarded by Woolf)/);
    const sections = d.sections.filter((s) => s.id !== "FAQ" && (s.blocks.length || s.modules || s.projects || s.reviews || s.certs));
    const cert = degreeCert(d);
    const label = (s) => d.nav.find((n) => n.id === s.id)?.label ?? s.label;
    const tabs = [
        ...sections.map((s) => ({ id: s.id, label: label(s) })),
        ...(d.fee ? [{ id: "fees", label: "Fees" }] : []),
        ...(SHOW_WOOLF_EMBEDS ? [{ id: "woolf", label: "Woolf" }] : []),
        ...(d.faq.groups.length ? [{ id: "FAQ", label: "FAQ" }] : []),
    ];
    const facts = [
        { icon: MonitorPlay, text: "Online" },
        ...(ects ? [{ icon: BookOpen, text: "90 ECTS, EQF level 7" }] : []),
        { icon: GraduationCap, text: "MSc awarded by Woolf" },
        { icon: Award, text: "IBM project certificate" },
        ...(d.fee ? [{ icon: Wallet, text: `${d.fee.amount}${oneTime ? " one-time payment" : ""}` }] : []),
    ];
    return (<div className={cn("wf", wf.variable)}>
      {/* ---------------- Degree header (Woolf: dark band, breadcrumb, title, facts, apply) ---------------- */}
      <section id="hero" aria-labelledby="loc-title" className="wf-hero">
        <div className="wf-wrap grid gap-10 pt-[clamp(2rem,4vw,3.5rem)] pb-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-[minmax(0,1fr)_minmax(0,27rem)] lg:items-center lg:gap-16">
          <div className="min-w-0">
            {d.breadcrumb?.length ? (<nav aria-label="Breadcrumb">
                <ol className="wf-crumbs">
                  {d.breadcrumb.map((c, i, all) => (<li key={c.href}>
                      {i < all.length - 1 ? <a href={c.href}>{c.name}</a> : <span aria-current="page">{c.name}</span>}
                    </li>))}
                </ol>
              </nav>) : null}
            {d.hero.eyebrow ? <p className="wf-eyebrow mt-8">{d.hero.eyebrow}</p> : null}
            <h1 id="loc-title" className="wf-h1 mt-3">
              {h1Lead}
              {h1Accent ? <em className="wf-serif">{h1Accent}</em> : null}
            </h1>
            <p className="wf-hero-lede mt-5">
              <RichText r={d.hero.lede}/>
            </p>
            <ul className="wf-facts mt-7">
              {facts.map((f) => (<li key={f.text}>{f.text}</li>))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <CounsellingButton className="wf-btn wf-btn--light max-sm:w-full" {...preset}>
                Apply now
                <ArrowRight aria-hidden strokeWidth={2} className="size-4"/>
              </CounsellingButton>
              <CounsellingButton className="wf-btn wf-btn--outline max-sm:w-full" intent="brochure" {...preset}>
                Download Syllabus
              </CounsellingButton>
            </div>
          </div>
          {/* right side: the sample MSc certificate (the page's own image), then Woolf's Badge beside the degree title
            (guide, step 1; dark skin on the dark band) */}
          <div className="wf-hero-side">
            {cert ? (<figure className="wf-hero-cert">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={cert.src} alt="Sample of the MSc degree certificate awarded by Woolf" width={1312} height={928} fetchpriority="high" decoding="async"/>
              </figure>) : null}
            {SHOW_WOOLF_EMBEDS ? (<div className="wf-badge-slot">
                <WoolfBadge skin="dark"/>
              </div>) : null}
          </div>
        </div>
        {d.hero.highlights.length ? (<div className="wf-strip">
            <ul className="wf-wrap">
              {d.hero.highlights.map((h) => (<li key={h}>
                  <span aria-hidden>\</span>
                  {h}
                </li>))}
            </ul>
          </div>) : null}
      </section>

      {/* ---------------- Skill gap (moved up from the footer: client, 10 Dec 2026) ---------------- */}
      <section aria-label="Close the skill gap" className="wf-band overflow-hidden">
        <div className="wf-wrap py-10 sm:py-14">
          <SkillJump className="text-char" data={skillJumpFor("data-science-and-ai-masters-in-cs")}/>
        </div>
      </section>

      {/* ---------------- Tab row (Woolf: Overview / What you'll learn / ...), highlighted as you scroll ---------------- */}
      <WfTabs items={tabs}/>

      {/* ---------------- Summary card + reading column ---------------- */}
      <div className="wf-wrap grid gap-10 py-[clamp(2.5rem,5vw,4.5rem)] lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-[clamp(3rem,6vw,6rem)]">
        <aside aria-label="Degree summary">
          <div className="wf-card lg:sticky lg:top-[calc(var(--nav-h)+5rem)]">
            <p className="wf-card-title">{degree}</p>
            <ul className="mt-5 space-y-3">
              {facts.map((f) => (<li key={f.text} className="flex items-start gap-2.5 text-[0.9375rem] leading-snug">
                  <f.icon aria-hidden strokeWidth={1.8} className="mt-0.5 size-[1.05rem] shrink-0 text-[var(--wf-navy)]"/>
                  {f.text}
                </li>))}
              <li className="flex items-start gap-2.5 text-[0.9375rem] leading-snug">
                <Building2 aria-hidden strokeWidth={1.8} className="mt-0.5 size-[1.05rem] shrink-0 text-[var(--wf-navy)]"/>
                Learnbay Excelversity is a college of Woolf
              </li>
            </ul>
            <CounsellingButton className="wf-btn wf-btn--dark mt-7 w-full justify-center" {...preset}>
              Apply now
              <ArrowRight aria-hidden strokeWidth={2} className="size-4"/>
            </CounsellingButton>
          </div>
        </aside>

        <div className="min-w-0">
          {sections.map((sec, i) => {
            const body = (<div className="loc-prose wf-prose">
                {levelled(sec.blocks).map((b, j) => (<ProseBlock key={j} b={b} special={(sb) => (sb.k === "certs" ? <Certificates sec={sec}/> : <SpecialBlock sec={sec} b={sb} preset={preset}/>)}/>))}
              </div>);
            return (<section key={sec.id} id={sec.id} aria-labelledby={`${sec.id}-title`} className={cn("wf-sec", i > 0 && "mt-[clamp(3.5rem,6vw,5.5rem)]")}>
                <Rule n={String(i + 1).padStart(2, "0")}/>
                <h2 id={`${sec.id}-title`} className="wf-h2 mt-6">
                  {label(sec)}
                </h2>
                <div className="mt-6">{words(sec) > 900 ? <Expandable label={label(sec)}>{body}</Expandable> : body}</div>
              </section>);
        })}
        </div>
      </div>

      {/* ---------------- Fee & scholarship ---------------- */}
      {d.fee ? (<section id="fees" aria-labelledby="fee-title" className="wf-band">
          <div className="wf-wrap py-[clamp(3rem,6vw,5.5rem)]">
            <Rule />
            <p className="wf-eyebrow wf-eyebrow--ink mt-6">{d.fee.sub}</p>
            <h2 id="fee-title" className="wf-h2 mt-2">
              {d.fee.h2}
            </h2>
            <div className="mt-10 grid gap-4 lg:grid-cols-2">
              <div className="wf-panel">
                <p className="text-[0.9375rem] font-medium text-[var(--wf-soft)]">{d.fee.label}</p>
                <p className="wf-amount mt-2">{d.fee.amount}</p>
                {d.fee.paymentHead ? (<>
                    <p className="mt-6 text-[0.9375rem] font-medium">{d.fee.paymentHead}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {d.fee.paymentOptions.map((o) => (<li key={o} className="wf-chip">
                          <Check aria-hidden strokeWidth={2.4} className="size-4 text-[var(--wf-navy)]"/>
                          {o}
                        </li>))}
                    </ul>
                  </>) : null}
                <PaymentMethods className="mt-5" emi={false} india={false}/>
                <div className="mt-auto pt-8">
                  <CounsellingButton className="wf-btn wf-btn--dark" {...preset}>
                    Apply now
                    <ArrowRight aria-hidden strokeWidth={2} className="size-4"/>
                  </CounsellingButton>
                </div>
              </div>
              <div className="wf-panel">
                <BadgeCheck aria-hidden strokeWidth={1.6} className="size-8 text-[var(--wf-navy)]"/>
                <h3 className="wf-h3 mt-5">{d.fee.scholarship.title}</h3>
                {d.fee.scholarship.body ? <p className="mt-3 max-w-[46ch] leading-relaxed text-[var(--wf-soft)]">{d.fee.scholarship.body}</p> : null}
                {d.fee.scholarship.cta ? (<div className="mt-auto pt-8">
                    <CounsellingButton className="wf-btn wf-btn--outline-ink" {...preset}>
                      {d.fee.scholarship.cta}
                      <ArrowRight aria-hidden strokeWidth={2} className="size-4"/>
                    </CounsellingButton>
                  </div>) : null}
              </div>
            </div>
          </div>
        </section>) : null}

      {/* ---------------- Learner stories (the live block) ---------------- */}
      {d.stories ? <Stories d={d}/> : null}

      {/* ---------------- Woolf Block: its own full-width section above the FAQ (guide, step 2) ---------------- */}
      {SHOW_WOOLF_EMBEDS ? (<section id="woolf" aria-label="Learnbay Excelversity is a college of Woolf" className="wf-woolf">
          <div className="wf-wrap py-[clamp(3rem,6vw,5rem)]">
            <WoolfBlock />
          </div>
        </section>) : null}

      {/* ---------------- FAQ ---------------- */}
      {d.faq.groups.length ? (<section id="FAQ" aria-labelledby="faq-title">
          <div className="wf-wrap grid gap-10 py-[clamp(3rem,6vw,5.5rem)] lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
            <div>
              <div className="lg:sticky lg:top-[calc(var(--nav-h)+5rem)]">
                <Rule />
                <p className="wf-eyebrow wf-eyebrow--ink mt-6">{d.faq.h4 ?? "FAQs"}</p>
                <h2 id="faq-title" className="wf-h2 mt-2">
                  {d.nav.find((n) => n.id === "FAQ")?.label ?? "Frequently Asked Questions"}
                </h2>
                {d.faq.sub ? <p className="mt-3 text-[var(--wf-soft)]">{d.faq.sub}</p> : null}
              </div>
            </div>
            <FaqTabs groups={d.faq.groups} idPrefix="lfaq"/>
          </div>
        </section>) : null}

      {/* ---------------- Contact (Woolf: dark closing band) ---------------- */}
      <section id="contact" aria-labelledby="support-title" className="wf-hero">
        <div className="wf-wrap py-[clamp(3rem,6vw,5rem)]">
          <Rule light/>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
            <div className="max-w-[40rem]">
              {d.support?.tag ? <p className="wf-eyebrow">{d.support.tag}</p> : null}
              <h2 id="support-title" className="wf-h2 mt-2 text-white">
                {d.support?.top ?? "Got more questions?"}
              </h2>
              {d.support?.title ? <p className="mt-3 text-xl font-medium">{d.support.title}</p> : null}
              {d.support?.body ? <p className="mt-2 text-white/75">{d.support.body}</p> : null}
            </div>
            <div className="flex flex-wrap gap-3">
              {(d.support?.links ?? []).map((l) => l.href?.startsWith("tel:") ? (<a key={l.label} href={l.href} className="wf-btn wf-btn--outline tabular-nums max-sm:w-full">
                    <Phone aria-hidden strokeWidth={2} className="size-4"/>
                    {l.label}
                  </a>) : l.href ? (<WhatsAppLink key={l.label} href={l.href} className="wf-btn wf-btn--light max-sm:w-full">
                    <WhatsAppGlyph className="size-[1.125rem] text-[#25D366]"/>
                    {l.label}
                    <span className="visually-hidden"> on WhatsApp (opens in a new tab)</span>
                  </WhatsAppLink>) : null)}
            </div>
          </div>
        </div>
      </section>
      <section aria-label="Talk to a counsellor" className="wf-band">
        <div className="wf-wrap py-[clamp(3rem,6vw,5rem)]">
          <FormPhotoSplit program={preset.program} source={`location:${d.path}`}/>
        </div>
      </section>
    </div>);
}
