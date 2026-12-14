import { FDE_CENTRES } from "../../pilot/fde-centres";
import { DS_COURSE, DS_HUB } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Chennai (existing live URL, kept indexed; client go-ahead for the DS city pages, 9 Dec 2026).
 * Built on the page's own live data (stories, support, fee block, lab id, domain electives, project cards). Sells the
 * Data Science and GenAI Program, as every DS city page does (course-ds.ts).
 *
 * Keywords (Semrush India, Dec 2026, Keyword Owners sheet, 3,670/month): data science course in chennai, data science
 * courses in chennai, data science training in chennai, data science institute in chennai, data science course fees in
 * chennai. The Chennai DS blog is not built yet (links.ts BLOGS_BUILT), so this page does not link it.
 * H1 ending "for Graduates and Working Professionals": differs from FDE Chennai ("with Mentor-Led Live Projects") and
 * AI Chennai (its own certification ending).
 * Client, 10 Dec 2026: this program's only certification partner is IBM (plus the capstone certificate); no other is named.
 *
 * Centre: Nungambakkam (FDE_CENTRES.chennai): optional classroom labs and counselling visits.
 *
 * Live page claims (datascience__chennai__data-science-course-training-in-chennai.json), read 9 Dec 2026.
 * CARRIED (true for this program):
 *  - IBM certification and the IBM project experience (capstone) certificate (kit certificates: IBM and capstone)
 *  - certification rule: 70% or more to qualify (cert lead, in the program page's terms: course tasks and projects)
 *  - theory, case studies, capstones and real-world projects (why intro, projects intro)
 *  - the data science process: collection, cleaning, exploration, feature engineering, model building, visualisation and
 *    deployment (about intro)
 *  - statistics, Tableau, Hadoop, regression, predictive analytics, machine learning, NLP, neural networks, Python, Power
 *    BI, MongoDB, TensorFlow, deep learning, time series (all in this syllabus; syllabus intro, tools lead)
 *  - domain-specialised training and domain electives (the live list is kept by the kit's domain block)
 *  - 1000+ alumni working in data science roles, at firms such as Accenture, TCS, Infosys, EY and IBM (why intro)
 *  - 300+ alumni in lead and management positions (why intro)
 *  - CV preparation, portfolio review, company-specific mock interviews, interview calls, referrals (placement bullets)
 *  - 8 to 15 live industry projects (live: "15+ real-time projects") and 2 to 3 capstone projects (projects intro)
 *  - group projects with an assigned project mentor; a mentor change on request (why intro)
 *  - classroom and online modes, hybrid (online theory, classroom for capstones and interview prep) (modes, centre, FAQ)
 *  - 3-year Flexi subscription; weekday and weekend batches (kit)
 *  - fee range ₹1,20,000 to ₹1,59,000 by program; this program ₹1,20,000 + 18% GST (fee block, fee FAQ); no-cost EMI
 *    and an interest-free loan on Aadhaar, PAN and 3 salary slips (fee FAQ); up to 25% scholarship
 *  - alumni stories (140%, 210%, 150% hikes, named), reviews and the 24x7 support band (kept from the live data by the kit)
 * LEFT OUT (with reason):
 *  - "Best" in the title and "the best Data Science training institute in Chennai": the city blog owns "best"
 *  - "R" programming and "Deployment GCP": not in this program's syllabus (Python; AWS and Azure)
 *  - hackathons: not part of this program's published structure
 *  - "IBM Gen AI certification", "multiple IBM micro-skill certificates", "1 to 8 certificates": they belong to other
 *    programs; this program's certificates are IBM and capstone (course-ds.ts)
 *  - fee refund if not placed within six months: not a term of this program; refunds follow Learnbay's published policy
 *    (DS hub FAQ)
 *  - "5 interview calls": the program page offers interview calls through 350+ hiring partners without a cap
 *  - "partnered with IBM, EY, TCS, Accenture": kept as alumni employers; the partner claim is Learnbay's 350+ hiring partners
 *  - "200% salary hike": individual results; the stories carry them, and the page-level figure is the 129%* average
 *  - "soft skills training": not listed for this program; interview preparation and mock rounds are kept
 *  - 9-13 months, the four older program names and their counts, 1-year Flexi on Foundation: older lineup; this program
 *    is 9 months with a 3-year Flexi Pass
 *  - 15-20% early-bird scholarship, EMI "up to 11 months", group discount, job-assistance term: superseded by up to 25%
 *    scholarship and 6/9/12-month no-cost EMI, or answered once on the DS hub FAQ
 *  - "job assistance until placed": conflicts with the published 1-year term (hub FAQ)
 *  - "shortage of qualified talent" (unsourced): replaced by Quess's sourced 38-42% supply gap
 */
// Sources, each read on 9 Dec 2026
// Analytics India Magazine, 30 Sep 2026: Chennai has "more than 400 GCCs" with "over 2.1 lakh professionals"; GCCs named:
// TransUnion, Adidas, Maersk, AstraZeneca, Ford; Zinnov: GCCs moving to "engineering, product, data and AI-led roles"
const AIM = "https://analyticsindiamag.com/gcc/chennais-gcc-boom-is-getting-bigger-but-is-there-room-for-smaller-occupiers";
// Savills India, Chennai Office Year-End 2025 (no date shown): 9.1 mn sq ft absorbed in 2025, GCCs 38%; OMR Zone 1 36%,
// PTR 21%, MPR 17% of leasing
const SAVILLS = "https://www.savills.co.uk/research_articles/265150/226871-1";
// Deccan Chronicle, 21 Sep 2026: Starbucks GCC in Chennai, 800+ technology jobs; Walgreens GCC at DLF Downtown, Taramani,
// 250+ jobs in year one, on the OMR GCC Corridor
const DC = "https://www.deccanchronicle.com/southern-states/tamil-nadu/starbucks-to-open-global-capability-centre-in-chennai-1989247";
// Quess Corp India GCC Tech Talent Landscape Q2 FY27 via CXOToday, 5 Nov 2026: AI, data and analytics 19.7% of GCC tech
// demand (up from 16.7%); 38-42% supply gap; applied data science and model operations ~19% growth
const QUESS = "https://cxotoday.com/cybersecurity/the-specialized-talent-surge-3-in-10-gcc-tech-mandates-focus-on-ai-data-analytics-and-cybersecurity/";
// Indeed India, data scientist salaries in Chennai: ₹11,71,226 a year average, 18 salaries, updated 20 Nov 2026; range
// ₹6,75,545-₹20,30,615; top companies (job postings, past 36 months): PayPal ₹20,58,333, Kantar ₹18,14,286, Société
// Générale ₹15,60,833, codemantra, Condé Nast and Verizon ₹15,00,000 each; by title: junior ₹4,00,000, senior ₹22,76,201,
// lead ₹15,90,332, principal ₹13,96,430 a year
const INDEED = "https://in.indeed.com/career/data-scientist/salaries/Chennai--Tamil-Nadu";
// DT Next, updated 7 Sep 2026: Tamil Nadu GCC Corridor and Development Programme on OMR, Pallavaram-Thoraipakkam Radial
// Road and Mount-Poonamallee High Road (higher FSI); GCCs 55% of Chennai office leasing in Q1 2026, a record (Cushman &
// Wakefield); 2025 GCC leasing 4x+ the 2021 level (Colliers); KLA bought 12+ acres on the PT Road corridor for a GCC and R&D site
const DTNEXT = "https://www.dtnext.in/news/business/tns-3-corridor-formula-to-make-chennai-gcc-hub";
// FedEx careers, Data Scientist-Senior I (P25-319085-1), International Tech Park, CSIR Road, Taramani, Chennai 600113:
// ML and predictive models, NLP on unstructured text, network simulation models, visualisation and storytelling; master's
// degree and 4 years' experience (no posting date shown)
const FEDEX = "/images/job-posts/careers-data-scientist-senior-i-job-p25-1.webp";
// DT Next, updated 22 Nov 2025: Lloyd's List Intelligence GCC (centre of excellence) in Chennai; cleans and delivers over
// one billion maritime data points a day; initial capacity 200+ professionals; facilitated by Cushman & Wakefield
const LLI = "https://www.dtnext.in/news/chennai/lloyds-list-intelligence-sets-up-gcc-in-chennai-854047";
// DT Next, 22 Jun 2026: Ingram Micro Chennai GCC, 500+ employees, hub for AI, data and engineering; 400+ home-grown AI and
// ML models; 42 million lines of code for Xvantage; 35+ patents pending
const INGRAM = "https://www.dtnext.in/amp/story/news/business/back-office-boys-to-front-runners-gcc-spurs-ingram-micros-global-ai-innovation";
// Wikipedia, Chennai Metro: Blue Line Chennai Airport-Wimco Nagar (Little Mount, Washermanpet); Green Line Koyambedu and
// Central to Alandur and St. Thomas Mount; Phase 2 lines under construction
const METRO = "https://en.wikipedia.org/wiki/Chennai_Metro";
// Sources read on 10 Dec 2026 (projects in demand)
// Wikipedia, Automotive industry in Chennai: BMW at Mahindra World City; Hyundai at Irungattukottai; Renault Nissan and
// Daimler (BharatBenz) at Oragadam; Ford at Maraimalai Nagar; Chennai 4-wheelers "the base of 30%" of India's auto industry
const AUTO = "https://en.wikipedia.org/wiki/Automotive_industry_in_Chennai";
// Wikipedia, Sriperumbudur: electronics makers with operations there include Samsung, Foxconn, Dell, Flextronics, Salcomp
const SRIPERUMBUDUR = "https://en.wikipedia.org/wiki/Sriperumbudur";
// The Mainstream, 28 Oct 2025: SMBC Global Services Private Limited, first GCC, Porur, Chennai; technology enablement,
// operations support and financial innovation
const SMBC = "https://themainstream.co.in/?p=96871";
// Wikipedia, Zoho Corporation: headquarters in Chennai; 19,000+ employees (2026)
const ZOHO = "https://en.wikipedia.org/wiki/Zoho_Corporation";
// Wikipedia, Freshworks: founded in Chennai in 2010 as Freshdesk; CRM and IT service management software
const FRESHWORKS = "https://en.wikipedia.org/wiki/Freshworks";
const AI_CHN = "/datascience/chennai/artificial-intelligence-ai-course-training-chennai";
const ML_CHN = "/datascience/chennai/machine-learning-course-training-in-chennai";
export const DS_CHENNAI_CITY = {
    course: "ds",
    place: "chennai",
    slug: "data-science-course-training-in-chennai",
    city: "Chennai",
    key: "chennai",
    locality: "Chennai",
    region: "Tamil Nadu",
    centre: FDE_CENTRES.chennai,
    title: "Data Science Course in Chennai with Projects - Learnbay",
    description: "Data science course in Chennai: 9 months of live classes, BFSI and manufacturing electives, a Nungambakkam lab and an IBM certificate. ₹1,20,000 + GST.",
    ogDescription: "Live data science and GenAI course for Chennai graduates and professionals: Python, ML, Tableau, SQL and LLMs, domain capstones, optional Nungambakkam lab sessions and placement assistance.",
    keywords: [
        "data science course in Chennai",
        "data science courses in Chennai",
        "data science training in Chennai",
        "data science institute in Chennai",
        "data science course fees in Chennai",
    ],
    updated: "2026-12-09",
    h1: "Data Science Course in Chennai",
    h1Span: "for Graduates and Working Professionals",
    // a subset of the FDE Chennai page's localities, each PIN checked against India Post data (4 Dec 2026)
    areas: [
        "Nungambakkam [600034]", "Egmore [600008]", "Kilpauk [600010]", "Aminjikarai [600029]", "Royapettah [600014]", "Teynampet [600018]", "Saidapet [600015]",
        "Guindy [600032]", "T Nagar [600017]", "West Mambalam [600033]", "Kodambakkam [600024]", "Ashok Nagar [600083]", "Vadapalani [600026]", "Koyambedu [600107]",
        "Mylapore [600004]", "Adyar [600020]", "Besant Nagar [600090]", "Taramani [600113]", "Perungudi [600096]", "Thoraipakkam [600097]", "Sholinganallur [600119]",
        "Navalur [600130]", "Kelambakkam [603103]", "Thiruvanmiyur [600041]", "Velachery [600042]", "Pallikaranai [600100]", "Medavakkam [600100]", "Porur [600116]",
        "Ramapuram [600089]", "Valasaravakkam [600087]", "Sriperumbudur [602105]", "Anna Nagar [600040]", "Mogappair [600037]", "Ambattur [600053]", "Avadi [600054]",
        "Alandur [600016]", "Chromepet [600044]", "Tambaram [600045]", "Guduvanchery [603202]", "Mahindra World City [603002]",
    ],
    reviewShuffle: 28,
};
const C = DS_CHENNAI_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Live Online · Nungambakkam Lab",
        lede: [
            "Learnbay's ",
            k("data science course in Chennai"),
            " suits fresh graduates and working professionals alike. You learn Python, statistics, Tableau, Power BI, machine learning and GenAI in live classes, then prove it on case studies, industry projects and a domain capstone.",
        ],
    },
    answer: "The data science course in Chennai from Learnbay is a 9-month Data Science and GenAI Program. Classes are live online, so project labs at Nungambakkam stay optional. The fee is ₹1,20,000 + GST, payable through no-cost EMI over 6, 9 or 12 months. Learners earn an IBM course completion certificate and a capstone project certificate, plus placement assistance.",
    about: {
        h2: "Data Science Course in Chennai: The Short Version",
        intro: [
            "The course follows the full data science process: collect and clean data, explore it, engineer features, build models, visualise the findings and then deploy the solution. It finishes with generative AI. Your portfolio ends with:",
        ],
        outcomes: [
            { icon: "brain", title: "A predictive model, validated", body: "Feature engineering and evaluation you can walk an interviewer through." },
            { icon: "layers", title: "A Tableau or Power BI story", body: "Charts that turn a messy dataset into a decision." },
            { icon: "file", title: "A capstone in your domain", body: "A full industry case, reviewed by your project mentor." },
        ],
        note: [
            k("Chennai's tech base:"),
            " the city now has more than 400 GCCs employing over 2.1 lakh people, and Zinnov sees them shifting toward engineering, product, data and AI-led work (",
            src("Analytics India Magazine, Sep 2026", AIM),
            ").",
        ],
        careerH2: "Does Data Science Have a Future in Chennai?",
        career: [
            [
                "Yes, because global centres are expanding here fast: Savills counts 9.1 million sq ft of Chennai office leasing in 2025, and GCCs signed 38% of it (",
                src("Savills India, 2025 year-end", SAVILLS),
                ").",
            ],
            [
                "Demand is also strong nationally: Quess puts AI, data and analytics at 19.7% of GCC tech hiring demand for July-September 2026, with qualified people short by 38-42% (",
                src("Quess Corp via CXOToday, Nov 2026", QUESS),
                ").",
            ],
            ["Wondering how to pick a program? Read ", link("how to choose the right data science program", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), "."],
        ],
        stats: [
            { value: "400+", label: "GCCs operating in Chennai (Analytics India Magazine)" },
            { value: "38%", label: "of Chennai's 2025 office leasing went to GCCs (Savills)" },
            { value: "129%*", label: "average hike reported by Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} The GCC counts and leasing shares describe the market, not Learnbay results.`,
    },
    local: {
        h2: "Data Science from Chennai: Employers, Corridors and a Study Plan",
        blocks: [
            {
                k: "p",
                r: [
                    "Chennai's data jobs come from car plants, payments firms, global banks, logistics networks, media houses and a fast-growing ring of capability centres. This section names the employers, shows the pay, sketches a study week and then suggests local project ideas.",
                ],
            },
            { k: "h3", t: "Who Pays Data Scientists Well in Chennai" },
            {
                k: "p",
                r: [
                    "Payments, research and banking firms post the richest offers. For example, Indeed ranks these Chennai employers by average pay across their data scientist ads of the past three years (",
                    src("Indeed, Nov 2026", INDEED),
                    "):",
                ],
            },
            {
                k: "table",
                caption: "Chennai employers paying data scientists the most on Indeed, ads from the last three years. Not Learnbay outcomes.",
                head: ["Employer", "Field", "Average pay a year"],
                rows: [
                    ["PayPal", "Payments", "₹20,58,333"],
                    ["Kantar", "Market research and data", "₹18,14,286"],
                    ["Société Générale", "Banking", "₹15,60,833"],
                    ["codemantra", "Publishing technology", "₹15,00,000"],
                    ["Condé Nast", "Media", "₹15,00,000"],
                    ["Verizon", "Telecom", "₹15,00,000"],
                ],
            },
            {
                k: "p",
                r: [
                    "By title, Indeed's Chennai averages run from ₹4,00,000 a year for a junior data scientist to ₹22,76,201 for a senior one, while lead roles sit at ₹15,90,332. Still, the typical data scientist range is ₹6,75,545 to ₹20,30,615.",
                ],
            },
            { k: "h3", t: "What a Chennai Data Science Job Asks For" },
            {
                k: "p",
                r: [
                    "Take one live example first. FedEx lists a Data Scientist-Senior I role at International Tech Park on CSIR Road, Taramani (",
                    src("FedEx careers, read Dec 2026", FEDEX),
                    "). The work it describes also maps closely to this syllabus:",
                ],
            },
            {
                k: "ul",
                items: [
                    [k("Modelling:"), " build and then deploy machine learning and predictive models, using statistics and mathematical programming."],
                    [k("Text:"), " apply natural language processing to pull insight from text that has no fixed structure."],
                    [k("Scale:"), " design algorithms that retrieve information fast, even from very large datasets."],
                    [k("Storytelling:"), " present findings through data visualisation, and also run projects from start to finish."],
                ],
            },
            {
                k: "p",
                r: [
                    "That role asks for a master's degree and four years of data science experience, so treat it as a target, not a first job. Entry roles still ask for the same building blocks, but at a smaller scale.",
                ],
            },
            { k: "h3", t: "Chennai's Corridors and the GCC Wave" },
            {
                k: "p",
                r: [
                    "Capability centres now lead Chennai's office demand. In fact, Cushman & Wakefield data shows they signed a record 55% of Q1 2026 leasing, and Colliers says 2025 GCC leasing ran more than four times the 2021 figure (",
                    src("DT Next, Sep 2026", DTNEXT),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Tamil Nadu has answered with a GCC Corridor and Development Programme. It covers Mount-Poonamallee High Road, OMR and the Pallavaram-Thoraipakkam Radial Road, so qualifying campuses there may build more floor area.",
                ],
            },
            {
                k: "p",
                r: [
                    "Investment then follows the roads: per the same DT Next report, KLA picked up 12+ acres along the PT Road corridor for a GCC and R&D site.",
                ],
            },
            { k: "h3", t: "Linking the Modules to Chennai Work" },
            {
                k: "ul",
                items: [
                    [k("Logistics and supply chain:"), " forecasting, simulation-style thinking and also Spark for shipment and route data."],
                    [k("Banking and payments:"), " classification, ensembles and SQL, because fraud, credit and customer work all start there."],
                    [k("Research and media:"), " NLP, topic models and Tableau, so survey, audience and content data turn into findings."],
                    [k("Manufacturing and auto belt:"), " time series and anomaly detection, especially for plant and quality data."],
                ],
            },
            { k: "h3", t: "Your Week: Studying Data Science While Working in Chennai" },
            {
                k: "ul",
                items: [
                    [k("Mon-Thu evenings, 8:00-10:30 PM IST:"), " join live from home in Velachery, Porur or Anna Nagar, once the OMR or GST Road traffic is behind you."],
                    [k("Friday:"), " keep a short block for the week's Pandas, SQL or Tableau assignment, so nothing piles up."],
                    [k("Saturday:"), " meet your project group and mentor online, or instead book the Nungambakkam lab for a capstone milestone."],
                    [k("Sunday:"), " recap, or catch up on a missed session in another live batch through the Flexi Pass."],
                ],
            },
            {
                k: "p",
                r: [
                    "If weekdays are full, the weekend batch uses Saturday and Sunday, 8:00 AM-noon IST, so project work moves to two evenings. Overall, expect 8-10 hours a week.",
                ],
            },
            { k: "h3", t: "Project Ideas from Chennai's Industries" },
            {
                k: "p",
                r: ["You could shape these topics with your mentor into a BYOP or capstone, using public data. Still, they are ideas, not past learner projects."],
            },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Delivery time prediction", body: "Estimate late shipments from route, weather and volume data, then show the drivers in a dashboard." },
                    { icon: "chat", title: "Survey text analysis", body: "Cluster open-ended survey answers into themes with embeddings and topic models, research-agency style." },
                    { icon: "layers", title: "Spare-parts demand forecast", body: "Forecast monthly demand for auto components with classical and ML time series methods." },
                ],
            },
            { k: "h3", t: "Picking an Elective with Chennai Employers in Mind" },
            {
                k: "p",
                r: ["Your elective is easier to sell when it points at real local demand. So here is a short map, using only employers cited on this page:"],
            },
            {
                k: "ul",
                items: [
                    [k("Logistics and supply chain:"), " network and delivery analytics, the kind FedEx describes in its Taramani data scientist role."],
                    [k("BFSI:"), " payments and banking analytics at firms such as PayPal and Société Générale, or credit data at TransUnion."],
                    [k("Marketing and media:"), " audience and survey analytics at research and media groups such as Kantar and Condé Nast."],
                    [k("Manufacturing:"), " plant, quality and parts data at carmakers such as Hyundai, BMW and Renault Nissan, and at Ford."],
                ],
            },
            {
                k: "p",
                r: ["Already in one of these industries? Then choose that elective, because a capstone built on familiar processes is far easier to defend in an interview."],
            },
            { k: "h3", t: "Weekday or Weekend: Planning Around OMR Traffic" },
            {
                k: "p",
                r: ["If you work on OMR but live across the city, evenings can vanish in traffic; the weekend batch keeps your class time safe. However, if home is close to the office, weekday evenings finish the modules sooner."],
            },
            {
                k: "p",
                r: ["Plans often change mid-course. On the 3-year Flexi Pass, you can then switch batches or retake a module."],
            },
            { k: "h3", t: "Checklist for Chennai Learners Before Enrolling" },
            {
                k: "ul",
                items: [
                    ["First, join a demo class at the exact time you would study."],
                    ["Complete the short skills test, so the counselling call starts from facts."],
                    ["Compare two Chennai data job ads, such as the FedEx role above, with the syllabus modules."],
                    ["Settle on full payment or EMI, and gather Aadhaar, PAN and payslips if you want the loan."],
                    ["Finally, decide whether a Nungambakkam visit, via Thousand Lights metro, is worth it for you."],
                ],
            },
            { k: "h3", t: "Three Chennai Employers, Three Kinds of Data" },
            {
                k: "p",
                r: ["Chennai's data work is unusually varied. In fact, three employers, each cited from its own source, show how differently the same skills get used:"],
            },
            {
                k: "p",
                r: [
                    k("Maritime data:"),
                    " Lloyd's List Intelligence, a UK maritime intelligence firm, set up a Chennai centre of excellence that cleans and delivers over one billion maritime data points every day, starting with capacity for 200+ professionals (",
                    src("DT Next, Nov 2025", LLI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    k("Distribution and AI models:"),
                    " Ingram Micro's Chennai GCC has more than 500 employees and works as a hub for AI, data and engineering. The company reports over 400 home-grown AI and machine learning models (",
                    src("DT Next, Jun 2026", INGRAM),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    k("Logistics networks:"),
                    " FedEx's Taramani data scientist role, covered below, centres on predictive models, network simulation and pulling insight from unstructured text.",
                ],
            },
            { k: "h3", t: "What a Billion Data Points a Day Asks of You" },
            {
                k: "p",
                r: ["A daily feed that large changes the job. You stop opening files in a spreadsheet, and instead you write checks that run on their own."],
            },
            {
                k: "ul",
                items: [
                    [k("Validation first:"), " duplicate ship positions, impossible speeds and missing ports must be caught before any model sees them."],
                    [k("Distributed tools:"), " Spark, from the big data module, splits work across machines once one laptop cannot cope."],
                    [k("Clear storage choices:"), " the SQL and MongoDB module teaches when fixed tables fit and when flexible documents suit messy feeds."],
                    [k("Monitoring:"), " dashboards built in Power BI or Tableau show when a feed breaks, not only what it says."],
                ],
            },
            {
                k: "p",
                r: ["Freshers rarely get this scale on day one, but interviewers in data-heavy centres like to hear that you have thought about it."],
            },
            { k: "h3", t: "Chennai Metro Lines and Learner Areas" },
            {
                k: "p",
                r: [
                    "The centre is about 1.1 km from Thousand Lights on the Blue Line. For planning, Wikipedia lists the Blue Line from Chennai Airport to Wimco Nagar and the Green Line from Koyambedu and Central towards St. Thomas Mount (",
                    src("Wikipedia, Chennai Metro, read Dec 2026", METRO),
                    ").",
                ],
            },
            {
                k: "table",
                caption: "Chennai metro lines near common learner areas. Check current timings before travelling.",
                head: ["Area", "Line", "Visiting Nungambakkam"],
                rows: [
                    ["Airport, Meenambakkam", "Blue Line, southern end", "Same line as Thousand Lights"],
                    ["Washermanpet, Wimco Nagar", "Blue Line, northern side", "Same line, from the north"],
                    ["Little Mount, Saidapet", "Blue Line", "A short ride north"],
                    ["Koyambedu, Vadapalani", "Green Line", "Change lines to reach the Blue Line"],
                    ["Alandur, St. Thomas Mount", "Green Line, southern end", "Change lines on the way"],
                    ["OMR, Sholinganallur", "No operating line listed", "Keep visits for capstone reviews"],
                ],
            },
            { k: "h3", t: "From Today's Chennai Job to a Data Role" },
            {
                k: "p",
                r: ["Chennai learners come from IT services, car and parts plants, shipping, banking and media. Typical routes look like this:"],
            },
            {
                k: "table",
                caption: "Common Chennai backgrounds and the data roles they lead to. Planning guidance, with no job promised.",
                head: ["Today you are", "Aim for", "Spend extra time on"],
                rows: [
                    ["IT services developer on OMR", "ML engineer or GenAI engineer", "Python, deep learning, RAG, agents"],
                    ["Logistics or shipping coordinator", "Data analyst, supply chain", "SQL, forecasting, Tableau"],
                    ["Plant or quality engineer in the auto belt", "Data scientist, manufacturing", "Statistics, time series, anomaly detection"],
                    ["Bank or payments operations executive", "Data analyst, BFSI", "SQL, classification, Power BI"],
                    ["Market research or media analyst", "Data scientist, NLP", "Text preprocessing, embeddings, topic models"],
                    ["Database administrator", "Data engineer", "Advanced SQL, MongoDB, Hadoop, Spark"],
                ],
            },
            { k: "h3", t: "Breaking Down a Chennai Job Post" },
            {
                k: "p",
                r: ["Take the FedEx Taramani post again, but this time read it the way a hiring manager wrote it:"],
            },
            {
                k: "ul",
                items: [
                    [k("Core task:"), " predictive models and network simulation, because everything else supports these two."],
                    [k("Supporting skill:"), " NLP on unstructured text, which points to the advanced ML module."],
                    [k("Scale signal:"), " retrieval from large datasets, so SQL performance and Spark matter."],
                    [k("Soft skill:"), " visualisation and storytelling, so you must explain results to non-specialists."],
                    [k("Entry bar:"), " a master's degree and four years, so treat it as a target to grow into."],
                ],
            },
            {
                k: "p",
                r: ["Then do the same with any ad: find the core task, the supporting skills and the bar, and match each to a module and a project you can show."],
            },
            { k: "h3", t: "Getting Ready for Chennai Interviews" },
            {
                k: "ul",
                items: [
                    [k("Logistics and shipping employers:"), " forecasting questions, route or delivery-time cases, and also how you treat late or missing records."],
                    [k("Payments and banking teams:"), " SQL on transactions, precision versus recall in fraud detection, and model explainability."],
                    [k("Carmakers and parts plants:"), " sensor and quality data, defect prediction, and how a forecast still holds when a line stops."],
                    [k("Research and media groups:"), " text classification, survey weighting basics and turning findings into a clear chart."],
                    [k("Platform and AI hubs:"), " coding rounds, model deployment and how you would judge an LLM answer."],
                ],
            },
            {
                k: "p",
                r: ["So tell your mentor which of these you are targeting, and your 1:1 mock interviews will rehearse the right questions."],
            },
            { k: "h3", t: "Your First Visit to Nungambakkam" },
            {
                k: "ul",
                items: [
                    ["Book first, because the centre keeps Monday-Friday hours of 10:00 AM-6:00 PM and Saturday hours of 10:00 AM-3:00 PM."],
                    ["Find Apeejay House at 39/12 Haddows Road; the business centre is on the 1st floor."],
                    ["Set up your laptop before you come, so the session goes on your capstone, not on installation."],
                    ["Bring one problem you could not resolve online, since in-person time is most useful for exactly that."],
                    ["Saturday afternoons close at 3:00 PM, so weekend learners should plan a morning slot."],
                ],
            },
            { k: "h3", t: "Stay in Chennai or Move for Data Work?" },
            {
                k: "p",
                r: ["Indeed's averages put Chennai at ₹11,71,226, Bengaluru at ₹12,38,786 and Hyderabad at ₹13,80,290 for data scientists. So on paper, moving to Hyderabad adds about ₹2 lakh a year."],
            },
            {
                k: "p",
                r: ["But paper is not the whole story. Moving costs money, and Chennai's GCC base of 400+ centres keeps growing, as the corridor and leasing data above shows."],
            },
            {
                k: "p",
                r: ["A sensible plan, then: finish the course from Chennai, apply locally first, and move only for a specific team that has no Chennai equivalent."],
            },
            { k: "h3", t: "Example Learners" },
            {
                k: "p",
                r: ["Read these stories as illustrations."],
            },
            {
                k: "p",
                r: [k("A shipping coordinator in Royapuram:"), " he tracks vessel schedules in spreadsheets. He joins weeknight classes, then chooses the supply chain elective and plans a capstone forecasting port delays from public vessel data."],
            },
            {
                k: "p",
                r: [k("A research analyst in Adyar:"), " she codes survey responses by hand today. So she takes the weekend batch and builds a capstone that groups open-ended answers into themes with embeddings."],
            },
            {
                k: "p",
                r: [k("A quality engineer near Oragadam:"), " he logs defects from a car parts line in Excel. He picks the manufacturing elective, and his capstone flags early signs of a faulty batch from line data."],
            },
            { k: "h3", t: "Your Path Through the Ten Modules" },
            {
                k: "ul",
                items: [
                    [k("Opening stretch:"), " orientation, Python, then the supervised learning and NLP basics behind GenAI."],
                    [k("AI stretch:"), " generative AI tools first, then agents that plan and call tools."],
                    [k("Analytical core:"), " statistics and machine learning, followed by advanced NLP."],
                    [k("Data platform stretch:"), " spreadsheets and BI dashboards, SQL and NoSQL, then Hadoop and Spark."],
                ],
            },
            { k: "h3", t: "Questions to Ask Yourself Before Starting" },
            {
                k: "ul",
                items: [
                    ["Which two Chennai employers on this page would you most like to work for, and why?"],
                    ["Can you protect four evenings or two mornings every week for nine months?"],
                    ["Which domain do you already know well enough to anchor a capstone?"],
                    ["Do you want to analyse data, build models, or build the pipelines underneath?"],
                ],
            },
            {
                k: "p",
                r: ["Bring your answers to the counselling call, because they make the elective and batch decision far quicker."],
            },
            { k: "h3", t: "Chennai's Capability Centre Boom in Figures" },
            {
                k: "p",
                r: ["The single news items add up to a clear trend. This table collects the market figures already cited on this page:"],
            },
            {
                k: "table",
                caption: "Chennai GCC and employer indicators from this page's sources. Market data, not Learnbay outcomes.",
                head: ["Indicator", "Figure", "Source"],
                rows: [
                    ["GCCs operating in Chennai", "400+", [src("Analytics India Magazine, Sep 2026", AIM)]],
                    ["People working in those GCCs", "2.1 lakh+", [src("Analytics India Magazine, Sep 2026", AIM)]],
                    ["GCC share of 2025 office leasing", "38%", [src("Savills India, 2025", SAVILLS)]],
                    ["GCC share of Q1 2026 office leasing", "55%, a record", [src("DT Next, Sep 2026", DTNEXT)]],
                    ["Walgreens GCC jobs planned for year one", "250+", [src("Deccan Chronicle, Sep 2026", DC)]],
                    ["Starbucks Chennai technology jobs", "800+", [src("Deccan Chronicle, Sep 2026", DC)]],
                    ["Ingram Micro Chennai GCC staff", "500+", [src("DT Next, Jun 2026", INGRAM)]],
                ],
            },
            { k: "h3", t: "Inside Logistics and Supply Chain Data Science" },
            {
                k: "p",
                r: ["Logistics is one of the clearest fits for a Chennai learner, given the port, the shipping data firms and the carriers on this page. In practice, the work splits into four problems:"],
            },
            {
                k: "ul",
                items: [
                    [k("Forecasting volume:"), " how many parcels or containers arrive next week, so staff and trucks are ready."],
                    [k("Predicting delays:"), " which shipments will miss their window, using route, weather and history."],
                    [k("Network design:"), " where hubs should sit, often tested through simulation before any money is spent."],
                    [k("Reading messy text:"), " customs notes, complaints and emails, which need NLP before they become usable fields."],
                ],
            },
            {
                k: "p",
                r: ["The course covers each building block: time series in the statistics module, classifiers for delay prediction, text methods in advanced ML, and also Spark for volume."],
            },
            { k: "h3", t: "Projects That Speak to Chennai Hiring Managers" },
            {
                k: "ul",
                items: [
                    ["Port congestion: estimate waiting times from public vessel-arrival data, then chart the busiest weeks."],
                    ["Card fraud: train a classifier on a public transactions dataset and explain the precision you traded for recall."],
                    ["Survey themes: group thousands of open-ended answers with embeddings and present the top five themes in Tableau."],
                    ["Parts demand: forecast monthly sales of auto components, then compare against a naive baseline."],
                ],
            },
            {
                k: "p",
                r: ["Whatever you build, explain it in plain English in a README, because Chennai interviewers often ask you to walk through one project in detail."],
            },
            { k: "h3", t: "Avoidable Mistakes for Chennai Learners" },
            {
                k: "ul",
                items: [
                    [k("Underestimating the commute:"), " a weekday batch that starts while you are still on OMR will slip, so pick the slot you can actually keep."],
                    [k("Leaning only on IT services experience:"), " if you have a shipping, plant or research background, put it front and centre instead."],
                    [k("Neglecting presentation:"), " employers like FedEx list storytelling with data as a skill, so practise explaining charts aloud."],
                    [k("Leaving SQL for later:"), " transaction and shipment tables appear in almost every case round."],
                    [k("Studying alone:"), " use your project group and mentor, because questions solved together stick longer."],
                ],
            },
            { k: "h3", t: "Questions Worth Asking the Nungambakkam Counsellor" },
            {
                k: "ul",
                items: [
                    ["Which domain elective matches my current industry, and which projects come with it?"],
                    ["Can I begin on weeknights and shift to weekends if my office hours change?"],
                    ["What should a fresher revise before the first Python class?"],
                    ["How do I reserve lab time for capstone reviews, given the Saturday 3:00 PM closing?"],
                    ["Which documents are needed for no-cost EMI or the zero-interest loan?"],
                ],
            },
            {
                k: "p",
                r: ["Go in with your notes from the skills test. That way, a counsellor can give sharper advice, because your starting point is on the table."],
            },
            { k: "h3", t: "Where Chennai's Data Employers Sit" },
            {
                k: "p",
                r: ["The sources here put much of the new GCC activity in the south and along OMR. For instance, Walgreens chose DLF Downtown in Taramani, FedEx's data role sits on CSIR Road in Taramani, and OMR Zone 1 led 2025 office leasing."],
            },
            {
                k: "p",
                r: ["The state's corridor plan also covers Mount-Poonamallee High Road and the Pallavaram-Thoraipakkam Radial Road, so western and southern suburbs are worth watching too."],
            },
            {
                k: "p",
                r: ["Factory data, by contrast, sits further out. Carmakers run plants at Oragadam, Irungattukottai and Mahindra World City, while electronics makers cluster around Sriperumbudur, as the table under the projects section shows."],
            },
            { k: "h3", t: "How to Read Chennai's Salary Figures" },
            {
                k: "p",
                r: ["Indeed's Chennai data scientist average rests on just 18 reported salaries. So treat it as a compass, and keep these points in mind:"],
            },
            {
                k: "ul",
                items: [
                    [k("Look at the spread:"), " the typical range of ₹6,75,545 to ₹20,30,615 shows how much experience and employer matter."],
                    [k("Job-ad pay is not final pay:"), " the PayPal and Kantar averages come from postings, so they may differ from signed offers."],
                    [k("Titles jump sharply:"), " junior roles average ₹4,00,000 but senior roles ₹22,76,201, so place yourself honestly."],
                    [k("City gaps are modest:"), " Chennai trails Hyderabad by about ₹2 lakh on Indeed, less than many people assume."],
                ],
            },
            {
                k: "p",
                r: ["Learnbay's 129%* average hike is a separate, self-reported alumni figure with its own note. So do not mix it with these market numbers when you plan."],
            },
            { k: "h3", t: "Learning from the Western and Southern Suburbs" },
            {
                k: "p",
                r: ["Chennai is wide, and the centre sits near the middle. So if you work around Sriperumbudur or Mahindra World City, a weekday visit to Nungambakkam is rarely practical."],
            },
            {
                k: "p",
                r: ["In that case, keep every class online and plan lab time for a Saturday morning, once the centre opens at 10:00 AM."],
            },
            {
                k: "p",
                r: ["Learners in Tambaram, Chromepet or Guduvanchery can also follow this pattern, saving the trip for capstone milestones."],
            },
            {
                k: "p",
                r: ["Living closer, in Anna Nagar, T Nagar or Mylapore? Then a short evening visit before the centre's 6:00 PM weekday close works for counselling or a quick review."],
            },
            { k: "h3", t: "Setting Up Well in Your First Weeks" },
            {
                k: "ul",
                items: [
                    [k("Protect the slot:"), " treat class time like a meeting with your most important client, and decline what clashes."],
                    [k("Plan around the commute:"), " if you join from the car or train, you will miss detail, so get home or to a quiet desk first."],
                    [k("Prepare your machine:"), " get Python, notebooks and BI tools working before the first hands-on session."],
                    [k("Meet your project group:"), " exchange numbers, agree on a weekly check-in, then split the first task."],
                    [k("Keep a notes file:"), " write down each concept in your own words, so revision before interviews is quick."],
                ],
            },
            {
                k: "p",
                r: ["A calm start pays off later, especially when the statistics and big data modules ask for steady weekly effort."],
            },
            { k: "h3", t: "Learner Areas, and Reaching Nungambakkam" },
            {
                k: "p",
                r: [
                    "Online classes let learners join from all over the city: Sholinganallur, Perungudi and Navalur on OMR, Porur and Valasaravakkam in the west, Tambaram and Chromepet in the south, and Anna Nagar and Ambattur in the north.",
                ],
            },
            {
                k: "p",
                r: [
                    "For lab or counselling visits, the centre on Haddows Road is about 1.1 km from the Thousand Lights stop on the metro Blue Line. Still, learners in Sriperumbudur or Mahindra World City may prefer to keep visits for capstone reviews.",
                ],
            },
            { k: "h3", t: "The Auto Belt: Data Work Beyond the Assembly Line" },
            {
                k: "p",
                r: [
                    "Chennai is often called the Detroit of Asia. In fact, Wikipedia notes that four-wheelers made here are the base of 30% of India's automobile industry (",
                    src("Wikipedia, Automotive industry in Chennai, Dec 2026", AUTO),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["The plants sit on the city's edge. For example, Hyundai builds cars at Irungattukottai, Renault Nissan and BharatBenz run plants at Oragadam, and BMW assembles cars at Mahindra World City."],
            },
            {
                k: "p",
                r: ["Each plant makes data all day: machine readings, quality checks, parts orders and dealer sales. So plant teams need people who can turn those logs into early warnings."],
            },
            {
                k: "ul",
                items: [
                    [k("Quality:"), " classification models that flag a likely defect before the part moves on."],
                    [k("Maintenance:"), " time series on machine readings, so a breakdown is predicted instead of fixed late."],
                    [k("Supply:"), " demand forecasts for parts, because one missing component can stop a line."],
                    [k("Pricing:"), " resale and price models, much like the BMW used car project in this program."],
                ],
            },
            {
                k: "p",
                r: ["You do not need a car background to start. Still, if you already work in a plant, the manufacturing elective lets you build on what you know."],
            },
            { k: "h3", t: "BFSI Operations: From Processing to Analytics" },
            {
                k: "p",
                r: [
                    "Banks also run large back offices in Chennai. For example, SMBC opened its first GCC, SMBC Global Services, in Porur in October 2025, for technology enablement, operations support and financial innovation (",
                    src("The Mainstream, Oct 2025", SMBC),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["TransUnion, a credit data firm, also runs a Chennai GCC, as noted above. So people in KYC, payments or credit teams already sit close to data work every day."],
            },
            {
                k: "ul",
                items: [
                    [k("Onboarding checks:"), " text extraction and rules, so fewer files need a manual second look."],
                    [k("Credit:"), " scorecards built with logistic regression and boosting, then explained to a risk team."],
                    [k("Payments:"), " anomaly detection on transactions, especially at month-end peaks."],
                ],
            },
            {
                k: "p",
                r: ["The BFSI elective and the SQL module are the shortest route here, because bank interviews almost always open with queries on transaction tables."],
            },
            { k: "h3", t: "Chennai's Product Companies and Their Data" },
            {
                k: "p",
                r: [
                    "Chennai also builds software for the world. Zoho is headquartered here and lists 19,000+ employees (",
                    src("Wikipedia, Zoho Corporation, Dec 2026", ZOHO),
                    "), while Freshworks began in Chennai in 2010 as Freshdesk (",
                    src("Wikipedia, Freshworks, Dec 2026", FRESHWORKS),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Firms like these sell CRM, support and IT service tools, so their data is full of tickets, chats and usage logs. That is why the advanced NLP and GenAI modules matter for product roles."],
            },
            { k: "h3", t: "Electronics Around Sriperumbudur" },
            {
                k: "p",
                r: [
                    "Sriperumbudur adds an electronics cluster: Samsung, Foxconn, Dell, Flextronics and Salcomp all have operations there (",
                    src("Wikipedia, Sriperumbudur, Dec 2026", SRIPERUMBUDUR),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["So device testing, yield and supply data offer one more route, especially for learners who already work on a factory floor and know its numbers."],
            },
            {
                k: "note",
                r: [k("Please note:"), " the employers, pay and market numbers above are drawn from the linked sources and are not Learnbay placements or outcomes."],
            },
        ],
    },
    modes: {
        h3: "Data Science Classes in Chennai: Pick Your Slot",
        intro: "The weekday and weekend batches are one course, one syllabus and one team of mentors. Your schedule decides, but the content does not change.",
        weekday: ["Live classes on four weeknights, about 10 hours", "Personal doubt-clearing with mentors", "3-year Flexi Pass if work gets in the way"],
        weekend: ["Live classes on two mornings, about 8 hours", "Case studies and group projects with a mentor", "AI Co-Lab startup work, or bring your own project"],
        third: ["Lessons online; capstones and interview prep can run face to face", "Counselling visits at the Haddows Road office too"],
    },
    join: {
        h2: "Steps to Join from Chennai",
        steps: [
            [k("Book a demo session:"), " first attend a live class, then settle your fee, EMI and timing questions with a counsellor, by phone or in Nungambakkam."],
            [k("Take a quick skills test:"), " ten minutes online reveals your readiness for data roles."],
            [k("Get a profile review:"), " we propose a domain elective and also fix any scholarship (25% at most)."],
            [k("Reserve a seat:"), " pick weekday or weekend classes, then clear ₹1,20,000 + GST in one go or through no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "The weekday batch meets four nights, Monday to Thursday, from 8:00 PM IST for two and a half hours. Weekend learners meet Saturdays and Sundays, 8:00 AM to noon IST. Projects also take extra time, so plan for them.",
    },
    why: {
        h2: "Learnbay's Data Science Training in Chennai: Why Learners Choose It",
        intro: [
            [
                "Learnbay's ",
                k("data science training in Chennai"),
                " mixes theory with case studies, 8 to 15 live industry projects and 2 to 3 capstones. So recruiters see what you built, not only what you studied.",
            ],
            [
                "Each project group also gets its own project mentor. If a mentor's teaching style does not fit, you can ask for a different one.",
            ],
            [
                "Over 1,000 Learnbay alumni work in data science roles, at firms including Accenture, TCS, Infosys, EY and IBM. In addition, 300+ hold lead or management positions.",
            ],
        ],
        cards: [
            { icon: "file", title: "Cases, then capstones", body: "Case studies build up to industry projects and domain capstones." },
            { icon: "layers", title: "From statistics to GenAI", body: "Regression, Tableau and Hadoop, then LLMs, RAG and agents." },
            { icon: "users", title: "Taught live", body: "Interactive classes with mentors and 1:1 doubt clearing." },
            { icon: "infinity", title: "Flexi Pass, 3 years", body: "Re-attend modules or change batches over three years." },
            { icon: "briefcase", title: "Interview-ready", body: "CV work, company-style mock interviews, calls and referrals." },
            { icon: "award", title: "IBM and capstone", body: "An IBM course completion certificate, plus a capstone project certificate." },
        ],
        whoH3: "Who This Data Science Course Is For",
        who: [
            { icon: "brain", title: "Recent graduates", body: "Engineering, science or commerce: Python is taught from scratch." },
            { icon: "cpu", title: "IT services staff on OMR", body: "Developers and testers moving into analytics and ML roles." },
            { icon: "briefcase", title: "Industry professionals", body: "Manufacturing, logistics, BFSI or healthcare staff bringing domain depth." },
        ],
        whoMore: [
            "Want deeper machine learning and model building? See the ",
            link("Machine Learning Course in Chennai", ML_CHN),
            ". Interested mainly in GenAI apps and agents? Try the ",
            link("AI Course in Chennai", AI_CHN),
            ".",
        ],
        fitH3: "Is the Course a Good Match for You?",
        fit: {
            yes: ["You want a data career, fresh out of college or mid-way", "You can spare 8-10 hours a week", "You enjoy solving case studies", "You want a portfolio to show employers"],
            no: ["You need a job promise within weeks", "You prefer recordings over live classes", "You cannot commit to group projects"],
        },
        vsH3: "Learnbay Versus the Usual Data Science Program",
    },
    domain: {
        h2: "Domain Specialisation for Chennai Learners",
        intro: [
            "Recruiters look for data scientists who understand an industry, not just the algorithms. The ",
            k("data science courses in Chennai"),
            " let you choose a domain elective that matches your experience, and your mentor helps you decide.",
        ],
    },
    cert: {
        h2: "Data Science Certification in Chennai: IBM and Capstone",
        lead: "Clear 70% in course tasks and projects, and then both certificates can be issued within 7 days of applying:",
    },
    syllabus: {
        h2: "Chennai Data Science Syllabus for 2027",
        intro: "Ten modules cover Python, the maths and models behind GenAI, GenAI itself and AI agents, statistics with ML, time series and advanced ML, Excel, Tableau and Power BI, SQL and MongoDB, and Hadoop with Spark.",
        bodies: [
            "Three orientation days: meet your mentors, install the toolkit and learn where data roles sit in Chennai's industries.",
            "Write clean Python: control flow, functions, regex, OOP and exception handling, then analysis with Pandas, NumPy and charts.",
            "Supervised learning, neural network basics and NLP fundamentals through BERT, before the generative models arrive.",
            "Generative AI hands-on: prompts, LLMs from Hugging Face, retrieval with LlamaIndex, fine-tuning, diffusion models and LLMOps.",
            "Build agents that plan and use tools with LangGraph, CrewAI and AutoGen, deployed responsibly on AWS Bedrock.",
            "From probability and sampling to boosting, SVMs, dimensionality reduction and classical forecasting for demand and logistics data.",
            "Advanced NLP for survey, media and customer text: cleaning, word embeddings, transformers, seq2seq, classification and topic modelling.",
            "Spreadsheet analytics, Power BI dashboards with DAX, and Tableau visual analytics from data preparation onward.",
            "SQL fundamentals and analytics queries, then NoSQL design with MongoDB for flexible, fast-changing records.",
            "Hadoop's core and ecosystem first, then Spark tooling for large shipment, sensor or transaction datasets.",
        ],
    },
    genai: {
        h2: "GenAI and AI Agents in the Chennai Syllabus",
        body: [
            [
                "Generative AI is now a data skill. In this module you learn to prompt LLMs, use embeddings and RAG to answer from documents, and fine-tune when the base model falls short.",
            ],
            [
                "The agentic module then covers multi-agent work with AutoGen, CrewAI and LangGraph, tool access through MCP and deployment on AWS Bedrock. For the bigger picture, see ",
                link("the latest data science trends", "/blogs/latest-data-science-trends"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools You Will Master in Chennai Batches", lead: "tools, from NumPy, Seaborn and TensorFlow to Tableau, Hadoop and Hugging Face." },
    placement: {
        h2: "Data Science Placement Support in Chennai",
        lead: ["The job assistance program begins before the course ends, so you are not job hunting alone. It covers:"],
        bullets: [
            "CV preparation and portfolio checks against industry standards",
            "Company-specific mock interviews with feedback",
            "Interview calls through 350+ hiring partners",
            "Profile referrals to partner companies",
        ],
        jobsH2: "Data Science Jobs in Chennai",
        jobsLead: ["Chennai learners aim for titles like these after the course:"],
        market: [
            {
                k: "p",
                r: [
                    "New global centres also keep arriving. Walgreens picked DLF Downtown, Taramani, for its India GCC in September 2026, with 250+ roles planned for the first year; Starbucks announced a Chennai centre with 800+ technology jobs (",
                    src("Deccan Chronicle, Sep 2026", DC),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Established names include TransUnion, Maersk, AstraZeneca, Ford and Adidas, all running GCCs in the city (",
                    src("Analytics India Magazine, Sep 2026", AIM),
                    "). Much of it clusters in OMR Zone 1, home to 36% of the city's 2025 office leasing (Savills). The car and electronics plants, by contrast, sit in the Oragadam and Sriperumbudur belt.",
                ],
            },
            {
                k: "p",
                r: [
                    "None of this describes Learnbay placements. For the long view, read ",
                    link("where data science careers go in the agentic AI era", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                    ".",
                ],
            },
        ],
        salaryH3: "Average Data Scientist Salary in Chennai",
        salaryLead: [
            "Indeed lists an average of ₹11,71,226 a year for Chennai data scientists, from 18 salaries (",
            src("Indeed, updated Nov 2026", INDEED),
            "). National ranges by role follow:",
        ],
        salaryNote: ["The Chennai sample is small, and pay varies by experience and employer. So read these as market figures, not Learnbay outcomes."],
    },
    projects: {
        h2: "Industry Data Science Projects for Chennai Learners",
        intro: "Work through 8 to 15 live industry projects and 2 to 3 capstones, framed around your domain and done online from anywhere. Every brief ends in a result you can present, so the three briefs below lead with Chennai's car, device and HR data.",
        // Chennai's hiring: auto belt (BMW used car pricing), electronics around Sriperumbudur (Samsung health app data),
        // large GCC workforces (IBM HR analytics)
        pick: [3, 0, 1],
        demand: {
            h3: "Data Science Projects Chennai Employers Hire For",
            lead: [
                "Chennai hires data people for cars, banks, devices and software. So this table matches each local industry to employers named in sources we read, and then to the program work that prepares you for it.",
            ],
            caption: "Chennai industries, named employers and the matching program work. Employer names show local demand; they are not Learnbay placements or partners.",
            head: ["Local industry", "Who hires in Chennai (sourced)", "What you build in the program"],
            rows: [
                [
                    "Automotive (Oragadam, Irungattukottai, Mahindra World City)",
                    "Hyundai, Renault Nissan, Daimler (BharatBenz), BMW and Ford plants",
                    "BMW Used Car Price Optimization project; manufacturing elective; time series in the statistics and ML module",
                ],
                [
                    "Electronics manufacturing (Sriperumbudur)",
                    "Samsung, Foxconn, Dell, Flextronics and Salcomp",
                    "Samsung Health Monitor App project on mobile data; Hadoop and Spark module for device-scale data",
                ],
                [
                    "BFSI operations and GCCs (Porur, OMR)",
                    "SMBC Global Services (first GCC, Porur); TransUnion GCC",
                    "BFSI elective; SQL and MongoDB module; classification models in the statistics and ML module",
                ],
                [
                    "Healthcare and logistics GCCs",
                    "AstraZeneca and Maersk GCCs",
                    "Healthcare and supply chain electives; demand forecasting with time series",
                ],
                [
                    "SaaS and product companies",
                    "Zoho (headquartered in Chennai); Freshworks (founded in Chennai as Freshdesk)",
                    "Advanced NLP module; GenAI module with RAG; Amazon Customer Review Analysis project",
                ],
                [
                    "New GCCs staffing up (Taramani, OMR)",
                    "Starbucks (800+ technology jobs planned); Walgreens (250+ jobs in year one)",
                    "IBM HR Analytics project; HR elective for workforce and hiring data",
                ],
            ],
            source: [
                k("Sources, read 10 Dec 2026: "),
                src("Wikipedia, Automotive industry in Chennai, Dec 2026", AUTO),
                ", ",
                src("Wikipedia, Sriperumbudur, Dec 2026", SRIPERUMBUDUR),
                ", ",
                src("The Mainstream, Oct 2025", SMBC),
                ", ",
                src("Analytics India Magazine, Sep 2026", AIM),
                ", ",
                src("Wikipedia, Zoho Corporation, Dec 2026", ZOHO),
                ", ",
                src("Wikipedia, Freshworks, Dec 2026", FRESHWORKS),
                " and ",
                src("Deccan Chronicle, Sep 2026", DC),
                ". The projects and electives are this program's own.",
            ],
        },
    },
    centre: {
        h2: "Data Science Institute in Chennai: Nungambakkam Centre",
        body: [
            ["Learnbay's Chennai centre is on ", k("Haddows Road, Nungambakkam"), ", inside Apeejay House. Optional classroom labs run here for capstones and interview preparation."],
            ["Come in for counselling as well: review the syllabus, electives and EMI choices before you enrol. But please book a time first."],
            ["Lessons, project reviews and mock interviews also run online, so learners in Tambaram, Sholinganallur or Avadi follow the same course."],
        ],
    },
    guidesIntro: "Choosing between institutes or planning a career move into data? These Learnbay guides cover course selection, data careers and in-demand tools.",
    faq: [
        {
            q: "What are the data science course fees in Chennai?",
            a: "The Data Science and GenAI Program is ₹1,20,000 + 18% GST. Choose no-cost EMI over 6, 9 or 12 months, or a zero-interest loan (Aadhaar, PAN and three months' payslips needed). Scholarships of up to 25% follow a profile review. Across its data science and AI programs, Learnbay charges between ₹1,20,000 and ₹1,59,000.",
        },
        {
            q: "Where can I visit Learnbay for data science in Chennai?",
            a: "Apeejay Business Centre, 1st Floor, Apeejay House, 39/12 Haddows Road, Nungambakkam, Chennai 600006, roughly 1.1 km from Thousand Lights metro. Hours: Monday to Friday 10:00 AM to 6:00 PM, Saturday 10:00 AM to 3:00 PM. Book before visiting.",
        },
        {
            q: "Can I do classroom data science training in Chennai?",
            a: "Partly. Theory is taught live online, but capstone work and interview preparation can run in the Nungambakkam classroom with mentors. So you choose how much to do in person.",
        },
        {
            q: "What is the data scientist salary in Chennai?",
            a: "Indeed reports an average of ₹11,71,226 a year for data scientists in Chennai, across 18 salaries (updated November 2026). Still, treat it as a market guide, not a Learnbay outcome.",
        },
        {
            q: "Which companies hire data scientists in Chennai?",
            a: "GCCs of TransUnion, Maersk, AstraZeneca, Ford and Adidas operate in Chennai (Analytics India Magazine, September 2026). Walgreens and Starbucks also announced new Chennai centres in September 2026 (Deccan Chronicle).",
        },
        {
            q: "Which data science projects suit Chennai's industries?",
            a: "Pick work that matches local hiring. For example, the BMW used car pricing project fits the auto belt, the Samsung health app project fits device data, and the IBM HR analytics project fits fast-growing GCC teams. BFSI, manufacturing and supply chain electives add depth.",
        },
        {
            q: "Where are most tech jobs in Chennai located?",
            a: "Along OMR. In Savills' 2025 data, OMR Zone 1 drew 36% of the city's office leasing, while PT Road (21%) and MPH Road (17%) came next. Walgreens' new centre is also in Taramani, on the same stretch.",
        },
        {
            q: "Can I learn data science after work from OMR or Tambaram?",
            a: "Yes, because classes begin at 8:00 PM IST on weekdays, or run on weekend mornings. They are all live online, so nobody has to commute to Nungambakkam after work.",
        },
    ],
    faqLabel: "Data Science Course in Chennai",
    faqSub: "Chennai questions answered: fees, the Nungambakkam centre, classroom study, salaries and employers",
    courseDescription: "Live online data science course for Chennai graduates and working professionals, 9 months long: Python, statistics, ML, time series, Tableau, Power BI, SQL, Hadoop and generative AI. Case studies, 8 to 15 industry projects, optional lab sessions at Nungambakkam, an IBM course completion certificate plus a capstone project certificate, and placement assistance.",
    closing: {
        title: "Still deciding? A 10-minute test shows your skill gap.",
        body: "Take the short online test to see how your skills match Chennai's data roles. Want to talk first? Message or call us on WhatsApp, or come to Nungambakkam.",
        related: ["Common questions on eligibility, refunds and certificates are answered in the ", link("data science course FAQ for India", `${DS_HUB}#faq`), "."],
    },
    areasLede: "Learners across Chennai, from Anna Nagar to Sholinganallur, study live online and use the Nungambakkam lab when they choose.",
    sources: [
        `${AUTO} | BMW at Mahindra World City; Hyundai at Irungattukottai; Renault Nissan and Daimler (BharatBenz) at Oragadam; Ford at Maraimalai Nagar; Chennai 4-wheelers the base of 30% of India's auto industry (Wikipedia) | read 10 Dec 2026`,
        `${SRIPERUMBUDUR} | electronics makers with operations in Sriperumbudur: Samsung, Foxconn, Dell, Flextronics, Salcomp and others (Wikipedia) | read 10 Dec 2026`,
        `${SMBC} | SMBC Global Services Private Limited, SMBC's first GCC, in Porur, Chennai: technology enablement, operations support, financial innovation (The Mainstream, 28 Oct 2025) | read 10 Dec 2026`,
        `${ZOHO} | Zoho headquartered in Chennai; 19,000+ employees in 2026 (Wikipedia) | read 10 Dec 2026`,
        `${FRESHWORKS} | Freshworks founded in Chennai in 2010 as Freshdesk; CRM and ITSM software (Wikipedia) | read 10 Dec 2026`,
        `${AIM} | re-read for the projects-in-demand table: TransUnion, Adidas, Maersk, AstraZeneca, Ford GCCs; 400+ GCCs, 2.1 lakh+ professionals (Analytics India Magazine, 30 Sep 2026) | read 10 Dec 2026`,
        `${DC} | re-read: Starbucks GCC 800+ technology jobs; Walgreens GCC, DLF Downtown Taramani, 250+ jobs in year one (Deccan Chronicle, 21 Sep 2026) | read 10 Dec 2026`,
        `${LLI} | Lloyd's List Intelligence Chennai GCC: over one billion maritime data points a day, 200+ initial capacity (DT Next, updated 22 Nov 2025) | read 9 Dec 2026`,
        `${INGRAM} | Ingram Micro Chennai GCC: 500+ employees, AI, data and engineering hub, 400+ home-grown AI and ML models (DT Next, 22 Jun 2026) | read 9 Dec 2026`,
        `${METRO} | Chennai Metro: Blue Line Airport-Wimco Nagar, Green Line Koyambedu/Central-St. Thomas Mount, Phase 2 under construction (Wikipedia) | read 9 Dec 2026`,
        `${AIM} | 400+ GCCs, 2.1 lakh+ professionals in Chennai; TransUnion, Adidas, Maersk, AstraZeneca, Ford; Zinnov: shift to engineering, product, data and AI-led roles (Analytics India Magazine, 30 Sep 2026) | read 9 Dec 2026`,
        `${SAVILLS} | Chennai 2025: 9.1 mn sq ft absorbed, GCCs 38%; OMR Zone 1 36%, PTR 21%, MPR 17% (Savills India, Office Year-End 2025, no date shown) | read 9 Dec 2026`,
        `${DC} | Starbucks Chennai GCC, 800+ technology jobs; Walgreens GCC at DLF Downtown, Taramani, 250+ jobs in year one (Deccan Chronicle, 21 Sep 2026) | read 9 Dec 2026`,
        `${QUESS} | Quess Q2 FY27: AI, data and analytics 19.7% of GCC tech demand; 38-42% supply gap (CXOToday, 5 Nov 2026) | read 9 Dec 2026`,
        `${INDEED} | Data scientist, Chennai: ₹11,71,226 a year average, 18 salaries, range ₹6,75,545-₹20,30,615, updated 20 Nov 2026; top-paying companies (PayPal, Kantar, Société Générale, codemantra, Condé Nast, Verizon); pay by title (Indeed India) | read 9 Dec 2026`,
        `${DTNEXT} | TN GCC Corridor programme (OMR, PT Road, MPH Road, higher FSI); GCCs 55% of Q1 2026 leasing (Cushman & Wakefield); 2025 GCC leasing 4x+ 2021 (Colliers); KLA 12+ acres for GCC and R&D (DT Next, updated 7 Sep 2026) | read 9 Dec 2026`,
        `${FEDEX} | FedEx Data Scientist-Senior I, International Tech Park, CSIR Road, Taramani, Chennai 600113: ML and predictive models, NLP, retrieval from large datasets, visualisation; master's degree and 4 years (no posting date shown) | read 9 Dec 2026`,
    ],
};
export const applyChennaiDs = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
