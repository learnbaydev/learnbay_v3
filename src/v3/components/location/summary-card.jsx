import { Clock3, CreditCard, Download, Globe2, GraduationCap, MapPin, MonitorPlay, PhoneCall, Wallet } from "@/v3/components/icons";
import { CounsellingButton } from "@/v3/components/site/counselling-provider";
import { mapsSearch } from "@/v3/content/contact";
import { areaInterest, labFor, scholarshipCap } from "@/v3/content/locations";

/**
 * Hero visual for a location program: a "program summary" card built only from the page's own
 * live facts (fee + GST as shown, the duration its FAQ states, the live course mode, the scholarship cap, EMI /
 * payment options, the city's Project Innovation Lab) and the live next steps.
 */
export function LocationSummaryCard({ d }) {
    const preset = { program: areaInterest[d.area], programTitle: d.hero.h1 };
    const lab = labFor(d);
    // the page's own FAQ answer, not the Course schema (whose courseWorkload often disagrees with the copy)
    const duration = d.duration?.text ?? null;
    const cap = scholarshipCap(d.fee?.scholarship.body);
    const payment = d.fee?.paymentOptions.length ? d.fee.paymentOptions.join(" · ") : d.fee?.emiLabel ? "EMI options available" : null;
    const rows = [];
    if (duration)
        rows.push({ icon: Clock3, label: "Duration", value: duration });
    if (d.ld.mode)
        rows.push({ icon: MonitorPlay, label: "Mode", value: d.ld.mode });
    if (payment)
        rows.push({ icon: d.fee?.paymentOptions.length ? CreditCard : Wallet, label: d.fee?.paymentOptions.length ? "One-time payment" : "Payment", value: payment });
    if (cap)
        rows.push({ icon: GraduationCap, label: "Scholarship", value: `Up to ${cap}, on profile review` });

    const steps = [
        { icon: Download, title: "Download Syllabus", intent: "brochure" },
        { icon: GraduationCap, title: d.fee?.scholarship.cta ?? "Check Scholarship Eligibility", intent: "callback" },
        { icon: PhoneCall, title: "Talk to an academic counsellor", intent: "callback" },
    ];
    const step = 3; // seconds per step
    const loop = `${steps.length * step}s`;

    return (<aside aria-label="Program summary" className="relative mx-auto w-full max-w-[34rem]">
      <div aria-hidden className="absolute -inset-4 -z-10 rounded-[2.25rem] bg-[radial-gradient(80%_70%_at_85%_8%,#dfe8ff_0%,transparent_70%),radial-gradient(70%_60%_at_0%_100%,#ffe4d6_0%,transparent_70%)]"/>
      <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-[var(--shadow-v9-lift)] ring-1 ring-black/5">
        {/* header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hair px-5 py-4 sm:px-6">
          <p className="text-[0.8125rem] font-semibold text-smoke">Program summary</p>
          <p className="inline-flex items-center gap-1.5 rounded-full bg-canvas px-3 py-1 text-[0.8125rem] font-semibold text-char">
            {d.kind === "country" ? <Globe2 aria-hidden strokeWidth={2} className="size-3.5 text-sapphire"/> : <MapPin aria-hidden strokeWidth={2} className="size-3.5 text-sapphire"/>}
            {d.placeName}
          </p>
        </div>

        {/* fee */}
        {d.fee ? (<div className="px-5 pt-5 sm:px-6">
            <p className="text-[0.8125rem] font-semibold text-smoke">{d.fee.label}</p>
            <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
              <span className="text-[clamp(2rem,1.7rem+1.2vw,2.75rem)] leading-none font-extrabold tracking-[-0.04em] text-char tabular-nums">{d.fee.amount.replace(/₹\s+/, "₹")}</span>
              {d.fee.gst ? <span className="text-[0.9375rem] font-semibold text-smoke">{d.fee.gst}</span> : null}
            </p>
          </div>) : null}

        {/* facts */}
        <dl className="grid grid-cols-1 gap-px px-5 pt-4 sm:grid-cols-2 sm:px-6">
          {rows.map((r) => (<div key={r.label} className="flex items-start gap-3 rounded-[0.875rem] py-2.5 sm:pr-3">
              <span aria-hidden className="mt-0.5 inline-flex size-8 shrink-0 items-center justify-center rounded-[0.625rem] bg-canvas">
                <r.icon strokeWidth={1.9} className="size-4 text-char"/>
              </span>
              <span className="flex min-w-0 flex-col-reverse">
                <dt className="text-[0.75rem] font-medium text-smoke">{r.label}</dt>
                <dd className="text-[0.9375rem] leading-snug font-semibold text-char">{r.value}</dd>
              </span>
            </div>))}
        </dl>

        {lab ? (<div className="mx-5 mt-3 rounded-[1rem] bg-canvas p-4 sm:mx-6">
            <p className="flex items-center gap-2 text-[0.8125rem] font-semibold text-char">
              <MapPin aria-hidden strokeWidth={2} className="size-4 text-flame-deep"/>
              {lab.hq ? "Head office and Project Innovation Lab" : "Project Innovation Lab"}, {lab.city}
            </p>
            <a href={mapsSearch(lab.address)} target="_blank" rel="nofollow noopener" className="mt-1.5 block text-[0.875rem] leading-snug text-smoke underline decoration-hair underline-offset-2 hover:text-char">
              {lab.address}
              <span className="visually-hidden"> (opens map in a new tab)</span>
            </a>
          </div>) : null}

        {/* next steps */}
        <div className="mt-4 border-t border-hair bg-[#f7f7f4] px-3 py-3 sm:px-4">
          <p className="px-3 pt-1 pb-2 text-[0.8125rem] font-semibold text-smoke">Next steps</p>
          <ol className="flex flex-col">
            {steps.map((s, i) => (<li key={s.title} className="loc-step" style={{ "--loop": loop, "--d": `${i * step}s` }}>
                <CounsellingButton {...preset} intent={s.intent} className="flex min-h-12 w-full items-center gap-3 rounded-[0.875rem] px-3 py-2 text-left hover:bg-white">
                  <span aria-hidden className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-white text-[0.75rem] font-bold text-char ring-1 ring-hair tabular-nums">
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 text-[0.9375rem] font-semibold tracking-[-0.01em] text-char">{s.title}</span>
                  <s.icon aria-hidden strokeWidth={2} className="size-4 shrink-0 text-sapphire"/>
                </CounsellingButton>
              </li>))}
          </ol>
        </div>
      </div>
    </aside>);
}
