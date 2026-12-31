/**
 * /reviews: live copy (analysis/raw-html/reviews.html + a rendered capture, 2026-11-25).
 * - Stats and platform ratings are the live page's (ratings are on its "Courses Top Rated in" badge image).
 * - Review screenshots are the live page's own images, with its alt text.
 * - "Words From Our Alumni" quotes are verbatim (the trailing emoji in one quote is dropped).
 * - The wall uses the client's real alumni pack only (alumni-real.ts): no quotes or salaries attached.
 * - Left out: the live "Shravanthi A., Data Scientist @TCS" quote, because the live /data-science-courses page
 *   attributes the same words to a different learner (Preksha Mishra, HCL). See the build report.
 */
import { realAlumni } from "@/v3/a2p2/content/alumni-real";
import { CDN } from "@/v3/a2p2/content/company/org";
export const reviewsMeta = {
    title: "Learnbay Reviews 2026: The Real Stories of Success",
    description: "Explore 1000+ Learnbay reviews from working professionals. Learn about our Data Science and Gen AI course outcomes, salary hikes, and placement success. Apply today!",
    canonical: "https://www.learnbay.co/reviews",
};
export const reviewsHero = {
    tag: "Alumni reviews",
    h1: "Learnbay Reviews: Real Voices, Real Successes to Trusted Career Excellence",
    lede: "Read the genuine reviews of our learners regarding the courses offered by Learnbay. Our diverse course completion programs have helped professionals worldwide reach their potential and gain better career opportunities. Discover the difference we've made in their lives by reading their inspirational testimonies.",
    stats: [
        { value: "35K+", label: "Trusted Learners" },
        { value: "175%", label: "Average Salary Hike" },
        { value: "9K+", label: "Successful Career Transitions" },
    ],
};
export const ratings = {
    h3: "Courses Top Rated in:",
    lede: "Discover what our learners say about us",
    platforms: [
        { id: "google", name: "Google", rating: 4.7, tile: "bg-[#eef3ff]" },
        { id: "course-report", name: "Course Report", rating: 4.5, tile: "bg-[#eefaf0]" },
        { id: "switchup", name: "SwitchUp", rating: 4.7, tile: "bg-[#fff0ec]" },
        { id: "linkedin", name: "LinkedIn", rating: null, tile: "bg-[#eef6fc]" },
    ],
};
const cp = (f) => `${CDN}/web/s3_main/learnbayMain/coursePage/${f}`;
export const platformReviews = [
    {
        id: "linkedin",
        label: "LinkedIn",
        heading: "Linkedin Reviews",
        level: "h2",
        shots: [
            { src: cp("linked-in-1.webp"), alt: "LinkedIn post by a Learnbay learner about completing the Python module", w: 1054, h: 544 },
            { src: cp("linked-in-6.webp"), alt: "LinkedIn post by a Learnbay learner about passing the Python module", w: 1062, h: 450 },
            { src: cp("linked-in-3.webp"), alt: "LinkedIn post by a Learnbay learner about the Machine Learning & Statistics module", w: 1064, h: 546 },
        ],
    },
    {
        id: "google",
        label: "Google",
        heading: "Google Reviews",
        level: "h3",
        shots: [
            { src: cp("Google-review-1-min.webp"), alt: "Image showcasing google review of Learnbay's student for data science course", w: 1132, h: 764 },
            { src: cp("Google-review-2-min.webp"), alt: "Image showcasing google review of Learnbay's student for Fullstack development Course", w: 1132, h: 572 },
            { src: cp("Google-review-3-min.webp"), alt: "Image showcasing google review of Learnbay's student for data science certification", w: 1698, h: 795 },
        ],
    },
    {
        id: "course-report",
        label: "Course Report",
        heading: "Course Report Reviews",
        level: "h3",
        shots: [
            { src: cp("course-report-1-min.webp"), alt: "Image showcasing course report review of Learnbay's student for DSA course", w: 1632, h: 1114 },
            { src: cp("course-report-2-min.webp"), alt: "Image showcasing course report review of Learnbay's student for Data Science & AI course", w: 1630, h: 1114 },
        ],
    },
    {
        id: "switchup",
        label: "SwitchUp",
        heading: "Switchup Reviews",
        level: "h3",
        shots: [
            { src: cp("Switch-review-1png-min.webp"), alt: "Image showcasing Switchup review of Learnbay's student for Data Science & AI course", w: 1124, h: 1098 },
            { src: cp("Switch-review-2-min.webp"), alt: "Image showcasing Switchup review of Learnbay's student for Data Science & AI certification", w: 1126, h: 1092 },
            { src: cp("Switch-review-3-min.webp"), alt: "Image showcasing Switchup review of Learnbay's student for Data Science course", w: 1128, h: 1144 },
        ],
    },
];
export const words = {
    heading: "Words From Our Alumni",
    quotes: [
        {
            name: "Sakthi Pavithran",
            photo: `${CDN}/web/s3_main/sakthi.png`,
            text: "Learnbay is great place for learning data science for working professionals. They have well trained instructors for every modules. The biggest advantage in Learnbay is we can repeat the modules if we want to relearn. As a working professional if our shift timings are changing we can switch the batches which will be convenient for us.Their support staffs also good as they quickly respond and help us to solve any type of issues. So I suggest everyone to learn in learnbay as they provide quality teaching for a reasonable cost.",
        },
        {
            name: "Sai Venkat Reddy",
            photo: `${CDN}/web/s3_main/sai.png`,
            text: "Learnbay is the best coaching institute for both students who are from non programming background and programming experience. The teacher's here are highly experienced, qualified and patient with the students. They teach you from scratch. I am a mechanical engineering student. I took Data Science and AI Program and successfully completed in 6 month's in this institute. They have issued me the IBM certification. I suggest you all go for this Institute. They respond quickly and suggest you well.",
        },
        {
            name: "Shreyasi Kundu",
            photo: `${CDN}/web/s3_main/kundu.png`,
            text: "Its a great experience of Learning Data science from Learnbay. They cover everything from Basics of Stats to various the Data science concepts by providing classes on relevant projects. If you are a beginner, it will be the right place to start your Data science course.. and from my experience i can say you will get benefit for sure... They also provide good placement assistance.. good luck",
        },
    ],
};
export const wallCopy = {
    h2: "Real Stories, Real Success",
    lede: "Discover what our learners say about us",
    note: "Real Learnbay alumni: previous role, current role and company. Profiles open on LinkedIn.",
};
export const counselCopy = {
    h2: "Get Ahead with Industry-Leading Courses",
    formTitle: "Free Counselling with Experts",
    submit: "Apply For Counselling",
};
export const families = [
    { id: "ai", label: "AI & GenAI" },
    { id: "data-science", label: "Data Science" },
    { id: "analytics", label: "Data Analytics" },
    { id: "business", label: "Business Analysis & BI" },
    { id: "engineering", label: "Data Engineering" },
    { id: "software", label: "Software, Cloud & Security" },
    { id: "other", label: "Other roles" },
];
/** Role family from the current role (ordered checks; first match wins). */
export function familyOf(role) {
    const r = role.toLowerCase();
    if (/data engineer|big data|data automation/.test(r))
        return "engineering";
    if (/genai|generative|\bai\b|ai\/ml|\bml\b|machine learning/.test(r))
        return "ai";
    if (/data scien/.test(r))
        return "data-science";
    if (/business analyst|business intelligence|power bi/.test(r))
        return "business";
    if (/data analy|^analyst$|data consultant/.test(r))
        return "analytics";
    if (/software|devops|cyber|engineer/.test(r))
        return "software";
    return "other";
}
/** Complete records only; Learnbay's own staff entries are not shown as placement outcomes. */
export const wallAlumni = realAlumni
    .filter((a) => a.complete && a.now && a.previous && a.company && a.company !== "Learnbay")
    .map((a) => ({
    slug: a.slug,
    name: a.name,
    from: a.previous,
    to: a.now,
    company: a.company,
    linkedin: a.linkedin,
    portrait: a.portrait,
    family: familyOf(a.now),
}));
/** Companies with more than one alumnus in the pack get a filter chip. */
export const wallCompanies = Object.entries(wallAlumni.reduce((m, a) => ((m[a.company] = (m[a.company] ?? 0) + 1), m), {}))
    .filter(([, n]) => n > 1)
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .map(([name, n]) => ({ name, n }));
