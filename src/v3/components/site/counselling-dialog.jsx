"use client";

import { useRouter } from "next/router";
import { V3_PORTAL_ID } from "@/v3/lib/portal";
import { ASSET } from "@/v3/lib/asset";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { usePathname } from "next/navigation";
import { Star, X } from "@/v3/components/icons";
import { CounsellingForm } from "@/v3/components/v9/counselling-form";
import { contactSection, ratings } from "@/v3/content/home";
import { heroV2 } from "@/v3/content/figma-home";
import { BROCHURES } from "@/v3/content/brochures";
import { NO_IBM_PAGES } from "@/v3/content/no-ibm-pages";

/** Real figures only: learners from the home stats, ratings from the live "Courses Top Rated in" block. */
const RATED = ratings.items.filter((r) => /^\d/.test(r.value));
// the panel's photos (AI-generated, see public/images/generated/MANIFEST.md): a café form-filling
// shot for counselling, a printed brochure on a desk for syllabus downloads; the blue is the fallback
const ILLUS_BLUE = "#1a53dd";
/** the five role-based Cloud & DevOps pages say 40,000+, as their 2027 brochures and the Cloud masters page do (client,
    22 Dec 2026: "Make it consistent to 40K"); the rest of the site keeps 35,000+ */
// and their five career-switch guides, which say 40,000+ in the text (22 Dec 2026)
const FORTY_K = /^\/(?:cloud-and-devops\/cloud-computing-and-devops-for-(network-professionals|qa-and-software-test-engineers|database-administrators|system-administrators|it-support-and-it-operations)(-v2)?|blogs\/(network-engineer-to-cloud-engineer|qa-to-devops-engineer|dba-to-cloud-engineer|sysadmin-to-devops-engineer|it-support-to-cloud-engineer))\/?$/;
/**
 * learnbay_v3: the lb3-dlg-* classes are hooks for the phone layout in scripts/v3/scope-css.js (the popup fits one
 * phone screen: a slim trust strip, a tighter form). Desktop is unchanged.
 *
 * The counselling dialog (also the 5-second auto popup). Two panels: a bold line illustration on blue
 * (client reference) carrying light trust touches, and the form (unchanged). Trust content is real:
 * learners, the rating, the certification & industry partners.
 * Loaded on demand (next/dynamic) the first time it opens, so Base UI stays out of the initial bundle.
 */
export default function CounsellingDialog({ isOpen, setOpen, opts, version, }) {
    const fortyK = FORTY_K.test(usePathname() ?? "");
    const brochure = opts.intent === "brochure";
    const emi = opts.intent === "emi";
    // the pages that name no IBM show the other four marks, in one row of four
    const path = useRouter().asPath.split(/[?#]/)[0].replace(/\/$/, "");
    const noIbm = NO_IBM_PAGES.has(path);
    const partners = noIbm ? heroV2.partners.filter((p) => p.alt !== "IBM") : heroV2.partners;
    // the page's PDF, downloaded when the brochure form is sent
    const pdf = brochure ? BROCHURES[path] : undefined;
    return (<DialogPrimitive.Root open={isOpen} onOpenChange={setOpen}>
      {/* learnbay_v3: portal into the page's scoped root (styles + stacking above the fixed Navbar) */}
      <DialogPrimitive.Portal container={typeof document !== "undefined" ? document.getElementById(V3_PORTAL_ID) : undefined}>
        <DialogPrimitive.Backdrop className="fixed inset-0 z-[400] bg-scrim backdrop-blur-[2px] transition-opacity duration-300 ease-brand data-[ending-style]:opacity-0 data-[starting-style]:opacity-0"/>
        <DialogPrimitive.Popup className="v9 fixed top-1/2 left-1/2 z-[400] grid max-h-[calc(100dvh-24px)] w-[calc(100%-1.5rem)] max-w-[31.25rem] -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-[1.75rem] bg-white! text-char shadow-[0_40px_90px_-30px_rgb(17_17_20/0.55)] transition-[opacity,transform] duration-300 ease-brand data-[ending-style]:scale-[0.97] data-[ending-style]:opacity-0 data-[starting-style]:scale-[0.97] data-[starting-style]:opacity-0 md:max-w-[60rem] md:grid-cols-[minmax(0,0.92fr)_minmax(0,1fr)] md:overflow-hidden">
          {/* ---------- trust panel: a bold line illustration on blue (client reference), with two trust touches ---------- */}
          <aside aria-label="Why learners trust Learnbay" className="lb3-dlg-aside relative isolate flex flex-col overflow-hidden px-5 pt-5 pb-5 text-white sm:px-7 md:min-h-[36rem] md:px-8 md:pt-9 md:pb-8" style={{ backgroundColor: ILLUS_BLUE }}>
            {brochure ? (
        // syllabus downloads: a photoreal printed brochure on a desk (AI-generated, see MANIFEST),
        // with a deep-blue wash at the top for the white text and a light one at the foot
        <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${ASSET}/images/generated/brochure-desk-960.webp`} srcSet={`${ASSET}/images/generated/brochure-desk-600.webp 600w, ${ASSET}/images/generated/brochure-desk-960.webp 960w`} sizes="(min-width: 768px) 28rem, 100vw" alt="A printed Learnbay course brochure on a desk" width={960} height={1280} decoding="async" className="absolute inset-0 -z-20 size-full object-cover object-[center_70%]"/>
                <span aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(10_28_92/0.92)_0%,rgb(10_28_92/0.72)_30%,rgb(10_28_92/0.12)_58%,rgb(10_28_92/0)_74%,rgb(10_28_92/0.35)_100%)]"/>
              </>) : emi ? (
        // EMI / admissions: the professional admissions counsellor (AI-generated stand-in, see MANIFEST;
        // never named), with an angled wash that keeps the top-left dark for the text and her face clear
        <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${ASSET}/images/generated/counsellor-pro-w960.webp`} srcSet={`${ASSET}/images/generated/counsellor-pro-w640.webp 640w, ${ASSET}/images/generated/counsellor-pro-w960.webp 960w`} sizes="(min-width: 768px) 28rem, 100vw" alt="A Learnbay admissions counsellor" width={960} height={1200} decoding="async" className="absolute inset-0 -z-20 size-full object-cover object-[68%_center]"/>
                <span aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(155deg,rgb(10_28_92/0.92)_0%,rgb(10_28_92/0.62)_30%,rgb(10_28_92/0.05)_55%,rgb(10_28_92/0)_70%),linear-gradient(0deg,rgb(10_28_92/0.55)_0%,rgb(10_28_92/0)_30%)]"/>
              </>) : (
        // counselling / callback: an ultra-realistic photo of a professional filling a course form at a café
        // (AI-generated, see MANIFEST), with the same deep-blue wash for the white text
        <>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${ASSET}/images/generated/cafe-apply-960.webp`} srcSet={`${ASSET}/images/generated/cafe-apply-600.webp 600w, ${ASSET}/images/generated/cafe-apply-960.webp 960w`} sizes="(min-width: 768px) 28rem, 100vw" alt="A working professional filling in a course form at a café" width={960} height={1280} decoding="async" className="absolute inset-0 -z-20 size-full object-cover object-[center_62%]"/>
                <span aria-hidden className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgb(10_28_92/0.92)_0%,rgb(10_28_92/0.7)_30%,rgb(10_28_92/0.1)_58%,rgb(10_28_92/0)_74%,rgb(10_28_92/0.35)_100%)]"/>
              </>)}
            <p className="inline-flex items-center gap-2 self-start rounded-full bg-white/15 px-3 py-1.5 text-[0.75rem] font-semibold text-white ring-1 ring-white/25 backdrop-blur">
              <span className="size-1.5 animate-pulse rounded-full bg-[#4ade80]"/>
              {fortyK ? "40,000+ professionals upskilled since 2015" : "35,000+ learners upskilled since 2015"}
            </p>
            <p className="mt-4 max-w-[13ch] text-[1.625rem] leading-[1.1] font-extrabold tracking-[-0.03em] max-md:hidden">
              Launch your career with <span className="text-t-yellow">certified skills</span>
            </p>
            <p className="lb3-dlg-rating mt-3 max-w-[15rem] text-[0.8125rem] leading-snug text-white/85 max-md:max-w-none">
              <Star aria-hidden strokeWidth={0} className="mr-1 inline size-4 -translate-y-px fill-[#f5a623]"/>
              {/* each platform with its own score (Course Report is 4.5, not the others' 4.7) */}
              Rated{" "}
              {RATED.map((r, i) => (<span key={r.platform}>
                  {i ? ", " : null}
                  <span className="font-bold text-white">{r.value}</span> on {r.platform}
                </span>))}
            </p>

            {/* partners: one clean white bar at the foot */}
            <div className="mt-4 md:mt-auto">
              <div className="lb3-dlg-partners rounded-[1rem] bg-white px-3.5 pt-2.5 pb-3.5 shadow-[0_0.75rem_1.5rem_-0.75rem_rgb(8_20_70/0.55)]">
              <p className="lb3-dlg-plabel text-center text-[0.6875rem] font-semibold tracking-[0.08em] text-smoke uppercase">{heroV2.partnersLabel}</p>
              <ul className="lb3-dlg-plist mt-2.5 grid grid-cols-5 items-center justify-items-center gap-3 max-sm:grid-cols-3 max-sm:gap-y-3.5" style={noIbm ? { gridTemplateColumns: `repeat(${partners.length}, minmax(0, 1fr))` } : undefined}>
                {partners.map((p) => (<li key={p.alt} className="flex min-w-0 justify-center">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={p.src} alt={p.alt} width={p.width} height={p.height} decoding="async" className="h-auto max-w-full object-contain" style={{ maxHeight: Math.round(p.h * 0.62) }}/>
                  </li>))}
              </ul>
              </div>
            </div>
          </aside>

          {/* ---------- form ---------- */}
          <div className="lb3-dlg-form relative p-6 sm:p-8 md:overflow-y-auto">
            <DialogPrimitive.Title className="visually-hidden">{brochure ? "Download Syllabus" : emi ? "Speak with Admissions Team" : contactSection.formTitle}</DialogPrimitive.Title>
            <DialogPrimitive.Description className="lb3-dlg-desc mb-5 pr-10 text-sm text-smoke">
              {pdf ? "Share your details and the syllabus downloads right away." : brochure && opts.programTitle ? `Share your details and a counsellor will send the ${opts.programTitle} syllabus.` : emi ? "Share your details and our admissions team will walk you through the EMI plans." : contactSection.body}
            </DialogPrimitive.Description>
            <CounsellingForm key={version} defaultProgram={opts.program} title={brochure ? "Download Syllabus" : emi ? "Speak with Admissions Team" : contactSection.formTitle} submitLabel={brochure ? "Download Syllabus" : emi ? "My EMI Options" : undefined} contactOnly={emi} headingLevel="h2" source={brochure ? "brochure" : emi ? "emi" : "dialog"} download={pdf}/>
          </div>

          <DialogPrimitive.Close className="lb3-dlg-close absolute top-3 right-3 z-10 inline-flex size-11 items-center justify-center rounded-full text-smoke transition-colors duration-200 hover:bg-canvas hover:text-char max-md:bg-white/90 max-md:shadow-[var(--shadow-v9-chip)]" aria-label="Close">
            <X aria-hidden strokeWidth={1.5} className="size-5"/>
          </DialogPrimitive.Close>
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>);
}
