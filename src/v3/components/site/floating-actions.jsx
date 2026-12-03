"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, MessageCircle } from "@/v3/components/icons";
import { jumpToDemo, WhatsAppLink } from "@/v3/components/location/demo-form";
import { useCounselling } from "@/v3/components/site/counselling-provider";
import { contact } from "@/v3/content/home";
import { cn } from "@/v3/lib/utils";
import { track } from "@/v3/lib/track";
import { ASSISTANT_NAME, Bayo } from "@/v3/components/site/bayo";

// Bayo's chat panel loads only when first opened.
const BayoChat = dynamic(() => import("@/v3/components/site/bayo-chat"), { ssr: false });

/**
 * "Ask Bayo" launcher (desktop/tablet) plus the mobile sticky bar.
 * Bayo opens the chat panel (client Figma assistant interface). "Talk to a human" inside it
 * hands over to the counselling dialog. TODO: connect Bayo to a real assistant backend.
 * Below 768px the bar shows "Apply For Counselling" plus a Bayo button and WhatsApp, so nothing stacks.
 */
/**
 * `sticky` (city pages with a hero demo form): the phone bar's main button jumps to that form.
 * `whatsappText`: prefilled WhatsApp message.
 */
/** The official WhatsApp glyph (Simple Icons), in currentColor. */
export function WhatsAppGlyph({ className }) {
    return (<svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
    </svg>);
}

/**
 * `whatsapp`: replace the Ask Bayo launcher with a WhatsApp button that opens this exact link
 * (the Bangalore AI pilot; other pages keep Bayo).
 */
export function FloatingActions({ sticky, whatsappText, whatsapp } = {}) {
    const [pastHero, setPastHero] = useState(false);
    const [chatOpen, setChatOpen] = useState(false);
    const [chatMounted, setChatMounted] = useState(false);
    const launcherRef = useRef(null);
    const { open } = useCounselling();

    useEffect(() => {
        const hero = document.getElementById("hero");
        if (!hero)
            return;
        const io = new IntersectionObserver(([e]) => setPastHero(!e.isIntersecting && e.boundingClientRect.top < 0), { threshold: 0 });
        io.observe(hero);
        return () => io.disconnect();
    }, []);

    const openChat = () => {
        setChatMounted(true);
        setChatOpen(true);
    };
    const closeChat = useCallback(() => {
        setChatOpen(false);
        launcherRef.current?.focus();
    }, []);
    const toHuman = useCallback(() => {
        setChatOpen(false);
        open();
    }, [open]);

    return (<>
      {chatMounted && chatOpen ? <BayoChat onClose={closeChat} onHuman={toHuman}/> : null}

      {whatsapp ? (<aside aria-label="Chat on WhatsApp">
        <a href={whatsapp} target="_blank" rel="nofollow noopener" aria-label="Chat with Learnbay on WhatsApp (opens in a new tab)" onClick={() => track("whatsapp_click")} className={cn("fixed right-6 bottom-6 z-[200] hidden size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_24px_-8px_rgb(37_211_102/0.7),0_2px_6px_rgb(17_17_20/0.18)] transition-transform duration-300 ease-brand hover:-translate-y-0.5 hover:scale-105", 
            // with a sticky bar on tablets too, the bar carries WhatsApp there: the bubble is desktop-only
            sticky ? "lg:inline-flex" : "md:inline-flex")}>
          <WhatsAppGlyph className="size-7"/>
        </a>
        </aside>) : null}

      {/* Desktop and tablet: Ask Bayo pill. It opens the chat and steps aside while the chat is open
            (the chat has its own close button, so a second "Close" here was redundant, client 2026-11-30). */}
      <button ref={launcherRef} type="button" onClick={openChat} aria-expanded={chatOpen} aria-haspopup="dialog" aria-hidden={chatOpen || undefined} tabIndex={chatOpen ? -1 : undefined} className={cn("bayo-trigger fixed right-6 bottom-6 z-[200] hidden min-h-11 items-center gap-2 rounded-full bg-white py-1 pr-4 pl-1 text-[0.875rem] font-bold tracking-[-0.01em] text-ink shadow-astra transition-[transform,opacity] duration-300 ease-brand hover:-translate-y-0.5 md:inline-flex", whatsapp && "md:hidden", chatOpen && "pointer-events-none translate-y-2 opacity-0")}>
        <span className="relative">
          <Bayo size={34}/>
          <span aria-hidden className="absolute top-0 -right-0.5 size-2 rounded-full border-[1.5px] border-white bg-online"/>
        </span>
        {`Ask ${ASSISTANT_NAME}`}
      </button>

      {/* Phones: one sticky bar */}
      <div className={cn("fixed inset-x-0 bottom-0 z-[200] border-t border-line bg-white px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))]", 
        // pages with their own sticky action (e.g. "Book a Demo Session") keep the bar on tablets too
        sticky ? "lg:hidden" : "md:hidden", "transition-[opacity,transform] duration-250 ease-brand", pastHero && !chatOpen ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0")} aria-hidden={!pastHero || chatOpen} inert={!pastHero || chatOpen ? "" : undefined}>
        <div className="flex items-center gap-2">
          {sticky ? (<button type="button" className="btn-primary flex-1" aria-haspopup={sticky.event ? "dialog" : undefined} 
        // a page can give the bar its own popup (e.g. the demo form); otherwise it jumps to the hero form
        onClick={() => (sticky.event ? window.dispatchEvent(new CustomEvent(sticky.event)) : jumpToDemo() || open())}>
              {sticky.label}
              <ArrowRight aria-hidden strokeWidth={2} className="size-4"/>
            </button>) : (<button type="button" className="btn-primary flex-1" onClick={() => open()} aria-haspopup="dialog">
              Apply For Counselling
            </button>)}
          {whatsapp ? null : (<button type="button" onClick={openChat} aria-haspopup="dialog" aria-label={`Ask ${ASSISTANT_NAME}`} className="bayo-trigger inline-flex size-12 shrink-0 items-center justify-center rounded-[12px] border border-line bg-white">
            <Bayo size={32}/>
          </button>)}
          <WhatsAppLink href={whatsapp ?? contact.whatsapp} text={whatsapp ? undefined : whatsappText} label="Chat with Learnbay on WhatsApp" className="inline-flex size-12 shrink-0 items-center justify-center rounded-[12px] border border-line bg-white text-ink-strong">
            {whatsapp ? <WhatsAppGlyph className="size-6 text-[#25D366]"/> : <MessageCircle aria-hidden strokeWidth={1.8} className="size-5"/>}
          </WhatsAppLink>
        </div>
      </div>
    </>);
}
