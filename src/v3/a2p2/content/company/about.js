import { asset } from "@/v3/a2p2/lib/asset";
/**
 * /about-us: live copy (analysis/copy/about-us.md + the live page, captured 2026-11-25).
 * The live "Placement Highlights" block shows four labels with no figures (verified in a rendered capture).
 * Added back on the client's ask (14 Dec 2026) with the figures the site already publishes; see placementHighlights.
 */
import { CDN } from "@/v3/a2p2/content/company/org";
/**
 * SEO pass (31 Dec 2026, seo-plan/A2P2-SEO-about-us-2026-12-31.md): the live title kept as the start, then the legal
 * name and city the page ranks for ("learnvista pvt ltd", "learnvista private limited", "learnbay bangalore"). The
 * live description was "Learn about the members of Learnbay's core team, their vision and mission. Learn how it is
 * assisting graduates and working professionals in achieving their career goals." Facts: legal name from the live
 * footer, "since 2015" from the site-wide "35,000+ learners since 2015", founder from the Core Team.
 */
export const aboutMeta = {
    title: "Learnbay - About Us | Learnvista Pvt. Ltd., Bangalore",
    description: "Learnbay (Learnvista Pvt. Ltd.) has helped graduates and working professionals reach their career goals since 2015. Meet founder Krishna Kumar and team.",
    canonical: "https://www.learnbay.co/about-us",
};
/**
 * Placement Highlights: the live page's heading and four labels, verbatim. The live block carries no figures, so
 * each value is one the site already publishes: 250% highest salary hike (live Data Science and AI Masters page,
 * program-classic/data-science-and-ai-masters-in-cs.ts), 129% average hike, 350+ hiring partners and 35,000+
 * career transitions since 2015 (home stats, figma-home.ts). Hike figures carry the self-reported note.
 */
export const placementHighlights = {
    h2: "Placement Highlights",
    stats: [
        { value: 250, suffix: "%", label: "Highest Salary Hike", hike: true },
        { value: 129, suffix: "%", label: "Average Salary Hike", hike: true },
        { value: 350, suffix: "+", label: "Hiring Partners", hike: false },
        { value: 35000, suffix: "+", label: "Careers Reshaped", hike: false },
    ],
};
export const aboutHero = {
    tag: "About Learnbay",
    /** Live H1, verbatim: the quote, then the promise. */
    quote: "“Knowledge is power,”- (Francis Bacon)",
    rest: " And we want to empower all our aspirants to succeed.",
    /** The founder's pull quote beside the portrait, the client's wording (14 Dec 2026). */
    founderLine: "Skills are the only thing that makes you stand out in the industry.",
};
export const visionMission = [
    {
        title: "Vision",
        body: "To lead the industrial training sector by generating demanding professionals with future proof technical skills and knowledge.",
        points: ["Provide scopes to techies & non-techies all alike.", "Ensure an extremely personalized learning experience."],
    },
    {
        title: "Mission",
        body: "Safeguarding your career, even under the most unstable job market scenario, via the acquisition of emerging technology-based unique skills.",
        points: ["Literate everyone with data science knowledge.", "Bust the myth that only IT pros can have lucrative careers."],
    },
];
export const academic = {
    tag: "How we teach and certify",
    h2: "Our Academic Structure",
    ibm: {
        kicker: "In Collaboration With",
        logo: { src: asset("/images/figma/partner-ibm.webp"), alt: "IBM" },
        title: "Industry certification with IBM",
        // trimmed on the client's ask (14 Dec 2026: "Too much content, here reduce it"); the live text was "Learnbay delivers
        // its certification programs in collaboration with IBM. Validate your Data Science & AI skills with IBM certificates
        // and get acknowledged in the IT sector by adding them to your profile." and the points ran longer
        body: "Learnbay delivers its certification programs in collaboration with IBM.",
        points: ["IBM project certification for capstone projects", "Course completion certificate from IBM"],
        /** the sample certificate shown on the card (client, 11 Dec 2026, idea 2): the same file the course city pages use */
        cert: { src: asset("/images/certs/ibm.webp"), width: 440, height: 321, alt: "Sample IBM course completion certificate issued with Learnbay" },
    },
    /** more partners under IBM (client, 14 Dec 2026: "add more of our partners, nasscom, vishleshan i-hub iit
     *  patna, Microsoft"). Each line is the site's own: "Earn a certification in collaboration with Vishlesan I-Hub
     *  Foundation, IIT Patna" (Applied AI Practitioner Program; IIT Patna only on the AI programs), the IBM and Microsoft
     *  certification and Microsoft Azure AI Fundamentals certificate of the AI, ML and GenAI programs, and "Learnbay is a
     *  NASSCOM member" (home page). */
    more: [
        {
            kicker: "Certification partner",
            logo: { src: asset("/images/iit-patna-vishlesan-logo.webp"), alt: "Vishlesan I-Hub Foundation, IIT Patna", width: 632, height: 172, tall: true },
            title: "Certification with IIT Patna",
            body: "Earn a certification in collaboration with Vishlesan I-Hub Foundation, IIT Patna, on our ",
            link: { text: "Applied AI Practitioner Program", href: "/artificial-intelligence/applied-ai-practitioner-program" },
        },
        {
            kicker: "Certification partner",
            logo: { src: asset("/images/figma/partner-microsoft.webp"), alt: "Microsoft", width: 306, height: 68 },
            title: "Microsoft certification",
            body: "Our AI, ML and GenAI programs carry Microsoft certification alongside IBM, such as the Microsoft Azure AI Fundamentals certificate.",
        },
        {
            kicker: "Industry body",
            logo: { src: asset("/images/figma/partner-nasscom.webp"), alt: "NASSCOM", width: 475, height: 68 },
            title: "A NASSCOM member",
            body: "Learnbay is a member of NASSCOM, the National Association of Software and Service Companies.",
        },
    ],
};
export const team = {
    tag: "Leadership",
    h2: "Our Core Team",
    leaders: [
        {
            name: "Krishna Kumar",
            role: "Founder",
            photo: `${CDN}/web/s3_main/Krishna+Kumar+(1).jpg`,
            linkedin: "https://www.linkedin.com/in/krishna-kumar-learnbay/",
            card: asset("/images/about/krishna-kumar-team"),
            quote: "Skills are the only thing that makes you stand out in the industry.", // client's punch line, 14 Dec 2026
            message: "Skills are the only thing that makes you stand out in the industry. But no skill stays \"evergreen\" for long. In today's highly competitive job market, continuous skill development is the only way to stay ahead. I want to help every passionate professional reach the peak of their career, and to establish Learnbay as the 'one-stop destination to learn, grow & lead.'",
        },
        /* the CEO card (Nisha Kumari) removed from the About page (client, 14 Dec 2026: "remove the CEO card from the about page") */
        {
            name: "Abhishek Gupta",
            role: "Director",
            photo: `${CDN}/web/s3_main/Abhishek+Gupta+(1).jpg`,
            linkedin: "https://www.linkedin.com/in/abhishek-gupta-716552115/",
            card: asset("/images/about/abhishek-gupta-team"),
            quote: "More than certificates, we enhance our students' skills and knowledge, so they learn to earn through an ever-secure career.",
            message: "We work hard to ensure students achieve the ultimate success after course completion. They lose track of careers as \"What now?\" we save candidates from getting lost in the huge crowd. Our goal is to make sure everyone starts a successful career as GenAI, Agentic AI, data science, cloud and DevOps, and software development experts from Learnbay. More than certificates, we enhance our students' skills and knowledge, so they learn to earn through an ever-secure career.",
        },
    ],
};
/** Footer line on every live page. */
export const enrolLine = "Enrol now for data science courses, DSA & System designing or full stack development courses. Master the most demanding skills of job market and experience and ever growing and lucrative career transformation.";
