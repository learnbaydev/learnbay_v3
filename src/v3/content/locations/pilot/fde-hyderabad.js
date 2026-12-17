import { AIM_POSTINGS, CO_LAB, FDE_PROGRAM, FEE, MONTHLY, ROLES_LIST, ROLES_TABLE, VIDEO, VS_TABLE, buildFdeCity, centre, certification, guides, k, link, modes, placementCore, projects, salary, specialisation, src, syllabus, tools, } from "./fde-city-kit";
import { FDE_CENTRES, FDE_LABS } from "./fde-centres";
import { FDE_CITY_MODULE_BODIES, FDE_CITY_PROJECTS, FDE_CITY_PROJECT_NOTE } from "./fde-city-syllabus";
import { FDE_PROJECTS } from "./bangalore-fde";
import { FDE_PROGRAM as FDE_MAIN } from "./fde-city-kit";
import { applyFdePack } from "./fde-pack/apply";
import { PACK } from "./fde-pack/hyderabad";
import { FDE_REVIEWS } from "./fde-pack/reviews";
import { LOCAL } from "./fde-local/hyderabad";
import { ASSET } from "@/v3/lib/asset";
const OWN = (p) => (/^https?:/.test(ASSET) ? `${ASSET}${p}` : `https://www.learnbay.co${ASSET}${p}`);

/**
 * The Hyderabad FDE city page (client, 4 Dec 2026): /artificial-intelligence/forward-deployed-engineer-course-in-hyderabad.
 * Optional classroom labs added on 8 Dec 2026 (client), replacing the 4 Dec "counselling only" rule. Earlier:
 * live online only; the KPHB centre is for counselling visits (client, 4 Dec 2026: "KPHB, NSL Centrum Mall", the
 * address of Learnbay's only Hyderabad Google listing, 4.4 from 37 reviews; it replaces the contact page's HITEC City
 * plus code, which has no listing). Built on the live Hyderabad AI page's data. Shared parts: fde-city-kit.ts.
 *
 * Every market figure was read at its source on 4 Dec 2026 (research/hyderabad.md).
 * Keywords: forward deployed engineer course in Hyderabad, FDE course in Hyderabad, FDE training in Hyderabad,
 * forward deployed engineer training in Hyderabad, FDE course fees in Hyderabad, forward deployed engineer jobs in
 * Hyderabad. Cannibalisation: the Hyderabad FDE blog owns "best FDE courses in Hyderabad"; the Hyderabad AI page
 * owns "AI course in Hyderabad".
 *
 * Copy (4 Dec 2026): written for this page alone, so it does not repeat the other FDE city pages. The join steps,
 * why / who / fit cards and core FAQs are local rewrites of the kit's blocks: same facts and shapes, own wording.
 */

export const HYDERABAD = {
    city: "Hyderabad",
    locality: "Hyderabad",
    region: "Telangana",
    slug: "forward-deployed-engineer-course-in-hyderabad",
    blog: "/blogs/best-forward-deployed-engineer-courses-in-hyderabad",
    aiCity: "/datascience/hyderabad/artificial-intelligence-ai-course-training-hyderabad",
    centre: FDE_CENTRES.hyderabad,
    lab: FDE_LABS.hyderabad,
    title: "Forward Deployed Engineer Course in Hyderabad | Learnbay",
    description: "Live online FDE course in Hyderabad for IT professionals: 12 months, 400+ hours, IIT Patna, IBM and Microsoft certificates. See fees, syllabus, placement.",
    ogDescription: "Hyderabad IT professionals: train live online to put AI into client production systems. Certificates from IIT Patna, IBM and Microsoft; placement support included.",
    ogImage: OWN("/images/blog/fde-course-hyderabad-og.webp"),
    keywords: [
        "forward deployed engineer course in Hyderabad",
        "FDE course in Hyderabad",
        "FDE training in Hyderabad",
        "forward deployed engineer training in Hyderabad",
        "forward deployed AI engineer course in Hyderabad",
        "forward deployed engineer course with placement",
        "FDE course fees in Hyderabad",
        "forward deployed engineer certification",
        "forward deployed engineer jobs in Hyderabad",
        "forward deployed engineer salary in Hyderabad",
    ],
    updated: "2026-12-04",
    // 86 localities, each PIN checked against India Post post-office data (4 Dec 2026)
    areas: ["Madhapur [500081]", "Cyberabad [500081]", "Gachibowli [500032]", "Kondapur [500084]", "Kothaguda [500084]", "Nanakramguda [500008]", "Kokapet [500075]", "Narsingi [500075]", "Gandipet [500075]", "Manikonda [500089]", "Lingampally [500019]", "Miyapur [500049]", "Chandanagar [500050]", "Tellapur [502032]", "Ameenpur [502032]", "Ramachandrapuram [502032]", "Patancheru [502319]", "Kollur [502300]", "Kukatpally [500072]", "Vivekananda Nagar Colony [500072]", "KPHB Colony [500085]", "JNTU Kukatpally [500085]", "Nizampet [500090]", "Bachupally [500090]", "Pragathi Nagar [500090]", "Moosapet [500018]", "Erragadda [500018]", "Sanathnagar [500018]", "Bharat Nagar [500018]", "Fathenagar [500018]", "Balanagar [500037]", "Jeedimetla [500055]", "Gajularamaram [500055]", "Suchitra Junction [500067]", "Kompally [500100]", "Medchal [501401]", "Begumpet [500016]", "Prakash Nagar [500016]", "S R Nagar [500038]", "Vengal Rao Nagar [500038]", "Yousufguda [500045]", "Jubilee Hills [500033]", "Banjara Hills [500034]", "Film Nagar [500096]", "Srinagar Colony [500073]", "Somajiguda [500082]", "Khairatabad [500004]", "Himayatnagar [500029]", "Narayanguda [500029]", "Tolichowki [500008]", "Golconda [500008]", "Attapur [500048]", "Rajendranagar [500030]", "Musheerabad [500020]", "Vidyanagar [500044]", "Amberpet [500013]", "Barkatpura [500027]", "Secunderabad [500003]", "Trimulgherry [500015]", "Bowenpally [500011]", "Alwal [500010]", "Bolarum [500010]", "Hakimpet [500014]", "Malkajgiri [500047]", "Neredmet [500056]", "Sainikpuri [500094]", "ECIL [500062]", "Dr A S Rao Nagar [500062]", "Kushaiguda [500062]", "Tarnaka [500007]", "Lallaguda [500017]", "Shamirpet [500101]", "Uppal [500039]", "Boduppal [500092]", "Nacharam [500076]", "Mallapur [500076]", "Dilsukhnagar [500060]", "Chaitanyapuri [500060]", "L B Nagar [500074]", "Vanasthalipuram [500070]", "Saroornagar [500035]", "Malakpet [500036]", "Hayathnagar [501505]", "Ghatkesar [501301]", "Adibatla [501510]", "Shamshabad [501218]"],
    reviewShuffle: 13,
    h1Span: "with Live Classes and Placement Support",
};

const C = HYDERABAD;
const AI_HYD = C.aiCity;

// Sources, each read on 4 Dec 2026
// FICCI-Anarock report via People Matters (PTI), 14 Sep 2026: ~515 GCCs as of March 2026, 3 lakh+ employed, ~20% of India's GCCs
const GCC_HYD = "https://www.peoplematters.in/article/business/hyderabad-houses-515-global-capability-centres-to-add-50-70-in-next-1-year-ficci-anarock-report-52066";
// Analytics India Magazine, 4 Nov 2026, citing FDE Academy's talent study: Hyderabad 14%, second after Bengaluru 34%
const AIM_TALENT = "https://analyticsindiamag.com/ai-news/bengaluru-accounts-for-34-of-indias-fde-talent-report";
// Naukri: 151 Hyderabad listings for the keyword
const NAUKRI_HYD = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Johnson & Johnson, two Manager FDE roles in Hyderabad posted 20 Nov 2026 (R-112263, R-112265)
const JNJ_FDE = "https://www.careers.jnj.com/en/jobs/r-112263/manager-forward-deployed-engineer-data-intelligence/";
// The Hans India, 30 Nov 2026: FDE Summit at IIT Hyderabad on 28 Nov 2026, 170+ attendees
const HANS_SUMMIT = "https://www.thehansindia.com/hans/young-hans/iit-hyderabad-focuses-on-practical-ai-skills-through-fde-summit-practitioner-programme-1147280";

/* ---------- local blocks (this page's own wording of the kit's join, why, who and fit blocks) ---------- */

/** admission steps (brochure: eligibility test, profile screening, admission) and weekly hours */
const JOIN = [
    { k: "h2", t: "How to Join the FDE Course in Hyderabad" },
    {
        k: "ol",
        items: [
            [k("Book a demo session:"), " watch a live class in progress, then sort out fees, EMI and batch timing with a counsellor, either online or in person at KPHB."],
            [k("Take the eligibility test:"), " a few short questions that show whether you are ready to start."],
            [k("Profile screening:"), " the team reads through your work history and career goals. The same review settles any scholarship, up to 25%."],
            [k("Admission:"), ` lock in a weekday or weekend batch, then settle ${FEE} in one go or pay from ${MONTHLY}/month on no-cost EMI.`],
        ],
    },
    {
        k: "p",
        r: [
            "Weekly load: the weekday batch is about 10 live hours (Monday to Thursday, 8:00 to 10:30 PM IST) and the weekend batch is about 8 (Saturday and Sunday, 8:00 AM to 12:00 PM IST). Project work sits outside those hours.",
        ],
    },
];

const WHY_CARDS_HYD = {
    k: "cards",
    items: [
        { icon: "briefcase", title: "Client-facing practice", body: "Discovery, scoping, demos and handover, rehearsed against genuine client briefs." },
        { icon: "rocket", title: "80+ guided projects", body: "Your own BYOP build and startup work through AI Co-Lab come on top." },
        { icon: "layers", title: "Production, not slides", body: "Cloud, Kubernetes, LLMOps and AIOps, taught until your builds stay up in production." },
        { icon: "users", title: "A mentor of your own", body: "One dedicated project mentor, and 1:1 doubt sessions on request." },
        { icon: "infinity", title: "3-year Flexi Pass", body: "Classes and study material stay unlocked, without limits, for three full years." },
        { icon: "award", title: "IIT Patna, IBM, Microsoft", body: "Three certificates that hiring teams recognise, plus one AI Co-Lab project certificate." },
    ],
};

const WHO_CARDS_HYD = {
    k: "cards",
    items: [
        { icon: "cpu", title: "Software developers", body: "Backend or full-stack engineers who want the AI they build put to use by real clients." },
        { icon: "layers", title: "Architects and admins", body: "For solution architects and system admins whose next step is AI deployment." },
        { icon: "chat", title: "Support engineers", body: "Support and implementation staff whose day already involves clients." },
    ],
};

const FIT_HYD = {
    k: "fit",
    yes: ["1+ year in an IT role behind you", "As happy in a client meeting as in a code review", "Keen to see AI live in production, past the prototype", "After proof of work, not just a certificate"],
    no: ["No IT work experience so far", "Looking for a 3-month job promise", "Only interested in recorded videos"],
};

/* ---------- sections ---------- */

const about = [
    { k: "h2", t: "Forward Deployed Engineer Course in Hyderabad: What You Get" },
    {
        k: "p",
        r: [
            "Learnbay's ",
            k("Forward Deployed Engineer course in Hyderabad"),
            " is a 12-month live online course for people already employed in IT, and it follows the syllabus of ",
            link("Learnbay's FDE course", FDE_PROGRAM),
            ". As an AI forward deployed engineer course in Hyderabad, it puts most of its effort into the hardest stretch of an AI engagement: taking something that works on a laptop and making it run, and stay running, on a client's own systems. Three outputs go into your portfolio:",
        ],
    },
    {
        k: "cards",
        items: [
            { icon: "rocket", title: "Live client deployment", body: "Built, tested and running inside a client system, with a handover pack attached." },
            { icon: "file", title: "Costed proposal", body: "Your scope and price, worked out in live discovery with a stakeholder panel." },
            { icon: "zap", title: "48-hour build", body: "Brief issued on day one, working demo in front of reviewers on day two." },
        ],
    },
    {
        k: "p",
        r: [
            k("In short:"),
            ` the course runs 12 months with 400+ hours of live sessions, which works out near 10 hours weekly on weekdays or 8 on weekends. Content is 12 modules in 4 terms and a Demo Day capstone. Fees are ${FEE}, or from ${MONTHLY}/month on no-cost EMI, and you earn IIT Patna, IBM and Microsoft certificates. Classes run live online, with optional classroom labs at our HITEC City lab; the KPHB centre in Kukatpally is where counselling visits happen.`,
        ],
    },
    {
        k: "note",
        r: [
            k("Hyderabad context:"),
            " the city is home to roughly 515 global capability centres, close to 20% of all GCCs in India, with a combined workforce above 3 lakh (",
            src("People Matters, citing FICCI-Anarock, Sep 2026", GCC_HYD),
            "). Demand is climbing nationally too: FDE job postings in India went up almost 19x between June 2025 and June 2026 (",
            src("Analytics India Magazine, citing Indeed", AIM_POSTINGS),
            ").",
        ],
    },
    { k: "h2", t: "What Does a Forward Deployed Engineer Do on a Typical Day?" },
    {
        k: "p",
        r: [
            "Most engineers build for every customer at once. A Forward Deployed Engineer (FDE) is assigned to one: they take an existing AI product into that client's world, with its own data, security sign-offs and people, and stay until it works. Palantir brought the title into wide use, and AI companies now post FDE roles under that exact name.",
        ],
    },
    {
        k: "ul",
        items: [
            [k("Discovery:"), " sit down with business owners, find out what is really broken and price an AI answer to it."],
            [k("Integration:"), " hook retrieval pipelines, agents and APIs into the client's existing data and software."],
            [k("Production:"), " pass the security review and keep the system live, watched and within budget."],
            [k("Handover:"), " train the people who will own it, leave runbooks and track whether the business result arrives."],
        ],
    },
    { k: "h2", t: "Is FDE a Strong Career Choice in Hyderabad for 2027?" },
    {
        k: "p",
        r: [
            "On the evidence so far, yes. Hyderabad accounts for 14% of India's FDE talent according to an FDE Academy study, with only Bengaluru ahead (",
            src("Analytics India Magazine on the FDE Academy study, Nov 2026", AIM_TALENT),
            "), and Naukri showed 151 forward deployed engineer listings for the city on 4 December 2026 (",
            src("Naukri", NAUKRI_HYD),
            "). Pay starts high too: by Glassdoor's data, Hyderabad FDEs who have one to three years' experience earn ₹22-26 lakh in total pay (",
            src("Analytics India Magazine, Oct 2026", AIM_POSTINGS),
            "). The city now has its own FDE gatherings as well; IIT Hyderabad's FDE Summit on 28 November 2026 brought together 170+ practitioners and engineers (",
            src("The Hans India", HANS_SUMMIT),
            ").",
        ],
    },
    {
        k: "stats",
        items: [
            { value: "151", label: "FDE listings on Naukri for Hyderabad, as of 4 Dec 2026" },
            { value: "₹22-26 LPA", label: "Hyderabad total pay at 1-3 years' experience, from individual submissions via AIM" },
            { value: "515", label: "global capability centres in the city, per FICCI-Anarock" },
        ],
        note: "Figures belong to the sources linked above; none of them is a Learnbay outcome. Job board numbers reflect keyword matches.",
    },
    ...modes(C, "Weekday or weekend, the FDE training in Hyderabad stays the same course: one syllabus, one mentor pool, one project list. Pick the hours that suit your job."),
    ...JOIN,
];

const why = [
    { k: "h2", t: "Why Learnbay for FDE Training in Hyderabad?" },
    {
        k: "p",
        r: [
            "FDE interviewers want to hear about systems you took live. So each module of Learnbay's ",
            k("forward deployed engineer training in Hyderabad"),
            " finishes in a project, and the course ends on a full client cycle: discovery first, then prototype, pilot and handover.",
        ],
    },
    {
        k: "p",
        r: [
            "Before writing this page we read the syllabi published by ",
            link("FDE courses Hyderabad learners are choosing between", C.blog),
            ", covering Ameerpet and Kukatpally institutes as well as IIT Hyderabad's practitioner program. The longest of them takes 6 months. Ours takes 12, with 400+ live hours, and no other gives a full module to all seven topics FDE interviewers ask about: RAG, agents with MCP, fine-tuning, deployment and monitoring, security, AI system design, and the client journey from discovery to handover.",
        ],
    },
    WHY_CARDS_HYD,
    { k: "h3", t: "Who Should Take This FDE Course in Hyderabad?" },
    WHO_CARDS_HYD,
    {
        k: "p",
        r: ["Leaning toward general software development with a GenAI layer? The ", link("SDE Master Program in GenAI and Agentic AI", "/artificial-intelligence/sde-master-program-genai-agentic-ai"), " is the closer match."],
    },
    { k: "h3", t: "Is This Program Right for You?" },
    FIT_HYD,
    { k: "p", r: ["Not in IT yet? Start instead with ", link("Learnbay's AI course in Hyderabad", AI_HYD), " or the ", link("Applied AI Practitioner Program", "/artificial-intelligence/applied-ai-practitioner-program"), ", which needs no coding."] },
    { k: "h3", t: "FDE, Solutions Engineer or AI Engineer: Where the Roles Split" },
    ROLES_TABLE,
    {
        k: "p",
        r: [
            "Does the AI engineer column describe you better? Look at the ",
            link("AI Engineering Master Program", "/ai-engineering-master-program"),
            " and the ",
            link("Generative AI and Machine Learning Program for Tech Professionals", "/datascience/artificial-intelligence-certification-course"),
            ".",
        ],
    },
    { k: "h3", t: "How Learnbay Compares with Other FDE Programs" },
    VS_TABLE,
    { k: "h3", t: "Video: How We Rank the Options Before You Enrol" },
    VIDEO("Eight FDE courses from across India, reviewed by Learnbay, with a clear note on who each one is wrong for."),
    { k: "button", label: "Compare FDE Courses in Hyderabad", href: C.blog },
];

const placement = [
    ...placementCore(C, "FDE Course in Hyderabad with Placement Assistance", [
        "Support starts during the course rather than after it. With Learnbay's ",
        k("FDE course with placement"),
        " assistance you get:",
    ]),
    { k: "p", r: ["Finish the program and these are the ", k("forward deployed engineer jobs in Hyderabad"), " to apply for:"] },
    ROLES_LIST,
    {
        k: "p",
        r: [
            "Two Manager, Forward Deployed Engineer jobs in Hyderabad went up on Johnson & Johnson's careers site on 20 November 2026 (",
            src("Johnson & Johnson careers", JNJ_FDE),
            "), and on 4 December 2026 Naukri carried live FDE openings from TCS, Wipro and EPAM that accept Hyderabad applicants (",
            src("Naukri", NAUKRI_HYD),
            "). There are more roles in ",
            link("Learnbay's list of high-value AI jobs in India", "/blogs/ai-jobs-in-india"),
            ".",
        ],
    },
    { k: "p", r: ["It helps to review ", link("which generative AI skills practitioners need", "/blogs/top-generative-ai-skills-for-genai-practitioners"), " before sending applications."] },
    ...salary("The figure depends on the source. Salaries people report themselves on platforms run lower, and staffing firms put higher numbers on engineers who have done client deployments:"),
];

/* ---------- FAQ ---------- */

const CITY_FAQ = [
    { q: "What is a forward deployed engineer?", a: "Put simply, an engineer who teams up with a client so that an AI system functions in the client's actual environment. That covers scoping the problem, building against the client's systems and data, deploying with security in mind and handing the result to the client's team." },
    { q: "Are forward deployed engineers in demand in Hyderabad?", a: "Yes. Hyderabad holds 14% of India's FDE talent pool and trails only Bengaluru, per an FDE Academy study covered by Analytics India Magazine (November 2026). Naukri carried 151 forward deployed engineer listings for the city on 4 December 2026, and FICCI-Anarock counted about 515 global capability centres there (September 2026)." },
    { q: "What is the forward deployed engineer salary in Hyderabad?", a: "Glassdoor data cited by Analytics India Magazine (October 2026) puts total annual pay for Hyderabad FDEs who have one to three years' experience at ₹22-26 lakh. Across India, Glassdoor's average base is near ₹12 LPA. Neither number is a Learnbay outcome; both describe the market." },
    { q: "Which companies hire forward deployed engineers in Hyderabad?", a: "Johnson & Johnson listed two Manager, Forward Deployed Engineer jobs in Hyderabad on 20 November 2026. Naukri's live results on 4 December 2026 included FDE roles at TCS, Wipro and EPAM that were open to Hyderabad. The big Indian IT services firms are also building FDE teams in large numbers." },
    { q: "How can I become a forward deployed engineer in Hyderabad?", a: "Use 1+ year of software work as your base. On top of it, build skills in agents, enterprise RAG, GenAI, AI security and cloud deployment, and practise the client side (discovery, scoping, handover) through portfolio projects. Over 12 months of live online classes, Learnbay's FDE course in Hyderabad covers that ground, with mentors reviewing your work and placement support alongside." },
    { q: "Which forward deployed engineer course in Hyderabad is the best?", a: "Shortlist programs that teach live, include deployment and security as syllabus topics, grade your client work (discovery, handover) and offer placement support. Our Hyderabad guide compares the FDE options open to learners in the city, including fees and syllabi." },
];

const COURSE_FAQ = [
    { q: "What does FDE stand for?", a: "It stands for Forward Deployed Engineer, meaning an engineer embedded with a client who builds an AI system in that client's environment, deploys it and hands it over in working order." },
    { q: "Are the FDE classes in Hyderabad live or recorded?", a: "They are live. Every online class has a mentor teaching it as it happens, whether you join from Kukatpally, Gachibowli or elsewhere in the city. Skipped a session? Thanks to the 3-year Flexi Pass, a later live batch can cover that topic for you." },
    { q: "How many hours a week does the course take?", a: "Expect around 10 live hours a week in the weekday batch, made of four 2.5-hour evenings from Monday to Thursday, or 8 hours in the weekend batch, made of two 4-hour mornings on Saturday and Sunday. Projects need extra time." },
    { q: "How do I join the course in Hyderabad?", a: `Four steps: book a demo session, pass a short eligibility test, clear the profile screening and, once admitted, pick your weekday or weekend batch. The fee is ${FEE}, or from ${MONTHLY}/month on no-cost EMI.` },
    { q: "What does the course cover?", a: "Topics run from software engineering, full-stack engineering and testing, and generative AI and LLMs, through enterprise RAG and agentic AI, to cloud deployment with LLMOps and AIOps, security and disaster recovery, AI system design and client solution engineering. Each learner adds a specialisation in Software & SaaS, Data & Analytics, or Cloud & Enterprise. A Python bridge and a DSA track are available as optional extras." },
    { q: "How long is the course?", a: "12 months, delivering 400+ hours of mentor-led live classes. The weekday batch runs 8:00 to 10:30 PM IST from Monday to Thursday; the weekend batch runs 8:00 AM to 12:00 PM IST on Saturday and Sunday." },
    { q: "Who can join the course in Hyderabad?", a: "Working IT professionals with 1+ year of experience who write code hands-on. Typical joiners are backend and full-stack developers, software engineers, ML and data engineers, DevOps and cloud engineers, and platform or solutions engineers. To get in, you take a short eligibility test and then go through profile screening." },
    { q: "Can freshers become forward deployed engineers?", a: "Not directly. The course needs a minimum of 1 year in IT because FDE work presumes hands-on time with real systems. A fresher's usual route is a programming or AI foundation course plus a first IT job." },
    { q: "Do I need coding experience for the course?", a: "Yes. The course expects hands-on Python, Java or Node.js, plus a track record of building things like APIs, databases or cloud systems. AI or ML background is not a requirement. For people whose main language is Java, JavaScript, C# or Go, there is an optional 4-week Python bridge to make your Python production-ready." },
    { q: "Is the course in Hyderabad online or offline?", a: "It is live online. Every class, mentor session and project review takes place online, so your location in Hyderabad makes no difference. Optional classroom labs at our HITEC City lab add face-to-face project sessions with mentors, and the KPHB centre handles counselling: drop in to meet a counsellor, see the syllabus and sort out the fee plan before you commit." },
    { q: "Are there weekend FDE classes in Hyderabad?", a: "Yes, there is a live online weekend batch on Saturday and Sunday from 8:00 AM to 12:00 PM IST, which leaves your weekdays for your job." },
    { q: "How many seats are there in each batch?", a: "25 per batch. The small number keeps mentors reachable for every learner." },
    { q: "What is the difference between a forward deployed engineer and a solutions engineer?", a: "The solutions engineer proves fit: mostly through demos, they show a buyer the product meets their need. The forward deployed engineer delivers: they build the working system in the client's environment, deploy it there and hand it over." },
    { q: "Which certifications will I get after the course?", a: "You earn four. IIT Patna, in collaboration with Vishlesan I-Hub Foundation, issues one certification; IBM awards its Generative AI Certification on completion; Microsoft's Azure AI Fundamentals certificate is the third; and the fourth is an AI Co-Lab project certificate for industry projects built with partner AI startups." },
    { q: "What if I miss a few classes?", a: "Catching up is straightforward. Your 3-year Flexi Pass means unlimited access to classes and material, and a later batch can cover what you missed." },
    { q: "Where is Learnbay's centre in Hyderabad?", a: `${C.centre.address}. ${C.centre.reach} It handles counselling visits, since every class runs live online; the optional classroom labs run at our HITEC City lab (${C.lab.address}). Book a slot before you head over.` },
];

const FEES_FAQ = [
    { q: "What is the FDE course fee in Hyderabad?", a: `The fee for Learnbay's Forward Deployed AI Engineer Program is ${FEE}. EMIs begin at ${MONTHLY} a month, and a scholarship of up to 25% is possible after a profile review.` },
    { q: "Can I pay the FDE course fee in EMI?", a: `Yes. Instalments begin at ${MONTHLY} a month, and you can choose a no-cost EMI plan of 6, 9 or 12 months.` },
    { q: "Is there a scholarship for the course?", a: "Yes. After a profile review, you may receive a scholarship of up to 25% of the fee." },
    { q: "What is the 3-year Flexi Pass?", a: "Three years of unlimited access to live classes and learning material. Learn at the pace that suits you and return to topics when the AI stack moves on." },
    { q: "What is the refund policy?", a: "Learnbay's refund and cancellation policy governs refunds; the full text is at learnbay.co/refund-cancellation-policy." },
];

const PLACEMENT_FAQ = [
    { q: "Does the FDE course in Hyderabad come with placement assistance?", a: "Yes. The package covers unlimited job referrals to 350+ hiring partners, 3 years of Career Desk support, 5+ mock interviews and a resume made ATS-ready in the AI Resume Lab. No course can guarantee a job." },
    { q: "What is the forward deployed engineer salary in India?", a: "Figures vary by source. TeamLease Digital quotes ₹18-25 LPA for entry-level FDEs; for senior roles it quotes up to ₹85 LPA or more. Glassdoor's self-reported average base is about ₹12 LPA, within a ₹9-16 LPA range from 28 salaries (January 2026). All of these are market numbers, not Learnbay outcomes." },
    { q: "How many mock interviews will I get?", a: "At least five (5+), each with an industry expert. Expect technical rounds, system design rounds and client simulation rounds, all followed by feedback." },
    { q: "What salary hike do Learnbay alumni report?", a: "A 129% average salary hike, as reported by Learnbay alumni. It is self-reported and indicative only, and a past record is no guarantee." },
    { q: "How do job referrals work?", a: "Your profile is sent straight to hiring companies, with no cap on referrals across 350+ hiring partners. Matches are made on your domain and skills, and can include openings that are not advertised on job boards." },
];

const PROJECTS_FAQ = [
    { q: "How are FDE projects done in Hyderabad?", a: "Live and online. A dedicated project mentor signs off each milestone. Projects start with something a client needs and end with work you can show." },
    { q: "What will I build in the course?", a: "You build 80+ guided projects over four terms, 8 of them capstone and client-scenario projects. Two examples: a permission-aware knowledge copilot for a bank, and a real-time voice AI agent for customer support. The course closes with a capstone that you defend at Demo Day. Hands-on labs run in every module, for 350+ project hours overall." },
    { q: "Can I choose my capstone project?", a: "Yes. The 5 industry briefs to choose from are insurance, healthcare, manufacturing, public sector, and energy and utilities. Other routes: AI startup work on AI Co-Lab, or a bring-your-own project (BYOP)." },
    { q: "What is AI Co-Lab?", a: "It is Learnbay's open learning platform. Learners collaborate with AI startups on live business problems, working in real time on agentic AI and FDE projects." },
];

const FAQ = [
    { id: "course", label: "Course", items: [...CITY_FAQ, ...COURSE_FAQ] },
    { id: "fees", label: "Fees & Scholarship", items: FEES_FAQ },
    { id: "placement", label: "Placement", items: PLACEMENT_FAQ },
    { id: "projects", label: "Projects & Specialisations", items: PROJECTS_FAQ },
];

export function applyFdeHyderabad(d) {
    const page = buildFdeCity(d, C, {
        hero: {
            eyebrow: "Hyderabad · Live Online FDE Training",
            lede: [
                "Live ",
                k("FDE training in Hyderabad"),
                " for IT professionals who want to own the part of AI work that happens at the client: getting a system into production and keeping it there. Included: 80+ guided projects, placement support and certificates from IIT Patna, IBM and Microsoft.",
            ],
        },
        sections: {
            about,
            why,
            specialisation: specialisation(C, [
                "Everyone completes the core track before branching out. The elective you take is a decision made with your mentor, guided by the clients you hope to work with after the ",
                k("FDE course in Hyderabad"),
                ".",
            ]),
            certification: certification("Forward Deployed Engineer Certification in Hyderabad from IIT Patna, IBM and Microsoft"),
            syllabus: syllabus(C, "FDE Training in Hyderabad: The 2027 Syllabus", "Over 400+ hours of live teaching, the FDE course in Hyderabad covers 12 modules in 4 terms. Module 2 is an optional Python bridge; there is also an optional DSA track, and a capstone that ends at Demo Day. Each module below opens to a short summary and its chapters, with a link to the full topic list on the program page."),
            tools: tools("tools and frameworks across the FDE syllabus, beginning with Python and APIs and ending with agents that run on Kubernetes or in a client's cloud."),
            placement,
            projects: projects("FDE Projects You Build on the Hyderabad Course", "In FDE hiring, a deployment beats a notebook. Each project listed here is taken from the FDE program, which has 80+ guided projects, 8 of them capstone and client-scenario projects, with the capstone set in one of 5 industries. Per learner, that adds up to 350+ project hours. Projects open with a client requirement and close with a demo-ready deliverable.", { ids: FDE_CITY_PROJECTS.hyderabad, note: FDE_CITY_PROJECT_NOTE.hyderabad }),
            centre: centre(C, "Counselling at KPHB and Optional Classroom Labs at HITEC City, Hyderabad", [
                "The FDE course itself is delivered live online, and optional classroom labs at our ",
                k("HITEC City lab"),
                " add face-to-face project sessions with mentors. For a conversation before you join, visit our ",
                k("KPHB centre in Kukatpally"),
                ": a counsellor will take you through the syllabus, fees and EMI options and help you settle on a batch.",
            ]),
            guides: guides(C, "Comparing programs, or planning a move into forward deployed engineering? These Learnbay reads help with picking a course, understanding AI careers and knowing which skills hiring managers check.", [
                { label: "Data Science Course in Hyderabad", href: "/datascience/hyderabad/data-science-course-training-in-hyderabad" },
                { label: "Machine Learning Course in Hyderabad", href: "/datascience/hyderabad/machine-learning-course-training-in-hyderabad" },
                { label: "Full Stack Developer Course in Hyderabad", href: "/fullstack/hyderabad/full-stack-software-developer-course-in-hyderabad" },
            ]),
        },
        faq: FAQ,
        courseDescription: "Forward Deployed Engineer training for Hyderabad's IT professionals, taught live online over 12 months. Projects place AI inside client systems using GenAI, agentic AI, enterprise RAG, LLMOps and client solution engineering. Includes certificates from IIT Patna, IBM and Microsoft, plus placement assistance.",
        related: [
            { label: "FDE Program Overview", href: FDE_PROGRAM },
            { label: "Hyderabad AI Course", href: AI_HYD },
            { label: "Hyderabad FDE Course Comparison", href: C.blog },
            { label: "Projects by Learnbay Learners", href: "https://student-projects.lbayms.in/", external: true },
            { label: "Startup Projects on AI Co-Lab", href: CO_LAB },
        ],
        closing: {
            title: "Unsure if you're ready? See your AI skill gap in 10 minutes.",
            body: "Answer a short online test and see how your current skills compare with what the forward deployed engineer role asks for. If you would rather talk, WhatsApp or call us, or come by the KPHB centre.",
            related: ["Still choosing between FDE programs? ", link("Our Hyderabad FDE course comparison", C.blog), " lays them out. For a broader AI track, look at the ", link("AI Course in Hyderabad", AI_HYD), "."],
        },
        moduleBodies: FDE_CITY_MODULE_BODIES.hyderabad,
        areasLede: "Learners across Hyderabad and Secunderabad attend our FDE classes live online, with optional classroom labs at HITEC City and counselling visits at the KPHB centre.",
    });
    // this page's own wording, project briefs, list order and reviews (client, 7 Dec 2026: 70%+ unique)
    return applyFdePack(page, { pack: PACK, local: LOCAL, seed: C.reviewShuffle, baseProjects: FDE_PROJECTS, reviews: FDE_REVIEWS.hyderabad, programHref: FDE_MAIN,
        // this city's own questions; the rest are answered once on the India page (client, 9 Dec 2026)
        cityFaq: {
            label: "FDE Course in Hyderabad",
            sub: "Local answers for Hyderabad: the centre, classroom labs, fees and the FDE job market",
            keep: [
                "Are forward deployed engineers in demand in Hyderabad?",
                "What is the forward deployed engineer salary in Hyderabad?",
                "Which companies hire forward deployed engineers in Hyderabad?",
                "Which forward deployed engineer course in Hyderabad is the best?",
                "Is the course in Hyderabad online or offline?",
                "Where is Learnbay's centre in Hyderabad?",
                "What is the FDE course fee in Hyderabad?",
            ],
        },
    });
}
