
/** a fixed reorder from a seed, the same generator as the reviews row in location-page.tsx */
export function seeded(list, seed) {
    const out = [...list];
    if (!seed)
        return out;
    let s = seed;
    const rand = () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646;
    for (let i = out.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1));
        [out[i], out[j]] = [out[j], out[i]];
    }
    return out;
}

const text = (sp) => (typeof sp === "string" ? sp : (sp?.t ?? ""));
const first = (r) => text(r?.[0]);

function rewrite(b, t, seed, labels) {
    if (b.k === "mentors")
        return { ...b, caption: t?.mentorsCaption ?? b.caption, items: seeded(b.items, seed) };
    if (b.k === "tools")
        return { ...b, groups: b.groups.map((g, i) => ({ ...g, items: seeded(g.items, seed + i) })) };
    if (b.k === "ul" && b.cols && first(b.items[0]) === "Forward Deployed Engineer")
        return { ...b, items: seeded(b.items, seed) };
    if (b.k === "links") {
        const lab = (x) => ({ ...x, label: labels[x.href] ?? x.label });
        const more = b.more ? (Array.isArray(b.more) ? b.more : [b.more]) : undefined;
        return {
            ...b,
            groups: b.groups.map((g, i) => ({ title: t?.guides.groupTitles[i] ?? g.title, items: seeded(g.items.map(lab), seed + i) })),
            ...(more ? { more: more.map((m, i) => ({ lead: t?.guides.moreLeads[i] ?? m.lead, items: seeded(m.items.map(lab), seed + 7 + i) })) } : {}),
        };
    }
    if (!t)
        return b;
    switch (b.k) {
        case "h3":
            return b.t === "How You Learn: Live Online, Weekday or Weekend" || b.t === "How You Can Learn: Live Online or Hybrid" ? { ...b, t: t.modes.h3 } : b;
        case "modes": {
            const [wd, we, visit] = b.items;
            // the kit's centre card (classroom icon) or Bangalore's hybrid card; the address is always the second bullet
            if (b.items.length !== 3 || visit.icon === "online" || wd.title !== "Weekday batch")
                return b;
            const m = t.modes;
            return {
                ...b,
                items: [
                    { ...wd, title: m.weekday.title, when: m.weekday.when, points: [...m.weekday.points] },
                    { ...we, title: m.weekend.title, when: m.weekend.when, points: [...m.weekend.points] },
                    { ...visit, when: m.visit.when, points: [m.visit.points[0], visit.points[1], m.visit.points[1]] },
                ],
                shared: [...m.shared],
                ...(b.gap ? { gap: { ...b.gap, title: m.gap.title, note: m.gap.note } } : {}),
            };
        }
        case "cards":
            return b.items[0]?.title === "Software & SaaS" && b.items.length === 3
                ? { ...b, items: b.items.map((c, i) => ({ ...c, title: t.spec.cards[i].title, body: t.spec.cards[i].body })) }
                : b;
        case "p": {
            const r0 = first(b.r);
            if (r0.startsWith("Want to go deeper in one track?") && b.r.length >= 5)
                return { ...b, r: [t.spec.more[0], b.r[1], t.spec.more[1], b.r[3], t.spec.more[2]] };
            if (r0 === "Four certificates on one forward deployed engineer program:")
                return { ...b, r: [t.cert.lead] };
            if (r0 === "Sources: " && b.r.length >= 5 && text(b.r[2]).includes("Glassdoor"))
                return { ...b, r: [t.salary.note[0], b.r[1], t.salary.note[1], b.r[3], t.salary.note[2]] };
            return b;
        }
        case "ul": {
            if (text(b.items[0]?.[0]) === "IIT Patna:" && b.items.length === 4)
                return { ...b, items: b.items.map((it, i) => [it[0], ` ${t.cert.lines[i]}`]) };
            if (first(b.items[0]).startsWith("Unlimited job referrals") && b.items.length === 4)
                return { ...b, items: t.placement.bullets.map((x) => [x]) };
            return b;
        }
        case "stats":
            return b.items[0]?.value === "129%*" && b.items.length === 4
                ? { ...b, items: b.items.map((s, i) => ({ ...s, label: t.placement.statLabels[i] })) }
                : b;
        case "logos":
            return b.caption.startsWith("Learnbay alumni work in") ? { ...b, caption: t.placement.logosCaption } : b;
        case "note":
            return first(b.r) === "Before you start:" ? { ...b, r: [b.r[0], ` ${t.syllabusNote}`] } : b;
        case "table": {
            if (b.caption?.startsWith("Forward deployed engineer salary in India, by source"))
                return { ...b, caption: t.salary.caption, rows: b.rows.map((row, i) => [row[0], t.salary.measures[i] ?? row[1], row[2]]) };
            if (b.head[1] === "Forward Deployed Engineer" && b.head[2] === "Solutions Engineer" && t.rolesTable.rows.length === b.rows.length)
                return { ...b, caption: t.rolesTable.caption, rows: t.rolesTable.rows.map((r) => [...r]) };
            if (b.head[1] === "Learnbay" && b.head[2] === "Typical program" && t.vsTable.rows.length === b.rows.length)
                return { ...b, caption: t.vsTable.caption, rows: t.vsTable.rows.map((r) => [...r]) };
            return b;
        }
        default:
            return b;
    }
}

function projectsSection(sec, pack, base, programHref, seed) {
    const ids = pack.projects.map((p) => p.id);
    const cards = [
        ...pack.projects.map((p) => ({ ...base[p.id], title: p.title, challenge: p.challenge, body: p.body, result: p.result })),
        ...pack.ideas.map((x) => ({ kicker: `Bring your own project · ${pack.city} idea`, tag: x.tag, brands: [], title: x.title, challenge: x.challenge, body: x.body, result: x.result, uses: x.uses, logo: null })),
    ];
    const rest = seeded(base.filter((_, i) => !ids.includes(i)), seed);
    const at = sec.blocks.findIndex((b) => b.k === "projects");
    const head = at < 0 ? sec.blocks : sec.blocks.slice(0, at + 1);
    const m = pack.text.moreProjects;
    return {
        ...sec,
        blocks: [
            ...head,
            { k: "h3", t: m.h3 },
            { k: "ul", cols: 2, items: rest.map((p) => [{ t: p.title ?? "", b: 1 }, ` (${p.tag})`]) },
            { k: "p", r: [m.lead, { t: m.linkText, href: `${programHref}#projects` }, "."] },
        ],
        projects: cards,
        projectsVisible: cards.length,
    };
}

const INDIA_FAQ_HREF = "/artificial-intelligence/forward-deployed-engineer-course-in-india#FAQ";

export function applyFdePack(page, o) {
    const t = o.pack?.text;
    const labels = t?.guides.labels ?? {};
    const localFaq = o.local?.faq.length ? { id: "market", label: "Jobs & Market", items: o.local.faq } : null;
    const sections = page.sections.map((sec) => {
        let s = { ...sec, blocks: sec.blocks.map((b) => rewrite(b, t, o.seed, labels)) };
        if (s.id === "Module" && s.modules) {
            const bodies = o.pack?.moduleBodies;
            s = {
                ...s,
                modules: s.modules.map((m, i) => ({
                    ...m,
                    body: bodies?.[i] ?? m.body,
                    // the compact syllabus lists chapter names only: a per-page order, same chapters
                    ...(m.chapters && (s.modulesLink || bodies) ? { chapters: seeded(m.chapters, o.seed + i) } : {}),
                })),
                ...(bodies && !s.modulesLink ? { modulesLink: { href: `${o.programHref}#curriculum`, label: "Every topic of this module ({n}) is listed in the full FDE syllabus" } } : {}),
            };
        }
        if (s.id === "Projects" && o.pack)
            s = projectsSection(s, o.pack, o.baseProjects, o.programHref, o.seed);
        if (s.id === "Job" && o.local)
            s = { ...s, blocks: [...s.blocks, ...o.local.market] };
        if (s.id === "Alumni" && s.head && t)
            s = { ...s, head: { ...s.head, title: t.reviewsHead.title, lede: t.reviewsHead.lede } };
        return s;
    });
    const extra = page.extra;
    let groups = localFaq ? [...page.faq.groups.slice(0, 1), localFaq, ...page.faq.groups.slice(1)] : page.faq.groups;
    if (o.cityFaq) {
        const keep = new Set(o.cityFaq.keep);
        const kept = page.faq.groups.flatMap((g) => g.items).filter((it) => keep.has(it.q));
        // a renamed question must not drop out silently
        if (kept.length !== keep.size) {
            const have = new Set(kept.map((it) => it.q));
            throw new Error(`cityFaq: not found on ${page.slug}: ${o.cityFaq.keep.filter((q) => !have.has(q)).join(" | ")}`);
        }
        groups = [{ id: "course", label: o.cityFaq.label, items: kept }, ...(localFaq ? [localFaq] : [])];
    }
    // the FAQ markup lists exactly the questions shown on the page
    const faqEntities = groups.flatMap((g) => g.items).map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } }));
    return {
        ...page,
        hero: t ? { ...page.hero, highlights: [...t.hero.highlights] } : page.hero,
        fee: page.fee && t ? { ...page.fee, h2: t.fee.h2, sub: t.fee.sub, scholarship: { ...page.fee.scholarship, body: t.fee.scholarship } } : page.fee,
        sections,
        faq: { ...page.faq, groups, ...(o.cityFaq ? { sub: o.cityFaq.sub } : {}) },
        extra: extra
            ? {
                ...extra,
                ...(o.cityFaq
                    ? {
                        faqMore: {
                            lead: "Questions that are the same in every city (eligibility, class timings, EMI, scholarship, certificates, projects and placement) are answered once on the ",
                            label: "FDE course in India page",
                            href: INDIA_FAQ_HREF,
                        },
                    }
                    : {}),
                ...(t && extra.heroFacts ? { heroFacts: extra.heroFacts.map((f, i) => ({ ...f, sub: t.hero.facts[i] ?? f.sub })) } : {}),
                ...(t && extra.schedule
                    ? {
                        schedule: {
                            ...extra.schedule,
                            flexi: t.schedule.flexi,
                            classroom: { ...extra.schedule.classroom, rows: extra.schedule.classroom.rows.map((r, i) => (i === 0 && (r.label === "Counselling visits" || r.label === "Hybrid batch" || r.label === "Optional classroom labs") ? { ...r, detail: t.schedule.visitDetail } : r)) },
                        },
                    }
                    : {}),
                ...(o.reviews ? { reviews: o.reviews } : {}),
                jsonLd: (next) => extra.jsonLd(next).map((node) => node["@type"] === "FAQPage" ? { ...node, mainEntity: faqEntities } : node),
            }
            : extra,
    };
}
