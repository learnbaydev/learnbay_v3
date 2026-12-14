/**
 * Who links to whom (plan section 4, client 9 Dec 2026): every Data Science, AI and ML city page, its "best ... in
 * {city}" blog, and the FDE pages in the same city. One place, so internal links never point at a page that is not
 * built, and anchors stay one per target.
 *
 * `NEW_PAGES_BUILT`: new URLs appear in link rows only once their page exists in this build. `BLOGS_BUILT`: blog
 * slugs that exist (content/articles/index.ts); add a slug when its blog ships.
 */
const DS = (place, slug) => `/datascience/${place}/${slug}`;
const B = (slug) => `/blogs/${slug}`;
/**
 * learnbay_v3, release 2026-12-11 (base + blogs-ai/da/ds/genai + existing-pages): the reference's lists below also
 * name the new-* sets (six new city URLs, the guide blogs), which have not shipped here yet. UNSHIPPED keeps them out
 * of the link rows, and unshipped() (./unshipped.js) unlinks them in the copy. Remove each line as its set ships.
 */
export const UNSHIPPED = new Set([
    "/datascience/india/artificial-intelligence-ai-course-training-india",
    "/datascience/india/artificial-intelligence-ai-course-training-kolkata",
    "/datascience/india/data-science-course-training-in-chandigarh",
    "/datascience/india/data-science-course-training-in-ahmedabad",
    "/datascience/india/data-science-course-training-in-lucknow",
    "/datascience/india/data-science-course-training-in-dehradun",
    B("best-ai-courses-in-hyderabad"),
    B("best-ai-courses-in-chennai"),
    B("best-ai-courses-in-mumbai"),
    B("best-data-science-course-in-delhi"),
    B("best-data-science-course-in-chennai"),
    B("best-data-science-course-in-mumbai"),
    B("best-machine-learning-course-in-india"),
    B("data-science-course-fees-in-india"),
    B("ai-course-fees-in-india"),
    B("data-scientist-salary-in-india"),
    B("ai-engineer-salary-in-india"),
    B("machine-learning-engineer-salary-in-india"),
    B("data-science-projects"),
    B("ai-projects"),
    B("machine-learning-projects"),
    B("data-science-interview-questions"),
    B("machine-learning-interview-questions"),
    B("how-to-become-an-ai-engineer"),
    B("machine-learning-roadmap"),
    B("data-science-vs-data-analytics"),
    B("ai-vs-machine-learning"),
    B("agentic-ai-vs-generative-ai"),
]);
const shipped = (href) => !UNSHIPPED.has(href);
/** new URLs (not on the live site) built so far */
export const NEW_PAGES_BUILT = new Set([
    "/datascience/india/artificial-intelligence-ai-course-training-india",
    "/datascience/india/artificial-intelligence-ai-course-training-kolkata",
    "/datascience/india/data-science-course-training-in-chandigarh",
    "/datascience/india/data-science-course-training-in-ahmedabad",
    "/datascience/india/data-science-course-training-in-lucknow",
    "/datascience/india/data-science-course-training-in-dehradun",
].filter(shipped));
export const BLOGS_BUILT = new Set([
    "8-most-demanded-data-science-tools",
    "accelerate-data-science-careers-in-agentic-ai",
    "agentic-ai-projects-that-get-you-hired",
    "agentic-ai-ultimate-guide-to-frameworks-use-cases-and-ethics",
    "ai-jobs-in-india",
    "best-ai-courses-in-bangalore-with-placement-assistance",
    "best-ai-courses-in-delhi",
    "best-ai-courses-in-india-compared",
    "best-ai-courses-in-pune",
    "best-data-science-course-in-hyderabad",
    "best-data-science-course-in-india",
    "best-data-science-course-in-pune",
    "best-domains-for-data-science-and-ai",
    "best-forward-deployed-engineer-courses-in-bangalore",
    "best-forward-deployed-engineer-courses-in-chennai",
    "best-forward-deployed-engineer-courses-in-delhi",
    "best-forward-deployed-engineer-courses-in-hyderabad",
    "best-forward-deployed-engineer-courses-in-india",
    "best-forward-deployed-engineer-courses-in-pune",
    "best-generative-ai-agentic-ai-courses",
    "data-science-roadmap-beginner-to-specialist",
    "generative-ai-complete-guide",
    "how-to-choose-best-ai-course-in-india-with-placement",
    "how-to-choose-the-right-data-science-program-for-your-career-goals",
    "impact-of-ai-on-indias-job-market",
    "latest-data-science-trends",
    "master-tech-layoffs-survival-skills",
    "step-by-step-generative-ai-learning-path",
    "top-ai-trends",
    "top-generative-ai-skills-to-get-hired",
    "will-ai-replace-data-scientists",
    // course-city blogs (pilot/course-blogs), 9 Dec 2026
    "best-ai-courses-in-hyderabad",
    "best-ai-courses-in-chennai",
    "best-ai-courses-in-mumbai",
    "best-data-science-course-in-delhi",
    "best-data-science-course-in-chennai",
    "best-data-science-course-in-mumbai",
    "best-machine-learning-course-in-india",
    "data-science-course-fees-in-india",
    "ai-course-fees-in-india",
    "data-scientist-salary-in-india",
    "ai-engineer-salary-in-india",
    "machine-learning-engineer-salary-in-india",
    "data-science-projects",
    "ai-projects",
    "machine-learning-projects",
    "data-science-interview-questions",
    "machine-learning-interview-questions",
    "how-to-become-an-ai-engineer",
    "machine-learning-roadmap",
    "data-science-vs-data-analytics",
    "ai-vs-machine-learning",
    "agentic-ai-vs-generative-ai",
].filter((slug) => shipped(B(slug))));
const ALL = {
    ai: {
        india: { city: "India", page: DS("india", "artificial-intelligence-ai-course-training-india"), blog: B("best-ai-courses-in-india-compared") },
        bangalore: { city: "Bangalore", page: DS("bangalore", "artificial-intelligence-ai-course-training-bangalore"), blog: B("best-ai-courses-in-bangalore-with-placement-assistance") },
        pune: { city: "Pune", page: DS("pune", "artificial-intelligence-ai-course-training-pune"), blog: B("best-ai-courses-in-pune") },
        delhi: { city: "Delhi NCR", page: DS("delhi", "artificial-intelligence-ai-course-training-delhi"), blog: B("best-ai-courses-in-delhi") },
        hyderabad: { city: "Hyderabad", page: DS("hyderabad", "artificial-intelligence-ai-course-training-hyderabad"), blog: B("best-ai-courses-in-hyderabad") },
        chennai: { city: "Chennai", page: DS("chennai", "artificial-intelligence-ai-course-training-chennai"), blog: B("best-ai-courses-in-chennai") },
        mumbai: { city: "Mumbai", page: DS("mumbai", "artificial-intelligence-ai-course-training-mumbai"), blog: B("best-ai-courses-in-mumbai") },
        kolkata: { city: "Kolkata", page: DS("india", "artificial-intelligence-ai-course-training-kolkata") },
    },
    ds: {
        // the DS India hub is a program-style page (/datascience/data-science-course-training-in-india)
        india: { city: "India", page: "/datascience/data-science-course-training-in-india", blog: B("best-data-science-course-in-india") },
        // client, 9 Dec 2026: the DS Bangalore page is not edited; links to it are fine, nothing else targets its keywords
        bangalore: { city: "Bangalore", page: DS("bangalore", "data-science-course-training-in-bangalore") },
        marathahalli: { city: "Marathahalli", page: DS("bangalore", "data-science-course-training-in-marathahalli") },
        pune: { city: "Pune", page: DS("pune", "data-science-course-training-in-pune"), blog: B("best-data-science-course-in-pune") },
        delhi: { city: "Delhi NCR", page: DS("delhi", "data-science-course-training-in-delhi"), blog: B("best-data-science-course-in-delhi") },
        noida: { city: "Noida", page: DS("india", "data-science-course-training-in-noida") },
        hyderabad: { city: "Hyderabad", page: DS("hyderabad", "data-science-course-training-in-hyderabad"), blog: B("best-data-science-course-in-hyderabad") },
        chennai: { city: "Chennai", page: DS("chennai", "data-science-course-training-in-chennai"), blog: B("best-data-science-course-in-chennai") },
        mumbai: { city: "Mumbai", page: DS("mumbai", "data-science-course-training-in-mumbai"), blog: B("best-data-science-course-in-mumbai") },
        kolkata: { city: "Kolkata", page: DS("india", "data-science-course-training-in-kolkata") },
        bhubaneswar: { city: "Bhubaneswar", page: DS("india", "data-science-course-training-in-bhubaneswar") },
        coimbatore: { city: "Coimbatore", page: DS("india", "data-science-course-training-in-coimbatore") },
        indore: { city: "Indore", page: DS("india", "data-science-course-training-in-indore") },
        jaipur: { city: "Jaipur", page: DS("india", "data-science-course-training-in-jaipur") },
        kochi: { city: "Kochi", page: DS("india", "data-science-course-training-in-kochi") },
        nagpur: { city: "Nagpur", page: DS("india", "data-science-course-training-in-nagpur") },
        patna: { city: "Patna", page: DS("india", "data-science-course-training-in-patna") },
        chandigarh: { city: "Chandigarh", page: DS("india", "data-science-course-training-in-chandigarh") },
        ahmedabad: { city: "Ahmedabad", page: DS("india", "data-science-course-training-in-ahmedabad") },
        lucknow: { city: "Lucknow", page: DS("india", "data-science-course-training-in-lucknow") },
        dehradun: { city: "Dehradun", page: DS("india", "data-science-course-training-in-dehradun") },
    },
    ml: {
        bangalore: { city: "Bangalore", page: DS("bangalore", "machine-learning-course-training-in-bangalore") },
        pune: { city: "Pune", page: DS("pune", "machine-learning-course-training-in-pune") },
        delhi: { city: "Delhi NCR", page: DS("delhi", "machine-learning-course-training-in-delhi") },
        hyderabad: { city: "Hyderabad", page: DS("hyderabad", "machine-learning-course-training-in-hyderabad") },
        chennai: { city: "Chennai", page: DS("chennai", "machine-learning-course-training-in-chennai") },
        mumbai: { city: "Mumbai", page: DS("mumbai", "machine-learning-course-training-in-mumbai") },
    },
};
/** every live page is in the build; a new URL only once it is built */
const isNew = (href) => /artificial-intelligence-ai-course-training-(india|kolkata)$|data-science-course-training-in-(chandigarh|ahmedabad|lucknow|dehradun)$/.test(href);
const live = (href) => (href && (!isNew(href) || NEW_PAGES_BUILT.has(href)) ? href : undefined);
export const COURSE_PAGES = Object.fromEntries(Object.entries(ALL).map(([course, cities]) => [
    course,
    Object.fromEntries(Object.entries(cities).map(([key, e]) => [key, { ...e, page: live(e.page) }])),
]));
/** the FDE pages and blogs (built and released 7-10 Dec 2026) */
export const FDE_PAGES = {
    india: "/artificial-intelligence/forward-deployed-engineer-course-in-india",
    bangalore: "/artificial-intelligence/forward-deployed-engineer-course-in-bangalore",
    pune: "/artificial-intelligence/forward-deployed-engineer-course-in-pune",
    delhi: "/artificial-intelligence/forward-deployed-engineer-course-in-delhi",
    noida: "/artificial-intelligence/forward-deployed-engineer-course-in-delhi",
    hyderabad: "/artificial-intelligence/forward-deployed-engineer-course-in-hyderabad",
    chennai: "/artificial-intelligence/forward-deployed-engineer-course-in-chennai",
};
export const FDE_BLOGS = {
    india: B("best-forward-deployed-engineer-courses-in-india"),
    bangalore: B("best-forward-deployed-engineer-courses-in-bangalore"),
    pune: B("best-forward-deployed-engineer-courses-in-pune"),
    delhi: B("best-forward-deployed-engineer-courses-in-delhi"),
    noida: B("best-forward-deployed-engineer-courses-in-delhi"),
    hyderabad: B("best-forward-deployed-engineer-courses-in-hyderabad"),
    chennai: B("best-forward-deployed-engineer-courses-in-chennai"),
};
const LABEL = { ai: "AI Course", ds: "Data Science Course", ml: "Machine Learning Course" };
export const COUNTRY_PAGES = {
    ai: {
        dubai: { city: "Dubai", page: DS("dubai", "artificial-intelligence-ai-course-training-dubai"), country: "uae" },
        canada: { city: "Canada", page: DS("canada", "artificial-intelligence-ai-course-training-canada"), country: "canada" },
    },
    ml: {
        dubai: { city: "Dubai", page: DS("dubai", "machine-learning-course-training-in-dubai"), country: "uae" },
        canada: { city: "Canada", page: DS("canada", "machine-learning-course-training-in-canada"), country: "canada" },
    },
    ds: {
        dubai: { city: "Dubai", page: DS("dubai", "data-science-course-training-in-dubai"), country: "uae" },
        canada: { city: "Canada", page: DS("canada", "data-science-course-training-in-canada"), country: "canada" },
        usa: { city: "USA", page: DS("usa", "data-science-course-training-in-usa"), country: "usa" },
        austin: { city: "Austin", page: DS("austin", "data-science-course-training-in-austin"), country: "usa" },
        uk: { city: "UK", page: DS("uk", "data-science-course-training-in-uk"), country: "uk" },
        singapore: { city: "Singapore", page: DS("singapore", "data-science-course-training-in-singapore"), country: "singapore" },
        malaysia: { city: "Malaysia", page: DS("malaysia", "data-science-course-training-in-malaysia"), country: "malaysia" },
        southafrica: { city: "South Africa", page: DS("southafrica", "data-science-course-training-in-south-africa"), country: "southafrica" },
        nigeria: { city: "Nigeria", page: DS("nigeria", "data-science-course-training-in-nigeria"), country: "nigeria" },
        egypt: { city: "Egypt", page: DS("egypt", "data-science-course-training-in-egypt"), country: "egypt" },
        bangladesh: { city: "Bangladesh", page: DS("bangladesh", "data-science-course-training-in-bangladesh"), country: "bangladesh" },
        dhaka: { city: "Dhaka", page: DS("bangladesh", "data-science-course-training-in-dhaka"), country: "bangladesh" },
    },
};
/** the other Learnbay course pages for the same country (country pages only) */
export function OTHER_IN_COUNTRY(course, key) {
    const own = COUNTRY_PAGES[course][key]?.country;
    if (!own)
        return [];
    const out = [];
    for (const other of ["ai", "ds", "ml"]) {
        for (const [kk, e] of Object.entries(COUNTRY_PAGES[other])) {
            if (e.country !== own || (other === course && kk === key))
                continue;
            out.push({ label: `${LABEL[other]} in ${e.city}`, href: e.page });
        }
    }
    return out;
}
/** the other Learnbay course pages in the same city: one link each, with that page's own anchor */
export function OTHER_IN_CITY(course, key) {
    // Delhi NCR pages also reach the Noida DS page, and Noida reaches the Delhi NCR ones
    const keys = key === "delhi" ? ["delhi", "noida"] : key === "noida" ? ["noida", "delhi"] : [key];
    const out = [];
    for (const other of ["ai", "ds", "ml"]) {
        for (const kk of keys) {
            if (other === course && kk === key)
                continue;
            const e = COURSE_PAGES[other][kk];
            if (e?.page && !out.some((o) => o.href === e.page))
                out.push({ label: `${LABEL[other]} in ${e.city}`, href: e.page });
        }
    }
    const fde = FDE_PAGES[key];
    if (fde && key !== "india")
        out.push({ label: `Forward Deployed Engineer Course in ${key === "noida" ? "Delhi NCR" : ALL.ai[key]?.city ?? ALL.ds[key]?.city}`, href: fde });
    return out;
}
