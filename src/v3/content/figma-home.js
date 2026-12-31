/**
 * Homepage v2 content from the client's Figma homepage (file 8RiXwsvTRM757soFNGWgSO).
 * Names, photos, quotes and figures are as in Figma (client-approved, real).
 * Live headings, footer links and press come from ./home.ts.
 */

import { fig } from "./assets";
export { fig };

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const heroV2 = {
    eyebrow: ["Live programs", "AI, Data & Cloud", "Built for working professionals"],
    kickerInk: "Don’t Just Learn AI.",
    kickerBlue: "Build Your Career With It.",
    /** Live H1, with the key phrase in blue */
    h1Before: "Advance Your Career With ",
    h1Key: "Real Industry Projects",
    h1After: " and Get Hired",
    ledeBefore: "Land your next AI role by shipping enterprise grade ",
    ledeKey: "Production RAG Systems",
    primary: "Talk to Expert",
    secondary: "Explore Programs",
    partnersLabel: "Certification & Industry Partners",
    partners: [
        { src: fig("partner-ibm.webp"), alt: "IBM", width: 181, height: 68, h: 26 },
        { src: fig("partner-microsoft.webp"), alt: "Microsoft", width: 306, height: 68, h: 22 },
        { src: fig("partner-nasscom.webp"), alt: "NASSCOM", width: 475, height: 68, h: 18 },
        { src: fig("partner-iit-patna.webp"), alt: "IIT Patna Vishlesan I-Hub Foundation", width: 235, height: 68, h: 34 },
        { src: fig("partner-woolf.webp"), alt: "Woolf University", width: 460, height: 68, h: 18 },
    ],
    railLabel: "Real transitions · 2024–2025 · 6 of 250+",
};

export const heroTransitions = [
    {
        // Corrected from the client's alumni zip (Figma had this photo as "Bhagyashree Koche").
        name: "Ambika Sharma",
        from: "Data Intern",
        to: "Data Scientist",
        year: "",
        meta: "",
        photo: fig("alumni-ambika-sharma.webp"),
        employer: { kind: "swatch", label: "FLEECA", color: "#0f766e" },
    },
    {
        // Corrected from the client's alumni zip (Figma had this photo as "Nachiket Dixit").
        name: "Haneesh T K",
        from: "NDT Engineer",
        to: "Data Engineer",
        year: "",
        meta: "",
        photo: fig("alumni-haneesh-t-k.webp"),
        employer: { kind: "swatch", label: "TCS", color: "#1d4ed8" },
    },
    // "Harshvardhan Reddy D" removed: not in the client's alumni zip, so the photo/name pair is unverified.
    {
        // Corrected from the client's alumni zip (Figma had this photo as "Krishna Kant").
        name: "Devang Handoo",
        from: "Intern",
        to: "Junior Associate",
        year: "",
        meta: "",
        photo: fig("alumni-devang-handoo.webp"),
        employer: { kind: "swatch", label: "Coforge", color: "#1d4ed8" },
    },
    {
        name: "Amish Baskaran",
        from: "Backend Developer",
        to: "GenAI Engineer",
        year: "2025",
        meta: "3 yrs experience · Chennai",
        photo: fig("alumni-amish-baskaran.webp"),
        employer: { kind: "swatch", label: "Razorpay", color: "#1e293b" },
    },
    {
        name: "Gagan",
        from: "Network Admin",
        to: "DevOps Engineer",
        year: "2024",
        meta: "8 yrs experience · Mumbai",
        photo: fig("alumni-gagan.webp"),
        employer: { kind: "swatch", label: "Accenture", color: "#6d28d9" },
    },
];

/* ------------------------------------------------------------------ */
/* Stats (Figma numbers, binding)                                      */
/* ------------------------------------------------------------------ */

export const statsV2 = [
    { value: 35000, suffix: "+", label: "Learners upskilled" },
    { value: 89, suffix: "%", label: "Report career progress" },
    { value: 129, suffix: "%", label: "Average salary hike" },
    { value: 350, suffix: "+", label: "Hiring partners" },
];
export const HIKE_NOTE = "Salary hike figures are self-reported by alumni and indicative.";

/* ------------------------------------------------------------------ */
/* Why                                                                 */
/* ------------------------------------------------------------------ */

export const whyV2 = {
    eyebrow: "Built for working professionals",
    displayInk: "Your Next Role Starts With What You Can ",
    displayBlue: "Ship.",
    lede: "Four things most upskilling platforms will not do, and what we do instead.",
    items: [
        {
            n: "01",
            old: "Recorded video courses",
            before: "Live classes with ",
            key: "industry experts who build AI",
            after: ".",
            body: "Every session runs live and interactive, in small batches, with 24/7 technical support and 1:1 doubt clearing on demand.",
        },
        {
            n: "02",
            old: "Simulated case studies",
            before: "Production-style projects from ",
            key: "partnered startups",
            after: ".",
            body: "Through AI Co-Lab you build against live problem statements, reviewed by the founders who filed them, and leave with a certificate they sign.",
        },
        {
            n: "03",
            old: "A certificate, then silence",
            before: "Career support for ",
            key: "up to three years",
            after: ".",
            body: "Mock interviews, resume reviews and referrals into a 350+ company network, running long after your cohort finishes.",
        },
        {
            n: "04",
            old: "Quitting your job to retrain",
            before: "Upskill without ",
            key: "putting your career on hold",
            after: ".",
            body: "Weekend batches at 3.5 hours a day, every session recorded, and three years to switch batches or instructors when life shifts.",
        },
    ],
    proof: ["IBM & Microsoft certified", "350+ hiring partners", "Live AI Co-Lab projects", "24/7 support", "3-year LMS access"],
    footBold: "We don’t stop at the certificate.",
    foot: " Mock interviews, resume reviews and referrals, until you’re placed.",
    footLink: { label: "See career services", href: "#placement-support" },
};

export const programs = {
    genai: {
        id: "genai",
        title: "GenAI & Agentic AI Certification",
        meta: ["9 Months", "Live + Hybrid"],
        audience: "For engineers building GenAI & agentic AI systems",
        bullets: [
            "Role tracks for SDE, Cloud & DevOps or Data Analyst.",
            "Domain electives in BFSI, retail and manufacturing.",
            "Two months of domain electives and live projects.",
        ],
        href: "/genai-and-agentic-ai-master-program",
        tone: "indigo",
    },
    fde: {
        id: "fde",
        title: "Forward Deployed AI Engineer",
        meta: ["12 Months", "Live + Hybrid"],
        audience: "For engineers delivering enterprise AI from design to deployment",
        bullets: [
            "Advanced RAG, enterprise AI and agentic engineering.",
            "Tracks in Software & SaaS, Data & Analytics, Cloud.",
            "Optional DSA track for product-company interviews.",
        ],
        href: "/artificial-intelligence/forward-deployed-engineer-course",
        tone: "teal",
    },
    ads: {
        id: "ads",
        title: "Advanced Data Science & ML",
        meta: ["12 Months", "Live + Hybrid"],
        audience: "For tech professionals going deep on modelling",
        bullets: [
            "Hiring prep begins in month 5, mid-programme.",
            "Statistics, ML and deep learning, then domain specialisation.",
            "Electives in NLP, computer vision or R.",
        ],
        href: "/datascience/advance-data-science-certification-courses",
        tone: "blue",
    },
    cloud: {
        id: "cloud",
        title: "AI-Powered Cloud & DevOps",
        meta: ["9 Months", "Live + Hybrid"],
        audience: "For engineers building and operating AI infrastructure at scale",
        bullets: [
            "Role-based specialisation across cloud and DevOps.",
            "Pipelines, infrastructure, reliability and cost at scale.",
            "IBM and Microsoft certification track.",
        ],
        href: "/cloud-and-devops/ai-powered-cloud-devops-masters-certification",
        tone: "sky",
    },
    applied: {
        id: "applied",
        title: "Applied AI & Business Analytics",
        meta: ["9 Months", "No coding needed"],
        audience: "For professionals using AI to solve business problems",
        bullets: [
            "No prior coding experience required.",
            "For BAs, BFSI, marketing, supply chain, HR and consulting.",
            "Career readiness begins in month 5.",
        ],
        href: "/artificial-intelligence/generative-ai-analytics-course",
        tone: "orange",
    },
    /* Live catalog programs that the Figma rail does not show; facts from the live page */
    sde: {
        id: "sde",
        title: "SDE Master Program With GenAI & Agentic AI",
        meta: ["11 Months", "4 Capstone Projects"],
        audience: "Designed For Tech Professionals",
        bullets: ["Project Certification from IBM", "GenAI and agentic AI built into the SDE track.", "Live, interactive sessions."],
        href: "/ai-engineering-master-program",
        tone: "slate",
        cert: "IBM certified",
    },
    managers: {
        id: "managers",
        title: "GenAI & Agentic AI for Managers & Leaders",
        meta: ["4 Months", "Live online"],
        audience: "Designed for Senior Managers and Leaders",
        bullets: ["Get certified in GenAI from IBM", "Lead AI adoption in your function.", "Live projects in your domain."],
        href: "/genai-agentic-ai-managers-leaders",
        tone: "navy",
        cert: "IBM certified",
    },
};

/** Figma "Our Programs" (node 1:147517): one rail, filter tabs, every card in the HTML once. */
export const programsSection = {
    eyebrow: "Our programs",
    /** Live H2 (SEO) */
    h2Ink: "Kickstart your career with ",
    h2Blue: "our programs",
    /** Live H2 text kept as a visible H3 label above the tabs */
    h3: "Project Based Certification Track",
    displayInk: "Choose the Right Program",
    displayBlue: "Built for Your Career Path.",
    lede: "Role-focused cohorts for working professionals, certified by IBM and Microsoft.",
    footnote: "Fees and cohort dates on each program page.",
    tabs: [
        { id: "all", label: "All Programs" },
        { id: "engineering", label: "Engineering & AI" },
        { id: "data", label: "Data & Business" },
        { id: "no-code", label: "No Coding Needed" },
    ],
    cards: [
        { p: programs.genai, tags: ["engineering"] },
        { p: programs.fde, tags: ["engineering"] },
        { p: programs.ads, tags: ["data"] },
        { p: programs.cloud, tags: ["engineering"] },
        { p: programs.applied, tags: ["data", "no-code"] },
        { p: programs.sde, tags: ["engineering"] },
        { p: programs.managers, tags: ["data", "no-code"] },
    ],
};

/* ------------------------------------------------------------------ */
/* Track finder                                                        */
/* ------------------------------------------------------------------ */

export const roles = [
    "Data Scientist",
    "GenAI / AI Engineer",
    "Forward Deployed AI Engineer",
    "Cloud & DevOps Engineer",
    "Data / Business Analyst",
    "AI in my current domain",
];
export const experiences = ["1–3 years", "3–6 years", "6–10 years", "10+ years"];
export const codeAnswers = ["Yes, I code", "No, and I would rather not"];

/** Facts are from Figma where Figma shows them (Data Scientist) and from the program cards otherwise. */
export const recommendations = {
    ads: {
        title: "Advanced Data Science & ML with GenAI & Agentic AI",
        href: "/datascience/advance-data-science-certification-courses",
        facts: [
            { value: "12 months", label: "Duration" },
            { value: "Month 5", label: "Hiring prep" },
            { value: "No-cost EMI", label: "Fee options" },
        ],
        cert: "IBM & Microsoft",
    },
    dsGenai: {
        title: "Data Science and GenAI Program",
        href: "/datascience/data-science-and-ai-master-certification-program",
        facts: [
            { value: "9 months", label: "Duration" },
            { value: "Live", label: "Weekday + weekend" },
            { value: "350+", label: "Hiring partners" },
        ],
        cert: "Live cohort",
    },
    genai: {
        title: "GenAI & Agentic AI Certification",
        href: "/genai-and-agentic-ai-master-program",
        facts: [
            { value: "9 months", label: "Duration" },
            { value: "Live + Hybrid", label: "Format" },
            { value: "3 tracks", label: "SDE, Cloud, Data" },
        ],
        cert: "IBM & Microsoft",
    },
    fde: {
        title: "Forward Deployed AI Engineer",
        href: "/artificial-intelligence/forward-deployed-engineer-course",
        facts: [
            { value: "12 months", label: "Duration" },
            { value: "Live + Hybrid", label: "Format" },
            { value: "Optional", label: "DSA track" },
        ],
        cert: "IBM & Microsoft",
    },
    cloud: {
        title: "AI-Powered Cloud & DevOps",
        href: "/cloud-and-devops/ai-powered-cloud-devops-masters-certification",
        facts: [
            { value: "9 months", label: "Duration" },
            { value: "Live + Hybrid", label: "Format" },
            { value: "Role-based", label: "Specialisation" },
        ],
        cert: "IBM & Microsoft",
    },
    analytics: {
        title: "Applied AI & Business Analytics",
        href: "/artificial-intelligence/generative-ai-analytics-course",
        facts: [
            { value: "9 months", label: "Duration" },
            { value: "Month 5", label: "Career readiness" },
            { value: "No coding", label: "Needed" },
        ],
        cert: "IBM & Microsoft",
    },
    applied: {
        title: "Applied AI Practitioner Program",
        href: "/artificial-intelligence/applied-ai-practitioner-program",
        facts: [
            { value: "4 months", label: "Duration" },
            { value: "35+", label: "AI tools" },
            { value: "No coding", label: "Needed" },
        ],
        cert: "IIT Patna",
    },
};

export function recommend(role, exp, code) {
    const codes = code === "Yes, I code";
    const senior = exp === "6–10 years" || exp === "10+ years";
    let key;
    switch (role) {
        case "Data Scientist":
            key = codes ? "ads" : "dsGenai";
            break;
        case "GenAI / AI Engineer":
            key = codes ? "genai" : "applied";
            break;
        case "Forward Deployed AI Engineer":
            key = codes ? "fde" : "genai";
            break;
        case "Cloud & DevOps Engineer":
            key = "cloud";
            break;
        case "Data / Business Analyst":
            key = "analytics";
            break;
        default:
            key = "applied";
    }
    const pacing = senior
        ? "Accelerated pacing. Learners in this band usually add a domain elective early."
        : exp === "1–3 years"
            ? "Foundation-first pacing, with extra support in the early modules."
            : "Standard pacing. Most learners in this band sit in the core track.";
    return { rec: recommendations[key], pacing };
}

/* ------------------------------------------------------------------ */
/* Mentors                                                             */
/* ------------------------------------------------------------------ */

export const mentors = [
    { name: "Ananya Krishnan", role: "Staff ML Engineer", company: "Google", years: "12 yrs", tag: "RAG & retrieval systems", photo: fig("mentor-ananya-krishnan.webp") },
    { name: "Rohan Verma", role: "Principal Data Scientist", company: "Amazon", years: "14 yrs", tag: "Forecasting & causal ML", photo: fig("mentor-rohan-verma.webp") },
    { name: "Sneha Mehta", role: "Senior AI Engineer", company: "Microsoft", years: "9 yrs", tag: "Agentic workflows", photo: fig("mentor-sneha-mehta.webp") },
];

export const mentorStripLogos = [
    { src: fig("logo-strip-microsoft.svg"), alt: "Microsoft", w: 34, h: 34 },
    { src: fig("logo-strip-ibm.svg"), alt: "IBM", w: 34, h: 34 },
    { src: fig("logo-strip-google.svg"), alt: "Google", w: 34, h: 34 },
    { src: fig("strip-flipkart.webp"), alt: "Flipkart", w: 34, h: 34 },
    { src: fig("strip-amazon.webp"), alt: "Amazon", w: 34, h: 34 },
    { src: fig("logo-strip-swiggy.svg"), alt: "Swiggy", w: 20, h: 30 },
    { src: fig("strip-jpmorgan-chase.webp"), alt: "JPMorgan Chase", w: 34, h: 34 },
    { src: fig("strip-red-a.webp"), alt: "", w: 34, h: 34 },
    { src: fig("strip-blue-arrow.webp"), alt: "", w: 34, h: 34 },
];

/** Figma column order, flattened row by row so CSS columns keep the Figma reading flow. */
export const reviewColumns = [
    [
        { kind: "platform", rating: "4.69", platform: "SwitchUp", note: "Independent bootcamp review platform" },
        { kind: "written", source: "Course Report", stars: 5, quote: "Right from enrollment to getting a good job, they keep putting enormous efforts.", name: "Shravanthi A.", role: "Data Scientist at TCS", initials: "SA", color: "#2563eb" },
        // Neha Dixit video card hidden: Figma used Bhagyashree Koche's photo for it (client confirmed). Restore when Neha's own video still is supplied:
        // { kind: "video", duration: "2:14", name: "Neha Dixit", caption: "Non-tech Ops to Business Analyst", still: fig("review-video-neha-dixit.webp") },
        { kind: "hike", hike: "230%", from: "Mechanical engineering", to: "Data Scientist", name: "Shravanthi A.", role: "TCS", initials: "SA", color: "#0f766e" },
    ],
    [
        // Course Report's live figures (coursereport.com/schools/learnbay, read 3 Dec 2026)
        { kind: "platform", rating: "4.5", platform: "Course Report", note: "164 published reviews" },
        { kind: "written", source: "Trustpilot", stars: 4, quote: "Learnbay doesn't promise magic shortcuts, but their support system genuinely helps.", name: "Afreen", role: "Verified learner review", initials: "AF", color: "#6d4ae6" },
        { kind: "hike", hike: "210%", from: "Mechanical engineering", to: "Data Scientist", name: "Mohd. Israr", role: "TCS", initials: "MI", color: "#0369a1" },
        // Hidden: this still is Ambika Sharma's photo (client's alumni zip), not Bhagyashree Koche.
        // { kind: "video", duration: "3:02", name: "Bhagyashree Koche", caption: "IT Support to Data Engineer", still: fig("alumni-bhagyashree-koche.webp") },
    ],
    [
        { kind: "written", source: "Course Report", stars: 5, quote: "Trainers were working professionals, easy to relate to real use cases.", name: "Prem Jadhav", role: "Working professional", initials: "PJ", color: "#0369a1" },
        { kind: "hike", hike: "150%", from: "Non-analytics role", to: "Associate Consultant", name: "Ritesh Kumar", role: "Consulting", initials: "RK", color: "#2563eb" },
        { kind: "stat", value: "1,000+", title: "Across five platforms", sub: "Google · Trustpilot · Course Report · SwitchUp · Shiksha" },
        { kind: "written", source: "SwitchUp", stars: 5, quote: "You can take the modules any number of times, switch to any batch without hassle.", name: "Dhivya K", role: "Working professional", initials: "DK", color: "#7e22ce" },
    ],
    [
        // Hidden: this still shows Devang Handoo's face (client's alumni zip), not Kush Swaroop.
        // { kind: "video", duration: "1:48", name: "Kush Swaroop", caption: "Manager to Data Scientist", still: fig("review-video-kush-swaroop.webp") },
        { kind: "hike", hike: "140%", from: "Telecom engineering", to: "Lead Data Scientist", name: "Preksha Mishra", role: "Telecom", initials: "PM", color: "#6d4ae6" },
        { kind: "written", source: "SwitchUp", stars: 5, quote: "We can repeat the modules if we want to relearn.", name: "Sakthi Pavithran", role: "Working professional", initials: "SP", color: "#0f766e" },
    ],
];

export const reviewFilters = [
    { id: "all", label: "All" },
    { id: "written", label: "Written" },
    { id: "video", label: "Video" },
    { id: "platform", label: "Platform ratings" },
    { id: "hike", label: "Transitions" },
];

export const reviewsHead = {
    eyebrow: "Reviews",
    displayInk: "1,000+ Reviews. ",
    displayBlue: "None Of Them Ours.",
    lede: "Written, filmed and rated on platforms we cannot edit.",
    stats: [
        { value: "4.69", label: "SwitchUp" },
        { value: "4.5", label: "Course Report" },
        { value: "9,000+", label: "Transitions" },
    ],
    footnote: "Salary hike figures are self-reported by alumni and indicative. Video thumbnails are placeholders pending real stills.",
};

/* ------------------------------------------------------------------ */
/* Alumni companies                                                    */
/* ------------------------------------------------------------------ */

const co = (n, alt, w) => ({ src: fig(`co-${n}.webp`), alt, width: w, height: 54 });
export const companyRows = [
    [co("microsoft", "Microsoft", 253), co("samsung", "Samsung", 352), co("bosch", "Bosch", 243), co("jpmorgan", "J.P. Morgan", 263), co("axa", "AXA", 123)],
    [co("deloitte", "Deloitte", 289), co("pwc", "PwC", 112), co("kpmg", "KPMG", 136), co("genpact", "Genpact", 147)],
    [co("tcs", "TCS", 85), co("tiger-analytics", "Tiger Analytics", 130), co("walkingtree", "WalkingTree", 49), co("triaright", "Triaright", 319)],
];
export const placement = {
    eyebrow: "Placement support · Included with every program",
    h2Ink: "No Shortcuts. ",
    h2Blue: "Just Relentless Preparation.",
    lede: "The course ends and the hard part begins. This is the machinery that runs from your first resume draft to your offer letter.",
    network: { value: "350+", label: "Companies in network" },
    cards: [
        {
            n: "01",
            icon: "profile",
            label: "Resume & profile",
            title: "Profile Building",
            blue: true,
            list: ["ATS-optimised resume rebuilt in the AI Resume Lab", "LinkedIn profile rewritten for recruiter search", "Project portfolio built from real shipped work"],
            widget: "Resume readiness",
            rows: [
                { k: "ATS parse score", v: "92%", s: "good" },
                { k: "Keyword match", v: "Strong", s: "good" },
                { k: "Portfolio link", v: "Live", s: "info" },
            ],
        },
        {
            n: "02",
            icon: "interview",
            label: "Mock interviews",
            title: "Interview Readiness",
            blue: false,
            list: ["Five or more mocks with senior industry mentors", "Company-specific rounds scored on real hiring bars", "Written feedback after every single round"],
            widget: "Your mock track",
            rows: [
                { k: "Technical round", v: "Cleared", s: "good" },
                { k: "System design", v: "Retake", s: "warn" },
                { k: "Hiring manager", v: "Scheduled", s: "quiet" },
            ],
        },
        {
            n: "03",
            icon: "network",
            label: "Hiring network",
            title: "Access & Referrals",
            blue: false,
            list: ["Interview calls from a 350+ company network", "Alumni and mentor referrals that skip the ATS pile", "Continuing job portal access after your cohort ends"],
            widget: "This week",
            rows: [
                { k: "Referrals sent", v: "3", s: "info" },
                { k: "Interview calls", v: "2 confirmed", s: "good" },
                { k: "Roles matched", v: "11 open", s: "quiet" },
            ],
        },
    ],
    stats: [
        { value: 35000, suffix: "+", caption: "Career transitions completed since 2015" },
        { value: 129, suffix: "%", caption: "Average salary hike across transitions", note: true },
        { value: 3, suffix: " yrs", caption: "Longest career support window, with Pro" },
    ],
    tables: [
        {
            tag: "1 YR",
            icon: "shield",
            label: "Included with every program",
            title: "Career Service",
            blue: false,
            rows: [
                // Live-site wording (program pages: "Interview Calls … interview opportunities"); client asked to keep current copy, not "Guaranteed".
                { k: "Interview calls", v: "Interview opportunities", s: "good" },
                { k: "Mock interviews", v: "Included", s: "good" },
                { k: "Resume & profile", v: "Included", s: "good" },
                { k: "1:1 doubt clearing", v: "Not included", s: "quiet" },
                { k: "Support window", v: "1 year", s: "ink" },
            ],
        },
        {
            tag: "3 YRS",
            icon: "star",
            label: "Master’s programs · add-on elsewhere",
            title: "Career Service Pro",
            blue: true,
            rows: [
                { k: "Interview calls", v: "Unlimited", s: "info" },
                { k: "Mock interviews", v: "Included", s: "good" },
                { k: "Resume & profile", v: "1:1 review", s: "info" },
                { k: "1:1 doubt clearing", v: "Included", s: "good" },
                { k: "Support window", v: "3 years", s: "info" },
            ],
        },
    ],
    disclaimerBold: "This is placement assistance, not a placement guarantee.",
    disclaimer: " Our mock interviews are deliberately hard and the resume feedback is blunt, because the hiring bar is. Learners who put the work in are the ones who move.",
};

/* ------------------------------------------------------------------ */
/* Certification                                                       */
/* ------------------------------------------------------------------ */

export const certification = {
    eyebrow: "Certification & accreditation",
    h2Ink: "Earned on Assessment. ",
    h2Blue: "Not On Attendance.",
    lede: "Every credential below is issued against a final assessment or a shipped capstone. Turning up to the sessions is not the qualifying condition.",
    gates: [
        { n: "01", title: "Pass the final assessment", body: "IBM, Microsoft and university certifications are released on successful assessment, not on course completion." },
        { n: "02", title: "Ship a capstone", body: "GenAI and Agentic AI certificates require a working capstone, built and defended, not a submitted notebook." },
        { n: "03", title: "Complete an industry project", body: "The IBM Project Experience Certificate is issued separately, against real project work through AI Co-Lab." },
    ],
    deck: [
        { src: fig("cert-learnbay-completion.webp"), alt: "Sample Learnbay certificate of completion", width: 560, height: 397 },
        { src: fig("cert-ibm-genai.webp"), alt: "Sample IBM Generative AI Certificate Program certificate issued by Learnbay", width: 560, height: 409 },
        { src: fig("cert-ai-colab.webp"), alt: "Sample AI Co-Lab certificate of achievement", width: 360, height: 509 },
        { src: fig("cert-iit-patna-completion.webp"), alt: "Sample IIT Patna Vishlesan I-Hub completion certificate for the Applied AI Practitioner Program", width: 536, height: 378 },
    ],
};

/* ------------------------------------------------------------------ */
/* Comparison                                                          */
/* ------------------------------------------------------------------ */

export const comparisonV2 = {
    eyebrow: "Comparison",
    displayInk: "Learnbay vs ",
    displayBlue: "a typical online AI course.",
    lede: "A recorded course and a live cohort are not the same product. Here is the difference, feature for feature.",
    pills: [
        { bold: "6", text: "ways we differ" },
        { bold: "Since 2015", text: "" },
    ],
    badge: "Built for working professionals",
    tiles: [
        { icon: "video-camera", color: "blue", title: "Live, not recorded", body: [["300+ hours", true], [" of live sessions in small batches, all recorded for later.", false]] },
        { icon: "user-gear", color: "violet", title: "Mentors who ship AI", body: [["40+ practitioners", true], [" from Microsoft, Google, Amazon, Walmart and PayPal.", false]] },
        { icon: "code", color: "cyan", title: "Real startup problems", body: [["40+ builds", true], [", then an AI Co-Lab capstone scoped by a partner founder.", false]] },
        { icon: "question", color: "teal", title: "24/7 and 1:1 support", body: [["Help around the clock between sessions, plus ", false], ["doubt clearing on demand", true], [".", false]] },
        { icon: "certificate", color: "orange", title: "Certification you earn", body: [["Awarded ", false], ["on assessment", true], [", with IBM and Microsoft plus a signed project certificate.", false]] },
        { icon: "chart-line-up", color: "indigo", title: "3 years of career support", body: [["Mock interviews, resume rebuilds and referrals into ", false], ["350+ companies", true], [".", false]] },
    ],
    others: [
        { title: "Recorded videos, watched alone", sub: "Press play whenever. Nobody is expecting you." },
        { title: "One instructor, or an academic", sub: "Rarely anyone who has shipped AI in production." },
        { title: "Demo projects with known answers", sub: "Clean data, a published solution, nothing that ships." },
        { title: "Post in a forum and wait", sub: "If anyone replies at all. Most people stall here." },
        { title: "A certificate for finishing videos", sub: "Issued for watching, not for building." },
        { title: "It ends the day the videos end", sub: "No interviews, no referrals, no network." },
    ],
    stats: [
        { value: "35,000+", caption: "Learners since 2015", icon: "learners" },
        { value: "350+", caption: "Companies with alumni", icon: "companies" },
        { value: "129%", caption: "Avg. hike (indicative)", icon: "hike" },
        { value: "4.69", caption: "SwitchUp, 1,000+ reviews", icon: "rating" },
    ],
    noteBold: "We are the expensive option, and we are not right for everyone.",
    note: " If you already code daily and just need reference material, a self-paced course will serve you better for a fraction. What you pay us for is the live instruction, the accountability, and the person who picks up when you stall.",
};

/* ------------------------------------------------------------------ */
/* Insights (real Learnbay blog posts)                                 */
/* ------------------------------------------------------------------ */

export const insights = {
    eyebrow: "Insights",
    h2: "Latest From Learnbay.",
    all: { label: "All articles", href: "/blogs" },
    posts: [
        {
            tag: "AI Careers",
            title: "Impact of AI on India’s Job Market: 2027 Update on Jobs, Skills, and Your Career",
            href: "/blogs/impact-of-ai-on-indias-job-market",
            img: { src: fig("blog-agentic-ai.webp"), width: 800, height: 400 },
        },
        {
            tag: "GenAI",
            title: "Generative AI Learning Path: A Step-by-Step Guide",
            href: "/blogs/step-by-step-generative-ai-learning-path",
            img: { src: fig("blog-rag-vs-finetuning.webp"), width: 200, height: 160 },
        },
        {
            tag: "Hiring",
            title: "AI Hiring Trends 2027: 6 High-Value Tech Roles Driving Corporate India’s Growth",
            href: "/blogs/ai-jobs-in-india",
            img: { src: fig("blog-ai-salary-benchmarks.webp"), width: 200, height: 160 },
        },
    ],
};

/* ------------------------------------------------------------------ */
/* FAQ (Figma questions; answers drawn from facts stated on this page)  */
/* ------------------------------------------------------------------ */

export const faq = {
    eyebrow: "Before you enrol",
    h2Ink: "Questions, ",
    h2Blue: "answered.",
    lede: "Everything working professionals ask us before enrolling: fees, eligibility, formats, and outcomes.",
    groups: [
        {
            id: "general",
            label: "General",
            items: [
                {
                    q: "What makes Learnbay different from an online course?",
                    a: "You get a physical Project Innovation Lab in Bengaluru. Capstones are scoped from real industry problems and reviewed face-to-face by working data scientists, not auto-graded exercises.",
                },
                {
                    q: "Who is Learnbay actually built for?",
                    a: "Working professionals. Programs run live in small batches, with weekend options, for people moving into AI, data and cloud roles without leaving their jobs.",
                },
                {
                    q: "Can I manage this alongside a full-time job?",
                    a: "Yes. Weekend batches run at 3.5 hours a day, every session is recorded, and you get three years to switch batches or instructors when life shifts.",
                },
                {
                    q: "Are you accredited or partnered with anyone?",
                    a: "Programs carry IBM and Microsoft certification, the Applied AI Practitioner Program is certified by IIT Patna, and the master’s degree is offered with Woolf University. Learnbay is a NASSCOM member.",
                },
            ],
        },
        {
            id: "programs",
            label: "Programs & format",
            items: [
                {
                    q: "Are classes live or recorded?",
                    a: "Live. You can choose 100% live online classes or hybrid mode, which adds face-to-face sessions at our Project Innovation Labs. Every live session is also recorded for later.",
                },
                {
                    q: "Do I need to know how to code?",
                    a: "Not for every track. Applied AI & Business Analytics and the Applied AI Practitioner Program need no prior coding experience. Engineering tracks expect you to code today.",
                },
                {
                    q: "How long are the programs?",
                    a: "From 4 months (Applied AI Practitioner) to 12 months (Advanced Data Science & ML, Forward Deployed AI Engineer). Each program page lists the current duration and cohort dates.",
                },
            ],
        },
        {
            id: "fees",
            label: "Fees & EMI",
            items: [
                {
                    q: "What do the programs cost?",
                    a: "Fees differ by program and are listed on each program page. A counsellor can walk you through the fee for your track in one call.",
                },
                {
                    q: "Can I pay in instalments?",
                    a: "Yes. EMI options are available, including no-cost EMI, and you can pay by card, UPI or net banking. Ask your counsellor for the plans on your program.",
                },
            ],
        },
        {
            id: "careers",
            label: "Careers & placement",
            items: [
                {
                    q: "Do you guarantee a job?",
                    a: "No. This is placement assistance, not a placement guarantee. You get mock interviews, resume and profile rebuilds, and referrals into a 350+ company network.",
                },
                {
                    q: "How long does career support last?",
                    a: "Career Service runs for one year with every program. Career Service Pro, included with master’s programs, runs for three years.",
                },
            ],
        },
    ],
    more: { label: "View more", href: "/contact-us" },
    card: {
        pill: "Let’s connect",
        title: "Still have questions? We’re here to help.",
        body: "If you’re weighing tracks, timelines, or fees, a counsellor will map the right path for your experience in one call.",
        primary: "Book free counselling",
        meta: "Average response under 5 minutes · Weekend slots available",
        photo: { src: fig("advisor-photo.webp"), width: 480, height: 720 },
    },
};

export const ctaStrip = {
    eyebrow: "Start your AI career",
    h2: "Ready to become AI-ready?",
    lede: "Talk to an expert and find the right program for your background, goals and timeline.",
    button: "Book a Counselling Session",
};
