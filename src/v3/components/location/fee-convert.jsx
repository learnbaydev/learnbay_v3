"use client";
import { useEffect, useId, useState } from "react";
import { cn } from "@/v3/lib/utils";
/**
 * Country pages (client rule, 4 Dec 2026): the fee is charged in INR; this tab shows it in USD and the local
 * currency at the day's rate. Converted amount = INR fee x the day's exchange rate x 1.07 (a 7% conversion fee),
 * rounded to a whole unit. The rate comes from a public, no-key feed (open.er-api.com, updated once a day) and is
 * cached in the browser for the day. If the feed cannot be reached, the tab does not show and the page keeps the
 * INR fee alone. Schema stays in INR (the converted amounts change daily).
 */
const FEED = "https://open.er-api.com/v6/latest/INR";
const FEE = 1.07;
const KEY = "lb-fx-inr";
async function loadRates() {
    const today = new Date().toISOString().slice(0, 10);
    try {
        const cached = JSON.parse(localStorage.getItem(KEY) ?? "null");
        if (cached?.day === today && cached.rates)
            return cached;
    }
    catch {
        /* no cache */
    }
    try {
        const r = await fetch(FEED, { cache: "no-store" });
        if (!r.ok)
            return null;
        const j = (await r.json());
        if (j.result !== "success" || !j.rates)
            return null;
        const out = { day: today, date: j.time_last_update_utc ?? today, rates: j.rates };
        try {
            localStorage.setItem(KEY, JSON.stringify(out));
        }
        catch {
            /* storage full or blocked */
        }
        return out;
    }
    catch {
        return null;
    }
}
const inrText = (n) => `₹${n.toLocaleString("en-IN")}`;
const money = (n, cur) => `${cur} ${Math.round(n).toLocaleString("en-US")}`;
const rateDate = (s) => {
    const d = new Date(s);
    return Number.isNaN(d.getTime()) ? s : d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
};
export function FeeConvert({ inr, currencies, listed }) {
    const [rates, setRates] = useState("loading");
    const [tab, setTab] = useState(currencies[0]);
    const uid = useId();
    useEffect(() => {
        let live = true;
        loadRates().then((r) => live && setRates(r));
        return () => {
            live = false;
        };
    }, []);
    const shown = rates && rates !== "loading" ? currencies.filter((c) => rates.rates[c]) : [];
    // the feed failed (or has none of this page's currencies): the INR fee above stands alone
    if (rates === null || (rates !== "loading" && !shown.length))
        return listed ? <p className="mt-4 text-sm font-semibold text-char/80">Fee listed for international learners: {listed}</p> : null;
    const active = shown.includes(tab) ? tab : shown[0];
    const amount = rates !== "loading" && active ? inr * rates.rates[active] * FEE : null;
    return (<div className="mt-5 rounded-[1.125rem] bg-white/70 p-4 sm:p-5" aria-live="polite">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-[0.9375rem] font-semibold">Fee in your currency</p>
        {rates !== "loading" ? (<div role="tablist" aria-label="Choose a currency" className="inline-flex rounded-full bg-white p-1 ring-1 ring-[#e3e3df]">
            {shown.map((c) => (<button key={c} id={`${uid}-${c}`} type="button" role="tab" aria-selected={c === active} onClick={() => setTab(c)} className={cn("rounded-full px-3.5 py-1 text-sm font-semibold transition-colors", c === active ? "bg-char text-white" : "text-char/75 hover:text-char")}>
                {c}
              </button>))}
          </div>) : null}
      </div>
      {rates === "loading" ? (<p className="mt-3 text-sm text-char/70">Loading today&apos;s exchange rate…</p>) : (<div role="tabpanel" aria-labelledby={`${uid}-${active}`}>
          <p className="mt-3 flex flex-wrap items-baseline gap-x-2">
            <span className="text-[1.75rem] leading-none font-extrabold tracking-[-0.03em] tabular-nums">{amount ? money(amount, active) : null}</span>
            <span className="text-sm font-semibold">+ 18% GST</span>
          </p>
          <p className="mt-2 text-[0.8125rem] leading-snug text-char/75">
            {inrText(inr)} at the {active} rate of {rateDate(rates.date)}, plus a 7% currency conversion fee. Rates change daily; the final amount is set at
            payment.
          </p>
        </div>)}
      {listed ? <p className="mt-3 border-t border-char/10 pt-3 text-[0.8125rem] font-semibold text-char/80">Fee listed for international learners: {listed}</p> : null}
    </div>);
}
