// Private copy for the FDE Career Transition page (22 Dec 2026), from src/components/location/skill-gap-cta.tsx: this branch's own copy serves its other pages unchanged.
"use client";
import { useEffect, useRef, useState } from "react";
import { Download, X } from "@/v3/components/icons";
import { DemoForm, SKILL_GAP_EVENT } from "@/v3/components/location/demo-form";
/**
 * A polaroid in the alumni strip with an empty photo frame: "This could be you". Its button opens the
 * skill-gap form in a dialog; once the lead is accepted the visitor goes on to SkillsNxt.
 * `copy`: the marquee's duplicate (not focusable, no dialog of its own).
 */
export function SkillGapPolaroid({ cta, tilt, copy }) {
    const [open, setOpen] = useState(false);
    return (<li className="v9-pol relative shrink-0 pt-4" style={{ "--tilt": `${tilt}deg` }} aria-hidden={copy || undefined}>
      <span aria-hidden className="absolute top-0 left-1/2 z-10 h-6 w-3.5 -translate-x-1/2 rounded-[0.25rem] bg-char shadow-[0_2px_4px_rgb(17_17_20/0.3)] after:absolute after:top-1 after:left-1/2 after:size-1.5 after:-translate-x-1/2 after:rounded-full after:bg-white/40"/>
      <div className="v9-pol-sway">
        <div className="block w-[12.5rem] rounded-[1rem] bg-white p-2.5 pb-3 shadow-[0_14px_30px_-14px_rgb(17_17_20/0.35),0_1px_2px_rgb(17_17_20/0.08)] ring-2 ring-sapphire/25 sm:w-[13.75rem]">
          {/* image placeholder: a blank profile silhouette waiting for the visitor's photo */}
          <span aria-hidden className="relative block aspect-[1/0.95] overflow-hidden rounded-[0.625rem] bg-[#7b7d7c]">
            <svg viewBox="0 0 260 247" preserveAspectRatio="xMidYMax slice" className="size-full">
              <circle cx="130" cy="104" r="49" fill="#fafafa"/>
              <ellipse cx="130" cy="262" rx="106" ry="100" fill="#fafafa"/>
            </svg>
          </span>
          <span className="mt-3 block px-1 text-[0.9375rem] leading-tight font-bold tracking-[-0.015em] text-char">{cta.title}</span>
          <span className="mt-1 block px-1 text-[0.8125rem] leading-snug text-smoke">{cta.caption}</span>
          <button type="button" tabIndex={copy ? -1 : undefined} onClick={() => setOpen(true)} aria-haspopup="dialog" className={`mt-3 inline-flex min-h-10 w-full items-center justify-center rounded-full bg-char font-semibold text-white transition-colors hover:bg-sapphire ${cta.oneLine ? "px-1 text-[0.8125rem] whitespace-nowrap md:text-[0.75rem]" : "px-3 text-[0.8125rem]"}`}>
            {cta.button}
          </button>
        </div>
      </div>
      {open ? <LeadDialog form={cta.form} redirect={cta.redirect} onClose={() => setOpen(false)}/> : null}
    </li>);
}
/** A button that opens a lead form in a popup (e.g. "Book a Free Demo Class" beside the syllabus download). */
export function DemoDialogButton({ label, form, className, children }) {
    const [open, setOpen] = useState(false);
    return (<>
      <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" className={className}>
        {label}
        {children}
      </button>
      {open ? <LeadDialog form={form} onClose={() => setOpen(false)}/> : null}
    </>);
}
/**
 * One skill-gap popup for the page: every "Check Your AI Skill Gap" link (batches card, closing band,
 * phone sticky bar) opens it instead of scrolling back to the hero form. The form sends the visitor
 * on to its own `redirect` (SkillsNxt) once the lead is accepted.
 */
export function SkillGapPopupHost({ form }) {
    const [open, setOpen] = useState(false);
    const [run, setRun] = useState(0);
    useEffect(() => {
        const w = window;
        w.__lbSkillGap = true;
        const show = () => {
            setRun((n) => n + 1); // a fresh dialog per request
            setOpen(true);
        };
        window.addEventListener(SKILL_GAP_EVENT, show);
        return () => {
            w.__lbSkillGap = false;
            window.removeEventListener(SKILL_GAP_EVENT, show);
        };
    }, []);
    return open ? <LeadDialog key={run} form={form} onClose={() => setOpen(false)}/> : null;
}
/** opens the page's demo popup (listened for by DemoPopupHost); the phone/tablet sticky bar sends it */
export const DEMO_EVENT = "lb:demo";
/** One "Book a Demo Session" popup for the page, with the hero's demo form (opened by DEMO_EVENT). */
export function DemoPopupHost({ form }) {
    const [open, setOpen] = useState(false);
    const [run, setRun] = useState(0);
    useEffect(() => {
        const show = () => {
            setRun((n) => n + 1);
            setOpen(true);
        };
        window.addEventListener(DEMO_EVENT, show);
        return () => window.removeEventListener(DEMO_EVENT, show);
    }, []);
    return open ? <LeadDialog key={run} form={form} onClose={() => setOpen(false)}/> : null;
}
/** A lead form in a modal dialog; on success the visitor goes to `redirect` (when given). */
export function LeadDialog({ form, redirect, onClose }) {
    const ref = useRef(null);
    useEffect(() => {
        const d = ref.current;
        if (!d)
            return;
        if (!d.open)
            d.showModal();
        // "cancel" (Escape) and "close" both end it. The browser fires "close" a moment later, so the
        // X and backdrop below also call onClose directly: a quick reopen can never be swallowed.
        const close = () => onClose();
        d.addEventListener("close", close);
        d.addEventListener("cancel", close);
        return () => {
            d.removeEventListener("close", close);
            d.removeEventListener("cancel", close);
        };
    }, [onClose]);
    const shut = () => {
        ref.current?.close(); // returns focus to the button that opened it
        onClose();
    };
    return (<dialog ref={ref} aria-label={form.title ?? form.submit} onClick={(e) => {
            if (e.target === ref.current)
                shut(); // click on the backdrop
        }} className="m-auto w-[min(32rem,calc(100vw-2rem))] rounded-[1.5rem] bg-white p-0 shadow-[0_30px_80px_-20px_rgb(17_17_20/0.45)] backdrop:bg-char/55 backdrop:backdrop-blur-sm">
      <div className="relative p-5 sm:p-7">
        <button type="button" onClick={shut} className="absolute top-3 right-3 inline-flex size-10 items-center justify-center rounded-full text-char hover:bg-canvas" aria-label="Close">
          <X aria-hidden strokeWidth={2} className="size-5"/>
        </button>
        <DemoForm f={form} note={[]} source={`location:${form.formLocation}`} redirectTo={redirect}/>
      </div>
    </dialog>);
}
/** A chip label's short name for the ebook button: the part before the first comma or "&" ("Energy, Oil and Gas" gives "Energy", "Supply Chain, E-Commerce & Retail" gives "Supply Chain"), with set short forms ("Project Management" gives "PM"). */
const SHORT = { "Project Management": "PM" };
const shortName = (label) => SHORT[label.trim()] ?? label.split(/\s*[,&/]\s*/)[0].trim();
/**
 * Domain-elective chips that open a short form; once the lead is accepted the visitor gets that
 * domain's brochure PDF. A chip without a brochure still collects the lead (a counsellor follows up).
 */
export function GatedChips({ items, gate }) {
    const [active, setActive] = useState(null);
    return (<>
      <ul className="loc-chips">
        {items.map((it) => (<li key={it.label}>
            <button type="button" className="loc-chip-btn" aria-haspopup="dialog" onClick={() => setActive(it)}>
              {it.label}
              <span aria-hidden className="loc-chip-dl">
                <Download strokeWidth={2.2} className="size-[0.9375rem]"/>
              </span>
              <span className="visually-hidden"> brochure</span>
            </button>
          </li>))}
      </ul>
      {active ? (<LeadDialog form={{
                ...gate,
                title: `Get the ${active.label} ebook`,
                submit: `AI for ${shortName(active.label)} Ebook`,
                intent: `domain-brochure:${active.label}`,
                done: active.href
                    ? { title: "Opening your ebook", body: "A counsellor will also call {phone} on WhatsApp to help you pick your domain." }
                    : { title: "Request received", body: "A counsellor will call {phone} on WhatsApp to share the ebook and walk you through this elective." },
            }} redirect={active.href ?? undefined} onClose={() => setActive(null)}/>) : null}
    </>);
}
