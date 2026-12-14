import { FDE_CENTRES } from "../../pilot/fde-centres";
import { DS_COURSE, DS_HUB } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Pune (existing live URL, kept indexed; client go-ahead for the DS city pages, 9 Dec 2026).
 * Built on the page's own live data (stories, support, fee block, lab id, domain electives, project cards). Sells the
 * Data Science and GenAI Program, as every DS city page does (course-ds.ts).
 *
 * Keywords (Semrush India, Dec 2026, Keyword Owners sheet, 9,470/month): data science course in pune, data science
 * courses in pune, data science training in pune, data science institute in pune, data science course fees in pune.
 * "best data science course in Pune" stays with /blogs/best-data-science-course-in-pune (linked once, in the closing).
 * H1 ending "with Domain Electives and Placement Support": differs from FDE Pune ("for IT Professionals") and AI Pune
 * ("with GenAI and Agentic AI Projects").
 *
 * Centre: Viman Nagar (FDE_CENTRES.pune): optional classroom labs and counselling visits.
 *
 * Live page claims (datascience__pune__data-science-course-training-in-pune.json), read 9 Dec 2026.
 * CARRIED (true for this program):
 *  - IBM certification and the capstone project certificate (kit certificates: IBM and capstone; client rule, 10 Dec 2026)
 *  - live, expert-led online training for freshers and software professionals (hero, who cards)
 *  - special programming classes for learners from non-technical backgrounds (intro, who cards, fit)
 *  - domain specialisation and domain electives chosen with a mentor after a profile review (domain intro; the live
 *    electives list is kept by the kit's domain block)
 *  - 8 to 15 live industry projects and 2 to 3 capstone projects, run online from anywhere (projects intro, why)
 *  - projects done in groups, each with an assigned project mentor (why intro)
 *  - a mentor change on request if the teaching style does not suit you (why intro)
 *  - classroom sessions / offline project experience in the project innovation lab: hybrid mode, theory online and
 *    capstones and interview prep in the classroom (modes, centre, local FAQ)
 *  - 1:1 doubt-clearing sessions (modes, why cards)
 *  - 3-year Flexi subscription (kit Flexi Pass; the live "two-year subscription" card is superseded by the program's 3 years)
 *  - switch between weekday and weekend batches (modes, Flexi Pass)
 *  - job-ready interview support, mock interviews modelled on MNC rounds, interview calls in your chosen domain,
 *    referrals to 350+ hiring partners (placement bullets)
 *  - tools: Advanced Excel, SQL, MongoDB, Tableau, Power BI, big data, Spark, Python, time series (all in the syllabus;
 *    tools lead and genai body)
 *  - 9 months (kit duration)
 *  - 1000+ alumni started working soon after the course; 300+ joined data science leadership or manager roles after
 *    Learnbay's managers program (why intro, worded as the live page ties it)
 *  - ₹1,20,000 + 18% GST (fee block); no-cost EMI and an interest-free loan on Aadhaar, PAN and 3 salary slips (fee FAQ);
 *    up to 25% scholarship; Learnbay's DS and AI programs range ₹1,20,000 to ₹1,59,000 (fee FAQ)
 *  - a Pune data scientist salary figure (replaced by a sourced one, below)
 *  - Learnbay also runs machine learning and AI courses in Pune with a classroom option (whoMore links)
 *  - alumni stories, reviews and the 24x7 learner support band (kept from the live data by the kit)
 * LEFT OUT (with reason):
 *  - "100% placement assistance" (meta) and "Best" in the title and H1: an absolute promise, and the city blog owns "best"
 *  - "9-13 months", "300+ hours", "200+ / 250+ / 400+ / 500+ hours", 8+ / 12+ / 15+ / 20+ projects, 6-8 IBM
 *    certificates and 1-year Flexi: they describe the four older programs (Foundation, Advance, Managers, Master),
 *    not this one; this program's figures are 9 months, 8 to 15 projects and a 3-year Flexi Pass
 *  - "lifetime accessibility of recorded live classroom videos": a Foundation program line; access here is the Flexi Pass
 *  - "MAANG data scientists" and "FAANG experts": not verifiable; mentors are shown by name and employer by the kit
 *  - "250+ MNCs & FinTech startups" and "assisted over 500+ aspirants": superseded by 350+ hiring partners and 35,000+ learners
 *  - "₹8,20,000 average data scientist salary in Pune": no source given; replaced by Indeed's figure, dated
 *  - "1105 million data scientist jobs by 2026" and the Forbes "2.5 quintillion bytes" line: unsourced and not about Pune
 *  - "Deployment (AWS + GCP)": this program deploys on AWS and Azure; GCP is not in the syllabus
 *  - 15-20% early-bird scholarship, EMI "up to 9 months", group discount, refund, job-assistance term and 70% eligibility
 *    rule: superseded by up to 25% scholarship and 6/9/12-month no-cost EMI, or answered once on the DS hub FAQ
 *  - "job assistance until placed": conflicts with the published 1-year term (hub FAQ)
 *  - the "175%" and "9K+" bands: they come from the base data and are untouched; not repeated in this copy
 */
// Sources, each read on 9 Dec 2026
// KPMG in India (with AMCHAM), 3 Jun 2026: 500+ GCCs in Pune, 130+ entered or expanded since 2024, ~55% U.S.-headquartered,
// ~90,000 STEM graduates a year, Maharashtra GCC Policy 2025 targets 400 new GCCs and 4 lakh high-skilled jobs
const KPMG = "https://kpmg.com/in/en/insights/2026/06/pune-a-strong-growth-frontier-for-global-capability-centers-in-india.html";
// Analytics India Magazine, 19 Jun 2026, citing Zinnov: ~3,06,800 GCC professionals in Pune (~13% of India's installed GCC
// talent); software and internet, BFSI and automotive = 65% of that pool; BNY Mellon and American Express on the financial side
const AIM = "https://analyticsindiamag.com/gcc/why-indias-automotive-talent-capital-still-lives-in-bengalurus-shadow";
// People Matters, 1 May 2026: Accenture GCC at Phoenix Millennium Towers, Baner; 6 lakh+ sq ft; "artificial intelligence
// and data science" among likely hiring areas
const PM_ACN = "https://www.peoplematters.in/news/business/accenture-signs-indian-rupee325-crore-pune-office-deal-to-set-up-global-capability-centre-49508";
// Quess Corp India GCC Tech Talent Landscape Q2 FY27 via CXOToday, 5 Nov 2026: Pune the only Tier-1 metro where GCC tech
// hiring demand grew (~2%); AI, data and analytics 19.7% of GCC tech demand; 38-42% supply gap in AI, data and analytics
const QUESS = "https://cxotoday.com/cybersecurity/the-specialized-talent-surge-3-in-10-gcc-tech-mandates-focus-on-ai-data-analytics-and-cybersecurity/";
// Indeed India, data scientist salaries in Pune: ₹11,58,637 a year average, 15 salaries reported, updated 23 Nov 2026;
// typical range ₹6,39,733-₹20,98,438; top companies (job postings, past 36 months): IDFC FIRST Bank ₹18,40,000, Mastercard
// ₹18,10,000, ARKRAY ₹17,66,667, GEP ₹17,16,667, Ciena ₹16,55,000, HERE Technologies ₹16,41,667; by title: junior
// ₹4,12,126, senior ₹21,60,198, lead ₹17,10,280, principal ₹15,01,753 a year; nearby: Mumbai ₹13,40,506, Nashik ₹10,35,133
const INDEED = "https://in.indeed.com/career/data-scientist/salaries/Pune--Maharashtra";
// Autocar Professional, 24 Apr 2026: JSW Motors and Tata Elxsi JNEXT technology centre in Pune; machine learning analytics,
// digital twins and cloud platforms for vehicle diagnostics, performance optimisation and predictive maintenance
const JSW = "https://www.autocarpro.in/news/jsw-motors-and-tata-elxsi-establish-pune-technology-center-132237";
// Autocar Professional, 14 Oct 2026: Hyundai Talegaon plant, up to ₹11,000 crore in phases, 1,70,000 vehicles a year now,
// AI-based quality inspection and predictive maintenance
const HYUNDAI = "https://www.autocarpro.in/news/hyundai-motor-india-opens-pune-plant-marking-expansion-beyond-chennai-base-135235";
// Analytics India Magazine, 3 Dec 2025: UST Balewadi office (EQ Smartworks), 80,000 sq ft, 1,000+ seats, 3,500-6,000 job
// opportunities over 3-5 years; Pune centre of excellence 2,000+ employees; AI and data among focus areas
const UST = "https://analyticsindiamag.com/ai-news-updates/ust-opens-new-pune-office-plans-to-add-up-to-6000-jobs";
// Analytics India Magazine, 5 Feb 2026: Vanderlande India innovation centre in Pune, two acres; India GCC 1,300+ employees;
// warehousing, airport and parcel automation; robotics, autonomous systems, AI
const VANDER = "https://analyticsindiamag.com/ai-news/logistics-automation-co-vanderlande-opens-india-innovation-centre-in-pune";
// Outlook Business, 22 May 2026: QAD | Redzone engineering and AI hub inaugurated in Pune on 11 May 2026; AI, cloud
// platforms, product engineering, industrial data systems
const QAD = "https://www.outlookbusiness.com/spotlight/news-wire/qad-redzone-strengthens-ai-commitment-with-new-pune-hub-inauguration";
// People Matters (PTI), 19 Nov 2026: Infinite Electronics GCC in Pune; customer operations, product operations, supply
// chain, sourcing, AI
const INFINITE = "https://www.peoplematters.in/amp/news/business/infinite-electronics-builds-strategic-global-capability-in-pune-to-power-its-next-phase-of-growth-53428";
// Wikipedia, Pune Metro: Purple Line PCMC Bhavan-Swargate; Aqua Line Vanaz-Ramwadi; Line 3 Hinjawadi-Civil Court via
// Balewadi, 23.2 km (PMRDA)
const METRO = "https://en.wikipedia.org/wiki/Pune_Metro";
// Autocar Professional, 4 Nov 2026 (read 10 Dec 2026): Mercedes-Benz India adds ₹200 crore for manufacturing, new product
// start-ups and shopfloor digitisation (₹3,200 crore in all); camera-based computer vision AI and robotics in welding,
// riveting and painting
const MB = "https://www.autocarpro.in/news/mercedes-benz-commits-additional-rs-200-crore-to-local-operations-as-it-launches-glc-ev-135724";
const AI_PUNE = "/datascience/pune/artificial-intelligence-ai-course-training-pune";
const ML_PUNE = "/datascience/pune/machine-learning-course-training-in-pune";
const DS_BLOG_PUNE = "/blogs/best-data-science-course-in-pune";
export const DS_PUNE_CITY = {
    course: "ds",
    place: "pune",
    slug: "data-science-course-training-in-pune",
    city: "Pune",
    key: "pune",
    locality: "Pune",
    region: "Maharashtra",
    centre: FDE_CENTRES.pune,
    title: "Data Science Course in Pune with Placement - Learnbay",
    description: "Data science course in Pune: 9 months of live classes, domain projects, an optional Viman Nagar lab and IBM certificate. ₹1,20,000 + GST, no-cost EMI.",
    ogDescription: "Live data science and GenAI training for Pune learners: Python, statistics, ML, Power BI and LLMs, 8 to 15 industry projects, optional Viman Nagar lab sessions and placement assistance.",
    keywords: [
        "data science course in Pune",
        "data science courses in Pune",
        "data science training in Pune",
        "data science institute in Pune",
        "data science course fees in Pune",
    ],
    updated: "2026-12-09",
    h1: "Data Science Course in Pune",
    h1Span: "with Domain Electives and Placement Support",
    // a subset of the FDE Pune page's localities, each PIN checked against India Post data (4 Dec 2026)
    areas: [
        "Viman Nagar [411014]", "Vadgaon Sheri [411014]", "Yerwada [411006]", "Dhanori [411015]", "Lohegaon [411047]", "Wagholi [412207]",
        "Mundhwa [411036]", "Hadapsar [411028]", "Hadapsar Industrial Estate [411013]", "Wanowrie [411040]", "Kondhwa Budruk [411048]", "Shivajinagar [411005]",
        "Deccan Gymkhana [411004]", "Model Colony [411016]", "Swargate [411042]", "Bibwewadi [411037]", "Aundh [411007]", "Baner [411045]", "Bavdhan [411021]",
        "Sus [411021]", "Pimple Gurav [411061]", "Khadki [411003]", "Hinjewadi [411057]", "Wakad [411057]", "Punawale [411033]", "Chinchwad [411033]",
        "Pimpri Colony [411017]", "Akurdi [411035]", "Bhosari [411026]", "Moshi [412105]", "Chakan [410501]", "Kothrud [411038]", "Karve Nagar [411052]",
        "Warje [411058]", "Dhayari [411041]", "Katraj [411046]",
    ],
    reviewShuffle: 24,
};
const C = DS_PUNE_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI Program · Live Classes · Viman Nagar Lab",
        lede: [
            "Learnbay's ",
            k("data science course in Pune"),
            " teaches Python, statistics, machine learning, BI dashboards and GenAI in live evening or weekend classes. First pick a domain elective, then work through industry projects and finish with capstones a mentor signs off.",
        ],
    },
    answer: "Learnbay's data science course in Pune is a 9-month, live online Data Science and GenAI Program with optional classroom labs in Viman Nagar. The fee is ₹1,20,000 + GST, with no-cost EMI over 6, 9 or 12 months. You earn an IBM course completion certificate and a capstone project certificate, with placement assistance.",
    about: {
        h2: "Data Science Course in Pune: What the 9 Months Cover",
        intro: [
            "The program climbs from Python basics through statistics, machine learning, dashboards and big data to generative AI. Freshers and working professionals share one syllabus, but non-coders get extra programming classes first. By the end, three things go into your portfolio:",
        ],
        outcomes: [
            { icon: "layers", title: "A business dashboard", body: "Built in Power BI or Tableau on real data, then written up as the story it tells." },
            { icon: "brain", title: "A tested prediction model", body: "From raw data to a validated model, so you can answer the metrics questions a reviewer asks." },
            { icon: "file", title: "A domain capstone", body: "One industry problem, worked end to end until your project mentor signs it off." },
        ],
        note: [
            k("Pune right now:"),
            " Zinnov counts roughly 3,06,800 professionals in Pune's global capability centres, about 13% of India's GCC talent, and banking firms such as BNY Mellon and American Express are among the employers (",
            src("Analytics India Magazine citing Zinnov, Jun 2026", AIM),
            ").",
        ],
        careerH2: "Is Data Science a Good Career in Pune for 2027?",
        career: [
            [
                "Yes, and the city is holding up better than most. In July-September 2026, for example, Pune was the only Tier-1 metro where GCC tech hiring demand grew, by about 2% (",
                src("Quess Corp via CXOToday, Nov 2026", QUESS),
                ").",
            ],
            [
                "Data skills are also a big part of that demand. AI, data and analytics made up 19.7% of GCC tech hiring nationally that quarter, and Quess puts the gap between demand and qualified supply at 38-42%.",
            ],
            ["Planning the route? Follow the ", link("data science roadmap, beginner to specialist", "/blogs/data-science-roadmap-beginner-to-specialist"), "."],
        ],
        stats: [
            { value: "500+", label: "GCCs operating in Pune (KPMG in India)" },
            { value: "13%", label: "of India's GCC talent works in Pune (Zinnov)" },
            { value: "129%*", label: "average hike reported by Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} KPMG and Zinnov numbers are market context, not results Learnbay achieved.`,
    },
    local: {
        h2: "Learning Data Science in Pune: Employers, Pay and a Working Week",
        blocks: [
            {
                k: "p",
                r: [
                    "Pune gives data learners three things at once: banking and engineering employers, a deep GCC talent pool and a Learnbay centre in Viman Nagar. So this section covers who hires, what they pay, a realistic study week and project ideas from local industry.",
                ],
            },
            { k: "h3", t: "Who Hires Data Scientists in Pune" },
            {
                k: "p",
                r: [
                    "Start with pay, because banks and payment firms top the table. Indeed sorts Pune employers by the average pay on their data scientist job ads from the last three years (",
                    src("Indeed, Nov 2026", INDEED),
                    "):",
                ],
            },
            {
                k: "table",
                caption: "Pune employers with the highest average data scientist pay on Indeed job ads, last three years. Market figures only.",
                head: ["Employer", "Field", "Average pay a year"],
                rows: [
                    ["IDFC FIRST Bank", "Banking", "₹18,40,000"],
                    ["Mastercard", "Payments", "₹18,10,000"],
                    ["ARKRAY", "Healthcare diagnostics", "₹17,66,667"],
                    ["GEP", "Procurement and supply chain software", "₹17,16,667"],
                    ["Ciena", "Networking", "₹16,55,000"],
                    ["HERE Technologies", "Location data and maps", "₹16,41,667"],
                ],
            },
            {
                k: "p",
                r: [
                    "Zinnov's map of Pune also adds BNY Mellon and American Express on the finance side, and Mercedes-Benz R&D India, Cummins, Bosch, Eaton, Harman and John Deere in engineering (",
                    src("Analytics India Magazine, Jun 2026", AIM),
                    "). In practice, each one runs on transaction, sensor or customer data.",
                ],
            },
            { k: "h3", t: "What Each Job Title Pays in Pune" },
            {
                k: "p",
                r: ["Still, your title moves pay more than your city does. Indeed's Pune averages by title, from the same page:"],
            },
            {
                k: "table",
                caption: "Average Pune pay for each data science title, Indeed, Nov 2026. Market figures only.",
                head: ["Job title", "Average pay"],
                rows: [
                    ["Junior Data Scientist", "₹4,12,126 a year"],
                    ["Data Scientist", "₹11,58,637 a year (typical range ₹6,39,733 to ₹20,98,438)"],
                    ["Senior Data Scientist", "₹21,60,198 a year"],
                    ["Lead Data Scientist", "₹17,10,280 a year"],
                    ["Principal Data Scientist", "₹15,01,753 a year"],
                ],
            },
            {
                k: "p",
                r: [
                    "Lead and principal averages sit below the senior figure here, so the samples are clearly small. Among nearby cities, though, Indeed puts Pune second, behind Mumbai at ₹13,40,506 and ahead of Nashik at ₹10,35,133.",
                ],
            },
            { k: "h3", t: "Pune's Industry Story: Vehicles, Factories and Global Centres" },
            {
                k: "p",
                r: [
                    "Three sectors, software and internet, BFSI and automotive, account for 65% of the city's GCC workforce, and Pune has 20,000+ domain-ready automotive professionals, more than any other in India (",
                    src("Analytics India Magazine citing Zinnov, Jun 2026", AIM),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Vehicles are also becoming data products. The JSW Motors and Tata Elxsi technology centre in Pune applies machine learning analytics to vehicle diagnostics, performance tuning and predictive maintenance (",
                    src("Autocar Professional, Apr 2026", JSW),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Factories are following. For example, at Talegaon, the Hyundai plant inaugurated in October 2026, backed by up to ₹11,000 crore in phases, runs AI-based quality inspection and predictive maintenance (",
                    src("Autocar Professional, Oct 2026", HYUNDAI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "New centres also keep coming: 130+ GCCs have entered or expanded in Pune since 2024 (",
                    src("KPMG in India, Jun 2026", KPMG),
                    "). Quess also sees applied data science and model operations demand up about 19% in a quarter (",
                    src("CXOToday, Nov 2026", QUESS),
                    ").",
                ],
            },
            { k: "h3", t: "From Chakan to Talegaon: Where Plant Data Gets Used" },
            {
                k: "p",
                r: [
                    "Pune's car belt shows that data science is not only an office job. Mercedes-Benz India, whose plant sits at Chakan, has added ₹200 crore for manufacturing, new product start-ups and shopfloor digitisation, taking its total to ₹3,200 crore (",
                    src("Autocar Professional, Nov 2026", MB),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Its shopfloor also runs camera-based computer vision AI and robots in welding, riveting and painting. So the data that matters there is images, cycle times and defect counts, not only sales tables."],
            },
            {
                k: "p",
                r: [
                    "Hyundai's Talegaon plant follows the same idea, because AI-based quality inspection and predictive maintenance are part of its design. It can build 1,70,000 vehicles a year and also has an engine shop sized for 1,50,000 engines (",
                    src("Autocar Professional, Oct 2026", HYUNDAI),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["For a learner, that means three skills come first: statistics for defect rates, time series for machine signals and Spark once sensor logs grow large. Then GenAI tools help with the manuals and service notes around them."],
            },
            { k: "h3", t: "How the Modules Map to Pune Jobs" },
            {
                k: "ul",
                items: [
                    [k("Banking and payments:"), " statistics, hypothesis testing, ensemble models and SQL for credit risk, fraud and collections analytics."],
                    [k("Automotive and manufacturing:"), " time series forecasting, Spark and anomaly detection for sensor, warranty and quality data."],
                    [k("GCC analytics teams:"), " Power BI with DAX, Tableau and Excel for the weekly reporting that global managers read."],
                    [k("Product and platform firms:"), " NLP, embeddings and RAG for search, support tickets and document-heavy workflows."],
                ],
            },
            { k: "h3", t: "Fitting the Course Around a Pune Job: A Sample Week" },
            {
                k: "p",
                r: ["Almost everyone in a batch holds a full-time job, so the timetable sits after office hours. A weekday-batch week can look like this:"],
            },
            {
                k: "ul",
                items: [
                    [k("Four weeknights (Mon-Thu), 8:00-10:30 PM IST:"), " live classes from home, with no second trip after the office commute."],
                    [k("Friday evening:"), " an hour or two on that week's assignment in Pandas, SQL or Power BI."],
                    [k("Saturday:"), " group project time with your project mentor, online or at the Viman Nagar lab."],
                    [k("Sunday:"), " rest, revise, or catch a missed topic in another live batch on your Flexi Pass."],
                ],
            },
            {
                k: "p",
                r: [
                    "Weekend-batch learners swap the pattern instead: two morning classes, 8:00 AM-12:00 noon IST, on each weekend day, with project work moved to two weekday evenings. Either way, plan for 8-10 hours a week.",
                ],
            },
            { k: "h3", t: "Project Ideas Drawn from Pune's Industries" },
            {
                k: "p",
                r: ["These are ideas you could scope with your mentor as a BYOP or capstone topic, using public datasets. They are suggestions, though, not past learner projects."],
            },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Predict machine failures", body: "Forecast equipment breakdowns from sensor readings, the predictive maintenance problem newer Pune plants are tackling." },
                    { icon: "briefcase", title: "Score credit and fraud risk", body: "Classify suspicious transactions and rank loan risk with boosted trees, then explain the drivers to a business team." },
                    { icon: "chat", title: "Read the service backlog", body: "Group dealer or customer complaints by topic with embeddings, then track the trend in a Power BI report." },
                ],
            },
            { k: "h3", t: "Choosing a Domain Elective for Pune's Employers" },
            {
                k: "p",
                r: ["First, let the employers you can realistically reach decide your elective. Using only the companies named in the sources above, a rough Pune map looks like this:"],
            },
            {
                k: "ul",
                items: [
                    [k("BFSI elective:"), " banking and payments teams such as IDFC FIRST Bank, Mastercard, BNY Mellon and American Express."],
                    [k("Manufacturing or automotive elective:"), " engineering centres like Mercedes-Benz R&D India, Cummins and Bosch, plus plants such as Hyundai at Talegaon."],
                    [k("Supply chain elective:"), " procurement and sourcing software firms such as GEP."],
                    [k("Healthcare elective:"), " diagnostics companies such as ARKRAY."],
                ],
            },
            {
                k: "p",
                r: ["Already working in one of these fields? Then pick that elective. Your domain years then count in interviews, and the capstone becomes a story about work you understand."],
            },
            { k: "h3", t: "Weeknight or Weekend: Which Fits a Pune Commute?" },
            {
                k: "p",
                r: ["If your drive home from Hinjewadi or Magarpatta often runs late, the weekend batch protects class time. But if you work close to home, weeknights keep the module pace steady and leave Saturdays for project work."],
            },
            {
                k: "p",
                r: ["Whichever slot you start in, the 3-year Flexi Pass also lets you switch batch when a release deadline or a shift change gets in the way."],
            },
            { k: "h3", t: "Before You Enrol: A Pune Checklist" },
            {
                k: "ul",
                items: [
                    ["First, sit through one full demo class at the time slot you plan to use."],
                    ["Take the 10-minute skills test so your counsellor sees your starting point."],
                    ["Pick two target employers from the tables above, then read three of their data job ads."],
                    ["Choose between one payment and EMI; also keep Aadhaar, PAN and salary slips ready if you want the loan."],
                    ["Want to see the lab first? Then plan one Viman Nagar visit via Ramwadi metro."],
                ],
            },
            { k: "h3", t: "New Pune Centres Worth Watching" },
            {
                k: "p",
                r: [
                    "Recent openings show where data skills get used. UST added an 80,000 sq ft office in Balewadi with over 1,000 seats and expects 3,500 to 6,000 job opportunities over three to five years (",
                    src("Analytics India Magazine, Dec 2025", UST),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["UST's Pune centre of excellence already counts more than 2,000 employees, and the company also lists AI and data work next to engineering, design and digital applications there."],
            },
            {
                k: "p",
                r: [
                    "Vanderlande, a logistics automation company, opened a two-acre India innovation centre in Pune for warehouse, airport and parcel systems, naming AI among its focus areas. Its India GCC has 1,300+ employees (",
                    src("Analytics India Magazine, Feb 2026", VANDER),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "QAD | Redzone, which builds manufacturing and supply chain software, inaugurated a Pune engineering and AI hub on 11 May 2026. Its work spans cloud platforms, product engineering and industrial data systems (",
                    src("Outlook Business, May 2026", QAD),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "In November 2026, connectivity manufacturer Infinite Electronics opened a Pune GCC covering customer operations, product operations, supply chain, sourcing and AI (",
                    src("People Matters, Nov 2026", INFINITE),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Notice the common thread: factory, warehouse and supply chain data. So in Pune, the statistics, forecasting and Spark modules carry as much weight as the GenAI ones."],
            },
            { k: "h3", t: "Pune Metro Lines and the Areas Near Them" },
            {
                k: "p",
                r: [
                    "Most of your classes need no travel at all. For lab visits, though, this table pairs common learner areas with the metro line Wikipedia lists nearby (",
                    src("Wikipedia, Pune Metro, read Dec 2026", METRO),
                    "). Check live timings before you set out.",
                ],
            },
            {
                k: "table",
                caption: "Pune metro lines near common learner areas. The Viman Nagar centre is about 1.4 km from Ramwadi.",
                head: ["Area", "Line nearby", "What it means for a lab visit"],
                rows: [
                    ["Kothrud, Vanaz", "Aqua Line (Vanaz to Ramwadi)", "One line end to end, then a short hop to the centre"],
                    ["Yerwada", "Aqua Line", "A few stops to Ramwadi"],
                    ["Pimpri, Chinchwad, Nashik Phata", "Purple Line (PCMC Bhavan to Swargate)", "Longer trip; save visits for milestones"],
                    ["Khadki, Shivajinagar", "Purple Line", "Central, with the Aqua Line close by"],
                    ["Swargate", "Purple Line, southern end", "Plan the trip outside office rush"],
                    ["Hinjewadi, Balewadi", "Line 3, Hinjawadi to Civil Court, 23.2 km", "Confirm current running hours first"],
                ],
            },
            { k: "h3", t: "From Your Current Job to a Data Role" },
            {
                k: "p",
                r: ["Your present role decides the shortest route in. Here, for example, are common Pune starting points and where they usually lead:"],
            },
            {
                k: "table",
                caption: "Typical moves into data roles from Pune jobs. A planning guide, not a promise of any role.",
                head: ["You work as", "A natural next role", "Modules to lean on"],
                rows: [
                    ["Software developer in a GCC", "Machine learning or GenAI engineer", "Python, advanced ML, generative and agentic AI"],
                    ["Manual or automation tester", "Data analyst", "SQL, Excel analytics, Power BI"],
                    ["Production or quality engineer", "Data scientist, manufacturing", "Statistics, forecasting, Spark"],
                    ["Credit or operations analyst at a bank", "Data scientist, risk", "Hypothesis testing, ensembles, SQL"],
                    ["MIS or reporting executive", "Business intelligence analyst", "Power BI with DAX, Tableau"],
                    ["ETL or database developer", "Data engineer", "Advanced SQL, MongoDB, Hadoop and Spark"],
                ],
            },
            { k: "h3", t: "Reading a Pune Data Job Ad" },
            {
                k: "p",
                r: ["GCC job ads in Pune often pack a dozen tools into one list. So read them in this order before you decide whether to apply:"],
            },
            {
                k: "ul",
                items: [
                    [k("The verbs:"), " words such as build, deploy and monitor suggest ML engineering; analyse, report and present suggest analytics."],
                    [k("The domain line:"), " words like credit risk, warranty or procurement tell you which elective will count."],
                    [k("Must-have versus good-to-have:"), " apply when you meet most must-haves, because almost nobody ticks every box."],
                    [k("The data stack:"), " SQL plus one BI tool appears nearly everywhere; Spark or a cloud platform, however, signals bigger data."],
                    [k("Experience:"), " analytics you did inside a non-data job can count, so describe it plainly on your CV."],
                ],
            },
            { k: "h3", t: "Preparing for Interviews at Pune's Banks and Engineering Centres" },
            {
                k: "p",
                r: ["Interview rounds differ by employer type, so prepare for the room you are walking into:"],
            },
            {
                k: "ul",
                items: [
                    [k("Banks and payment firms:"), " probability puzzles, SQL on transaction tables, and how you would handle rare fraud cases in a model."],
                    [k("Engineering and automotive centres:"), " time series, cleaning noisy sensor data, and how to test a maintenance model before a plant trusts it."],
                    [k("Product and platform companies:"), " a take-home task, a code walk-through, and how you would ship an LLM feature without leaking data."],
                ],
            },
            {
                k: "p",
                r: ["Use your 1:1 mock interviews to rehearse the type you are aiming for, and also tell your mentor which employers are on your list."],
            },
            { k: "h3", t: "Your First Day at the Viman Nagar Lab" },
            {
                k: "ul",
                items: [
                    ["First, book a slot before you travel. The centre opens 9:00 AM-8:00 PM on weekdays and 10:00 AM-8:00 PM on Saturdays."],
                    ["The address is Office 408, 4th Floor, City Space, opposite Fiserv, Viman Nagar."],
                    ["Bring your laptop with the course setup already working, so lab time goes on the project, not on installs."],
                    ["Arrive with one concrete problem from your capstone. Face-to-face time is especially useful for what was hard to fix online."],
                    ["Expect the same mentors and the same brief as online. In short, the lab changes the setting, not the syllabus."],
                ],
            },
            { k: "h3", t: "Stay in Pune or Move for a Data Job?" },
            {
                k: "p",
                r: ["For most learners, staying makes sense. Indeed's Pune average of ₹11,58,637 trails Mumbai's ₹13,40,506 by about ₹1.8 lakh a year, before you count the cost of moving."],
            },
            {
                k: "p",
                r: ["Pune also keeps adding employers, with 130+ GCCs entering or expanding since 2024 per KPMG. So a move makes sense mainly when the exact team you want exists only in another city."],
            },
            {
                k: "p",
                r: ["Because every class runs live online, you can finish the course from where you live now and decide about relocating later."],
            },
            { k: "h3", t: "Two Example Paths" },
            {
                k: "p",
                r: ["Read these stories as illustrations."],
            },
            {
                k: "p",
                r: [k("Example 1, a tester in Hinjewadi:"), " weekday releases run late, so she joins the weekend batch. She leans on SQL and Power BI, takes the supply chain elective and targets data analyst openings."],
            },
            {
                k: "p",
                r: [k("Example 2, a quality engineer near Chakan:"), " he takes weeknights, picks the manufacturing elective and then scopes a capstone on predicting defects from line sensor readings, aiming at engineering-centre data roles."],
            },
            { k: "h3", t: "The Ten Modules in Four Phases" },
            {
                k: "ul",
                items: [
                    [k("Phase 1, foundations:"), " orientation, Python, and the ML and NLP basics that GenAI builds on."],
                    [k("Phase 2, the AI layer:"), " generative AI, then agentic AI with tools and protocols."],
                    [k("Phase 3, core data science:"), " statistics and machine learning, then advanced ML for text."],
                    [k("Phase 4, the data stack:"), " Excel, Power BI and Tableau, SQL and MongoDB, then Hadoop and Spark."],
                ],
            },
            { k: "h3", t: "A Portfolio Pune Recruiters Can Check in Five Minutes" },
            {
                k: "p",
                r: ["Hiring managers skim, so make each project readable at a glance, whether it came from the course or your own BYOP idea:"],
            },
            {
                k: "ul",
                items: [
                    [k("One-line problem:"), " who had the problem, and what decision your work supports."],
                    [k("Data source:"), " name the public dataset and say how you cleaned it."],
                    [k("Result in plain words:"), " for example, which machines to inspect first, not just an accuracy score."],
                    [k("A live view:"), " a Power BI or Tableau dashboard link beats a screenshot."],
                    [k("Code that runs:"), " a tidy repository with a short README and pinned library versions."],
                ],
            },
            { k: "h3", t: "Mistakes Pune Learners Can Avoid" },
            {
                k: "ul",
                items: [
                    [k("Collecting tools instead of finishing projects:"), " three complete projects tell more than ten half-built notebooks."],
                    [k("Ignoring SQL:"), " nearly every Pune data role tests it, from banks to plant analytics teams."],
                    [k("Picking an elective at random:"), " choose the industry you already understand, so your capstone sounds credible."],
                    [k("Skipping weekly practice:"), " if a release week costs you classes, use the Flexi Pass to repeat them instead of pushing on."],
                    [k("Applying only to famous names:"), " smaller centres across the city also hire analysts."],
                ],
            },
            { k: "h3", t: "Questions to Ask at Your Viman Nagar Counselling Visit" },
            {
                k: "ul",
                items: [
                    ["Which elective suits my last two years of work, and why?"],
                    ["Which batch slot suits my shift pattern and commute?"],
                    ["What should I revise in Python or statistics before the first module?"],
                    ["How are project groups and mentors assigned, and how do I ask for a change?"],
                    ["What documents do I need for EMI or the zero-interest loan?"],
                ],
            },
            {
                k: "p",
                r: ["Write the answers down, because they become your plan for the first month of classes."],
            },
            { k: "h3", t: "Reading Pune Pay Data Without Being Misled" },
            {
                k: "p",
                r: ["Salary tables look precise, but they hide small samples and mixed job titles. Four habits keep you realistic:"],
            },
            {
                k: "ul",
                items: [
                    [k("Check the sample:"), " Indeed's Pune data scientist average rests on 15 reported salaries, so one high offer can tilt it."],
                    [k("Prefer ranges to averages:"), " the typical band of ₹6,39,733 to ₹20,98,438 tells you more than the midpoint."],
                    [k("Separate company tables from city tables:"), " employer averages come from job postings, not from what people were finally paid."],
                    [k("Compare like with like:"), " a junior title and a senior title in the same table describe very different jobs."],
                ],
            },
            {
                k: "p",
                r: ["Use these figures to set expectations for interviews, never as a promised outcome. Learnbay's own figures, such as the 129%* average hike, are also reported separately and carry their own note."],
            },
            { k: "h3", t: "Where Pune Learners Join From, and Reaching Viman Nagar" },
            {
                k: "p",
                r: [
                    "Because classes stream live, learners join from across Pune and Pimpri-Chinchwad: Hinjewadi and Wakad on the western side, Kharadi and Hadapsar to the east, Kothrud and Katraj further south.",
                ],
            },
            {
                k: "p",
                r: [
                    "For lab sessions, the nearest metro stop is Ramwadi on the Aqua Line, roughly 1.4 km from the centre. Living out in Hinjewadi or Chakan? Then consider saving lab visits for capstone milestones and keeping regular sessions online.",
                ],
            },
            {
                k: "note",
                r: [k("Please note:"), " employer names, pay and industry figures in this section are market data from the linked sources, not Learnbay placements or outcomes."],
            },
        ],
    },
    modes: {
        h3: "Data Science Classes in Pune: Weeknights, Weekends or the Lab",
        intro: "Both batches cover identical modules, taught by one mentor team. So choose the slot your job allows, and switch batches later if your shifts change.",
        weekday: ["Close to 10 live hours over four evenings", "1:1 doubt clearing whenever a topic sticks", "3-year Flexi Pass: drop back a batch and catch up"],
        weekend: ["Close to 8 live hours on two mornings", "Group projects with an assigned project mentor", "AI Co-Lab work or your own project idea (BYOP)"],
        third: ["Theory stays online; capstone work and interview prep can move to the classroom", "Counselling visits at the same Viman Nagar office"],
    },
    join: {
        h2: "Joining from Pune: Four Steps",
        steps: [
            [k("Watch a live class:"), " book a demo, then go over fees, EMI and class timings with a counsellor by phone or across the desk in Viman Nagar."],
            [k("Find your gaps:"), " a 10-minute online test shows where your skills stand against data roles."],
            [k("Profile review:"), " a counsellor matches you to a domain elective and confirms any scholarship, as much as 25% off."],
            [k("Confirm your seat:"), " book weeknight or weekend classes, then settle ₹1,20,000 + GST in one payment or through no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "Weeknight batches meet four evenings a week, Monday-Thursday, 8:00-10:30 PM IST. Weekend batches meet 8:00 AM-12:00 noon IST on both days. Also set aside some extra time each week for projects and assignments.",
    },
    why: {
        h2: "Why Learnbay for Data Science Training in Pune?",
        intro: [
            [
                "Interviewers in Pune's banking and engineering centres ask how you solved a problem, not which videos you watched. So our ",
                k("data science training in Pune"),
                " runs on projects: 8 to 15 live industry projects and 2 to 3 capstones, depending on your track.",
            ],
            [
                "Projects run in small groups guided by a named project mentor. If that mentor's teaching does not suit you, say so, and the team reassigns you.",
            ],
            [
                "The record so far: 1,000+ Learnbay alumni found work soon after the course, and 300+ moved into data science leadership or manager roles through Learnbay's program for managers.",
            ],
        ],
        cards: [
            { icon: "file", title: "Projects with a domain", body: "Industry projects and capstones set in the elective you choose." },
            { icon: "layers", title: "Classic and new skills", body: "Statistics, ML, SQL and Power BI, then LLMs, RAG and agents." },
            { icon: "users", title: "Mentor-led, live", body: "Every class taught live, plus 1:1 doubt sessions when you need them." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Repeat a module or move between weekday and weekend batches." },
            { icon: "briefcase", title: "Interview calls", body: "Mock rounds on MNC patterns first, then referrals across 350+ partners." },
            { icon: "award", title: "IBM and capstone", body: "An IBM course completion certificate, plus a certificate for your industry capstone." },
        ],
        whoH3: "Who Takes This Data Science Course in Pune?",
        who: [
            { icon: "cpu", title: "Software and GCC staff", body: "Developers and testers in Hinjewadi, Kharadi or Magarpatta who want analytics and ML work." },
            { icon: "briefcase", title: "Domain professionals", body: "BFSI, automotive, supply chain or HR: your industry becomes your elective." },
            { icon: "brain", title: "Freshers and non-coders", body: "Special programming classes bring you up to speed before the core modules." },
        ],
        whoMore: [
            "Want models and ML engineering in more depth? Then see the ",
            link("Machine Learning Course in Pune", ML_PUNE),
            ". Drawn to LLM apps and AI agents above all? Look at the ",
            link("AI Course in Pune", AI_PUNE),
            ". Both also offer the classroom option.",
        ],
        fitH3: "Is This Data Science Program Right for You?",
        fit: {
            yes: ["You want a data role, with or without a coding past", "You can give 8-10 hours a week", "You prefer solving cases to memorising theory", "You want projects to show, not just a certificate"],
            no: ["You expect a job offer in a few weeks", "You want only pre-recorded videos", "You cannot commit to group project deadlines"],
        },
        vsH3: "Learnbay Against a Typical Data Science Program",
    },
    domain: {
        h2: "Domain Electives in the Data Science Courses in Pune",
        intro: [
            "Pune's employers span banking, automotive, manufacturing and IT, and each one reads data differently. So in Learnbay's ",
            k("data science courses in Pune"),
            ", a mentor looks at your work history and suggests the elective that suits it.",
        ],
    },
    cert: {
        h2: "Data Science Certification for Pune Learners: IBM and Capstone",
        lead: "Score 70% or more across course tasks and projects, and two certificates follow:",
    },
    syllabus: {
        h2: "Data Science Syllabus for Pune Batches (2027)",
        intro: "Across 9 months you move through ten modules: orientation, Python, the groundwork for GenAI, generative and agentic AI, statistics and ML, advanced ML, Excel with Power BI and Tableau, SQL and MongoDB, then Hadoop and Spark.",
        bodies: [
            "Meet your Pune batch and mentors, map BFSI, automotive and GCC data roles, then set up your tools.",
            "Core and advanced Python, regex, OOP and error handling, then NumPy, Pandas and Seaborn on real tabular data.",
            "Supervised learning with regression and classifiers, neural networks and early NLP through BERT, so LLMs make sense later.",
            "Hands-on GenAI: prompt design, Hugging Face, retrieval pipelines in LangChain, fine-tuning, GANs, diffusion and Azure OpenAI deployments.",
            "Multi-agent systems in CrewAI, AutoGen and LangGraph, MCP and A2A links, guardrails, and hosting on AWS Bedrock.",
            "Sampling, probability and hypothesis testing, then ensembles, clustering and forecasting: the maths behind lending and plant-floor decisions.",
            "Text work for support tickets and documents: embeddings, transformers, sequence models, topic models and evaluation.",
            "Excel analytics, Power BI with DAX and Tableau dashboards, so a plant head or credit manager can act on your numbers.",
            "SQL from joins to analytic window queries, then MongoDB for the semi-structured data modern apps produce.",
            "Spark and the Hadoop stack for data that outgrows a laptop, like card swipes or connected-vehicle telemetry.",
        ],
    },
    genai: {
        h2: "How GenAI Sits Inside a Data Science Course",
        body: [
            [
                "Data work now includes language models, so the program teaches them early. You write prompts for LLMs, connect them to company documents through RAG and LangChain, and learn when fine-tuning pays off.",
            ],
            [
                "The agentic AI module then adds AutoGen, CrewAI, LangGraph and MCP, with deployment on AWS Bedrock. For the career side, read ",
                link("how data science careers change with agentic AI", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                ".",
            ],
        ],
    },
    tools: { h2: "Data Science Tools Taught in Pune Batches", lead: "tools across the course, from Excel, SQL and Pandas to Power BI, Spark and LLM frameworks." },
    placement: {
        h2: "Placement Support for Pune Data Science Learners",
        lead: ["Career help starts mid-course, not at the end. Each learner gets:"],
        bullets: [
            "Interview calls in the domain you chose, through 350+ hiring partners",
            "Resume and LinkedIn profile rebuilt for data roles",
            "1:1 mock interviews in the style of MNC hiring rounds",
            "A project portfolio reviewed by your mentors",
        ],
        jobsH2: "Data Science Jobs Open to Pune Learners",
        jobsLead: ["Roles Pune learners target once they finish:"],
        market: [
            {
                k: "p",
                r: [
                    "Fresh demand is landing in Baner. For instance, Accenture took more than 6 lakh sq ft of space in Phoenix Millennium Towers for a capability centre, and lists artificial intelligence and data science among its likely hiring areas (",
                    src("People Matters, May 2026", PM_ACN),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The supply side is also strong. Pune hosts 500+ GCCs, about 55% of them U.S.-headquartered, and its colleges produce around 90,000 STEM graduates a year (",
                    src("KPMG in India, Jun 2026", KPMG),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Maharashtra's GCC Policy 2025 targets 400 more centres and 4 lakh skilled jobs across the state. Still, treat these as market signals rather than Learnbay placement results. For where data careers are heading, see ",
                    link("will AI replace data scientists", "/blogs/will-ai-replace-data-scientists"),
                    ".",
                ],
            },
        ],
        salaryH3: "Data Scientist Salary in Pune",
        salaryLead: [
            "Indeed's reported average for data scientists in Pune is ₹11,58,637 a year, from 15 salaries (",
            src("Indeed, updated Nov 2026", INDEED),
            "). National ranges by role are below:",
        ],
        salaryNote: ["A 15-salary sample is small, so treat the Pune figure as a rough guide. All numbers here are market data, not Learnbay outcomes."],
    },
    projects: {
        h2: "Live Data Science Projects for Pune Learners",
        intro: "The course includes 8 to 15 live industry projects and 2 to 3 capstones, run online so you can join from anywhere. Each one opens with a business question and then closes with a result you can explain.",
        // Pune hires for cars and plants first (BMW pricing), then IT services and GCC workforces (IBM HR), then customer data (Amazon reviews)
        pick: [3, 1, 2],
        demand: {
            h3: "Data Science Projects Pune Employers Hire For",
            lead: [
                "Pune's demand starts on the factory floor and in engineering centres, then spreads to banks, logistics and services. So each row below pairs a local industry with employers named in sources we read, and with the part of the program that builds the matching skill.",
            ],
            caption: "Pune industries, employers named in dated sources, and the program project, module or elective that fits. Market evidence, not Learnbay placements.",
            head: ["Local industry", "Who hires in Pune (sourced)", "What you build in the program"],
            rows: [
                [
                    "Car plants (Chakan, Talegaon)",
                    "Mercedes-Benz India: computer vision AI and shopfloor digitisation; Hyundai Talegaon: AI-based quality inspection and predictive maintenance",
                    "BMW Used Car Price Optimization project, plus the manufacturing elective",
                ],
                [
                    "Automotive engineering and R&D centres",
                    "Mercedes-Benz R&D India, Cummins, Bosch, Eaton, BMW TechWorks India, John Deere",
                    "Forecasting and anomaly detection in the statistics and ML module; Hadoop and Spark for sensor logs",
                ],
                [
                    "Banking and financial services GCCs",
                    "BNY Mellon, American Express",
                    "BFSI elective, with hypothesis testing, ensemble models and SQL",
                ],
                [
                    "Supply chain and logistics automation",
                    "Vanderlande (two-acre innovation centre, 1,300+ India staff); Infinite Electronics GCC (supply chain and sourcing)",
                    "Supply chain elective, with Power BI and Tableau dashboards",
                ],
                [
                    "Consulting and IT services centres",
                    "Accenture GCC in Baner, with AI and data science among its likely hiring areas",
                    "IBM HR Analytics project, plus the HR elective",
                ],
                [
                    "Customer and product operations",
                    "Infinite Electronics GCC (customer operations, product operations, AI)",
                    "Amazon Customer Review Analysis project, plus the NLP module (embeddings, topic models)",
                ],
            ],
            source: [
                k("Sources, read 10 Dec 2026:"),
                " ",
                src("Autocar Professional, Nov 2026", MB),
                "; ",
                src("Autocar Professional, Oct 2026", HYUNDAI),
                "; ",
                src("Analytics India Magazine citing Zinnov, Jun 2026", AIM),
                "; ",
                src("Analytics India Magazine, Feb 2026", VANDER),
                "; ",
                src("People Matters, Nov 2026", INFINITE),
                "; ",
                src("People Matters, May 2026", PM_ACN),
                ". Employers are market evidence, not Learnbay hiring partners or placements.",
            ],
        },
    },
    centre: {
        h2: "Data Science Institute in Pune: The Viman Nagar Centre",
        body: [
            ["Our ", k("Viman Nagar centre"), ", opposite Fiserv, hosts the optional classroom labs. Many learners keep theory online and then bring capstones and interview preparation to the classroom."],
            ["It is also where counselling visits happen: go through the syllabus, domain electives and EMI options with a counsellor. Book a slot before you travel."],
            ["Live in Pimpri-Chinchwad or Kothrud? Lessons, project reviews and mock interviews can all be done online, so the lab is a choice, not a requirement."],
        ],
    },
    guidesIntro: "Shortlisting Pune institutes, or still deciding whether data is for you? Read these Learnbay pieces on course choice, career paths and the tools hiring teams test.",
    faq: [
        {
            q: "What are the data science course fees in Pune?",
            a: "The program costs ₹1,20,000 + 18% GST. Split it into no-cost EMI over 6, 9 or 12 months, or use a zero-interest loan on Aadhaar, PAN and three salary slips. A profile review can also cut up to 25%. Fees across Learnbay's data science and AI programs range from ₹1,20,000 to ₹1,59,000.",
        },
        {
            q: "Where is Learnbay's data science institute in Pune?",
            a: "Office 408, 4th Floor, City Space, opposite Fiserv, Viman Nagar, Pune 411014, about 1.4 km from Ramwadi metro station. It opens 9:00 AM-8:00 PM on weekdays and 10:00 AM-8:00 PM on Saturdays. Please book before visiting.",
        },
        {
            q: "Are there offline data science classes in Pune?",
            a: "In part. Lessons stream live online, but capstone projects and interview preparation can run in the Viman Nagar classroom if you choose. Many Pune learners use this hybrid route.",
        },
        {
            q: "What is the average data scientist salary in Pune?",
            a: "Indeed shows an average of ₹11,58,637 a year for data scientists in Pune, based on 15 reported salaries (updated November 2026). Pay moves with experience, domain and employer, so treat this as a market figure, not a Learnbay outcome.",
        },
        {
            q: "Which companies hire data scientists in Pune?",
            a: "Zinnov (via Analytics India Magazine, June 2026) lists BNY Mellon and American Express in finance and Mercedes-Benz R&D India, Bosch and John Deere in engineering. On Indeed, IDFC FIRST Bank and Mastercard also post the highest average data scientist pay in Pune.",
        },
        {
            q: "Is Pune worth it for a first data science job?",
            a: "The numbers say yes. Pune has 500+ global capability centres (KPMG in India, June 2026), and it was also the only Tier-1 metro where GCC tech hiring demand rose in July-September 2026, by about 2% (Quess Corp).",
        },
        {
            q: "Can I study data science while working in Hinjewadi?",
            a: "Yes. Weeknight batches start at 8:00 PM IST and weekend batches use Saturday and Sunday mornings, all live online, so the commute from Hinjewadi to Viman Nagar is never needed. Visit the lab only when you want face-to-face project time.",
        },
        {
            q: "Which data science projects suit Pune's car plants and engineering centres?",
            a: "Pune's demand starts on the factory floor. So for the Chakan and Talegaon car plants, build the BMW Used Car Price Optimization project and take the manufacturing elective. For R&D centres such as Mercedes-Benz R&D India or Cummins, focus on forecasting, anomaly detection, Hadoop and Spark for sensor logs.",
        },
    ],
    faqLabel: "Data Science Course in Pune",
    faqSub: "Local questions from Pune learners: course fees, the Viman Nagar centre, classroom options, pay and employers",
    courseDescription: "Pune data science program, live for nine months: Python, statistics, ML models, Power BI dashboards, SQL, Spark and generative AI. Domain electives, 8 to 15 industry projects, optional Viman Nagar classroom labs, an IBM course completion certificate, a capstone project certificate and placement assistance.",
    closing: {
        title: "Not sure where you stand? Take a 10-minute skill-gap test.",
        body: "A short online test compares your skills with the data roles hiring in Pune. Prefer a conversation? Then call or WhatsApp us, or drop in at Viman Nagar.",
        related: [
            "Still weighing options? Read ",
            link("our comparison of Pune data science institutes", DS_BLOG_PUNE),
            ", or the ",
            link("data science FAQs for learners across India", `${DS_HUB}#faq`),
            ".",
        ],
    },
    areasLede: "Learners from Pune and Pimpri-Chinchwad attend the data science classes online; lab sessions in Viman Nagar are optional.",
    sources: [
        `${MB} | Mercedes-Benz India: ₹200 crore more for manufacturing, product start-ups and shopfloor digitisation (₹3,200 crore in all); camera-based computer vision AI and robotics in welding, riveting, painting (Autocar Professional, 4 Nov 2026) | read 10 Dec 2026`,
        `${HYUNDAI} | Hyundai Talegaon plant re-read: inaugurated 14 Oct 2026, up to ₹11,000 crore, 1,70,000 vehicles a year, 1,50,000-engine shop, AI-based quality inspection and predictive maintenance (Autocar Professional) | read 10 Dec 2026`,
        `${AIM} | re-read: Mercedes-Benz R&D India, Cummins, Volkswagen, Bosch, Eaton, Dana, Harman, Faurecia, BMW TechWorks India, John Deere; BNY Mellon, American Express (Analytics India Magazine, 19 Jun 2026) | read 10 Dec 2026`,
        `${VANDER} | re-read: two-acre Pune innovation centre, 1,300+ India staff, warehousing, airport and parcel automation, AI (Analytics India Magazine, 5 Feb 2026) | read 10 Dec 2026`,
        `${INFINITE} | re-read: Pune GCC covers customer operations, product operations, supply chain, sourcing, AI (People Matters, 19 Nov 2026) | read 10 Dec 2026`,
        `${PM_ACN} | re-read: Accenture, Phoenix Millennium Towers, Baner, ~6 lakh sq ft; software engineering, AI and data science, cloud and digital among likely hiring areas (People Matters, 1 May 2026) | read 10 Dec 2026`,
        `${KPMG} | re-read: 500+ GCCs, 130+ since 2024, ~55% U.S.-headquartered, ~90,000 STEM graduates a year (KPMG in India, 3 Jun 2026) | read 10 Dec 2026`,
        `${UST} | UST Balewadi office: 80,000 sq ft, 1,000+ seats, 3,500-6,000 job opportunities in 3-5 years; Pune CoE 2,000+ staff; AI and data work (Analytics India Magazine, 3 Dec 2025) | read 9 Dec 2026`,
        `${VANDER} | Vanderlande Pune innovation centre, two acres; India GCC 1,300+; warehouse, airport, parcel automation; AI (Analytics India Magazine, 5 Feb 2026) | read 9 Dec 2026`,
        `${QAD} | QAD | Redzone Pune engineering and AI hub, inaugurated 11 May 2026; industrial data systems (Outlook Business, 22 May 2026) | read 9 Dec 2026`,
        `${INFINITE} | Infinite Electronics Pune GCC: customer and product operations, supply chain, sourcing, AI (People Matters, 19 Nov 2026) | read 9 Dec 2026`,
        `${METRO} | Pune Metro: Purple Line PCMC Bhavan-Swargate, Aqua Line Vanaz-Ramwadi, Line 3 Hinjawadi-Civil Court 23.2 km (Wikipedia) | read 9 Dec 2026`,
        `${KPMG} | 500+ GCCs, 130+ since 2024, ~55% U.S.-headquartered, ~90,000 STEM graduates a year, Maharashtra GCC Policy 2025: 400 GCCs, 4 lakh jobs (KPMG in India, 3 Jun 2026) | read 9 Dec 2026`,
        `${AIM} | Zinnov: ~3,06,800 Pune GCC professionals, ~13% of India's installed GCC talent; software, BFSI and automotive 65%; BNY Mellon, American Express, Mercedes-Benz R&D India, Bosch, John Deere (Analytics India Magazine, 19 Jun 2026) | read 9 Dec 2026`,
        `${PM_ACN} | Accenture GCC, Phoenix Millennium Towers, Baner: 6 lakh+ sq ft, 15+ years, ~₹325 crore; AI and data science among likely hiring areas (People Matters, 1 May 2026) | read 9 Dec 2026`,
        `${QUESS} | Quess Q2 FY27: Pune only Tier-1 metro with GCC tech demand growth (~2%); AI, data and analytics 19.7% of GCC tech demand; 38-42% supply gap (CXOToday, 5 Nov 2026) | read 9 Dec 2026`,
        `${INDEED} | Data scientist, Pune: ₹11,58,637 a year average, 15 salaries, range ₹6,39,733-₹20,98,438, updated 23 Nov 2026; top-paying companies (IDFC FIRST Bank, Mastercard, ARKRAY, GEP, Ciena, HERE); pay by title; nearby cities (Indeed India) | read 9 Dec 2026`,
        `${JSW} | JSW Motors and Tata Elxsi JNEXT technology centre, Pune: ML analytics for vehicle diagnostics, performance, predictive maintenance (Autocar Professional, 24 Apr 2026) | read 9 Dec 2026`,
        `${HYUNDAI} | Hyundai Talegaon plant: up to ₹11,000 crore, AI-based quality inspection, predictive maintenance (Autocar Professional, 14 Oct 2026) | read 9 Dec 2026`,
    ],
};
export const applyPuneDs = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
