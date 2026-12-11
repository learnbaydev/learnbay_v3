import { AIM_POSTINGS, CO_LAB, FDE_PROGRAM, FEE, MONTHLY, ROLES_LIST, ROLES_TABLE, VIDEO, VS_TABLE, buildFdeCity, centre, certification, guides, k, link, modes, placementCore, projects, salary, specialisation, src, syllabus, tools, } from "./fde-city-kit";
import { FDE_CENTRES, FDE_LABS } from "./fde-centres";
import { FDE_CITY_MODULE_BODIES, FDE_CITY_PROJECTS, FDE_CITY_PROJECT_NOTE } from "./fde-city-syllabus";
import { FDE_PROJECTS } from "./bangalore-fde";
import { FDE_PROGRAM as FDE_MAIN } from "./fde-city-kit";
import { applyFdePack } from "./fde-pack/apply";
import { PACK } from "./fde-pack/delhi";
import { LOCAL } from "./fde-local/delhi";
import { FDE_REVIEWS } from "./fde-pack/reviews";
import { ASSET } from "@/v3/lib/asset";
const OWN = (p) => (/^https?:/.test(ASSET) ? `${ASSET}${p}` : `https://www.learnbay.co${ASSET}${p}`);
/**
 * The Delhi FDE city page (client, 4 Dec 2026): /artificial-intelligence/forward-deployed-engineer-course-in-delhi.
 * Optional classroom labs added on 8 Dec 2026 (client), replacing the 4 Dec "counselling only" rule. Earlier:
 * live online only; the Noida Sector 3 centre (contact page, "Project Innovation Lab Address") is for counselling
 * visits (client, 4 Dec 2026). Built on the live Delhi AI page's data. Shared parts: fde-city-kit.ts.
 *
 * The Noida centre has no Google listing (Maps search, 4 Dec 2026, returns only the BTM listing), so no rating and no
 * geo coordinates are given; the metro line is from the Noida Sector 15 and 16 station records (Wikipedia).
 * Every market figure was read at its source on 4 Dec 2026 (research/delhi.md, delhi-market.md).
 * Keywords: forward deployed engineer course in Delhi, FDE course in Delhi, FDE training in Delhi, forward deployed
 * engineer course in Delhi NCR, FDE course in Noida / Gurgaon, forward deployed engineer jobs in Delhi NCR.
 * Cannibalisation: the Delhi FDE blog owns "best FDE courses in Delhi"; the Delhi AI page owns "AI course in Delhi".
 *
 * Uniqueness (client, 4 Dec 2026): every line of prose on this page is written for Delhi NCR alone. The why cards,
 * who cards, fit card, admission steps and FAQs are local copies of the kit's blocks with the same facts in new
 * words; ROLES_TABLE, VS_TABLE and VIDEO stay shared as program facts.
 */
export const DELHI = {
    city: "Delhi",
    locality: "Noida",
    region: "Uttar Pradesh",
    slug: "forward-deployed-engineer-course-in-delhi",
    blog: "/blogs/best-forward-deployed-engineer-courses-in-delhi",
    aiCity: "/datascience/delhi/artificial-intelligence-ai-course-training-delhi",
    aiBlog: "/blogs/best-ai-courses-in-delhi",
    centre: FDE_CENTRES.delhi,
    lab: FDE_LABS.delhi,
    // 56 characters, keyword first
    title: "Forward Deployed Engineer Course in Delhi NCR | Learnbay",
    description: "Join Learnbay's FDE course in Delhi NCR: 12 months of live online classes on taking AI into real client systems. See the fees, EMI, syllabus and placement.",
    ogDescription: "Forward deployed engineer training for professionals in Delhi, Noida and Gurugram, taught live online: discovery, builds and go-live inside client systems. Certified by IIT Patna, IBM and Microsoft, with placement assistance.",
    ogImage: OWN("/images/blog/fde-course-delhi-og.webp"),
    keywords: [
        "forward deployed engineer course in Delhi",
        "FDE course in Delhi",
        "FDE training in Delhi",
        "forward deployed engineer course in Delhi NCR",
        "FDE course in Noida",
        "FDE course in Gurgaon",
        "forward deployed engineer course with placement",
        "FDE course fees in Delhi",
        "forward deployed engineer certification",
        "forward deployed engineer jobs in Delhi NCR",
    ],
    updated: "2026-12-04",
    // 90 NCR localities, each PIN checked against India Post data or two agreeing directories (4 Dec 2026)
    areas: ["Connaught Place [110001]", "Karol Bagh [110005]", "Patel Nagar [110008]", "Hauz Khas [110016]", "Green Park [110016]", "Saket [110017]", "Malviya Nagar [110017]", "Vikas Puri [110018]", "Tilak Nagar [110018]", "Nehru Place [110019]", "Kalkaji [110019]", "Chittaranjan Park [110019]", "Alaknanda [110019]", "Okhla Industrial Area [110020]", "Lajpat Nagar [110024]", "Defence Colony [110024]", "New Friends Colony [110025]", "Sukhdev Vihar [110025]", "Jasola Vihar [110025]", "Punjabi Bagh [110026]", "Rajouri Garden [110027]", "Subhash Nagar [110027]", "Safdarjung Enclave [110029]", "Pitampura [110034]", "Netaji Subhash Place [110034]", "Saraswati Vihar [110034]", "Mahipalpur [110037]", "Greater Kailash [110048]", "Kailash Colony [110048]", "Ashok Vihar [110052]", "Vasant Vihar [110057]", "Janakpuri [110058]", "Uttam Nagar [110059]", "Paschim Vihar [110063]", "East of Kailash [110065]", "Munirka [110067]", "Vasant Kunj [110070]", "Dwarka Sector 6 [110075]", "Sarita Vihar [110076]", "Dwarka Sector 16C [110078]", "Rohini [110085]", "Prashant Vihar [110085]", "Shalimar Bagh [110088]", "Mayur Vihar Phase 1 [110091]", "Patparganj [110091]", "Laxmi Nagar [110092]", "IP Extension [110092]", "Preet Vihar [110092]", "Mayur Vihar Phase 3 [110096]", "Noida Sector 3 [201301]", "Noida Sector 12 [201301]", "Noida Sector 15 [201301]", "Noida Sector 16 [201301]", "Noida Sector 18 [201301]", "Noida Sector 27 [201301]", "Noida Sector 63 [201301]", "Noida Sector 30 [201303]", "Noida Sector 37 [201303]", "Noida Sector 41 [201303]", "Noida Sector 45 [201303]", "Noida Sector 34 [201307]", "Noida Sector 55 [201307]", "Noida Sector 62 [201309]", "Noida Sector 125 [201313]", "Noida Sector 132 [201304]", "Noida Sector 142 [201305]", "Noida Phase 2 [201305]", "Knowledge Park I [201310]", "Alpha Greater Noida [201310]", "Pari Chowk [201310]", "Surajpur Industrial Area [201306]", "Bisrakh [201306]", "Gurgaon Sector 17 [122001]", "South City I [122001]", "DLF Cyber City [122002]", "Golf Course Road [122002]", "MG Road Gurgaon [122002]", "Sikanderpur [122004]", "Gurgaon Sector 44 [122003]", "DLF Phase 2 [122008]", "DLF Phase 3 [122010]", "Udyog Vihar [122016]", "Sohna Road [122018]", "IMT Manesar [122052]", "Indirapuram [201014]", "Vaishali [201019]", "Vasundhara [201012]", "Kaushambi [201012]", "Raj Nagar Extension [201017]", "NIT Faridabad [121001]"],
    reviewShuffle: 19,
    h1City: "Delhi NCR",
    h1Span: "for Working Engineers",
};
const C = DELHI;
const AI_DEL = C.aiCity;
// Sources, each read on 4 Dec 2026
// Business Today, 18 Feb 2026, citing CBRE: Delhi-NCR 24.8% of India's AI job listings on Naukri (Bengaluru 25.4%)
const CBRE_AI_JOBS = "https://www.businesstoday.in/amp/tech-today/news/story/ai-jobs-bengaluru-leads-delhi-ncr-follows-as-ai-hiring-clusters-in-two-key-indian-hubs-says-report-516832-2026-02-18";
// OpenAI, 18 Feb 2026: "existing presence in New Delhi"
const OPENAI_INDIA = "https://openai.com/index/openai-for-india/";
// CXOToday, 4 Nov 2026, citing FDE Academy's talent study: Delhi NCR 13% of India's FDE talent
const CXO_TALENT = "https://cxotoday.com/media-coverage/bengaluru-leads-while-hyderabad-emerges-as-a-growing-fde-hub-study-by-fde-academy/";
// CXOToday, 3 Aug 2026, citing CIEL HR: Delhi-NCR second after Bengaluru for FDE demand; demand up 130%
const CXO_CIEL = "https://cxotoday.com/ai/ai-boom-fuels-130-surge-in-demand-for-forward-deployed-engineers-ciel-hr/";
// Live NCR FDE roles: MongoDB (Gurugram), GlobalLogic (Noida, Gurgaon), SquadStack (Noida), Spyne (Gurugram)
const MONGODB_FDE = "https://www.mongodb.com/careers/job/?gh_jid=8153125";
const GLOBALLOGIC_FDE = "https://www.globallogic.com/careers/forward-deployed-engineer-irc300053/";
/* ---------- local blocks (same shapes and facts as the kit's, worded for this page) ---------- */
/** admission: the brochure's steps (eligibility test, profile screening, admission) and the weekly hours */
const JOIN = [
    { k: "h2", t: "How to Join the FDE Course in Delhi" },
    {
        k: "ol",
        items: [
            [k("Book a demo session:"), " a counsellor takes you through fees, EMI choices and batch timings, online or in Noida, and you sit in on a live class."],
            [k("Take the eligibility test:"), " a quick test that tells both of us you are ready to begin."],
            [k("Profile screening:"), " Learnbay reviews your background and what you want next. Scholarships, worth up to 25%, are decided in this same review."],
            [k("Admission:"), ` reserve a seat in a weekday or weekend batch, then settle the ${FEE} fee, in one go or from ${MONTHLY}/month through no-cost EMI.`],
        ],
    },
    {
        k: "p",
        r: [
            "Time to budget: a weekday learner logs roughly 10 live hours each week (Monday-Thursday, 8:00-10:30 PM IST); a weekend learner logs about 8 (Saturday-Sunday, 8:00 AM-12:00 PM IST). Projects need hours beyond that.",
        ],
    },
];
const WHY_CARDS = {
    k: "cards",
    items: [
        { icon: "briefcase", title: "Trained for the client room", body: "Discovery calls, scoping, demos and handovers, rehearsed on real briefs." },
        { icon: "rocket", title: "80+ guided projects", body: "Extended by AI Co-Lab builds with AI startups, and room for a BYOP project of your own." },
        { icon: "layers", title: "Production, not just prototypes", body: "Cloud, Kubernetes, LLMOps and AIOps, until your build runs live." },
        { icon: "users", title: "1:1 mentor support", body: "A named project mentor, and doubt-clearing sessions on demand." },
        { icon: "infinity", title: "3-year Flexi Pass", body: "Unrestricted access to classes and material for 36 months." },
        { icon: "award", title: "IIT Patna, IBM, Microsoft", body: "A trio of certificates employers recognise, with an AI Co-Lab project certificate on top." },
    ],
};
const WHO_CARDS = {
    k: "cards",
    items: [
        { icon: "cpu", title: "Software developers", body: "Backend and full-stack people keen to build client-facing AI and ship it." },
        { icon: "layers", title: "Architects and admins", body: "Solution architects and sysadmins heading towards AI deployment work." },
        { icon: "chat", title: "Support engineers", body: "Implementation and support staff whose day already involves clients." },
    ],
};
const FIT = {
    k: "fit",
    yes: ["A year or more in IT is already behind you", "Talking to clients appeals to you as much as code", "You want your AI live in production, not left as a prototype", "You would rather leave with a portfolio than only a certificate"],
    no: ["IT work is still ahead of you", "A job promise inside 3 months is what you want", "Recorded videos are all you are looking for"],
};
/* ---------- sections ---------- */
const about = [
    { k: "h2", t: "Inside the Forward Deployed Engineer Course in Delhi NCR" },
    {
        k: "p",
        r: [
            "Learnbay's ",
            k("forward deployed engineer course in Delhi"),
            " is a 12-month program taught live online to people already in IT jobs, whether you log in from Connaught Place, Noida Sector 62 or DLF Cyber City. It follows the syllabus of Learnbay's ",
            link("FDE program for working engineers", FDE_PROGRAM),
            ". As an AI forward deployed engineer course in Delhi NCR, what it drills is the step widely seen as enterprise AI's hardest: getting a demo off the laptop and into a client's production stack, then keeping it standing. You leave with three things a hiring panel can inspect:",
        ],
    },
    {
        k: "cards",
        items: [
            { icon: "rocket", title: "A live client deployment", body: "Tested, running inside a client system and documented in a handover pack." },
            { icon: "file", title: "A costed proposal", body: "Written up after you run a live discovery session with a stakeholder panel." },
            { icon: "zap", title: "The 48-hour build", body: "Brief in hand on day one, a working demo in front of reviewers by day two." },
        ],
    },
    {
        k: "p",
        r: [
            k("At a glance:"),
            ` 12 modules across 4 terms and a Demo Day capstone, delivered as 400+ live class hours over 12 months (around 10 hours weekly on weekday batches, 8 on weekend ones). Fee: ${FEE}, or from ${MONTHLY}/month with no-cost EMI. Certificates: IIT Patna, IBM and Microsoft. With classes online, the NCR commute drops out of the picture; the Noida Sector 3 centre hosts optional classroom labs and counselling visits.`,
        ],
    },
    {
        k: "note",
        r: [
            k("Why now:"),
            " In CBRE's reading of Naukri listings, Delhi-NCR held 24.8% of India's AI jobs, second to Bengaluru by a narrow gap (",
            src("CBRE, via Business Today, Feb 2026", CBRE_AI_JOBS),
            "). OpenAI already has a presence in New Delhi (",
            src("OpenAI", OPENAI_INDIA),
            "). And across the country, Forward Deployed Engineer postings rose close to 19-fold from June 2025 to June 2026 (",
            src("Indeed data, via Analytics India Magazine", AIM_POSTINGS),
            ").",
        ],
    },
    { k: "h2", t: "What Does a Forward Deployed Engineer Do on the Job?" },
    {
        k: "p",
        r: [
            "An FDE (Forward Deployed Engineer) is the engineer posted on the client's side of the table. Where a product engineer serves many users with one product, an FDE shapes one AI system to fit one client: their data, their security rules, their people. Palantir put the job title on the map, and firms rolling out AI now recruit for it under that exact name.",
        ],
    },
    {
        k: "ul",
        items: [
            [k("Discover:"), " sit down with business owners, find what is really broken and cost an AI answer to it."],
            [k("Build:"), " hook retrieval, agents and APIs into the client's existing stack and data."],
            [k("Ship:"), " pass security sign-off and run the system in production, watched and within budget."],
            [k("Hand over:"), " upskill the client's team, document runbooks and track the result for the business."],
        ],
    },
    { k: "h2", t: "Is an FDE Career in Delhi NCR Worth It in 2027?" },
    {
        k: "p",
        r: [
            "Short answer: yes. CIEL HR ranks Delhi-NCR just after Bengaluru for FDE demand and puts the national rise in that demand at 130% (",
            src("CIEL HR, via CXOToday, Aug 2026", CXO_CIEL),
            "). The region accounts for 13% of India's FDE talent pool, according to an FDE Academy study (",
            src("FDE Academy study, via CXOToday, Nov 2026", CXO_TALENT),
            "), so an engineer with client deployments on record is still easy to notice. Hiring is spread out, too: Gurugram, Noida and New Delhi each had FDE roles advertised on 4 December 2026.",
        ],
    },
    {
        k: "stats",
        items: [
            { value: "24.8%", label: "slice of India-wide AI job listings on Naukri held by Delhi-NCR (CBRE)" },
            { value: "2nd", label: "Delhi-NCR's national position for FDE demand, with Bengaluru first (CIEL HR)" },
            { value: "19x", label: "jump in Indian FDE job ads, June 2025 to June 2026 (Indeed)" },
        ],
        note: "Figures are market data from the sources linked above, not Learnbay outcomes.",
    },
    ...modes(C, "Batches differ only in timing: weekdays or weekends, our FDE training in Delhi shares its syllabus, mentors and projects across both, so let your office hours decide."),
    ...JOIN,
];
const why = [
    { k: "h2", t: "Why Learnbay for FDE Training in Delhi NCR?" },
    {
        k: "p",
        r: [
            "In an FDE interview, the question is what you have put into production, not how many lectures you have finished. That is why Learnbay's ",
            k("FDE training in Delhi"),
            " closes each module on a project and gives its final stage to client work, moving from discovery to prototype, pilot and handover.",
        ],
    },
    {
        k: "p",
        r: [
            "We set the published syllabi of the ",
            link("FDE programs Delhi learners can enrol in", C.blog),
            " next to each other, IIT Delhi's continuing education certificate included, and compared them module by module. Learnbay's alone devoted a whole module to every one of the seven areas FDE interviewers probe: RAG, MCP-based agents, fine-tuning, deployment with monitoring, security, AI system design, and client work from discovery through to handover.",
        ],
    },
    WHY_CARDS,
    { k: "h3", t: "Who Should Join the FDE Course in Delhi?" },
    WHO_CARDS,
    {
        k: "p",
        r: ["Want a broader software career with GenAI in it? The ", link("SDE Master Program in GenAI and Agentic AI", "/artificial-intelligence/sde-master-program-genai-agentic-ai"), " may suit you better."],
    },
    { k: "h3", t: "Does This Program Suit You?" },
    FIT,
    { k: "p", r: ["Not in IT yet? The ", link("AI course in Delhi", AI_DEL), " or the no-code ", link("Applied AI Practitioner Program", "/artificial-intelligence/applied-ai-practitioner-program"), " is the better first step."] },
    { k: "h3", t: "FDE, Solutions Engineer or AI Engineer: How the Roles Differ" },
    ROLES_TABLE,
    {
        k: "p",
        r: [
            "Does the AI engineer column describe you better? Then look at the ",
            link("AI Engineering Master Program", "/ai-engineering-master-program"),
            " and the ",
            link("Generative AI and Machine Learning Program for Tech Professionals", "/datascience/artificial-intelligence-certification-course"),
            ".",
        ],
    },
    { k: "h3", t: "How Learnbay Compares with Other FDE Programs" },
    VS_TABLE,
    { k: "h3", t: "Watch: The Checks Learnbay Uses to Rank Programs" },
    VIDEO("Learnbay reviews eight FDE courses available in India and says plainly who each one does not suit."),
    { k: "button", label: "Read the Delhi FDE Course Comparison", href: C.blog },
];
const placement = [
    ...placementCore(C, "Placement Assistance with the Forward Deployed Engineer Course in Delhi", [
        "Placement help runs alongside your classes instead of waiting for the final module. Learnbay's ",
        k("FDE course with placement"),
        " assistance covers:",
    ]),
    { k: "p", r: ["Graduates can go after ", k("forward deployed engineer jobs in Delhi NCR"), " with titles like these:"] },
    ROLES_LIST,
    {
        k: "p",
        r: [
            "On 4 December 2026, NCR employers advertising FDE roles included MongoDB for Gurugram (",
            src("MongoDB careers", MONGODB_FDE),
            "), GlobalLogic for Noida and Gurgaon (",
            src("GlobalLogic careers", GLOBALLOGIC_FDE),
            "), SquadStack for Noida and Spyne for Gurugram. Learnbay's ",
            link("rundown of high-value AI careers", "/blogs/ai-jobs-in-india"),
            " lists more.",
        ],
    },
    { k: "p", r: ["Before applying, run through the ", link("GenAI skills employers look for", "/blogs/top-generative-ai-skills-for-genai-practitioners"), "."] },
    ...salary("Which number you see depends on who is counting. Job-platform data, which people report themselves, runs lower; staffing firms put a higher price on engineers who can point to client deployments:"),
];
/* ---------- FAQ (the kit's core questions, answered in this page's own words) ---------- */
const CITY_FAQ = [
    { q: "What is a forward deployed engineer?", a: "The engineer a company sends to work with a client until an AI system runs in that client's real environment: scoping the problem, building on their data and systems, deploying securely and handing over to their team." },
    { q: "Are forward deployed engineers in demand in Delhi NCR?", a: "Yes. By CIEL HR's ranking (reported by CXOToday, August 2026) the region comes second in India for FDE demand, behind Bengaluru, and in CBRE's February 2026 analysis it held 24.8% of the country's AI job listings on Naukri. FDE vacancies were open in Gurugram, Noida and New Delhi on 4 December 2026." },
    { q: "Which companies hire forward deployed engineers in Delhi NCR?", a: "Live NCR openings on 4 December 2026 came from MongoDB in Gurugram, GlobalLogic in Noida and Gurgaon, SquadStack in Noida and Spyne in Gurugram. Earlier that year, Google Cloud, Salesforce, Leena AI and Credgenics had FDE hiring in Gurugram or Noida too." },
    { q: "Can I join the course from Noida or Gurugram?", a: "Yes, and from anywhere else in NCR. Classes are live online, so there is no daily travel. Anyone who wants a face-to-face chat first can book a counsellor at the Noida Sector 3 centre, which also runs optional classroom labs for project work." },
    { q: "How can I become a forward deployed engineer in Delhi?", a: "Begin with 1+ year of software work. Add GenAI, enterprise RAG and agents, then cloud deployment and AI security, and get practice at discovery, scoping and handover through projects worth showing. Over 12 live online months, Learnbay's FDE course in Delhi takes you through each of these, backed by mentor reviews and placement support." },
    { q: "What should a good forward deployed engineer course in Delhi include?", a: "Live classes; deployment and security inside the syllabus; graded client work, discovery and handover included; and placement support. Learnbay's Delhi FDE comparison lays out the programs NCR learners can join, along with their fees and syllabi." },
];
const COURSE_FAQ = [
    { q: "What does FDE stand for?", a: "It is short for Forward Deployed Engineer, meaning an engineer who goes into a client's environment and stays until a working AI system is built, deployed and handed over." },
    { q: "Are the FDE classes in Delhi live or recorded?", a: "Every class is live and mentor-led, held online, so where you are in NCR does not matter. Miss one and the 3-year Flexi Pass covers you: sit the same topic again with a later live batch." },
    { q: "How much time per week should I set aside for the course?", a: "Weekday batch: about 10 live hours a week, as 2.5-hour sessions on Monday to Thursday evenings. Weekend batch: about 8, as 4-hour sessions on Saturday and Sunday mornings. Projects take time on top." },
    { q: "What are the admission steps for the course in Delhi?", a: `Four steps: a demo session, a short eligibility test, a profile screening, then admission, where you pick a weekday or weekend batch and pay ${FEE}, or from ${MONTHLY}/month on no-cost EMI.` },
    { q: "What will the course teach me?", a: "Software and full-stack engineering with testing come first. Then generative AI and LLMs, enterprise RAG, agentic AI, cloud deployment backed by LLMOps and AIOps, security with disaster recovery, AI system design and client solution engineering. One specialisation (Software & SaaS, Data & Analytics, or Cloud & Enterprise) rounds it off, and the optional Python bridge and DSA track are included." },
    { q: "What is the duration of the course?", a: "12 months in total, with 400+ hours of live classes led by mentors. Weekday sessions: Monday-Thursday, 8:00-10:30 PM IST. Weekend sessions: Saturday-Sunday, 8:00 AM-12:00 PM IST." },
    { q: "Who is eligible for the course in Delhi?", a: "IT professionals with a year or more of experience and hands-on coding. Typical learners are software engineers, backend and full-stack developers, cloud and DevOps engineers, data and ML engineers, and solutions or platform engineers. Entry is by a brief eligibility test, then a profile screening." },
    { q: "Can freshers become forward deployed engineers?", a: "Not on this course: at least 1 year of IT experience is required, as FDE work presumes you have already worked on real systems. A common route for freshers is a programming or AI foundation course, then an IT role." },
    { q: "Do I need coding experience for the course?", a: "You do. You should already write code in Python, Java or Node.js and have shipped software such as APIs, databases or cloud systems. You need no background in AI or ML. Engineers from Java, JavaScript, C# or Go can take the optional 4-week Python bridge to reach production-ready Python." },
    { q: "Is the course in Delhi online or offline?", a: `Live online throughout: classes, project reviews and mentor time. That lets anyone in Delhi NCR join. The ${C.centre.area} centre adds optional classroom labs for face-to-face project sessions with mentors, and counselling in person, to see the syllabus and plan fees before enrolling.` },
    { q: "Are there weekend FDE classes in Delhi?", a: "Yes, a live online weekend batch runs on Saturdays and Sundays, 8:00 AM-12:00 PM IST, so your weekday job is not affected." },
    { q: "How big is each FDE batch?", a: "A batch has 25 seats, small enough for mentors to reach every learner." },
    { q: "Forward deployed engineer or solutions engineer: what separates them?", a: "Solutions engineers mostly demo, persuading a buyer that the product fits. Forward deployed engineers build: they put the working system inside the client's environment, deploy it and pass it on to the client's team." },
    { q: "Which certificates come with the course?", a: "IIT Patna (certification in collaboration with Vishlesan I-Hub Foundation), IBM (Generative AI Certification, on completion), Microsoft (Azure AI Fundamentals) and AI Co-Lab (a project certificate for industry work with partner AI startups)." },
    { q: "What if I miss a few classes?", a: "Join the same topic with a later batch. Your 3-year Flexi Pass keeps classes and material unlimited for that period." },
    { q: "Where is Learnbay's centre in Delhi NCR?", a: `${C.centre.address}. ${C.centre.reach} Teaching is live online; the centre hosts the optional classroom labs and counselling visits.` },
];
const FEES_FAQ = [
    { q: "What is the FDE course fee in Delhi?", a: `${FEE} for the Forward Deployed AI Engineer Program, payable in EMIs from ${MONTHLY} a month, with scholarships of up to 25% after a profile review.` },
    { q: "Can the fee be split into EMIs?", a: `It is. Choose a 6, 9 or 12-month no-cost EMI plan; instalments start at ${MONTHLY} a month.` },
    { q: "Is there a scholarship for the course?", a: "Up to 25% off the fee, awarded after Learnbay reviews your profile." },
    { q: "What is the 3-year Flexi Pass?", a: "Three years in which you can attend live classes and use the material as often as you like, revisiting topics whenever the AI stack shifts." },
    { q: "What is the refund policy?", a: "Learnbay's refund and cancellation policy applies; read it at learnbay.co/refund-cancellation-policy." },
];
const PLACEMENT_FAQ = [
    { q: "Is placement assistance part of the FDE course in Delhi?", a: "Yes. You get unlimited referrals to 350+ hiring partners, 5+ mock interviews, an ATS-ready resume from the AI Resume Lab and Career Desk support for 3 years. No course can guarantee a job." },
    { q: "What is the forward deployed engineer salary in India?", a: "Glassdoor's self-reported figure is an average base near ₹12 LPA, ranging ₹9-16 LPA (28 salaries, January 2026). TeamLease Digital quotes ₹18-25 LPA for entry-level FDEs and up to ₹85 LPA or more for senior roles. Treat these as market figures, not Learnbay outcomes." },
    { q: "How many mock interviews will I get?", a: "5+, each led by an industry expert: technical, system design and client simulation rounds, every one followed by feedback." },
    { q: "What salary hike do Learnbay alumni report?", a: "A 129% average salary hike, as self-reported by Learnbay alumni. It is indicative only; a past record is no guarantee." },
    { q: "How do job referrals work?", a: "Learnbay forwards your profile directly to employers, as often as needed, across 350+ hiring partners. Each referral is matched to your skills and domain, and they include roles not advertised on job boards." },
];
const PROJECTS_FAQ = [
    { q: "How do FDE projects work for Delhi learners?", a: "They run live online. A dedicated project mentor checks each milestone, and every project goes from a client need to a deliverable worth showing." },
    { q: "What will I build in the course?", a: "Across four terms, 80+ guided projects, 8 of them capstone and client-scenario projects, among them a customer-support voice AI agent working in real time and a bank's permission-aware knowledge copilot, then a capstone you defend at Demo Day. That adds up to 350+ project hours, and each module carries hands-on labs." },
    { q: "Can I choose my capstone project?", a: "You can: pick 1 of 5 industry briefs, from insurance, healthcare, manufacturing and the public sector to energy and utilities. AI startup projects via AI Co-Lab and Bring Your Own Project (BYOP) are open to you as well." },
    { q: "What is AI Co-Lab?", a: "Learnbay's open learning platform for real-time FDE and agentic AI projects, built with AI startups around real business problems." },
];
const FAQ = [
    { id: "course", label: "Course", items: [...CITY_FAQ, ...COURSE_FAQ] },
    { id: "fees", label: "Fees & Scholarship", items: FEES_FAQ },
    { id: "placement", label: "Placement", items: PLACEMENT_FAQ },
    { id: "projects", label: "Projects & Specialisations", items: PROJECTS_FAQ },
];
export function applyFdeDelhi(d) {
    const page = buildFdeCity(d, C, {
        hero: {
            eyebrow: "Delhi NCR · Live Online FDE Program",
            lede: [
                "Live ",
                k("FDE training in Delhi"),
                " for engineers across NCR who want to own the step from AI prototype to client go-live. The forward deployed engineer course packs in 80+ guided projects, certificates from IIT Patna, IBM and Microsoft, and placement support.",
            ],
        },
        sections: {
            about,
            why,
            specialisation: specialisation(C, [
                "Core modules are common to all; specialisation follows. With your mentor, choose the elective closest to the clients you want to work for after your ",
                k("forward deployed engineer training in Delhi"),
                ".",
            ]),
            certification: certification("FDE Certification in Delhi from IIT Patna, IBM and Microsoft"),
            syllabus: syllabus(C, "What the FDE Course in Delhi Teaches: 2027 Syllabus", "12 modules sit across 4 terms (one is an optional Python bridge), joined by an optional DSA track and a Demo Day capstone, all within 400+ hours of live teaching. Open any module to read what it teaches and the chapters inside it; the complete topic list for each is on the main FDE page."),
            tools: tools("tools and frameworks drawn from the syllabus, running from Python and APIs up to Kubernetes-hosted agents in client clouds."),
            placement,
            projects: projects("Real-World FDE Projects for Learners in Delhi NCR", "Notebooks do not get FDE offers; deployments do. The projects below are the FDE program's own, from 80+ guided projects that include 8 capstone and client-scenario projects, with the capstone drawn from 5 industries, for 350+ project hours per learner. Each one opens on a client problem and closes on a deliverable you can demo.", { ids: FDE_CITY_PROJECTS.delhi, note: FDE_CITY_PROJECT_NOTE.delhi }),
            centre: centre(C, "Optional Classroom Labs and Counselling at Our Noida Centre, Delhi NCR", [
                "Every FDE class takes place live online. If you want more time face to face, our ",
                k("Noida Sector 3 centre"),
                " runs optional classroom labs for project sessions with mentors, and takes booked counselling visits, where you can go through the syllabus, fees and EMI and pick a batch that fits around work.",
            ]),
            guides: guides(C, "Still shortlisting, or sketching out your route into forward deployed engineering? These Learnbay reads compare courses, map careers and list the skills interviewers test.", [
                { label: "Data Science Course in Delhi", href: "/datascience/delhi/data-science-course-training-in-delhi" },
                { label: "Machine Learning Course in Delhi", href: "/datascience/delhi/machine-learning-course-training-in-delhi" },
                { label: "Full Stack Developer Course in Delhi", href: "/fullstack/delhi/full-stack-software-developer-course-in-delhi" },
            ]),
        },
        faq: FAQ,
        courseDescription: "Forward Deployed Engineer training for Delhi NCR's IT professionals, live online and built around projects: scope, build and deploy AI in client systems with GenAI, enterprise RAG, agentic AI, LLMOps and client solution engineering. Certificates from IIT Patna, IBM and Microsoft; placement assistance included.",
        related: [
            { label: "The Full FDE Program", href: FDE_PROGRAM },
            { label: "Learnbay AI Course, Delhi", href: AI_DEL },
            { label: "Delhi FDE Courses Compared", href: C.blog },
            { label: "Learner Project Showcase", href: "https://student-projects.lbayms.in/", external: true },
            { label: "AI Co-Lab Startup Work", href: CO_LAB },
        ],
        closing: {
            title: "Unsure where you stand? Run a 10-minute AI skill gap check.",
            body: "In 10 minutes, an online test maps your skills against the forward deployed engineer role. If you would sooner talk first, WhatsApp us, phone us or visit the Noida centre.",
            related: ["Shortlisting FDE programs? See ", link("our comparison of Delhi FDE courses", C.blog), ". After a wider AI path? Look at the ", link("Delhi AI course", AI_DEL), "."],
        },
        moduleBodies: FDE_CITY_MODULE_BODIES.delhi,
        areasLede: "Professionals from Delhi, Noida, Greater Noida, Gurugram, Ghaziabad and Faridabad attend our live online FDE classes, and optional classroom labs and counselling visits happen at the Noida centre.",
    });
    // this page's own wording, project briefs, list order and reviews (client, 7 Dec 2026: 70%+ unique)
    return applyFdePack(page, { pack: PACK, local: LOCAL, seed: C.reviewShuffle, baseProjects: FDE_PROJECTS, reviews: FDE_REVIEWS.delhi, programHref: FDE_MAIN,
        // this city's own questions; the rest are answered once on the India page (client, 9 Dec 2026)
        cityFaq: {
            label: "FDE Course in Delhi NCR",
            sub: "Local answers for Delhi NCR: the centre, classroom labs, fees and the FDE job market",
            keep: [
                "Are forward deployed engineers in demand in Delhi NCR?",
                "Which companies hire forward deployed engineers in Delhi NCR?",
                "Can I join the course from Noida or Gurugram?",
                "What should a good forward deployed engineer course in Delhi include?",
                "Is the course in Delhi online or offline?",
                "Where is Learnbay's centre in Delhi NCR?",
                "What is the FDE course fee in Delhi?",
            ],
        },
    });
}
