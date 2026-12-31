import { ASSET } from "@/v3/lib/asset";
/**
 * Homepage content for learnbay.co "/".
 * Copy is taken from the live page (analysis/copy/home.md and raw-html/home.html).
 * Images are the live Learnbay CDN files. Generated stand-ins in /images/generated
 * are illustrative only and never attached to a name, quote, outcome or employer.
 */
import itemList from "./home-itemlist.json";

export const CDN = "https://d32and0ii3b8oy.cloudfront.net";
export const cdn = (path) => `${CDN}${path}`;
export const SITE = "https://www.learnbay.co";

/* ------------------------------------------------------------------ */
/* Metadata and structured data                                        */
/* ------------------------------------------------------------------ */

export const meta = {
    title: "Learnbay | AI-First Learning - Built for Professionals",
    description: "Achieve your professional goals with Learnbay's IBM, Microsoft, and IIT-certified Data Science, Gen AI & Agentic AI courses. Enroll now.",
    canonical: `${SITE}/`,
    ogUrl: "https://www.learnbay.co",
    ogImage: cdn("/adlearnbay/og-twitter-Learnbay_logo.webp"),
    icon: cdn("/web/s3_main/cloud-computing/website-icon.webp"),
};

export const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    url: "https://www.learnbay.co/",
    sameAs: [
        "https://www.facebook.com/learnbay/",
        "https://twitter.com/Learnbay",
        "https://www.instagram.com/learnbayofficial/",
        "https://www.youtube.com/channel/UC-ntE_GnjjiUuKYqih9ENYA",
        "https://www.linkedin.com/company/learnbay/",
    ],
    logo: "https://learnbay-wb.s3.ap-south-1.amazonaws.com/main/learnbayMain/learnbay-logo.png",
    name: "Learnbay",
    description: "Achieve your professional goals with Learnbay's IBM, Microsoft, and IIT-certified Data Science, Gen AI & Agentic AI courses. Enroll now.",
    address: {
        "@type": "PostalAddress",
        streetAddress: "2nd Floor, 6, Outer Ring Rd, Dollar Scheme Colony, 1st Phase, BTM 1st Stage",
        addressLocality: "Bangalore",
        addressRegion: "Karnataka",
        postalCode: "560068",
        addressCountry: "IN",
    },
    numberOfEmployees: { "@type": "QuantitativeValue", value: 265 },
    contactPoint: {
        "@type": "ContactPoint",
        email: "contacts@learnbay.co",
        telephone: "(+91) 77956 87988",
    },
};

/** The live ItemList of programs, kept as found (mojibake apostrophes repaired). */
export const itemListJsonLd = itemList;

/* ------------------------------------------------------------------ */
/* Brand and contact                                                   */
/* ------------------------------------------------------------------ */

export const brand = {
    logo: { src: cdn("/web/s3_main/learnbayMain/learnbay-logo.png"), alt: "Learnbay", width: 289, height: 66 },
    logoWhite: { src: cdn("/web/s3_main/white-logo.webp"), alt: "Learnbay", width: 330, height: 165 },
};

export const contact = {
    phoneDisplay: "+91 77956 87988",
    phoneHref: "tel:+917795687988",
    email: "contacts@learnbay.co",
    whatsapp: "https://wa.me/+916366841343",
};

export const courseGroups = [
    {
        label: "GEN AI & Agentic AI",
        links: [
            { label: "Generative AI and Agentic AI Master Program for Working Professionals", href: "/genai-and-agentic-ai-master-program" },
            { label: "GenAI & Agentic AI Course for Managers & Leaders", href: "/genai-agentic-ai-managers-leaders" },
            { label: "GenAI and Agentic AI Program for Cloud & DevOps", href: "/genai-agentic-ai-for-cloud-devops" },
            { label: "GenAI & Agentic AI Course for Software Developers", href: "/artificial-intelligence/genai-software-developers" },
            { label: "Forward Deployed Engineer Course for Working Professionals", href: "/artificial-intelligence/forward-deployed-engineer-course" },
            { label: "Gen AI and Agentic AI Certification Program", href: "/genai-agentic-ai-program" },
            { label: "Applied AI Practitioner Program", href: "/artificial-intelligence/applied-ai-practitioner-program" },
        ],
    },
    {
        label: "Cloud & DevOps",
        links: [
            { label: "AI-Powered Cloud And DevOps Engineering Course", href: "/cloud-and-devops/ai-powered-cloud-devops-masters-certification" },
            { label: "Cloud & DevOps training for Network Professionals", href: "/cloud-and-devops/cloud-computing-and-devops-for-network-professionals" },
            { label: "Cloud & DevOps for QA and Software Test Engineers", href: "/cloud-and-devops/cloud-computing-and-devops-for-qa-and-software-test-engineers" },
            { label: "Cloud & DevOps Program For System Administrators", href: "/cloud-and-devops/cloud-computing-and-devops-for-system-administrators" },
            { label: "Advanced Cloud and DevOps Training Program", href: "/cloud-and-devops/advanced-cloud-computing-and-devops-program" },
            { label: "Cloud & DevOps Course for IT Support & Operations", href: "/cloud-and-devops/cloud-computing-and-devops-for-it-support-and-it-operations" },
            { label: "Cloud & DevOps Certification for Database Admins", href: "/cloud-and-devops/cloud-computing-and-devops-for-database-administrators" },
        ],
    },
    {
        label: "SDE",
        links: [
            { label: "SDE Master Program For Software Developers", href: "/ai-engineering-master-program" },
        ],
    },
    {
        label: "Data Sci & GenAI",
        links: [
            { label: "Data Science and GenAI Master Certification Program", href: "/datascience/data-science-and-ai-master-certification-program" },
            { label: "Data Science and GenAI Program", href: "/datascience/data-science-and-ai-master-certification-program" },
            { label: "Data Analytics & Business Analytics Course with Gen AI", href: "/artificial-intelligence/generative-ai-analytics-course" },
        ],
    },
    {
        label: "Master's Degree",
        links: [
            { label: "Master of Science in Computer Science with a Specialisation Certificate in Data Science and AI", href: "/datascience/data-science-and-ai-master-certification-program" },
        ],
    },
];

/** Footer order of the Courses list (as on the live page). */
export const footerCourses = courseGroups.flatMap((g) => g.links);

export const navLinks = [
    { label: "Alumni Reviews", href: "/reviews" },
    { label: "Blogs", href: "/blogs" },
    { label: "AI Co-lab", href: "/ai-co-lab" },
];

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export const heroStage = {
    /** AI-generated ambience (see public/images/generated/MANIFEST.md). Never labelled as a person. */
    src: `${ASSET}/images/generated/hero-learner.jpg`,
    width: 1200,
    height: 1500,
    proofNote: "Learnbay alumni",
};

export const hero = {
    h1: "Advance Your Career With Real Industry Projects and Get Hired",
    sentence: "Join India's #1 Project-Based Upskilling Platform for Working Professionals",
    primary: "Get Expert Callback",
    secondary: "Explore Courses",
};

export const transitions = [
    {
        label: "Data Scientist at KPMG",
        alt: "Learnbay alumnus, now a Data Scientist at KPMG",
        crop: { src: cdn("/web/s3_main/Course-home/KPMG_one.webp"), w: 165, h: 230, x: 25, y: 8, cw: 110 },
    },
    {
        label: "Mechanical Engineer to Data Analyst",
        alt: "Learnbay alumnus who moved from mechanical engineering to data analysis",
        crop: { src: cdn("/web/s3_main/Course-home/Gen_threee.webp"), w: 195, h: 228, x: 68, y: 12, cw: 78 },
    },
    {
        label: "From non-tech to Cloud Engineer",
        alt: "Learnbay alumna who moved from a non-tech role to cloud engineering",
        crop: { src: cdn("/web/s3_main/Group+2671+1.webp"), w: 872, h: 925, x: 452, y: 441, cw: 150 },
    },
];

export const ratings = {
    heading: "Courses Top Rated in:",
    items: [
        { platform: "LinkedIn", value: "Top Rated" },
        { platform: "Course Report", value: "4.5" },
        { platform: "SwitchUp", value: "4.7" },
        { platform: "Google", value: "4.7" },
    ],
    certMarks: {
        src: cdn("/web/s3_main/new-UI/ibm-microsoft+(1).webp"),
        alt: "IBM and Microsoft certification",
        width: 471,
        height: 58,
    },
};

/* ------------------------------------------------------------------ */
/* Hiring partners                                                     */
/* ------------------------------------------------------------------ */

export const hiring = {
    heading: "Get hired at 350+ companies",
    logos: [
        { src: cdn("/web/s3_main/Course-home/jpmorgan.webp"), alt: "J.P. Morgan", width: 238, height: 53 },
        { src: cdn("/web/s3_main/Course-home/kpmGG.webp"), alt: "KPMG", width: 238, height: 53 },
        { src: cdn("/web/s3_main/Course-home/microsoft.webp"), alt: "Microsoft", width: 238, height: 53 },
        { src: cdn("/web/s3_main/Course-home/samsung.webp"), alt: "Samsung", width: 238, height: 53 },
        { src: cdn("/web/s3_main/Course-home/boch.webp"), alt: "Bosch", width: 238, height: 53 },
        { src: cdn("/web/s3_main/Course-home/delot.webp"), alt: "Deloitte", width: 238, height: 53 },
        { src: cdn("/web/s3_main/Course-home/PWC.webp"), alt: "PwC", width: 238, height: 53 },
    ],
};

export const ASCI_LINE = "Past record is no guarantee of future prospects.";

/* ------------------------------------------------------------------ */
/* Domains                                                             */
/* ------------------------------------------------------------------ */

export const domains = {
    h2: "Upskill and transform your career in latest technologies and domains",
    h3: "Build Skills in High-Demand Technologies",
    sub: "Choose from technologies and domains that match your career goals.",
    items: [
        "Data Science",
        "Data Analytics",
        "Business Analytics",
        "Machine Learning",
        "Artificial Intelligence",
        "Cloud Computing",
        "Devops",
        "BFSI",
        "Healthcare",
        "Marketing",
        "Gen AI",
    ],
};

export const interests = [
    "Generative AI",
    "Data Science & AI Courses",
    "Cloud Computing & DevOps",
    "Data Structure Algorithms & System Design",
    "Cyber Security & Ethical Hacking",
];

export const track = {
    h2: "Project Based Certification Track",
    sub: "Master in-demand skills through industry certified programs.",
    chips: ["Top-Rated Program", "For Working Professionals", "Domain Specialization"],
    whyHeading: "Why this program",
    skillsHeading: "Key Skills You'll Master",
    moreLabel: "View More Programs",
    programs: [
        {
            title: "GenAI and AgenticAI Master Certification Program",
            tagline: "Work on Real AI Startup Projects",
            why: ["Master GenAI & AgenticAI", "Domain Specialised in two industries"],
            marksLabel: "Industry-Ready Certification with",
            marks: { src: cdn("/web/s3_main/new-UI/ibm-microsoft+(1).webp"), alt: "IBM and Microsoft", width: 471, height: 58 },
            skills: ["GenAI", "AgenticAI", "LlMOps"],
            rows: [
                { label: "Timeline:", value: "9 Months Live Classes" },
                { label: "Projects:", value: "10+ Real Domain Projects" },
            ],
            note: "Domain Specialised Program with Industry Project Certification",
            href: "/genai-and-agentic-ai-master-program",
            photo: { src: `${ASSET}/images/generated/genai-workbench.jpg`, alt: "" },
            interest: "Generative AI",
        },
        {
            title: "Forward Deployed AI Engineer Program",
            tagline: "Work on Real AI Startup Projects",
            why: ["Build & Deploy Production AI Systems", "Crack FDE & AI Solutions Interviews"],
            marksLabel: "Get Job Ready For",
            marks: { src: cdn("/web/s3_main/Group+2673.webp"), alt: "Meta, Microsoft, Amazon and other employers", width: 482, height: 59 },
            skills: ["GENAI", "AGENTIC AI", "LLMOPS"],
            rows: [
                { label: "Timeline:", value: "12 Months Live Classes" },
                { value: "Job Referrals At Top MNC's" },
            ],
            note: "Client Discovery, Prototyping & Production Deployment",
            href: "/artificial-intelligence/forward-deployed-engineer-course",
            photo: { src: `${ASSET}/images/generated/domain-industries.jpg`, alt: "" },
            interest: "Generative AI",
        },
        {
            title: "Cloud and DevOps Engineering Master Certification Program",
            tagline: "Work on Real AI Startup Projects",
            why: ["Deploy Scalable Cloud Applications", "Automate Infrastructure with CI/CD Pipelines"],
            marksLabel: "Be an Expert Using",
            marks: { src: cdn("/web/s3_main/Group+2682+(1).webp"), alt: "Cloud and DevOps tools", width: 531, height: 33 },
            skills: ["ChatGPT", "GitOps", "Jenkins", "DevSecOps"],
            rows: [
                { label: "Timeline:", value: "10 Months Live Classes" },
                { label: "Projects:", value: "12+ Real Domain Projects" },
            ],
            note: "Unlimited mock interviews and personalized job calls",
            href: "/cloud-and-devops/ai-powered-cloud-devops-masters-certification",
            photo: { src: `${ASSET}/images/generated/cloud-devops.jpg`, alt: "" },
            interest: "Cloud Computing & DevOps",
        },
    ],
};

export const catalogTabs = [
    { id: "popular", label: "Popular Program" },
    { id: "genai", label: "GEN AI & Agentic AI", isNew: true },
    { id: "cloud", label: "Cloud & DevOps" },
    { id: "master-cert", label: "Master Certification" },
    { id: "sde", label: "SDE" },
    { id: "data-sci", label: "Data Sci & GenAI" },
    { id: "masters-degree", label: "Master's Degree" },
];

export const catalog = {
    h2: "Kickstart your career with our programs",
    sub: "Our programs have helped thousands launch careers in tech",
    body: "Our immersive training programs have empowered thousands to successfully transition into tech careers.",
    highlights: ["200-400 hours of learning", "Live, interactive sessions", "Hybrid training mode"],
    programs: [
        {
            id: "adv-ds-genai",
            title: "Advanced Data Science & GenAI Master Program",
            facts: ["13 Months | 4 Capstone Projects", "Project Certification from IBM", "Designed For Tech Professionals"],
            href: "/datascience/data-science-and-ai-master-certification-program",
            tabs: ["popular", "master-cert", "data-sci"],
            interest: "Data Science & AI Courses",
        },
        {
            id: "genai-master",
            title: "GenAI & Agentic AI Master Certification Program",
            facts: ["9 Months | 4 Capstone Projects", "Project Certification from IBM", "For Working Professionals"],
            href: "/genai-and-agentic-ai-master-program",
            tabs: ["popular", "genai", "master-cert"],
            interest: "Generative AI",
        },
        {
            id: "cloud-devops-master",
            title: "AI-Powered Cloud & DevOps Master Program",
            facts: ["9 Months | 4 Capstone Projects", "Project Certification from IBM", "Designed by industry experts"],
            href: "/cloud-and-devops/ai-powered-cloud-devops-masters-certification",
            tabs: ["popular", "cloud", "master-cert"],
            interest: "Cloud Computing & DevOps",
        },
        {
            id: "sde-master",
            title: "SDE Master Program With GenAI & Agentic AI",
            facts: ["11 Months | 4 Capstone Projects", "Project Certification from IBM", "Designed For Tech Professionals"],
            href: "/ai-engineering-master-program",
            tabs: ["popular", "master-cert", "sde"],
            interest: "Data Structure Algorithms & System Design",
        },
        {
            id: "genai-cloud-devops",
            title: "GenAI & AgenticAI for Cloud & DevOps",
            facts: ["5 Months | 2 Capstone Projects", "Project Certification from IBM", "Designed For Tech Professionals"],
            href: "/genai-agentic-ai-for-cloud-devops",
            tabs: ["popular", "cloud"],
            interest: "Cloud Computing & DevOps",
        },
        {
            id: "applied-ai",
            title: "Applied AI Practitioner Program",
            facts: ["4 Months | 2 Capstone Projects", "Certification from IIT Patna", "For Non-Programmers"],
            href: "/artificial-intelligence/applied-ai-practitioner-program",
            tabs: ["popular", "genai"],
            interest: "Generative AI",
        },
        {
            id: "genai-managers",
            title: "GenAI & Agentic AI for Managers & Leaders",
            facts: ["4 months", "Get certified in GenAI from IBM", "Designed for Senior Managers and Leaders"],
            href: "/genai-agentic-ai-managers-leaders",
            tabs: ["genai"],
            isNew: true,
            interest: "Generative AI",
        },
        {
            id: "genai-cloud-devops-new",
            title: "GenAI & Agentic AI for Cloud & Devops",
            facts: ["4 months", "Get certified in GenAI from IBM", "Designed for developers and IT pros"],
            href: "/genai-agentic-ai-for-cloud-devops",
            tabs: ["genai"],
            isNew: true,
            interest: "Cloud Computing & DevOps",
        },
        {
            id: "ms-cs",
            title: "Master of Science in Computer Science with a Specialisation Certificate in Data Science and AI",
            facts: [],
            href: "/datascience/data-science-and-ai-master-certification-program",
            tabs: ["masters-degree"],
            interest: "Data Science & AI Courses",
        },
    ],
};

/* ------------------------------------------------------------------ */
/* AI Co-Lab (the night band)                                          */
/* ------------------------------------------------------------------ */

export const coLab = {
    h2: "AI Co-Lab Experience",
    lede: "Work with startups and enterprises",
    tiles: [
        { title: "Live Industry Problems", body: "Work on real time problem statements of AI-driven companies." },
        { title: "Backed by Industry", body: "Earn certificates directly recognized by companies." },
    ],
    toolsHeading: "Master tools like:",
    tools: { src: cdn("/adlearnbay/logos.webp"), alt: "Synthesia, Claude, Cursor, DeepSeek, Windsurf, GitHub Copilot, Hugging Face and Copilot", width: 405, height: 293 },
    certificate: { src: cdn("/adlearnbay/OUTSPOKEN+CERTIFICATE+1.webp"), alt: "Sample AI Co-Lab certificate of achievement", width: 655, height: 926 },
    portfolioHeading: "Recruiters cannot say ‘No’ to this portfolio",
    benefits: ["Gain practical AI experience", "Get startup-certified proof of work", "Stand out in interviews"],
    photo: { src: `${ASSET}/images/generated/ai-colab-team.jpg`, alt: "" },
    href: "/ai-co-lab",
    linkLabel: "Visit AI Co-lab",
};

export const whyChoose = {
    h2: "Why choose Learnbay?",
    steps: [
        {
            id: "training-mode",
            title: "Training mode",
            body: "You can choose from two flexible training modes to suit your needs and preferences:",
            items: ["100% Live online classes", "Hybrid*"],
            note: "*Important Note: Hybrid mode allows learners to benefit from both flexible, remote learning and direct, face-to-face interaction.",
            photo: { src: `${ASSET}/images/generated/live-class-evening.jpg`, alt: "" },
        },
        {
            id: "domain",
            title: "Specialize in your Domain",
            body: "Choose from BFSI, Retail, Healthcare, and more for focused, relevant learning.",
            items: ["Manufacturing", "Technology", "Consulting", "Healthcare", "BFSI", "Retail"],
        },
        {
            id: "projects",
            title: "Real Projects, Real Experience",
            body: "Master data science & AI by working on 100+ real-world projects with expert guidance.",
            itemsLabel: "Get project Certification from:",
            items: ["Renowned Industry"],
        },
        {
            id: "career",
            title: "Reach your career goals",
            body: "Advance your career with our effective Placement Support.",
            items: ["Placement Support", "Mock Interviews", "Resume BuildUp", "Interview calls"],
        },
    ],
};

/* ------------------------------------------------------------------ */
/* Real Stories, Real Success                                          */
/* ------------------------------------------------------------------ */

export const stories = {
    h2: "Real Stories, Real Success",
    sub: "Discover what our learners say about us",
    // own copies of the live photos with the printed play mark taken off (client, 21 Dec 2026: "just remove the play button and watch tag")
    cards: [
        { src: `${ASSET}/images/learners/real-one.webp`, alt: "Rijul Gaur, Data Analyst, JPMorgan Chase & Co." },
        { src: `${ASSET}/images/learners/real-2.webp`, alt: "Jaya Sinha, Data Scientist, Amazon" },
        { src: `${ASSET}/images/learners/real-3.webp`, alt: "Arvind K., Sr. Data Scientist, TheMathCompany" },
        { src: `${ASSET}/images/learners/real-4.webp`, alt: "Shubham Kumar, Data Scientist, Cendrol" },
        { src: `${ASSET}/images/learners/real-6.webp`, alt: "Mahasweta Sarkar, Data Analytics Consultant, Capgemini" },
        { src: `${ASSET}/images/learners/real-7.webp`, alt: "Manoj Ishar, Data Analyst Engineer, General Motors" },
        { src: `${ASSET}/images/learners/real-8.webp`, alt: "Nandhini Devi, Data Analyst" },
    ],
    cardSize: { width: 241, height: 425 },
    testimonial: {
        quote: "I had a great learning experience at Learnbay. The faculties here are top notch. Right from enrollment to getting a good job, they keep putting enormous efforts for each and every candidate. Thanks to all the trainers, backend team.",
        name: "Shravanthi A.",
        role: "Data Scientist @TCS",
    },
    glimpses: {
        heading: "Insider glimpses:",
        body: "Click to see real conversations with our learners",
    // alt = the reviewer, not the image address the live page prints (SEO check, Dec 2026)
        avatars: ["komal", "girish", "gautam", "amrit", "satya", "sohel", "soniya"].map((n) => ({
            src: cdn(`/web/s3_main/MobileReview/${n}-img.webp`),
            alt: `${n[0].toUpperCase()}${n.slice(1)}, Learnbay learner`,
        })),
        cta: "Free Career Counselling from Experts",
    },
};

/* ------------------------------------------------------------------ */
/* Comparison                                                          */
/* ------------------------------------------------------------------ */

export const comparison = {
    h2: "Get Ahead with Industry-Leading Courses",
    h3: "Others Vs Learnbay",
    rows: [
        { feature: "Training Mode", learnbay: "100% Online & Hybrid (Online + Classroom)", others: "Only recorded class & few live online" },
        { feature: "Support", learnbay: "24/7 Student Support", others: "Limited Support Hours" },
        { feature: "Placement", learnbay: "100% Placement Assistance", others: "Limited Placement Support" },
        { feature: "Faculty", learnbay: "Experienced Industry Professionals", others: "Academics and Trainers" },
        { feature: "Real-Time Projects", learnbay: "Practice with Live Projects & Team Management", others: "Simulated Projects" },
    ],
};

/* ------------------------------------------------------------------ */
/* Media Spotlight                                                     */
/* ------------------------------------------------------------------ */

export const media = {
    h2: "Media Spotlight",
    lede: "Featured in",
    items: [
        {
            outlet: "Financial Express",
            logo: cdn("/web/s3_main/media/image+2-min.webp"),
            headline: "Learnbay achieves 300% surge; to expand workforce amidst impressive job market recognition",
            date: "12th July",
            href: "https://www.financialexpress.com/education-2/learnbay-goes-offline-with-brick-and-mortar-centres-ends-fy22-with-a-net-profit-of-rs-3-2-crore/2590829/",
        },
        {
            outlet: "Dataquest",
            logo: cdn("/web/s3_main/media/dataquest.webp"),
            headline: "How data science can disrupt the fintech industry?",
            date: "13th January",
            href: "https://www.dqindia.com/how-data-science-can-disrupt-the-fintech-industry/",
        },
        {
            outlet: "The People Management",
            logo: cdn("/web/s3_main/media/PM-Logo.webp"),
            headline: "Professional Upskilling Startup Learnbay Launches Three New Cutting-Edge Domain Courses",
            date: "2nd August",
            href: "https://thepeoplemanagement.com/the-future-of-hr-will-be-defined-by-a-blended-workforce-nisha-kumari-md-learnbay/",
        },
        {
            outlet: "Financial Express",
            logo: cdn("/web/s3_main/media/image+2-min.webp"),
            headline: "Learnbay introduces domain specialisation programme for sustainable career transition",
            date: "1st August",
            href: "https://www.financialexpress.com/jobs-career/education-learnbay-introduces-domain-specialisation-programme-for-sustainable-career-transition-2613104/",
        },
        {
            outlet: "Express Computer",
            logo: cdn("/web/s3_main/media/express+computer.webp"),
            headline: "Metaverse in Education: A New Mainstay or a Passing Trend??",
            date: "21st August",
            href: "https://www.expresscomputer.in/artificial-intelligence-ai/metaverse-in-education-a-new-mainstay-or-a-passing-trend/102446/",
        },
        {
            outlet: "CXOToday",
            logo: cdn("/web/s3_main/media/CXO+today.webp"),
            headline: "Augmented Intelligence: How Humans and Machines Team Up in Future Data Science",
            date: "25th September",
            href: "https://cxotoday.com/specials/augmented-intelligence-how-humans-and-machines-team-up-in-future-data-science/",
        },
        {
            outlet: "Manufacturing Today",
            logo: cdn("/web/s3_main/media/mt-Logo.webp"),
            headline: "The Rising Horizon: Data Science and AI in the EdTech 2.0 Era",
            date: "25th May",
            href: "https://www.manufacturingtodayindia.com/sectors/smart-manufacturing-roles-for-data-professionals",
        },
        {
            outlet: "Business Standard",
            logo: cdn("/web/s3_main/media/business-standard-logo.webp"),
            headline: "Learnbay Collaborates with Woolf to Launch Master's Degree in Computer Science & Data Science Specializations",
            date: "20th November",
            href: "https://www.business-standard.com/content/press-releases-ani/learnbay-collaborates-with-woolf-to-launch-master-s-degree-in-computer-science-data-science-specializations-123112000350_1.html",
        },
    ],
};

/* ------------------------------------------------------------------ */
/* Contact                                                             */
/* ------------------------------------------------------------------ */

export const contactSection = {
    h2: "Talk to our team directly",
    lead: "Got more questions?",
    body: "Contact us and our academic counsellor will get in touch with you shortly",
    formTitle: "Counselling with Experts",
    consent: "By submitting the form, you agree to our Terms and Conditions and our Privacy Policy.",
    marketing: "Send me program updates on WhatsApp and email",
    submit: "Apply For Counselling",
    photo: { src: `${ASSET}/images/generated/counsellor-pro.webp`, alt: "" },
    experience: ["Freshers", "1-3 years", "3-5 years", "5-7 years", "7+ years"],
};

/* ------------------------------------------------------------------ */
/* Footer                                                              */
/* ------------------------------------------------------------------ */

export const footer = {
    blurbBefore: "Enrol now for ",
    blurbLink: { label: "data science courses", href: "/data-science-courses" },
    blurbAfter: ", DSA & System designing or full stack development courses. Master the most demanding skills of job market and experience and ever growing and lucrative career transformation.",
    social: [
        { label: "Twitter", href: "https://twitter.com/Learnbay" },
        { label: "Facebook", href: "https://www.facebook.com/learnbay/" },
        { label: "LinkedIn", href: "https://www.linkedin.com/company/learnbay/" },
        { label: "YouTube", href: "https://bit.ly/Learnbay_YouTube" },
        { label: "Instagram", href: "https://instagram.com/learnbayofficial" },
    ],
    company: {
        heading: "Learnbay",
        links: [
            { label: "About Us", href: "/about-us" },
            { label: "Contact Us", href: "/contact-us" },
            { label: "Demo", href: "/demo" },
            { label: "Blogs", href: "/blogs" },
        ],
    },
    terms: {
        heading: "Terms",
        links: [
            { label: "Terms and Conditions", href: "/terms-conditions" },
            { label: "Refund/Cancellation policy", href: "/refund-cancellation-policy" },
            { label: "Privacy Policy", href: "/privacy-policy" },
        ],
    },
    app: {
        heading: "Get Our Apps On",
        label: "Get Our Android App",
        href: "https://play.google.com/store/apps/details?id=co.groot.uavnc&pcampaignid=web_share",
    },
    hq: {
        heading: "Find Us Here",
        address: "Learnbay, 2nd Floor, 6, Outer Ring Rd, Dollar Scheme Colony, 1st Phase, BTM 1st Stage, Bengaluru, Karnataka 560068",
        map: "https://maps.app.goo.gl/Zoq3cu9uC1R9R6iz9",
    },
    labs: {
        heading: "Project Innovation Lab Address",
        items: [
            { city: "Pune", address: "Ofc No. 408, 4th Floor, City Space, Opp To Fiserv, Viman Nagar, Pune, Maharashtra 411014" },
            { city: "Mumbai", address: "Business Centre, 2nd Floor, Apeejay House, Dinshaw Vacha Road, Churchgate, Mumbai, Maharashtra 400020" },
            { city: "Delhi (NCR)", address: "Office number:3,Ground Floor,Building Number D13, sector : 3, Noida, Uttar Pradesh 201301" },
            { city: "Kolkata", address: "Ambuja Neotia EcoCentre 15th Floor, EM-4,EM-Block, Sector 5 Kolkata 700091" },
            { city: "Hyderabad", address: "C9WH+W92, HUDA Techno Enclave, HITEC City, Hyderabad, Telangana 500081" },
            { city: "Bangalore", address: "Learnbay, 2nd Floor, 6, Outer Ring Rd, Dollar Scheme Colony, 1st Phase, BTM 1st Stage, Bengaluru, Karnataka 560068" },
            { city: "Chennai", address: "Apeejay Business Centre, 1st Floor, Apeejay House, 39/12 Haddows Road, Nungambakkam, Chennai, Tamil Nadu 600006" },
        ],
    },
    copyright: "Copyright © 2015 - 2026 Learnbay by Learnvista Pvt. Ltd. All Rights Reserved.",
};

const ds = (city, slug, label) => ({ label, href: `/datascience/${city}/${slug}` });

export const locations = [
    {
        city: "Pune",
        links: [
            ds("pune", "data-science-course-training-in-pune", "Data Science Course Training in Pune"),
            ds("pune", "machine-learning-course-training-in-pune", "Machine learning course training in pune"),
            ds("pune", "data-analytics-course-training-in-pune", "data analytics course training in pune"),
            ds("pune", "business-analytics-course-training-in-pune", "business analytics course training in pune"),
            ds("pune", "artificial-intelligence-ai-course-training-pune", "artificial intelligence AI course training pune"),
            { label: "Full stack software developer course in Pune", href: "/fullstack/pune/full-stack-software-developer-course-in-pune" },
            { label: "Cloud Computing Course in Pune", href: "/cloud-and-devops/pune/online-cloud-computing-course-pune" },
        ],
    },
    {
        city: "Mumbai",
        links: [
            ds("mumbai", "data-science-course-training-in-mumbai", "Data Science Course Training in Mumbai"),
            ds("mumbai", "machine-learning-course-training-in-mumbai", "Machine learning course training in Mumbai"),
            ds("mumbai", "data-analytics-course-training-in-mumbai", "data analytics course training in Mumbai"),
            ds("mumbai", "business-analytics-course-training-in-mumbai", "business analytics course training in Mumbai"),
            ds("mumbai", "artificial-intelligence-ai-course-training-mumbai", "artificial intelligence AI course training in Mumbai"),
            { label: "Full stack software developer course in Mumbai", href: "/fullstack/mumbai/full-stack-software-developer-course-in-mumbai" },
        ],
    },
    {
        city: "Chennai",
        links: [
            ds("chennai", "data-science-course-training-in-chennai", "Data Science Course Training in Chennai"),
            ds("chennai", "machine-learning-course-training-in-chennai", "Machine learning course training in Chennai"),
            ds("chennai", "data-analytics-course-training-in-chennai", "data analytics course training in Chennai"),
            ds("chennai", "business-analytics-course-training-in-chennai", "business analytics course training in Chennai"),
            ds("chennai", "artificial-intelligence-ai-course-training-chennai", "artificial intelligence AI course training in Chennai"),
            { label: "Full stack software developer course in Chennai", href: "/fullstack/chennai/full-stack-software-developer-course-in-chennai" },
        ],
    },
    {
        city: "Canada",
        links: [
            ds("canada", "data-science-course-training-in-canada", "Data Science Course Training in Canada"),
            ds("canada", "machine-learning-course-training-in-canada", "Machine learning course training in Canada"),
            ds("canada", "data-analytics-course-training-in-canada", "data analytics course training in Canada"),
            ds("canada", "business-analytics-course-training-in-canada", "business analytics course training in Canada"),
            ds("canada", "artificial-intelligence-ai-course-training-canada", "artificial intelligence AI course training in Canada"),
            { label: "Full stack software developer course in Canada", href: "/fullstack/canada/full-stack-software-developer-course-in-canada" },
        ],
    },
    {
        city: "Bangalore",
        links: [
            ds("bangalore", "data-science-course-training-in-bangalore", "Data Science Course Training in Bangalore"),
            ds("bangalore", "machine-learning-course-training-in-bangalore", "Machine learning course training in Bangalore"),
            ds("bangalore", "data-analytics-course-training-in-bangalore", "data analytics course training in Bangalore"),
            ds("bangalore", "business-analytics-course-training-in-bangalore", "business analytics course training in Bangalore"),
            ds("bangalore", "artificial-intelligence-ai-course-training-bangalore", "artificial intelligence AI course training in Bangalore"),
            { label: "Full stack software developer course in Bangalore", href: "/fullstack/bangalore/full-stack-software-developer-course-in-bangalore" },
            { label: "Cloud Computing Course in Bangalore", href: "/cloud-and-devops/bangalore/online-cloud-computing-course-bangalore" },
        ],
    },
    {
        city: "Hyderabad",
        links: [
            ds("hyderabad", "data-science-course-training-in-hyderabad", "Data Science Course Training in Hyderabad"),
            ds("hyderabad", "machine-learning-course-training-in-hyderabad", "Machine learning course training in Hyderabad"),
            ds("hyderabad", "data-analytics-course-training-in-hyderabad", "data analytics course training in Hyderabad"),
            ds("hyderabad", "business-analytics-course-training-in-hyderabad", "business analytics course training in Hyderabad"),
            ds("hyderabad", "artificial-intelligence-ai-course-training-hyderabad", "artificial intelligence AI course training in Hyderabad"),
            { label: "Full stack software developer course in Hyderabad", href: "/fullstack/hyderabad/full-stack-software-developer-course-in-hyderabad" },
        ],
    },
    {
        city: "Dubai",
        links: [
            ds("dubai", "data-science-course-training-in-dubai", "Data Science Course Training in Dubai"),
            ds("dubai", "machine-learning-course-training-in-dubai", "Machine learning course training in Dubai"),
            ds("dubai", "data-analytics-course-training-in-dubai", "data analytics course training in Dubai"),
            ds("dubai", "business-analytics-course-training-in-dubai", "business analytics course training in Dubai"),
            ds("dubai", "artificial-intelligence-ai-course-training-dubai", "artificial intelligence AI course training Dubai"),
            { label: "Full stack software developer course in Dubai", href: "/fullstack/dubai/full-stack-software-developer-course-in-dubai" },
        ],
    },
    {
        city: "Delhi",
        links: [
            ds("delhi", "data-science-course-training-in-delhi", "Data Science Course Training in Delhi"),
            ds("delhi", "machine-learning-course-training-in-delhi", "Machine learning course training in Delhi"),
            ds("delhi", "data-analytics-course-training-in-delhi", "data analytics course training in Delhi"),
            ds("delhi", "business-analytics-course-training-in-delhi", "business analytics course training in Delhi"),
            ds("delhi", "artificial-intelligence-ai-course-training-delhi", "artificial intelligence AI course training in Delhi"),
            { label: "Full stack software developer course in Delhi", href: "/fullstack/delhi/full-stack-software-developer-course-in-delhi" },
        ],
    },
    {
        city: "Kolkata",
        links: [
            ds("india", "data-science-course-training-in-kolkata", "Data Science Course Training in Kolkata"),
            ds("india", "artificial-intelligence-ai-course-training-kolkata", "artificial intelligence AI course training in Kolkata"),
        ],
    },
    { city: "Bhubaneswar", links: [ds("india", "data-science-course-training-in-bhubaneswar", "Data Science Course Training in Bhubaneswar")] },
    { city: "Nagpur", links: [ds("india", "data-science-course-training-in-nagpur", "Data Science Course Training in Nagpur")] },
    { city: "jaipur", links: [ds("india", "data-science-course-training-in-jaipur", "Data Science Course Training in Jaipur")] },
    { city: "Lucknow", links: [ds("india", "data-science-course-training-in-lucknow", "Data Science Course Training in Lucknow")] },
    { city: "Chandigarh", links: [ds("india", "data-science-course-training-in-chandigarh", "Data Science Course Training in Chandigarh")] },
    { city: "Ahmedabad", links: [ds("india", "data-science-course-training-in-ahmedabad", "Data Science Course Training in Ahmedabad")] },
    { city: "Dehradun", links: [ds("india", "data-science-course-training-in-dehradun", "Data Science Course Training in Dehradun")] },
    { city: "coimbatore", links: [ds("india", "data-science-course-training-in-coimbatore", "Data Science Course Training in coimbatore")] },
    { city: "Patna", links: [ds("india", "data-science-course-training-in-patna", "Data Science Course Training in Patna")] },
    { city: "Noida", links: [ds("india", "data-science-course-training-in-noida", "Data Science Course Training in Noida")] },
    { city: "Marathahalli", links: [ds("bangalore", "data-science-course-training-in-marathahalli", "Data Science Course Training in Marathahalli")] },
    { city: "Indore", links: [ds("india", "data-science-course-training-in-indore", "Data Science Course Training in Indore")] },
    { city: "Kochi", links: [ds("india", "data-science-course-training-in-kochi", "Data Science Course Training in Kochi")] },
    {
        city: "USA",
        links: [
            ds("usa", "data-science-course-training-in-usa", "Data Science Course Training in USA"),
            ds("usa", "masters-degree-in-data-science-in-usa", "Master's Degree in Data Science in USA"),
        ],
    },
    { city: "South africa", links: [ds("southafrica", "data-science-course-training-in-south-africa", "Data Science Course Training in South africa")] },
    { city: "Nigeria", links: [ds("nigeria", "data-science-course-training-in-nigeria", "Data Science Course Training in Nigeria")] },
    { city: "singapore", links: [ds("singapore", "data-science-course-training-in-singapore", "Data Science Course Training in Singapore")] },
    {
        city: "Bangladesh",
        links: [
            ds("bangladesh", "data-science-course-training-in-bangladesh", "Data Science Course Training in Bangladesh"),
            ds("bangladesh", "data-science-course-training-in-dhaka", "Data Science Course Training in Dhaka"),
        ],
    },
    { city: "Malaysia", links: [ds("malaysia", "data-science-course-training-in-malaysia", "Data Science Course Training in Malaysia")] },
    { city: "Germany", links: [ds("germany", "master-degree-in-data-science-in-germany", "Master's Degree in Data Science in germany")] },
    { city: "Austin", links: [ds("austin", "data-science-course-training-in-austin", "Data Science Course Training in Austin")] },
    { city: "Egypt", links: [ds("egypt", "data-science-course-training-in-egypt", "Data Science Course Training in Egypt")] },
    { city: "UK", links: [ds("uk", "data-science-course-training-in-uk", "Data Science Course Training in UK")] },
    { city: "Australia", links: [ds("australia", "masters-degree-in-data-science-in-australia", "Master's Degree in Data Science in Australia")] },
];
