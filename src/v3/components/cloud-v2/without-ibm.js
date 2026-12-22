/** The course's own IBM wording, and what it reads with IBM taken out. Nothing else in the sentence changes. */
const WORDS = [
    ["IBM, Microsoft and AWS", "Microsoft and AWS"],
    ["Earn an IBM Cloud & DevOps Certification", "Earn a Cloud & DevOps Certification"],
    ["IBM Cloud computing & DevOps Engineering certificate", "Cloud computing & DevOps Engineering certificate"],
];
const words = (s) => WORDS.reduce((t, [a, b]) => t.replace(a, b), s);
/** the course's name in the hero, its H1 and the breadcrumb above it, without "Engineering" (client, 21 Dec 2026: "from
 *  all the domain pages remove Engineering from the hero section"). V1 keeps the live name. */
const heroName = (s) => s.replace("Cloud and DevOps Engineering Certification", "Cloud and DevOps Certification");
/**
 * A role-based Cloud & DevOps course without its IBM certificate, for the V2 pages only (client, 21 Dec 2026: "remove
 * IBM logo from these pages", then "Remove them too" for the certificate picture and the wording). V1 keeps the live
 * data. Takes out the partner logo and the IBM sample certificate (the deck's first), and IBM from the hero fact, the
 * certification points and the FAQ, so the page and its FAQ schema say the same.
 * `field`: the page's own field in the hero's projects line, which says "Database" in the live data of three other roles
 * (client, 21 Dec 2026: "Yes, fix it").
 */
export function withoutIbm(d, field) {
    return {
        ...d,
        breadcrumb: d.breadcrumb.map((b) => ({ ...b, label: heroName(b.label) })),
        hero: {
            ...d.hero,
            h1: heroName(d.hero.h1),
            points: field ? d.hero.points.map((t) => t.replace("Database Projects", `${field} Projects`)) : d.hero.points,
            certLogos: d.hero.certLogos.filter((l) => l.alt !== "IBM"),
            facts: d.hero.facts.map((f) => ({ ...f, value: words(f.value) })),
        },
        certification: {
            ...d.certification,
            points: d.certification.points.map(words),
            deck: d.certification.deck.filter((c) => c.alt !== "Sample certificate: Cloud & DevOps Certification"),
        },
        faq: {
            ...d.faq,
            groups: d.faq.groups.map((g) => ({
                ...g,
                items: g.items.map((q) => (q.list ? { ...q, list: q.list.map(words) } : q)),
            })),
        },
    };
}
