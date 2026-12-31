"use client";
import { submitLead } from "@/v3/lib/lead";
import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, Download, LoaderCircle } from "@/v3/a2p2/components/icons";
import { CountryCode } from "@/v3/components/site/country-code";
import { contact, contactSection } from "@/v3/a2p2/content/home";
import { countryByIso, DEFAULT_ISO, normalisePhone, phoneError } from "@/v3/lib/countries";
import { cn } from "@/v3/lib/utils";
/**
 * The 2027 program pages' form (client references, 30 Dec 2026): labels above white outlined fields, one wide blue button,
 * then the terms. Name, email and phone only (client, 30 Dec 2026: "remove the work experience tab"). Same rules, opt-in and lead
 * endpoint as the site's counselling form (components/v9/counselling-form.tsx); the lead also carries the program's name.
 */
// learnbay_v3: posts to the page's existing getform inbox (lib/lead.js)
const LEAD_ENDPOINT = "getform";
/** the site's rules without work experience */
const resolver = async (values, context, options) => {
    const { programFormSchema } = await import("@/v3/a2p2/components/v9/counselling-schema");
    return zodResolver(programFormSchema)(values, context, options);
};
const WORDS = {
    brochure: {
        title: "Download brochure",
        sub: "A counsellor will send you the PDF.",
        submit: "Download Brochure",
        done: "Your request is in",
        sent: (p) => `An academic counsellor will send you the brochure and call ${p} shortly.`,
    },
    callback: {
        title: contactSection.formTitle,
        sub: "An academic counsellor will call you.",
        submit: contactSection.submit,
        done: "Your callback is booked",
        sent: (p) => `An academic counsellor will call ${p} shortly. Keep your phone close.`,
    },
    emi: {
        title: "Speak with Admissions Team",
        sub: "Our team will walk you through the EMI plans.",
        submit: "My EMI Options",
        done: "Your request is in",
        sent: (p) => `Our admissions team will call ${p} shortly with your EMI options.`,
    },
};
export const formTitle = (intent) => WORDS[intent].title;
export function ProgramForm({ intent = "callback", interest, course, source, download, heading: Heading = "h2", className, }) {
    const w = WORDS[intent];
    const optIn = intent !== "emi";
    const uid = useId();
    const id = (k) => `${uid}-${k}`;
    const [status, setStatus] = useState("idle");
    const [sentTo, setSentTo] = useState("");
    const [iso, setIso] = useState(DEFAULT_ISO);
    const dial = countryByIso(iso)[2];
    const { register, handleSubmit, setValue, getValues, setError, formState: { errors }, } = useForm({
        resolver,
        // errors only on submit: on blur they would push the sheet up, and the X out from under the finger, on phones
        mode: "onSubmit",
        defaultValues: { phone: "", experience: "", name: "", email: "", programs: [interest], updates: false },
    });
    const busy = status === "submitting";
    const onSubmit = async (values) => {
        const pe = phoneError(values.phone, iso);
        if (pe) {
            setError("phone", { message: pe }, { shouldFocus: true });
            return;
        }
        if (!LEAD_ENDPOINT) {
            setStatus("unconnected");
            return;
        }
        setStatus("submitting");
        try {
            const res = await submitLead({ ...values, experience: undefined, program: values.programs[0], course, phone: `+${dial}${values.phone}`, country: iso, source });
            if (!res.ok) {
                setStatus("error");
                return;
            }
            setSentTo(`+${dial} ${values.phone}`);
            // learnbay_v3: the page's brochure PDF is served as an attachment, so the page stays open
            if (download) {
                const link = document.createElement("a");
                link.href = download;
                link.download = "";
                document.body.appendChild(link);
                link.click();
                link.remove();
            }
        }
        catch {
            setStatus("error");
        }
    };
    if (sentTo)
        return (<div className={cn("pf-done", className)} role="status">
        <CircleCheck aria-hidden strokeWidth={1.75} className="size-9"/>
        <Heading>{download ? "Your brochure is downloading" : w.done}</Heading>
        {download ? (<p>
            An academic counsellor will call {sentTo} shortly. If the download did not start,{" "}
            <a href={download} style={{ textDecoration: "underline" }}>open the brochure</a>.
          </p>) : (<p>{w.sent(sentTo)}</p>)}
      </div>);
    const error = (k) => errors[k]?.message ? (<p id={id(`${k}-error`)} className="pf-error">
        <CircleAlert aria-hidden strokeWidth={2} className="size-4"/>
        {errors[k]?.message}
      </p>) : null;
    const a11y = (k) => ({
        id: id(k),
        "aria-invalid": errors[k] ? "true" : "false",
        "aria-describedby": errors[k] ? id(`${k}-error`) : undefined,
        disabled: busy,
    });
    return (<form noValidate onSubmit={handleSubmit(onSubmit)} className={cn("pf-form", className)} aria-labelledby={id("title")}>
      <div className="pf-head">
        <Heading id={id("title")}>{w.title}</Heading>
        <p>{download ? "Share your details and the PDF downloads right away." : w.sub}</p>
      </div>

      <div>
        <label htmlFor={id("name")}>Full name</label>
        <input type="text" autoComplete="name" placeholder="Your full name" className="pf-field" {...a11y("name")} {...register("name")}/>
        {error("name")}
      </div>
      <div>
        <label htmlFor={id("email")}>Email</label>
        <input type="email" autoComplete="email" placeholder="name@example.com" className="pf-field" {...a11y("email")} {...register("email")}/>
        {error("email")}
      </div>
      <div>
        <label htmlFor={id("phone")}>Phone</label>
        <div className="pf-field pf-phone" data-invalid={errors.phone ? "true" : undefined}>
          <CountryCode iso={iso} disabled={busy} className="pf-cc" onChange={(c) => {
            setIso(c);
            setValue("phone", normalisePhone(getValues("phone"), c));
        }}/>
          <input type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="Phone number" {...a11y("phone")} {...register("phone", { onChange: (e) => setValue("phone", normalisePhone(e.target.value, iso)) })}/>
        </div>
        {error("phone")}
      </div>

      {optIn ? (<label className="pf-opt">
          <input type="checkbox" disabled={busy} {...register("updates")}/>
          <span>{contactSection.marketing}</span>
        </label>) : null}

      <button type="submit" className="pf-submit" disabled={busy} aria-busy={busy}>
        {busy ? <LoaderCircle aria-hidden strokeWidth={2} className="size-5 animate-spin"/> : intent === "brochure" ? <Download aria-hidden strokeWidth={2} className="size-5"/> : null}
        {busy ? "Sending" : w.submit}
      </button>

      <div aria-live="polite" className="empty:hidden">
        {status === "unconnected" ? (<p className="pf-note">
            <CircleAlert aria-hidden strokeWidth={2} className="size-4"/>
            Nothing was sent: this form is not connected yet. Call {contact.phoneDisplay} to speak to a counsellor now.
          </p>) : status === "error" ? (<p className="pf-note pf-note--bad">
            <CircleAlert aria-hidden strokeWidth={2} className="size-4"/>
            That did not go through. Check your connection and try again in a minute.
          </p>) : null}
      </div>

      <p className="pf-terms">
        By submitting the form, you agree to our{" "}
        <a href="/terms-conditions" target="_blank" rel="noopener">
          Terms and Conditions
        </a>{" "}
        and our{" "}
        <a href="/privacy-policy" target="_blank" rel="noopener">
          Privacy Policy
        </a>
        . Prefer email? <a href={`mailto:${contact.email}`}>{contact.email}</a>
      </p>
    </form>);
}
