// Scope the source site's compiled CSS under one CSS-module root class for learnbay_v3.
// usage: node scope-css.js out.module.css in1.css in2.css ...
const postcss = require("postcss");
const fs = require("fs");
const [out, ...inputs] = process.argv.slice(2);

const root = postcss.root();
for (const f of inputs) postcss.parse(fs.readFileSync(f, "utf8")).each((n) => root.append(n.clone()));

const warn = (...a) => { if (!(a[0] === "nesting selector" && a[1].includes("\\&"))) console.error("WARN", ...a); };
const inKeyframes = (n) => { for (let p = n.parent; p; p = p.parent) if (p.type === "atrule" && /keyframes$/.test(p.name)) return true; return false; };
const inAtRule = (n, re) => { for (let p = n.parent; p; p = p.parent) if (p.type === "atrule" && re.test(p.name)) return true; return false; };

// 0. Tailwind source directives a package's CSS left uncompiled in the build (@theme, @utility, ...): browsers
// drop them, and Next's production CSS minifier fails on them ("Double colon") (FDE Career Transition, 23 Dec 2026)
root.walkAtRules(/^(theme|utility|custom-variant|tailwind|variant|source|plugin|config|reference|apply)$/, (a) => a.remove());

// 1. fonts come from next/font in learnbay_v3 (same families, same --font-* variables)
root.walkAtRules("font-face", (a) => a.remove());
root.walkRules((r) => { if (/plus_jakarta_sans|instrument_serif/.test(r.selector)) r.remove(); });

// 1b. pictures live on the CDN here; the site itself serves no /images/ from the reference's public folder
const ASSET = "https://d32and0ii3b8oy.cloudfront.net/adlearnbay/v3";
root.walkDecls((d) => { if (d.value.includes("/images/")) d.value = d.value.replace(/url\((["']?)\/images\//g, `url($1${ASSET}/images/`); });

// 2. inline theme vars that carry keyframe names (CSS modules hash keyframes; names hidden in vars would not follow)
const themeVars = {};
root.walkDecls(/^--animate-/, (d) => { themeVars[d.prop] = d.value; });
root.walkDecls(/^animation(-name)?$/, (d) => {
  d.value = d.value.replace(/var\((--animate-[\w-]+)\)/g, (m, v) => themeVars[v] ?? m);
});

// 3. flatten cascade layers (unlayered source CSS must keep beating layered; learnbay_v3's own unlayered CSS must not beat ours)
const order = [];
const buckets = {};
const unlayered = [];
root.each((n) => {
  if (n.type === "atrule" && n.name === "layer") {
    if (!n.nodes) { n.params.split(",").map((s) => s.trim()).forEach((l) => { if (!order.includes(l)) order.push(l); }); return; }
    const l = n.params.trim();
    if (!order.includes(l)) order.push(l);
    (buckets[l] ??= []).push(...n.nodes.map((c) => { const k = c.clone(); k.raws.lb3layer = l; return k; }));
  } else { const k = n.clone(); k.raws.lb3layer = "unlayered"; unlayered.push(k); }
});
const flat = postcss.root();
for (const l of order) (buckets[l] ?? []).forEach((n) => flat.append(n));
unlayered.forEach((n) => flat.append(n));
flat.walkAtRules("layer", (a) => warn("nested @layer", a.params));
flat.walkRules((r) => { if (r.selector.includes("&")) warn("nesting selector", r.selector); });

// 4. selectors
const ROOT = ".root";
const HTML_ONLY = new Set(["overflow", "overflow-x", "overflow-y", "touch-action", "scroll-behavior"]);
const htmlRules = []; // [{ media, decls }]
const isDocRoot = (s) => /^(?:(?::root|:host|html|body)(?::has\([^)]*\))?\s*)+$/.test(s.trim());
// Cascade layers emulated with specificity: each later layer's scope prefix carries more ID weight
// (`.root:is(.root, #x#x#x)` matches the same elements as `.root`). Source selectors use at most one id,
// so a gap of 3 ids keeps every later layer ahead. !important runs the other way (earlier layers win).
const NORMAL = { properties: 0, theme: 0, base: 0, components: 3, utilities: 6, unlayered: 9 };
const IMPORTANT = { properties: 9, theme: 9, base: 9, components: 6, utilities: 3, unlayered: 0 };
const prefix = (ids) => (ids ? `${ROOT}:is(${ROOT}, ${"#lb3".repeat(ids)})` : ROOT);
const layerOf = (n) => { let t = n; while (t.parent && t.parent.type !== "root") t = t.parent; return t.raws.lb3layer ?? "unlayered"; };
const mainEl = (s) => s.replace(/(^|[\s>+~(,])main(?=[\s>+~.:\[#)]|$)/g, "$1div:where(#main)");
flat.walkRules((r) => {
  if (inKeyframes(r) || r.raws.lb3done) return;
  const sels = [];
  const raw = [];
  let docRoot = false;
  const docHas = []; // the :has() conditions of html/body/:root selectors (":root:has(.cv2)": only on that design's pages)
  for (let s of r.selectors) {
    s = s.trim();
    if (/^body\s*>\s*footer/.test(s)) continue; // the source's own footer (not used here)
    if (isDocRoot(s)) { docRoot = true; docHas.push(...(s.match(/:has\([^)]*\)/g) ?? [])); continue; }
    if (/(^|[\s>+~(,])(html|body|:root|:host)\b/.test(s)) warn("unhandled root selector", s);
    raw.push(mainEl(s));
  }
  const layer = layerOf(r);
  raw.forEach((x) => sels.push(`${prefix(NORMAL[layer])} :global(${x})`));
  if (!docRoot && raw.length && NORMAL[layer] !== IMPORTANT[layer] && r.some((d) => d.type === "decl" && d.important)) {
    const imp = postcss.rule({ selectors: raw.map((x) => `${prefix(IMPORTANT[layer])} :global(${x})`) });
    imp.raws.lb3done = true;
    r.each((d) => { if (d.type === "decl" && d.important) imp.append(d.clone()); });
    r.each((d) => { if (d.type === "decl" && d.important) d.remove(); });
    r.after(imp);
  }
  if (docRoot) {
    // html/body/:root rules: inherited + visual props go on the scope root; document-only props go on <html>/<body>
    const docDecls = [];
    r.walkDecls((d) => { if (HTML_ONLY.has(d.prop)) { docDecls.push(d.clone()); d.remove(); } });
    if (docDecls.length) {
      const media = [];
      for (let p = r.parent; p && p.type !== "root"; p = p.parent) media.unshift(`@${p.name} ${p.params}`);
      htmlRules.push({ media, decls: docDecls });
    }
    // keep the source's specificity order: ":root:has(.v9) body" out-ranks plain "body"
    const hi = r.selectors.some((x) => /:has\(/.test(x) && isDocRoot(x));
    // and keep the condition itself: ":root:has(.cv2)" and ":root:has(.dsv)" set the same variables for different
    // designs, so dropping it let the last one win (Cloud & DevOps Masters V3, 18 Dec 2026)
    const cond = [...new Set(docHas)].filter((h) => !/^:has\(\.v9\)$/.test(h));
    // (the condition's own classes are the page's, so :global: a CSS module would rename them)
    if (hi && cond.length) cond.forEach((h) => sels.unshift(`${ROOT}${ROOT}:has(:global(${h.slice(5, -1)}))`));
    else sels.unshift(hi ? `${ROOT}${ROOT}` : ROOT);
    // the <html> font-size is the fluid root size itself
    r.walkDecls("font-size", (d) => { if (/^clamp\(\.9375rem/.test(d.value)) d.value = "var(--lb3-rem)"; });
    r.walkDecls("scroll-padding-top", (d) => d.remove());
  }
  if (!sels.length || !r.nodes.length) { r.remove(); return; }
  r.selectors = sels;
});

// 5. rem -> the source's fluid root size (its <html> font-size), without touching learnbay_v3's <html>
const REM = /(^|[^\w.-])(-?)(\d*\.?\d+)rem\b/g;
flat.walkDecls((d) => {
  if (REM.test(d.value)) d.value = d.value.replace(REM, (m, pre, sign, n) => `${pre}calc(${sign}${n} * var(--lb3-rem))`);
  REM.lastIndex = 0;
});

// container queries resolve rem against the root element's font-size (the source's fluid size), unlike media queries
flat.walkAtRules("container", (a) => {
  a.params = a.params.replace(/(-?\d*\.?\d+)rem\b/g, (m, n) => `calc(${n} * clamp(.9375rem, .759rem + .268vw, 1.25rem))`);
});

// 6. assemble
const head = postcss.parse(`
/* Generated by scope-css.js from the source site's compiled CSS. Do not edit by hand: re-run the script. */
${ROOT} {
  --lb3-rem: clamp(.9375rem, .759rem + .268vw, 1.25rem);
}
/* learnbay_v3's globals.css styles bare h1-h6 / p / iframe; inside the cloned page they inherit as in the source */
${ROOT} :global(:where(h1, h2, h3, h4, h5, h6, p)) { color: inherit; }
${ROOT} :global(:where(p)) { font-size: inherit; }
${ROOT} :global(:where(iframe)) { border-radius: 0; }
`);
const tail = postcss.parse(`
/* learnbay_v3: the site header is learnbay_v3's fixed Navbar (80px, 60px up to 1070px), so the source's
   --nav-h (sticky offsets, anchor padding) follows it */
${ROOT}${ROOT} { --nav-h: 80px; padding-top: calc(var(--nav-h) + 1.5 * var(--lb3-rem)); padding-bottom: calc(3 * var(--lb3-rem)); }
@media (max-width: 1070px) { ${ROOT}${ROOT} { --nav-h: 60px; } }
:global(html):has(${ROOT}) { scroll-padding-top: calc(80px + 1.5 * clamp(.9375rem, .759rem + .268vw, 1.25rem)); }
@media (max-width: 1070px) { :global(html):has(${ROOT}) { scroll-padding-top: calc(60px + 1.5 * clamp(.9375rem, .759rem + .268vw, 1.25rem)); } }
/* dialogs portalled into the page root must sit above the fixed Navbar (z-index 1002) */
.portal { position: relative; z-index: 1003; }
/* the blog's reading-progress bar runs along the very top, over the Navbar, as it does over the source header */
${prefix(10)} :global(.ar-progress) { z-index: 1003; }
/* the phone/tablet sticky bar (Book a Demo + WhatsApp) is on screen from the first paint, so the page keeps room
   for it at the very bottom and the footer's last line is never hidden under it */
@media (max-width: 1023.98px) {
  :global(body):has(${ROOT}) { padding-bottom: calc(76px + env(safe-area-inset-bottom)); }
}
/* the counselling popup on phones (client, 4 Dec 2026: "fit it in a screen"): a slim trust strip (learners and the
   partner logos in one row, no rating line or partners label) and a tighter form, so the whole form shows without
   scrolling. Desktop is unchanged. */
@media (max-width: 767.98px) {
  ${prefix(12)} :global(.lb3-dlg-aside) { min-height: 0; padding: 12px 16px; }
  ${prefix(12)} :global(.lb3-dlg-rating), ${prefix(12)} :global(.lb3-dlg-plabel) { display: none; }
  ${prefix(12)} :global(.lb3-dlg-partners) { padding: 8px 10px; border-radius: 12px; }
  ${prefix(12)} :global(.lb3-dlg-aside .mt-4) { margin-top: 10px; }
  ${prefix(12)} :global(.lb3-dlg-plist) { margin-top: 0; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 8px; }
  ${prefix(12)} :global(.lb3-dlg-plist img) { max-height: 18px !important; }
  ${prefix(12)} :global(.lb3-dlg-form) { padding: 14px 18px 16px; }
  ${prefix(12)} :global(.lb3-dlg-desc) { margin-bottom: 6px; padding-right: 0; font-size: 13px; line-height: 1.4; }
  ${prefix(12)} :global(.lb3-dlg-close) { top: 8px; right: 8px; width: 36px; height: 36px; }
  ${prefix(12)} :global(.lb3-dlg-form form) { gap: 12px; }
  ${prefix(12)} :global(.lb3-dlg-form form h2) { font-size: 20px; }
  ${prefix(12)} :global(.lb3-dlg-form form > .grid) { row-gap: 10px; }
  ${prefix(12)} :global(.lb3-dlg-form .v9-label) { margin-bottom: 4px; font-size: 13px; }
  ${prefix(12)} :global(.lb3-dlg-form .v9-field), ${prefix(12)} :global(.lb3-dlg-form .min-h-12) { min-height: 42px; }
  ${prefix(12)} :global(.lb3-dlg-form .min-h-10) { min-height: 34px; }
  ${prefix(12)} :global(.lb3-dlg-form form p.text-center) { font-size: 11.5px; line-height: 1.4; }
}
/* short phones (under 700 px tall): the heading says it all, so the line above it goes */
@media (max-width: 767.98px) and (max-height: 700px) {
  ${prefix(12)} :global(.lb3-dlg-desc) { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); margin: 0; }
}
`);
for (const { media, decls } of htmlRules) {
  let rule = postcss.rule({ selector: `:global(html):has(${ROOT}), :global(body):has(${ROOT})` });
  decls.forEach((d) => rule.append(d));
  let node = rule;
  for (const m of [...media].reverse()) {
    const [, name, params] = m.match(/^@(\S+)\s*(.*)$/);
    const a = postcss.atRule({ name, params });
    a.append(node);
    node = a;
  }
  tail.append(node);
}
const result = postcss.root();
[head, flat, tail].forEach((r) => r.each((n) => result.append(n.clone())));
fs.writeFileSync(out, result.toString());
console.error("layers:", order.join(","), "| html rules:", htmlRules.length, "| bytes:", result.toString().length);
