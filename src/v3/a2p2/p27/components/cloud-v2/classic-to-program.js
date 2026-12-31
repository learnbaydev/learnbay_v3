import { mentorsLive } from "@/v3/a2p2/p27/content/people";
import { genaiAgenticAiProgram } from "@/v3/a2p2/content/programs/genai-agentic-ai-program";
/**
 * Cloud & DevOps V2 (15 Dec 2026): two of the nine Cloud & DevOps courses are stored as ClassicPage
 * (content/program-classic/aws-cloud-computing-and-devops.ts and cloud-computing-and-devops-certification-program.ts).
 * This turns one into the ProgramPage that ProgramPageV9 renders, so both run through the same V2 page as the other
 * seven. Every string is the classic data's own, verbatim; nothing is written here. The only things this file adds
 * are formatting: list joins, an ordinal where the live data has none, and an ISO duration.
 *
 * Mapping (ProgramPage field <- classic data):
 * - slug, interest, meta, breadcrumb <- the same fields.
 * - hero.h1, tagline, points, certLabel, certLogos, facts <- hero (the classic hero's `sub` and `counselLabel` have no
 *   ProgramPage slot). The "program at a glance" card (`glance`) lists the syllabus terms, which are in `syllabus`.
 * - alumni <- "careerPro": h2Before = its "Get Hired At" line, logos = its company logo image; no number, no cta.
 * - overview <- the "stats" strip, the "careerPro" points and the "journey" steps. ProgramPageV9 reads stats[0..3] and
 *   cards[0..3] before it decides whether to show the Learn / Build / Ship / Get hired story, so both are always four
 *   long (padded with empty strings). The classic data does not fit the story's slots, so the V2 page must pass
 *   `noStory`. One value still shows with `noStory`: stats[2] is a row of the fee section's Live Online / Hybrid table
 *   (label, or "Subscription" when empty), so stats[2] is the careerPro point "3 Years Flexible Sub."; the strip's
 *   three items fill stats 0, 1 and 3 in live order.
 * - why <- "highlights" (heading and items), then "whoFor" as one more item (its heading; its items as
 *   "label: body" in `list`). Only shown when the page does not pass its own `why`.
 * - placement <- "careerTabs": the H2 split before its "with" ("... with " / "Career Services"), one card per tab
 *   (title, the tab's points joined), icons briefcase / interview / resume / calls in tab order.
 * - stories <- "ratings": h2 = its first heading ("Hear it from Alumni"), sub, ratingsH3 = its title. A non-empty h2
 *   shows the shared Real Stories section.
 * - mentors <- "mentors": heading, sub, and the people whose names match content/people.ts `mentorsLive` exactly
 *   (all seven do), with that photo. ProgramPageV9 itself draws the mentors from `mentorsLive`.
 * - projects <- "projects": heading, sub, items (rank, title, description = body, duration). Where the live data has
 *   no rank (AWS) the rank is "#1", "#2"... in live order, as on the sibling page. Tools and outcome, when present,
 *   follow the body after " · ". No icons: note and icon are "".
 * - comparison <- nothing (no "Others vs Learnbay" on either live page): empty rows, so no comparison is shown.
 * - syllabus <- "syllabus": heading, lede (none: ""), prerequisite (live: ""), modules as they are (same type).
 * - tools <- "tools": heading and its image (one combined tools image on both pages).
 * - certification <- "certificates": eyebrow; h2 and points from the first tab that has points (AWS: Learnbay;
 *   Certification Program: Cloud & DevOps); the other tabs in live order as `others`; deck = one image from each tab
 *   (that tab first), then the remaining gallery images.
 * - fee <- "fee": heading, mode, benefits (also `included`), fee, gst, emi; emiDetail = the FAQ's installment answer,
 *   verbatim (as the program converter does for the other courses); no emiTiles (no tenures on these pages).
 * - admission <- the shared live admission block, read from content/programs/genai-agentic-ai-program.ts (neither
 *   classic page has one; components/applied-ai-v3 does the same).
 * - faq <- "faq": heading, sub, groups (level dropped). A question repeated anywhere in the FAQ is kept once, the
 *   first time it appears (the AWS page repeats "Are there any real-world projects ..."; the second answer names the
 *   other program); FaqTabs keys questions by their text and the FAQPage schema would list it twice.
 * - jsonLd <- jsonLd.price; workload = jsonLd.workload, else the Duration fact as ISO 8601 ("4 months" -> "P4M", as
 *   "P5M" on the advanced program); prerequisites = jsonLd.prerequisites, else the Eligibility fact.
 * - answer, explore: not set (the V2 page supplies its own "What is" block).
 *
 * Sections that end up empty:
 * - both: comparison (no rows), overview story slots (cards padded; the story needs `noStory`), alumni number and cta,
 *   syllabus lede and prerequisite (ProgramPageV9 still prints "Note- *" under the syllabus, as on the seven other
 *   Cloud pages, whose prerequisite is "" too), fee emiTiles, project icons and note.
 * - AWS only: hero certLabel and certLogos (no partner strip), fee mode and benefits / included, fee emi badge text
 *   (the badge pill still renders, empty), overview cards come from its "Learning journey" steps.
 * - Certification Program only: overview cards (no "journey" section: four empty cards), overview h3.
 * Not carried, as ProgramPage has no slot: hero sub and counselLabel, "roles" (job roles with pay, job assistance
 * list), "projectLab", "counsel", "testimonials" (they are about Full Stack and DSA courses), "placementCell" (roles
 * list), the fee scholarship / ctas / feeLabel / notes, and the Certification Program's long "prose" block.
 */
export function classicToProgram(d) {
    return noLongDash(build(d));
}
/* the client's rule: no long dash in site text (the classic data has en dashes, e.g. "3 - 4 months"); every string
   gets a normal hyphen, and nothing else changes */
export function noLongDash(v) {
    if (typeof v === "string")
        return v.replace(/\s*[\u2013\u2014]\s*/g, (m) => (/\s/.test(m) ? " - " : "-"));
    if (Array.isArray(v))
        return v.map(noLongDash);
    if (v && typeof v === "object")
        return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, noLongDash(x)]));
    return v;
}
function build(d) {
    const one = (k) => d.sections.find((s) => s.kind === k);
    const stats = one("stats");
    const highlights = one("highlights");
    const whoFor = one("whoFor");
    const careerPro = one("careerPro");
    const journey = one("journey");
    const ratings = one("ratings");
    const mentors = one("mentors");
    const careerTabs = one("careerTabs");
    const projects = one("projects");
    const syllabus = one("syllabus");
    const tools = one("tools");
    const certs = one("certificates");
    const fee = one("fee");
    const faq = one("faq");
    const text = (h) => h?.text ?? "";
    const fact = (re) => d.hero.facts.find((f) => re.test(f.label))?.value ?? "";
    // overview: four stats and four cards, always (see the note above)
    const stat = (x) => (x ? { value: x.value, label: x.label } : { value: "", label: "" });
    const sub = careerPro?.points.find((p) => /\bSub(scription)?\.?$/i.test(p)) ?? "";
    const strip = stats?.items ?? [];
    const cards = (journey?.steps ?? []).map((s) => ({ kicker: "", title: s.title, body: s.body }));
    while (cards.length < 4)
        cards.push({ kicker: "", title: "", body: "" });
    // placement H2: "Get job ready within 6 months with Career Services" -> before "... with ", key "Career Services"
    const placementH2 = text(careerTabs?.heading);
    const cut = placementH2.lastIndexOf(" with ");
    const placementIcons = ["briefcase", "interview", "resume", "calls"];
    // certification: the first tab with points leads; one image per tab first, then the rest of the galleries
    const tabs = certs?.tabs ?? [];
    const lead = tabs.find((t) => t.points.length > 0) ?? tabs[0];
    const ordered = lead ? [lead, ...tabs.filter((t) => t !== lead)] : [];
    const imagesOf = (t) => [t.image, ...(t.gallery ?? []).map((g) => g.image)].filter((i) => i !== null)
        // the live data writes this file's plus signs unencoded, which the image host answers with 404 (22 Dec 2026)
        .map((i) => ({ ...i, src: i.src.replace("/Azure+AI+Fundamentals.png", "/Azure%2BAI%2BFundamentals.png") }));
    const firsts = ordered.map((t) => imagesOf(t)[0]).filter((i) => i !== undefined);
    const deck = [...firsts, ...ordered.flatMap((t) => imagesOf(t).slice(1))];
    // FAQ: each question once, first time it appears
    const seen = new Set();
    const groups = (faq?.groups ?? []).map((g) => ({
        id: g.id,
        label: g.label,
        items: g.items
            .filter((it) => {
            if (seen.has(it.q))
                return false;
            seen.add(it.q);
            return true;
        })
            .map(({ q, a, list }) => (list ? { q, a, list } : { q, a })),
    }));
    const installment = groups.flatMap((g) => g.items).find((it) => /instal+ment/i.test(it.q))?.a ?? "";
    const months = fact(/duration/i).match(/(\d+)\s*months?/i);
    return {
        slug: d.slug,
        interest: d.interest,
        meta: { ...d.meta },
        breadcrumb: d.breadcrumb,
        hero: {
            h1: d.hero.h1,
            tagline: d.hero.tagline,
            points: d.hero.points,
            certLabel: d.hero.certLabel,
            certLogos: d.hero.certLogos,
            facts: d.hero.facts,
        },
        alumni: { h2Before: careerPro?.hiredAt ?? "", h2Number: "", h2After: "", logos: careerPro?.logos ?? [], cta: "" },
        overview: {
            h3: text(journey?.heading),
            sub: journey?.lede ?? "",
            stats: [stat(strip[0]), stat(strip[1]), { value: sub, label: "" }, stat(strip[2])],
            h4: journey?.note ?? "",
            cards,
        },
        why: {
            h2: text(highlights?.heading),
            items: [
                ...(highlights?.items ?? []).map((it) => ({ title: it.title, body: it.body })),
                ...(whoFor ? [{ title: text(whoFor.heading), body: whoFor.lede ?? "", list: whoFor.items.map((it) => `${it.label}: ${it.body}`) }] : []),
            ],
        },
        placement: {
            h2Before: cut >= 0 ? placementH2.slice(0, cut + " with ".length) : "",
            h2Key: cut >= 0 ? placementH2.slice(cut + " with ".length) : placementH2,
            cards: (careerTabs?.tabs ?? []).map((t, i) => ({ title: t.title, body: t.points.join(" "), icon: placementIcons[i] ?? "briefcase" })),
        },
        stories: {
            h2: ratings?.headings.find((h) => h !== null)?.text ?? "",
            sub: ratings?.sub ?? "",
            ratingsH3: text(ratings?.ratingsTitle),
        },
        mentors: {
            h2: text(mentors?.heading),
            sub: mentors?.sub ?? "",
            people: (mentors?.names ?? []).flatMap((name) => {
                const m = mentorsLive.find((x) => x.name === name);
                return m ? [{ name, photo: m.photo }] : [];
            }),
        },
        projects: {
            h2: text(projects?.heading),
            sub: projects?.sub ?? "",
            note: "",
            items: (projects?.items ?? []).map((p, i) => ({
                rank: p.rank || `#${i + 1}`,
                title: p.title,
                description: [p.body, (p.tools ?? []).join(", "), p.outcome].filter(Boolean).join(" · "),
                duration: p.duration,
                icon: "",
            })),
        },
        comparison: { h2: "", columns: ["", "", ""], rows: [] },
        syllabus: {
            h2: text(syllabus?.heading),
            sub: syllabus?.lede ?? "",
            prerequisite: syllabus?.prerequisite ?? "",
            modules: syllabus?.modules ?? [],
        },
        ...(tools ? { tools: { h2: text(tools.heading), items: tools.images } } : {}),
        certification: {
            eyebrowH3: text(certs?.eyebrow),
            h2: text(certs?.heading) || (lead?.title ?? ""),
            points: lead?.points ?? [],
            others: ordered.slice(1).map((t) => ({ title: t.title, points: t.points })),
            deck,
        },
        fee: {
            h2: text(fee?.heading),
            mode: fee?.mode ?? "",
            benefits: fee?.benefits ?? [],
            fee: fee?.fee ?? "",
            gst: fee?.gst ?? "",
            emi: fee?.emi ?? "",
            emiDetail: installment,
            included: fee?.benefits ?? [],
            emiTiles: [],
        },
        admission: genaiAgenticAiProgram.admission,
        faq: { h2: text(faq?.heading), sub: faq?.sub ?? "", groups },
        jsonLd: {
            workload: d.jsonLd.workload || (months ? `P${months[1]}M` : ""),
            price: d.jsonLd.price,
            prerequisites: d.jsonLd.prerequisites || fact(/eligibility/i),
        },
    };
}
