import { moreReviews, realReviews } from "@/v3/content/reviews-real";
import { HIKE_NOTE } from "@/v3/content/figma-home";
import { ASCI_LINE } from "@/v3/content/home";
import { mentorsLive } from "@/v3/content/people";
import { LOGO, ORG_ID, ORG_NODE } from "@/v3/components/article-copy/json-ld";
import { BLOGS_BUILT, COUNTRY_PAGES, COURSE_PAGES, FDE_BLOGS, FDE_PAGES, OTHER_IN_CITY, OTHER_IN_COUNTRY } from "./links";
/**
 * One kit for every Data Science, AI and Machine Learning city page (client, 9 Dec 2026: "follow all what we did on
 * FDE pages and Blogs for City pages - conceptually"; plan: seo-plan/COURSE-CITY-BLOG-PLAN-2026-12-09.md).
 *
 * The design, section order, CTAs and forms are the approved Bangalore AI and FDE city pages' (sibling parity). What
 * a page shares with its siblings is the course itself (modules, projects, tools, certificates, fee, placement terms);
 * everything a reader reads as prose (hero, direct answer, about, market, why, jobs, centre, local FAQs) comes from
 * the page's own copy file, so no two pages read alike (70%+ unique, 8-word shingles).
 *
 * FAQ hub: city pages answer their own local questions; the questions that are the same in every city are answered
 * once on the course's hub page (COURSES[x].hub) and linked from the FAQ heading.
 */
export const k = (t) => ({ t, b: 1 });
export const link = (t, href) => ({ t, href });
/** learnbay_v3: the student projects showcase lives on its own host (no /student-projects page on this site) */
const STUDENT_PROJECTS = "https://student-projects.lbayms.in/";
/** an external source: nofollow, new tab */
export const src = (t, href) => ({ t, href, nofollow: 1 });
export const STAR_NOTE = `*${HIKE_NOTE} ${ASCI_LINE}`;
export const SKILLSNXT = "https://skillsnxt.learnbay.academy/";
export const EXPERIENCE = ["Fresher", "1-3 years", "3-8 years", "8+ years"];
export const CO_LAB = "/ai-co-lab";
export const pathOf = (c) => `/datascience/${c.place}/${c.slug}`;
export const urlOf = (c) => `https://www.learnbay.co${pathOf(c)}`;
const cityIn = (c) => c.city;
/* ---------- blocks ---------- */
function modes(co, c, x) {
    const third = c.centre
        ? {
            icon: "classroom",
            title: `Optional classroom labs in ${c.centre.area}`,
            when: x.third[0],
            points: ["Project sessions with mentors, if you choose", c.centre.address, x.third[1]],
            link: { label: "Book a lab or centre visit", href: "#Centre" },
        }
        : {
            icon: "hybrid",
            title: `Live online from ${cityIn(c)}`,
            when: x.third[0],
            points: ["No commute: every class, review and mock interview online", x.third[1], "Same mentors, projects and certificates as every Learnbay city"],
        };
    // a country page states the same IST batches in the learner's own zone
    const z = c.country?.zone;
    return [
        { k: "h3", t: x.h3 },
        { k: "p", r: [x.intro] },
        {
            k: "modes",
            items: [
                { icon: "online", title: "Weekday batch", when: z ? `Monday to Thursday, 8:00 - 10:30 PM IST (${z.weekday})` : "Live online on weekday evenings, Monday to Thursday, 8:00 - 10:30 PM IST", points: x.weekday },
                { icon: "online", title: "Weekend batch", when: z ? `Saturday and Sunday, 8:00 AM - 12:00 PM IST (${z.weekend})` : "Live online on weekend mornings, Saturday and Sunday, 8:00 AM - 12:00 PM IST", points: x.weekend },
                third,
            ],
            shared: ["Same mentors and syllabus", "Same projects and certificates", "25 seats per batch"],
            gap: {
                title: `Not sure you're ready for a ${co.short === "AI" ? "role in AI" : `${co.short.toLowerCase()} role`}?`,
                note: "Check your AI skill gap in 10 minutes now, with a short online test.",
                label: "Check Your AI Skill Gap",
            },
        },
    ];
}
const feeLine = (co, c) => c?.country?.oneTime
    ? `${co.fee} + GST, one-time payment by internet banking or card`
    : co.monthly
        ? `${co.fee} + GST, or from ${co.monthly}/month on no-cost EMI`
        : `${co.fee} + GST, with no-cost EMI over 6, 9 or 12 months`;
/** the quick-facts card under the direct answer: the course's facts and this city's mode */
function quickFacts(co, c) {
    return {
        k: "facts",
        caption: `${co.short} course in ${cityIn(c)}: quick facts`,
        items: [
            { label: "Program", value: co.program },
            { label: "Duration", value: co.liveHours ? `${co.duration}, ${co.liveHours} live hours` : co.duration },
            { label: "Fee", value: feeLine(co, c) },
            { label: "Mode", value: c.centre ? `Live online, optional classroom labs at ${c.centre.area}` : "Live online (weekday or weekend batches)" },
            { label: "Batch size", value: "25 seats per batch" },
            { label: "Certificates", value: co.credential },
            // country pages: the batch times in the learner's zone, and how the fee is charged (9 tiles)
            ...(c.country
                ? [
                    { label: `Weekday classes (${c.country.zone.label})`, value: c.country.zone.weekday },
                    { label: `Weekend classes (${c.country.zone.label})`, value: c.country.zone.weekend },
                    { label: "Fee currency", value: `Charged in INR; ${c.country.currencies.join(" and ")} estimates in the fee section` },
                ]
                : []),
        ],
    };
}
function about(co, c, x) {
    const a = x.about;
    return [
        { k: "h2", t: a.h2 },
        { k: "lead", r: [x.answer] },
        quickFacts(co, c),
        { k: "p", r: a.intro },
        { k: "cards", items: a.outcomes },
        { k: "note", r: a.note },
        { k: "h2", t: a.careerH2 },
        ...a.career.map((r) => ({ k: "p", r })),
        { k: "stats", items: a.stats, note: a.statsNote },
        ...(x.local ? [{ k: "h2", t: x.local.h2 }, ...x.local.blocks] : []),
        ...modes(co, c, x.modes),
        { k: "h2", t: x.join.h2 },
        { k: "ol", items: x.join.steps },
        { k: "p", r: [x.join.hours] },
    ];
}
function why(co, c, x) {
    const w = x.why;
    const blog = blogFor(co.key, c.key);
    return [
        { k: "h2", t: w.h2 },
        ...w.intro.map((r) => ({ k: "p", r })),
        { k: "cards", items: w.cards },
        { k: "h3", t: w.whoH3 },
        { k: "cards", items: w.who },
        { k: "p", r: w.whoMore },
        { k: "h3", t: w.fitH3 },
        { k: "fit", yes: w.fit.yes, no: w.fit.no },
        { k: "h3", t: w.vsH3 },
        { k: "table", caption: co.vs.caption, highlight: 1, head: co.vs.head, rows: co.vs.rows },
        ...(blog ? [{ k: "button", label: `Compare ${co.short} Courses in ${cityIn(c)}`, href: blog }] : []),
    ];
}
function domain(co, x, live) {
    const list = live.find((b) => b.k === "ul");
    const items = list?.k === "ul" ? list.items : [];
    const hasHr = items.some((r) => r.some((s) => (typeof s === "string" ? s : s.t).includes("HR")));
    return [
        { k: "h2", t: x.domain.h2 },
        { k: "p", r: x.domain.intro },
        {
            k: "ul",
            chips: 1,
            gate: { title: null, submit: "Get the Brochure", program: co.program, experience: EXPERIENCE, formLocation: "city_domain", intent: "domain-brochure", noMode: 1, done: { title: "", body: "" } },
            items: [...items, ...(hasHr || !items.length ? [] : [[link("HR", "https://brochureslearnbay.s3.ap-south-1.amazonaws.com/domain/Sales,+Marketing+and+HR+Domain.pdf")]])],
        },
        {
            k: "p",
            r: [
                "Prefer a program built around one domain? Learnbay also runs programs for ",
                link("BFSI professionals", "/ai-course-for-bfsi-professionals"),
                ", ",
                link("HR analytics", "/ai-course-for-hr-professionals"),
                " and ",
                link("marketing analytics", "/ai-course-for-marketing-professionals"),
                ".",
            ],
        },
    ];
}
function certification(co, x) {
    return [{ k: "h2", t: x.cert.h2 }, { k: "p", r: [x.cert.lead] }, { k: "ul", items: co.certLines }, { k: "certs" }];
}
function syllabus(co, c, x) {
    return [
        { k: "h2", t: x.syllabus.h2 },
        { k: "p", r: [x.syllabus.intro, " The complete brochure is on the ", link(`${co.program} page`, co.programHref), "."] },
        { k: "modules" },
        { k: "h2", t: x.genai.h2 },
        ...x.genai.body.map((r) => ({ k: "p", r })),
        { k: "mentors", caption: "Taught by mentors from Walmart, PayPal, Paytm and Kyndryl", items: mentorsLive },
        {
            k: "button",
            label: "Download Syllabus",
            href: null,
            demo: {
                label: "Book a Demo Class",
                form: {
                    title: "Book a Demo Class",
                    lead: c.centre ? `Sit in on a live class, online or at our ${c.centre.area} lab, before you enroll.` : "Sit in on a live online class before you enroll.",
                    submit: "Book Now",
                    program: co.program,
                    experience: EXPERIENCE,
                    noMode: 1,
                    formLocation: "city_syllabus",
                    intent: "demo-class",
                    done: { title: "Your demo class request is in", body: "A counsellor will call {phone} on WhatsApp to confirm your demo slot." },
                },
            },
        },
    ];
}
function tools(co, x) {
    return [
        { k: "h2", t: x.tools.h2 },
        { k: "p", r: [`${co.tools.reduce((n, g) => n + g.items.length, 0)}+ ${x.tools.lead}`] },
        { k: "tools", groups: co.tools },
    ];
}
function placement(co, x) {
    const p = x.placement;
    const salary = x.salary ?? co.salary;
    return [
        { k: "h2", t: p.h2 },
        { k: "p", r: p.lead },
        { k: "ul", items: p.bullets.map((t) => [t]) },
        {
            k: "stats",
            items: [
                { value: "129%*", label: "average salary hike" },
                { value: "89%", label: "report career progress" },
                { value: "350+", label: "hiring partners" },
                { value: "35,000+", label: "learners since 2015" },
            ],
            note: `${STAR_NOTE} No course can guarantee a job.`,
        },
        { k: "logos", caption: "Learnbay alumni work in 350+ companies, including", items: co.alumniLogos },
        { k: "h2", t: p.jobsH2 },
        { k: "p", r: p.jobsLead },
        { k: "ul", cols: 2, items: co.roles.map((t) => [t]) },
        ...p.market,
        { k: "h3", t: p.salaryH3 },
        { k: "p", r: p.salaryLead },
        { k: "table", caption: salary.caption, head: salary.head, rows: salary.rows },
        { k: "p", r: p.salaryNote },
    ];
}
function projects(co, c, x, live) {
    const items = co.projects ?? live?.projects ?? [];
    return {
        id: "Projects",
        label: `${co.short} Projects`,
        blocks: [
            { k: "h2", t: x.projects.h2 },
            { k: "p", r: [x.projects.intro, " Add ", link("AI Co-Lab", CO_LAB), " work with AI startups, or bring your own project (BYOP)."] },
            { k: "projects" },
            ...(x.projects.demand
                ? [
                    { k: "h3", t: x.projects.demand.h3 },
                    { k: "p", r: x.projects.demand.lead },
                    { k: "table", caption: x.projects.demand.caption, head: x.projects.demand.head, rows: x.projects.demand.rows },
                    { k: "note", r: x.projects.demand.source },
                ]
                : []),
            { k: "p", r: ["See what Learnbay learners have built on the ", link("student projects page", STUDENT_PROJECTS), "."] },
        ],
        // uniqueness (client rule, 70%+ per page): three full briefs per page, picked by city; the others show their
        // title and domain only, so every project stays listed but the long briefs do not repeat on every city page
        projects: (() => {
            const n = items.length;
            const pick = x.projects.pick ?? c.projectPick ?? co.projectPicks?.[c.key] ?? (n ? [0, 1, 2].map((i) => (c.reviewShuffle * 7 + i) % n) : []);
            const full = pick.filter((i) => i < n).map((i) => items[i]);
            const rest = items.filter((_, i) => !pick.includes(i)).map((p) => ({ ...p, body: null, challenge: undefined, result: undefined, uses: undefined }));
            return [...full, ...rest].map((p) => ({ ...p, logo: co.projects ? null : p.logo }));
        })(),
        projectsVisible: Math.min(6, items.length),
    };
}
function centre(c, x) {
    const body = x.centre.body.map((r) => ({ k: "p", r }));
    if (!c.centre)
        return {
            id: "Centre",
            label: "Learn Online",
            blocks: [{ k: "h2", t: x.centre.h2 }, ...body, { k: "button", label: "Book a Live Demo Class", demoPopup: 1, primary: 1 }],
        };
    return {
        id: "Centre",
        label: `${centreName(c)} Centre`,
        blocks: [
            { k: "h2", t: x.centre.h2 },
            ...body,
            { k: "p", r: [k("Address: "), c.centre.address] },
            { k: "p", r: [k("Getting there: "), c.centre.reach] },
            { k: "slot", name: "visitForm" },
        ],
    };
}
/* ---------- internal links ---------- */
const B = (slug) => `/blogs/${slug}`;
const built = (href) => !href.startsWith("/blogs/") || BLOGS_BUILT.has(href.slice(7));
/** the same-course "best ... in {city}" blog, where one is built */
export function blogFor(course, key) {
    const href = COURSE_PAGES[course][key]?.blog;
    return href && built(href) ? href : null;
}
const COURSE_INDIA_BLOG = {
    ai: { label: "Best AI Courses in India, Compared", href: B("best-ai-courses-in-india-compared") },
    ds: { label: "Best Data Science Courses in India, Compared", href: B("best-data-science-course-in-india") },
    ml: { label: "Best Machine Learning Courses in India", href: B("best-machine-learning-course-in-india") },
};
function guides(co, c, x) {
    const blog = blogFor(co.key, c.key);
    const fdeBlog = FDE_BLOGS[c.key];
    const choose = [
        ...(blog ? [{ label: `Best ${co.short} Courses in ${cityIn(c)}, Compared`, href: blog }] : []),
        ...(c.key !== "india" ? [COURSE_INDIA_BLOG[co.key]] : []),
        ...(co.key === "ds" ? [{ label: "How to Choose a Data Science Course", href: B("how-to-choose-the-right-data-science-program-for-your-career-goals") }] : []),
        ...(co.key !== "ds" ? [{ label: "How to Choose an AI Course with Placement", href: B("how-to-choose-best-ai-course-in-india-with-placement") }] : []),
        { label: "Generative AI and Agentic AI Courses Compared", href: B("best-generative-ai-agentic-ai-courses") },
        ...(fdeBlog ? [{ label: `Best FDE Courses in ${cityIn(c)}`, href: fdeBlog }] : [{ label: "Best Forward Deployed Engineer Courses in India", href: FDE_BLOGS.india }]),
    ].filter((l) => built(l.href));
    const careers = co.key === "ds"
        ? [
            { label: "Data Science Roadmap, Beginner to Specialist", href: B("data-science-roadmap-beginner-to-specialist") },
            { label: "Will AI Replace Data Scientists?", href: B("will-ai-replace-data-scientists") },
            { label: "Data Science Careers in the Agentic AI Age", href: B("accelerate-data-science-careers-in-agentic-ai") },
            { label: "Best Domains for Data Science and AI", href: B("best-domains-for-data-science-and-ai") },
            { label: "Most In-Demand Data Science Tools", href: B("8-most-demanded-data-science-tools") },
        ]
        : [
            { label: "High-Value AI Jobs in India", href: B("ai-jobs-in-india") },
            { label: "How AI Is Changing India's Job Market", href: B("impact-of-ai-on-indias-job-market") },
            { label: "Best Domains for Data Science and AI", href: B("best-domains-for-data-science-and-ai") },
            { label: "Skills to Survive Tech Layoffs", href: B("master-tech-layoffs-survival-skills") },
        ];
    const skills = [
        { label: "What Is Generative AI?", href: B("generative-ai-complete-guide") },
        { label: "What Is Agentic AI?", href: B("agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics") },
        { label: "Generative AI Learning Path, Step by Step", href: B("step-by-step-generative-ai-learning-path") },
        { label: "Generative AI Skills That Get You Hired", href: B("top-generative-ai-skills-to-get-hired") },
        { label: "Agentic AI Projects That Get You Hired", href: B("agentic-ai-projects-that-get-you-hired") },
        { label: "The Next Big Trends in AI", href: B("top-ai-trends") },
    ];
    // the India hub plus the next 5 city pages in the list, wrapping round: every page gets links from 5 others, and no
    // page carries the same full list of every city (a sitewide block that would repeat on every page)
    const all = Object.entries(COURSE_PAGES[co.key]).filter(([, p]) => p.page);
    const at = Math.max(0, all.findIndex(([key]) => key === c.key));
    const ring = [...all.slice(at + 1), ...all.slice(0, at)].filter(([key]) => key !== "india" && key !== c.key).slice(0, c.key === "india" ? undefined : 5); // the India hub links every city
    const hubEntry = all.find(([key]) => key === "india");
    const citySiblings = [...(hubEntry && c.key !== "india" ? [hubEntry] : []), ...ring].map(([, p]) => ({ label: `${co.short} Course in ${p.city}`, href: p.page }));
    // a country page links the India hub and the next country pages of its course (its own ring), not the city ring
    const countries = Object.entries(COUNTRY_PAGES[co.key]);
    const cat = Math.max(0, countries.findIndex(([key]) => key === c.key));
    const countrySiblings = [
        ...(hubEntry ? [{ label: `${co.short} Course in India`, href: hubEntry[1].page }] : []),
        ...[...countries.slice(cat + 1), ...countries.slice(0, cat)]
            .filter(([key, e]) => key !== c.key && e.country !== COUNTRY_PAGES[co.key][c.key]?.country)
            .slice(0, 5)
            .map(([, e]) => ({ label: `${co.short} Course in ${e.city}`, href: e.page })),
    ];
    const siblings = c.country ? countrySiblings : citySiblings;
    const inCity = c.country ? OTHER_IN_COUNTRY(co.key, c.key) : OTHER_IN_CITY(co.key, c.key);
    const programs = co.key === "ai"
        ? [
            { label: "GenAI and Agentic AI Master Program", href: "/genai-and-agentic-ai-master-program" },
            { label: "Forward Deployed AI Engineer Course", href: "/artificial-intelligence/forward-deployed-engineer-course" },
            { label: "AI Engineering Master Program", href: "/ai-engineering-master-program" },
            { label: "Generative AI and Agentic AI Program", href: "/genai-agentic-ai-program" },
            { label: "Applied AI Practitioner Program (no coding)", href: "/artificial-intelligence/applied-ai-practitioner-program" },
        ]
        : co.key === "ds"
            ? [
                { label: "Data Science and GenAI Program", href: "/datascience/data-science-and-ai-master-certification-program" },
                { label: "Data Science and AI Master Program", href: "/datascience/data-science-and-ai-master-certification-program" },
                { label: "Advanced Data Science Program", href: "/datascience/advance-data-science-certification-courses" },
                { label: "Data Science and AI for Managers", href: "/genai-agentic-ai-managers-leaders" },
                { label: "Data Analytics with Generative AI", href: "/artificial-intelligence/generative-ai-analytics-course" },
            ]
            : [
                { label: "Generative AI and Machine Learning Program for Tech Professionals", href: "/datascience/artificial-intelligence-certification-course" },
                { label: "AI Engineering Master Program", href: "/ai-engineering-master-program" },
                { label: "GenAI and Agentic AI Master Program", href: "/genai-and-agentic-ai-master-program" },
                { label: "Forward Deployed AI Engineer Course", href: "/artificial-intelligence/forward-deployed-engineer-course" },
            ];
    return {
        id: "Guides",
        label: `${co.short} Career Guides`,
        blocks: [
            { k: "h2", t: `${co.short} Career Guides and Course Comparisons` },
            { k: "p", r: [x.guidesIntro] },
            {
                k: "links",
                groups: [
                    { title: "Choose the right course", items: choose },
                    { title: co.key === "ds" ? "Data science careers" : "AI careers and jobs", items: careers.filter((l) => built(l.href)) },
                    { title: "Skills and projects", items: skills },
                ],
                more: [
                    { lead: "Programs", items: programs.filter((p) => p.href !== co.programHref || true) },
                    ...(inCity.length ? [{ lead: `More in ${cityIn(c)}`, items: inCity }] : []),
                    ...(siblings.length ? [{ lead: c.country ? `${co.short} course in India and other countries` : `${co.short} course in other cities`, items: siblings }] : []),
                ],
            },
        ],
    };
}
/** the "Explore" row under the hero: about 5 internal links, none with this page's own keyword */
function related(co, c) {
    const out = [{ label: co.program, href: co.programHref }];
    if (c.key !== "india" && co.hub.href.split("#")[0] !== co.programHref)
        out.push({ label: `${co.short} Course in India`, href: co.hub.href.split("#")[0] });
    const inCity = c.country ? OTHER_IN_COUNTRY(co.key, c.key) : OTHER_IN_CITY(co.key, c.key);
    out.push(...inCity.slice(0, 2));
    const fde = FDE_PAGES[c.key];
    if (fde && !out.some((o) => o.href === fde))
        out.push({ label: `FDE Course in ${cityIn(c)}`, href: fde });
    out.push({ label: "Student Projects", href: STUDENT_PROJECTS, external: true }, { label: "AI Co-Lab Startup Projects", href: CO_LAB });
    return out.slice(0, 6);
}
/** the centre's name: its own label, else the page's city */
const centreName = (c) => c.centre?.label ?? cityIn(c);
/* ---------- schema ---------- */
function isoDuration(d) {
    const m = d.match(/([\d.]+)\s*(day|week|month)/i);
    if (!m)
        return undefined;
    const n = parseFloat(m[1]);
    const unit = m[2].toLowerCase();
    if (unit === "day")
        return `P${n}D`;
    if (unit === "week")
        return `P${n}W`;
    return Number.isInteger(n) ? `P${n}M` : `P${Math.floor(n)}M${Math.round((n % 1) * 30)}D`;
}
function schema(co, c, faq, courseDescription, crumbs) {
    const URL = urlOf(c);
    return (next = { onsite: null, online: null }) => {
        const org = `https://www.learnbay.co/#${co.key}-${c.key}`;
        const course = `${URL}#course`;
        const hours = co.liveHours ? `PT${co.liveHours.replace(/\D/g, "")}H` : undefined;
        // Google needs courseSchedule or courseWorkload on every CourseInstance (Semrush, 18 Dec 2026: 35 DS and ML
        // pages had neither). The schedule is the batch timing the page shows: weekdays Monday to Thursday, 8:00 to
        // 10:30 PM IST; weekends Saturday and Sunday, 8:00 AM to 12:00 PM IST, repeated over the course length.
        const weeks = Math.round(parseInt(co.durationIso.replace(/\D/g, ""), 10) * 4.345);
        const days = (d) => d.map((x) => `https://schema.org/${x}`);
        const weekday = { "@type": "Schedule", duration: "PT10H", repeatFrequency: "Weekly", repeatCount: weeks, byDay: days(["Monday", "Tuesday", "Wednesday", "Thursday"]), startTime: "20:00", endTime: "22:30", scheduleTimezone: "Asia/Kolkata" };
        const weekend = { "@type": "Schedule", duration: "PT8H", repeatFrequency: "Weekly", repeatCount: weeks, byDay: days(["Saturday", "Sunday"]), startTime: "08:00", endTime: "12:00", scheduleTimezone: "Asia/Kolkata" };
        const centre = c.centre;
        return [
            {
                "@context": "https://schema.org",
                "@graph": [
                    {
                        "@type": "WebPage",
                        "@id": `${URL}#webpage`,
                        url: URL,
                        name: c.title,
                        description: c.description,
                        inLanguage: c.country ? "en" : "en-IN",
                        dateModified: c.updated,
                        breadcrumb: { "@id": `${URL}#breadcrumb` },
                        mainEntity: { "@id": course },
                        isPartOf: { "@type": "WebSite", name: "Learnbay", url: "https://www.learnbay.co/" },
                    },
                    {
                        "@type": "Course",
                        "@id": course,
                        name: `${c.h1} - ${co.program}`,
                        alternateName: c.keywords.slice(0, 4),
                        keywords: c.keywords.join(", "),
                        description: courseDescription,
                        url: URL,
                        inLanguage: "en",
                        ...(c.ogImage ? { image: c.ogImage } : {}),
                        provider: centre ? { "@id": org } : { "@id": ORG_ID },
                        timeRequired: co.durationIso,
                        coursePrerequisites: co.prerequisites,
                        educationalCredentialAwarded: co.credential,
                        financialAidEligible: c.country?.oneTime ? "Scholarship up to 25% on profile review" : "Scholarship up to 25% on profile review; no-cost EMI over 6, 9 or 12 months",
                        // country pages: the Offer stays in INR (client, 4 Dec 2026); the converted amounts change daily and are not marked up
                        offers: { "@type": "Offer", category: "Paid", price: co.price, priceCurrency: "INR", ...(c.country ? { areaServed: { "@type": "Country", name: c.country.name } } : {}) }, syllabusSections: co.modules.map((m) => ({
                            "@type": "Syllabus",
                            name: m.title,
                            ...(m.body ? { description: m.body } : {}),
                            ...(m.duration && isoDuration(m.duration) ? { timeRequired: isoDuration(m.duration) } : {}),
                        })),
                        hasCourseInstance: [
                            { "@type": "CourseInstance", name: "Live online, weekday batch", courseMode: "Online", ...(hours ? { courseWorkload: hours } : {}), courseSchedule: weekday, ...(next.online ? { startDate: next.online } : {}) },
                            { "@type": "CourseInstance", name: "Live online, weekend batch", courseMode: "Online", ...(hours ? { courseWorkload: hours } : {}), courseSchedule: weekend },
                            ...(centre
                                ? [{ "@type": "CourseInstance", name: `Live online with optional classroom labs at ${centre.area}`, courseMode: "Blended", ...(hours ? { courseWorkload: hours } : {}), courseSchedule: [weekday, weekend], location: { "@id": org } }]
                                : []),
                        ],
                    },
                    ...(centre
                        ? [
                            {
                                "@type": ["EducationalOrganization", "LocalBusiness"],
                                "@id": org,
                                name: `Learnbay - ${centreName(c)}`,
                                url: "https://www.learnbay.co/",
                                logo: LOGO,
                                image: c.ogImage ?? LOGO,
                                priceRange: co.monthly ? `${co.monthly}/month EMI; ${co.fee} + GST` : `${co.fee} + GST`,
                                parentOrganization: { "@id": ORG_ID },
                                telephone: "+91-7795687988",
                                email: "contacts@learnbay.co",
                                address: { "@type": "PostalAddress", streetAddress: centre.street, addressLocality: c.locality, addressRegion: c.region, postalCode: centre.postalCode, addressCountry: "IN" },
                                ...(centre.geo ? { geo: { "@type": "GeoCoordinates", ...centre.geo } } : {}),
                                hasMap: centre.map,
                            },
                        ]
                        : []),
                    ORG_NODE,
                    {
                        "@type": "BreadcrumbList",
                        "@id": `${URL}#breadcrumb`,
                        itemListElement: crumbs.map((x, i) => ({ "@type": "ListItem", position: i + 1, name: x.name, item: `https://www.learnbay.co${x.href}` })),
                    },
                ],
            },
            {
                "@context": "https://schema.org",
                "@type": "FAQPage",
                mainEntity: faq.flatMap((g) => g.items).map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
            },
        ];
    };
}
/* ---------- the page ---------- */
/** "Learnbay - X": the areas list as one line under the footer heading */
function areasText(c, d, own) {
    if (c.areas?.length)
        return [{ k: "p", r: [k(`${cityIn(c)} localities we serve`), `: ${c.areas.join(", ")}.`] }];
    return own ? d.cityText : [];
}
export function buildCourseCity(d, co, c, x, o = {}) {
    const URL = urlOf(c);
    const sec = (id) => d.sections.find((s) => s.id === id);
    const isHub = co.hub.href.split("#")[0] === pathOf(c);
    const crumbs = [
        { name: "Home", href: "/" },
        co.crumb,
        { name: `${co.short} Course in ${cityIn(c)}`, href: pathOf(c) },
    ];
    // the hub answers every shared question; a city page keeps its own and links to the hub
    const local = { id: "local", label: x.faqLabel, items: x.faq };
    const faqGroups = isHub ? [local, ...co.coreFaq(c)] : [local];
    const centreTab = c.centre ? { id: "Centre", label: `${centreName(c)} Centre` } : { id: "Centre", label: "Learn Online" };
    // a country page whose live fee is a one-time payment makes no EMI claim
    const oneTime = !!c.country?.oneTime;
    const monthly = oneTime ? null : co.monthly;
    return {
        ...d,
        path: pathOf(c),
        place: c.place,
        slug: c.slug,
        meta: {
            ...d.meta,
            title: c.title,
            description: c.description,
            canonical: URL,
            ogTitle: c.title,
            ogDescription: c.ogDescription,
            ogImage: c.ogImage ?? d.meta.ogImage,
            keywords: null,
            // new URLs stay out of the index until the client approves them; live URLs keep their indexing
            robots: c.isNew ? "noindex, nofollow" : "index, follow",
        },
        hero: {
            ...d.hero,
            eyebrow: x.hero.eyebrow,
            h1: c.h1,
            h1Span: c.h1Span,
            lede: x.hero.lede,
            highlights: co.highlights(c),
        },
        duration: { text: co.duration, q: `How long is the ${co.noun} in ${cityIn(c)}?` },
        // the live page's real alumni quotes: 4 per page, a different window on each city page (uniqueness); every quote is kept
        stories: d.stories && d.stories.kind === "quotes"
            ? {
                ...d.stories,
                sub: "Real career moves by Learnbay learners",
                items: d.stories.items.length > 5
                    ? ((all) => Array.from({ length: 4 }, (_, i) => all[(c.reviewShuffle * 3 + i) % all.length]))(d.stories.items)
                    : d.stories.items,
            }
            : d.stories && d.stories.kind === "real" && d.stories.people.length > 4
                ? // the same real alumni on every live DS page: 4 per page, a different window per city (every person kept site-wide)
                    ((s) => ({ ...s, people: Array.from({ length: 4 }, (_, i) => s.people[(c.reviewShuffle + i) % s.people.length]) }))(d.stories)
                : d.stories,
        fee: d.fee
            ? {
                ...d.fee,
                h2: `${co.short} Course Fees in ${cityIn(c)} & Batch Details`,
                sub: oneTime ? "One transparent fee, charged in INR" : "One transparent fee, with no-cost EMI",
                amount: co.feeBlock,
                gst: "+ 18% GST",
                scholarship: { ...d.fee.scholarship, body: "Get up to 25% off the fee, based on a quick profile review." },
            }
            : null,
        // the lab card follows the page's own city (contact.ts labs), never the borrowed base page's
        labId: c.centre ? { bangalore: "bengaluru", marathahalli: "bengaluru", noida: "delhi" }[c.key] ?? c.key : null,
        nav: [
            { id: "Program", label: "About the Course" },
            { id: "Why", label: "Why Learnbay" },
            { id: "Domain", label: "Domains" },
            { id: "Certification", label: "Certification" },
            { id: "Module", label: "Syllabus" },
            { id: "Tools", label: "Tools" },
            { id: "Job", label: "Placement" },
            { id: "Projects", label: "Projects" },
            centreTab,
            { id: "FAQ", label: "FAQs" },
        ],
        sections: [
            { id: "Program", label: "About the Course", blocks: about(co, c, x) },
            { id: "Why", label: "Why Learnbay", blocks: why(co, c, x) },
            { id: "Domain", label: "Domains", blocks: domain(co, x, sec("Domain")?.blocks ?? []) },
            { id: "Certification", label: "Certification", blocks: certification(co, x), certFrame: 1, certs: co.certs },
            { id: "Module", label: "Syllabus", blocks: syllabus(co, c, x), modules: co.modules.map((m, i) => ({ ...m, body: x.syllabus.bodies?.[i] ?? m.body })), ...(co.modulesLink ? { modulesLink: co.modulesLink } : {}) },
            { id: "Tools", label: "Tools & Tech Stack", blocks: tools(co, x) },
            { id: "Job", label: "Placement", blocks: placement(co, x) },
            projects(co, c, x, sec("Projects")),
            centre(c, x),
            {
                id: "Alumni",
                label: "Reviews",
                bare: 1,
                head: {
                    tag: "Reviews",
                    title: "Learnbay Reviews: Rated 4.7 on Google",
                    lede: "35,000+ learners since 2015. Independent ratings on Course Report, SwitchUp and Google, and top rated on LinkedIn.",
                },
                blocks: [{ k: "moves", tiles: 1, items: [] }],
            },
            guides(co, c, x),
            { id: "FAQ", label: "FAQs", blocks: [] },
        ],
        faq: { ...d.faq, sub: x.faqSub, groups: faqGroups },
        cityText: areasText(c, d, !o.borrowed),
        extra: {
            interest: co.interest,
            whatsappLauncher: "https://api.whatsapp.com/send/?phone=%2B916366841343&text&type=phone_number&app_absent=0",
            heroCta: { label: null, introVideo: null },
            heroNote: [monthly ? `From ${monthly}/month` : oneTime ? "Live online" : "No-cost EMI", "Up to 25% scholarship", "25 seats per batch"],
            related: related(co, c),
            heroFacts: [
                { title: monthly ? `${monthly}/month` : oneTime ? "Up to 25% scholarship" : "No-cost EMI", sub: monthly ? "No-cost EMI" : oneTime ? "On profile review" : "6, 9 or 12 months" },
                { title: "350+ hiring partners", sub: "Placement assistance" },
            ],
            heroTrust: { rating: "4.7", source: "on Google", learners: "35,000+ learners since 2015", href: "https://maps.app.goo.gl/Zoq3cu9uC1R9R6iz9" },
            heroFootnote: STAR_NOTE,
            heroForm: {
                title: "Request a Demo Session",
                perks: [oneTime ? "Fees in your currency" : "Fees & EMI", "Batch dates", "Live demo"],
                submit: "Book Live Demo Session",
                program: co.program,
                experience: [],
                // classes are live online (labs are optional, booked with a counsellor), so no Online / Offline toggle
                noMode: 1,
                formLocation: "city_hero",
                intent: "demo",
                done: { title: "Demo request received", body: "A counsellor will call {phone} on WhatsApp shortly with the fees, batch dates and your demo session slot." },
            },
            demoForm: {
                title: "Check Your AI Skill Gap",
                submit: "Start My 10-Minute Test",
                program: co.program,
                experience: EXPERIENCE,
                formLocation: "city_hero",
                intent: "skill-gap",
                noMode: 1,
                redirect: SKILLSNXT,
                lead: "Take the test now and see how AI-ready you are, based on your background.",
                done: { title: "Opening your 10-minute test", body: "Taking you to your AI skill gap test on SkillsNxt now." },
            },
            scholarshipForm: {
                title: null,
                submit: "Check Scholarship Eligibility",
                program: co.program,
                experience: EXPERIENCE,
                noMode: 1,
                formLocation: "city_fee",
                intent: "scholarship",
                done: { title: "Your profile is in for review", body: "A counsellor will call {phone} on WhatsApp shortly with your scholarship eligibility." },
            },
            ...(c.centre
                ? {
                    visitForm: {
                        title: `Visit our ${centreName(c)} centre`,
                        lead: c.centre.counselling
                            ? `Meet a counsellor at ${c.centre.counselling.area} to talk through the syllabus, fees and EMI before you enroll; project labs run at ${c.centre.area}.`
                            : `Meet a counsellor at ${c.centre.area} and see the classroom lab: talk through the syllabus, fees and EMI before you enroll.`,
                        submit: "Book My Visit",
                        program: co.program,
                        experience: [],
                        noMode: 1,
                        formLocation: "city_centre",
                        intent: "centre-visit",
                        done: { title: "Your visit request is in", body: "A counsellor will call {phone} on WhatsApp shortly to fix your visit." },
                    },
                    mapTitle: `Map: Learnbay centre in ${cityIn(c)}`,
                    centre: { label: "Learnbay centre: classroom lab and counselling visits", city: `${cityIn(c)}, ${c.centre.area}`, address: c.centre.address, mapQuery: `Learnbay, ${c.centre.address}` },
                }
                : {}),
            ...(monthly ? { feeMonthly: { amount: monthly, note: "+ GST. 6, 9 and 12-month no-cost EMI plans also available." } } : {}),
            feeNote: monthly ? null : oneTime ? "Up to 25% scholarship on profile review." : "No-cost EMI over 6, 9 or 12 months. Up to 25% scholarship on profile review.",
            // the AI page's timings and seat cap (client, 3 Dec 2026: reuse the AI page's where a program has none of its own)
            schedule: {
                seats: 25,
                seatsNote: "batches filling",
                flexi: `Miss a class? Your ${co.flexi} Flexi Pass lets you rejoin any live batch.`,
                online: {
                    title: "Live Online",
                    rows: [
                        { label: "Weekday batch", detail: c.country ? `Monday to Thursday, 8:00 - 10:30 PM IST (${c.country.zone.weekday})` : "Monday to Thursday, 8:00 - 10:30 PM IST", batch: true },
                        { label: "Weekend batch", detail: c.country ? `Saturday and Sunday, 8:00 AM - 12:00 PM IST (${c.country.zone.weekend})` : "Saturday and Sunday, 8:00 AM - 12:00 PM IST", batch: true },
                    ],
                },
                classroom: c.centre
                    ? {
                        title: `${centreName(c)} Lab & Centre`,
                        rows: [
                            { label: "Optional classroom labs", detail: `Project sessions face to face at ${c.centre.area}; coursework stays live online` },
                            { label: "Counselling visits", detail: c.centre.counselling ? `Meet a counsellor in person at ${c.centre.counselling.area}: ${c.centre.counselling.address}` : `Meet a counsellor in person at ${c.centre.area}` },
                            { label: `Learnbay ${cityIn(c)}`, detail: c.centre.address },
                        ],
                        cta: `Book a Visit in ${c.centre.counselling?.area ?? c.centre.area}`,
                    }
                    : {
                        title: "Learn from Anywhere",
                        // no centre to visit (online-only city or a country page): the tab's button opens the demo-class popup
                        // instead of the default "Visit BTM" link, whose form is not on these pages (10 Dec 2026 CTA fix)
                        cta: "Book a Live Demo Class",
                        demo: 1,
                        rows: [
                            { label: "Live online", detail: `Join every class from anywhere in ${cityIn(c)}` },
                            ...(c.country ? [{ label: `Your time zone (${c.country.zone.label})`, detail: c.country.zone.note ?? `Weekday classes: ${c.country.zone.weekday}. Weekend classes: ${c.country.zone.weekend}.` }] : []),
                            { label: "Counselling", detail: "Talk to a counsellor on a call or WhatsApp" },
                        ],
                    },
            },
            faqTitle: `FAQs: ${co.short} Course in ${cityIn(c)}`,
            ...(isHub ? {} : { faqMore: { lead: oneTime ? "Questions on eligibility, fees, certificates and placement are answered once on our " : "Questions on eligibility, fees, EMI, certificates and placement are answered once on our ", label: co.hub.label, href: co.hub.href } }),
            whatsappText: `Hi, I want details of the ${co.noun} in ${cityIn(c)} - fees and next batch.`,
            stickyLabel: "Book a Demo Session",
            jsonLd: schema(co, c, faqGroups, x.courseDescription, crumbs),
            batches: o.batches ?? [],
            ...(c.country?.collab ? { collab: c.country.collab } : co.collab ? { collab: co.collab } : {}),
            // country pages: the INR fee, a USD / local currency tab at the day's rate + 7%, and any figure the page shows today
            ...(c.country ? { feeConvert: { inr: Number(co.price), currencies: c.country.currencies, listed: c.country.listedFee ?? null } } : {}),
            skillJump: co.skillJump,
            areasHead: { title: `${co.short} Training Near You in ${cityIn(c)}`, lede: x.areasLede },
            breadcrumb: crumbs,
            reviewShuffle: c.reviewShuffle,
            // 6-8 of the real reviews per page, a different window for each page (uniqueness; every review is real)
            reviews: (() => {
                const all = [...realReviews, ...moreReviews];
                // spread the windows evenly over this course's city pages (link-map order), so sibling pages share few reviews
                const keys = Object.keys(COURSE_PAGES[co.key]);
                const step = Math.max(1, Math.floor(all.length / keys.length));
                // country pages are not in the city list: their own window, set by reviewShuffle
                const start = c.country ? (c.reviewShuffle * 5) % all.length : (Math.max(0, keys.indexOf(c.key)) * step) % all.length;
                return Array.from({ length: Math.min(8, Math.max(6, step * 2)) }, (_, i) => all[(start + i) % all.length]);
            })(),
            stripCta: { title: "This could be you!", caption: `Your role today → ${co.nextRole}, next`, button: "Check Your AI Skill Gap", redirect: SKILLSNXT },
            closing: x.closing,
            feeAfter: "Projects",
            menu: [
                { id: "Program", label: "About" },
                { id: "Module", label: "Syllabus" },
                { id: "Job", label: "Placement" },
                { id: "Projects", label: "Projects" },
                { id: "fees", label: "Fees & Batches" },
                centreTab,
                { id: "Alumni", label: "Reviews" },
                { id: "FAQ", label: "FAQs" },
            ],
        },
    };
}
