"use client";
import { submitLead } from "@/v3/lib/lead";
import { useId, useRef, useState } from "react";
import { CircleAlert, CircleCheck, Download, LoaderCircle, MapPin } from "@/v3/a2p2/components/icons";
import { contact } from "@/v3/a2p2/content/home";
import { CountryCode } from "@/v3/components/site/country-code";
import { SkillGapMeter } from "@/v3/components/location/skill-gap-meter";
import { countryByIso, DEFAULT_ISO, normalisePhone, phoneError } from "@/v3/lib/countries";
import { track } from "@/v3/lib/track";
import { cn } from "@/v3/lib/utils";
// learnbay_v3: posts to the page's existing getform inbox (lib/lead.js)
const LEAD_ENDPOINT = "getform";
export const DEMO_ID = "book-demo";
export const VISIT_ID = "visit-btm";
/** opens the page's skill-gap popup (listened for by SkillGapPopupHost) */
export const SKILL_GAP_EVENT = "lb:skill-gap";
/** Scroll to a form on the page (the hero form by default) and put the cursor in its first field. */
export function jumpToDemo(target = DEMO_ID) {
    // pages with a skill-gap popup (SkillGapPopupHost) open it instead of scrolling back to the hero
    if (target === DEMO_ID && window.__lbSkillGap) {
        window.dispatchEvent(new CustomEvent(SKILL_GAP_EVENT));
        return true;
    }
    const box = document.getElementById(target);
    if (!box)
        return false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
    box.querySelector("input")?.focus({ preventScroll: true });
    return true;
}
/** A link to the demo form that also focuses it (works without JS as a plain #anchor). */
export function DemoLink({ children, className, target = DEMO_ID }) {
    return (<a href={`#${target}`} className={className} onClick={(e) => {
            if (jumpToDemo(target))
                e.preventDefault();
        }}>
      {children}
    </a>);
}
/**
 * Lead form for a city page, used inline and in popups: name, email, WhatsApp number, years of
 * experience and an Online / Offline training-mode toggle. Fires GA4 `generate_lead` with the
 * form's location once a lead is accepted, then sends the visitor on (`redirectTo`, else the form's
 * own `redirect`). Until the lead endpoint is configured it says plainly that nothing was sent.
 * `row` (FDE V4 skill check, client 9 Dec 2026: "remove the button and put an inline form there"): from 1024px the four
 * fields sit in one row with the button and the terms line under them, left aligned; no skill-gap meter. Off: unchanged.
 * `noMeter`: a skill-gap form without its gauge (FDE V4 skill check, the form beside its own copy, 9 Dec 2026).
 */
export function DemoForm({ f, note, source, className, redirectTo, headingLevel: H = "h3", row, noMeter }) {
    const hasExp = f.experience.length > 0;
    const hasMode = !f.noMode;
    const next = redirectTo ?? f.redirect;
    const where = f.offlineWhere ?? "Bangalore";
    const uid = useId();
    const id = (k) => `${uid}-${k}`;
    const [status, setStatus] = useState("idle");
    const [errors, setErrors] = useState({});
    const [phone, setPhone] = useState("");
    const [iso, setIso] = useState(DEFAULT_ISO);
    const dial = countryByIso(iso)[2];
    const [mode, setMode] = useState(f.modeDefault ?? "online");
    const form = useRef(null);
    const busy = status === "submitting";
    const brochure = /brochure/.test(f.intent);
    const validate = (fd) => {
        const e = {};
        if (String(fd.get("name") ?? "").trim().length < 2)
            e.name = "Enter your full name.";
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(fd.get("email") ?? "").trim()))
            e.email = "Enter a valid email address.";
        const pe = phoneError(String(fd.get("phone") ?? ""), iso);
        if (pe)
            e.phone = pe;
        if (hasExp && !fd.get("experience"))
            e.experience = "Choose your years of experience.";
        return e;
    };
    const onSubmit = async (ev) => {
        ev.preventDefault();
        const fd = new FormData(ev.currentTarget);
        const e = validate(fd);
        setErrors(e);
        const first = Object.keys(e)[0];
        if (first) {
            form.current?.querySelector(`[name="${first}"]`)?.focus();
            return;
        }
        if (!LEAD_ENDPOINT) {
            setStatus("unconnected");
            return;
        }
        setStatus("submitting");
        try {
            const res = await submitLead({
                    name: String(fd.get("name")).trim(),
                    email: String(fd.get("email")).trim(),
                    phone: `+${dial}${fd.get("phone")}`,
                    country: iso,
                    ...(hasExp ? { experience: fd.get("experience") } : {}),
                    ...(hasMode ? { mode: mode === "online" ? "Online" : `Offline (${where})` } : {}),
                    program: f.program,
                    intent: f.intent,
                    source,
                    form_location: f.formLocation,
                });
            if (res.ok)
                track("generate_lead", { form_location: f.formLocation });
            setStatus(res.ok ? "success" : "error");
            if (res.ok && next)
                window.location.assign(next);
        }
        catch {
            setStatus("error");
        }
    };
    if (status === "success") {
        return (<div className={cn("flex flex-col items-center gap-3 text-center", className)} role="status">
        <CircleCheck aria-hidden strokeWidth={1.5} className="size-9 text-[#15803d]"/>
        <h3 className="text-2xl font-bold tracking-[-0.025em]">{f.done.title}</h3>
        <p className="text-smoke">{f.done.body.replace("{phone}", `+${dial} ${phone}`)}</p>
      </div>);
    }
    const err = (k) => errors[k] ? (<p id={id(`${k}-error`)} className="mt-1.5 flex items-start gap-1.5 text-sm text-[#b42318]">
        <CircleAlert aria-hidden strokeWidth={1.75} className="mt-0.5 size-4 shrink-0"/>
        {errors[k]}
      </p>) : null;
    const a11y = (k) => ({ "aria-invalid": errors[k] ? "true" : "false", "aria-describedby": errors[k] ? id(`${k}-error`) : undefined, disabled: busy });
    const modes = [
        { v: "online", title: f.modeLabels?.online ?? "Online", sub: f.modeLabels?.onlineSub ?? "World-wide" },
        { v: "offline", title: f.modeLabels?.offline ?? "Offline", sub: where },
    ];
    return (<form ref={form} noValidate onSubmit={onSubmit} className={cn("lf flex flex-col gap-5", className)} {...(f.title ? { "aria-labelledby": id("title") } : { "aria-label": f.submit })}>
      {f.title ? (<H id={id("title")} className="text-center text-[clamp(1.375rem,1.2rem+0.6vw,1.75rem)] leading-tight font-bold tracking-[-0.025em] text-char">
          {f.title}
        </H>) : null}
      {f.perks?.length ? (
        // what the visitor gets, as short ticks (scans faster than a sentence)
        <ul className="-mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1.5 border-b border-hair pb-4">
          {f.perks.map((p) => (<li key={p} className="inline-flex items-center gap-1.5 text-[0.875rem] font-semibold whitespace-nowrap text-char/80">
              <CircleCheck aria-hidden strokeWidth={2.2} className="size-4 shrink-0 text-sapphire"/>
              {p}
            </li>))}
        </ul>) : f.lead ? (<p className="-mt-3 text-center text-[0.9375rem] leading-relaxed text-smoke">{f.lead}</p>) : null}
      {/^skill-gap/.test(f.intent) && !row && !noMeter ? <SkillGapMeter className="-mt-1"/> : null}

      <div className={cn("grid gap-x-3 gap-y-4 sm:grid-cols-2", row && "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1.3fr)_minmax(0,1fr)] lg:items-start")}>
        <div className={cn("sm:col-span-2", row && "lg:col-span-1")}>
          <label htmlFor={id("name")} className="lf-label">
            Your name
          </label>
          <input id={id("name")} name="name" type="text" autoComplete="name" placeholder="Enter your full name" className="lf-field" {...a11y("name")}/>
          {err("name")}
        </div>

        <div>
          <label htmlFor={id("email")} className="lf-label">
            Email address
          </label>
          <input id={id("email")} name="email" type="email" inputMode="email" autoComplete="email" placeholder="Your email" className="lf-field" {...a11y("email")}/>
          {err("email")}
        </div>

        <div>
          <label htmlFor={id("phone")} className="lf-label">
            Phone number
          </label>
          <div className="lf-field lf-phone" data-invalid={errors.phone ? "true" : undefined}>
            <CountryCode iso={iso} disabled={busy} className="lf-cc" onChange={(c) => {
            setIso(c);
            setPhone((v) => normalisePhone(v, c));
        }}/>
            <input id={id("phone")} name="phone" type="tel" inputMode="numeric" autoComplete="tel-national" placeholder={iso === "IN" ? "10 digits" : "Number"} value={phone} onChange={(e) => setPhone(normalisePhone(e.target.value, iso))} {...a11y("phone")}/>
          </div>
          {err("phone")}
        </div>

        {hasExp ? (<div className={cn("sm:col-span-2", row && "lg:col-span-1")}>
            <label htmlFor={id("experience")} className="lf-label">
              Years of experience
            </label>
            <select id={id("experience")} name="experience" defaultValue="" className="lf-field lf-select" {...a11y("experience")}>
              <option value="" disabled>
                Select experience
              </option>
              {f.experience.map((x) => (<option key={x} value={x}>
                  {x}
                </option>))}
            </select>
            {err("experience")}
          </div>) : null}

        {hasMode ? (<fieldset className="sm:col-span-2">
          <legend className="lf-label">Training mode</legend>
          <div className="lf-toggle">
            {modes.map((m) => (<label key={m.v} className="lf-opt" data-on={mode === m.v ? "true" : undefined}>
                <input type="radio" name="mode" value={m.v} checked={mode === m.v} onChange={() => setMode(m.v)} disabled={busy} className="visually-hidden"/>
                <span className="lf-opt-t">{m.title}</span>
                <span className="lf-opt-s">
                  <MapPin aria-hidden strokeWidth={2} className="size-3.5"/>
                  {m.sub}
                </span>
              </label>))}
          </div>
        </fieldset>) : null}
      </div>

      <div className={cn("flex flex-col gap-3", row && "lg:flex-row lg:items-center lg:gap-5")}>
        <button type="submit" className={cn("lf-submit", row && "lg:w-auto lg:shrink-0 lg:px-8")} disabled={busy} aria-busy={busy}>
          {busy ? <LoaderCircle aria-hidden strokeWidth={1.75} className="size-5 animate-spin"/> : brochure ? <Download aria-hidden strokeWidth={2} className="size-5"/> : null}
          {busy ? "Sending" : f.submit}
        </button>
        {note.length ? (<p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[0.875rem] font-semibold text-char">
            {note.map((n, i) => (<span key={n} className="inline-flex items-center gap-2">
                {i ? <span aria-hidden className="size-1 rounded-full bg-smoke/60"/> : null}
                {n}
              </span>))}
          </p>) : null}
        <p className={cn("text-[0.8125rem] leading-relaxed text-smoke", row ? "text-left" : "text-center")}>
          By submitting, you agree to our{" "}
          <a href="/terms-conditions" target="_blank" rel="noopener" className="font-medium text-char underline underline-offset-2 hover:text-sapphire">
            Terms
          </a>{" "}
          and{" "}
          <a href="/privacy-policy" target="_blank" rel="noopener" className="font-medium text-char underline underline-offset-2 hover:text-sapphire">
            Privacy Policy
          </a>
          .
        </p>
      </div>

      <div aria-live="polite" className="empty:hidden">
        {status === "unconnected" && (<p className="flex items-start gap-2 rounded-[0.75rem] bg-canvas p-3 text-sm text-smoke">
            <CircleAlert aria-hidden strokeWidth={1.75} className="mt-0.5 size-4 shrink-0"/>
            <span>
              Nothing was sent: this form is not connected yet. Call {contact.phoneDisplay} to talk to a counsellor now.
              {next ? (<>
                  {" "}
                  <a href={next} className="font-semibold text-sapphire-deep underline underline-offset-2">
                    {/\.pdf($|\?)/i.test(next) ? "Open the ebook" : "Continue to your 10-minute test"}
                  </a>
                </>) : null}
            </span>
          </p>)}
        {status === "error" && (<p className="flex items-start gap-2 rounded-[0.75rem] bg-[#fdecea] p-3 text-sm text-[#b42318]">
            <CircleAlert aria-hidden strokeWidth={1.75} className="mt-0.5 size-4 shrink-0"/>
            That did not go through. Check your connection and try again in a minute.
          </p>)}
      </div>
    </form>);
}
/** WhatsApp link with a prefilled message that reports `whatsapp_click`. */
export function WhatsAppLink({ href, text, className, children, label }) {
    const url = text ? `${href}${href.includes("?") ? "&" : "?"}text=${encodeURIComponent(text)}` : href;
    return (<a href={url} target="_blank" rel="nofollow noopener" aria-label={label} className={className} onClick={() => track("whatsapp_click")}>
      {children}
    </a>);
}
