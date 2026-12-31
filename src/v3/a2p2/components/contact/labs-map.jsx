"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "@/v3/a2p2/components/icons";
import { AnimateIcon } from "@/v3/vendor/animate-ui/icons";
import { ArrowLeft } from "@/v3/components/animate-ui/icons/arrow-left";
import { Compass } from "@/v3/a2p2/components/animate-ui/icons/compass";
import { MapPin } from "@/v3/components/animate-ui/icons/map-pin";
import { contactFacts, labsSection, mapsSearch } from "@/v3/a2p2/content/contact";
import { cn } from "@/v3/lib/utils";
const rawLabs = labsSection.labs;
const ZOOM = 4.2;
const ZOOM_MS = 700;
/** Google Maps embed for an address (no API key; loads only after a visitor asks for it). */
const embedUrl = (address) => `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=16&output=embed`;
/**
 * Project Innovation Labs: city chips, one address card and a dotted map of the subcontinent (references 14, 15).
 * Land is dots only (no outline or borders); pins sit at each lab's real coordinates.
 * Hover / focus an address or pin to light it. Click a pin or a city chip: the dotted map zooms into that
 * city, then the real Google Map of the lab's address fades in. "All labs" zooms back out.
 */
export function LabsMap({ positions = {} }) {
    const labs = rawLabs.map((l) => ({ ...l, ...(positions[l.id] ?? {}) }));
    const [active, setActive] = useState(labs[0].id);
    const [zoomed, setZoomed] = useState(null);
    const [frame, setFrame] = useState(null);
    const [frameReady, setFrameReady] = useState(false);
    const timers = useRef([]);
    const frameBox = useRef(null);
    const current = labs.find((l) => l.id === active) ?? labs[0];
    const zoomLab = labs.find((l) => l.id === zoomed);
    const frameLab = labs.find((l) => l.id === frame);
    const clear = () => {
        timers.current.forEach((t) => window.clearTimeout(t));
        timers.current = [];
    };
    useEffect(() => clear, []);
    const show = (id) => {
        clear();
        setActive(id);
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        // On phones the map sits above the list: bring it into view first.
        const box = frameBox.current?.getBoundingClientRect();
        if (box && (box.top < 0 || box.bottom > window.innerHeight))
            frameBox.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
        const zoomIn = () => {
            setZoomed(id);
            timers.current.push(window.setTimeout(() => setFrame(id), reduce ? 0 : ZOOM_MS - 80));
        };
        if (zoomed && zoomed !== id) {
            // Already zoomed elsewhere: pull back out, then dive into the new city.
            setFrame(null);
            setFrameReady(false);
            setZoomed(null);
            timers.current.push(window.setTimeout(zoomIn, reduce ? 0 : ZOOM_MS - 150));
        }
        else if (!zoomed) {
            setFrameReady(false);
            zoomIn();
        }
    };
    const back = () => {
        clear();
        setFrame(null);
        setFrameReady(false);
        setZoomed(null);
    };
    // a city chip zooms the map into that city, as a pin or "View on map" does (client, 14 Dec 2026:
    // "clicking on the name of the city, will zoom the map")
    const pick = (id) => show(id);
    return (<div className="flex flex-col gap-6 lg:gap-8">
      {/* One city at a time (client, 11 Dec 2026, idea 3): the seven cities as chips, then one address card beside the
            map. Every address is still in the page: the card shows the chosen one and the chips name all seven. */}
      <div role="group" aria-label="Pick a city" className="flex flex-wrap gap-2">
        {labs.map((l) => {
            const on = l.id === active;
            return (<button key={l.id} type="button" aria-pressed={on} onClick={() => pick(l.id)} className={cn("inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-[0.9375rem] font-semibold transition-[background-color,border-color,color] duration-300 ease-v9", on ? "border-char bg-char text-white" : "border-hair bg-white text-char hover:border-char/40")}>
              {l.city}
              {l.hq ? <span className={cn("text-[0.75rem] font-medium", on ? "text-white/70" : "text-smoke")}>Head office</span> : null}
            </button>);
        })}
      </div>

    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-10">
      {/* The chosen address */}
      <AnimateIcon animateOnHover asChild>
        <article aria-live="polite" className="order-2 flex flex-col rounded-[1.5rem] bg-white p-6 shadow-v9 sm:p-8 lg:order-1 lg:min-h-[22rem]">
          <span aria-hidden className="inline-flex size-12 items-center justify-center rounded-full bg-flame text-white">
            <MapPin size={22} strokeWidth={2}/>
          </span>
          <h3 className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-[clamp(1.5rem,1.25rem+0.8vw,2rem)] leading-tight font-extrabold tracking-[-0.03em] text-char">
            {current.city}
            {current.hq ? <span className="rounded-full bg-t-yellow px-2.5 py-1 text-[0.75rem] font-semibold tracking-normal">Head office</span> : null}
          </h3>
          <p className="mt-1 text-[0.875rem] font-medium text-smoke">{current.hq ? "Learnbay head office" : "Project Innovation Lab"}</p>
          <address className="mt-5 text-[1rem] leading-relaxed text-char not-italic">{current.address}</address>
          <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-8">
            <button type="button" onClick={() => show(current.id)} className="inline-flex min-h-11 items-center gap-1.5 rounded-full bg-char px-5 text-[0.875rem] font-semibold text-white hover:bg-char/85">
              <Compass aria-hidden size={16} strokeWidth={2.2}/>
              View on map
            </button>
            <a href={current.hq ? contactFacts.hq.map : mapsSearch(current.address)} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-1 text-[0.875rem] font-semibold text-sapphire underline decoration-sapphire/30 underline-offset-[0.25em] hover:decoration-sapphire">
              Open in Google Maps
              <ArrowUpRight aria-hidden strokeWidth={2.2} className="size-3.5"/>
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </article>
      </AnimateIcon>

      {/* Map */}
      <div className="order-1 lg:order-2">
        <div ref={frameBox} className="relative mx-auto aspect-[20/21] w-full max-w-[40rem] overflow-hidden rounded-[1.75rem] bg-canvas">
          {/* Stage: dots + pins, zoomed toward the chosen city */}
          <div className="absolute inset-0 transition-transform duration-700 ease-[cubic-bezier(0.65,0,0.35,1)] will-change-transform motion-reduce:transition-none" style={{
            transform: zoomLab ? `scale(${ZOOM})` : "scale(1)",
            transformOrigin: zoomLab ? `${zoomLab.x}% ${zoomLab.y}%` : `${current.x}% ${current.y}%`,
        }}>
            {/* Dot field: one layer masked to dots, faded at the edges. The glow under it follows the active pin. */}
            <div aria-hidden className="absolute inset-0 [mask-image:radial-gradient(ellipse_80%_78%_at_50%_55%,#000_60%,transparent_100%)]">
              {/* dotted subcontinent (land only, no borders), used as a mask so the active-pin glow lights the dots */}
              <div className="absolute inset-0 bg-[#a3a39b] [mask-size:100%_100%] [mask-repeat:no-repeat]" style={{ maskImage: "url(/adlearnbay/v3/images/india-dots.svg)", WebkitMaskImage: "url(/adlearnbay/v3/images/india-dots.svg)" }}>
                <div className="absolute inset-0 transition-transform duration-700 ease-v9" style={{
            transform: `translate(${current.x - 50}%, ${current.y - 50}%)`,
            background: "radial-gradient(circle at 50% 50%, #1F4FE0 0, #1F4FE0 7%, rgb(31 79 224 / 0.45) 14%, transparent 22%)",
        }}/>
              </div>
            </div>

            {/* Pins (fade away while zoomed so the dive stays clean) */}
            <div className={cn("transition-opacity duration-300", zoomed ? "pointer-events-none opacity-0" : "opacity-100")}>
              {labs.map((l, i) => {
            const on = l.id === active;
            return (<button key={l.id} type="button" tabIndex={zoomed ? -1 : 0} aria-label={`Show ${l.city} on the map`} onClick={() => show(l.id)} onMouseEnter={() => setActive(l.id)} onFocus={() => setActive(l.id)} className="absolute block size-0 cursor-pointer" style={{ left: `${l.x}%`, top: `${l.y}%`, zIndex: on ? 3 : 2 }}>
                    <span className="absolute top-1/2 left-1/2 block size-3.5 -translate-x-1/2 -translate-y-1/2">
                      {on ? <span className="v9-pin-pulse absolute inset-0 rounded-full bg-flame" style={{ ["--d"]: `${i * 0.1}s` }}/> : null}
                      <span className={cn("absolute inset-0 rounded-full border-[0.1562rem] border-white shadow-[0_2px_6px_rgb(17_17_20/0.25)] transition-[background-color,transform] duration-300 ease-v9", on ? "scale-[1.35] bg-flame" : "bg-sapphire")}/>
                    </span>
                    <span className={cn("absolute top-1/2 -translate-y-1/2 rounded-full px-2.5 py-1 text-[0.75rem] leading-none font-semibold whitespace-nowrap shadow-[0_4px_12px_-6px_rgb(17_17_20/0.3)] transition-colors duration-300", l.side === "left" ? "right-3" : "left-3", on ? "bg-char text-white" : "bg-white text-char")}>
                      {l.city}
                    </span>
                  </button>);
        })}
            </div>
          </div>

          {/* Real map: fades in once the zoom lands */}
          {frameLab ? (<div className={cn("absolute inset-0 z-10 bg-canvas transition-opacity duration-500 ease-v9", frameReady ? "opacity-100" : "opacity-0")}>
              <iframe key={frameLab.id} title={`Google Map: Learnbay ${frameLab.hq ? "head office" : "Project Innovation Lab"}, ${frameLab.city}`} src={embedUrl(frameLab.address)} className="size-full border-0" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen onLoad={() => setFrameReady(true)}/>
            </div>) : null}

          {/* Zoomed header: city chip + back */}
          <div className={cn("absolute top-3 right-3 z-20 flex flex-col items-end gap-2 transition-[opacity,transform] duration-300 ease-v9 sm:flex-row sm:items-center", zoomed ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0")}>
            <button type="button" onClick={back} tabIndex={zoomed ? 0 : -1} className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-white px-3.5 text-[0.8125rem] font-semibold text-char shadow-[var(--shadow-v9-chip)] hover:bg-canvas">
              <ArrowLeft aria-hidden size={16} strokeWidth={2.2} animateOnHover/>
              All labs
            </button>
            {zoomLab ? (<span className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-char px-3.5 text-[0.8125rem] font-semibold text-white shadow-[var(--shadow-v9-chip)]">
                <MapPin aria-hidden size={16} strokeWidth={2.2} className="text-flame" animate loop loopDelay={1800}/>
                {zoomLab.city}
                {zoomLab.hq ? " · Head office" : ""}
              </span>) : null}
          </div>

          {/* Loading hint while the real map arrives */}
          {zoomed && !frameReady ? (<p aria-live="polite" className="absolute inset-x-0 bottom-5 z-20 text-center text-[0.75rem] font-medium text-smoke">
              Loading the map…
            </p>) : null}

          <p className={cn("absolute bottom-4 left-5 text-[0.6875rem] font-medium tracking-[0.02em] text-smoke/80 transition-opacity", zoomed && "opacity-0")}>
            Positions are approximate · Tap a city for the street map
          </p>
        </div>
      </div>
    </div>
    </div>);
}
