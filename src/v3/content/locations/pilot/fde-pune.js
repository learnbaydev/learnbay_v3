import { AIM_IT, AIM_POSTINGS, CO_LAB, FDE_PROGRAM, FEE, MONTHLY, ROLES_LIST, ROLES_TABLE, VIDEO, VS_TABLE, buildFdeCity, centre, certification, guides, k, link, modes, placementCore, projects, salary, specialisation, src, syllabus, tools, } from "./fde-city-kit";
import { FDE_CENTRES, FDE_LABS } from "./fde-centres";
import { FDE_CITY_MODULE_BODIES, FDE_CITY_PROJECTS, FDE_CITY_PROJECT_NOTE } from "./fde-city-syllabus";
import { FDE_PROJECTS } from "./bangalore-fde";
import { FDE_PROGRAM as FDE_MAIN } from "./fde-city-kit";
import { applyFdePack } from "./fde-pack/apply";
import { PACK } from "./fde-pack/pune";
import { FDE_REVIEWS } from "./fde-pack/reviews";
import { LOCAL } from "./fde-local/pune";
import { ASSET } from "@/v3/lib/asset";
const OWN = (p) => (/^https?:/.test(ASSET) ? `${ASSET}${p}` : `https://www.learnbay.co${ASSET}${p}`);

/**
 * The Pune FDE city page (client, 4 Dec 2026): /artificial-intelligence/forward-deployed-engineer-course-in-pune.
 * Optional classroom labs added on 8 Dec 2026 (client), replacing the 4 Dec "counselling only" rule. Earlier:
 * live online only; the Viman Nagar centre is for counselling visits (client, 4 Dec 2026). Built on the live Pune AI
 * page's data (stories, support, fee block, lab id "pune"). Shared parts: fde-city-kit.ts.
 *
 * Uniqueness (client, 4 Dec 2026): the join steps, why / who / fit cards and core FAQs are written locally for Pune
 * (same facts as the kit, own wording) so this page does not repeat the other FDE city pages.
 *
 * Facts and sources: see PUNE_SOURCES below; every market figure was read at its source on 4 Dec 2026.
 * Keywords (no volume tool connected, 4 Dec 2026; the terms Google ranks for this intent): forward deployed engineer
 * course in Pune, FDE course in Pune, forward deployed engineer training in Pune, FDE training in Pune, FDE course
 * fees in Pune, forward deployed engineer jobs in Pune. Cannibalisation: the program page owns the national term,
 * the Pune FDE blog owns "best FDE courses in Pune" (research intent), the Pune AI page owns "AI course in Pune".
 */

export const PUNE = {
    city: "Pune",
    locality: "Pune",
    region: "Maharashtra",
    slug: "forward-deployed-engineer-course-in-pune",
    blog: "/blogs/best-forward-deployed-engineer-courses-in-pune",
    aiCity: "/datascience/pune/artificial-intelligence-ai-course-training-pune",
    aiBlog: "/blogs/best-ai-courses-in-pune",
    centre: FDE_CENTRES.pune,
    lab: FDE_LABS.pune,
    title: "Forward Deployed Engineer Course in Pune, Online | Learnbay",
    description: "Learnbay's FDE course in Pune: 12 months of live online training for IT professionals to deploy AI in client systems. Fees, syllabus, placement help.",
    ogDescription: "Forward deployed engineer training, taught live online for IT professionals in Pune. Learn to scope, build and ship AI in client systems. Certificates from IIT Patna, IBM and Microsoft; placement support included.",
    ogImage: OWN("/images/blog/fde-course-pune-og.webp"),
    keywords: [
        "forward deployed engineer course in Pune",
        "FDE course in Pune",
        "forward deployed engineer training in Pune",
        "FDE training in Pune",
        "forward deployed AI engineer course in Pune",
        "forward deployed engineer course with placement",
        "FDE course fees in Pune",
        "forward deployed engineer certification",
        "forward deployed engineer jobs in Pune",
        "forward deployed engineer salary in India",
    ],
    updated: "2026-12-04",
    // 78 localities, each PIN checked against India Post post-office data (4 Dec 2026)
    areas: ["Viman Nagar [411014]", "Vadgaon Sheri [411014]", "Yerwada [411006]", "Vishrantwadi [411015]", "Dhanori [411015]", "Dighi [411015]", "Lohegaon [411047]", "Wagholi [412207]", "Vidyanagar [411032]", "Mundhwa [411036]", "Hadapsar [411028]", "Hadapsar Industrial Estate [411013]", "Manjari Budruk [412307]", "Phursungi [412308]", "Mohammadwadi [411060]", "Wanowrie [411040]", "Kondhwa Budruk [411048]", "NIBM [411048]", "Shivajinagar [411005]", "Deccan Gymkhana [411004]", "Model Colony [411016]", "Gokhalenagar [411016]", "Sadashiv Peth [411030]", "Narayan Peth [411030]", "Kasba Peth [411011]", "Swargate [411042]", "Parvati [411009]", "Market Yard [411037]", "Bibwewadi [411037]", "Salisbury Park [411037]", "Aundh [411007]", "Ganeshkhind [411007]", "Baner [411045]", "Baner Road [411008]", "Bavdhan [411021]", "Sus [411021]", "Aundh Camp [411027]", "Sangvi [411027]", "Pimple Gurav [411061]", "Khadki [411003]", "Dapodi [411012]", "Hinjewadi [411057]", "Wakad [411057]", "Marunji [411057]", "Punawale [411033]", "Tathawade [411033]", "Thergaon [411033]", "Chinchwad [411033]", "Chinchwad East [411019]", "Kalewadi [411017]", "Pimpri Colony [411017]", "Nehru Nagar [411018]", "Kasarwadi [411034]", "Akurdi [411035]", "Yamunanagar Nigdi [411044]", "Bhosari [411026]", "Indrayani Nagar [411026]", "Moshi [412105]", "Chikhali [411062]", "Ravet [412101]", "Chakan [410501]", "Talegaon Dabhade [410506]", "Kothrud [411038]", "Bhusari Colony [411038]", "Karve Nagar [411052]", "Warje [411058]", "Uttamnagar [411023]", "Shivane [411023]", "Khadakwasla [411024]", "Dhayari [411041]", "Nanded [411041]", "Vadgaon Budruk [411041]", "Dhankawadi [411043]", "Katraj [411046]", "Ambegaon Budruk [411046]", "Pirangut [412115]"],
    reviewShuffle: 11,
    h1Span: "for IT Professionals",
};

const C = PUNE;
const AI_PUNE = C.aiCity;

// Sources, each read on 4 Dec 2026
// KPMG in India + AMCHAM whitepaper, 3 Jun 2026: 500+ GCCs in Pune, 130+ entered or expanded since 2024
const KPMG_PUNE = "https://kpmg.com/in/en/insights/2026/06/pune-a-strong-growth-frontier-for-global-capability-centers-in-india.html";
// CXOToday, 4 Nov 2026, citing FDE Academy's talent study: Pune 12% of India's FDE talent pool
const CXO_TALENT = "https://cxotoday.com/media-coverage/bengaluru-leads-while-hyderabad-emerges-as-a-growing-fde-hub-study-by-fde-academy/";
// Naukri: 110 Pune listings; HCLTech FDSE 8-12 yrs, 25-35 LPA
const NAUKRI_PUNE = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Glassdoor: 89 Pune listings (Google Cloud, Persistent, Qualys, EPAM, IFS, Dassault, Wipro, Accenture)
const GD_PUNE_JOBS = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text

/* ---------- sections ---------- */

// admission steps (the brochure's: eligibility test, profile screening, admission) and weekly hours, Pune wording
const join = [
    { k: "h2", t: "How to Join the FDE Course in Pune" },
    {
        k: "ol",
        items: [
            [k("Book a demo session:"), " watch a live class as a guest and put your questions on fees, EMI plans and batch timings to a counsellor, over a call or face to face in Viman Nagar."],
            [k("Take the eligibility test:"), " it is short, and it shows whether you are ready for the course."],
            [k("Profile screening:"), " we go over your experience so far and where you want your career to go. A profile review is also how scholarships (up to 25%) are awarded."],
            [k("Admission:"), ` lock in your batch (weekday or weekend), then settle ${FEE} in one go or use no-cost EMI from ${MONTHLY}/month.`],
        ],
    },
    {
        k: "p",
        r: [
            "Time commitment: the weekday batch is four evenings (Monday to Thursday, 8:00-10:30 PM IST), about 10 hours a week. The weekend batch is two mornings (Saturday and Sunday, 8:00 AM-12:00 PM IST), about 8 hours. Projects need hours beyond that.",
        ],
    },
];

const about = [
    { k: "h2", t: "About Our Forward Deployed Engineer Course in Pune" },
    {
        k: "p",
        r: [
            "Learnbay's ",
            k("forward deployed engineer course in Pune"),
            " gives working IT professionals in the city live online access to the ",
            link("12-month Forward Deployed AI Engineer program", FDE_PROGRAM),
            ". As an AI forward deployed engineer course in Pune, it concentrates on the stage where many AI projects get stuck: getting a demo that works on a laptop to run inside a client's own systems. You come out with three pieces of evidence for interviews:",
        ],
    },
    {
        k: "cards",
        items: [
            { icon: "rocket", title: "Production deployment", body: "An AI system you built and tested, live in a client environment, with the handover pack that goes with it." },
            { icon: "file", title: "Priced client proposal", body: "Written after a live discovery session in which you question a stakeholder panel." },
            { icon: "zap", title: "Prototype in 48 hours", body: "The brief lands on day one; on day two you demo working software to a review panel." },
        ],
    },
    {
        k: "p",
        r: [
            k("The numbers:"),
            ` 12 months; 400+ live hours (near 10 a week on weekdays, 8 at weekends); 12 modules spread over 4 terms, capped by a capstone and Demo Day; ${FEE}, payable as no-cost EMI from ${MONTHLY}/month; an IIT Patna certificate alongside IBM and Microsoft ones. Classes run live online, with optional classroom labs and counselling visits at the Viman Nagar centre.`,
        ],
    },
    {
        k: "note",
        r: [
            k("Why the timing matters:"),
            " Pune hosts 500+ global capability centres, and 130+ of them have opened or expanded here since 2024 (",
            src("KPMG in India and AMCHAM, Jun 2026", KPMG_PUNE),
            "). Nationally, Indeed counted nearly 19x more Forward Deployed Engineer postings in June 2026 than in June 2025 (",
            src("Indeed data, via Analytics India Magazine", AIM_POSTINGS),
            ").",
        ],
    },
    { k: "h2", t: "What Does an FDE Do on a Normal Workday?" },
    {
        k: "p",
        r: [
            "Think of an FDE as the engineer who works from the client's side. A product engineer ships features for many users at once; a Forward Deployed Engineer (FDE) gets one AI system running for one client, inside the data, security policies and daily workflows that client already has. Palantir popularised the title, and firms deploying AI now advertise the role under that exact name.",
        ],
    },
    {
        k: "ul",
        items: [
            [k("Discovery:"), " sit down with business owners, get past the stated problem to the real one and attach a cost to the AI fix."],
            [k("Integration:"), " hook retrieval pipelines, agents and APIs up to the client's existing data and software."],
            [k("Go-live:"), " get through security sign-off, then keep the system healthy in production, watched and inside its budget."],
            [k("Handover:"), " teach the client's team to run it, document runbooks and measure what it did for the business."],
        ],
    },
    { k: "h2", t: "Is an FDE Career in Pune Worth It in 2027?" },
    {
        k: "p",
        r: [
            "The demand is already local. A search on 4 December 2026 returned 110 forward deployed engineer openings in Pune on Naukri (",
            src("Naukri", NAUKRI_PUNE),
            ") and 89 on Glassdoor (",
            src("Glassdoor", GD_PUNE_JOBS),
            "). A talent study ranks Bengaluru, Hyderabad and NCR ahead of Pune, which still holds 12% of India's FDE talent pool (",
            src("CXOToday, Nov 2026, reporting an FDE Academy study", CXO_TALENT),
            "). Hiring plans at the big IT services firms point the same way: Infosys plans 6,000 \"frontier engineers\", Cognizant 5,000 and TCS about 6,000 engineers of this kind (",
            src("Analytics India Magazine, Jul 2026", AIM_IT),
            ").",
        ],
    },
    {
        k: "stats",
        items: [
            { value: "110", label: "Pune FDE openings on Naukri (4 Dec 2026)" },
            { value: "500+", label: "GCCs operating in Pune, per KPMG in India and AMCHAM" },
            { value: "19x", label: "rise in Indian FDE job postings, Jun 2025 - Jun 2026 (Indeed)" },
        ],
        note: "Sources are named above; these are market numbers, not Learnbay results. Board totals are keyword hits.",
    },
    ...modes(C, "Weekday or weekend, each batch of our FDE training in Pune shares one syllabus, one mentor team and one project list. Choose the timing that suits your job."),
    ...join,
];

const WHY_CARDS = {
    k: "cards",
    items: [
        { icon: "briefcase", title: "Client skills, not only code", body: "Discovery calls, scoping, demos and handover, rehearsed on real briefs." },
        { icon: "rocket", title: "80+ guided projects", body: "AI Co-Lab work alongside AI startups, plus a BYOP route if you have a project idea of your own." },
        { icon: "layers", title: "Ship to production", body: "Cloud, Kubernetes, LLMOps and AIOps: the layer that keeps your work running in production." },
        { icon: "users", title: "1:1 mentoring", body: "Doubt sessions on demand, and a dedicated project mentor who follows your work." },
        { icon: "infinity", title: "3-year Flexi Pass", body: "Three years of unlimited access to every class and all course material." },
        { icon: "award", title: "IIT Patna, IBM, Microsoft", body: "Certificates from all three, which recruiters recognise, plus one from AI Co-Lab for project work." },
    ],
};

const WHO_CARDS = {
    k: "cards",
    items: [
        { icon: "cpu", title: "Software developers", body: "Backend or full-stack? This is the route to building AI for clients and shipping it." },
        { icon: "layers", title: "Architects and admins", body: "For solution architects and sysadmins whose next step is AI deployment." },
        { icon: "chat", title: "Support engineers", body: "Support and implementation engineers: you already work with clients, now add AI." },
    ],
};

const FIT = {
    k: "fit",
    yes: [
        "1+ year in an IT job already",
        "Client meetings energise you as much as code does",
        "Production AI interests you more than prototypes",
        "You would rather show a portfolio than a certificate",
    ],
    no: ["No IT work experience so far", "Hoping for a job promise in 3 months", "Recorded videos are all you are after"],
};

const why = [
    { k: "h2", t: "Why Choose Learnbay for FDE Training in Pune?" },
    {
        k: "p",
        r: [
            "FDE hiring managers want to hear about systems you have shipped, not courses you have watched. That is why every module of our ",
            k("FDE training in Pune"),
            " closes with a project, and the last phase is a full client cycle: discovery opens it, a prototype and a pilot follow, and a handover closes it.",
        ],
    },
    {
        k: "p",
        r: [
            "When we set the published syllabi of ",
            link("FDE programs Pune learners can join", C.blog),
            " next to each other, module by module, only Learnbay's gave every one of the seven interview areas a complete module: client discovery through handover, AI system design, security, deployment and monitoring, fine-tuning, agents with MCP, and RAG.",
        ],
    },
    WHY_CARDS,
    { k: "h3", t: "Who Should Take the FDE Course in Pune?" },
    WHO_CARDS,
    {
        k: "p",
        r: ["Leaning toward general software engineering with GenAI on top? Consider the ", link("SDE Master Program in GenAI and Agentic AI", "/artificial-intelligence/sde-master-program-genai-agentic-ai"), " instead."],
    },
    { k: "h3", t: "Is the Program a Fit for You?" },
    FIT,
    { k: "p", r: ["Not in IT yet? Begin with the ", link("AI Course in Pune", AI_PUNE), " or the no-code ", link("Applied AI Practitioner Program", "/artificial-intelligence/applied-ai-practitioner-program"), "."] },
    { k: "h3", t: "FDE, Solutions Engineer and AI Engineer Compared" },
    ROLES_TABLE,
    {
        k: "p",
        r: [
            "Does the AI engineer column describe you better? Then look at the ",
            link("AI Engineering Master Program", "/ai-engineering-master-program"),
            " or the ",
            link("Generative AI and Machine Learning Program for Tech Professionals", "/datascience/artificial-intelligence-certification-course"),
            ".",
        ],
    },
    { k: "h3", t: "How Learnbay Compares with Other FDE Programs" },
    VS_TABLE,
    { k: "h3", t: "Video: What Separates a Strong Program from a Weak One" },
    VIDEO("Learnbay's frank verdict on 8 Forward Deployed Engineer courses in India, including who should skip each."),
    { k: "button", label: "Compare FDE Courses Open to Pune Learners", href: C.blog },
];

const placement = [
    ...placementCore(C, "FDE Course in Pune with Placement Assistance", [
        "You do not wait for graduation to get career help. Running alongside the modules, the ",
        k("FDE course with placement"),
        " assistance gives you:",
    ]),
    { k: "p", r: ["When you complete the course, you can go after ", k("forward deployed engineer jobs in Pune"), " including:"] },
    ROLES_LIST,
    {
        k: "p",
        r: [
            "Employers behind Pune's live FDE listings on 4 December 2026: Google Cloud, Persistent Systems, Qualys, EPAM, IFS, Dassault Systèmes, Wipro, Accenture and HCLTech (",
            src("Glassdoor", GD_PUNE_JOBS),
            " and ",
            src("Naukri", NAUKRI_PUNE),
            "). Want the national picture? See our guide to ",
            link("well-paid AI roles in India", "/blogs/ai-jobs-in-india"),
            ".",
        ],
    },
    { k: "p", r: ["It also helps to review the ", link("GenAI skills employers look for in practitioners", "/blogs/top-generative-ai-skills-for-genai-practitioners"), " before you apply."] },
    ...salary("Which number you see depends on who published it. Self-reported pay on salary platforms runs low; staffing firms put it higher for engineers who have delivered client deployments:"),
];

/* ---------- FAQ ---------- */

const CITY_FAQ = [
    { q: "What is a forward deployed engineer?", a: "Someone who takes an AI system into a client's real environment and makes it work there: defining the problem, building against the client's data and systems, deploying with security in mind and handing it to the client's staff." },
    { q: "Are forward deployed engineers in demand in Pune?", a: "Yes. On 4 December 2026 Pune had 110 forward deployed engineer listings on Naukri and 89 on Glassdoor. The city holds 12% of India's FDE talent pool, with Bengaluru, Hyderabad and NCR ahead of it (per an FDE Academy study that CXOToday covered in November 2026), and it is home to 500+ global capability centres (KPMG in India and AMCHAM, June 2026)." },
    { q: "Which companies are hiring forward deployed engineers in Pune?", a: "Live Pune FDE openings on 4 December 2026 were posted by Google Cloud, Persistent Systems, Qualys, EPAM, IFS, Dassault Systèmes, Wipro, Accenture and HCLTech (Glassdoor and Naukri). Beyond the city, TCS, Infosys and Cognizant are among the Indian IT majors building large FDE teams." },
    { q: "Forward deployed engineer salary in Pune: what do the numbers say?", a: "Data for Pune alone is limited so far. Glassdoor's Pune average, about ₹8.1 LPA, is based on only 3 salaries (December 2026). A live HCLTech opening in Pune for a Forward Deployed Software Engineer with 8-12 years of experience lists ₹25-35 LPA (Naukri, 4 December 2026). Treat both as market figures, not Learnbay outcomes." },
    { q: "What is the path to becoming a forward deployed engineer in Pune?", a: "Begin with at least a year of software work behind you. Learn AI security, cloud deployment, agents, enterprise RAG and GenAI, and build client-side habits too (discovery, scoping, handover) on demo-ready projects. Learnbay's FDE course in Pune fits all of that into a 12-month live online schedule, with mentor reviews and placement support built in." },
    { q: "What should I look for in a forward deployed engineer course in Pune?", a: "Four checks help: is it taught live, does the syllabus include deployment and security, is client work such as discovery and handover graded, and is there placement support? Our comparison of FDE programs available in Pune lays out their fees and syllabi side by side." },
];

const CORE_COURSE = [
    { q: "What does FDE stand for?", a: "Forward Deployed Engineer: the person who goes into a client's environment, builds and deploys an AI system there, then passes it on in working order." },
    { q: "Are the FDE classes in Pune live or recorded?", a: "Live, every one. Each session has a mentor teaching online as it happens, which means any address in Pune works. Missed something? With the 3-year Flexi Pass you can sit the same topic in a later live batch." },
    { q: "What weekly time does the course need?", a: "Weekday batch: close to 10 live hours a week (four evenings of 2.5 hours, Monday to Thursday) Weekend batch: about 8 (two 4-hour mornings, Saturday and Sunday). Budget extra time for projects." },
    { q: "What are the steps to join the course in Pune?", a: `First comes a demo session, followed by a short eligibility test and then a profile screening. After you are admitted, choose weekday or weekend classes and pay ${FEE}, or use no-cost EMI from ${MONTHLY}/month.` },
    { q: "Which topics does the course cover?", a: "Client solution engineering, AI system design, security and disaster recovery, cloud deployment with LLMOps and AIOps, agentic AI, enterprise RAG, generative AI and LLMs, full-stack engineering and testing, and software engineering. On top of that core sits one specialisation of your choice (Software & SaaS, Data & Analytics, or Cloud & Enterprise), plus an optional Python bridge and an optional DSA track." },
    { q: "How long is the course?", a: "12 months, carrying 400+ hours of mentor-led live classes. Weekday learners attend four evenings a week, Monday to Thursday, 8:00 until 10:30 PM IST; weekend learners attend Saturday and Sunday from 8:00 AM until 12:00 PM IST." },
    { q: "Who can join the course in Pune?", a: "Anyone in IT with 1+ year of experience who still codes hands-on: data and ML engineers, solutions and platform engineers, backend and full-stack developers, software engineers, and cloud and DevOps engineers. Admission goes through a short eligibility test and then a profile screening." },
    { q: "Can freshers become forward deployed engineers?", a: "Not directly. The course requires at least 1 year of IT experience, since an FDE is expected to work on real systems from the start. The usual route for a fresher is an IT job plus a programming or AI foundation course first." },
    { q: "Is coding experience required for the course?", a: "It is. You should be writing Python, Java or Node.js hands-on, with some track record building APIs, databases or cloud systems. AI or ML background is not needed. People whose main language is Java, JavaScript, C# or Go can take an optional 4-week Python bridge to reach production-ready Python." },
    { q: "Is the course in Pune online or offline?", a: `Fully live online, classes, project reviews and mentor sessions included, wherever in ${C.city} you are based. The ${C.centre.area} centre adds optional classroom labs, where you can work on projects face to face with mentors, and counselling visits: talk to a counsellor, look at the syllabus and sort out your fee plan before enrolling.` },
    { q: "Are there weekend FDE classes in Pune?", a: "Yes. Weekend learners meet live online on Saturdays and Sundays, 8:00 AM until 12:00 PM IST, so the course sits around a full-time job." },
    { q: "How big is each FDE batch?", a: "25 seats. Keeping batches that size gives each learner real time with mentors." },
    { q: "How is a forward deployed engineer different from a solutions engineer?", a: "The solutions engineer's job is to convince a buyer, usually with demos, that the product suits them. The forward deployed engineer's job is to build a working system in the client's own environment, put it live and pass it over." },
    { q: "What certificates does the course give you?", a: "You receive four. From IIT Patna, a certification in collaboration with Vishlesan I-Hub Foundation; from IBM, the Generative AI Certification on completing the course; from Microsoft, the Azure AI Fundamentals certificate; and from AI Co-Lab, a project certificate covering industry projects done with partner AI startups." },
    { q: "What if I miss a few classes?", a: "Join a later batch for the topics you missed. Your 3-year Flexi Pass keeps every class and all the material open, without limit, for that whole period." },
    { q: "Where is Learnbay's centre in Pune?", a: `${C.centre.address}. ${C.centre.reach} Every class is live online; the centre hosts the optional classroom labs and counselling visits, so please book a time before heading over.` },
];

const CORE_FEES = [
    { q: "What is the FDE course fee in Pune?", a: `${FEE} for the Forward Deployed AI Engineer Program. EMIs start at ${MONTHLY} a month, and scholarships of up to 25% depend on a profile review.` },
    { q: "Is EMI available for the fee?", a: `Yes. EMIs begin at ${MONTHLY} a month, with no-cost plans over 6, 9 or 12 months.` },
    { q: "Does the course offer a scholarship?", a: "Yes. Based on a profile review, you can get up to 25% off the fee." },
    { q: "What is the 3-year Flexi Pass?", a: "Three years of unlimited access to the live classes and learning material. Learn at the speed that suits you, and come back to topics whenever the AI stack shifts." },
    { q: "What is the refund policy?", a: "Refunds and cancellations are handled under the policy Learnbay publishes at learnbay.co/refund-cancellation-policy." },
];

const CORE_PLACEMENT = [
    { q: "Does the FDE course in Pune come with placement assistance?", a: "Yes. You get Career Desk support for 3 years, a resume made ATS-ready in the AI Resume Lab, 5+ mock interviews and unlimited job referrals across 350+ hiring partners. No course can guarantee a job." },
    { q: "What is the forward deployed engineer salary in India?", a: "It depends on the source. Glassdoor (January 2026, 28 salaries) shows a self-reported average base of roughly ₹12 LPA, with a range of ₹9-16 LPA. TeamLease Digital quotes entry-level FDE pay of ₹18-25 LPA, with senior roles paying up to ₹85 LPA or more. All are market figures, not Learnbay outcomes." },
    { q: "How many mock interviews will I get?", a: "5+, run by industry experts. You face technical, system design and client simulation rounds, each followed by feedback." },
    { q: "What salary hike do Learnbay alumni report?", a: "129%, as the average salary hike reported by Learnbay alumni (self-reported and indicative; past record is no guarantee)." },
    { q: "How do job referrals work?", a: "Learnbay passes your profile directly to employers. You can be referred as many times as needed, to any of 350+ hiring partners whose openings match your skills and domain, including roles that never reach job boards." },
];

const CORE_PROJECTS = [
    { q: "How are FDE projects done in Pune?", a: "They happen live online, and a dedicated project mentor reviews each milestone. Every project starts from something a client needs and ends with a deliverable worth showing." },
    { q: "What kind of projects will I build in the course?", a: "80+ guided projects spread over four terms, 8 of them capstone and client-scenario projects. Two examples: a permission-aware knowledge copilot for a bank, and a real-time voice AI agent for customer support. A capstone defended at Demo Day caps it off, for 350+ project hours in total, with hands-on labs in every module." },
    { q: "Can I choose my capstone project?", a: "Yes. The 5 industry briefs to pick from are insurance, healthcare, manufacturing, public sector, and energy and utilities. Alternatives: an AI startup project through AI Co-Lab, or BYOP, where you bring your own." },
    { q: "What is AI Co-Lab?", a: "Learnbay's open learning platform. Learners team up with AI startups on real business problems, working live on agentic AI and FDE projects." },
];

const FAQ = [
    { id: "course", label: "Course", items: [...CITY_FAQ, ...CORE_COURSE] },
    { id: "fees", label: "Fees & Scholarship", items: CORE_FEES },
    { id: "placement", label: "Placement", items: CORE_PLACEMENT },
    { id: "projects", label: "Projects & Specialisations", items: CORE_PROJECTS },
];

export function applyFdePune(d) {
    const page = buildFdeCity(d, C, {
        hero: {
            eyebrow: "Live Online FDE Program · Pune",
            lede: [
                "Our ",
                k("FDE training in Pune"),
                " is built for people already working in IT. Across 80+ guided projects you practise moving an AI system out of the demo stage and into a client's production stack. Three certificates (IIT Patna, IBM, Microsoft) and placement support come with it.",
            ],
        },
        sections: {
            about,
            why,
            specialisation: specialisation(C, [
                "The core track comes first for everyone; after that you pick an elective. Your mentor helps you match it to the kind of clients you hope to work with once your ",
                k("forward deployed engineer training in Pune"),
                " is done.",
            ]),
            certification: certification("FDE Certificates for Pune Learners: IIT Patna, IBM and Microsoft"),
            syllabus: syllabus(C, "FDE Course Syllabus in Pune for 2027", "Twelve modules over 4 terms (the Python bridge among them is optional), a DSA track you can opt into and a capstone you present at Demo Day add up to 400+ hours of live classes on the FDE course in Pune. Open a module for what it covers and its chapter list; each one links to every topic on the main course page."),
            tools: tools("tools and frameworks on the FDE stack: Python and APIs at one end, agents on Kubernetes inside client clouds at the other."),
            placement,
            projects: projects("Hands-On FDE Projects for Learners in Pune", "Recruiters hiring FDEs want proof of deployment, and a folder of notebooks does not show that. Per learner, the FDE program adds up to 350+ project hours across 80+ guided projects, 8 of them capstone and client-scenario projects, with the capstone set in one of 5 industries. Every brief begins with what a client needs and finishes with a demo-ready deliverable.", { ids: FDE_CITY_PROJECTS.pune, note: FDE_CITY_PROJECT_NOTE.pune }),
            centre: centre(C, "Optional Classroom Labs and Counselling at Our Viman Nagar Centre, Pune", [
                "Classes run live online, and the ",
                k("Viman Nagar centre"),
                " adds two things: optional classroom labs, where you work on your projects face to face with mentors, and a sit-down with a counsellor to go through syllabus, fee and EMI questions and pick a batch around your week.",
            ]),
            guides: guides(C, "Still choosing a course, or planning the move to forward deployed engineering? Use these Learnbay reads on comparing programs, building an AI career and the skills interviewers check.", [
                { label: "Data Science Course in Pune", href: "/datascience/pune/data-science-course-training-in-pune" },
                { label: "Machine Learning Course in Pune", href: "/datascience/pune/machine-learning-course-training-in-pune" },
                { label: "Cloud Computing Course in Pune", href: "/cloud-and-devops/pune/online-cloud-computing-course-pune" },
            ]),
        },
        faq: FAQ,
        courseDescription: "Forward Deployed Engineer course for IT professionals in Pune, taught live online over 12 months. Project-led modules in client solution engineering, LLMOps, agentic AI, enterprise RAG and GenAI train you to scope, build and ship AI within client systems. Certificates: IIT Patna, IBM, Microsoft. Placement assistance included.",
        related: [
            { label: "The Complete FDE Program", href: FDE_PROGRAM },
            { label: "Artificial Intelligence Course in Pune", href: AI_PUNE },
            { label: "Pune FDE Course Comparison", href: C.blog },
            { label: "Projects by Learnbay Learners", href: "https://student-projects.lbayms.in/", external: true },
            { label: "Startup Projects on AI Co-Lab", href: CO_LAB },
        ],
        closing: {
            title: "Undecided? Find your AI skill gap with a 10-minute test.",
            body: "The online test compares your current skills with what the forward deployed engineer role needs. Want a conversation first? Message us on WhatsApp, give us a call or come to Viman Nagar.",
            related: ["Weighing up FDE programs? Read ", link("our review of FDE courses in Pune", C.blog), ". Prefer a wider AI track? Look at the ", link("Pune AI course", AI_PUNE), "."],
        },
        moduleBodies: FDE_CITY_MODULE_BODIES.pune,
        areasLede: "Learners from every corner of Pune attend the live online FDE classes; optional classroom labs and counselling visits happen at our Viman Nagar centre.",
    });
    // this page's own wording, project briefs, list order and reviews (client, 7 Dec 2026: 70%+ unique)
    return applyFdePack(page, { pack: PACK, local: LOCAL, seed: C.reviewShuffle, baseProjects: FDE_PROJECTS, reviews: FDE_REVIEWS.pune, programHref: FDE_MAIN,
        // this city's own questions; the rest are answered once on the India page (client, 9 Dec 2026)
        cityFaq: {
            label: "FDE Course in Pune",
            sub: "Local answers for Pune: the centre, classroom labs, fees and the FDE job market",
            keep: [
                "Are forward deployed engineers in demand in Pune?",
                "Which companies are hiring forward deployed engineers in Pune?",
                "Forward deployed engineer salary in Pune: what do the numbers say?",
                "What should I look for in a forward deployed engineer course in Pune?",
                "Is the course in Pune online or offline?",
                "Where is Learnbay's centre in Pune?",
                "What is the FDE course fee in Pune?",
            ],
        },
    });
}
