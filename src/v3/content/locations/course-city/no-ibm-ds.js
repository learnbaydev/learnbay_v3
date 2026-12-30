import { DS_COURSE } from "./course-ds";
import { k } from "./kit";
/**
 * The new data science city pages name no IBM (client, 21 Dec 2026). NO_IBM_DS_COURSE is the shared DS course without
 * its IBM certificate and mark; noIbmBase(d) takes IBM out of the borrowed Jaipur page data. Same rules as ds-lucknow.js.
 */
export const NO_IBM_DS_COURSE = {
    ...DS_COURSE,
    certLines: [[k("Course completion:"), " certificate for the full program"], ...DS_COURSE.certLines.filter((l) => !JSON.stringify(l).includes("IBM"))],
    certs: DS_COURSE.certs.filter((x) => !x.title.includes("IBM")),
    // no partner mark in the hero
    collab: [],
    credential: "Course completion certificate and a capstone project certificate",
    highlights: (c) => DS_COURSE.highlights(c).map((t) => (t.includes("IBM") ? "Capstone project certificate" : t)),
};
/** the base data's HR brief without the company's name and logo; the other project cards are untouched */
const HR_PROJECT = {
    title: "HR Analytics",
    body: "A large employer wants to understand performance and attrition across 14,000+ employees. Explore the HR data, chart the patterns and build regression and classification models that show what drives them.",
    logo: null,
};
/** the two alumni whose quotes name IBM are left off these pages; the other four real quotes show as written */
const IBM_QUOTES = new Set(["jaya", "israr"]);
/** also: the borrowed data's 175% average hike shows as the 129%* used on the rest of the page (SEO check, 30 Dec 2026) */
export const noIbmBase = (d) => ({
    ...d,
    stories: { ...d.stories, people: d.stories.people.filter((p) => !IBM_QUOTES.has(p)), stats: d.stories.stats.map((s) => (s.value === "175%" ? { ...s, value: "129%*" } : s)) },
    sections: d.sections.map((s) => (s.projects ? { ...s, projects: s.projects.map((p) => (p.title.includes("IBM") ? { ...p, ...HR_PROJECT } : p)) } : s)),
});
