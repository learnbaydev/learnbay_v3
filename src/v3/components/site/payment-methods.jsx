import { Building2 } from "@/v3/components/icons";
import { cn } from "@/v3/lib/utils";

/**
 * Accepted payment methods for the fee cards. What Learnbay states on its live pages (2026-11-30):
 * - fee sections: "We provide the following options for one-time payment: Internet Banking, Credit/Debit Card"
 * - program FAQs: UPI, credit cards (incl. no-cost EMI), internet banking, interest-free loans
 * - terms: payments are processed by third parties such as Razorpay, Paytm and PayPal.
 * The live site does not name card networks; Visa, Mastercard and RuPay are shown as the standard Indian
 * card networks behind "Credit/Debit Card" (client to confirm). Marks: Visa path from Simple Icons
 * (CC0, simple-icons@13.21.0); Mastercard circles in its brand colours; UPI and RuPay as wordmarks.
 */

function Visa() {
    return (<svg viewBox="0 7.9 24 8.2" role="img" aria-label="Visa" className="h-[0.95rem] w-auto">
      <path fill="#1A1F71" d="M9.112 8.262L5.97 15.758H3.92L2.374 9.775c-.094-.368-.175-.503-.461-.658C1.447 8.864.677 8.627 0 8.479l.046-.217h3.3a.904.904 0 01.894.764l.817 4.338 2.018-5.102zm8.033 5.049c.008-1.979-2.736-2.088-2.717-2.972.006-.269.262-.555.822-.628a3.66 3.66 0 011.913.336l.34-1.59a5.207 5.207 0 00-1.814-.333c-1.917 0-3.266 1.02-3.278 2.479-.012 1.079.963 1.68 1.698 2.04.756.367 1.01.603 1.006.931-.005.504-.602.725-1.16.734-.975.015-1.54-.263-1.992-.473l-.351 1.642c.453.208 1.289.39 2.156.398 2.037 0 3.37-1.006 3.377-2.564m5.061 2.447H24l-1.565-7.496h-1.656a.883.883 0 00-.826.55l-2.909 6.946h2.036l.405-1.12h2.488zm-2.163-2.656l1.02-2.815.588 2.815zm-8.16-4.84l-1.603 7.496H8.34l1.605-7.496z"/>
    </svg>);
}

function Mastercard() {
    return (<svg viewBox="0 0 38 24" role="img" aria-label="Mastercard" className="h-[1.375rem] w-auto">
      <circle cx="13" cy="12" r="10" fill="#EB001B"/>
      <circle cx="25" cy="12" r="10" fill="#F79E1B"/>
      <path d="M19 4a10 10 0 0 1 0 16 10 10 0 0 1 0-16z" fill="#FF5F00"/>
    </svg>);
}

function RuPay() {
    return (<span role="img" aria-label="RuPay" className="text-[0.9375rem] leading-none font-extrabold tracking-[-0.02em] italic">
      <span className="text-[#097A44]">Ru</span>
      <span className="text-[#F47920]">Pay</span>
    </span>);
}

function Upi() {
    return (<span role="img" aria-label="UPI" className="inline-flex items-center gap-1">
      <span className="text-[0.9375rem] leading-none font-extrabold tracking-[-0.01em] text-[#5f6368] italic">UPI</span>
      <svg viewBox="0 0 12 14" aria-hidden className="h-[0.85rem] w-auto">
        <path d="M3 1l6 6-6 6z" fill="#F47920"/>
        <path d="M6 1l6 6-6 6z" fill="#097A44" opacity="0.9"/>
      </svg>
    </span>);
}

const badge = "inline-flex h-10 min-w-[3.75rem] items-center justify-center rounded-xl bg-white px-3 shadow-[var(--shadow-v9-chip)]";

/** Logo row + the live wording, for a fee card. `loan`: an optional extra line (the interest-free loan note). */
/** `noCost`: false where the course's page offers instalments but does not call them no-cost (Cloud & DevOps Masters,
 *  18 Dec 2026); left out, the wording is as before */
export function PaymentMethods({ className, emi = true, loan, india = true, noCost = true }) {
    return (<div className={cn("rounded-[1.125rem] bg-white/70 p-4 backdrop-blur-sm sm:p-5", className)}>
      <p className="text-[0.8125rem] font-semibold text-smoke">Pay securely with</p>
      <ul aria-label="Accepted payment methods" className="mt-3 flex flex-wrap gap-2">
        {/* UPI and RuPay are India-only: left out on pages priced in another currency */}
        {india ? (<li className={badge}>
            <Upi />
          </li>) : null}
        <li className={badge}>
          <Visa />
        </li>
        <li className={badge}>
          <Mastercard />
        </li>
        {india ? (<li className={badge}>
            <RuPay />
          </li>) : null}
        <li className={cn(badge, "gap-1.5 text-[0.8125rem] font-semibold text-char")}>
          <Building2 aria-hidden strokeWidth={2} className="size-4 text-sapphire"/>
          Net banking
        </li>
      </ul>
      <p className="mt-3 text-[0.8125rem] leading-snug text-smoke">
        Pay in one go by internet banking or credit/debit card{emi ? (india ? `, or in instalments by UPI or credit card${noCost ? " with no-cost EMI" : ""}` : ", or in instalments on a credit card") : ""}.
        {loan ? <span className="mt-1 block font-medium text-char">{loan}</span> : null}
      </p>
    </div>);
}
