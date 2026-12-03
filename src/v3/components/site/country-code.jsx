"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { COUNTRIES, PINNED, countryByIso } from "@/v3/lib/countries";
import { cn } from "@/v3/lib/utils";

const pinned = PINNED.map(countryByIso);
const rest = COUNTRIES.filter((c) => !PINNED.includes(c[0]));

/** a few everyday names people type that differ from the list's names */
const ALIASES = { uae: "AE", usa: "US", us: "US", uk: "GB", england: "GB", ksa: "SA" };

function search(q) {
    const t = q.trim().toLowerCase().replace(/^\+/, "");
    if (!t)
        return [];
    const alias = ALIASES[t];
    const hits = COUNTRIES.filter(([iso, name, dial]) => name.toLowerCase().includes(t) || dial.startsWith(t) || iso.toLowerCase() === t || iso === alias);
    // best first: alias, then names starting with the text, then codes, then the rest
    const rank = ([iso, name, dial]) => (iso === alias ? 0 : name.toLowerCase().startsWith(t) ? 1 : dial === t ? 2 : dial.startsWith(t) ? 3 : 4);
    // popular markets first within a rank (so "+44" shows the United Kingdom before Guernsey)
    const pop = (iso) => (PINNED.includes(iso) ? 0 : 1);
    return hits.sort((a, b) => rank(a) - rank(b) || pop(a[0]) - pop(b[0]) || a[1].localeCompare(b[1]));
}

/**
 * Country calling-code picker for a phone field: a "+91 ▾" button that opens a small list (as wide as
 * the phone field, which must be position: relative; it opens upward near the bottom of the screen) with a
 * search box (type a country, its code or "uae", "usa", "uk"), Popular first. Keyboard: arrows,
 * Enter to choose, Escape to close. India is the default. A hidden input carries the ISO code.
 */
export function CountryCode({ iso, onChange, disabled, className, name = "country" }) {
    const [, country, dial] = countryByIso(iso);
    const [open, setOpen] = useState(false);
    const [q, setQ] = useState("");
    const [active, setActive] = useState(0);
    const [up, setUp] = useState(false);
    const [listMax, setListMax] = useState(240);
    /** the list is wider than a narrow phone field: grow rightward from its left edge when growing leftward
     *  (the default) would cross the popup's or the screen's left edge and get clipped */
    const [fromLeft, setFromLeft] = useState(false);
    const uid = useId();
    const box = useRef(null);
    const btn = useRef(null);
    const input = useRef(null);
    const list = useRef(null);

    const found = useMemo(() => search(q), [q]);
    const flat = q.trim() ? found : [...pinned, ...rest];

    // close on a click outside
    useEffect(() => {
        if (!open)
            return;
        const away = (e) => {
            if (!box.current?.contains(e.target))
                setOpen(false);
        };
        document.addEventListener("pointerdown", away);
        return () => document.removeEventListener("pointerdown", away);
    }, [open]);

    useEffect(() => {
        if (open)
            input.current?.focus({ preventScroll: true });
    }, [open]);

    // keep the highlighted row in view
    useEffect(() => {
        list.current?.querySelector(`[data-i="${active}"]`)?.scrollIntoView({ block: "nearest" });
    }, [active, open]);

    const choose = (c) => {
        onChange(c[0]);
        setOpen(false);
        setQ("");
        btn.current?.focus();
    };

    const onKey = (e) => {
        if (e.key === "ArrowDown") {
            e.preventDefault();
            setActive((i) => Math.min(flat.length - 1, i + 1));
        }
        else if (e.key === "ArrowUp") {
            e.preventDefault();
            setActive((i) => Math.max(0, i - 1));
        }
        else if (e.key === "Enter") {
            e.preventDefault();
            if (flat[active])
                choose(flat[active]);
        }
        else if (e.key === "Escape") {
            e.preventDefault();
            e.stopPropagation(); // don't close the surrounding dialog
            setOpen(false);
            btn.current?.focus();
        }
    };

    const row = (c, i) => (<li key={`${c[0]}-${i}`} id={`${uid}-o${i}`} data-i={i} role="option" aria-selected={c[0] === iso} onPointerMove={() => setActive(i)} onClick={() => choose(c)} className={cn("flex cursor-pointer items-center justify-between gap-3 rounded-[0.5rem] px-2.5 py-2 text-[0.875rem] text-char", i === active && "bg-sapphire-tint", c[0] === iso && "font-semibold")}>
      <span className="truncate">{c[1]}</span>
      <span className="shrink-0 text-smoke tabular-nums">+{c[2]}</span>
    </li>);

    return (<span ref={box} className={cn("inline-flex shrink-0 items-center self-stretch", className)}>
      <input type="hidden" name={name} value={iso}/>
      <button ref={btn} type="button" disabled={disabled} aria-haspopup="listbox" aria-expanded={open} aria-label={`Country code: ${country} +${dial}. Change country`} onClick={() => {
            setActive(0);
            if (!open) {
                // open upward when there's no room below the phone field, inside a popup or on the page
                const field = box.current?.parentElement?.getBoundingClientRect();
                const host = box.current?.closest("dialog, [role='dialog']")?.getBoundingClientRect();
                if (field) {
                    // room inside the popup (or the screen), less an 8px gap and a little breathing space
                    const below = Math.min(host?.bottom ?? Infinity, window.innerHeight) - field.bottom - 16;
                    // on the page, the sticky header and section menu cover the top of the screen
                    const covered = host ? 0 : Math.max(0, ...[...document.querySelectorAll("header, nav[aria-label]")].filter((el) => /fixed|sticky/.test(getComputedStyle(el).position)).map((el) => el.getBoundingClientRect().bottom).filter((b) => b < window.innerHeight / 2));
                    const above = field.top - Math.max(host?.top ?? 0, covered) - 16;
                    const goUp = below < 320 && above > below;
                    setUp(goUp);
                    // the search box (about 64px with padding) always shows; the list shrinks to the room left
                    setListMax(Math.max(112, Math.min(240, (goUp ? above : below) - 80)));
                    // the list is at least 16.5rem wide; right-aligned it starts this far left of the field's right edge
                    const listW = Math.max(field.width, 16.5 * parseFloat(getComputedStyle(document.documentElement).fontSize || "16"));
                    const leftEdge = Math.max(host?.left ?? 0, 0) + 8;
                    setFromLeft(field.right - listW < leftEdge);
                }
            }
            setOpen((o) => !o);
        }} className="inline-flex h-full items-center gap-1 tabular-nums outline-none">
        +{dial}
        <svg viewBox="0 0 24 24" aria-hidden className={cn("size-3.5 opacity-70 transition-transform", open && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round">
          <path d="m6 9 6 6 6-6"/>
        </svg>
      </button>

      {open ? (
        // anchored to the phone field (its positioned parent), at least 16.5rem wide: from its right edge, growing
        // leftward into the form (so it never spills off the right side), unless that would cross the popup's or
        // the screen's left edge; then from its left edge, growing rightward (narrow two-column popup forms)
        <div className={cn("absolute z-50 w-full min-w-[16.5rem] max-w-[calc(100vw-2rem)] rounded-[0.875rem] bg-white p-2 text-left font-normal shadow-[0_18px_40px_-14px_rgb(17_17_20/0.4)] ring-1 ring-hair", fromLeft ? "left-0" : "right-0", up ? "bottom-[calc(100%+0.5rem)]" : "top-[calc(100%+0.5rem)]")}>
          <div className="relative">
            <svg viewBox="0 0 24 24" aria-hidden className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-smoke" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7"/>
              <path d="m20 20-3.5-3.5"/>
            </svg>
            <input ref={input} type="text" role="combobox" aria-expanded aria-controls={`${uid}-list`} aria-activedescendant={flat.length ? `${uid}-o${active}` : undefined} aria-label="Search country or code" placeholder="Search country or code" autoComplete="off" value={q} onChange={(e) => {
                setQ(e.target.value);
                setActive(0);
            }} onKeyDown={onKey} className="h-10 w-full rounded-[0.625rem] border border-[#dfe2e8] bg-[#fafaf8] pr-3 pl-8 text-[0.875rem] text-char outline-none focus:border-sapphire focus:bg-white"/>
          </div>
          <ul ref={list} id={`${uid}-list`} role="listbox" aria-label="Countries" className="mt-1.5 list-none overflow-y-auto overscroll-contain p-0" style={{ maxHeight: listMax }}>
            {q.trim() ? (found.length ? (found.map(row)) : (<li className="px-2.5 py-3 text-[0.875rem] text-smoke">No country matches &ldquo;{q.trim()}&rdquo;</li>)) : (<>
                <li role="presentation" className="px-2.5 pt-1.5 pb-1 text-[0.6875rem] font-bold tracking-[0.08em] text-smoke uppercase">
                  Popular
                </li>
                {pinned.map((c, i) => row(c, i))}
                <li role="presentation" className="mt-1 border-t border-hair px-2.5 pt-2.5 pb-1 text-[0.6875rem] font-bold tracking-[0.08em] text-smoke uppercase">
                  All countries
                </li>
                {rest.map((c, i) => row(c, i + pinned.length))}
              </>)}
          </ul>
        </div>) : null}
    </span>);
}
