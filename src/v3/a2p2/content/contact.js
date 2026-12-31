import { asset } from "@/v3/a2p2/lib/asset";
/**
 * /contact-us and /submit-info content. Copy and contact facts come from the live pages
 * (analysis/copy/contact-us.md, analysis/copy/submit-info.md) and the live footer.
 * People are the verified set only (see people.ts; names cross-checked against the client's alumni zip).
 * Never the Amish Baskaran or Gagan files.
 */
import { fig } from "@/v3/a2p2/content/assets";
import { realAlumni } from "@/v3/a2p2/content/alumni-real";
export const contactFacts = {
    phoneDisplay: "(+91) 77956 87988",
    phoneHref: "tel:+917795687988",
    whatsappDisplay: "(+91) 6366841343",
    whatsappHref: "https://wa.me/+916366841343",
    email: "contacts@learnbay.co",
    hq: {
        label: "BTM Layout, Bengaluru",
        address: "Learnbay, 2nd Floor, 6, Outer Ring Rd, Dollar Scheme Colony, 1st Phase, BTM 1st Stage, Bengaluru, Karnataka 560068",
        map: "https://maps.app.goo.gl/Zoq3cu9uC1R9R6iz9",
    },
};
/**
 * SEO pass (31 Dec 2026, seo-plan/A2P2-SEO-contact-us-2026-12-31.md): the live title kept as the start, then what the
 * page answers ("learnbay bangalore office", position 2.3, the page's only non-brand clicks). The live description was
 * "Contact Learnbay for questions, support, and information about our master's programs and courses. To start your
 * career, get in touch with our experts now." Phone, office and cities are the page's own facts.
 */
export const contactMeta = {
    title: "Learnbay - Contact Us | Bangalore Office, Phone, Email",
    description: "Contact Learnbay (Learnvista Pvt. Ltd.): call (+91) 77956 87988, WhatsApp or email us. Head office in BTM Layout, Bangalore, with labs in six more cities.",
    canonical: "https://www.learnbay.co/contact-us",
};
export const submitMeta = {
    title: "Learnbay - Counselling Form - Apply",
    description: "Submit your information to LearnBay to unlock a world of learning opportunities. Join our platform today and start your path to success.",
    canonical: "https://www.learnbay.co/submit-info",
};
export const contactHero = {
    h1: "Contact Us",
    /** Live H2 (the backtick on the live page repaired to an apostrophe). The circled word is split out. */
    h2Before: "We're Here To ",
    h2Circled: "Help",
    h2After: " You",
    // sentence case (client, 11 Dec 2026: "Yes, change it"); the live page had every word capitalised
    lede: "Got a course in mind? We'd love to hear and help you decide on a course.",
    bookCall: "Book a call",
    getInTouch: "Get in touch",
};
/*
 * Learners only (client: mentors must not appear among learners). Real alumni from the client's zip
 * (alumni-real.ts): complete records, not employed by Learnbay itself, strongest career switches first.
 */
const FIRST = ["khush-narula", "haneesh-t-k", "kriti-kanchan", "vijay-koneri", "ambika-sharma", "monalisa-behera", "mohammed-adiyan", "devang-handoo", "saraswata-roy", "nitesh-kesharwani", "chandrika-b-hiremath", "sharan-raj", "prajwal-nidoni", "anishma-k-s", "ajith-devadiga", "tanvi-kulkarni", "rishi-kumar-singh", "swati-reddy"];
const eligible = realAlumni.filter((a) => a.complete && a.now && a.previous && a.company && a.company !== "Learnbay");
const ordered = [...FIRST.map((s) => eligible.find((a) => a.slug === s)).filter((a) => !!a)];
/** The Contact page row: real learners only, previous role → current role at their company. */
export const people = ordered.map((a) => ({
    name: a.name,
    role: `${a.previous} → ${a.now} · ${a.company}`,
    photo: a.portrait,
}));
export const channels = {
    call: {
        title: "Call us",
        body: "Speak to a Learnbay academic counsellor about programs, fees and batches.",
    },
    chat: {
        title: "Chat with us",
        body: "Message us on WhatsApp or write to us.",
    },
    visit: {
        title: "Visit us",
        // "Bangalore" as people search it ("learnbay bangalore office"); the address under it keeps "Bengaluru" (31 Dec 2026)
        body: "Our head office is in BTM Layout, Bangalore. Project Innovation Labs run in six more cities.",
    },
};
/**
 * Beside the form (client, 11 Dec 2026, idea 5): what happens after a visitor sends it. New copy, built only from the
 * form's own fields, the call copy above and the counselling lede below (enquire.lede); no timings promised.
 */
export const nextSteps = {
    title: "What happens next",
    steps: [
        { title: "You share your details", body: "Your name, number, the course you're interested in and your work experience." },
        { title: "A counsellor calls you back", body: "A Learnbay academic counsellor talks you through programs, fees and batches." },
        { title: "You get a program mapped to your goals", body: "Together you pick the program that fits where you want your career to go." },
    ],
};
export const formCard = {
    title: "Free Counselling with Experts",
    note: "Prefer email?",
};
/* Approximate city positions: x = (lon - 70) / 20, y = (31 - lat) / 21. Not to scale, no borders. */
/** Keeps the real coordinates; the page replaces x/y with positions on the dotted map (lib/india-dots-geo.ts). */
const pos = (lat, lon) => ({ lat, lon, x: ((lon - 70) / 20) * 100, y: ((31 - lat) / 21) * 100 });
export const labsSection = {
    tag: "Find us here",
    h2: "Project Innovation Labs",
    // the six cities named once in text (31 Dec 2026): the chips are buttons and only one address renders at a time
    lede: "Our head office is in BTM Layout, Bangalore, with Project Innovation Labs in Pune, Mumbai, Delhi (NCR), Hyderabad, Chennai and Kolkata. Pick a city to see its address on the map.",
    labs: [
        { id: "bengaluru", city: "Bengaluru", address: contactFacts.hq.address, ...pos(12.92, 77.61), side: "left", hq: true },
        { id: "pune", city: "Pune", address: "Ofc No. 408, 4th Floor, City Space, Opp To Fiserv, Viman Nagar, Pune, Maharashtra 411014", ...pos(18.56, 73.91), side: "right" },
        { id: "mumbai", city: "Mumbai", address: "Business Centre, 2nd Floor, Apeejay House, Dinshaw Vacha Road, Churchgate, Mumbai, Maharashtra 400020", ...pos(18.93, 72.82), side: "left" },
        { id: "delhi", city: "Delhi (NCR)", address: "Office number: 3, Ground Floor, Building Number D13, Sector 3, Noida, Uttar Pradesh 201301", ...pos(28.58, 77.32), side: "right" },
        { id: "hyderabad", city: "Hyderabad", address: "C9WH+W92, HUDA Techno Enclave, HITEC City, Hyderabad, Telangana 500081", ...pos(17.45, 78.38), side: "right" },
        { id: "chennai", city: "Chennai", address: "Apeejay Business Centre, 1st Floor, Apeejay House, 39/12 Haddows Road, Nungambakkam, Chennai, Tamil Nadu 600006", ...pos(13.06, 80.25), side: "right" },
        { id: "kolkata", city: "Kolkata", address: "Ambuja Neotia EcoCentre 15th Floor, EM-4, EM-Block, Sector 5 Kolkata 700091", ...pos(22.57, 88.43), side: "left" },
    ],
};
export const mapsSearch = (address) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
export const enquire = {
    /** New copy: the live /submit-info page has no H1. */
    h1: "Apply for free career counselling",
    lede: "Share your number and experience. A Learnbay counsellor will call you back to map the right program for your goals.",
    formTitle: "Your details",
    emailNote: "Prefer email?",
    photo: {
        /** AI-generated counsellor scene (public/images/generated/MANIFEST.md). Never named. */
        src: asset("/images/generated/counsellor-pro.webp"),
        srcSet: asset("/images/generated/counsellor-pro-w640.webp 640w, /images/generated/counsellor-pro-w960.webp 960w, /images/generated/counsellor-pro.webp 1024w"),
        width: 1024,
        height: 1280,
    },
    chip: { title: "Learnbay career counselling", sub: "BTM Layout, Bengaluru" },
    overlay: "Talk to a counsellor in under 5 minutes",
    stats: [
        { value: "350+", label: "hiring partners" },
        { value: "35,000+", label: "learners upskilled" },
    ],
    logo: { src: fig("logo-learnbay.webp"), width: 384, height: 72, alt: "Learnbay home" },
};
/** SEO pass (31 Dec 2026): the site's @id so this node joins the one entity, plus the legal name the footer prints
 *  ("Learnbay by Learnvista Pvt. Ltd."), "since 2015" (site-wide figure and footer copyright) and the seven addresses
 *  of the labs map. No new facts. */
export const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://www.learnbay.co/#organization",
    name: "Learnbay",
    legalName: "Learnvista Pvt. Ltd.",
    alternateName: ["Learnbay by Learnvista Pvt. Ltd.", "Learnvista Private Limited", "Learn Bay"],
    foundingDate: "2015",
    url: "https://www.learnbay.co/",
    logo: "https://learnbay-wb.s3.ap-south-1.amazonaws.com/main/learnbayMain/learnbay-logo.png",
    email: contactFacts.email,
    telephone: "+91-7795687988",
    address: {
        "@type": "PostalAddress",
        streetAddress: "2nd Floor, 6, Outer Ring Rd, Dollar Scheme Colony, 1st Phase, BTM 1st Stage",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        postalCode: "560068",
        addressCountry: "IN",
    },
    contactPoint: [
        {
            "@type": "ContactPoint",
            contactType: "admissions",
            telephone: "+91-7795687988",
            email: contactFacts.email,
            areaServed: "IN",
            availableLanguage: ["English"],
        },
        {
            "@type": "ContactPoint",
            contactType: "customer support",
            telephone: "+91-6366841343",
            areaServed: "IN",
            availableLanguage: ["English"],
        },
    ],
    sameAs: [
        "https://www.facebook.com/learnbay/",
        "https://twitter.com/Learnbay",
        "https://www.instagram.com/learnbayofficial/",
        "https://www.youtube.com/channel/UC-ntE_GnjjiUuKYqih9ENYA",
        "https://www.linkedin.com/company/learnbay/",
    ],
    location: labsSection.labs.map((l) => ({
        "@type": "Place",
        name: l.hq ? `Learnbay head office, ${l.city}` : `Learnbay Project Innovation Lab, ${l.city}`,
        address: l.address,
    })),
};
/** /contact-us only: the ContactPage node beside the Organization (31 Dec 2026). */
export const contactPageLd = {
    "@type": "ContactPage",
    "@id": `${contactMeta.canonical}#page`,
    url: contactMeta.canonical,
    name: contactMeta.title,
    description: contactMeta.description,
    inLanguage: "en-IN",
    isPartOf: { "@type": "WebSite", name: "Learnbay", url: "https://www.learnbay.co/" },
    about: { "@id": "https://www.learnbay.co/#organization" },
    mainEntity: { "@id": "https://www.learnbay.co/#organization" },
};
