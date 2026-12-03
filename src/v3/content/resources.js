/**
 * /blogs (Resources) content, extracted from the live page (analysis/raw-html/blogs.html and
 * analysis/copy/blogs.md, captured 2026-11-24/25). Article titles, slugs, categories, images and
 * dates come from the live Blog JSON-LD and cards; video titles, durations, views and links from the
 * live YouTube rail; program cards from the live "Enjoyed the reading?" rail. Every article links to
 * its live URL /blogs/<slug>.
 */
import { blogPosts, videoGuides } from "./blogs";
import { realAlumni } from "./alumni-real";

const CDN = "https://d32and0ii3b8oy.cloudfront.net/adlearnbay";

export const resourcesMeta = {
    title: "Learnbay Blog: AI Career Guides, Reports & Roadmaps",
    description: "AI and data science career guides, hiring reports and learning roadmaps for working professionals. Sourced data, clear next steps, free to read.",
    canonical: "https://www.learnbay.co/blogs",
    kicker: "The Learnbay Blog · AI, data & tech, explained",
    h1: "AI career guides, reports and roadmaps, in one place.",
    lede: "Byte-sized guides on GenAI, agentic AI, data science and the tools shaping them, plus the skills, roadmaps and hiring trends that tell you what to learn next. Written for working professionals, sourced, and free to read.",
    featuredKicker: "Course guides",
    latestKicker: "Latest from the desk",
    latestH2: "Latest AI career guides, reports and roadmaps",
    videoKicker: "On YouTube · @Learnbay",
    videoH2: "Prefer to watch? Video guides on AI careers and skills.",
    videoLede: "The desk doesn’t just write the research, it films it. Career guides, roadmaps, live projects and skill breakdowns, made by the same people who did the scoring. No slides read aloud.",
    youtube: "https://bit.ly/Learnbay_YouTube",
    programsKicker: "Role-focused cohorts · certified by IBM and Microsoft",
    programsH2: "Enjoyed the reading? These programs can help you build on it.",
    programsNote: "Fees are listed on each program page and confirmed on a counselling call, because the right number depends on the track and the batch you join.",
    allPrograms: "/data-science-courses",
    flagshipKicker: "Done reading? Start building.",
    flagshipH2: "Stop reading about AI agents. Start building them.",
    flagshipBody: "The GenAI & Agentic AI Master Program is for working engineers who want to build and ship GenAI and agentic AI systems, not just talk about them. It’s 9 months of live classes, with weekday or weekend batches that fit around a full-time job.",
    flagshipHref: "/genai-and-agentic-ai-master-program",
    flagshipNote: "No payment, no obligation. A counsellor maps your background to the right track, and if this program isn’t the right fit, they’ll tell you.",
    flagshipFine: "Fees are listed on the program page and confirmed on your call, as they depend on track and batch. Placement assistance is included; placement is not guaranteed. Durations are indicative and confirmed before your batch begins. Ratings are from third-party review platforms.",
    reviewsKicker: "1,000+ reviews on platforms we cannot edit",
    reviewsH2: "35,000 professionals started with a guide like this.",
    reviewsLede: "Then they enrolled, finished, and changed jobs. Their reviews live on SwitchUp, Course Report, Trustpilot, Google and Shiksha, none of which we control.",
    reviewsFine: "Roles and companies are as shared by the alumni. Ratings are from the platforms named.",
    newsletterKicker: "Two ways to get the next one",
    newsletterH2: "Get new AI reports and roadmaps in your inbox.",
    desk: {
        label: "Email · monthly",
        title: "The Desk",
        body: "One email, the day a guide changes: a refreshed report, a new hiring number, or a syllabus that quietly moved. No drip sequence after you sign up.",
        note: "One email a month. Unsubscribe in one click.",
    },
    linkedin: {
        label: "LinkedIn · weekly",
        title: "Careers in the AI shift",
        body: "A shorter weekly read: one hiring signal worth knowing, one skill worth adding, and one course claim we checked so you don’t have to.",
        href: "https://www.linkedin.com/company/learnbay/",
        followers: "25,376 followers",
    },
    counsellorKicker: "Still deciding",
    counsellorH2: "Turn the roadmap into a plan: 15 minutes with a counsellor.",
    counsellorBody: "Tell a counsellor your background, the role you want and the hours you can give each week. You will get a straight answer on which track fits, including whether Learnbay is the wrong choice for you.",
    counsellorCta: "Book free counselling",
};

export const resourceFilters = [
    { id: "all", label: "Everything" },
    { id: "course-guides", label: "Course guides" },
    { id: "careers", label: "Careers & hiring" },
    { id: "genai", label: "GenAI & agentic AI" },
    { id: "skills", label: "Skills & roadmaps" },
];

export const flagshipPoints = [
    { title: "Learn it for your role", body: "Pick a track: SDE, Cloud & DevOps, or Data Analyst." },
    { title: "Build on real domain problems", body: "Two months of electives and live projects in BFSI, retail or manufacturing." },
    { title: "300+ hours, all live", body: "Taught in real time, so you can ask questions, not rewind videos." },
    { title: "Backed after you finish", body: "Career support for up to 3 years. Certified by IBM, Microsoft & IIT Patna." },
];

export const flagshipGlance = [
    { k: "Duration", v: "9 months" },
    { k: "Format", v: "100% live, weekday or weekend" },
    { k: "Live teaching", v: "300+ hours" },
    { k: "Certification", v: "IBM, Microsoft, IIT Patna" },
    { k: "Career support", v: "Up to 3 years" },
];

export const resourcePrograms = [
    { title: "GenAI & Agentic AI Certification", href: "/genai-and-agentic-ai-master-program", meta: "9 months · Live + hybrid", audience: "For engineers building GenAI & agentic AI systems", points: ["Role tracks for SDE, Cloud & DevOps or Data Analyst.", "Domain electives in BFSI, retail and manufacturing.", "Two months of domain electives and live projects."], tile: "#b7a2ff" },
    { title: "Forward Deployed AI Engineer", href: "/artificial-intelligence/forward-deployed-engineer-course", meta: "12 months · Live + hybrid", audience: "For engineers delivering enterprise AI from design to deployment", points: ["Advanced RAG, enterprise AI and agentic engineering.", "Tracks in Software & SaaS, Data & Analytics, Cloud.", "Optional DSA track for product-company interviews."], tile: "#8cc2ff" },
    { title: "Advanced Data Science & ML", href: "/datascience/advance-data-science-certification-courses", meta: "12 months · Live + hybrid", audience: "For tech professionals going deep on modelling", points: ["Hiring prep begins in month 5, mid-programme.", "Statistics, ML and deep learning, then domain specialisation.", "Electives in NLP, computer vision or R."], tile: "#84dcaa" },
    { title: "AI-Powered Cloud & DevOps", href: "/cloud-and-devops/ai-powered-cloud-devops-masters-certification", meta: "9 months · Live + hybrid", audience: "For engineers building and operating AI infrastructure at scale", points: ["Role-based specialisation across cloud and DevOps.", "Pipelines, infrastructure, reliability and cost at scale.", "IBM and Microsoft certification track."], tile: "#ffab80" },
    { title: "Applied AI & Business Analytics", href: "/artificial-intelligence/applied-ai-practitioner-program", meta: "9 months · No coding needed", audience: "For professionals using AI to solve business problems", points: ["No prior coding experience required.", "For BAs, BFSI, marketing, supply chain, HR and consulting.", "Career readiness begins in month 5."], tile: "#ffcc3d" },
];

export const reviewStats = [
    { v: "4.69", k: "SwitchUp" },
    { v: "4.52", k: "Course Report" },
    { v: "9,000+", k: "career transitions" },
];

/**
 * Alumni cards, from the client's real alumni pack only (alumni-real.ts): photo, name, previous role,
 * current role and company as supplied. The live page's three quote cards were dropped (2026-11-27):
 * their photos could not be matched to the named reviewers (the "Dhivya K." photo is Shrikant Anand
 * in the pack), and a platform quote must never sit next to someone else's face.
 */
export const reviewAlumni = ["anishma-k-s", "ajith-devadiga", "shrikant-anand"].map((slug) => {
    const a = realAlumni.find((x) => x.slug === slug);
    if (!a)
        throw new Error(`alumni pack has no ${slug}`);
    return { name: a.name, photo: a.portrait, from: a.previous ?? "", to: a.now ?? "", company: a.company ?? "", linkedin: a.linkedin };
});

export const employerLogos = Array.from({ length: 8 }, (_, i) => `${CDN}/employer-${i}.webp`);

export const counsellorStats = [
    { v: "35,000+", k: "Learners upskilled since 2015" },
    { v: "350+", k: "Companies in the hiring network" },
    { v: "129%", k: "Average salary hike, self-reported" },
    { v: "3 yrs", k: "Longest career-support window" },
];

const videoViews = ["13K views · 1 month ago", "732 views", "90 views · 4 days ago", "257 views", "396 views", "298 views"];

/** The 34 live posts from the shared blogs content (one image URL carries an HTML entity on live; decoded here). */
export const resourcePosts = blogPosts.map((p) => ({ ...p, alt: p.alt.trim(), excerpt: p.excerpt.trim(), image: p.image.replace("&#x27;", "%27") }));

/** The 6 live video guides, plus the view counts shown on the live rail. */
export const resourceVideos = videoGuides.map((v, i) => ({ ...v, views: videoViews[i] ?? "" }));
