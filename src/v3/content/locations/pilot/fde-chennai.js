import { AIM_POSTINGS, CO_LAB, FDE_PROGRAM, FEE, MONTHLY, ROLES_LIST, ROLES_TABLE, VIDEO, VS_TABLE, buildFdeCity, centre, certification, guides, k, link, modes, placementCore, projects, salary, specialisation, src, syllabus, tools, } from "./fde-city-kit";
import { FDE_CENTRES, FDE_LABS } from "./fde-centres";
import { FDE_CITY_MODULE_BODIES, FDE_CITY_PROJECTS, FDE_CITY_PROJECT_NOTE } from "./fde-city-syllabus";
import { FDE_PROJECTS } from "./bangalore-fde";
import { FDE_PROGRAM as FDE_MAIN } from "./fde-city-kit";
import { applyFdePack } from "./fde-pack/apply";
import { PACK } from "./fde-pack/chennai";
import { LOCAL } from "./fde-local/chennai";
import { FDE_REVIEWS } from "./fde-pack/reviews";
import { ASSET } from "@/v3/lib/asset";
const OWN = (p) => (/^https?:/.test(ASSET) ? `${ASSET}${p}` : `https://www.learnbay.co${ASSET}${p}`);
/**
 * The Chennai FDE city page (client, 4 Dec 2026): /artificial-intelligence/forward-deployed-engineer-course-in-chennai.
 * Optional classroom labs added on 8 Dec 2026 (client), replacing the 4 Dec "counselling only" rule. Earlier:
 * live online only; the Nungambakkam centre is for counselling visits (client, 4 Dec 2026). Built on the live Chennai
 * AI page's data. Shared parts: fde-city-kit.ts.
 *
 * Every market figure was read at its source on 4 Dec 2026 (research/chennai.md).
 * Keywords: forward deployed engineer course in Chennai, FDE course in Chennai, FDE training in Chennai, forward
 * deployed engineer training in Chennai, FDE course fees in Chennai, forward deployed engineer jobs in Chennai.
 * Cannibalisation: the Chennai FDE blog owns "best FDE courses in Chennai"; the Chennai AI page owns "AI course in Chennai".
 *
 * Uniqueness (client, 4 Dec 2026): the prose here is written for this page only. The join steps, why / who / fit
 * cards and core FAQ are local rewrites of the kit's blocks (same facts, same icons, same question set), so no
 * paragraph repeats the Pune, Delhi, Hyderabad or Bangalore pages.
 */
export const CHENNAI = {
    city: "Chennai",
    locality: "Chennai",
    region: "Tamil Nadu",
    slug: "forward-deployed-engineer-course-in-chennai",
    blog: "/blogs/best-forward-deployed-engineer-courses-in-chennai",
    aiCity: "/datascience/chennai/artificial-intelligence-ai-course-training-chennai",
    centre: FDE_CENTRES.chennai,
    lab: FDE_LABS.chennai,
    // 58 characters; the exact phrase leads, then the brand
    title: "Forward Deployed Engineer Course in Chennai | Learnbay FDE",
    description: "Learnbay's FDE course in Chennai: 12 months of live online classes on putting AI to work in client systems, 80+ projects and IIT Patna, IBM, Microsoft certs.",
    ogDescription: "Built for Chennai's IT workforce: live online FDE training on scoping, building and shipping AI for clients. IIT Patna, IBM and Microsoft certify it, and placement support is included.",
    ogImage: OWN("/images/blog/fde-course-chennai-og.webp"),
    keywords: [
        "forward deployed engineer course in Chennai",
        "FDE course in Chennai",
        "FDE training in Chennai",
        "forward deployed engineer training in Chennai",
        "forward deployed AI engineer course in Chennai",
        "forward deployed engineer course with placement",
        "FDE course fees in Chennai",
        "forward deployed engineer certification",
        "forward deployed engineer jobs in Chennai",
        "forward deployed engineer salary in Chennai",
    ],
    updated: "2026-12-04",
    // 88 localities, each PIN checked against India Post post-office data (4 Dec 2026)
    areas: ["Nungambakkam [600034]", "Greams Road [600006]", "Egmore [600008]", "Chetpet [600031]", "Kilpauk [600010]", "Aminjikarai [600029]", "Choolaimedu [600094]", "Gopalapuram [600086]", "Royapettah [600014]", "Teynampet [600018]", "Nandanam [600035]", "Saidapet [600015]", "Guindy [600032]", "Ekkaduthangal [600032]", "T Nagar [600017]", "West Mambalam [600033]", "Kodambakkam [600024]", "Ashok Nagar [600083]", "KK Nagar [600078]", "Vadapalani [600026]", "Saligramam [600093]", "Virugambakkam [600092]", "Arumbakkam [600106]", "Koyambedu [600107]", "Mylapore [600004]", "Mandaveli [600004]", "Raja Annamalaipuram [600028]", "Adyar [600020]", "Besant Nagar [600090]", "Kotturpuram [600085]", "Taramani [600113]", "Perungudi [600096]", "Thoraipakkam [600097]", "Karapakkam [600097]", "Sholinganallur [600119]", "Navalur [600130]", "Thazhambur [600130]", "Kelambakkam [603103]", "Padur [603103]", "Thaiyur [603103]", "Injambakkam [600115]", "Neelankarai [600041]", "Palavakkam [600041]", "Thiruvanmiyur [600041]", "Velachery [600042]", "Pallikaranai [600100]", "Medavakkam [600100]", "Madipakkam [600091]", "Kovilambakkam [600129]", "Madambakkam [600126]", "Sithalapakkam [600126]", "Porur [600116]", "Ramapuram [600089]", "Valasaravakkam [600087]", "Manapakkam [600125]", "Mugalivakkam [600125]", "Maduravoyal [600095]", "Nerkundram [600107]", "Mangadu [600122]", "Sriperumbudur [602105]", "Irungattukottai [602117]", "Anna Nagar [600040]", "Anna Nagar East [600102]", "Anna Nagar Western Extension [600101]", "Mogappair [600037]", "Ambattur [600053]", "Ambattur Industrial Estate [600058]", "Padi [600050]", "Korattur [600050]", "Avadi [600054]", "Alandur [600016]", "St Thomas Mount [600016]", "Meenambakkam [600016]", "Nanganallur [600061]", "Adambakkam [600088]", "Pallavaram [600043]", "Keelkattalai [600117]", "Chromepet [600044]", "Tambaram [600045]", "Tambaram East [600059]", "Selaiyur [600073]", "Chitlapakkam [600064]", "Perungalathur [600063]", "Vandalur [600048]", "Mudichur [600048]", "Guduvanchery [603202]", "Kattankulathur [603203]", "Maraimalai Nagar [603209]", "Mahindra World City [603002]"],
    reviewShuffle: 17,
    h1Span: "with Mentor-Led Live Projects",
};
const C = CHENNAI;
const AI_CHN = C.aiCity;
// Sources, each read on 4 Dec 2026
// Analytics India Magazine, 30 Sep 2026: "more than 400 GCCs", "over 2.1 lakh professionals" in Chennai
const AIM_GCC_CHN = "https://analyticsindiamag.com/gcc/chennais-gcc-boom-is-getting-bigger-but-is-there-room-for-smaller-occupiers";
// Naukri: 72 Chennai listings for the keyword (Accenture 9, Wipro 4, Infosys 2, HCLTech 2 in the filters)
const NAUKRI_CHN = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Analytics India Magazine, 23 Oct 2026: LTM BlueVerse Industrial AI Lab in Chennai
const AIM_LTM = "https://analyticsindiamag.com/ai-news/ltm-launches-blueverse-industrial-ai-lab-in-chennai";
// BW People, 30 Nov 2026: FedEx Data & AI GCC office in Chennai
const BW_FEDEX = "https://www.bwpeople.in/article/fedex-opens-new-data-ai-gcc-office-in-chennai-635856";
/* ---------- sections ---------- */
/** admission steps (the brochure's: eligibility test, profile screening, admission) and weekly hours, worded for Chennai */
const join = [
    { k: "h2", t: "How to Join the FDE Course in Chennai" },
    {
        k: "ol",
        items: [
            [k("Start with a demo session:"), " watch a live class, then go over fees, EMI plans and batch timings with a counsellor, on a call or in person at Nungambakkam."],
            [k("Eligibility test:"), " a brief readiness test, so you know you can keep pace with the course."],
            [k("Profile screening:"), " we read through your experience and your career aims. Scholarship decisions, capped at 25%, come out of this review too."],
            [k("Admission and payment:"), ` lock in a weekday or weekend slot. Pay ${FEE} in full, or use no-cost EMI from ${MONTHLY}/month.`],
        ],
    },
    {
        k: "p",
        r: [
            "Time needed: weekday learners put in close to 10 live hours, 8:00-10:30 PM IST from Monday to Thursday; the weekend group puts in close to 8 across Saturday-Sunday mornings (8:00 AM until 12:00 PM IST). Set aside extra hours for project work.",
        ],
    },
];
const about = [
    { k: "h2", t: "How Learnbay's Forward Deployed Engineer Course in Chennai Works" },
    {
        k: "p",
        r: [
            "Learnbay's ",
            k("Forward Deployed Engineer course in Chennai"),
            " runs for 12 months, entirely live online, and is designed around people with a full-time IT job. Its content mirrors Learnbay's AI ",
            link("Forward Deployed Engineer curriculum", FDE_PROGRAM),
            ". As an AI forward deployed engineer course in Chennai, what it trains is the step most enterprise AI pilots never take: leaving the demo behind and running inside a client's operations every day. Three deliverables serve as your evidence:",
        ],
    },
    {
        k: "cards",
        items: [
            { icon: "rocket", title: "Deployed for a client", body: "Your system, tested and live in a client environment, complete with its handover pack." },
            { icon: "file", title: "Proposal with a price tag", body: "Written once you have run a live discovery session in front of a stakeholder panel." },
            { icon: "zap", title: "Demo in two days", body: "Day one brings the brief. By day two, a review panel is watching your demo work." },
        ],
    },
    {
        k: "p",
        r: [
            k("In numbers:"),
            ` 12 months. 400+ live hours, roughly 10 a week for weekday learners and 8 for weekend learners. Four terms holding 12 modules, closed by a Demo Day capstone. ${FEE}, or no-cost EMI from ${MONTHLY}/month. Certified by IIT Patna, IBM and Microsoft. Teaching is online and live; optional classroom labs and counselling visits happen at our Haddows Road centre in Nungambakkam.`,
        ],
    },
    {
        k: "note",
        r: [
            k("Chennai's moment:"),
            " over 2.1 lakh professionals now work across the more than 400 global capability centres that Analytics India Magazine counts in Chennai (",
            src("Analytics India Magazine, September 2026", AIM_GCC_CHN),
            "). Nationally, Indeed recorded Forward Deployed Engineer job postings growing nearly 19x over the twelve months from June 2025 (",
            src("Indeed data, reported by Analytics India Magazine", AIM_POSTINGS),
            ").",
        ],
    },
    { k: "h2", t: "From Discovery to Handover: What Does a Forward Deployed Engineer Do?" },
    {
        k: "p",
        r: [
            "Most software engineers never meet the end customer. The FDE does. Where a product engineer writes one feature for thousands of customers, a Forward Deployed Engineer (FDE) owns one AI system for one customer and bends it to fit their data, their compliance rules and the way their people work. Palantir popularised the title; companies putting AI into service now recruit for it under that name.",
        ],
    },
    {
        k: "ul",
        items: [
            [k("Diagnose:"), " shadow the business team, separate the real problem from the stated one, and cost out an AI answer."],
            [k("Integrate:"), " plug retrieval, agents and APIs into systems and data the client already runs."],
            [k("Go live:"), " get through security sign-off, then run it in production with monitoring, inside its budget."],
            [k("Hand over:"), " train the people who will own it, write the runbooks and follow the business numbers afterwards."],
        ],
    },
    { k: "h2", t: "Chennai's FDE Job Market in 2027: Is It a Good Career?" },
    {
        k: "p",
        r: [
            "Look at the listings. On 4 December 2026, a Naukri search returned 72 forward deployed engineer jobs in Chennai, with Accenture, Wipro, Infosys and HCLTech posting the most (",
            src("Naukri", NAUKRI_CHN),
            "). The enterprise AI build-out is landing here too. October 2026 brought LTM's BlueVerse Industrial AI Lab to Chennai (",
            src("Analytics India Magazine", AIM_LTM),
            "); November 2026 brought a FedEx Data and AI capability centre (",
            src("BW People", BW_FEDEX),
            "). Operations like these depend on engineers who can take AI into a client's systems rather than leave it on a laptop.",
        ],
    },
    {
        k: "stats",
        items: [
            { value: "72", label: "Naukri listings for FDE roles in Chennai, 4 Dec 2026" },
            { value: "400+", label: "GCCs counted in Chennai by Analytics India Magazine" },
            { value: "19x", label: "jump in FDE postings nationwide between June 2025 and June 2026, per Indeed" },
        ],
        note: "Figures come from the third parties named above and are not Learnbay outcomes. Job board totals are keyword matches.",
    },
    ...modes(C, "Weekday evenings or weekend mornings: the slot changes, the FDE training in Chennai does not. Mentors, syllabus and projects are the same in both."),
    ...join,
];
const WHY_CARDS_CHN = {
    k: "cards",
    items: [
        { icon: "briefcase", title: "Client skills, drilled", body: "Real briefs to run discovery on, scope, demo and finally hand over." },
        { icon: "rocket", title: "80+ guided projects", body: "On top: AI Co-Lab builds alongside AI startups, and BYOP for an idea of your own." },
        { icon: "layers", title: "Production, not demos", body: "Cloud, Kubernetes, LLMOps and AIOps keep what you build running for real." },
        { icon: "users", title: "A mentor per project", body: "A project mentor assigned to you, and 1:1 doubt sessions on request." },
        { icon: "infinity", title: "3-year Flexi Pass", body: "Unlimited use of the classes and course material, for three full years." },
        { icon: "award", title: "IIT Patna · IBM · Microsoft", body: "A trio of recognised certificates, and an AI Co-Lab one for your project work." },
    ],
};
const WHO_CARDS_CHN = {
    k: "cards",
    items: [
        { icon: "cpu", title: "Backend and full-stack devs", body: "You write services today and want to deliver AI to clients next." },
        { icon: "layers", title: "Architects and sysadmins", body: "Solution architects and sysadmins ready to make AI deployment their next step." },
        { icon: "chat", title: "Client-facing engineers", body: "Support and implementation engineers who already sit across from clients." },
    ],
};
const FIT_CHN = {
    k: "fit",
    yes: ["1+ year in an IT role", "Client meetings energise you as much as coding", "Prototypes are not enough; you want AI deployed", "You would rather show a portfolio than a certificate"],
    no: ["No IT work experience so far", "A 3-month job promise is what you want", "Recorded videos are all you are after"],
};
const why = [
    { k: "h2", t: "What Sets Learnbay's FDE Training in Chennai Apart?" },
    {
        k: "p",
        r: [
            "Hiring managers for FDE roles ask one question above the rest: what have you shipped? Learnbay's ",
            k("FDE training in Chennai"),
            " answers it by closing every module on a project and giving the last stretch over to client work: discovery first, then prototype, pilot and handover.",
        ],
    },
    {
        k: "p",
        r: [
            "To check that against the alternatives, we put ",
            link("the Chennai FDE programs we reviewed", C.blog),
            " side by side, reading each published syllabus module by module, from institutes in Velachery and Arumbakkam to the IITM Pravartak program. Seven areas come up again and again in FDE interviews: AI system design, client discovery to handover, deployment and monitoring, RAG, security, fine-tuning and MCP-based agents. Learnbay's syllabus was the only one to give all seven a full module.",
        ],
    },
    WHY_CARDS_CHN,
    { k: "h3", t: "Which Chennai Professionals Is This FDE Course Built For?" },
    WHO_CARDS_CHN,
    {
        k: "p",
        r: ["Prefer a wider software career with GenAI built in? The ", link("SDE Master Program in GenAI and Agentic AI", "/artificial-intelligence/sde-master-program-genai-agentic-ai"), " is the closer match."],
    },
    { k: "h3", t: "Quick Fit Check: Should You Apply?" },
    FIT_CHN,
    { k: "p", r: ["No IT background yet? Learnbay's ", link("AI Course in Chennai", AI_CHN), " or the no-code ", link("Applied AI Practitioner Program", "/artificial-intelligence/applied-ai-practitioner-program"), " is the better first step."] },
    { k: "h3", t: "Three Roles Compared: FDE, Solutions Engineer and AI Engineer" },
    ROLES_TABLE,
    {
        k: "p",
        r: [
            "Closer to the AI engineer profile in that table? Look instead at the ",
            link("AI Engineering Master Program", "/ai-engineering-master-program"),
            " and the ",
            link("Generative AI and Machine Learning Program for Tech Professionals", "/datascience/artificial-intelligence-certification-course"),
            ".",
        ],
    },
    { k: "h3", t: "Learnbay Against Other FDE Programs, Point by Point" },
    VS_TABLE,
    { k: "h3", t: "Watch Before You Choose: How the Programs Compare" },
    VIDEO("Learnbay's video ranks eight FDE courses available in India, naming who each one is wrong for."),
    { k: "button", label: "Read More: Chennai FDE Programs, Syllabus by Syllabus", href: C.blog },
];
const placement = [
    ...placementCore(C, "Placement Assistance on the FDE Course in Chennai", [
        "Job support starts mid-course, not at the finish line. With Learnbay's ",
        k("FDE course with placement"),
        " assistance you get:",
    ]),
    { k: "p", r: ["Typical ", k("forward deployed engineer jobs in Chennai"), " open to you after the course:"] },
    ROLES_LIST,
    {
        k: "p",
        r: [
            "Recent Chennai hirers: Naukri's live FDE listings in Chennai (4 December 2026) came from Pearson, TCS, Wipro, Accenture, EPAM, Visteon, Botminds, Blue Machines AI and others (",
            src("Naukri", NAUKRI_CHN),
            "). Learnbay's guide to ",
            link("high-value AI jobs", "/blogs/ai-jobs-in-india"),
            " covers more roles.",
        ],
    },
    { k: "p", r: ["Then measure yourself against ", link("the GenAI skills working practitioners rely on", "/blogs/top-generative-ai-skills-for-genai-practitioners"), "."] },
    ...salary("Which number you see depends on who collected it. Salary platforms built on self-reports show less; staffing firms quote higher for engineers with client deployments on their record:"),
];
/* ---------- FAQ ---------- */
const CITY_FAQ = [
    { q: "What is a forward deployed engineer?", a: "Put simply, the engineer who makes AI work at the client's end. An FDE scopes the client's problem, builds against their real data and systems, deploys the result securely and leaves their team able to run it." },
    { q: "Are forward deployed engineers in demand in Chennai?", a: "Yes. A Naukri search on 4 December 2026 returned 72 forward deployed engineer jobs in Chennai, with Accenture, Wipro, Infosys and HCLTech at the top of the employer filter. Analytics India Magazine (September 2026) also counts more than 400 global capability centres in the city." },
    { q: "What is the forward deployed engineer salary in Chennai?", a: "Chennai pay data is still sparse. Glassdoor's Chennai figure of roughly ₹12.4 LPA rests on only 4 salaries (December 2026). On Naukri, live Chennai listings on 4 December 2026 offered ₹14-16 LPA at 3-5 years of experience (Eazymed) and ₹15-30 LPA at 6-11 years (Wipro). Read all of these as market data, not Learnbay outcomes." },
    { q: "Which companies hire forward deployed engineers in Chennai?", a: "Pearson, TCS, Wipro, Accenture, EPAM, Visteon, Botminds and Blue Machines AI all had live FDE listings in Chennai on 4 December 2026, among others (Naukri). The country's large IT services firms are also assembling FDE teams at scale." },
    { q: "How can I become a forward deployed engineer in Chennai?", a: "You need at least a year of software experience as a base. Layer on GenAI, enterprise RAG, agents, AI security and cloud deployment, and build the client skills (discovery, scoping, handover) through work an interviewer can inspect. The FDE course in Chennai from Learnbay covers that whole path live online across 12 months, with mentor reviews at each step and placement support running in parallel." },
    { q: "How do I choose a forward deployed engineer course in Chennai?", a: "Ask four questions. Are classes live? Does the syllabus teach deployment and security? Is client work, like discovery and handover, graded? Is there placement support? Our Chennai FDE comparison lines up the programs Chennai learners can join, including their fees and syllabi." },
];
const COURSE_FAQ = [
    { q: "What does FDE stand for?", a: "Forward Deployed Engineer: an engineer stationed in a client's environment who builds an AI system there, ships it and hands the working system to the client's team." },
    { q: "Are the FDE classes in Chennai live or recorded?", a: "All live. Mentors teach every session online, so it makes no difference whether you log in from Tambaram or Anna Nagar. Miss one, and you can retake that topic in a later live batch under the 3-year Flexi Pass." },
    { q: "How many hours a week does the course take?", a: "Roughly 10 hours a week on the weekday batch, which is 2.5 hours each evening from Monday to Thursday. Roughly 8 on the weekend batch: 4 hours on each of Saturday and Sunday morning. Project time is extra." },
    { q: "How do I join the course in Chennai?", a: `Attend a demo session, clear a short eligibility test, then pass a profile screening. After admission, pick weekday or weekend and pay ${FEE}, or from ${MONTHLY}/month with no-cost EMI.` },
    { q: "What does the course cover?", a: "It opens with software engineering, then full-stack engineering and testing. Next come generative AI and LLMs, enterprise RAG and agentic AI, followed by cloud deployment (LLMOps and AIOps), AI system design, security and disaster recovery, and finally client solution engineering. You then add a specialisation: Software & SaaS, Data & Analytics, or Cloud & Enterprise. The Python bridge and the DSA track are both optional extras." },
    { q: "How long is the course?", a: "12 months. Over that year you sit 400+ live hours, all led by mentors. Weekday batches run 8:00-10:30 PM IST from Monday to Thursday; weekend batches run on Saturdays and Sundays from 8:00 AM until noon (12:00 PM IST)." },
    { q: "Who can join the course in Chennai?", a: "Any IT professional who has a year's experience or more and codes hands-on. Typical learners include DevOps and cloud specialists, ML and data engineers, software engineers, backend or full-stack developers, and people in solutions or platform engineering roles. You take a short eligibility test, then go through a profile screening." },
    { q: "Can freshers become forward deployed engineers?", a: "Not on this course. You need a year or more in IT first, because the role expects you to work on real systems already. Freshers normally get an IT job and a foundation course in programming or AI under their belt first." },
    { q: "Do I need coding experience for the course?", a: "Yes. You should already code hands-on in Node.js, Java or Python and have built things like cloud systems, databases or APIs. Prior AI or ML is not required. Is Go, C#, JavaScript or Java your main language? A 4-week optional Python bridge gets you ready to write production Python." },
    { q: "Is the course in Chennai online or offline?", a: `Online, taught live. Lectures, project reviews and mentor time all take place online, so there is no commute across Chennai. The ${C.centre.area} centre adds optional classroom labs for face-to-face project sessions with mentors, and counselling visits if you want to discuss the syllabus and fees in person before enrolling.` },
    { q: "Are there weekend FDE classes in Chennai?", a: "Yes. Weekend learners meet live online on Saturdays and Sundays, 8:00 AM until 12:00 PM IST, which fits around a full-time job." },
    { q: "How many seats are there in each batch?", a: "25. Batches stay that small so each learner gets real time with the mentors." },
    { q: "What is the difference between a forward deployed engineer and a solutions engineer?", a: "The solutions engineer's main tool is the demo, used to persuade a buyer that a product suits them. An FDE builds instead: a working system, placed in the client's own environment, deployed and then handed over." },
    { q: "Which certifications will I get after the course?", a: "You collect four. IIT Patna's certification, run with Vishlesan I-Hub Foundation; the IBM Generative AI Certification, awarded at course completion; Azure AI Fundamentals from Microsoft; and a certificate from AI Co-Lab covering the industry projects you complete with partner AI startups." },
    { q: "What if I miss a few classes?", a: "Nothing is lost. With the 3-year Flexi Pass, classes and material remain open to you without limit, so a later batch can fill the gap." },
    { q: "Where is Learnbay's centre in Chennai?", a: `${C.centre.address}. ${C.centre.reach} All teaching is live online; the centre hosts the optional classroom labs and counselling visits, so please book a slot first.` },
];
const FEES_FAQ = [
    { q: "What is the FDE course fee in Chennai?", a: `${FEE} covers the whole Forward Deployed AI Engineer Program at Learnbay. Monthly EMIs start at ${MONTHLY}, and a profile review can cut the fee by up to 25% through a scholarship.` },
    { q: "Can I pay the FDE course fee in EMI?", a: `Yes, with no-cost EMI spread over 6, 9 or 12 months, from ${MONTHLY} a month.` },
    { q: "Is there a scholarship for the course?", a: "There is: up to 25% off, awarded after a review of your profile." },
    { q: "What is the 3-year Flexi Pass?", a: "A three-year pass to live classes and learning material, with no cap on use. Go at your own speed and repeat topics whenever the AI stack shifts." },
    { q: "What is the refund policy?", a: "Learnbay's published refund and cancellation policy covers it; see learnbay.co/refund-cancellation-policy." },
];
const PLACEMENT_FAQ = [
    { q: "Does the FDE course in Chennai come with placement assistance?", a: "Yes. You get 5+ mock interviews, an ATS-ready resume made in the AI Resume Lab, unlimited referrals across 350+ hiring partners and 3 years of Career Desk help. No course can guarantee a job." },
    { q: "What is the forward deployed engineer salary in India?", a: "There are three published reference points: Glassdoor's average base of about ₹12 LPA (range ₹9-16 LPA, 28 salaries, January 2026), and TeamLease Digital's bands: ₹18-25 LPA at entry level and, for senior FDEs, up to ₹85 LPA or more. None of these are Learnbay outcomes; they describe the market." },
    { q: "How many mock interviews will I get?", a: "5+, each with an industry expert and each followed by feedback. The rounds: technical, system design and client simulation." },
    { q: "What salary hike do Learnbay alumni report?", a: "129% is the average salary hike Learnbay alumni report. The figure is self-reported and indicative, and a past record is no guarantee." },
    { q: "How do job referrals work?", a: "Your profile is sent straight to employers. Referrals have no cap. Each is matched to your skills and domain, they are spread across 350+ hiring partners, and some go to roles never advertised on job boards." },
];
const PROJECTS_FAQ = [
    { q: "How are FDE projects done in Chennai?", a: "Live online. A dedicated project mentor checks every milestone, and every project starts with what a client needs and finishes on something you can present." },
    { q: "What will I build in the course?", a: "80+ guided projects over four terms, 8 of them capstone and client-scenario projects. Among them: a voice AI agent working in real time on customer support, and a bank's permission-aware knowledge copilot. Last comes the capstone, which you defend at Demo Day. Total: 350+ project hours, plus hands-on labs inside every module." },
    { q: "Can I choose my capstone project?", a: "You do. Choose one of 5 industry briefs: healthcare, insurance, manufacturing, energy and utilities, or public sector. AI startup projects through AI Co-Lab and bring-your-own projects (BYOP) are options too." },
    { q: "What is AI Co-Lab?", a: "It is Learnbay's open learning platform for live FDE and agentic AI project work, where learners team up with AI startups to solve real business problems." },
];
const FAQ = [
    { id: "course", label: "Course", items: [...CITY_FAQ, ...COURSE_FAQ] },
    { id: "fees", label: "Fees & Scholarship", items: FEES_FAQ },
    { id: "placement", label: "Placement", items: PLACEMENT_FAQ },
    { id: "projects", label: "Projects & Specialisations", items: PROJECTS_FAQ },
];
export function applyFdeChennai(d) {
    const page = buildFdeCity(d, C, {
        hero: {
            eyebrow: "Chennai FDE Program · Live Online Batches",
            lede: [
                k("FDE training in Chennai"),
                ", live online, for people already working in IT. Over this forward deployed engineer course you learn to carry AI beyond the demo into a client's production systems. Along the way come 80+ guided projects, certificates from three names (IIT Patna, IBM, Microsoft) and help with placement.",
            ],
        },
        sections: {
            about,
            why,
            specialisation: specialisation(C, [
                "Everyone completes the shared core before branching off. Which elective? Your mentor helps you decide, based on the clients you hope to serve after your ",
                k("forward deployed engineer training in Chennai"),
                ".",
            ]),
            certification: certification("Forward Deployed Engineer Certification in Chennai from IIT Patna, IBM and Microsoft"),
            syllabus: syllabus(C, "What the FDE Course in Chennai Teaches: 2027 Syllabus", "Twelve modules spread over 4 terms make up the FDE course in Chennai, one of them an optional Python bridge. Include the optional DSA track and the closing capstone at Demo Day, and you are looking at 400+ hours of live teaching. Opening a module shows a summary and its chapter names, plus a link to all of its topics on the main course page."),
            tools: tools("tools and frameworks on the FDE syllabus: Python and APIs at one end, agents deployed to Kubernetes and to client clouds at the other."),
            placement,
            projects: projects("Hands-On FDE Training Projects in Chennai", "Interviewers ask to see what you deployed, not a notebook. So every project here is drawn from the FDE program itself: 80+ guided projects, including 8 capstone and client-scenario projects (the capstone is chosen from 5 industries), with 350+ hours of project work per learner. Each opens on a client need and ends with something demo-ready.", { ids: FDE_CITY_PROJECTS.chennai, note: FDE_CITY_PROJECT_NOTE.chennai }),
            centre: centre(C, "Optional Classroom Labs and Counselling at Our Nungambakkam Centre, Chennai", [
                "The FDE course is taught live online, and the centre adds two things you can choose. Optional classroom labs let you work on projects face to face with mentors. And if you prefer to sit across from someone before deciding, our ",
                k("Haddows Road centre in Nungambakkam"),
                " lets you go through the syllabus, fees and EMI with a counsellor and choose a batch that fits your week.",
            ]),
            guides: guides(C, "Still on the fence, or sketching out a move into forward deployed engineering from where you are now? These Learnbay reads help with course choice, career moves and the skills that get tested.", [
                { label: "Data Science Course in Chennai", href: "/datascience/chennai/data-science-course-training-in-chennai" },
                { label: "Machine Learning Course in Chennai", href: "/datascience/chennai/machine-learning-course-training-in-chennai" },
                { label: "Full Stack Developer Course in Chennai", href: "/fullstack/chennai/full-stack-software-developer-course-in-chennai" },
            ]),
        },
        faq: FAQ,
        courseDescription: "Chennai's live online route into forward deployed engineering: a project-based program for working IT professionals spanning GenAI and enterprise RAG through agentic AI and LLMOps to client solution engineering, so you can scope, build and run AI in client systems. Learners earn IIT Patna, IBM and Microsoft certificates and get placement assistance.",
        related: [
            { label: "The Complete FDE Program", href: FDE_PROGRAM },
            { label: "Learnbay AI Course in Chennai", href: AI_CHN },
            { label: "Chennai FDE Programs Side by Side", href: C.blog },
            { label: "Learner Project Showcase", href: "https://student-projects.lbayms.in/", external: true },
            { label: "AI Co-Lab: Build With Startups", href: CO_LAB },
        ],
        closing: {
            title: "Undecided? Spend 10 minutes finding your AI skill gap.",
            body: "See how your current skills line up against the forward deployed engineer role in a 10-minute online test. Would you rather talk it through? Message us on WhatsApp, call, or come by Nungambakkam.",
            related: ["Comparing providers first? See ", link("our Chennai FDE course comparison", C.blog), ". Thinking of a broader AI path? Try Learnbay's ", link("AI Course in Chennai", AI_CHN), "."],
        },
        moduleBodies: FDE_CITY_MODULE_BODIES.chennai,
        areasLede: "Chennai learners log in to our live FDE classes from Sholinganallur to Ambattur, and the Nungambakkam centre adds optional classroom labs and counselling visits in person.",
    });
    // this page's own wording, project briefs, list order and reviews (client, 7 Dec 2026: 70%+ unique)
    return applyFdePack(page, { pack: PACK, local: LOCAL, seed: C.reviewShuffle, baseProjects: FDE_PROJECTS, reviews: FDE_REVIEWS.chennai, programHref: FDE_MAIN,
        // this city's own questions; the rest are answered once on the India page (client, 9 Dec 2026)
        cityFaq: {
            label: "FDE Course in Chennai",
            sub: "Local answers for Chennai: the centre, classroom labs, fees and the FDE job market",
            keep: [
                "Are forward deployed engineers in demand in Chennai?",
                "What is the forward deployed engineer salary in Chennai?",
                "Which companies hire forward deployed engineers in Chennai?",
                "How do I choose a forward deployed engineer course in Chennai?",
                "Is the course in Chennai online or offline?",
                "Where is Learnbay's centre in Chennai?",
                "What is the FDE course fee in Chennai?",
            ],
        },
    });
}
