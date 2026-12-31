"use client";
import { useEffect, useRef, useState } from "react";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { ArrowLeft, ArrowRight, BookOpen, Briefcase, Building2, ChevronRight, Rocket, Search, Sparkles, Star, X } from "./icons";
import { CourseFinder, menuIcon, ProgramLine, useCourseFinder } from "./course-finder";
import { Dot } from "./icons";
import { hireLink, logo, NAV_PORTAL_ID, navLinks } from "./nav-data";
import { menuCategories } from "./menu";
import { cn } from "@/v3/lib/utils";
/** the links share one row, so their names are one word shorter on phones */
const shortLabel = { "Career services": "Career", "Success stories": "Stories" };
const linkIcon = { "Career services": Briefcase, "Success stories": Star, Blogs: BookOpen, "AI Co-lab": Rocket };
/**
 * Phone and tablet menu, on one screen without scrolling (client, 31 Dec 2026). Phones: the four categories; a tap opens
 * that category's programs in their place, with a way back. Tablets: categories and programs side by side, as on a desktop.
 * Below: the course finder's row (it opens as a bottom sheet) and the site links; the callback CTA is pinned at the bottom.
 * Loaded on the first tap so Base UI's dialog stays out of the first bundle.
 */
export default function MobileMenu({ open, onOpenChange, onCounsel }) {
    const [cat, setCat] = useState(menuCategories[0].id);
    /** phones: a category's programs are shown in place of the categories */
    const [inside, setInside] = useState(false);
    const [ask, setAsk] = useState(false);
    const sheet = useRef(null);
    const opener = useRef(null);
    const back = useRef(null);
    const finder = useCourseFinder((category, m) => {
        setCat(category);
        if (m)
            setInside(true);
        if (m && !m.program)
            setAsk(false);
    });
    const { match } = finder;
    // focus goes into the finder, and back to its button (or, on the smallest phones, to the open category)
    const asked = useRef(false);
    useEffect(() => {
        if (ask)
            sheet.current?.querySelector("button")?.focus();
        else if (asked.current)
            (opener.current?.offsetParent ? opener : back).current?.focus({ preventScroll: true });
        asked.current = ask;
    }, [ask]);
    // on phones the row that was tapped is gone: focus moves with the visitor, in and out of a category
    const enter = (id) => {
        setCat(id);
        setInside(true);
        requestAnimationFrame(() => back.current?.offsetParent && back.current.focus({ preventScroll: true }));
    };
    const leave = () => {
        setInside(false);
        requestAnimationFrame(() => document.getElementById(`sheet-tab-${cat}`)?.focus({ preventScroll: true }));
    };
    const change = (v) => {
        if (!v) {
            setAsk(false);
            setInside(false);
        }
        onOpenChange(v);
    };
    const close = () => change(false);
    const list = (items, label, roles, lit = false) => (<ul className={cn("grid", roles ? "gap-1 lg:grid-cols-2 lg:gap-x-4" : "gap-2.5 max-md:[@media(max-height:38rem)]:gap-1.5")} aria-label={label} data-best={lit || undefined}>
      {items.map((p) => {
            const best = match?.program?.id === p.id;
            return (<li key={p.id}>
            <a href={p.href} onClick={close} data-best={best || undefined} className={cn("pm-item flex h-full min-h-12 justify-center rounded-r-[0.875rem] border-l-[3px] border-sapphire/35 py-1 pr-2 pl-3 active:bg-canvas max-[23rem]:pr-0 max-[23rem]:pl-2.5", roles ? "items-center justify-between gap-3 max-md:[@media(max-height:38rem)]:min-h-9 max-md:[@media(max-height:38rem)]:py-0" : "flex-col", (best || lit) && "border-sapphire bg-sapphire-tint")}>
              {/* sized so that every name keeps one line on a small phone */}
              <span className="block text-[clamp(0.8125rem,3.6vw,0.9375rem)] leading-tight font-semibold tracking-[-0.01em]">{p.title}</span>
              <ProgramLine program={p} best={best}/>
            </a>
          </li>);
        })}
    </ul>);
    return (<DialogPrimitive.Root open={open} onOpenChange={(v, details) => {
            // Escape closes the finder first, then the menu
            if (!v && ask && details.reason === "escape-key")
                setAsk(false);
            else
                change(v);
        }}>
      <DialogPrimitive.Portal container={typeof document !== "undefined" ? document.getElementById(NAV_PORTAL_ID) : undefined}>
        <DialogPrimitive.Popup className="pm--sheet v9 fixed inset-0 z-[400] flex flex-col bg-canvas text-char transition-[opacity,translate] duration-250 ease-out data-[ending-style]:translate-y-2 data-[ending-style]:opacity-0 data-[starting-style]:translate-y-2 data-[starting-style]:opacity-0 xl:hidden">
          <DialogPrimitive.Title className="visually-hidden">Menu</DialogPrimitive.Title>

          <div inert={(ask) ? "" : undefined} className="flex min-h-0 flex-1 flex-col">
            {/* top bar */}
            <div className="flex h-16 shrink-0 items-center justify-between px-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo.src} alt="Learnbay" width={logo.width} height={logo.height} className="h-6 w-auto"/>
              <DialogPrimitive.Close className="inline-flex size-12 items-center justify-center rounded-full bg-white shadow-[var(--shadow-v9-chip)]" aria-label="Close menu">
                <X aria-hidden strokeWidth={1.9} className="size-5"/>
              </DialogPrimitive.Close>
            </div>

            <nav aria-label="Mobile" className="flex min-h-0 flex-1 flex-col gap-2.5 overflow-y-auto overscroll-contain px-3 pb-2.5">
              {/* programs */}
              <section aria-label="Programs" className={cn("rounded-[1.5rem] bg-white shadow-[var(--shadow-v9)] md:grid md:shrink-0 md:grid-cols-[19rem_minmax(0,1fr)] md:overflow-hidden", !inside && "max-md:flex max-md:max-h-[22.5rem] max-md:flex-1 max-md:flex-col")}>
                <ul className={cn("flex flex-col p-2 md:gap-1 md:border-r md:border-hair md:bg-[#f7f7f4] md:p-3", inside ? "max-md:hidden" : "max-md:flex-1")}>
                  {menuCategories.map((c) => {
            const Icon = menuIcon[c.icon];
            const on = c.id === cat;
            return (<li key={c.id} className="flex flex-1 border-hair max-md:not-first:border-t">
                        <button type="button" id={`sheet-tab-${c.id}`} aria-controls={`sheet-pane-${c.id}`} onClick={() => enter(c.id)} className={cn("flex min-h-12 w-full items-center gap-3 px-2 py-1 text-left md:min-h-16 md:rounded-[1rem] md:px-3", on && "md:bg-white md:shadow-[var(--shadow-v9-chip)]")}>
                          <span aria-hidden className={cn("inline-flex size-9 shrink-0 items-center justify-center rounded-[0.75rem] bg-sapphire/10 text-sapphire", on && "md:bg-sapphire md:text-white")}>
                            <Icon strokeWidth={1.9} className="size-[1.125rem]"/>
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-[0.9375rem] leading-tight font-bold tracking-[-0.01em]">{c.label}</span>
                            <span className="mt-px block text-[0.8125rem] leading-tight text-smoke">{c.blurb}</span>
                          </span>
                          <ChevronRight aria-hidden strokeWidth={2} className="size-4 shrink-0 text-smoke"/>
                        </button>
                      </li>);
        })}
                </ul>
                {menuCategories.map((c) => (<div key={c.id} id={`sheet-pane-${c.id}`} hidden={c.id !== cat} className={cn("p-3 pb-4 md:p-5", inside ? "v9-menu-in" : "max-md:hidden")}>
                    <div className="mb-2 flex items-center gap-1.5 max-md:[@media(max-height:38rem)]:mb-0">
                      <button ref={c.id === cat ? back : undefined} type="button" aria-label="All programs" onClick={leave} className="pm-back -my-1 -ml-1.5 inline-flex size-12 shrink-0 items-center justify-center rounded-full text-sapphire active:bg-canvas md:hidden">
                        <ArrowLeft aria-hidden strokeWidth={2} className="size-5"/>
                      </button>
                      <p className="text-[1.0625rem] leading-tight font-bold tracking-[-0.015em]">{c.label}</p>
                    </div>
                    {c.groups.map((g, i) => (<section key={g.label} aria-label={g.label}>
                        <p className={cn("pb-1.5 text-[0.8125rem] font-semibold text-smoke", i > 0 && "mt-2.5 border-t border-hair pt-2 max-md:[@media(max-height:38rem)]:mt-1.5 max-md:[@media(max-height:38rem)]:pt-1", "max-md:[@media(max-height:38rem)]:pb-0.5")}>{g.label}</p>
                        {list(g.items, g.label, !!g.roles, !!g.roles && !!match && !match.program && match.category === c.id)}
                      </section>))}
                  </div>))}
              </section>

              {/* the course finder; the smallest phones give its room to an open category */}
              <button ref={opener} type="button" onClick={() => setAsk(true)} className={cn("pm-ask flex min-h-[3.75rem] shrink-0 items-center gap-3 rounded-[1.25rem] bg-sapphire-tint px-4 py-2 text-left", inside && "max-md:[@media(max-height:43rem)]:hidden")}>
                <span aria-hidden className="inline-flex size-9 shrink-0 items-center justify-center rounded-[0.75rem] bg-sapphire text-white">
                  <Search strokeWidth={2} className="size-[1.125rem]"/>
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[0.8125rem] leading-tight text-smoke">Not sure which program fits?</span>
                  <span className="mt-px block text-[0.9375rem] leading-tight font-bold tracking-[-0.01em] text-sapphire">Find your course</span>
                </span>
                <ArrowRight aria-hidden strokeWidth={2} className="size-4 shrink-0 text-sapphire"/>
              </button>

              {/* site links */}
              <ul className={cn("flex shrink-0 rounded-[1.25rem] bg-white p-1.5 shadow-[var(--shadow-v9)]", inside && "max-md:[@media(max-height:49.5rem)]:hidden")}>
                {[...navLinks, { ...hireLink, out: true }].map((l) => {
            const out = "out" in l;
            const Icon = out ? Building2 : (linkIcon[l.label] ?? Sparkles);
            return (<li key={l.href} className="flex-auto md:flex-1">
                      <a href={l.href} onClick={close} aria-label={l.label} {...(out ? { target: "_blank", rel: "noopener" } : null)} className="flex h-full min-h-[3.75rem] flex-col items-center justify-center gap-1.5 rounded-[0.875rem] px-1 py-2 text-center active:bg-canvas">
                        <Icon aria-hidden strokeWidth={1.9} className="size-5 shrink-0 text-sapphire"/>
                        <span className="text-[0.8125rem] leading-tight font-semibold whitespace-nowrap max-[23rem]:text-[0.75rem] md:hidden">{shortLabel[l.label] ?? l.label}</span>
                        <span className="text-[0.875rem] leading-tight font-semibold max-md:hidden">{l.label}</span>
                      </a>
                    </li>);
        })}
              </ul>
            </nav>

            {/* pinned CTA */}
            <div className="shrink-0 border-t border-hair bg-canvas/95 p-2.5 px-3 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur">
              <button type="button" className="pm-call v9-cta w-full justify-between" onClick={() => {
            close();
            onCounsel();
        }}>
                Get Expert Callback
                <Dot icon="phone"/>
              </button>
            </div>
          </div>

          {ask ? (<>
              <div aria-hidden className="absolute inset-0 bg-char/55" onClick={() => setAsk(false)}/>
              <div ref={sheet} role="dialog" aria-label="Find your course" className="pm-find v9-menu-in absolute inset-x-0 bottom-0 mx-auto max-h-full max-w-[34rem] overflow-y-auto overscroll-contain rounded-t-[1.75rem] bg-[#f7f7f4] p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
                <div className="mb-2 flex items-center justify-between gap-3">
                  <p className="text-[1.25rem] leading-tight font-bold tracking-[-0.015em]">Find your course</p>
                  <button type="button" aria-label="Close" onClick={() => setAsk(false)} className="-mr-1 inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-white shadow-[var(--shadow-v9-chip)]">
                    <X aria-hidden strokeWidth={1.9} className="size-5"/>
                  </button>
                </div>
                <CourseFinder finder={finder} onNavigate={close} large/>
              </div>
            </>) : null}
        </DialogPrimitive.Popup>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>);
}
