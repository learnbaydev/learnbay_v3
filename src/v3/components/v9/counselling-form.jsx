"use client";

import { useId, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CircleAlert, CircleCheck, LoaderCircle } from "@/v3/components/icons";
import { contact, contactSection, interests } from "@/v3/content/home";
import { CountryCode } from "@/v3/components/site/country-code";
import { countryByIso, DEFAULT_ISO, normalisePhone, phoneError } from "@/v3/lib/countries";
import { cn } from "@/v3/lib/utils";
import { submitLead } from "@/v3/lib/lead";

/**
 * v9 counselling form, styled after the client's reference 33: small labels above light-grey rounded
 * fields, a phone field with its country code, course preferences as two columns of checkboxes, a full
 * width dark submit and a "Prefer email?" line. ONE step (client request): name, phone, email, course
 *   and work experience together, in balanced two-column rows, then consent and submit.
 *
 * It posts to NEXT_PUBLIC_LEAD_ENDPOINT. Until that endpoint is configured the form says plainly that
 * nothing was sent (no fake success state). The WhatsApp/email opt-in is unticked by default (DPDP).
 */
// learnbay_v3: posts to the page's existing getform inbox (lib/lead.js)
const LEAD_ENDPOINT = "getform";
const experience = contactSection.experience;

const lazyResolver = async (values, context, options) => {
    const { schema } = await import("@/v3/components/v9/counselling-schema");
    return zodResolver(schema)(values, context, options);
};
// contact-only (EMI): name, email and mobile number; the other fields keep their defaults
const contactResolver = async (values, context, options) => {
    const { contactSchema } = await import("@/v3/components/v9/counselling-schema");
    return zodResolver(contactSchema)(values, context, options);
};

const errorCls = "mt-1.5 flex items-start gap-1.5 text-sm text-[#b42318]";

function FieldError({ id, msg }) {
    if (!msg)
        return null;
    return (<p id={id} className={errorCls}>
      <CircleAlert aria-hidden strokeWidth={1.75} className="mt-0.5 size-4 shrink-0"/>
      {msg}
    </p>);
}

export function CounsellingForm({ defaultProgram, title = contactSection.formTitle, lead, headingLevel = "h3", className, source = "home", submitLabel = contactSection.submit, showEmail = true, contactOnly = false, download, }) {
    const uid = useId();
    const id = (k) => `${uid}-${k}`;
    const [status, setStatus] = useState("idle");
    const [iso, setIso] = useState(DEFAULT_ISO);
    const dial = countryByIso(iso)[2];

    const { register, handleSubmit, setValue, getValues, setError, formState: { errors }, } = useForm({
        resolver: contactOnly ? contactResolver : lazyResolver,
        mode: "onTouched",
        defaultValues: { phone: "", experience: undefined, name: "", email: "", programs: defaultProgram ? [defaultProgram] : [], updates: false },
    });

    const onSubmit = async (values) => {
        // the schema checks the digits; India's mobile rule (10 digits, starts 6-9) depends on the code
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
            const res = await submitLead({ ...values, program: values.programs?.[0], phone: `+${dial}${values.phone}`, country: iso, source });
            setStatus(res.ok ? "success" : "error");
            // `download`: the page's brochure PDF, served as an attachment, so the page stays open
            if (res.ok && download) {
                const link = document.createElement("a");
                link.href = download;
                document.body.appendChild(link);
                link.click();
                link.remove();
            }
        }
        catch {
            setStatus("error");
        }
    };

    const Heading = headingLevel;
    const busy = status === "submitting";

    if (status === "success") {
        return (<div className={cn("flex flex-col gap-3", className)} role="status">
        <CircleCheck aria-hidden strokeWidth={1.5} className="size-9 text-[#15803d]"/>
        <Heading className="text-2xl font-bold tracking-[-0.025em]">{download ? "Your syllabus is downloading" : contactOnly ? "Your request is in" : "Your callback is booked"}</Heading>
        {download ? (<p className="text-smoke">
          Didn&apos;t start?{" "}
          <a href={download} className="font-medium text-char underline underline-offset-2 hover:text-sapphire">
            Download the syllabus
          </a>
        </p>) : null}
        <p className="text-smoke">
          {contactOnly ? "Our admissions team" : "An academic counsellor"} will call +{dial} {getValues("phone")} shortly{contactOnly ? " with your EMI options" : ""}. Keep your phone close.
        </p>
      </div>);
    }

    const field = (k) => ({
        "aria-invalid": errors[k] ? "true" : "false",
        "aria-describedby": errors[k] ? id(`${k}-error`) : undefined,
        disabled: busy,
    });

    return (<form noValidate onSubmit={handleSubmit(onSubmit)} className={cn("flex flex-col gap-5", className)} aria-labelledby={id("title")}>
      <div>
        <Heading id={id("title")} className="text-[clamp(1.375rem,1.2rem+0.6vw,1.75rem)] leading-tight font-bold tracking-[-0.025em] text-char">
          {title}
        </Heading>
        {lead ? <p className="mt-2 text-[0.9375rem] leading-relaxed text-smoke">{lead}</p> : null}
      </div>

      {/* One step, balanced in two columns: who you are / how to reach you / what you want */}
      <div className="grid gap-x-3 gap-y-4 sm:grid-cols-2">
        <div className={cn(contactOnly && "sm:col-span-2")}>
          <label htmlFor={id("name")} className="v9-label">
            Full name
          </label>
          <input id={id("name")} type="text" autoComplete="name" placeholder="Your full name" className="v9-field" {...field("name")} {...register("name")}/>
          <FieldError id={id("name-error")} msg={errors.name?.message}/>
        </div>

        <div className={cn(contactOnly && "order-3")}>
          <label htmlFor={id("phone")} className="v9-label">
            {contactOnly ? "Mobile number" : "Phone number"}
          </label>
          <div className="relative flex rounded-[0.75rem] focus-within:shadow-[0_0_0_4px_rgb(31_79_224/0.14)]">
            <CountryCode iso={iso} disabled={busy} className="min-h-12 rounded-l-[0.75rem] border border-r-0 border-[#d6d6cf] bg-[#f1f1ed] px-3 text-base text-char" onChange={(c) => {
            setIso(c);
            setValue("phone", normalisePhone(getValues("phone"), c));
        }}/>
            <input id={id("phone")} type="tel" inputMode="numeric" autoComplete="tel-national" placeholder={iso === "IN" ? "98765 43210" : "Phone number"} className="v9-field rounded-l-none! focus-visible:shadow-none!" {...field("phone")} {...register("phone", { onChange: (e) => setValue("phone", normalisePhone(e.target.value, iso)) })}/>
          </div>
          <FieldError id={id("phone-error")} msg={errors.phone?.message}/>
        </div>

        <div className={cn(contactOnly ? "order-2" : defaultProgram && "sm:col-span-2")}>
          <label htmlFor={id("email")} className="v9-label">
            Email
          </label>
          <input id={id("email")} type="email" autoComplete="email" placeholder="you@example.com" className="v9-field" {...field("email")} {...register("email")}/>
          <FieldError id={id("email-error")} msg={errors.email?.message}/>
        </div>

        {/* the course is asked only when the page doesn't already know it (contact and enquiry pages) */}
        {defaultProgram || contactOnly ? null : (<div>
          <label htmlFor={id("program")} className="v9-label">
            Course you&apos;re interested in
          </label>
          <select id={id("program")} className="v9-field v9-select" defaultValue={defaultProgram ?? ""} disabled={busy} aria-invalid={errors.programs ? "true" : "false"} aria-describedby={errors.programs ? id("programs-error") : undefined} onChange={(e) => setValue("programs", e.target.value ? [e.target.value] : [], { shouldValidate: true })}>
            <option value="" disabled>
              Choose a course
            </option>
            {interests.map((p) => (<option key={p} value={p}>
                {p}
              </option>))}
          </select>
          <FieldError id={id("programs-error")} msg={errors.programs ? "Choose a course." : undefined}/>
        </div>)}

        {contactOnly ? null : (<fieldset className="sm:col-span-2">
          <legend className="v9-label">Work experience (years)</legend>
          <div className="grid grid-cols-5 gap-1 rounded-[0.875rem] bg-[#f1f1ed] p-1 ring-1 ring-[#d6d6cf]">
            {experience.map((x) => (<label key={x} className="relative">
                <input type="radio" value={x} disabled={busy} className="peer absolute inset-0 size-full cursor-pointer opacity-0" aria-describedby={errors.experience ? id("exp-error") : undefined} {...register("experience")}/>
                <span className="flex min-h-10 items-center justify-center rounded-[0.625rem] px-0.5 text-center text-[0.8125rem] font-semibold sm:text-[0.875rem] whitespace-nowrap text-char transition-colors peer-hover:bg-white/70 peer-checked:bg-char peer-checked:text-white peer-checked:shadow-[0_1px_2px_rgb(17_17_20/0.3)] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-1 peer-focus-visible:outline-sapphire">
                  <span aria-hidden>{x === "Freshers" ? "Fresher" : x.replace(" years", "")}</span>
                  <span className="visually-hidden">{x}</span>
                </span>
              </label>))}
          </div>
          <FieldError id={id("exp-error")} msg={errors.experience?.message}/>
        </fieldset>)}
      </div>

      {contactOnly ? null : (<label className="flex cursor-pointer items-start gap-2.5 text-[0.875rem] leading-snug text-char">
          <input type="checkbox" className="v9-check" disabled={busy} {...register("updates")}/>
          <span>{contactSection.marketing}</span>
        </label>)}

      <div className="flex flex-col gap-3">
        <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-[0.75rem] bg-char px-5 text-base font-semibold text-white transition-[background-color,transform] hover:bg-[#26262b] active:scale-[0.985] disabled:opacity-60" disabled={busy} aria-busy={busy}>
          {busy ? <LoaderCircle aria-hidden strokeWidth={1.75} className="size-5 animate-spin"/> : null}
          {busy ? "Sending" : submitLabel}
        </button>
        <p className="text-center text-[0.8125rem] leading-relaxed text-smoke">
          By submitting, you agree to our{" "}
          <a href="/terms-conditions" target="_blank" rel="noopener" className="font-medium text-char underline underline-offset-2 hover:text-sapphire">
            Terms
          </a>{" "}
          and{" "}
          <a href="/privacy-policy" target="_blank" rel="noopener" className="font-medium text-char underline underline-offset-2 hover:text-sapphire">
            Privacy Policy
          </a>
          .
          {showEmail ? (<>
              {" "}Prefer email?{" "}
              <a href={`mailto:${contact.email}`} className="font-medium text-char underline underline-offset-2 hover:text-sapphire">
                {contact.email}
              </a>
            </>) : null}
        </p>
      </div>

      <div aria-live="polite" className="empty:hidden">
        {status === "unconnected" && (<p className="flex items-start gap-2 rounded-[0.75rem] bg-canvas p-3 text-sm text-smoke">
            <CircleAlert aria-hidden strokeWidth={1.75} className="mt-0.5 size-4 shrink-0"/>
            Nothing was sent: this form is not connected yet. Call {contact.phoneDisplay} to speak to a counsellor now.
          </p>)}
        {status === "error" && (<p className="flex items-start gap-2 rounded-[0.75rem] bg-[#fdecea] p-3 text-sm text-[#b42318]">
            <CircleAlert aria-hidden strokeWidth={1.75} className="mt-0.5 size-4 shrink-0"/>
            That did not go through. Check your connection and try again in a minute.
          </p>)}
      </div>
    </form>);
}
