import { ASSET } from "@/v3/lib/asset";
/**
 * /contact-us and /submit-info content. Copy and contact facts come from the live pages
 * (analysis/copy/contact-us.md, analysis/copy/submit-info.md) and the live footer.
 * People are the verified set only (see people.ts; names cross-checked against the client's alumni zip).
 * Never the Amish Baskaran or Gagan files.
 */
import { fig } from "./assets";
import { realAlumni } from "./alumni-real";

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

export const contactMeta = {
    title: "Learnbay - Contact Us",
    description: "Contact Learnbay for questions, support, and information about our master's programs and courses. To start your career, get in touch with our experts now.",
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
    lede: "Got A Course In Mind? We'd Love To Hear And Help You Decide On A Course.",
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
        body: "Message us on WhatsApp, write to us, or ask Bayo, our course assistant.",
    },
    visit: {
        title: "Visit us",
        body: "Our head office is in BTM Layout, Bengaluru. Project Innovation Labs run in six more cities.",
    },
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
    lede: "Our head office is in BTM Layout, Bengaluru, with Project Innovation Lab addresses in six more cities. Pick an address to find it on the map.",
    labs: [
        { id: "bengaluru", city: "Bengaluru", address: contactFacts.hq.address, ...pos(12.92, 77.61), side: "left", hq: true },
        { id: "pune", city: "Pune", address: "Ofc No. 408, 4th Floor, City Space, Opp To Fiserv, Viman Nagar, Pune, Maharashtra 411014", ...pos(18.56, 73.91), side: "right" },
        { id: "mumbai", city: "Mumbai", address: "Business Centre, 2nd Floor, Apeejay House, Dinshaw Vacha Road, Churchgate, Mumbai, Maharashtra 400020", ...pos(18.93, 72.82), side: "left" },
        { id: "delhi", city: "Delhi (NCR)", address: "Office number: 3, Ground Floor, Building Number D13, Sector 3, Noida, Uttar Pradesh 201301", ...pos(28.58, 77.32), side: "right" },
        { id: "hyderabad", city: "Hyderabad", address: "C9WH+W92, HUDA Techno Enclave, HITEC City, Hyderabad, Telangana 500081", ...pos(17.45, 78.38), side: "right" },
        { id: "chennai", city: "Chennai", address: "Apeejay Business Centre, Phone Booth, 1st Floor, Apeejay House, 39/12 Haddows Road, Nungambakkam, Chennai 600 006", ...pos(13.06, 80.25), side: "right" },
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
        src: `${ASSET}/images/generated/counsellor-pro.webp`,
        srcSet: `${ASSET}/images/generated/counsellor-pro-w640.webp 640w, ${ASSET}/images/generated/counsellor-pro-w960.webp 960w, ${ASSET}/images/generated/counsellor-pro.webp 1024w`,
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

export const contactJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Learnbay",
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
};
