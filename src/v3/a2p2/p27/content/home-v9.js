import { asset } from "@/v3/a2p2/lib/asset";
import { fig } from "@/v3/a2p2/content/assets";
import { programsSection, reviewColumns } from "@/v3/a2p2/content/figma-home";
/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */
/** "I want to become" (Autonix cycling card). Each role links to its program. */
export const becomeRoles = [
    { role: "Data Scientist", href: "/datascience/advance-data-science-certification-courses" },
    { role: "GenAI / AI Engineer", href: "/genai-and-agentic-ai-master-program" },
    { role: "Forward Deployed AI Engineer", href: "/artificial-intelligence/forward-deployed-engineer-course" },
    { role: "Cloud & DevOps Engineer", href: "/cloud-and-devops/ai-powered-cloud-devops-masters-certification" },
    { role: "Data / Business Analyst", href: "/artificial-intelligence/generative-ai-analytics-course" },
    { role: "AI Leader", href: "/genai-agentic-ai-managers-leaders" },
];
const roleOf = {
    genai: "GenAI Engineer",
    fde: "Forward Deployed AI Engineer",
    ads: "Data Scientist",
    cloud: "Cloud & DevOps Engineer",
    applied: "Business Analyst",
    sde: "Software Engineer",
    managers: "Senior Managers and Leaders",
};
const IBM = { src: fig("partner-ibm.webp"), alt: "IBM", width: 181, height: 68 };
const MICROSOFT = { src: fig("partner-microsoft.webp"), alt: "Microsoft", width: 306, height: 68 };
const certsOf = {
    genai: [IBM, MICROSOFT],
    fde: [IBM, MICROSOFT],
    ads: [IBM, MICROSOFT],
    cloud: [IBM, MICROSOFT],
    applied: [IBM, MICROSOFT],
    sde: [IBM],
    managers: [IBM],
};
const interestOf = {
    genai: "Generative AI",
    fde: "Generative AI",
    ads: "Data Science & AI Courses",
    cloud: "Cloud Computing & DevOps",
    applied: "Data Science & AI Courses",
    sde: "Data Structure Algorithms & System Design",
    managers: "Generative AI",
};
/** AI-generated flat illustrations (public/images/courses/MANIFEST.md). Never named, never quoted. */
const imageOf = {
    genai: [asset("/images/courses/course-genai"), "yellow"],
    fde: [asset("/images/courses/course-fde"), "mint"],
    ads: [asset("/images/courses/course-data-science"), "lilac"],
    cloud: [asset("/images/courses/course-cloud"), "sky"],
    applied: [asset("/images/courses/course-analytics"), "peach"],
    sde: [asset("/images/courses/course-sde"), "pink"],
    managers: [asset("/images/courses/course-leaders"), "sand"],
};
const modeOf = (meta) => (/live/i.test(meta) ? meta : "Live");
export const courses = programsSection.cards.map(({ p, tags }) => ({
    id: p.id,
    role: roleOf[p.id] ?? p.audience,
    title: p.title,
    duration: p.meta[0].replace("Months", "months"),
    mode: modeOf(p.meta[1]),
    certs: certsOf[p.id] ?? [],
    href: p.href,
    interest: interestOf[p.id] ?? "Generative AI",
    image: imageOf[p.id][0],
    tile: imageOf[p.id][1],
    tags,
}));
/* ------------------------------------------------------------------ */
/* Reviews                                                             */
/* ------------------------------------------------------------------ */
const flat = reviewColumns.flat();
export const writtenReviews = flat.filter((r) => r.kind === "written");
export const platformReviews = flat.filter((r) => r.kind === "platform");
export const hikeReviews = flat.filter((r) => r.kind === "hike");
/** Figma ratings first, then the live platforms Figma does not rate. */
export const ratingLine = [
    ...platformReviews.map((p) => ({ platform: p.platform, value: p.rating, note: p.note })),
    { platform: "Google", value: "4.7", note: "Google reviews" },
    { platform: "LinkedIn", value: "Top Rated", note: "LinkedIn" },
];
/* ------------------------------------------------------------------ */
/* Bento (Educast): real facts only (Figma comparison + why)           */
/* ------------------------------------------------------------------ */
export const bento = {
    live: { value: "300+", label: "hours of live sessions", body: "Small batches, every session recorded for later." },
    mentors: { value: "40+", label: "practitioner mentors", body: "From Microsoft, Google, Amazon, Walmart and PayPal." },
    builds: { value: "40+", label: "guided builds", body: "Then an AI Co-Lab capstone scoped by a partner founder." },
    flexi: { value: "3-year", label: "flexi pass", body: "Switch batches or instructors when life shifts." },
    support: { value: "1:1", label: "doubt clearing", body: "Plus 24/7 technical support between sessions." },
    cert: { label: "Certification you earn", body: "Awarded on assessment, with IBM and Microsoft." },
    colab: {
        label: "AI Co-Lab",
        body: "Live problem statements from partner startups.",
        href: "/ai-co-lab",
        // live /ai-co-lab FAQ: "You'll build GenAI-powered apps, agentic workflows, RAG systems, and AI automation tools"
        builds: ["GenAI-powered apps", "Agentic workflows", "RAG systems", "AI automation tools"],
    },
};
/* ------------------------------------------------------------------ */
/* Locations (Project Innovation Labs)                                 */
/* ------------------------------------------------------------------ */
/** Approximate city positions (longitude, latitude), used only to place pins on an abstract dot grid. */
export const labPins = [
    { city: "Delhi NCR", lon: 77.3, lat: 28.6 },
    { city: "Kolkata", lon: 88.4, lat: 22.6 },
    { city: "Mumbai", lon: 72.8, lat: 19.1 },
    { city: "Pune", lon: 73.9, lat: 18.5 },
    { city: "Hyderabad", lon: 78.4, lat: 17.4 },
    { city: "Bengaluru", lon: 77.6, lat: 12.95, hq: true },
    { city: "Chennai", lon: 80.3, lat: 13.1 },
];
