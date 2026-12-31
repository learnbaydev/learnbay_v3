import { asset } from "@/v3/a2p2/lib/asset";
import { marksFor } from "@/v3/a2p2/content/locations";
import { fdeProgram } from "@/v3/a2p2/content/programs/forward-deployed-engineer-course";
import { SHARE } from "@/v3/a2p2/components/program-2027/seo";
/** the site's own sample certificates. Speed (31 Dec 2026): these pages show them at most 430px wide, so the two 1200px
 *  files have 880px copies (71 and 54 KB down to about 30 KB each); the 1200px originals stay for the other pages */
const DECK = {
    iit: { src: asset("/images/certs/iit-patna-w880.webp"), alt: "Sample IIT Patna Vishlesan I-Hub Foundation certificate", width: 880, height: 622 },
    microsoft: { src: asset("/images/certs/microsoft.webp"), alt: "Sample Microsoft certificate", width: 665, height: 440 },
    capstone: { src: asset("/images/certs/capstone-w880.webp"), alt: "Sample capstone project certificate", width: 880, height: 622 },
    colab: { src: asset("/images/figma/cert-ai-colab.webp"), alt: "Sample AI Co-Lab certificate", width: 360, height: 509 },
};
const upper = (t) => `${t.charAt(0).toUpperCase()}${t.slice(1)}`;
/** "weeks 1-2" as "Weeks 1-2", kept on one line */
export const weeksOf = (w) => upper(w).replace(" ", "\u00a0");
/** how many weeks "weeks 8-10" is */
const span = (w) => {
    const [a, b] = (w.match(/\d+/g) ?? ["0"]).map(Number);
    return (b ?? a) - a + 1;
};
const some = (n, one) => `${n} ${n === 1 ? one : `${one}s`}`;
/** "3 modules, 1 project"; in a term split into tracks, what one learner does: "2 modules, 1 project on your track" */
const counts = (t) => {
    const tracks = new Set(t.modules.map((m) => m.title.match(/^(.+? Track): /)?.[1]).filter(Boolean)).size || 1;
    return `${some(t.modules.length / tracks, "module")}, ${some(t.projects.length / tracks, "project")}${tracks > 1 ? " on your track" : ""}`;
};
/** the review page's address: the link the program keeps + "-2027" */
export const reviewPath = (c) => `${c.keeps}-2027`;
/** the link the page goes live at: its new link from the redirect plan, or the link it keeps (31 Dec 2026) */
export const livePath = (c) => c.live ?? c.keeps;
/** "Others Vs Learnbay", as on the GenAI pages: the Learnbay side only from the program's brochure, the other side in the
 *  words the live course pages already use. A row the brochure does not support is left out. */
const FOCUS = {
    "ai-engineering": "3 career tracks, with a capstone on yours",
    "data-professionals": "3 career paths, with a capstone on yours",
    "data-science": "BFSI, healthcare, supply chain, manufacturing or HR",
    analytics: "A capstone in your domain",
    hr: "Built around HR work",
    marketing: "Built around marketing work",
    finance: "Built around banking, financial services and insurance work",
    operations: "Built around plant and supply chain work",
    healthcare: "Built around the administrative side of healthcare",
    managers: "Built for managers and leaders",
    security: "Security and Governance tracks",
    // it has its own table (copy/applied-ai.ts)
    "applied-ai": "",
    // the same: V3 and V4 of two live GenAI pages in this design (client, 30 Dec 2026)
    "genai-analytics": "",
    "genai-master": "One of five industries, from HR to healthcare",
    "ai-eng-master": "",
    "cloud-sysadmin": "",
};
function comparison(c, b) {
    const covers = (re) => c.fee.covers.find((x) => re.test(x));
    // p. 55 of the Data Science brochure; its fee list does not name it
    const support = covers(/mentorship|doubt/i) ?? (c.key === "data-science" ? "Unlimited doubt clearing sessions" : undefined);
    const projects = covers(c.unit ? /^\d+ .*projects$/i : /hands-on projects|^\d+ projects$/i);
    const rows = [
        { feature: "Class Type", ours: c.format ?? "Live, instructor-led", others: "Mostly recorded sessions" },
        covers(/3-year/i) && { feature: "Access to Live Classes", ours: "3-year flexible subscription", others: "Usually limited (6-12 months)" },
        { feature: "Domain Specializations", ours: FOCUS[c.key], others: "No domain specialization, only general courses" },
        projects && { feature: "Projects", ours: projects, others: "Practice labs only" },
        b.capstones.length > 0 && { feature: "Capstone", ours: `${b.capstones.length} capstones to choose from`, others: "One final project, if any" },
        c.certification?.deck.some((k) => k === "colab" || k === "capstone") && { feature: "Project Certificates", ours: c.certification.deck.includes("colab") ? "AI Co-Lab certificates" : "Capstone project certificate", others: "No project certificate" },
        support && { feature: "Doubt Sessions", ours: support, others: "General doubt sessions, or none at all" },
    ];
    return { h2: "Others Vs Learnbay", columns: ["Feature", "Learnbay", "Other Programs"], rows: rows.filter((r) => !!r) };
}
/** One program's page data. Learnbay-wide parts (company logos, stories, mentors) are the main FDE page's. */
export function buildProgram(c, b) {
    const weeks = b.terms.reduce((n, t) => n + span(t.weeks), 0);
    const unit = c.unit ?? "Term";
    return {
        slug: reviewPath(c).slice(1),
        interest: c.interest,
        meta: { ...c.meta, canonical: `https://www.learnbay.co${livePath(c)}`, ogImage: fdeProgram.meta.ogImage },
        // schema only, never shown (client, 31 Dec 2026). /datascience and /artificial-intelligence are 404 on the live
        // site and "/#programs" is the home page again, so no category step; the last step is the page's canonical.
        breadcrumb: [
            { label: "Home", href: "/" },
            { label: c.name, href: livePath(c) },
        ],
        hero: {
            h1: c.h1,
            tagline: c.facts,
            points: [],
            certLabel: "Get certified with",
            // the first screen shows the IIT Patna mark about 190px wide: a 400px copy (20 KB down to 12 KB), speed 31 Dec 2026
            certLogos: marksFor(c.partners).map((l) => (l.src === asset("/images/iit-patna-vishlesan-logo.webp") ? { ...l, src: asset("/images/iit-patna-vishlesan-logo-400.webp") } : l)),
            facts: [
                { label: "Duration", value: `${weeks} weeks` },
                { label: "Training format", value: c.format ?? "Live, instructor-led" },
            ],
        },
        alumni: fdeProgram.alumni,
        // the "From Learning to Placement" section is off (noStory); the page component still reads these
        overview: {
            h3: "",
            sub: "",
            stats: [
                { value: some(b.terms.length, unit), label: "" },
                { value: "Projects", label: "" },
                { value: some(weeks, "Week"), label: "" },
                { value: "1:1", label: "" },
            ],
            h4: "",
            cards: [0, 1, 2, 3].map(() => ({ kicker: "", title: "", body: "" })),
        },
        answer: c.answer,
        why: { h2: c.why.title ?? "", items: [] },
        placement: c.placement,
        stories: { ...fdeProgram.stories, sub: "Learners who moved into AI, data and engineering roles, in their own words" },
        mentors: { ...fdeProgram.mentors, sub: "Industry experts who teach and mentor at Learnbay" },
        projects: { h2: "", sub: "", note: "", items: [] },
        comparison: comparison(c, b),
        syllabus: {
            h2: c.syllabus.title,
            sub: c.syllabus.lede,
            prerequisite: "",
            modules: [
                ...b.terms.map((t, i) => ({
                    // a module stands by its name alone: the timeline writes "Module 01" itself (components/program/skill-map.tsx)
                    title: c.unit ? t.title : `Term ${t.n} - ${t.title}`,
                    duration: weeksOf(t.weeks),
                    // what the learner does in this program's own work, where its copy has it
                    subtitle: c.outcomes.how[i]?.title ? `${c.outcomes.how[i].title}.` : t.line,
                    count: c.unit ? `${some(t.modules.reduce((n, m) => n + Math.max(1, m.topics.length), 0), "topic")}, ${t.projects.length ? some(t.projects.length, "project") : "project in class"}` : counts(t),
                    chapters: [...t.modules.map((m) => ({ title: `${m.no} ${m.title}`.trim(), topics: m.topics, points: m.points, practice: m.practice })), ...(t.exercise ? [{ title: `${t.exerciseWeek ? `${upper(t.exerciseWeek)} project` : "Project"}: Hands-on prompt exercises in class`, topics: [t.exercise] }] : []), ...t.projects.map((p) => ({ title: `${p.week ? `${upper(p.week)} project` : "Project"}: ${p.title}`, topics: [p.body, ...(p.detail ?? []), ...(p.gets ? [`What you get: ${p.gets}`] : [])] }))],
                })),
                ...(b.optional
                    ? [
                        {
                            title: `Optional - ${b.optional.title}`,
                            duration: `Not part of the ${weeks} weeks`,
                            subtitle: "Ask your Program Advisor.",
                            count: "Optional add-on",
                            chapters: b.optional.topics.map((t) => {
                                const [head, list = ""] = t.split(": ");
                                return { title: head, topics: list.split(", ").map(upper) };
                            }),
                        },
                    ]
                    : []),
            ],
        },
        // no heading: the page leaves the section out (components/v9/program-page.tsx)
        certification: {
            eyebrowH3: "Certification",
            h2: c.certification?.h2 ?? "",
            points: c.certification?.points ?? [],
            others: c.certification?.others.map((o) => ({ title: o.title, points: [o.body] })) ?? [],
            deck: c.certification?.deck.map((k) => DECK[k]) ?? [],
        },
        fee: { h2: "Program Fee", mode: "Live", benefits: [], fee: c.fee.amount, gst: c.fee.gst, emi: c.fee.emi, emiDetail: c.fee.detail, included: c.fee.covers, emiTiles: [] },
        admission: { h2: "How to Join the Program", body: c.admission.body, steps: c.admission.steps, cta: "Book Your Demo Class", next: "Not sure yet? Attend a demo class first." },
        faq: { h2: "Questions People Ask Us Most", sub: "", groups: c.faq ?? [] },
        jsonLd: {
            // the page's share picture, for the Course image (SEO audit, 31 Dec 2026)
            ...(c.key in SHARE ? { image: asset(`https://www.learnbay.co/images/share/p27-${c.key}.jpg`) } : {}),
            name: c.name,
            description: c.meta.description,
            workload: "",
            // Google's course info needs a schedule or a workload: the brochures give weeks, never hours, so no duration
            schedule: { repeatFrequency: "Weekly", repeatCount: weeks },
            price: c.fee.amount.replace(/\D/g, ""),
            modes: ["Online"],
            prerequisites: c.schema.prerequisites,
            category: "Paid",
            audience: c.schema.audience,
            teaches: b.terms.map((t) => t.title),
            ...(c.schema.credential ? { credential: c.schema.credential } : {}),
            language: "en",
            syllabus: b.terms.map((t) => ({ name: `${unit} ${t.n}: ${t.title}`, description: `${t.line} ${t.modules.map((m) => m.title.replace(/^Week \d+: /, "")).join(", ")}.`, timeRequired: `P${span(t.weeks)}W` })),
        },
    };
}
