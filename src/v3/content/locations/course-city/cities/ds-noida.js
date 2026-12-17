import { FDE_CENTRES } from "../../pilot/fde-centres";
import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
import { COURSE_PAGES } from "../links";
/**
 * Data Science Course in Noida: the live URL /datascience/india/data-science-course-training-in-noida (indexed, kept as
 * it is). Sells the Data Science and GenAI Program (course-ds.ts). Learnbay's Delhi NCR centre IS in Noida (Sector 3,
 * FDE_CENTRES.delhi), so this page leads on the local centre, Noida's sectors, the metro and Noida employers; the Delhi
 * NCR DS page covers the wider region and Gurugram. The two are linked to each other once.
 *
 * Keywords (Semrush India, Keyword Owners sheet, 1,710/month): data science course in Noida, data science courses in
 * Noida, data science training in Noida, data science institute in Noida, data science course fees in Noida.
 *
 * Live page claims (data/datascience__india__data-science-course-training-in-noida.json, read 9 Dec 2026):
 * CARRIED
 * - IBM collaboration; IBM course and capstone project certificates: kit certificates (IBM, capstone). Client, 10 Dec
 *   2026: IBM is the only certificate partner named on data science pages.
 * - 1:1 doubt sessions, "Designed for professionals", "Job-ready with interview support": modes, who cards, placement.
 * - GenAI-rich syllabus (Python for GenAI, Foundation for GenAI, Advanced Generative AI): kit modules, genai section.
 * - Live instructor-led training by industry mentors: why cards.
 * - Real-time projects (the page says 12+, and 10-12+ in its FAQ) and capstones in your domain, chosen by elective, in
 *   groups with a mentor; Bring Your Own Project: "8 to 15 live industry projects and 2 to 3 capstones" (the brief's
 *   wording for every DS city page, which covers both live figures), why intro, cards and a BYOP FAQ.
 * - Domain electives (BFSI, Healthcare, Marketing, Supply Chain, Manufacturing, HR), open to learners with 6+ months of
 *   work experience: kit keeps the live list; domain intro.
 * - Eligibility (bachelor's degree, IT or non-IT): who cards; full eligibility is a shared question on the hub.
 * - Classroom and online sessions, hybrid learning, weekday or weekend batches, "data science offline course in Noida":
 *   modes, centre section and an offline FAQ.
 * - Placement assistance for eligible learners (70% in assessments), mock interviews, resume building, LinkedIn profile
 *   review, referrals: placement lead and bullets, why cards.
 * - 1000+ alumni working soon after the course; 300+ moved into data science project lead or manager roles after the
 *   program for managers and leaders: placement lead.
 * - Recorded sessions if you miss a class; batch groups with mentors on the Learnbay app; 24/7 learner support:
 *   modes and a local FAQ.
 * - ₹1,20,000 + 18% GST, up to 25% scholarship; no-cost EMI and interest-less loans within 12 months: kit fee block,
 *   answer and fee FAQ ("0% interest loan"; the client rule bars the usual word).
 * - Roles (Data Analyst, Data Scientist, Data Engineer, AI Engineer and more): kit roles list.
 * - Alumni stories, reviews, support block, phone: kept by the kit from the live data.
 * - Group discount, refund policy, mentor change, job assistance period: shared questions, left to the data science
 *   course in India hub, linked from this page's FAQ.
 * LEFT OUT
 * - "Best Online Data Science Course in Noida" (H1) and "Best ..." meta title: "best" belongs to comparison blogs.
 * - "9-13 months" and "₹1,20,000 to ₹1,59,000": span several programs; this page sells the 9-month ₹1,20,000 program.
 * - "two course completion certificates from IBM & MS": Microsoft is not a certificate of this program (course-ds.ts);
 *   flagged for the client. "3 to 4 certifications": the program's two (IBM, capstone) are shown.
 * - "Career Service PRO: placement support for three years" and "six 1:1 mock interviews with any of the 450+ MNCs": the
 *   same page says job assistance runs 1 year, and the site-wide figure is 350+ hiring partners. Flagged for the client;
 *   mock interviews, resume and LinkedIn review are kept.
 * - "100% placement assist" (meta): kept as placement assistance for eligible learners; "100%" could read as a promise.
 * - "15%-20% discount for early birds": replaced by the current up to 25% scholarship on profile review.
 * - Old project cards (Samsung, IBM HR, Amazon, BMW): the kit keeps the live page's own cards (DS_COURSE.projects is null).
 */
// Sources, each read on 9 Dec 2026 unless marked
// Indeed India, live count on 9 Dec 2026: "400" data scientist vacancies in Noida; page one: Moody's (two), Optum (two),
// myKaarma, Amity University, Gujarat Fluorochemicals, Webkype; Greater Noida also listed
const INDEED_NOIDA = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Analytics India Magazine, 8 Jul 2026: Noida about 200-250 GCC companies (technology, finance, enterprise services);
// Adobe, Oracle, Samsung, HCL, Tech Mahindra, Wipro, Coforge, Genpact named; UP GCC Policy target 500 GCCs by 2031;
// incentives: 100% stamp duty and registration exemption, 50% off land allotment, capital subsidy up to ₹25 crore;
// Japanese manufacturers concentrated in the Noida-Greater Noida belt; Invest UP MoU with TeamLease; a founder quoted
// on 200,000+ STEM graduates a year in Uttar Pradesh
const AIM_NOIDA = "https://analyticsindiamag.com/ai-features/will-uttar-pradeshs-gcc-ambitions-have-a-hard-stop-at-noida/";
// Analytics India Magazine, 8 May 2026: Adobe opens its 7th India office (3rd in Uttar Pradesh) in Sector 129, Noida,
// for 700+ people in engineering and customer-facing roles
const AIM_ADOBE = "https://analyticsindiamag.com/ai-news/adobe-opens-7th-india-office-in-noida";
// JLL, Delhi NCR Grade A office, Q2 2026 (published 14 Aug 2026): Noida 30% of net absorption (Delhi FDE page source)
const JLL_Q2 = "https://research.jllapsites.com/appd-market-report/q4-2025-office-delhi/";
// NBM&CW, 24 Jul 2026, Colliers India: Noida Expressway, Navi Mumbai and Hinjewadi named as emerging GCC markets where
// sub and near-dollar rentals can lift GCC uptake; BFSI 22% of GCC demand since 2021
const COLLIERS = "https://www.nbmcw.com/news/reports-insights/gcc-demand-to-expand-beyond-technology-sector-colliers-india.html";
// Wikipedia, Aqua Line (Noida Metro): Noida Sector 51 to Depot Station (Greater Noida), 21 stations, 29.7 km,
// interchange with the Delhi Metro at Noida Sector 52
const AQUA = "https://en.wikipedia.org/wiki/Aqua_Line_(Noida_Metro)";
// Wikipedia, Blue Line (Delhi Metro): Noida stations Sector 15, 16, 18, Botanical Garden, Golf Course, City Centre,
// Sector 34, 52, 61, 59, 62, Electronic City; Rajiv Chowk Yellow Line interchange
const BLUE = "https://en.wikipedia.org/wiki/Blue_Line_(Delhi_Metro)";
// Taggd, "Data Science Jobs in India 2026" (25 Nov 2025): the salary table in course-ds.ts
const TAGGD_DS = "https://taggd.in/blogs/data-science-jobs/";
// Wikipedia, Noida: established 17 April 1976; NOIDA Authority; 168 residential sectors (2021); about 11,000 industrial
// units (Aug 2025); IT hub naming Microsoft, Arm Holdings, HCL, Samsung, Barclays; Film City; 24.5 km Expressway; SEZ
const NOIDA_WIKI = "https://en.wikipedia.org/wiki/Noida";
// Wikipedia, Magenta Line: 50.18 km, 33 stations; Blue Line interchange at Botanical Garden
const MAGENTA = "https://en.wikipedia.org/wiki/Magenta_Line_(Delhi_Metro)";
// Taggd, Jobs in Delhi NCR (23 Dec 2025): names Greater Noida among NCR job locations and lists the Noida International
// Airport at Jewar under aviation employers.
const TAGGD_DELHI = "https://taggd.in/blogs/jobs-in-delhi/";
// Read 10 Dec 2026 (projects in demand): Wikipedia, HCLTech: headquartered in Noida; 227,181 employees (March 2026)
const HCL_WIKI = "https://en.wikipedia.org/wiki/HCLTech";
// Wikipedia, Paytm: headquarters Noida; payments, microcredit, buy now pay later, insurance
const PAYTM_WIKI = "https://en.wikipedia.org/wiki/Paytm";
// Dataquest India, 10 Jul 2018: Samsung's Noida Sector 81 factory, 35 acres, inaugurated July 2018
const DQ_SAMSUNG = "https://www.dqindia.com/samsung-creates-worlds-largest-mobile-plant-noida/";
// Optum India contact page: Noida offices in Oxygen Business Park SEZ, Plot 07, Sector 144
const OPTUM_IN = "https://www.optum.in/contact";
// NOIDA_WIKI re-read 10 Dec 2026: Paytm headquartered in Noida; mobile hub (Samsung, Xiaomi, Vivo, OPPO); Film City
// channels (Zee News, NDTV, TV Today group, Network 18, India TV)
export const DS_NOIDA_CITY = {
    course: "ds",
    place: "india",
    slug: "data-science-course-training-in-noida",
    city: "Noida",
    key: "noida",
    locality: "Noida",
    region: "Uttar Pradesh",
    centre: { ...FDE_CENTRES.delhi },
    // 58 characters, head term first, no "Best"
    title: "Data Science Course in Noida with Classroom Labs - Learnbay",
    description: "Data science course in Noida at Learnbay's Sector 3 centre: 9 months of live classes, project labs and an IBM certificate. ₹1,20,000 + GST, no-cost EMI.",
    ogDescription: "Learn data science in Noida: live online classes, a classroom lab in Sector 3 near the Blue Line, 8 to 15 live industry projects, an IBM course certificate plus a capstone certificate, and placement support.",
    keywords: [
        "data science course in Noida",
        "data science courses in Noida",
        "data science training in Noida",
        "data science institute in Noida",
        "data science course fees in Noida",
    ],
    updated: "2026-12-10",
    h1: "Data Science Course in Noida",
    h1Span: "with a Classroom Lab in Sector 3",
    // Noida-side localities with PINs, from the Delhi FDE page's verified list (India Post or two agreeing directories, 4 Dec 2026)
    areas: [
        "Noida Sector 3 [201301]", "Noida Sector 15 [201301]", "Noida Sector 16 [201301]", "Noida Sector 18 [201301]", "Noida Sector 63 [201301]",
        "Noida Sector 62 [201309]", "Noida Sector 125 [201313]", "Noida Sector 132 [201304]", "Noida Sector 142 [201305]", "Knowledge Park I [201310]",
        "Pari Chowk [201310]", "Indirapuram [201014]", "Vaishali [201019]", "Raj Nagar Extension [201017]", "Mayur Vihar Phase 1 [110091]",
    ],
    reviewShuffle: 34,
};
const C = DS_NOIDA_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science Program · Noida Sector 3 Centre",
        lede: [
            "Our ",
            k("data science course in Noida"),
            " is taught live by industry mentors, and a classroom lab in Sector 3 hosts project days. It suits IT staff, analysts and graduates working anywhere from Sector 62 to the Expressway, because every lecture also runs online.",
        ],
    },
    answer: "Learnbay's data science course in Noida runs through its Data Science and GenAI Program: nine months of live online teaching, plus optional classroom labs at our own Sector 3 centre. The fee is ₹1,20,000 + GST on no-cost EMI. Graduates earn an IBM course completion certificate and a capstone project certificate, and placement assistance is also part of the fee.",
    about: {
        h2: "Data Science Course in Noida at a Glance",
        intro: [
            "Learnbay's NCR centre is in Noida itself, in Sector 3. Lessons stay live online, but when a capstone needs a whiteboard, you can work at the lab beside a mentor. By the end, you will have built three things:",
        ],
        outcomes: [
            { icon: "zap", title: "A churn prediction model", body: "Trained, tuned and then explained on a real customer dataset." },
            { icon: "file", title: "An executive Tableau view", body: "Fed by your own SQL queries, so it is ready for a Monday review." },
            { icon: "rocket", title: "A report-reading assistant", body: "Answers questions over company reports and also cites the page it used." },
        ],
        note: [
            k("Noida in numbers:"),
            " Analytics India Magazine estimates 200-250 GCC companies in Noida, with Adobe, Oracle, Samsung, HCL and Genpact among the city's big tech names (",
            src("Analytics India Magazine on Noida, Jul 2026", AIM_NOIDA),
            ").",
        ],
        careerH2: "Does a Data Science Career Make Sense in Noida?",
        career: [
            [
                "Yes, especially for applied skills. Indeed carried about 400 data scientist openings for Noida on 9 December 2026, with Moody's, Optum and myKaarma on its first page (",
                src("Indeed listings for Noida, Dec 2026", INDEED_NOIDA),
                "). The count changes daily, so treat it as a snapshot.",
            ],
            ["Noida also took 30% of Delhi NCR's Grade A office net absorption in Q2 2026 (", src("JLL NCR absorption data, Aug 2026", JLL_Q2), "). As a result, new offices bring new analytics teams to staff."],
            [
                "Then, in May 2026, Adobe opened its seventh India office in Sector 129, sized for 700+ people in engineering and customer-facing roles (",
                src("Analytics India Magazine on Adobe, May 2026", AIM_ADOBE),
                ").",
            ],
        ],
        stats: [
            { value: "~400", label: "data scientist openings listed for Noida (Indeed)" },
            { value: "30%", label: "Noida's share of NCR Grade A take-up, Q2 2026 (JLL)" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} Indeed, JLL and Analytics India Magazine numbers are market data; they are not results of Learnbay learners.`,
    },
    modes: {
        h3: "Noida Study Options: Two Live Batches and a Lab",
        intro: "Weekday and weekend learners share mentors, modules and project briefs, so pick the one your shift allows.",
        weekday: ["Mon-Thu evenings, roughly 10 live hours a week", "Doubts cleared 1:1 with your mentor", "Batch groups on the Learnbay app for quick questions"],
        weekend: ["Sat-Sun mornings, roughly 8 live hours", "Class recordings if you miss a session", "3-year Flexi subscription, so you can repeat any topic live"],
        third: ["Capstones, project reviews and interview prep at the Sector 3 lab, if you choose", "Metro: the Blue Line's Sector 15 or Sector 16 stop"],
    },
    join: {
        h2: "Joining from Noida: Four Steps",
        steps: [
            [k("Visit or call:"), " first book a slot and come to Sector 3, or join a live demo class online."],
            [k("Check your skills:"), " next, spend 10 minutes on an online test to see where you fall short of Noida data roles."],
            [k("Talk it through:"), " then go over your career with a counsellor, settle on an elective and hear whether you qualify for a scholarship (up to 25%)."],
            [k("Enrol:"), " finally, pick your batch; the fee of ₹1,20,000 + GST is payable in one go or by no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "Weekday classes: 8:00-10:30 PM IST, Monday to Thursday. Weekend classes: 8:00 AM-12:00 PM IST. Group project time also comes on top.",
    },
    why: {
        h2: "Why Noida Learners Pick Learnbay for Data Science",
        intro: [
            ["A centre in your own city matters when projects get hard. This ", k("data science training in Noida"), " also gives you a lab you can reach by metro, alongside live online classes."],
            ["Every project group has a mentor, and the 8 to 15 live industry projects come from the domain you choose. Two to three capstones then close the course."],
        ],
        cards: [
            { icon: "layers", title: "A centre in Noida", body: "Sector 3 hosts labs, counselling visits and project reviews." },
            { icon: "rocket", title: "Mentored projects", body: "8 to 15 live projects and 2 to 3 capstones, each group guided." },
            { icon: "users", title: "Practitioner instructors", body: "Classes led live by people working in data roles." },
            { icon: "infinity", title: "Flexi for three years", body: "Rejoin any live batch until your 3-year subscription ends." },
            { icon: "chat", title: "Career service support", body: "Resume building, LinkedIn profile review and 1:1 mock interviews." },
            { icon: "award", title: "Two certificates", body: "An IBM course completion certificate, plus a capstone project certificate once your capstone is done." },
        ],
        whoH3: "Who Joins from Noida?",
        who: [
            { icon: "cpu", title: "Engineers in Noida tech firms", body: "Developers and testers moving from writing code to building models." },
            { icon: "briefcase", title: "Analysts and MIS staff", body: "Excel and SQL users who also want Python and machine learning." },
            { icon: "brain", title: "Graduates, IT or non-IT", body: "Python taught from the basics, with extra classes if you have never coded." },
        ],
        whoMore: [
            "Live in Delhi or Gurugram? The ",
            link("Data Science Course in Delhi NCR", COURSE_PAGES.ds.delhi.page),
            " page instead covers the wider region. For GenAI product building, also compare the ",
            link("AI Course in Noida", COURSE_PAGES.ai.delhi.page),
            ".",
        ],
        fitH3: "Is This Course a Match for You?",
        fit: {
            yes: ["You work in Noida or Greater Noida and want a data role", "Evenings or weekends can take 8-10 hours of study", "You like solving problems with real data", "You want a centre nearby for project days"],
            no: ["You expect placement inside 3 months", "You prefer recorded lessons only", "You cannot join group project work"],
        },
        vsH3: "How Learnbay Differs from a Typical Program",
    },
    domain: {
        h2: "Pick a Domain Elective That Suits Noida Employers",
        intro: [
            "Noida's data employers span credit ratings, payments, healthcare and manufacturing. So if you have 6+ months of work experience, an elective lets you carry that industry knowledge straight into data science.",
        ],
    },
    cert: { h2: "IBM Certification for Noida Learners", lead: "The program awards two certificates:" },
    syllabus: {
        h2: "What the Noida Batches Study",
        intro: "The syllabus first builds Python and statistics, then moves to machine learning, NLP, BI dashboards, SQL and Spark. Expand a module to see its topics.",
        bodies: [
            "Three days to meet your mentors, set up Python and then plan which Noida data roles to target.",
            "Core and advanced Python, regex, exceptions and OOP, then NumPy, Pandas and charting on messy real tables.",
            "Machine learning foundations, from regression and classification to neural networks, NLP basics and finally the BERT transformer.",
            "Large language models hands-on: prompts, Hugging Face and retrieval first, then LangChain, fine-tuning, GANs, Stable Diffusion and LLMOps.",
            "Agents that plan and act: AutoGen, CrewAI and LangGraph first, then MCP and A2A protocols, low-code tools, safety and Bedrock.",
            "Statistics for decisions, especially sampling and hypothesis tests, then EDA, clustering, boosting, SVMs, dimensionality reduction and forecasting.",
            "Natural language processing for support tickets and news copy: embeddings, seq2seq and topic models, then evaluation.",
            "Analytics and visual storytelling in Power BI and Tableau, first with DAX measures, then with polished dashboards.",
            "Relational databases first, from SQL fundamentals to analytical SQL, then MongoDB for document and NoSQL workloads.",
            "Distributed processing on Hadoop and Spark, especially for logs and transactions too big for a laptop.",
        ],
    },
    local: {
        h2: "Learning Data Science in Noida: Sectors, Employers and Your Week",
        blocks: [
            {
                k: "p",
                r: ["Noida gives you two advantages: a large and growing base of data employers, and a Learnbay centre inside the city. So here is how the local market, the metro and a working week fit around the course."],
            },
            { k: "h3", t: "Where Noida's Data Jobs Sit" },
            {
                k: "p",
                r: [
                    "In practice, Noida's office base has two broad belts. The older one runs along the Blue Line, which serves Sector 15, 16 and 18, then City Centre, Sector 52, 59, 61 and 62 and Electronic City (",
                    src("Blue Line entry, Wikipedia, Dec 2026", BLUE),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The newer belt, in contrast, follows the Noida-Greater Noida Expressway. Colliers also names the Noida Expressway among India's emerging GCC markets, where sub and near-dollar rents can lift uptake (",
                    src("Colliers India via NBM&CW, Jul 2026", COLLIERS),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "For example, Adobe's Sector 129 office, opened in May 2026 for 700+ staff, belongs to that newer growth (",
                    src("Analytics India Magazine on Adobe, May 2026", AIM_ADOBE),
                    ").",
                ],
            },
            { k: "h3", t: "Who Is Hiring Data Talent in Noida" },
            {
                k: "p",
                r: [
                    "Indeed's Noida search for data scientists, checked on 9 December 2026, opened with Moody's and Optum twice each. After that came myKaarma, Amity University, Gujarat Fluorochemicals and smaller software firms, plus one role in Greater Noida (",
                    src("Indeed listings for Noida, Dec 2026", INDEED_NOIDA),
                    ").",
                ],
            },
            {
                k: "table",
                caption: "Noida employers in the news and on job boards, Dec 2026 (market facts, not Learnbay placements)",
                rowHeads: 1,
                head: ["Employer", "Field", "Data work the field relies on", "Where we read it"],
                rows: [
                    ["Moody's", "Credit ratings and financial analytics", "Risk models, credit scoring, reporting", [src("Indeed listings for Noida, Dec 2026", INDEED_NOIDA)]],
                    ["Optum", "Healthcare services and technology", "Claims analytics, patient-risk models", [src("Indeed listings for Noida, Dec 2026", INDEED_NOIDA)]],
                    ["myKaarma", "Software for car dealerships", "Service and customer data analysis", [src("Indeed listings for Noida, Dec 2026", INDEED_NOIDA)]],
                    ["Adobe", "Software", "Product analytics and experimentation", [src("Analytics India Magazine on Adobe, May 2026", AIM_ADOBE)]],
                    ["Samsung, HCL, Genpact", "Electronics, IT services, business services", "Forecasting, process analytics, automation", [src("Analytics India Magazine on Noida, Jul 2026", AIM_NOIDA)]],
                ],
            },
            {
                k: "p",
                r: ["The field and data-work columns are general descriptions for planning your elective, not details of any company's roles. So always read the listing itself before you apply."],
            },
            { k: "h3", t: "Matching Your Elective to Noida's Employers" },
            {
                k: "ul",
                items: [
                    [k("BFSI:"), " suits credit, ratings and fintech work, for example the business Moody's runs."],
                    [k("Healthcare:"), " suits claims and patient analytics, so it sits close to Optum's field."],
                    [k("Manufacturing:"), " suits the electronics and factory base, especially Samsung and the Japanese manufacturers in the Noida-Greater Noida belt."],
                    [k("Supply Chain, E-Commerce & Retail:"), " suits logistics and retail problems, for instance the cargo and passenger data a new airport creates."],
                ],
            },
            {
                k: "p",
                r: ["These pairings are our planning guidance, based on the employers named above. Still, a mentor confirms the right elective at your profile review."],
            },
            { k: "h3", t: "The Policy Push Behind Noida" },
            {
                k: "p",
                r: [
                    "The state's GCC policy targets 500 centres by 2031. It also reaches past Noida and Greater Noida into Lucknow, Kanpur and other cities (",
                    src("Analytics India Magazine on Noida, Jul 2026", AIM_NOIDA),
                    ").",
                ],
            },
            {
                k: "ul",
                items: [
                    [k("Incentives:"), " 100% stamp duty and registration exemption, 50% off land allotment and a capital subsidy capped at ₹25 crore."],
                    [k("Talent pipeline:"), " Invest UP also signed an agreement with TeamLease Group to prepare workers for new GCCs."],
                    [k("Manufacturing base:"), " Japanese manufacturers are concentrated in the Noida-Greater Noida belt, a source of factory and supply chain data."],
                ],
            },
            { k: "p", r: ["All three points come from the same report (", src("Analytics India Magazine on Noida, Jul 2026", AIM_NOIDA), ")."] },
            {
                k: "p",
                r: [
                    "Talent supply is also part of the pitch. A founder quoted in the same report put Uttar Pradesh's output at more than 200,000 STEM graduates a year (",
                    src("Analytics India Magazine on Noida, Jul 2026", AIM_NOIDA),
                    "). For a fresh graduate, that means competition, so a project portfolio is what separates you.",
                ],
            },
            { k: "h3", t: "Studying from Greater Noida and the Expressway" },
            {
                k: "p",
                r: [
                    "Learners in Knowledge Park, Pari Chowk or Greater Noida West study online, then visit Sector 3 on planned lab days. Taggd also lists Greater Noida among NCR job locations. In addition, it puts the Noida International Airport at Jewar under aviation hiring (",
                    src("Taggd Delhi NCR jobs, Dec 2025", TAGGD_DELHI),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["New airports and logistics hubs generate passenger, cargo and route data. That makes useful project material, especially if you pick the Supply Chain, E-Commerce & Retail elective."],
            },
            { k: "h3", t: "Five Checks Before You Join Any Noida Institute" },
            {
                k: "ul",
                items: [
                    [k("Visit the centre:"), " see where project sessions actually happen, and whether learners use the room."],
                    [k("Read the syllabus:"), " make sure statistics, SQL and machine learning get real hours, not just GenAI headlines."],
                    [k("Ask about batch size:"), " smaller batches mean more mentor time, so your doubts get answered sooner."],
                    [k("Check the certificates:"), " know exactly who issues each one and what you must complete to earn it."],
                    [k("Get placement terms in writing:"), " eligibility rules, what support includes and how long it lasts."],
                ],
            },
            { k: "h3", t: "A Working Week for a Noida Learner" },
            {
                k: "ul",
                items: [
                    [k("Evenings, Monday to Thursday:"), " class from 8:00 to 10:30 PM IST, joined from home in Sector 62, Indirapuram or Greater Noida West."],
                    [k("Or weekend mornings:"), " 8:00 AM to 12:00 PM IST on Saturday and Sunday, especially for people whose weekdays run late."],
                    [k("Project time:"), " a few extra hours with your group in the cloud lab, so the group sets its own schedule."],
                    [k("Lab days, as needed:"), " a capstone sprint or a mock interview at the Sector 3 centre."],
                    [k("Missed a class:"), " watch the recording, then ask your mentor in the batch group on the Learnbay app."],
                ],
            },
            { k: "h3", t: "Getting to the Sector 3 Centre" },
            {
                k: "p",
                r: ["Sector 3 sits between the Blue Line's Sector 15 and 16 stops. Coming from Delhi, simply stay on the Blue Line; from Gurugram, however, switch from the Yellow Line at Rajiv Chowk (", src("Blue Line entry, Wikipedia, Dec 2026", BLUE), ")."],
            },
            {
                k: "p",
                r: [
                    "From Greater Noida or the Expressway sectors, take the Aqua Line, which runs 29.7 km over 21 stations to Sector 51. Then change to the Blue Line at Sector 52 (",
                    src("Aqua Line entry, Wikipedia, Dec 2026", AQUA),
                    "). Book your slot before you set out.",
                ],
            },
            { k: "h3", t: "Project Ideas Shaped by Noida's Industries" },
            {
                k: "p",
                r: ["Treat these as starting points for a BYOP or capstone. They sketch what you might build here, but they are not records of past learner work."],
            },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Loan default early warning", body: "Score borrowers by risk, then show which factors drive each score." },
                    { icon: "brain", title: "Hospital readmission risk", body: "Predict which discharged patients may return within 30 days." },
                    { icon: "layers", title: "Dealership service forecast", body: "Forecast service visits per week so workshops plan staff and parts." },
                    { icon: "cpu", title: "Factory defect detection", body: "Classify product images from an electronics line as pass or fail." },
                    { icon: "chat", title: "Ticket topic finder", body: "Group IT support tickets by theme with topic modelling, so repeat issues get fixed at the root." },
                    { icon: "file", title: "Bilingual review sentiment", body: "Read Hindi and English product reviews, then chart how buyers feel." },
                ],
            },
            { k: "h3", t: "Where Our Noida Learners Live and Work" },
            {
                k: "p",
                r: [
                    "Learners join from Sectors 15 to 18 and the Sector 62 and 63 offices. Others log in from the Expressway sectors from 125 to 142, or from Knowledge Park and Pari Chowk in Greater Noida. Some also live just across the border, in Indirapuram, Vaishali and Mayur Vihar.",
                ],
            },
            { k: "h3", t: "Noida by the Numbers" },
            {
                k: "p",
                r: [
                    "Noida came into administrative existence on 17 April 1976. Since then it has been run by the NOIDA Authority, a statutory body under Uttar Pradesh's Industrial Area Development Act of 1976 (",
                    src("Noida entry, Wikipedia, Dec 2026", NOIDA_WIKI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The city had 168 residential sectors as of 2021 and about 11,000 industrial units as of August 2025. Wikipedia also describes it as a prominent IT hub, naming Microsoft, Arm Holdings, HCL, Samsung and Barclays (",
                    src("Noida entry, Wikipedia, Dec 2026", NOIDA_WIKI),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["For a learner, that mix matters: software, banking technology and factories all produce data, so a Noida portfolio can lean toward any of them."],
            },
            { k: "h3", t: "Sector to Station: Reaching Sector 3" },
            {
                k: "table",
                caption: "Routes to the Sector 15 and 16 Blue Line stations near Learnbay's Sector 3 centre, from Wikipedia line maps (Dec 2026); confirm on DMRC or NMRC before travelling",
                rowHeads: 1,
                head: ["Where you live or work", "Line to take", "Where to change"],
                rows: [
                    ["Sector 18 and the Atta market area", "Blue Line, a short ride west to Sector 16", "No change"],
                    ["Sector 62 and the Electronic City end", "Blue Line west to Sector 15 or 16", "No change"],
                    ["Expressway sectors along the Aqua Line", "Aqua Line to Sector 51, walk to Sector 52, then Blue Line", "Sector 51 / Sector 52"],
                    ["Knowledge Park and Pari Chowk, Greater Noida", "Aqua Line toward Sector 51, then Blue Line", "Sector 51 / Sector 52"],
                    ["Kalkaji or Okhla side", "Magenta Line to Botanical Garden, then Blue Line west", "Botanical Garden"],
                ],
            },
            {
                k: "p",
                r: [
                    "The Magenta Line runs 50.18 km across 33 stations and meets the Blue Line at Botanical Garden (",
                    src("Magenta Line entry, Wikipedia, Dec 2026", MAGENTA),
                    "). As a result, it is the simplest link from South Delhi into Noida.",
                ],
            },
            { k: "h3", t: "The Expressway Corridor" },
            {
                k: "p",
                r: [
                    "The Noida-Greater Noida Expressway is a 24.5 km corridor between the two cities (",
                    src("Noida entry, Wikipedia, Dec 2026", NOIDA_WIKI),
                    "), and Colliers also names it an emerging GCC location (",
                    src("Colliers India via NBM&CW, Jul 2026", COLLIERS),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["If you work in a tower along the Expressway, an evening batch from home is usually easier than any trip to Sector 3. So keep lab visits for capstone reviews and mock interviews."],
            },
            { k: "h3", t: "Film City and Media Data" },
            {
                k: "p",
                r: [
                    "Noida's Film City is a base for major news channels and studios. Wikipedia names Zee News, NDTV, the TV Today group, Network 18 and India TV among them (",
                    src("Noida entry, Wikipedia, Dec 2026", NOIDA_WIKI),
                    "). Broadcasters measure audiences, ad slots and digital engagement, so that work suits forecasting and dashboard projects.",
                ],
            },
            {
                k: "p",
                r: ["For example, a newsroom analyst may already handle ratings sheets. Adding SQL, time series and Power BI from the syllabus then opens a path to audience analytics."],
            },
            { k: "h3", t: "Factories Behind the Offices" },
            {
                k: "p",
                r: [
                    "Noida is classified as a special economic zone (",
                    src("Noida entry, Wikipedia, Dec 2026", NOIDA_WIKI),
                    "), and Japanese manufacturers also cluster in the Noida-Greater Noida belt (",
                    src("Analytics India Magazine on Noida, Jul 2026", AIM_NOIDA),
                    "). Plants generate sensor, quality and supply data.",
                ],
            },
            {
                k: "p",
                r: ["So the Manufacturing elective fits here: defect prediction, downtime analysis and spare-parts forecasting are all realistic capstone themes for a Noida plant engineer."],
            },
            { k: "h3", t: "From Your Current Noida Job to a Data Role" },
            {
                k: "table",
                caption: "Common Noida starting points and possible next data roles (Learnbay planning guidance, not outcomes)",
                rowHeads: 1,
                head: ["Current job in Noida", "Possible next role", "Elective or modules to stress"],
                rows: [
                    ["Developer or tester at an IT campus", "ML engineer or junior data scientist", "Python, ML, NLP, Spark"],
                    ["Claims or medical coding analyst", "Healthcare data analyst", "Healthcare elective, SQL, statistics"],
                    ["Credit or research analyst", "Risk analytics", "BFSI elective, classification, forecasting"],
                    ["Quality or production engineer at a plant", "Manufacturing analytics", "Manufacturing elective, time series"],
                    ["Ratings or content executive in media", "Audience analyst", "Power BI, Tableau, forecasting"],
                ],
            },
            { k: "h3", t: "Reading a Noida Listing Before You Apply" },
            {
                k: "p",
                r: [
                    "Noida's Indeed results on 9 December 2026 spanned a university, a chemicals firm, healthcare and ratings companies and small software houses (",
                    src("Indeed listings for Noida, Dec 2026", INDEED_NOIDA),
                    "). Each one, however, wants something different from a data hire.",
                ],
            },
            {
                k: "ul",
                items: [
                    [k("Domain words:"), " claims, ratings, yield or curriculum tell you which elective the role rewards."],
                    [k("Tool lists:"), " a long list usually means a small team where you do everything, whereas a short one means a specialist seat."],
                    [k("Location lines:"), " Greater Noida or Expressway addresses change your commute more than the sector number suggests."],
                ],
            },
            { k: "h3", t: "Interview Practice Shaped for Noida Employers" },
            {
                k: "ul",
                items: [
                    [k("Healthcare cases:"), " explain how you would flag unusual claims and also keep patient data private."],
                    [k("Ratings and finance:"), " walk through a default-risk model and the metrics you would report."],
                    [k("Manufacturing:"), " describe predicting a machine fault from sensor logs, especially how you handle false alarms."],
                    [k("Software firms:"), " expect live Python and SQL tasks, then a project deep-dive."],
                ],
            },
            {
                k: "p",
                r: ["These are preparation themes, not descriptions of any employer's actual process. So ask each recruiter for the round structure."],
            },
            { k: "h3", t: "Your First Lab Day in Sector 3" },
            {
                k: "ol",
                items: [
                    [k("Book ahead:"), " first call or WhatsApp the counsellor team for a slot."],
                    [k("Bring your laptop:"), " with your cloud lab login and the capstone notebook you want reviewed."],
                    [k("Work with a mentor:"), " a capstone review, a mock interview or a doubt session, planned in advance."],
                    [k("Leave with next steps:"), " fixes for your project and a date for the next online review."],
                ],
            },
            { k: "h3", t: "Stay in Noida or Move for a Data Job?" },
            {
                k: "p",
                r: ["With software, healthcare, finance, media and manufacturing employers in one city, many Noida learners never need to move. Still, Gurugram is a metro ride away if a role there fits better. Placement assistance also covers roles across India."],
            },
            { k: "h3", t: "One Learner: Aman on the Expressway" },
            {
                k: "p",
                r: ["Read the story as an illustration. Aman tests software at an Expressway office and lives in Greater Noida West. He joins the weekend batch so weekday evenings stay open for his family and project work."],
            },
            {
                k: "p",
                r: ["His capstone forecasts weekly demand for a spare part, using a public manufacturing dataset. He takes the Aqua and Blue Lines to Sector 3 once, for a mock interview before applying to analytics roles."],
            },
            { k: "h3", t: "A Noida Checklist Before You Join" },
            {
                k: "ol",
                items: [
                    [k("Note your nearest station:"), " Blue, Aqua or Magenta, so lab days are easy to plan."],
                    [k("Shortlist five employers:"), " from the tables on this page or your own sector, then pick the matching elective."],
                    [k("Choose a batch:"), " evenings for short commutes, but weekends for long Expressway days."],
                    [k("Settle the fee plan:"), " upfront, no-cost EMI or the 0% interest loan."],
                ],
            },
            { k: "h3", t: "Ratings and Financial Research: The Moody's Pattern" },
            {
                k: "p",
                r: [
                    "Moody's posted two data scientist openings in Noida on 9 December 2026 (",
                    src("Indeed listings for Noida, Dec 2026", INDEED_NOIDA),
                    "). Ratings and research teams work with company filings, default histories and economic series instead of app clicks.",
                ],
            },
            {
                k: "p",
                r: ["That favours careful statistics: survival analysis, probability of default and clear documentation. So if this is your aim, keep one capstone deliberately explainable and write up every assumption."],
            },
            { k: "h3", t: "Healthcare Claims and the Optum Pattern" },
            {
                k: "p",
                r: [
                    "Optum also listed two Noida data roles the same day (",
                    src("Indeed listings for Noida, Dec 2026", INDEED_NOIDA),
                    "). Health-services analytics usually means claims, provider networks and care costs, with strict rules on patient privacy.",
                ],
            },
            {
                k: "p",
                r: ["The Healthcare elective covers this ground. For instance, a useful practice project flags unusual claim patterns on a public, anonymised dataset and explains why each case looked odd."],
            },
            { k: "h3", t: "Universities, Chemicals and Smaller Software Houses" },
            {
                k: "p",
                r: [
                    "The rest of that Noida list was varied, though: Amity University, Gujarat Fluorochemicals, myKaarma and a run of small software and AI firms such as Thrifty AI and Tecorb Technologies (",
                    src("Indeed listings for Noida, Dec 2026", INDEED_NOIDA),
                    ").",
                ],
            },
            {
                k: "ul",
                items: [
                    [k("Education:"), " student retention, admissions forecasting and course feedback analysis."],
                    [k("Chemicals:"), " batch yield, process quality and plant safety records."],
                    [k("Automotive software:"), " service bookings, customer messages and dealer performance."],
                    [k("Small AI firms:"), " broad roles where you clean data, model it and ship a demo yourself."],
                ],
            },
            {
                k: "p",
                r: ["These are typical problem areas for each industry, offered as guidance for choosing projects, but they do not describe what any named employer is hiring for."],
            },
            { k: "h3", t: "Studying from a Noida Housing Society" },
            {
                k: "p",
                r: ["Most Noida learners study from home in a high-rise society. A fixed corner, a wired or stable connection and a headset make the four-evening batch far easier, especially when the household is busy."],
            },
            {
                k: "p",
                r: ["Weekend learners often finish class by noon and keep the afternoon for project work with their group in the cloud lab, then rest on Sunday evening before the office week."],
            },
            { k: "h3", t: "A Three-Project Portfolio for Noida (Illustrative)" },
            {
                k: "ol",
                items: [
                    [k("A ratings-style project:"), " default-risk scoring on public company data, with every assumption written down."],
                    [k("A claims project:"), " anomaly flags on anonymised healthcare claims, explained case by case."],
                    [k("A plant project:"), " a spare-parts or yield forecast, shown in a Power BI page a supervisor could read."],
                ],
            },
            {
                k: "p",
                r: ["This mix is an example only. So pick projects that match the Noida employers you shortlisted, then let your mentor trim the list to what you can finish well."],
            },
            { k: "h3", t: "Riding the Aqua Line from Greater Noida" },
            {
                k: "p",
                r: [
                    "The Aqua Line links Sector 51 with the Greater Noida depot over 29.7 km and 21 stations. Its Sector 51 stop also connects to the Blue Line's Sector 52 (",
                    src("Aqua Line entry, Wikipedia, Dec 2026", AQUA),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["That interchange is the hinge for anyone south of the Expressway. Ride north to Sector 51, cross over to Sector 52, then head west on the Blue Line to Sector 16 or 15 for the centre."],
            },
            {
                k: "p",
                r: ["Because the trip has a change, most Greater Noida learners keep lab visits to two or three across the nine months and do everything else online."],
            },
            { k: "h3", t: "Words Noida Recruiters Use, and What They Mean" },
            {
                k: "ul",
                items: [
                    [k("Hybrid:"), " a set number of office days a week, so ask which sector the office is in before you count the commute."],
                    [k("Analyst II or Senior Analyst:"), " usually a few years of SQL and reporting, with some modelling."],
                    [k("Applied scientist:"), " a modelling-heavy seat that expects solid statistics and Python."],
                    [k("Notice period:"), " how soon you can join; employers usually ask about it early, so plan your resignation timing."],
                ],
            },
            {
                k: "p",
                r: ["These are common usages, offered as guidance. Titles vary by company, so read the responsibilities, not just the label."],
            },
            { k: "h3", t: "Weekday or Weekend: A Noida Rule of Thumb" },
            {
                k: "p",
                r: ["If your office is in Sector 62 or near your home sector, the four weekday evenings usually work. However, if you commute to Gurugram or down the Expressway every day, the two weekend mornings tend to be kinder."],
            },
            { k: "h3", t: "Turning Noida Work Experience into Data Evidence" },
            {
                k: "p",
                r: ["Most Noida learners already touch data at work without calling it that: test logs at an IT campus, claim files at a health-services firm, shift reports at a plant. Those are your first project sources, once anonymised."],
            },
            {
                k: "ol",
                items: [
                    [k("Find a repeated report:"), " something your team builds by hand every week."],
                    [k("Ask what decision it feeds:"), " staffing, a reorder, a quality hold or a client update."],
                    [k("Rebuild it with code:"), " first SQL to pull, then Python to clean and Power BI to show."],
                    [k("Add one prediction:"), " next week's volume, defect rate or backlog, with its error shown."],
                ],
            },
            {
                k: "p",
                r: ["Never use confidential employer data in a course project. Instead, recreate the shape of the problem with public or synthetic data, and your mentor will help you do that safely."],
            },
            { k: "h3", t: "Four Employer Clusters Behind Noida's Data Hiring" },
            {
                k: "p",
                r: [
                    "Beyond the job boards, four kinds of employer shape Noida's data work. First comes IT services: HCLTech is headquartered in Noida and listed 227,181 employees in March 2026 (",
                    src("Wikipedia, HCLTech, Dec 2026", HCL_WIKI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Because services firms of that size run large delivery teams, workforce data is a daily concern. That is also why the IBM HR Analytics project suits a Noida portfolio, especially for testers and support engineers.",
                ],
            },
            {
                k: "p",
                r: [
                    "Second, payments. Paytm is headquartered in Noida, and its products include microcredit, buy now pay later and insurance as well as payments (",
                    src("Wikipedia, Paytm, Dec 2026", PAYTM_WIKI),
                    "). So fraud flags, credit scoring and merchant analytics are local problems, and the BFSI elective covers them.",
                ],
            },
            {
                k: "p",
                r: [
                    "Third, phones and electronics. Samsung's Sector 81 factory opened in July 2018 on a 35-acre site (",
                    src("Dataquest India, Jul 2018", DQ_SAMSUNG),
                    "). Wikipedia also calls Noida India's leading mobile manufacturing hub, naming Samsung, Xiaomi, Vivo and OPPO (",
                    src("Noida entry, Wikipedia, Dec 2026", NOIDA_WIKI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "As a result, device, yield and quality data are part of the local economy. The Samsung Health Monitor App brief works on activity data from phones, while the Manufacturing elective covers the factory floor.",
                ],
            },
            {
                k: "p",
                r: [
                    "Finally, health services sit on the Expressway side. Optum lists Noida offices in Oxygen Business Park, Sector 144 (",
                    src("Optum India contact page, Dec 2026", OPTUM_IN),
                    "), so Healthcare elective learners in Greater Noida West have a short trip to that cluster.",
                ],
            },
            { k: "h3", t: "Questions Worth Asking at Your Sector 3 Visit" },
            {
                k: "ul",
                items: [
                    [k("Elective fit:"), " bring your job title and two recent tasks, so the counsellor can match them to an elective."],
                    [k("Batch pace:"), " ask how weekday and weekend groups differ, especially if your shifts rotate."],
                    [k("Lab use:"), " check which project stages work best at the lab, then plan two or three visits."],
                    [k("Fee plan:"), " compare upfront payment, no-cost EMI and the 0% interest loan, then choose one."],
                ],
            },
            {
                k: "p",
                r: ["Also bring a laptop if you want a mentor to look at code you have already written, because a review lands better on real work."],
            },
        ],
    },
    genai: {
        h2: "GenAI and Agents Inside the Data Science Syllabus",
        body: [
            ["Noida analytics teams increasingly expect LLM skills. You learn prompting, embeddings and retrieval, then build on LangChain and LlamaIndex."],
            [
                "Agent modules use AutoGen, CrewAI and LangGraph, connected through MCP. You then build an agent that queries data and writes up what it finds. Background reading: ",
                link("what generative AI is", "/blogs/generative-ai-complete-guide"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools on the Noida Course", lead: "tools, from NumPy and Seaborn to Tableau, MongoDB, Hadoop and Azure OpenAI." },
    placement: {
        h2: "Career Support for Noida Learners",
        lead: [
            "Clear the bar (70% in assessments, required projects done) and placement assistance is yours. 1000+ alumni began working soon after finishing. In addition, 300+ became data science project leads or managers via the managers' program. It covers:",
        ],
        bullets: ["1:1 mock interviews based on your target companies", "Resume building and LinkedIn profile review", "A project portfolio checked by mentors", "Referrals through 350+ hiring partners"],
        jobsH2: "Data Science Jobs in Noida",
        jobsLead: ["Roles Noida learners apply for after the course:"],
        market: [
            {
                k: "p",
                r: [
                    "Noida's demand goes beyond IT services. For example, Moody's, Optum and myKaarma all led Indeed's Noida data scientist search on 9 December 2026 (",
                    src("Indeed listings for Noida, Dec 2026", INDEED_NOIDA),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Analytics India Magazine also lists Tech Mahindra, Wipro and Coforge among Noida's tech employers (",
                    src("Analytics India Magazine on Noida, Jul 2026", AIM_NOIDA),
                    "). These are market facts, not Learnbay placement records.",
                ],
            },
        ],
        salaryH3: "What Data Roles Pay in India",
        salaryLead: ["Taggd's national bands for data roles (", src("Taggd salary bands, Nov 2025", TAGGD_DS), "). Noida offers depend on the employer:"],
        salaryNote: ["Freshers usually start near the bottom of each band. Still, these are market numbers only: Learnbay does not quote or promise salaries."],
    },
    projects: {
        h2: "Projects You Build, Online and at the Lab",
        intro: "First pick live industry projects in your elective, then work them through in a mentored group and finish with capstones and a project certificate.",
        // Samsung Health Monitor App (phones and electronics), IBM HR Analytics (IT services), Amazon Customer Review Analysis (media, product)
        pick: [0, 1, 2],
        demand: {
            h3: "Data Science Projects Noida Employers Hire For",
            lead: [
                "Noida's big employers fall into five clusters, and each one maps to work already in the program. So you can aim your portfolio at the firms near your own sector.",
            ],
            caption: "Noida industries, named employers and the matching program work (market facts read 10 Dec 2026, not Learnbay placements)",
            head: ["Local industry", "Who hires in Noida (sourced)", "What you build in the program"],
            rows: [
                [
                    "IT services and engineering",
                    ["HCLTech, headquartered in Noida (", src("Wikipedia, HCLTech", HCL_WIKI), "); Tech Mahindra, Wipro and Coforge (", src("Analytics India Magazine, Jul 2026", AIM_NOIDA), ")"],
                    "IBM HR Analytics project; Big Data Analytics module (Hadoop, Spark)",
                ],
                [
                    "Payments and fintech",
                    ["Paytm, headquartered in Noida (", src("Wikipedia, Paytm", PAYTM_WIKI), ")"],
                    "BFSI domain elective; classification in the Statistics & Machine Learning module",
                ],
                [
                    "Mobile and electronics manufacturing",
                    ["Samsung's Sector 81 factory (", src("Dataquest India, Jul 2018", DQ_SAMSUNG), "); Xiaomi, Vivo and OPPO (", src("Wikipedia, Noida", NOIDA_WIKI), ")"],
                    "Samsung Health Monitor App project; Manufacturing domain elective",
                ],
                [
                    "Health services",
                    ["Optum, Oxygen Business Park, Sector 144 (", src("Optum India contact page", OPTUM_IN), ")"],
                    "Healthcare domain elective; statistics and classification models",
                ],
                [
                    "News and digital media (Film City)",
                    ["Zee News, NDTV, TV Today group, Network 18 and India TV (", src("Wikipedia, Noida", NOIDA_WIKI), ")"],
                    "Amazon Customer Review Analysis project; NLP in the Advanced Machine Learning module",
                ],
            ],
            source: [
                k("Sources, read 10 Dec 2026: "),
                src("Wikipedia, HCLTech", HCL_WIKI),
                ", ",
                src("Wikipedia, Paytm", PAYTM_WIKI),
                ", ",
                src("Wikipedia, Noida", NOIDA_WIKI),
                ", ",
                src("Optum India contact page", OPTUM_IN),
                " and ",
                src("Dataquest India on Samsung Noida (Jul 2018)", DQ_SAMSUNG),
                "; Analytics India Magazine read 9 Dec 2026. Employers are named from these pages only; none is a Learnbay placement claim.",
            ],
        },
    },
    centre: {
        h2: "Learnbay Noida: Sector 3 Centre and Lab",
        body: [
            ["Our centre sits in Sector 3, a short ride from anywhere on the Blue Line. Classes stay live online, so you visit only when a lab day helps."],
            ["Book a slot, then use the lab for capstone sessions, interview practice or a counselling chat about fees and EMI."],
        ],
    },
    guidesIntro: "Comparing Noida institutes, or mapping a switch into data? Then start with these guides.",
    faq: [
        {
            q: "Where is the Learnbay data science centre in Noida?",
            a: "Office No. 3, Ground Floor, Building No. D13, Sector 3, Noida, Uttar Pradesh 201301. Get off the Blue Line at Sector 15 or 16. Call ahead first, so a counsellor is ready when you arrive.",
        },
        {
            q: "What are the data science course fees in Noida?",
            a: "Nine months of training cost ₹1,20,000 + GST. You can pay monthly on no-cost EMI or borrow at 0% interest instead of paying upfront. Also, a profile review sets any scholarship, up to a maximum of 25%.",
        },
        {
            q: "Are offline data science classes available in Noida?",
            a: "Lectures are live online. Instead, the offline part is the Sector 3 lab, used for project work, capstones and interview preparation with mentors. Every lecture is recorded, so a late meeting never costs you a topic.",
        },
        {
            q: "Which companies hire data scientists in Noida?",
            a: "Indeed's Noida results on 9 December 2026 opened with Moody's, Optum, myKaarma and Amity University. Analytics India Magazine also names Adobe, Samsung, HCL and Genpact among larger local tech firms, and HCLTech and Paytm are headquartered in Noida. These are market facts only, not Learnbay placements.",
        },
        {
            q: "How do I reach the Sector 3 centre from Greater Noida or the Expressway?",
            a: "First take the Aqua Line toward Sector 51. Then change to the Blue Line at Sector 52 and ride toward Sector 16 or Sector 15, both close to the centre.",
        },
        {
            q: "Is a data science course in Noida worth it for IT professionals?",
            a: "Often, yes. Indeed showed about 400 Noida data scientist openings in December 2026, across finance, healthcare and software. Python or SQL experience shortens your path, so the course mainly adds statistics, models and projects.",
        },
        {
            q: "Can I bring my own project to the Noida lab?",
            a: "Yes. Bring Your Own Project lets you work on a problem from your job or interests with a mentor, alongside the live industry projects. Lab sessions at Sector 3 are optional, so book them ahead.",
        },
        {
            q: "Which data science projects match Noida's employers?",
            a: "Aim at the cluster nearest your own work. For IT services firms such as HCLTech, build the IBM HR Analytics project. For Paytm and other payments teams, take the BFSI elective. For Samsung's Sector 81 factory and other phone makers, try the Samsung Health Monitor App project.",
        },
    ],
    faqLabel: "Noida Questions",
    faqSub: "The Sector 3 centre, metro access, fees, offline labs and Noida data hiring",
    courseDescription: "Data science course in Noida: a 9-month live online program covering Python, statistics, ML, GenAI, Power BI, SQL and Spark, with optional classroom labs at Learnbay's Sector 3 centre, 8 to 15 live industry projects, an IBM course completion certificate and a capstone certificate, and a placement team on your side.",
    closing: {
        title: "Ten minutes to know your data skill gap.",
        body: "Take a short online test and see how you measure up to Noida's data roles. Or, once you have booked a slot, drop by Sector 3.",
        related: ["Still comparing? Learnbay's guide to ", link("choosing a data science course", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), " sets out what to check."],
    },
    areasLede: "Learners from every Noida sector, Greater Noida and east Delhi join live online; the lab, though, is in Sector 3.",
    sources: [
        "https://in.indeed.com/Data-Scientist-jobs-in-Noida,-Uttar-Pradesh | about 400 data scientist vacancies in Noida; Moody's, Optum, myKaarma, Amity University, Gujarat Fluorochemicals | 9 Dec 2026",
        "https://analyticsindiamag.com/ai-features/will-uttar-pradeshs-gcc-ambitions-have-a-hard-stop-at-noida/ | Noida 200-250 GCCs; named employers; UP 500 GCCs by 2031; incentives; TeamLease MoU; Japanese manufacturers | 9 Dec 2026",
        "https://analyticsindiamag.com/ai-news/adobe-opens-7th-india-office-in-noida | Adobe's 7th India office, Sector 129 Noida, 700+ people, May 2026 | 9 Dec 2026",
        "https://research.jllapsites.com/appd-market-report/q4-2025-office-delhi/ | JLL Q2 2026: Noida 30% of NCR Grade A net absorption | 7 Dec 2026 (Delhi FDE page)",
        "https://www.nbmcw.com/news/reports-insights/gcc-demand-to-expand-beyond-technology-sector-colliers-india.html | Colliers: Noida Expressway an emerging GCC market | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/Aqua_Line_(Noida_Metro) | Aqua Line: Sector 51 to Greater Noida depot, 21 stations, 29.7 km, Sector 52 interchange | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/Blue_Line_(Delhi_Metro) | Blue Line Noida stations; Rajiv Chowk Yellow Line interchange | 9 Dec 2026",
        "https://taggd.in/blogs/data-science-jobs/ | national data science salary bands (course-ds.ts table) | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/Noida | founded 17 Apr 1976; NOIDA Authority; 168 sectors; ~11,000 industrial units; IT firms; Film City; 24.5 km Expressway; SEZ | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/Magenta_Line_(Delhi_Metro) | Magenta Line: 50.18 km, 33 stations, Botanical Garden interchange | 9 Dec 2026",
        "https://taggd.in/blogs/jobs-in-delhi/ | Greater Noida among NCR job locations; Noida International Airport at Jewar under aviation | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/HCLTech | headquartered in Noida; 227,181 employees (March 2026) | 10 Dec 2026",
        "https://en.wikipedia.org/wiki/Paytm | headquarters Noida; payments, microcredit, buy now pay later, insurance | 10 Dec 2026",
        "https://www.dqindia.com/samsung-creates-worlds-largest-mobile-plant-noida/ | Samsung Noida Sector 81 factory, 35 acres, inaugurated July 2018 (article 10 Jul 2018) | 10 Dec 2026",
        "https://www.optum.in/contact | Optum Noida offices, Oxygen Business Park SEZ, Plot 07, Sector 144 | 10 Dec 2026",
        "https://en.wikipedia.org/wiki/Noida | re-read: Paytm HQ; mobile manufacturing hub (Samsung, Xiaomi, Vivo, OPPO); Film City channels (Zee News, NDTV, TV Today group, Network 18, India TV) | 10 Dec 2026",
    ],
};
export const applyNoidaDs = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
