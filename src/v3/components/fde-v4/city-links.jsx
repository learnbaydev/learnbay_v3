import Link from "next/link";
import { fdeLinkLive } from "@/v3/content/fde-release";

/**
 * FDE V4 city links row at the foot of the fee section (client, 8 Dec 2026, on-page SEO: "City links row", not the
 * full "Find the FDE Course in Your City" section that V4 removed). The main page links down to each FDE location
 * page with its own keyword as the anchor ("FDE Course in Pune"), the hub-and-spoke links of the FDE ranking plan.
 * Items come from the program data's own city list; a page not in this build is left out (content/fde-release.ts).
 */
export function FdeV4CityLinks({ items }) {
    const live = items.filter((c) => fdeLinkLive(c.href));
    if (!live.length)
        return null;
    return (<nav aria-label="FDE course by city" className="mx-auto mt-10 flex max-w-[65rem] flex-wrap items-center justify-center gap-x-3 gap-y-2.5">
      <p className="mr-1 text-sm font-semibold text-[#a1a1a6]">FDE course in your city:</p>
      <ul className="contents">
        {live.map((c) => (<li key={c.href}>
            <Link href={c.href} className="inline-flex min-h-9 items-center rounded-full bg-[#1d1d1f] px-4 text-sm font-medium text-[#f5f5f7] ring-1 ring-white/10 transition-[box-shadow,color] hover:text-white hover:ring-[#6e8bff] focus-visible:ring-2 focus-visible:ring-[#6e8bff] focus-visible:outline-none">
              {c.label}
            </Link>
          </li>))}
      </ul>
    </nav>);
}
