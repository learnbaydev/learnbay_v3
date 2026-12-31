import { addInterlinks } from "./blog-interlinks";
import { AUTHOR, REVIEWER, readTime } from "./fde-blog-kit";
import { ASSET } from "@/v3/lib/asset";
const TEXT = new Set(["p", "ul", "ol", "table", "note", "checklist", "callout", "verdict", "takeaways", "glossary"]);
const isHeading = (b) => b.type === "h2" || b.type === "h3";
const fail = (slug, what) => {
    throw new Error(`comparison-blog-kit (${slug}): ${what}`);
};
/** the section [start, end) of a heading id: up to the next heading of the same or a higher level */
function section(blocks, id, slug) {
    const s = blocks.findIndex((b) => isHeading(b) && b.id === id);
    if (s < 0)
        fail(slug, `no heading "${id}"`);
    const level = blocks[s].type;
    let e = blocks.findIndex((b, j) => j > s && (b.type === "h2" || (level === "h3" && b.type === "h3")));
    if (e < 0)
        e = blocks.length;
    return [s, e];
}
function find(blocks, f, slug) {
    if ("heading" in f) {
        const i = blocks.findIndex((b) => isHeading(b) && b.id === f.heading);
        return i < 0 ? fail(slug, `no heading "${f.heading}"`) : i;
    }
    const [s, e] = f.in ? section(blocks, f.in, slug) : [0, blocks.length];
    if ("text" in f) {
        for (let j = s; j < e; j++) {
            const b = blocks[j];
            if (f.type && b.type !== f.type)
                continue;
            if (JSON.stringify(b).includes(JSON.stringify(f.text).slice(1, -1)))
                return j;
        }
        return fail(slug, `no block with "${f.text}"${f.in ? ` in "${f.in}"` : ""}`);
    }
    let n = f.nth ?? 0;
    for (let j = s; j < e; j++)
        if (blocks[j].type === f.type && n-- === 0)
            return j;
    return fail(slug, `no ${f.type} #${(f.nth ?? 0) + 1}${f.in ? ` in "${f.in}"` : ""}`);
}
function place(blocks, ins, slug) {
    const w = ins.at;
    if ("after" in w)
        blocks.splice(find(blocks, w.after, slug) + 1, 0, ...ins.blocks);
    else if ("before" in w)
        blocks.splice(find(blocks, w.before, slug), 0, ...ins.blocks);
    else if ("replace" in w)
        blocks.splice(find(blocks, w.replace, slug), 1, ...ins.blocks);
    else if ("startOf" in w) {
        // after the heading and its quick answer note, when it has one
        const [s] = section(blocks, w.startOf, slug);
        blocks.splice(blocks[s + 1]?.type === "note" ? s + 2 : s + 1, 0, ...ins.blocks);
    }
    else {
        const [s, e] = section(blocks, w.endOf, slug);
        let at = -1;
        for (let j = s + 1; j < e; j++)
            if (TEXT.has(blocks[j].type))
                at = j;
        if (at < 0)
            fail(slug, `no text in section "${w.endOf}"`);
        blocks.splice(at + 1, 0, ...ins.blocks);
    }
}
/* ---------- house style: dashes and "free" ---------- */
/** CTA wording on the live blogs that used "free", as the copy template words them */
const FREE_CTAS = [
    [/Book a free counselling call/g, "Book Live Demo Session"],
    [/Book a Free Call with an AI Expert/g, "Book Live Demo Session"],
    [/Book free counselling/g, "Book Live Demo Session"],
    [/Book a free fit check/g, "Book a fit check"],
    [/Get the free checklist \(PDF\)/g, "Get the checklist (PDF)"],
    [/^Free download: /, "Download: "],
    [/^Free: /, "Download: "],
];
/**
 * Long dashes out, written the way a person would: number ranges get a hyphen ("4.5-4.7") or "to" when spaced
 * ("₹50,000 to ₹9,00,000"); a dash that introduces a list or a line ("compare –") becomes a colon; a dash after a
 * bold lead-in becomes a colon; any other spaced dash becomes a comma.
 */
export function dashes(s) {
    // a table cell that is only a dash ("not listed") keeps a plain hyphen
    if (/^\s*[–—]\s*$/.test(s))
        return "-";
    return s
        .replace(/([\d%])[–—]([₹$\d])/g, "$1-$2")
        .replace(/([\d%])\s+[–—]\s+([₹$\d])/g, "$1 to $2")
        .replace(/\s*[–—]\s*(<\/p>|<\/li>|<\/strong>)?\s*$/g, (_m, tag) => `:${tag ?? ""}`)
        .replace(/\s*[–—]\s*<\/p>/g, ":</p>")
        .replace(/(<\/strong>|<\/b>)\s*[–—]\s*/g, "$1: ")
        // a short lead-in ("9. PW Skills – Data Science...", "Days 1 to 30 – Python") reads as a label: a colon
        .replace(/\s+[–—]\s+/g, (_m, off, str) => {
        const before = str.slice(0, off).replace(/<[^>]+>/g, "");
        const lead = before.slice(Math.max(before.lastIndexOf(". "), before.lastIndexOf("; ")) + 1);
        return lead.length <= 45 && !/[,:;]/.test(lead) ? ": " : ", ";
    })
        .replace(/[–—]/g, "-");
}
const SKIP_KEYS = new Set(["href", "src", "id", "type", "url", "@id", "@type", "item"]);
function mapStrings(v, fn, key = "") {
    if (typeof v === "string")
        return (SKIP_KEYS.has(key) ? v : fn(v));
    if (Array.isArray(v))
        return v.map((x) => mapStrings(x, fn, key));
    if (v && typeof v === "object")
        return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, mapStrings(x, fn, k)]));
    return v;
}
/** every visible string in the article that still breaks the house style (for the build check) */
export function styleLeftovers(a) {
    const out = [];
    mapStrings(a, (s) => {
        const t = s.replace(/<[^>]+>/g, " ");
        if (/[–—]/.test(t))
            out.push(`dash: ${t.slice(0, 120)}`);
        const m = /.{0,40}\bfree\b.{0,40}/i.exec(t);
        if (m && !/free-?text|carefree|toll-free/i.test(m[0]))
            out.push(`free: ${m[0]}`);
        return s;
    });
    return out;
}
/* ---------- the upgrade ---------- */
export function upgradeComparisonBlog(source, c) {
    const slug = c.slug;
    if (source.slug !== slug)
        fail(slug, `loaded "${source.slug}"`);
    // 1. exact swaps first (they name the published text), across the whole article
    let json = JSON.stringify(source);
    for (const [from, to] of c.swaps ?? []) {
        const f = JSON.stringify(from).slice(1, -1);
        if (!json.includes(f))
            fail(slug, `swap text not found: "${from}"`);
        json = json.split(f).join(JSON.stringify(to).slice(1, -1));
    }
    let a = JSON.parse(json);
    // 2. house style everywhere (copy, FAQ, title, meta, schema names)
    a = mapStrings(a, (s) => {
        let t = s;
        for (const [re, to] of FREE_CTAS)
            t = t.replace(re, to);
        return dashes(t);
    });
    // dead "Brochure" links (href="#") on the related-programs list
    a = mapStrings(a, (s) => s.replace(/ · <a href="#">Brochure<\/a>/g, ""));
    const blocks = [...a.blocks];
    // 3. removals, then the new blocks in order
    for (const f of c.remove ?? [])
        blocks.splice(find(blocks, f, slug), 1);
    for (const ins of c.inserts)
        place(blocks, ins, slug);
    // the phone cover (a mobileCover with no src) is the article's own cover
    blocks.forEach((b, i) => {
        if (b.type === "mobileCover" && !b.src)
            blocks[i] = { type: "mobileCover", src: a.cover.src, alt: a.cover.alt, width: a.cover.width, height: a.cover.height };
    });
    // 4. the #1 pick: demo button, the city or program link, the syllabus download, the article's own rating
    if (c.topPick) {
        const i = find(blocks, { type: "topPick" }, slug);
        const t = blocks[i];
        blocks[i] = {
            ...t,
            primary: "Book Live Demo Session",
            secondary: c.topPick.secondary,
            download: "Download syllabus",
            ...(c.topPick.rating ? { rating: c.topPick.rating } : {}),
            points: c.topPick.extraPoint ? [c.topPick.extraPoint, ...t.points] : t.points,
        };
    }
    // 5. headings (cannibalisation) and contents labels
    for (const [id, text] of Object.entries(c.retitle ?? {})) {
        const i = find(blocks, { heading: id }, slug);
        blocks[i] = { ...blocks[i], text };
    }
    for (const [id, toc] of Object.entries(c.toc ?? {})) {
        const i = find(blocks, { heading: id }, slug);
        blocks[i] = { ...blocks[i], toc };
    }
    // 6. FAQ questions (answers unchanged)
    let faq = a.faq;
    if (faq) {
        const items = faq.items.map((it) => ({ ...it, q: c.faqQuestions?.[it.q] ?? it.q }));
        for (const q of Object.keys(c.faqQuestions ?? {}))
            if (!faq.items.some((it) => it.q === q))
                fail(slug, `no FAQ "${q}"`);
        faq = { ...faq, items, toc: "FAQs", ...(c.faqHeading ? { heading: c.faqHeading } : {}) };
    }
    // 7. hero facts that link to their section
    const facts = a.facts?.map((f) => {
        const id = c.factLinks?.[f.label];
        return id ? { ...f, href: `#${id}` } : f;
    }) ?? null;
    for (const l of Object.keys(c.factLinks ?? {}))
        if (!a.facts?.some((f) => f.label === l))
            fail(slug, `no hero fact "${l}"`);
    for (const id of [...Object.values(c.factLinks ?? {}), ...(c.jump ?? []).map((j) => j.href.replace(/^#/, ""))])
        find(blocks, { heading: id }, slug);
    // 8. ItemList schema: kept from the published article when it has one; otherwise built from the
    // article's own numbered reviews ("1. ...", "2. ..."), the same way as the approved Bangalore AI blog
    let itemList = a.itemList;
    if (!itemList && !c.noItemList) {
        const reviews = blocks.filter((b) => (b.type === "h2" || b.type === "h3") && /^\d+\.\s/.test(b.text));
        const numbered = reviews.length >= 3 && reviews.every((r, i) => r.text.startsWith(`${i + 1}. `));
        if (numbered) {
            itemList = {
                "@type": "ItemList",
                "@id": `${a.canonical}#ranking`,
                name: a.title.replace(/\s*\|\s*Learnbay\s*$/, ""),
                itemListOrder: "https://schema.org/ItemListOrderAscending",
                numberOfItems: reviews.length,
                itemListElement: reviews.map((r, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: r.text.replace(/^\d+\.\s*/, "").replace(/<[^>]+>/g, "").replace(/[,;:]\s*$/, ""),
                    url: `${a.canonical}#${r.id}`,
                })),
            };
        }
    }
    const out = {
        ...a,
        ...(c.layout ? { layout: c.layout } : {}),
        facts,
        faq,
        itemList,
        // read time from the copy before the interlinking sentences
        readTime: readTime(blocks),
        blocks: addInterlinks(blocks, c.links, c.panel),
        // Sonalisha's photo and bio apply only to her own articles; other authors keep their published byline
        // and her job title, which the byline schema left out (E-E-A-T check, 22 Dec 2026)
        author: a.author.name === AUTHOR.name ? { ...a.author, photo: AUTHOR.photo, bio: AUTHOR.bio, jobTitle: a.author.jobTitle ?? AUTHOR.jobTitle } : a.author,
        reviewer: c.reviewer === false ? undefined : REVIEWER,
        ...(c.about ? { about: c.about } : {}),
        ...(c.mentions ? { mentions: c.mentions } : {}),
        kicker: c.kicker ?? { label: "Course guides", href: "/blogs?topic=course-guides" },
        jump: c.jump,
        disclosure: c.disclosure,
        leads: c.leads,
        finalCta: a.finalCta ? { ...a.finalCta, ...c.finalCta, primaryCta: "Book Live Demo Session" } : a.finalCta,
    };
    return out;
}
/* ---------- shared pieces ---------- */
export const PARTNER_LOGOS = {
    ibm: { src: `${ASSET}/images/figma/partner-ibm.webp`, alt: "IBM", width: 181, height: 68 },
    microsoft: { src: `${ASSET}/images/figma/partner-microsoft.webp`, alt: "Microsoft", width: 306, height: 68 },
    nasscom: { src: `${ASSET}/images/figma/partner-nasscom.webp`, alt: "NASSCOM", width: 475, height: 68 },
    iitPatna: { src: `${ASSET}/images/figma/partner-iit-patna.webp`, alt: "IIT Patna Vishlesan I-Hub Foundation", width: 235, height: 68 },
};
/** the lead-form settings by course (the program names are the program pages' own titles) */
export const LEADS = {
    ds: (compared) => ({
        program: "Data Science & GenAI Master Program",
        compared,
        emiLead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan.",
        roi: {
            submit: "Get My Data Science Salary & ROI",
            intent: "ds-salary-roi",
            formLocation: "blog_ds_roi",
            doneBody: "A counsellor will call {phone} on WhatsApp shortly with the data science salary band for your experience and the course ROI.",
            title: "Get your data science salary band & course ROI",
        },
    }),
    da: (compared) => ({
        program: "Data Analytics & Business Analytics with GenAI",
        compared,
        emiLead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan.",
        roi: {
            submit: "Get My Analyst Salary & ROI",
            intent: "da-salary-roi",
            formLocation: "blog_da_roi",
            doneBody: "A counsellor will call {phone} on WhatsApp shortly with the data analyst salary band for your experience and the course ROI.",
            title: "Get your analyst salary band & course ROI",
        },
    }),
    ai: (compared) => ({
        program: "GenAI and Agentic AI Master Program",
        compared,
        emiLead: "A counsellor calls you with the full fee breakdown and a no-cost EMI plan, from ₹7,999 a month.",
        roi: {
            submit: "Get My AI Salary & ROI",
            intent: "genai-salary-roi",
            formLocation: "blog_genai_roi",
            doneBody: "A counsellor will call {phone} on WhatsApp shortly with the GenAI and Agentic AI salary band for your experience and the course ROI.",
            title: "Get your AI salary band & course ROI",
        },
    }),
};
const B = (slug) => `/blogs/${slug}`;
const CITY = (slug, city) => `/datascience/${city}/${slug}`;
/** every page the comparison blogs link to: the comparison blogs, the city pages and the main course pages */
export const PAGES = {
    blogs: {
        ai: {
            bangalore: { label: "Best AI Courses in Bangalore", href: B("best-ai-courses-in-bangalore-with-placement-assistance") },
            delhi: { label: "Best AI Courses in Delhi NCR", href: B("best-ai-courses-in-delhi") },
            pune: { label: "Best AI Courses in Pune", href: B("best-ai-courses-in-pune") },
            india: { label: "AI Courses in India, Compared", href: B("best-ai-courses-in-india-compared") },
            genai: { label: "GenAI and Agentic AI Courses, Compared", href: B("best-generative-ai-agentic-ai-courses") },
        },
        ds: {
            pune: { label: "Best Data Science Courses in Pune", href: B("best-data-science-course-in-pune") },
            hyderabad: { label: "Best Data Science Courses in Hyderabad", href: B("best-data-science-course-in-hyderabad") },
            india: { label: "Data Science Courses in India, Compared", href: B("best-data-science-course-in-india") },
        },
        da: {
            pune: { label: "Best Data Analyst Courses in Pune", href: B("best-data-analyst-course-in-pune") },
            bangalore: { label: "Best Data Analytics Courses in Bangalore", href: B("best-data-analytics-course-in-bangalore") },
            india: { label: "Data Analytics Courses in India, Compared", href: B("best-data-analytics-course-in-india") },
        },
        fde: {
            india: { label: "Forward Deployed Engineer Courses, Compared", href: B("best-forward-deployed-engineer-courses-in-india") },
        },
    },
    city: {
        ai: (city) => CITY(`artificial-intelligence-ai-course-training-${city}`, city),
        ds: (city) => CITY(`data-science-course-training-in-${city}`, city),
        da: (city) => CITY(`data-analytics-course-training-in-${city}`, city),
        ml: (city) => CITY(`machine-learning-course-training-in-${city}`, city),
        ba: (city) => CITY(`business-analytics-course-training-in-${city}`, city),
    },
    programs: {
        genaiMaster: { label: "GenAI and Agentic AI Master Program", href: "/genai-and-agentic-ai-master-program" },
        aiEngineering: { label: "AI Engineering Master Program", href: "/ai-engineering-master-program" },
        genaiProgram: { label: "Generative AI and Agentic AI Program", href: "/genai-agentic-ai-program" },
        sde: { label: "SDE Master Program with GenAI", href: "/ai-engineering-master-program" },
        dsMaster: { label: "Data Science & GenAI Master Program", href: "/datascience/data-science-and-ai-master-certification-program" },
        dsProgram: { label: "Data Science and GenAI Program", href: "/datascience/data-science-and-ai-master-certification-program" },
        daGenai: { label: "Data Analytics & Business Analytics with GenAI", href: "/artificial-intelligence/generative-ai-analytics-course" },
        daCert: { label: "Data Analytics Certification Course", href: "/datascience/data-analytics-certification-course" },
        baCert: { label: "Business Analytics Certification Course", href: "/datascience/business-analytics-certification-course" },
        fde: { label: "Forward Deployed AI Engineer Program", href: "/artificial-intelligence/forward-deployed-engineer-course" },
    },
};
/** "Pune" â†’ "pune"; display names for the city slugs */
export const CITY_NAME = {
    bangalore: "Bangalore",
    pune: "Pune",
    hyderabad: "Hyderabad",
    delhi: "Delhi",
    chennai: "Chennai",
    mumbai: "Mumbai",
};
