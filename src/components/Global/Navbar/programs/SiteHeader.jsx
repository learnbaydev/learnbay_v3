"use client";

import dynamic from "next/dynamic";
import { Plus_Jakarta_Sans } from "next/font/google";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/v3/lib/utils";
import { ChevronDown, Dot, Menu } from "./icons";
import { hireLink, logo, NAV_PORTAL_ID, navLinks } from "./nav-data";
import { ProgramsMenu } from "./programs-menu";
import styles from "./site-header.module.css";

const MobileMenu = dynamic(() => import("./mobile-menu"), { ssr: false });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"], display: "swap" });

const link =
  "inline-flex min-h-10 items-center gap-1 whitespace-nowrap rounded-full px-3 text-[0.9375rem] font-medium text-char transition-colors duration-200 hover:bg-canvas min-[1360px]:px-4";

/*
 * The site header and Programs menu (reference branch A2P2-31-Dec, 31 Dec 2026). The bar keeps this site's heights
 * (80px, 60px up to 1070px): every page's top spacing and sticky sub-menus are set to them. "Get Expert Callback" opens
 * the page's own counselling form (Navbar.js). Its styles are site-header.module.css, made by scripts/v3/nav-css.js.
 */
export default function SiteHeader({ onCounsel }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [sheet, setSheet] = useState({ mounted: false, open: false });
  const [scrolled, setScrolled] = useState(false);
  const wrapRef = useRef(null);
  const triggerRef = useRef(null);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 12);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onPointer = (e) => {
      if (!wrapRef.current?.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  return (
    <div className={`${styles.root} ${jakarta.variable}`}>
      <div className="v9">
        <header
          className={cn(
            styles.bar,
            "transition-[background-color,box-shadow] duration-300",
            scrolled || menuOpen ? "bg-canvas/90 shadow-[0_1px_0_rgb(17_17_20/0.06)] backdrop-blur-md" : "bg-canvas",
          )}
        >
          <div
            ref={wrapRef}
            className="relative mx-auto flex h-full w-[min(112.5rem,calc(100%-2*clamp(0.5rem,1.1vw,1rem)))] items-center justify-between gap-4 px-[clamp(0.5rem,2.4vw,2.5rem)]"
            onBlur={(e) => {
              // only when focus lands outside: a click on the menu's own blank space moves it nowhere
              if (menuOpen && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setMenuOpen(false);
            }}
          >
            <a href="/" className="inline-flex min-h-11 items-center" aria-label="Learnbay home">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={logo.src} alt="Learnbay" width={logo.width} height={logo.height} className="h-6 w-auto sm:h-7" fetchpriority="high" />
            </a>

            <nav aria-label="Main" className="absolute left-1/2 hidden w-max -translate-x-1/2 items-center gap-0.5 rounded-full bg-white p-1 shadow-[0_1px_2px_rgb(17_17_20/0.05)] ring-1 ring-hair xl:flex">
              <button
                ref={triggerRef}
                type="button"
                className={cn(link, menuOpen && "bg-canvas")}
                aria-expanded={menuOpen}
                aria-controls="courses-menu"
                onClick={() => setMenuOpen((v) => !v)}
              >
                Programs
                <ChevronDown aria-hidden strokeWidth={2} className={cn("size-4 transition-transform duration-200", menuOpen && "rotate-180")} />
              </button>
              {navLinks.map((l) => (
                <a key={l.href} href={l.href} className={link}>
                  {l.label}
                </a>
              ))}
              <a href={hireLink.href} target="_blank" rel="noopener" className={link}>
                {hireLink.label}
              </a>
            </nav>

            <div className="flex items-center gap-1.5">
              <button type="button" onClick={() => onCounsel?.()} aria-haspopup="dialog" className="v9-cta v9-cta--sm max-[379px]:pl-3.5">
                <span className="sm:hidden">Callback</span>
                <span className="max-sm:hidden">Get Expert Callback</span>
                <Dot icon="phone" />
              </button>
              <button
                type="button"
                className="inline-flex size-11 items-center justify-center rounded-full text-char transition-colors hover:bg-white xl:hidden"
                aria-label="Open menu"
                aria-haspopup="dialog"
                onClick={() => setSheet({ mounted: true, open: true })}
              >
                <Menu aria-hidden strokeWidth={1.75} className="size-6" />
              </button>
            </div>

            {/* always in the HTML, so every program link can be crawled; shown on demand */}
            <div
              id="courses-menu"
              hidden={!menuOpen}
              className="absolute top-[calc(100%+0.375rem)] left-1/2 hidden w-[min(72rem,calc(100%-2*clamp(0.5rem,2.4vw,2.5rem)))] -translate-x-1/2 xl:block"
            >
              <div className="v9-menu-in">
                <ProgramsMenu
                  onNavigate={() => setMenuOpen(false)}
                  onCounsel={() => {
                    setMenuOpen(false);
                    onCounsel?.();
                  }}
                />
              </div>
            </div>
          </div>
        </header>
        {sheet.mounted ? (
          <MobileMenu open={sheet.open} onOpenChange={(v) => setSheet((s) => ({ ...s, open: v }))} onCounsel={() => onCounsel?.()} />
        ) : null}
      </div>
      <div id={NAV_PORTAL_ID} className={styles.sheet} />
    </div>
  );
}
