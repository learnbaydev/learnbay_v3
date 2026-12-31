import { asset } from "@/v3/a2p2/lib/asset";
const STORIES = {
    master: {
        reviews: ["Shruti Agarwal", "Paul Anand", "aadityaaryann", "Divya Dev Singh", "Abhishek", "Noor Khan", "Kanika", "Laxmi Pathak"],
        lead: ["mohammed-adiyan", "kevin-parashar", "sharan-raj"],
    },
    // people who moved into leading AI work, and the learners of the managers' programs
    managers: {
        reviews: ["Rishikesh Suryawanshi", "Hemant", "Siraaj Shaikh", "Satyendra Mishra", "Meera", "Nagalakshmi chavali", "Gaurav Agrawal", "tanisha47"],
        lead: ["praveen-kumar", "anishma-k-s", "prajwal-nidoni"],
    },
    // the cloud learners who speak of GenAI, and the DevOps and system engineers
    cloudops: {
        reviews: ["Ashok Naagar", "Jogindra Kumar", "Pihu Mallik", "Pallavi Sai", "nishuk2120", "Waseem Ahmed", "Yash Shrivastava", "VIVEK H M"],
        lead: ["nikhil-shimpi", "ritesh-pawar", "sumanta-samanta"],
    },
    developers: {
        reviews: ["Rahul Anand", "Gobind Gupta", "Dogiparthi Haritha", "Vishal Verma", "Saetu Gigi Philip", "DARSHAN H S", "Laxmi Bhandari", "Sourav"],
        lead: ["ajith-devadiga", "saraswata-roy"],
    },
    program: {
        reviews: ["DeepikaTalpare533", "Dipali M", "DEBANSHU MONDAL", "Riya Tayal", "Monisha Anthony", "Viren", "Jaya568", "Balakumar K"],
        lead: ["rekha-janardhan-reddy", "akesh-kumar"],
    },
};
const SLIPS = [
    [/^1 Months$/, "1 Month"],
    [/\bRenowened\b/g, "Renowned"],
    [/\bdevOps\b/g, "DevOps"],
    [/(\w) ,(?= )/g, "$1,"],
];
/**
 * IBM taken off these five pages (client, 24 Dec 2026: "Remove IBM"), as on the Cloud & DevOps domain pages: the logo, the
 * sample certificate and the wording. Nothing else in a sentence changes, and the other partners stay: Microsoft on the
 * Master and the GenAI Program, AWS on Cloud & DevOps. Managers and Software Developers named IBM alone, so they name no
 * partner until the client gives one. Longer phrases come first; the live text has some non-breaking spaces.
 */
const WITHOUT_IBM = [
    ["Certification from IBM in Generative AI", "Certification in Generative AI"],
    ["Globally recognized certification directly from IBM.", "Globally recognized certification."],
    ["Expertise in IBM Watsonx and GenAI frameworks.", "Expertise in GenAI frameworks."],
    ["using IBM Watsonx and leading", "using leading"],
    ["Get project Certification from: IBM", "Get a project certification"],
    ["Become an IBM Certified", "Become a Certified"],
    ["live classes, IBM certification and projects", "live classes, certification and projects"],
    ["certifications from IBM and Microsoft", "certifications from Microsoft"],
    ["certifications from IBM and validate", "certifications and validate"],
    ["certification from IBM and validate", "certification and validate"],
    ["earning IBM credentials", "earning industry-recognized credentials"],
    ["IBM credentials to validate", "Credentials to validate"],
    ["adding IBM certificates", "adding GenAI certificates"],
    ["acknowledged IBM certificates", "acknowledged certificates"],
    ["an IBM GenAI certification", "a GenAI certification"],
    ["earn an IBM certification", "earn a certification"],
    ["Microsoft and IBM", "Microsoft"],
    ["IBM and AWS", "AWS"],
    ["IBM Generative AI", "Generative AI"],
];
const plain = (s) => (s === "IBM" ? "Generative AI" : s === "IBM Certification" ? "Microsoft Certification" : WITHOUT_IBM.reduce((t, [a, b]) => t.replace(new RegExp(a.replaceAll(".", "\\.").replaceAll(" ", "[ \\u00a0]"), "g"), b), s));
/** the certification card in "Why", from the same facts as each course's copy file */
const CERT_CARD = {
    master: { title: "Microsoft certificates", body: "Microsoft Azure and Generative AI certificates, plus AI Co-Lab startup certificates." },
    managers: { title: "GenAI certificate", body: "The Generative AI certificate, in digital form, for learners who score 70%." },
    cloudops: { title: "GenAI and AWS", body: "Generative AI and AWS certificates, plus the Learnbay course completion certificate." },
    developers: { title: "GenAI certification", body: "A Generative AI certification, with hands-on project work using leading GenAI tools." },
    program: { title: "Microsoft and GenAI", body: "Microsoft and Generative AI certificates, in digital form, for a score of 70% or more." },
};
/** stops the build if new content brings IBM back */
function noIbm(v, where) {
    const hit = JSON.stringify(v).match(/.{0,60}(?:\bIBM\b|Watson).{0,40}/i);
    if (hit)
        throw new Error(`IBM is off the five GenAI pages (${where}): ${hit[0]}`);
    return v;
}
/** every string of the page's text; addresses are left alone */
function tidy(v) {
    if (typeof v === "string")
        return (/^(\/|https?:)/.test(v) ? v : plain(SLIPS.reduce((t, [re, to]) => t.replace(re, to), v)));
    if (Array.isArray(v))
        return v.map(tidy);
    if (v && typeof v === "object" && Object.getPrototypeOf(v) === Object.prototype)
        return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, tidy(x)]));
    return v;
}
const DSA_SAMPLE = asset("/images/figma/cert-learnbay-completion.webp");
/** the collage lays the deck out last card first, and its second place is the one behind the others */
function behind(deck) {
    const sample = deck.find((c) => c.src === DSA_SAMPLE);
    if (!sample || deck.length < 3)
        return deck;
    const rest = deck.filter((c) => c !== sample);
    return [...rest.slice(0, -1), sample, ...rest.slice(-1)];
}
export function readyData(live) {
    const d = tidy({
        ...live,
        hero: { ...live.hero, certLogos: live.hero.certLogos.filter((l) => l.alt !== "IBM") },
        certification: { ...live.certification, deck: live.certification.deck.filter((c) => !/cert-ibm/.test(c.src)) },
    });
    const page = {
        ...d,
        meta: { ...d.meta, ogTitle: d.meta.title, ogDescription: d.meta.description },
        breadcrumb: d.breadcrumb.map((b, i) => (i === 1 && b.href === "/#programs" ? { ...b, label: "GenAI & Agentic AI" } : b)),
        certification: { ...d.certification, deck: behind(d.certification.deck) },
    };
    return noIbm(page, live.slug);
}
export function readyCopy(copy, page) {
    const why = copy.why && { ...copy.why, why: copy.why.why?.map((w) => (/\bIBM\b/.test(w.title) ? { ...w, ...CERT_CARD[page] } : w)) };
    noIbm(why, page);
    return { ...copy, ...(why ? { why } : {}), balanced: true, stories: { ...STORIES[page], exclude: ["Nandhini Devi"] } };
}
