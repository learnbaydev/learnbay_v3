"use client";
import { Video } from "@/v3/a2p2/components/icons";
import { useCounselling } from "@/v3/a2p2/components/site/counselling-provider";
import { Dot } from "@/v3/a2p2/components/v9/cta";
import { contactHero } from "@/v3/a2p2/content/contact";
import { cn } from "@/v3/lib/utils";
/** "Book a call" opens the shared counselling dialog; "Get in touch" scrolls to the form. */
export function HeroActions({ className }) {
    const { open } = useCounselling();
    return (<div className={cn("flex flex-wrap items-center justify-center gap-3", className)}>
      <button type="button" className="v9-ghost" onClick={() => open()} aria-haspopup="dialog">
        <Video aria-hidden strokeWidth={1.9}/>
        {contactHero.bookCall}
      </button>
      <a href="#get-in-touch" className="v9-cta">
        {contactHero.getInTouch}
        <Dot />
      </a>
    </div>);
}
