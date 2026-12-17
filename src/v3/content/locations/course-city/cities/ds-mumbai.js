import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
import { COURSE_PAGES } from "../links";
/**
 * Data Science Course in Mumbai: the live URL /datascience/mumbai/data-science-course-training-in-mumbai (indexed, kept
 * as it is). Sells the Data Science and GenAI Program (course-ds.ts). Centre: Business Centre, 2nd Floor, Apeejay House,
 * Dinshaw Vacha Road, Churchgate, Mumbai 400020 (content/contact.ts labsSection). Links the Mumbai AI page once.
 *
 * Keywords (Semrush India, Keyword Owners sheet, 4,090/month): data science course in Mumbai, data science courses in
 * Mumbai, data science training in Mumbai, data science institute in Mumbai, data science course fees in Mumbai, data
 * science course in Thane, data science course in Navi Mumbai. Thane and Navi Mumbai are covered inside this page.
 *
 * Live page claims (data/datascience__mumbai__data-science-course-training-in-mumbai.json, read 9 Dec 2026):
 * CARRIED
 * - IBM collaboration; IBM course completion certificate; capstone project certificate: kit certificates (IBM and
 *   capstone; client rule, 10 Dec 2026: no other university partner is named on data science pages).
 * - Trainers from reputed MNCs with 8+ years of experience (senior data scientists, ML engineers, BI developers):
 *   why cards and who intro.
 * - For tech and non-tech career switchers; extra basic coding classes for non-programmers: who cards.
 * - Online and hybrid modes; Project Innovation Lab where projects are completed offline at a Learnbay centre; hybrid
 *   (online theory, classroom for capstones and interview prep): centre section, modes, an offline FAQ.
 * - Live interactive classes, doubt clearance sessions, one-on-one mentorship until placement: modes and why cards.
 * - Live project sessions and the cloud lab; live industrial projects from 15+ domains; capstones; groups with a project
 *   mentor: "8 to 15 live industry projects and 2 to 3 capstones" (the brief's DS city wording), why intro, projects.
 * - Resume building for MNC and product-startup interviews; mock interviews with industry and product-company experts;
 *   interview Q&A practice: placement bullets and why cards.
 * - Learners at 350+ companies; dedicated placement cell; job assistance for 1 year after the course: placement lead.
 * - 300+ alumni of Learnbay's data science and AI courses in lead and managerial positions: placement lead.
 * - Learnbay LMS on mobile: modes (weekday card).
 * - Domain specialization shortens training time and builds domain depth (BFSI, Manufacturing, Energy/Oil and Gas,
 *   Healthcare, Supply Chain/E-Commerce/Retail): kit keeps the live list; domain intro.
 * - No-cost EMI on all data science courses; interest-less loan with Aadhaar, PAN and 3 salary slips: fee FAQ
 *   ("0% interest loan"; the client rule bars the usual word). EMI tenure follows course-ds.ts (6, 9 or 12 months).
 * - ₹1,20,000 + 18% GST, up to 25% scholarship: kit fee block, answer, FAQ.
 * - 3-year Flexi subscription for this program: modes and why cards.
 * - Tools named (Python, R basics, Power BI, Tableau, SQL, MongoDB, Spark, deep learning, NLP): kit tools and syllabus.
 * - Alumni quotes, reviews, support block, phone: kept by the kit from the live data.
 * - Group discount, job assistance eligibility (70%), refund policy, mentor change: shared questions, left to the data
 *   science course in India hub, linked from this page's FAQ.
 * LEFT OUT
 * - "9 to 13 months", ₹1,20,000-1,59,000 range, 200+/250+/400+/500+ hour tracks, 8/12/15/20+ projects per program,
 *   2-year subscription, "35 LPA - 50 LPA salary package" (master program): facts of other programs.
 * - "60% placed within 2-3 months, 30% within a year", "most alumni hired one month before course completion", "ten
 *   interview calls after completion", "surety of 100% job assistance", "high job placement rate": outcome or promise
 *   claims that could not be verified for this program. Flagged for the client; placement assistance is kept.
 * - "Gen AI Certification from IBM", "1 to 8 certifications": not among this program's two certificates (course-ds.ts).
 * - "Lifetime access to recorded live classroom recordings": conflicts with the 3-year Flexi subscription. Flagged.
 * - "Analytics India Magazine: 31% share of vacancies, 45% growth" (no date or link), "463 exabytes by 2032", "average
 *   data scientist salary in Mumbai is INR 10 lakhs": unsourced; replaced by sourced 2026 figures (Savills, Cushman &
 *   Wakefield, Indeed, Taggd).
 * - "Best data science training institute in Mumbai": "best" belongs to comparison blogs.
 * - Old project cards (Samsung, IBM HR, Amazon, BMW): the kit keeps the live page's own cards (DS_COURSE.projects is null).
 *   10 Dec 2026: full briefs for Amazon reviews, Samsung health and IBM HR (projects.pick), chosen for Mumbai's retail,
 *   pharma and large-employer hiring; the demand table maps each local industry to a real project, module or elective.
 */
// Sources, each read on 9 Dec 2026
// Indeed India, live count on 9 Dec 2026: "400" data scientist vacancies in Mumbai; page one: Mondelēz International
// (Data Intelligence Agentic Engineer), Crimson AI (Data Scientist), Viridien (Data Scientist, Airoli, Navi Mumbai),
// Trium Info (Data Scientist), PCDS Infotech (AI / GenAI Engineer), coto (Growth & Data Analyst, Marol), PCPL (Junior
// Data Analyst, Kandivali East); several titles are analyst or AI roles
const INDEED_MUM = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Savills, Office Market Watch Mumbai H1 2026: 6.0 mn sq ft Grade A gross absorption; BFSI 26%, tech 13%; Central
// Mumbai, Eastern and Western Suburbs 55% of leasing
const SAVILLS = "https://www.savills.co.uk/research_articles/256536/238390-1";
// Cushman & Wakefield, Mumbai MarketBeat Q3 2026 (page dated 24 Sep 2026): 3.9 MSF leased in Q3, record 14.6 MSF in
// 9M 2026; top Grade A submarkets Thane-Belapur Road, Andheri-Kurla Road and Thane; led by professional services and BFSI
const CW = "https://www.cushmanwakefield.com/en/india/insights/marketbeat-india/mumbai-marketbeat";
// Elets eGov, 1 Oct 2025: Maharashtra GCC Policy 2025, about 400 new GCCs, Rs 50,600 crore investment, four lakh highly
// skilled jobs; growth beyond Mumbai and Pune to Nashik, Nagpur, Chhatrapati Sambhajinagar
const ELETS = "https://egov.eletsonline.com/2025/10/maharashtra-unveils-gcc-policy-2025-to-attract-50600-cr-investments-and-4-lakh-jobs/";
// NBM&CW, 24 Jul 2026, Colliers India: Navi Mumbai named an emerging GCC market; BFSI 22% of GCC demand since 2021,
// BFSI GCC leasing nearly tripled 2021-2025
const COLLIERS = "https://www.nbmcw.com/news/reports-insights/gcc-demand-to-expand-beyond-technology-sector-colliers-india.html";
// Taggd, "Jobs in Mumbai" (1 Jan 2026): data analysts and MIS (3-7 years) ₹6-12 LPA; business and data analyst freshers
// ₹4-7 LPA; senior data scientists and analytics managers (8+ years) ₹15-35 LPA; industries BFSI, IT and digital, media
// and entertainment, retail and e-commerce, logistics, healthcare, manufacturing; JNPA SEZ and Navi Mumbai airport
const TAGGD_MUM = "https://taggd.in/blogs/jobs-in-mumbai/";
// Taggd, "Data Science Jobs in India 2026" (25 Nov 2025): the salary table in course-ds.ts
const TAGGD_DS = "https://taggd.in/blogs/data-science-jobs/";
// Wikipedia, Western line: Churchgate to Dahanu Road, 123.78 km; fast trains stop at main stations (Dadar, Bandra, Andheri, Borivali, Virar)
const WESTERN = "https://en.wikipedia.org/wiki/Western_line_(Mumbai_Suburban_Railway)";
// Wikipedia, Mumbai Metro Line 3: Aarey JVLR to Cuffe Parade, 33.5 km, 27 stations (26 underground); last phase opened
// 8 Oct 2025; Churchgate station with Western line interchange; Hutatma Chowk, CSMT, BKC, Marol Naka, airport T1/T2
const METRO3 = "https://en.wikipedia.org/wiki/Line_3_(Mumbai_Metro)";
// Wikipedia, Navi Mumbai International Airport: Ulwe; inaugurated 8 Oct 2025; commercial operations 25 Dec 2025;
// phase 1 capacity 20 million passengers and 0.8 million tonnes cargo a year
const NMIA = "https://en.wikipedia.org/wiki/Navi_Mumbai_International_Airport";
// Wikipedia, Churchgate railway station: southern terminus of the Western Line; near Chhatrapati Shivaji Maharaj Terminus
const CHURCHGATE = "https://en.wikipedia.org/wiki/Churchgate_railway_station";
// office-hub.com listing for Apeejay House: "3 Dinshaw Vacha Rd, near KC College, Churchgate" (walk times on the listing
// disagree, 2 or 8 minutes from Churchgate station, so the copy says "a short walk")
const OFFICE_HUB = "https://www.office-hub.com/in/properties/3-dinshaw-vacha-rd-near-kc-college-churchgate-mumbai-maharashtra-a0vQg00000GPBezIAH";
// Read on 10 Dec 2026, for the "projects Mumbai employers hire for" table
// Wikipedia, Bandra Kurla Complex: ICICI Bank, Kotak Mahindra Bank, Citibank, State Bank of India, Bank of Baroda, NABARD,
// SIDBI, SEBI and the National Stock Exchange of India have offices in BKC; also Amazon.com, Spotify, JSW Group
const BKC = "https://en.wikipedia.org/wiki/Bandra_Kurla_Complex";
// Wikipedia, Life Insurance Corporation: "headquartered in Mumbai"; corporate office Yogakshema
const LIC = "https://en.wikipedia.org/wiki/Life_Insurance_Corporation";
// Wikipedia, Sun Pharma, Cipla and Lupin Limited: each headquartered in Mumbai (infobox), pharmaceuticals
const SUN = "https://en.wikipedia.org/wiki/Sun_Pharma";
const CIPLA = "https://en.wikipedia.org/wiki/Cipla";
const LUPIN = "https://en.wikipedia.org/wiki/Lupin_Limited";
// Wikipedia, Zee Entertainment Enterprises: media conglomerate headquartered in Mumbai
const ZEE = "https://en.wikipedia.org/wiki/Zee_Entertainment_Enterprises";
// Wikipedia, DMart: Avenue Supermarts, headquartered in Powai, Mumbai; retail
const DMART = "https://en.wikipedia.org/wiki/DMart";
// Wikipedia, Economy of Mumbai: most of India's television and satellite networks are in Mumbai; Tata Consumer Products,
// Colgate-Palmolive and Godrej Consumer Products; Tata Group, Reliance Industries and Aditya Birla Group based in Mumbai
const ECON = "https://en.wikipedia.org/wiki/Economy_of_Mumbai";
export const DS_MUMBAI_CITY = {
    course: "ds",
    place: "mumbai",
    slug: "data-science-course-training-in-mumbai",
    city: "Mumbai",
    key: "mumbai",
    locality: "Mumbai",
    region: "Maharashtra",
    centre: {
        area: "Churchgate",
        address: "Business Centre, 2nd Floor, Apeejay House, Dinshaw Vacha Road, Churchgate, Mumbai, Maharashtra 400020",
        street: "Business Centre, 2nd Floor, Apeejay House, Dinshaw Vacha Road, Churchgate",
        postalCode: "400020",
        geo: null,
        map: "https://www.google.com/maps/search/?api=1&query=Apeejay%20House%2C%20Dinshaw%20Vacha%20Road%2C%20Churchgate%2C%20Mumbai%20400020",
        reach: "Beside K.C. College on Dinshaw Vacha Road, a few minutes on foot from Churchgate (Western line). Visits by appointment only.",
    },
    // 56 characters, head term first, no "Best"
    title: "Data Science Course in Mumbai, Churchgate Lab - Learnbay",
    description: "Data science course in Mumbai: 9 months of live classes, a BFSI elective, an IBM certificate and a Churchgate lab. ₹1,20,000 + GST with no-cost EMI.",
    ogDescription: "Mumbai-region data science training, Thane and Navi Mumbai included: live online classes, an optional project lab at Churchgate, 8 to 15 live industry projects, an IBM certificate plus a capstone certificate, and job assistance.",
    keywords: [
        "data science course in Mumbai",
        "data science courses in Mumbai",
        "data science training in Mumbai",
        "data science institute in Mumbai",
        "data science course fees in Mumbai",
        "data science course in Thane",
        "data science course in Navi Mumbai",
    ],
    updated: "2026-12-10",
    h1: "Data Science Course in Mumbai",
    h1Span: "with Hybrid Project Labs at Churchgate",
    reviewShuffle: 36,
};
const C = DS_MUMBAI_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science Program · Live Online + Churchgate Lab",
        lede: [
            "A ",
            k("data science course in Mumbai"),
            " for working people across the city, Thane and Navi Mumbai. Lessons run live after office hours or at weekends, so the local train never decides your timetable. Project days can also shift to the Churchgate lab.",
        ],
    },
    answer: "Learnbay's data science course in Mumbai, the Data Science and GenAI Program, takes 9 months and is taught live online to learners across the city, with optional project labs at Churchgate. It costs ₹1,20,000 + GST on no-cost EMI. You also leave with an IBM course completion certificate and a capstone project certificate, and placement assistance runs throughout.",
    about: {
        h2: "About the Data Science Course in Mumbai",
        intro: [
            "In Mumbai, the commute decides most study plans, so lectures are live online and the lab is optional. Learners in Thane, Vashi or Borivali therefore study from home and come south only for project sessions. By the end, you finish with:",
        ],
        outcomes: [
            { icon: "brain", title: "A credit risk model", body: "Scored on loan data, with clear reasons behind each prediction." },
            { icon: "file", title: "A Power BI board for a business head", body: "Sales or claims data turned into weekly decisions." },
            { icon: "zap", title: "An agent that drafts reports", body: "Pulls the data, runs the analysis and writes the first summary." },
        ],
        note: [
            k("Mumbai's mix:"),
            " BFSI firms took 26% of Mumbai's Grade A office absorption in H1 2026, the largest share of any occupier group, with tech at 13% (",
            src("Savills Mumbai office watch, 2026", SAVILLS),
            ").",
        ],
        careerH2: "Is Mumbai Worth It for a Data Science Career?",
        career: [
            [
                "Yes, and finance is a big reason. On 9 December 2026, Indeed listed about 400 data scientist vacancies for Mumbai, with employers from Mondelēz and Crimson AI to Viridien in Airoli (",
                src("Indeed Mumbai search, Dec 2026", INDEED_MUM),
                ").",
            ],
            [
                "Office demand also keeps climbing. Mumbai leased a record 14.6 million sq ft in the first nine months of 2026, led by professional services and BFSI (",
                src("Cushman & Wakefield Mumbai MarketBeat, Sep 2026", CW),
                ").",
            ],
            [
                "The state is pushing too, because Maharashtra wants more capability centres. Its GCC Policy 2025 aims to attract about 400 new capability centres and four lakh highly skilled jobs (",
                src("Elets eGov on Maharashtra's policy, Oct 2025", ELETS),
                ").",
            ],
        ],
        stats: [
            { value: "26%", label: "of Mumbai Grade A office absorption from BFSI, H1 2026 (Savills)" },
            { value: "14.6M sq ft", label: "office leasing in Mumbai, Jan-Sep 2026 (Cushman & Wakefield)" },
            { value: "129%*", label: "average salary hike, Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} Savills and Cushman & Wakefield figures describe the property and job market, not Learnbay outcomes.`,
    },
    modes: {
        h3: "Batches That Fit a Mumbai Workday",
        intro: "Long commutes are why every lecture is online. So choose evenings or weekends; either way, mentors and modules stay the same.",
        weekday: ["Four weeknight sessions, near 10 live hours", "Doubt-clearing sessions after class", "Learnbay LMS on your phone for revision on the train"],
        weekend: ["Saturday plus Sunday, roughly 8 live hours per weekend", "Group projects with an assigned project mentor", "3-year Flexi subscription to rejoin later batches"],
        third: ["Theory stays online; project sessions and interview prep can run at Churchgate", "Near K.C. College, a short walk from Churchgate station"],
    },
    join: {
        h2: "Four Steps to Join from Mumbai, Thane or Navi Mumbai",
        steps: [
            [k("Book a live demo:"), " join a class online, or meet a counsellor at Churchgate after booking a slot."],
            [k("Measure your gap:"), " the 10-minute online test compares your skills with Mumbai data roles."],
            [k("Review your profile:"), " a counsellor proposes an elective (BFSI is one option) and tells you if a scholarship applies, worth up to 25%."],
            [k("Lock in your batch:"), " settle the ₹1,20,000 + GST fee in one payment, or move to no-cost EMI (6, 9 or 12 months)."],
        ],
        hours: "Two timings: 8:00-10:30 PM IST from Monday to Thursday, or 8:00 AM-12:00 PM IST on Saturday and Sunday. Still, keep a few hours aside each week for projects.",
    },
    why: {
        h2: "Why Mumbai Professionals Choose Learnbay for Data Science",
        intro: [
            ["Recruiters at Mumbai banks, insurers and media firms ask how you handled messy data. So this ", k("data science training in Mumbai"), " answers with projects, not quizzes."],
            ["In the cloud lab you first choose 8 to 15 live industry projects tied to your domain, then complete 2 to 3 capstones under a project mentor."],
        ],
        cards: [
            { icon: "briefcase", title: "Interview preparation", body: "Mock rounds with product-company experts, plus resume building." },
            { icon: "rocket", title: "Cloud lab projects", body: "Live industry data, worked on in Learnbay's cloud lab." },
            { icon: "users", title: "Mentors from MNCs", body: "Senior data scientists, ML engineers and BI developers with 8+ years' experience." },
            { icon: "layers", title: "Online or hybrid", body: "Learn live online; finish projects at the Churchgate lab." },
            { icon: "infinity", title: "Three-year Flexi", body: "Attend later live batches to revisit any module." },
            { icon: "award", title: "IBM and capstone certificates", body: "An IBM course completion certificate, plus a certificate for your industry capstone." },
        ],
        whoH3: "Who Joins the Mumbai Batches?",
        who: [
            { icon: "briefcase", title: "BFSI professionals", body: "Bank, insurance and fintech staff adding modelling to what they know." },
            { icon: "cpu", title: "IT and support engineers", body: "Developers and testers in Powai, Andheri or Airoli moving to data." },
            { icon: "brain", title: "Career switchers", body: "Tech or non-tech; extra coding classes help if you have never programmed." },
        ],
        whoMore: [
            "Building GenAI apps is your goal? Compare the ",
            link("AI Course in Mumbai", COURSE_PAGES.ai.mumbai.page),
            ". From a bank or insurer? See Learnbay's ",
            link("data science program for BFSI professionals", "/datascience/data-science-for-bfsi-professional"),
            ".",
        ],
        fitH3: "Should You Take This Course?",
        fit: {
            yes: ["You want a data role in Mumbai's BFSI, media or tech firms", "You can manage 8-10 study hours a week", "You prefer building models to memorising theory", "You want work samples for interviews"],
            no: ["You want a guaranteed job within 3 months", "Recorded videos are all you want", "You cannot finish projects alongside work"],
        },
        vsH3: "Learnbay Beside a Typical Data Science Course",
    },
    domain: {
        h2: "Why a Domain Elective Matters in Mumbai",
        intro: [
            "Mumbai is a finance city first, but pharma, media and retail head offices hire analysts too. So an elective in BFSI, healthcare or retail lets you apply data science to the industry you already know, which shortens the move into a data role.",
        ],
    },
    cert: { h2: "Certificates for Mumbai Learners: IBM and Capstone", lead: "Once you clear the course, you hold two certificates:" },
    syllabus: {
        h2: "Mumbai Data Science Syllabus, Module by Module",
        intro: "From Python to statistics, machine learning, NLP, Power BI, SQL and Spark, every module is taught live. Then open any module below to see its topics.",
        bodies: [
            "A short induction: your mentors, your setup, and a first look at which Mumbai data roles suit your past experience.",
            "Python for analysis, from control flow and classes to regular expressions, then array, dataframe and charting libraries on finance-style tables.",
            "Regression, classification, deep learning and early NLP up to BERT, because every later model builds on them.",
            "Generative models at work: prompt design, LLMs on Hugging Face, RAG, fine-tuning, GANs, Flux, LLMOps and Azure OpenAI.",
            "Agentic systems with AutoGen, CrewAI, LangGraph and MCP, plus no-code agent tools, safety practice and AWS Bedrock.",
            "The statistics banks and insurers test: probability and sampling, significance testing, exploratory analysis, boosting, SVMs and forecasting.",
            "Advanced NLP for documents and news: word embeddings, transformers, text classification, topic models and metrics.",
            "Dashboards in Power BI and Tableau, from data preparation and DAX to visuals a leadership team reads.",
            "SQL for analytics and MongoDB for document stores, because bank and retail teams in Mumbai query both daily.",
            "Big data on Hadoop and Spark, especially for transaction and clickstream volumes one machine cannot handle.",
        ],
    },
    local: {
        h2: "Learning Data Science in Mumbai: Commutes, Employers and Projects",
        blocks: [
            {
                k: "p",
                r: ["Mumbai rewards data skills in finance first, then in media, retail and logistics. The city's distances also shape how you study. So this section covers who hires, what roles pay, how a week works and how to reach the lab."],
            },
            { k: "h3", t: "A Finance Capital with a Growing Tech Base" },
            {
                k: "p",
                r: [
                    "Mumbai's Grade A market absorbed 6.0 million sq ft in H1 2026. BFSI was the largest occupier group at 26%, tech followed at 13%, and Central Mumbai with the Eastern and Western Suburbs took 55% of leasing (",
                    src("Savills Mumbai office watch, 2026", SAVILLS),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Still, growth is spreading north and east. In Q3 2026, Thane-Belapur Road, Andheri-Kurla Road and Thane were the top Grade A submarkets, as Mumbai logged 3.9 million sq ft in the quarter (",
                    src("Cushman & Wakefield Mumbai MarketBeat, Sep 2026", CW),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Colliers also names Navi Mumbai among India's emerging GCC markets, and reports that BFSI has made up 22% of GCC demand nationally since 2021 (",
                    src("Colliers GCC demand study, Jul 2026", COLLIERS),
                    ").",
                ],
            },
            { k: "h3", t: "Mumbai Employers Posting Data Roles" },
            {
                k: "p",
                r: [
                    "A Mumbai data scientist search on Indeed, run on 9 December 2026, returned a wide spread of titles and employers. However, several were analyst or AI engineer roles rather than data scientist (",
                    src("Indeed Mumbai search, Dec 2026", INDEED_MUM),
                    "):",
                ],
            },
            {
                k: "ul",
                items: [
                    [k("Consumer goods:"), " Mondelēz International, hiring a data intelligence engineer with an agentic focus."],
                    [k("AI and research software:"), " Crimson AI and Trium Info, hiring data scientists."],
                    [k("Energy geoscience:"), " Viridien, hiring a data scientist in Airoli, Navi Mumbai."],
                    [k("Startups and services:"), " coto in Marol, PCPL in Kandivali East and PCDS Infotech, hiring analysts and GenAI engineers."],
                ],
            },
            {
                k: "p",
                r: [
                    "Beyond one search, Taggd's Mumbai jobs guide also lists the city's main hiring industries as BFSI, IT and digital services, media and entertainment, retail and e-commerce, logistics, healthcare and manufacturing (",
                    src("Taggd Mumbai jobs guide, Jan 2026", TAGGD_MUM),
                    ").",
                ],
            },
            {
                k: "table",
                caption: "Analytics pay in Mumbai by experience (Taggd, Jan 2026; market figures, not Learnbay outcomes)",
                rowHeads: 1,
                head: ["Role and experience", "Annual pay in Mumbai"],
                rows: [
                    ["Business or data analyst, fresher", "₹4-7 LPA"],
                    ["Data analyst or MIS, 3-7 years", "₹6-12 LPA"],
                    ["Senior data scientist or analytics manager, 8+ years", "₹15-35 LPA"],
                ],
            },
            { k: "h3", t: "State Policy and New Hubs" },
            {
                k: "p",
                r: [
                    "Maharashtra's GCC Policy 2025 targets about 400 new capability centres, ₹50,600 crore of investment and four lakh highly skilled jobs. It also aims to take growth beyond Mumbai and Pune, to Nashik, Nagpur and Chhatrapati Sambhajinagar (",
                    src("Elets eGov on Maharashtra's policy, Oct 2025", ELETS),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Taggd also points to Navi Mumbai's JNPA SEZ, home to a very large warehouse, and the Navi Mumbai International Airport as new sources of logistics jobs (",
                    src("Taggd Mumbai jobs guide, Jan 2026", TAGGD_MUM),
                    "). That matters for analysts, because logistics runs on forecasting and route data.",
                ],
            },
            { k: "h3", t: "Choosing an Elective for Mumbai's Industries" },
            {
                k: "table",
                caption: "Mumbai hiring industries (Taggd, Jan 2026) mapped to Learnbay electives; the problem column is our guidance",
                rowHeads: 1,
                head: ["Industry", "Data problems it pays for", "Elective"],
                rows: [
                    ["Banking, insurance and capital markets", "Credit risk, fraud alerts, claims cost, investor churn", "BFSI"],
                    ["Media and entertainment", "Audience forecasts, content recommendations, ad yield", "Any, with a recommender capstone"],
                    ["Retail and e-commerce", "Demand planning, pricing, basket and loyalty analysis", "Supply Chain, E-Commerce & Retail"],
                    ["Logistics and ports", "Dwell time, route planning, warehouse capacity", "Supply Chain, E-Commerce & Retail"],
                    ["Healthcare", "Patient flow, claims review, diagnostics data", "Healthcare"],
                    ["Manufacturing", "Quality defects, machine downtime, spare-parts demand", "Manufacturing"],
                ],
            },
            {
                k: "p",
                r: ["Most Mumbai learners pick BFSI, because finance is the largest occupier group. Even so, a media analyst or a port planner gets more from a portfolio built around their own industry."],
            },
            { k: "h3", t: "Thane and Navi Mumbai Learners" },
            {
                k: "p",
                r: [
                    "Office growth has moved toward your side of the harbour. Thane-Belapur Road and Thane led Grade A leasing in Q3 2026 (",
                    src("Cushman & Wakefield Mumbai MarketBeat, Sep 2026", CW),
                    "), and Indeed's 9 December results included a data scientist opening in Airoli (",
                    src("Indeed Mumbai search, Dec 2026", INDEED_MUM),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["For a learner in Vashi, Kharghar or Ghodbunder Road, the trip to Churchgate can take longer than a class. So lectures, doubt sessions and project reviews all run online, and lab days stay a choice."],
            },
            {
                k: "p",
                r: ["In short, if you searched for a data science course in Thane or Navi Mumbai, this is the same program, the same fee and the same mentor pool, without a weekly cross-city trip."],
            },
            { k: "h3", t: "What to Ask Before You Pay Any Mumbai Institute" },
            {
                k: "ul",
                items: [
                    [k("Hours taught live:"), " a weekly count of live teaching, kept separate from recorded videos."],
                    [k("Finance depth:"), " whether risk, fraud or credit cases appear in the syllabus, because BFSI leads Mumbai hiring."],
                    [k("Who marks your work:"), " a project mentor's name and the review rhythm, instead of a ticket queue."],
                    [k("Centre access:"), " whether learners can book the centre for project days or only for counselling."],
                    [k("Support after the course:"), " what placement help covers, the eligibility rules and how long it lasts."],
                ],
            },
            { k: "h3", t: "A Study Week Built Around Local Trains" },
            {
                k: "ul",
                items: [
                    [k("Weekday evenings:"), " class from 8:00 to 10:30 PM IST, Monday to Thursday, after you get home."],
                    [k("Weekend mornings instead:"), " 8:00 AM to 12:00 PM IST on Saturday and Sunday, if weekday trains run late."],
                    [k("On the commute:"), " revise notes or replay a session on the Learnbay LMS app, even on a crowded local."],
                    [k("Project hours:"), " a few more each week with your group in the cloud lab, often on Sunday afternoon."],
                    [k("Lab days, optional:"), " capstone or interview practice at Churchgate, planned first with a counsellor."],
                ],
            },
            { k: "h3", t: "Reaching the Churchgate Lab" },
            {
                k: "p",
                r: [
                    "Churchgate is the southern terminus of the Western line, so learners from Borivali, Andheri or Dadar can ride straight in. The station also sits near Chhatrapati Shivaji Maharaj Terminus (",
                    src("Wikipedia, Churchgate station, Dec 2026", CHURCHGATE),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Our rooms are on the 2nd floor of Apeejay House, next to K.C. College (",
                    src("Office Hub listing, Dec 2026", OFFICE_HUB),
                    "). Thane and Navi Mumbai learners, however, usually attend online and plan lab visits ahead.",
                ],
            },
            { k: "h3", t: "Project Ideas from Mumbai's Industries" },
            {
                k: "p",
                r: ["You can take ideas like these into Bring Your Own Project or a capstone. But note that they describe what a learner could build, not work earlier learners have done."],
            },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "UPI fraud scoring", body: "Flag risky payments in near real time and explain each flag to an analyst." },
                    { icon: "file", title: "Motor claim triage", body: "Sort insurance claims by likely cost so adjusters see big ones first." },
                    { icon: "layers", title: "Streaming viewership forecast", body: "Predict weekly views for a show catalogue to plan promotions." },
                    { icon: "cpu", title: "Container dwell-time model", body: "Estimate how long port containers wait, using arrival and cargo data." },
                    { icon: "brain", title: "SIP drop-off risk", body: "Spot mutual fund investors likely to stop their monthly SIPs." },
                    { icon: "chat", title: "Retail basket analysis", body: "Find products bought together across a city store chain." },
                ],
            },
            { k: "h3", t: "Where Mumbai Learners Join From" },
            {
                k: "p",
                r: ["Learners log in from South Mumbai and Lower Parel, from Andheri, Goregaon, Malad and Borivali on the Western side, from Powai, Ghatkopar and Thane, and from Vashi, Airoli and Belapur in Navi Mumbai."],
            },
            { k: "h3", t: "The Western Line, Fast and Slow" },
            {
                k: "p",
                r: [
                    "Churchgate is the southern end of the Western line, which runs about 123.78 km north to Dahanu Road. Slow trains stop everywhere; fast trains stop only at main stations such as Dadar, Bandra, Andheri, Borivali and Virar (",
                    src("Wikipedia, Western line, Dec 2026", WESTERN),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["For a lab day, a fast train from your nearest main station to the terminus is usually the quickest choice. On class days, though, the train matters less: you join from home or revise on the ride back."],
            },
            { k: "h3", t: "Metro Line 3 Now Stops at Churchgate" },
            {
                k: "p",
                r: [
                    "Mumbai Metro Line 3 runs 33.5 km between Aarey JVLR and Cuffe Parade, with 27 stations, 26 of them underground. Its last stretch, Acharya Atre Chowk to Cuffe Parade, opened on 8 October 2025 (",
                    src("Wikipedia, Metro Line 3, Dec 2026", METRO3),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The line has its own Churchgate station, linked to the Western line, with Hutatma Chowk and Chhatrapati Shivaji Maharaj Terminus just before it. It also stops at BKC, Marol Naka (for Line 1) and both airport terminals (",
                    src("Wikipedia, Metro Line 3, Dec 2026", METRO3),
                    ").",
                ],
            },
            {
                k: "table",
                caption: "Ways to reach the Churchgate lab, based on Wikipedia line pages (Dec 2026); check current services before you travel",
                rowHeads: 1,
                head: ["Starting area", "Suggested route", "Note"],
                rows: [
                    ["Borivali, Andheri, Bandra, Dadar", "Western line fast train to Churchgate", "Fast trains stop at these main stations"],
                    ["BKC offices", "Metro Line 3 south to Churchgate", "No change needed"],
                    ["Marol, Andheri East", "Line 1 to Marol Naka, then Line 3 south", "Change at Marol Naka"],
                    ["Airport area", "Metro Line 3 from the T1 or T2 station", "Direct to Churchgate"],
                    ["Thane, Navi Mumbai", "Suburban train to CSMT, then Line 3 two stops to Churchgate", "Or join every class online"],
                ],
            },
            { k: "h3", t: "Navi Mumbai's Airport and the Logistics Data It Brings" },
            {
                k: "p",
                r: [
                    "Navi Mumbai International Airport, at Ulwe in Raigad district, was inaugurated on 8 October 2025 and began commercial operations on 25 December 2025. Its first phase handles 20 million passengers and 0.8 million tonnes of cargo a year (",
                    src("Wikipedia, Navi Mumbai airport, Dec 2026", NMIA),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Together with the JNPA SEZ that Taggd highlights (",
                    src("Taggd Mumbai jobs guide, Jan 2026", TAGGD_MUM),
                    "), that puts passenger, cargo and warehouse data close to Navi Mumbai learners. So the Supply Chain, E-Commerce & Retail elective is the natural fit for this kind of work.",
                ],
            },
            { k: "h3", t: "From Your Current Mumbai Job to a Data Role" },
            {
                k: "table",
                caption: "Mumbai starting points and plausible next data roles (our planning guidance; no outcome implied)",
                rowHeads: 1,
                head: ["Current job", "Plausible next role", "Where to focus"],
                rows: [
                    ["Branch or operations MIS at a bank", "BFSI data analyst", "SQL, Power BI, BFSI elective"],
                    ["Underwriting or claims at an insurer", "Pricing or claims analyst", "Statistics, classification, BFSI elective"],
                    ["Finance or FP&A executive", "Financial analytics", "Forecasting, Tableau, Python"],
                    ["Scheduling or research at a media house", "Audience analyst", "Time series, dashboards, recommender capstone"],
                    ["Documentation or ops at a shipping or freight firm", "Logistics analyst", "Supply Chain elective, forecasting"],
                ],
            },
            { k: "h3", t: "Nine Months for a Mumbai Learner (Approximate)" },
            {
                k: "p",
                r: ["Month ranges are approximate and follow the program's module order. For the real dates, check your batch calendar."],
            },
            {
                k: "ul",
                items: [
                    [k("Start:"), " a short induction, then Python on finance-style tables."],
                    [k("Early months:"), " GenAI foundations first, then generative AI and agent building."],
                    [k("Middle months:"), " statistics, machine learning and NLP, especially the parts BFSI interviews test."],
                    [k("Later months:"), " dashboards in Power BI and Tableau, databases in SQL and MongoDB, and big data with Hadoop and Spark."],
                    [k("Final stretch:"), " capstones, mock interviews and job assistance, with optional Churchgate sessions."],
                ],
            },
            { k: "h3", t: "Decoding a Mumbai Data Job Post" },
            {
                k: "p",
                r: [
                    "Mumbai's Indeed results on 9 December 2026 included an agentic engineering role at Mondelēz International, data scientist posts at Crimson AI and Viridien, and analyst roles at smaller firms (",
                    src("Indeed Mumbai search, Dec 2026", INDEED_MUM),
                    "). Titles alone mislead, so read the duties first.",
                ],
            },
            {
                k: "ul",
                items: [
                    [k("Regulated data:"), " words like KYC, credit or claims signal a BFSI team that values careful validation."],
                    [k("GenAI in the title:"), " expect LLM and agent questions too, alongside classic machine learning."],
                    [k("Suburb in the address:"), " Airoli, Marol or Kandivali changes your commute, so weigh it against the pay band."],
                ],
            },
            { k: "h3", t: "Getting Ready for BFSI Interview Rounds" },
            {
                k: "p",
                r: ["Because BFSI is Mumbai's largest occupier group, practise with finance cases. These are general preparation themes, so ask each recruiter how their rounds actually run."],
            },
            {
                k: "ul",
                items: [
                    [k("Credit:"), " build and explain a default-risk model, then say which errors cost the lender more."],
                    [k("Fraud:"), " handle a heavily imbalanced dataset and choose a sensible alert threshold."],
                    [k("Reporting:"), " write a SQL query for monthly portfolio numbers, then present them in Power BI."],
                    [k("Communication:"), " explain one capstone result to a non-technical manager in two minutes."],
                ],
            },
            { k: "h3", t: "A First Visit to the Churchgate Lab" },
            {
                k: "ol",
                items: [
                    [k("Book a slot:"), " visits are by appointment, so fix a time with a counsellor."],
                    [k("Plan the trip:"), " a Western line fast train or Metro Line 3 to Churchgate."],
                    [k("Bring work:"), " your laptop, cloud lab access and the capstone or resume you want reviewed."],
                    [k("Use the hour well:"), " a review, a mock interview, or EMI questions answered in person before you leave."],
                ],
            },
            { k: "h3", t: "Stay in Mumbai or Look Elsewhere?" },
            {
                k: "p",
                r: [
                    "Mumbai's record 14.6 million sq ft of office leasing in the first nine months of 2026 (",
                    src("Cushman & Wakefield Mumbai MarketBeat, Sep 2026", CW),
                    ") suggests a deep local market. So most learners stay, while placement assistance still covers roles across India.",
                ],
            },
            { k: "h3", t: "One Learner: Neha in Borivali" },
            {
                k: "p",
                r: ["Read the story as an illustration. Neha handles claims MIS at an insurer and takes the weekend batch from Borivali. During the week, she then revises on the Western line."],
            },
            {
                k: "p",
                r: ["Her capstone ranks motor claims by likely cost. Near the end, she rides a fast train to Churchgate once, for a mock interview focused on BFSI cases. Otherwise she never leaves her suburb for class."],
            },
            { k: "h3", t: "A Mumbai Checklist Before You Join" },
            {
                k: "ol",
                items: [
                    [k("Map your route:"), " Western line, Metro Line 3 or both, in case you want lab days."],
                    [k("Pick an elective:"), " BFSI for banks and insurers, Supply Chain for ports and the airport, others by industry."],
                    [k("Choose a batch:"), " weekday evenings if you reach home early, but weekends if trains run late."],
                    [k("Fix the payment:"), " pay in full, spread it on no-cost EMI, or apply for the 0% interest loan."],
                ],
            },
            { k: "h3", t: "Mumbai's Office Map, Zone by Zone" },
            {
                k: "p",
                r: [
                    "Savills found that Central Mumbai together with the Eastern and Western Suburbs took 55% of H1 2026 leasing (",
                    src("Savills Mumbai office watch, 2026", SAVILLS),
                    "). Cushman & Wakefield's Q3 2026 leaders were Thane-Belapur Road, Andheri-Kurla Road and Thane (",
                    src("Cushman & Wakefield Mumbai MarketBeat, Sep 2026", CW),
                    ").",
                ],
            },
            {
                k: "table",
                caption: "Mumbai office zones named in Savills (H1 2026) and Cushman & Wakefield (Q3 2026) reports, with how a learner there usually studies",
                rowHeads: 1,
                head: ["Zone", "Named in", "Usual study pattern"],
                rows: [
                    ["Central Mumbai", "Savills", "Weekday evenings online; Churchgate is close for lab days"],
                    ["Western Suburbs, Andheri-Kurla Road", "Savills, Cushman & Wakefield", "Online classes; a fast train or Metro Line 3 for lab days"],
                    ["Eastern Suburbs", "Savills", "Online classes; Line 3 via Marol Naka if visiting"],
                    ["Thane and Thane-Belapur Road", "Cushman & Wakefield", "Mostly online; weekend batch is popular with long commutes"],
                ],
            },
            { k: "h3", t: "Why BFSI Capability Centres Matter for Data Careers" },
            {
                k: "p",
                r: [
                    "Colliers reports that BFSI made up 22% of India's GCC demand since 2021 and that BFSI GCC leasing nearly tripled between 2021 and 2025 (",
                    src("Colliers GCC demand study, Jul 2026", COLLIERS),
                    "). Mumbai, as the finance capital, therefore sits at the centre of that trend.",
                ],
            },
            {
                k: "p",
                r: ["Capability centres for banks and insurers run risk models, regulatory reporting, fraud monitoring and customer analytics for their global parents. As a result, those seats reward SQL fluency, model validation and clear written explanations."],
            },
            { k: "h3", t: "Media and Entertainment Data" },
            {
                k: "p",
                r: [
                    "Taggd lists media and entertainment among Mumbai's main hiring industries (",
                    src("Taggd Mumbai jobs guide, Jan 2026", TAGGD_MUM),
                    "). Studios, broadcasters and streaming teams track viewership, ad inventory, release timing and audience segments.",
                ],
            },
            {
                k: "p",
                r: ["Good practice projects here include a weekly viewership forecast, a content recommender and a dashboard that compares campaigns. None needs a media job first, because public datasets are enough to start."],
            },
            { k: "h3", t: "Port, Shipping and Warehouse Data" },
            {
                k: "p",
                r: [
                    "With the JNPA SEZ and the Navi Mumbai airport both cited as new logistics job sources (",
                    src("Taggd Mumbai jobs guide, Jan 2026", TAGGD_MUM),
                    "), freight data is growing across the harbour: container movements, truck slots and warehouse stock.",
                ],
            },
            {
                k: "p",
                r: ["Learners from shipping or freight back offices already understand the documents. So adding forecasting and optimisation from the syllabus turns that knowledge into an analyst profile."],
            },
            { k: "h3", t: "Reading Mumbai Pay Bands Sensibly" },
            {
                k: "p",
                r: [
                    "Taggd's Mumbai bands run from ₹4-7 LPA for fresher analysts to ₹15-35 LPA for senior data scientists and analytics managers with 8+ years (",
                    src("Taggd Mumbai jobs guide, Jan 2026", TAGGD_MUM),
                    "). Such wide ranges reflect employer type, domain and seniority.",
                ],
            },
            {
                k: "ul",
                items: [
                    [k("Compare like with like:"), " a capability centre, a startup and a services firm pay differently for the same title."],
                    [k("Count total cost of the job:"), " a long daily commute also changes what a pay band is worth to you."],
                    [k("Treat bands as market data:"), " they describe Mumbai's market, not what any Learnbay learner will earn."],
                ],
            },
            { k: "h3", t: "Beyond the City: Maharashtra's Other GCC Centres" },
            {
                k: "p",
                r: [
                    "Maharashtra's 2025 policy aims to spread capability centres to Nashik, Nagpur and Chhatrapati Sambhajinagar as well as Mumbai and Pune (",
                    src("Elets eGov on Maharashtra's policy, Oct 2025", ELETS),
                    "). So learners with family ties in those cities may find more choice over time.",
                ],
            },
            {
                k: "p",
                r: ["Because every class is online, moving within Maharashtra mid-course does not interrupt your batch. Only lab days are tied to Churchgate."],
            },
            { k: "h3", t: "Using the Train Ride Well" },
            {
                k: "ul",
                items: [
                    [k("Morning ride:"), " re-read yesterday's notes on the Learnbay LMS app."],
                    [k("Evening ride:"), " list doubts to raise in the next live class."],
                    [k("Weekend:"), " keep longer coding sessions for a desk instead of a crowded compartment."],
                ],
            },
            { k: "h3", t: "A Mumbai Portfolio in Three Pieces (Illustrative)" },
            {
                k: "ol",
                items: [
                    [k("Finance:"), " a credit-default or fraud model with a written note on its errors."],
                    [k("Media or retail:"), " a viewership or sales forecast shown in Tableau."],
                    [k("Logistics:"), " a container dwell-time or delivery-slot model on public port data."],
                ],
            },
            {
                k: "p",
                r: ["This is a sample mix, not a requirement. Instead, your mentor helps you choose projects that match the Mumbai employers you are targeting."],
            },
            { k: "h3", t: "A Short BFSI Glossary for Mumbai Interviews" },
            {
                k: "p",
                r: ["Bank and insurer interviewers expect you to know the business words behind the data. These plain definitions help, but they are study aids, not legal or regulatory guidance."],
            },
            {
                k: "ul",
                items: [
                    [k("KYC:"), " know your customer, the identity checks a lender runs before opening an account."],
                    [k("AML:"), " anti-money laundering, the monitoring that flags suspicious transfers."],
                    [k("NPA:"), " a non-performing asset, a loan whose repayments have stopped for a set period."],
                    [k("Loss ratio:"), " claims paid as a share of premiums earned, a core insurance health metric."],
                    [k("AUM:"), " assets under management, the money a fund house looks after for investors."],
                ],
            },
            {
                k: "p",
                r: ["Pick two of these and build a project around each. Then explain a fraud flag or a default score in these terms, so a Mumbai panel sees that you understand why the model exists."],
            },
            { k: "h3", t: "Thane and Central Line Learners" },
            {
                k: "p",
                r: ["Learners along the Central line usually reach South Mumbai at CSMT. From there, Metro Line 3 runs two stops, through Hutatma Chowk, to its Churchgate station. So a lab day needs no extra bus or taxi."],
            },
            {
                k: "p",
                r: ["For daily study, though, a Thane learner rarely travels. Classes, doubt sessions and project reviews all run online, so the weekend batch often suits Thane professionals with long weekday commutes."],
            },
            { k: "h3", t: "Finance, Media or Logistics: Choosing Your Mumbai Lane" },
            {
                k: "p",
                r: ["Mumbai offers three broad data lanes. Finance pays for rigour and audit trails. Media, in contrast, pays for audience insight and speed. Logistics pays for forecasts that keep containers, trucks and stock moving on time."],
            },
            {
                k: "p",
                r: ["Choose the lane closest to your current job, because your domain knowledge is the advantage a fresh graduate lacks. For example, a claims officer switching into fraud analytics starts ahead of someone learning insurance from scratch."],
            },
            { k: "h3", t: "What a Mumbai Hiring Panel Wants to See" },
            {
                k: "ul",
                items: [
                    [k("A clean notebook:"), " readable code, comments and a results section a manager can skim."],
                    [k("Domain sense:"), " why the model matters to a bank, a broadcaster or a port operator."],
                    [k("Honest limits:"), " where the model fails and what data would fix it."],
                    [k("Presentation:"), " one Tableau or Power BI view that answers the business question in a glance."],
                ],
            },
            {
                k: "p",
                r: ["Treat this as general preparation guidance, not a description of any particular employer's panel."],
            },
            { k: "h3", t: "BKC: Banks, Regulators and the Exchange in One District" },
            {
                k: "p",
                r: [
                    "Bandra Kurla Complex packs much of Mumbai finance into a few streets. ICICI Bank, Kotak Mahindra Bank, Citibank, State Bank of India and Bank of Baroda have offices there, and so do SEBI, NABARD and the National Stock Exchange of India (",
                    src("Wikipedia, Bandra Kurla Complex, read 10 Dec 2026", BKC),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["For a data learner, that cluster explains why credit, fraud and market-data cases come up so often in Mumbai interviews. Still, BKC also hosts Amazon and Spotify offices, so not every BKC role is a banking one."],
            },
            { k: "h3", t: "Head Offices Beyond Banking" },
            {
                k: "p",
                r: [
                    "Mumbai is also a head-office city for pharma. Sun Pharma (",
                    src("Wikipedia, Sun Pharma", SUN),
                    "), Cipla (",
                    src("Wikipedia, Cipla", CIPLA),
                    ") and Lupin (",
                    src("Wikipedia, Lupin", LUPIN),
                    ") are all headquartered in Mumbai, each read 10 Dec 2026.",
                ],
            },
            {
                k: "p",
                r: [
                    "Retail and consumer brands add more analytics work. For instance, DMart's parent, Avenue Supermarts, is headquartered in Powai (",
                    src("Wikipedia, DMart, read 10 Dec 2026", DMART),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Beyond retail, Tata Consumer Products, Godrej Consumer Products and Colgate-Palmolive count among the city's consumer goods firms (",
                    src("Wikipedia, Economy of Mumbai, read 10 Dec 2026", ECON),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["So a healthcare elective suits a medical representative or a pharma MIS executive, and the retail elective suits store planners. In both cases, the domain you already know becomes the brief for your capstone."],
            },
            { k: "h3", t: "Quarter-End, Audit Season and Your Study Plan" },
            {
                k: "p",
                r: ["Bank and insurer staff in Mumbai know the crunch weeks: quarter-end closing, audit visits and, for many, March year-end. Plan around them before you pick a batch."],
            },
            {
                k: "ul",
                items: [
                    [k("Before a crunch:"), " finish the project milestone due that month, so the busy week only costs you lectures."],
                    [k("During it:"), " catch up on the Learnbay LMS app later, then bring doubts to the next live session."],
                    [k("If it runs long:"), " use the 3-year Flexi subscription and rejoin the same module in a later batch."],
                ],
            },
            {
                k: "p",
                r: ["In practice, office peaks are when working learners tend to fall behind. So the Flexi subscription is there to make sure a hard month does not end the course."],
            },
        ],
    },
    genai: {
        h2: "How GenAI and Agents Fit In",
        body: [
            ["Mumbai's analytics teams now work with language models, so you practise prompting, retrieval with LangChain, fine-tuning and image models such as Stable Diffusion."],
            [
                "After that, later modules build agents with CrewAI, LangGraph and MCP, deployed on AWS Bedrock. To plan your learning, follow this ",
                link("step-by-step generative AI learning path", "/blogs/step-by-step-generative-ai-learning-path"),
                ".",
            ],
        ],
    },
    tools: { h2: "Data Science Tools in the Mumbai Course", lead: "tools across the syllabus, with Python, XGBoost, PyTorch, Power BI, MongoDB, Spark and LangChain among them." },
    placement: {
        h2: "Job Assistance for Mumbai Data Science Learners",
        lead: [
            "Career help runs through the course and for a year after it, through a dedicated placement cell. Learnbay learners also work at 350+ companies, and 300+ alumni hold lead or managerial roles. Eligible learners (70%+ in assessments) get:",
        ],
        bullets: ["1:1 mock interviews with industry experts", "A resume rebuilt for MNC and product-startup screens", "Portfolio review of your capstones", "Referrals across 350+ hiring partners"],
        jobsH2: "Data Science Jobs in Mumbai",
        jobsLead: ["Roles open to you after the course:"],
        market: [
            {
                k: "p",
                r: [
                    "Mumbai hiring is spread across the region, not just South Mumbai. For example, Indeed's 9 December 2026 listings placed roles in Kandivali East, Marol and Airoli as well as the city at large (",
                    src("Indeed Mumbai search, Dec 2026", INDEED_MUM),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Taggd puts data analysts with 3-7 years at ₹6-12 LPA and senior data scientists or analytics managers at ₹15-35 LPA in Mumbai (",
                    src("Taggd Mumbai jobs guide, Jan 2026", TAGGD_MUM),
                    "). These are market figures, not Learnbay outcomes.",
                ],
            },
        ],
        salaryH3: "Data Science Pay Across India",
        salaryLead: ["For comparison, here are national bands by role (", src("Taggd India salary table, Nov 2025", TAGGD_DS), "):"],
        salaryNote: ["Your offer will depend on experience, domain and employer, so treat these as bands. Learnbay does not promise a salary."],
    },
    projects: {
        h2: "Industry Projects and Capstones for Mumbai Learners",
        intro: "Projects come from your elective's industry, run in the cloud lab and end in capstones you can finish online or at Churchgate.",
        // Amazon Customer Review Analysis (retail head offices, BKC tech), Samsung Health Monitor App (pharma head offices),
        // IBM HR Analytics (Mumbai's large group employers): live order 0 Samsung, 1 IBM HR, 2 Amazon, 3 BMW
        pick: [2, 0, 1],
        demand: {
            h3: "Data science projects Mumbai employers hire for",
            lead: [
                "Mumbai's head offices hire for a few clear kinds of data work. So the table below maps each local industry to a named employer and to the program project, module or domain elective that builds the matching skill.",
            ],
            caption: "Mumbai industries, employers based in the city and the matching part of the program (employer facts from Wikipedia, read 10 Dec 2026; not Learnbay placements)",
            head: ["Local industry", "Who hires in Mumbai (sourced)", "What you build in the program"],
            rows: [
                [
                    "Banking and capital markets",
                    "ICICI Bank, Kotak Mahindra Bank, Citibank, SBI and the National Stock Exchange of India, all with offices in BKC",
                    "BFSI elective: credit-risk and fraud scoring with the statistics and machine learning module, then portfolio reports in SQL and Power BI",
                ],
                [
                    "Insurance",
                    "LIC, headquartered in Mumbai",
                    "BFSI elective: claims-cost models, plus text classification on claim notes from the advanced NLP module",
                ],
                [
                    "Pharma and healthcare",
                    "Sun Pharma, Cipla and Lupin, each headquartered in Mumbai",
                    "Healthcare elective and the Samsung Health Monitor App project: activity data turned into health recommendations",
                ],
                [
                    "Retail and consumer goods",
                    "Avenue Supermarts (DMart) in Powai; Tata Consumer Products and Godrej Consumer Products",
                    "Supply Chain, E-Commerce & Retail elective and the Amazon Customer Review Analysis project: review insight shown in a visual dashboard",
                ],
                [
                    "Media and entertainment",
                    "Zee Entertainment, headquartered in Mumbai, where most of India's TV networks are based",
                    "Advanced NLP module (embeddings, topic models, text classification) and Tableau dashboards for audience data",
                ],
                [
                    "Large group employers (HR)",
                    "Tata Group, Reliance Industries and Aditya Birla Group, all based in Mumbai",
                    "HR elective and the IBM HR Analytics project: regression models on employee performance data",
                ],
            ],
            source: [
                "Sources, each read 10 Dec 2026: ",
                src("Wikipedia, Bandra Kurla Complex", BKC),
                "; ",
                src("Wikipedia, LIC", LIC),
                "; ",
                src("Wikipedia, Sun Pharma", SUN),
                ", ",
                src("Cipla", CIPLA),
                " and ",
                src("Lupin", LUPIN),
                "; ",
                src("Wikipedia, DMart", DMART),
                "; ",
                src("Wikipedia, Zee Entertainment", ZEE),
                "; ",
                src("Wikipedia, Economy of Mumbai", ECON),
                ". Employers are named as part of Mumbai's market, not as Learnbay hiring partners.",
            ],
        },
    },
    centre: {
        h2: "Churchgate Centre: Project Lab and Counselling",
        body: [
            ["Learnbay's Mumbai centre is on the 2nd floor of Apeejay House, close to Churchgate station. So Western line commuters can ride straight to the line's southern end."],
            ["The lab is optional. Use it for capstone sessions, interview practice or a chat with a counsellor about EMI, but book a slot first."],
            ["Searching for a data science course in Thane or Navi Mumbai? Every lecture is online, so this same program works from there, with Churchgate for occasional lab days."],
        ],
    },
    guidesIntro: "Comparing Mumbai institutes or planning your first data role? Then start with these guides on careers, tools and how to pick a program.",
    faq: [
        {
            q: "Where is the Mumbai data science centre?",
            a: "Business Centre, 2nd Floor, Apeejay House, Dinshaw Vacha Road, Churchgate, Mumbai 400020, near K.C. College and a short walk from Churchgate station. Visits need a booked slot.",
        },
        {
            q: "What are the data science course fees in Mumbai?",
            a: "Expect ₹1,20,000 + GST for nine months of training. Monthly no-cost EMI works, as does a 0% interest loan backed by Aadhaar, PAN and recent payslips. A profile review can also cut the fee by up to 25%.",
        },
        {
            q: "Is there a data science course in Thane or Navi Mumbai?",
            a: "Yes, through live online classes: learners in Thane, Vashi, Airoli and Belapur join the same batches as everyone else. Lab sessions are at Churchgate, and you book them only if you want face-to-face project time.",
        },
        {
            q: "Which companies hire data scientists in Mumbai?",
            a: "Mumbai listings on Indeed, checked on 9 December 2026, included Mondelēz International, Crimson AI, Viridien in Airoli and Trium Info. BFSI firms are also the city's largest office occupiers, per Savills, and pharma head offices such as Sun Pharma, Cipla and Lupin are in Mumbai too. These are market facts, not Learnbay placements.",
        },
        {
            q: "What is the data scientist salary in Mumbai?",
            a: "Taggd's January 2026 Mumbai guide puts data analysts with 3-7 years at ₹6-12 LPA and senior data scientists or analytics managers with 8+ years at ₹15-35 LPA. Pay depends on experience, domain and employer.",
        },
        {
            q: "Can I learn data science in Mumbai alongside a full-time job?",
            a: "Yes. Pick weekday evenings or weekend mornings, revise on the Learnbay LMS app during your commute, and if a quarter-end crunch hits, the 3-year Flexi subscription lets you pick up with a later batch.",
        },
        {
            q: "Do Mumbai learners get offline sessions?",
            a: "Yes, for projects. Lectures are always online, but your capstone work and mock interviews may take place at the Churchgate lab. Classes never require you to travel.",
        },
        {
            q: "Which data science projects suit Mumbai's banks and insurers?",
            a: "Banking and insurance lead Mumbai's market, from ICICI Bank and the NSE in BKC to LIC. So take the BFSI elective and build credit-risk and fraud scoring models, then portfolio reports in SQL and Power BI. Insurance staff can also add claims-cost models and text classification on claim notes.",
        },
    ],
    faqLabel: "Mumbai Questions",
    faqSub: "Fees, the Churchgate lab, Thane and Navi Mumbai access, salaries and data hiring",
    courseDescription: "Data science course in Mumbai: 9 months of live online classes in Python, statistics, machine learning, GenAI, Power BI, SQL and Spark, plus 8 to 15 live industry projects, optional project labs at Churchgate, an IBM course completion certificate and a capstone project certificate, and a year of job assistance after the course.",
    closing: {
        title: "See where you stand in 10 minutes.",
        body: "A quick online test measures you against the data roles open in Mumbai. Want to speak to someone first? Our counsellors answer calls and WhatsApp.",
        related: ["Not sure which program fits? Read ", link("how to choose a data science program", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), "."],
    },
    areasLede: "Learners from South Mumbai to Thane and Navi Mumbai attend live online; the optional lab is at Churchgate.",
    sources: [
        "https://in.indeed.com/Data-Scientist-jobs-in-Mumbai,-Maharashtra | about 400 data scientist vacancies; Mondelēz, Crimson AI, Viridien (Airoli), Trium Info, coto (Marol), PCPL (Kandivali East) | 9 Dec 2026",
        "https://www.savills.co.uk/research_articles/256536/238390-1 | Mumbai H1 2026: 6.0 mn sq ft; BFSI 26%, tech 13%; Central, Eastern and Western Suburbs 55% | 9 Dec 2026",
        "https://www.cushmanwakefield.com/en/india/insights/marketbeat-india/mumbai-marketbeat | Q3 2026: 3.9 MSF, record 14.6 MSF in 9M; Thane-Belapur Road, Andheri-Kurla Road, Thane top submarkets; led by professional services and BFSI | 9 Dec 2026",
        "https://egov.eletsonline.com/2025/10/maharashtra-unveils-gcc-policy-2025-to-attract-50600-cr-investments-and-4-lakh-jobs/ | Maharashtra GCC Policy 2025: ~400 GCCs, Rs 50,600 crore, 4 lakh jobs | 9 Dec 2026",
        "https://www.nbmcw.com/news/reports-insights/gcc-demand-to-expand-beyond-technology-sector-colliers-india.html | Colliers: Navi Mumbai emerging GCC market; BFSI 22% of GCC demand since 2021 | 9 Dec 2026",
        "https://taggd.in/blogs/jobs-in-mumbai/ | Mumbai analytics salaries by experience; hiring industries; JNPA SEZ, Navi Mumbai airport | 9 Dec 2026",
        "https://taggd.in/blogs/data-science-jobs/ | national data science salary bands (course-ds.ts table) | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/Western_line_(Mumbai_Suburban_Railway) | Churchgate to Dahanu Road, 123.78 km; fast and slow trains | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/Line_3_(Mumbai_Metro) | Line 3: 33.5 km, 27 stations, Churchgate station, last phase opened 8 Oct 2025 | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/Navi_Mumbai_International_Airport | Ulwe; inaugurated 8 Oct 2025; commercial operations 25 Dec 2025; 20 mn passengers, 0.8 mn t cargo | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/Churchgate_railway_station | southern terminus of the Western line; near CSMT | 9 Dec 2026",
        "https://www.office-hub.com/in/properties/3-dinshaw-vacha-rd-near-kc-college-churchgate-mumbai-maharashtra-a0vQg00000GPBezIAH | Apeejay House near K.C. College, Churchgate | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/Bandra_Kurla_Complex | BKC offices: ICICI Bank, Kotak Mahindra Bank, Citibank, SBI, Bank of Baroda, NABARD, SEBI, NSE; also Amazon, Spotify | 10 Dec 2026",
        "https://en.wikipedia.org/wiki/Life_Insurance_Corporation | LIC headquartered in Mumbai | 10 Dec 2026",
        "https://en.wikipedia.org/wiki/Sun_Pharma | Sun Pharma headquartered in Mumbai | 10 Dec 2026",
        "https://en.wikipedia.org/wiki/Cipla | Cipla headquartered in Mumbai | 10 Dec 2026",
        "https://en.wikipedia.org/wiki/Lupin_Limited | Lupin headquartered in Mumbai | 10 Dec 2026",
        "https://en.wikipedia.org/wiki/Zee_Entertainment_Enterprises | Zee Entertainment headquartered in Mumbai | 10 Dec 2026",
        "https://en.wikipedia.org/wiki/DMart | Avenue Supermarts (DMart) headquartered in Powai, Mumbai | 10 Dec 2026",
        "https://en.wikipedia.org/wiki/Economy_of_Mumbai | most Indian TV networks in Mumbai; Tata Consumer Products, Colgate-Palmolive, Godrej Consumer Products; Tata Group, Reliance, Aditya Birla Group based in Mumbai | 10 Dec 2026",
    ],
};
export const applyMumbaiDs = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
