import { FDE_CENTRES, FDE_LABS } from "../../pilot/fde-centres";
import { DS_COURSE, DS_HUB } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Hyderabad (existing live URL, kept indexed; client go-ahead for the DS city pages, 9 Dec 2026).
 * Built on the page's own live data (stories, support, fee block, lab id, domain electives, project cards). Sells the
 * Data Science and GenAI Program, as every DS city page does (course-ds.ts).
 *
 * Keywords (Semrush India, Dec 2026, Keyword Owners sheet, 5,700/month): data science course in hyderabad, data science
 * courses in hyderabad, data science training in hyderabad, data science institute in hyderabad, data science course
 * fees in hyderabad. "best data science course in Hyderabad" stays with /blogs/best-data-science-course-in-hyderabad
 * (linked once, in the closing).
 * H1 ending "with IBM Certification": differs from FDE Hyderabad ("with Live Classes and Placement Support") and AI
 * Hyderabad ("for IT and Non-IT Professionals"). Client, 10 Dec 2026: data science pages name IBM only.
 *
 * Centre: the HITEC City Project Innovation Lab (FDE_LABS.hyderabad), where classroom labs run; its address is a plus
 * code, so geo stays null (as on the AI Hyderabad page). Counselling visits: the KPHB centre (FDE_CENTRES.hyderabad,
 * NSL Centrum Mall), set as `counselling` so the visit form and schedule card send visitors there.
 *
 * Live page claims (datascience__hyderabad__data-science-course-training-in-hyderabad.json), read 9 Dec 2026.
 * CARRIED (true for this program):
 *  - IBM course certificate and IBM project (capstone) certificate (kit certificates: IBM, capstone)
 *  - GenAI-rich syllabus, "from Python basics to advanced AI" (hero, syllabus, genai)
 *  - hybrid training model: theory online, capstones and interview prep in the classroom (modes, centre, local FAQ)
 *  - live interactive sessions by industry experts; 1:1 doubt-clearing with mentors (modes, why cards)
 *  - regularly revised syllabus (syllabus intro)
 *  - domain electives and domain-driven projects (the live electives list is kept by the kit's domain block)
 *  - career counselling to pick the right path (join step 3)
 *  - career support: three years of access to interviews and learning material (3-year Flexi Pass), 1:1 mock interviews,
 *    resume making, LinkedIn profiling, job calls through hiring partners (placement bullets)
 *  - career support open to learners scoring 70%+ (cert lead: the program's 70% rule)
 *  - 300+ alumni in data science leadership and management roles (why intro)
 *  - group projects with an assigned project mentor; a mentor change on request (why intro)
 *  - 8 to 15 live industry projects and 2 to 3 capstones (the DS city pages' shared claim; projects intro)
 *  - 3-year Flexi subscription; weekday and weekend batches (kit)
 *  - ₹1,20,000 + 18% GST (fee block); no-cost EMI and an interest-free loan on Aadhaar, PAN and 3 salary slips (fee FAQ);
 *    up to 25% scholarship; Learnbay's DS and AI programs range ₹1,20,000 to ₹1,59,000 (fee FAQ)
 *  - alumni stories (140%, 210%, 150% hikes, named), reviews and the 24x7 support band (kept from the live data by the kit)
 * LEFT OUT (with reason):
 *  - Microsoft ("IBM & MS certification", "IBM & Microsoft certificates"): not a certificate of this program, whose
 *    certificates are IBM and capstone (program page, course-ds.ts)
 *  - "450+ MNCs" tie-ups: superseded by Learnbay's current 350+ hiring partners
 *  - "100% career growth" and "100% job support": absolute promises; the kit says no course can guarantee a job
 *  - "pay increases of up to 200 percent": individual results; the alumni stories carry them, and the page-level hike
 *    figure is the 129%* average with its ASCI note
 *  - "Six" 1:1 mock interviews: the count is not published for this program; mock interviews are kept without it
 *  - 9-13 month duration, three program names and their capstone/project counts, 1-year Flexi on Foundation: they
 *    describe the older program lineup; this program is 9 months with a 3-year Flexi Pass
 *  - 15-20% early-bird scholarship, EMI "up to 9 months", group discount, refund, job-assistance term: superseded by up
 *    to 25% scholarship and 6/9/12-month no-cost EMI, or answered once on the DS hub FAQ
 *  - "job assistance until placed": conflicts with the published 1-year term (hub FAQ)
 */
// Sources, each read on 9 Dec 2026
// FICCI-Anarock via People Matters (PTI), 14 Sep 2026: 515 GCCs (March 2026), 3 lakh+ employed, ~20% of India's GCCs,
// 50-70 more within a year across technology, engineering, BFSI, life sciences, analytics, consulting, digital operations
const GCC = "https://www.peoplematters.in/article/business/hyderabad-houses-515-global-capability-centres-to-add-50-70-in-next-1-year-ficci-anarock-report-52066";
// Analytics India Magazine, 21 Oct 2025 (updated 13 Nov 2025), Xpheno report: Hyderabad ~40% of India's new greenfield GCCs
// over three years vs Bengaluru 33%; BFSI, healthcare, manufacturing fastest; BFSI GCCs on quantitative modelling and risk
const XPHENO = "https://analyticsindiamag.com/gcc/is-hyderabad-overtaking-bengaluru-in-the-greenfield-gcc-race";
// JLL, 21 Nov 2025: GCCs of 9 of the world's top 18 pharma, biotech and medical device firms; pharma 30% of GCC leasing in
// 2024; concentrated in HITEC City and Gachibowli; healthcare GCCs driving AI-powered clinical trials
const JLL = "https://www.jll.com/en-in/insights/healthcare-and-life-sciences-drive-gcc-growth-in-hyderabad";
// YourStory, 9 Nov 2026: SplashBI (enterprise data intelligence platform) Hyderabad GCC, 20,000 sq ft, 275 seats, $100 mn+
// over 5-7 years; teams: platform engineering, AI development, domain analytics, customer delivery
const SPLASHBI = "https://yourstory.com/2026/11/splashbi-opens-gcc-in-hyderabad-to-invest-over-100-million";
// Indeed India, data scientist salaries in Hyderabad: ₹13,80,290 a year average, 27 salaries, updated 27 Oct 2026; top
// companies (job postings, past 36 months): Incedo ₹22,50,000, PepsiCo ₹21,33,333, Ivy ₹20,33,333, Oracle ₹18,00,000,
// Verizon ₹18,00,000, Microsoft ₹17,16,667; by title: junior ₹2,51,150, senior ₹13,18,575, lead ₹10,41,402, principal
// ₹15,06,336 a year; cities: Gurgaon ₹14,38,775, Hyderabad ₹13,80,290, Mumbai ₹13,40,506, Bengaluru ₹12,38,786
const INDEED = "https://in.indeed.com/career/data-scientist/salaries/Hyderabad--Telangana";
// Analytics India Magazine, 24 Sep 2026: Syneos Health Global Life Sciences and Technology Centre, 137,000 sq ft, 700+
// staff at the start, its largest in Asia; clinical development, commercialisation, medical affairs, technology and AI
const SYNEOS = "https://analyticsindiamag.com/ai-news/us-biopharma-co-syneos-health-opens-137000-sq-ft-global-life-sciences-and-technology-centre-in-hyderabad";
// Deccan Chronicle, 6 Aug 2026: JLL Business Services centre, Financial District, 1.2 lakh sq ft, ~1,600 staff in two years,
// finance, HR, lease administration and analytics, AI-enabled workflows; minister: ~150 GCCs and ~1.5 lakh jobs in 20 months
const DC_JLL = "https://www.deccanchronicle.com/amp/southern-states/telangana/jll-opens-12-lakh-sq-ft-gcc-in-hyderabad-telangana-logs-150-gccs-15-lakh-jobs-in-20-months-1977194";
// Quess Corp via CXOToday, 5 Nov 2026: Hyderabad GCC tech hiring demand down ~10% in Q2 FY27 (Jul-Sep 2026)
const QUESS = "https://cxotoday.com/cybersecurity/the-specialized-talent-surge-3-in-10-gcc-tech-mandates-focus-on-ai-data-analytics-and-cybersecurity/";
// Read 10 Dec 2026, for the projects-in-demand table:
// Analytics India Magazine, 2 Apr 2026: UBS and Vanguard set up Hyderabad GCCs in the last six months; InvoiceCloud's
// Hyderabad team (200+ in 14 months) works on predictive analytics, fraud and failed payment detection, AI-driven reconciliation
const FINTECH = "https://analyticsindiamag.com/gcc/beyond-cost-centre-hyderabad-is-becoming-a-fintech-gcc-engineering-hub";
// Amazon India, 23 Aug 2019 (updated 22 May 2020): the Hyderabad campus, 9.7 acres, 15,000 employees, Amazon's single
// largest building globally
const AMAZON = "https://www.aboutamazon.in/news/job-creation-investment/7-things-you-should-know-about-amazons-newest-campus";
// Deccan Chronicle, 17 Feb 2026: Tredence 20,000 sq ft delivery and innovation centre in Nanakramguda (BioAsia 2026);
// 400+ staff in Telangana, 2,200+ by 2027, ~700 roles in 2026; life sciences, healthcare, retail and CPG
const TREDENCE = "https://www.deccanchronicle.com/business/tredence-to-scale-hyderabad-operations-announces-expansion-at-bioasia-2026-1937880";
// People Matters, 27 Aug 2026: Octave Intelligence 2 lakh sq ft HITEC City centre, 2,000 engineers planned; software, AI,
// data and analytics, cloud; minister: 75 new GCCs in the past year, aiming for 100 more
const OCTAVE = "https://www.peoplematters.in/news/business/octave-launches-hyderabad-gcc-targets-2000-engineering-jobs-expansion-51725";
// Deccan Chronicle, 12 Nov 2026: Mars GCC with Genpact, 60,000 sq ft, 400+ Genpact staff, 1,000 Mars associates planned;
// AI, software and cloud engineering, automation, data and analytics
const MARS = "https://www.deccanchronicle.com/amp/southern-states/telangana/sridhar-babu-inaugurates-mars-global-capability-centre-in-hyderabad-2003765";
// Wikipedia, Hyderabad Metro: Red Line Miyapur-LB Nagar (KPHB Colony, Ameerpet); Blue Line Nagole-Raidurg (Hitech City,
// Ameerpet); Green Line JBS-MGBS; Ameerpet shared by Red and Blue
const METRO = "https://en.wikipedia.org/wiki/Hyderabad_Metro";
const AI_HYD = "/datascience/hyderabad/artificial-intelligence-ai-course-training-hyderabad";
const ML_HYD = "/datascience/hyderabad/machine-learning-course-training-in-hyderabad";
const DS_BLOG_HYD = "/blogs/best-data-science-course-in-hyderabad";
const LAB = FDE_LABS.hyderabad;
const KPHB = FDE_CENTRES.hyderabad;
export const DS_HYDERABAD_CITY = {
    course: "ds",
    place: "hyderabad",
    slug: "data-science-course-training-in-hyderabad",
    city: "Hyderabad",
    key: "hyderabad",
    locality: "Hyderabad",
    region: "Telangana",
    centre: {
        area: LAB.area,
        address: LAB.address,
        street: "C9WH+W92, HUDA Techno Enclave, HITEC City",
        postalCode: "500081",
        geo: null,
        map: "https://www.google.com/maps/search/?api=1&query=C9WH%2BW92%2C+HUDA+Techno+Enclave%2C+HITEC+City%2C+Hyderabad%2C+Telangana+500081",
        reach: "HUDA Techno Enclave in HITEC City, near Cyber Towers, a short walk from HITEC City metro station (Blue Line). Book a slot before you come.",
        counselling: { area: "KPHB", address: "Level 3, NSL Centrum Mall, Road No. 1, opposite Forum Mall, KPHB 5th Phase, Kukatpally, Hyderabad 500085" },
    },
    title: "Data Science Course in Hyderabad, IBM Certified | Learnbay",
    description: "Data science course in Hyderabad: a 9-month live program with GenAI, IBM certificate and an optional HITEC City lab. ₹1,20,000 + GST, no-cost EMI.",
    ogDescription: "Live data science classes for Hyderabad learners: statistics, ML, SQL, Power BI and GenAI, domain capstones, an IBM certificate, HITEC City lab sessions and placement assistance.",
    keywords: [
        "data science course in Hyderabad",
        "data science courses in Hyderabad",
        "data science training in Hyderabad",
        "data science institute in Hyderabad",
        "data science course fees in Hyderabad",
    ],
    updated: "2026-12-09",
    h1: "Data Science Course in Hyderabad",
    h1Span: "with IBM Certification",
    // a subset of the FDE Hyderabad page's localities, each PIN checked against India Post data (4 Dec 2026)
    areas: [
        "Madhapur [500081]", "Gachibowli [500032]", "Kondapur [500084]", "Kothaguda [500084]", "Nanakramguda [500008]", "Narsingi [500075]", "Manikonda [500089]",
        "Lingampally [500019]", "Miyapur [500049]", "Chandanagar [500050]", "Tellapur [502032]", "Patancheru [502319]", "Kukatpally [500072]", "KPHB Colony [500085]",
        "JNTU Kukatpally [500085]", "Nizampet [500090]", "Pragathi Nagar [500090]", "Erragadda [500018]", "Sanathnagar [500018]", "Jeedimetla [500055]",
        "Suchitra Junction [500067]", "Kompally [500100]", "Begumpet [500016]", "S R Nagar [500038]", "Jubilee Hills [500033]", "Banjara Hills [500034]",
        "Khairatabad [500004]", "Himayatnagar [500029]", "Golconda [500008]", "Secunderabad [500003]", "Alwal [500010]", "Sainikpuri [500094]",
        "Tarnaka [500007]", "Uppal [500039]", "Boduppal [500092]", "Dilsukhnagar [500060]", "Vanasthalipuram [500070]", "Malakpet [500036]", "Adibatla [501510]",
    ],
    reviewShuffle: 26,
};
const C = DS_HYDERABAD_CITY;
const COPY = {
    hero: {
        eyebrow: "Live Online Data Science & GenAI · HITEC City Lab · KPHB Counselling",
        lede: [
            "Our ",
            k("data science course in Hyderabad"),
            " takes you from your first Python script to machine learning, Power BI dashboards and LLM apps. Classes are live, projects come from real industries, and you finish with an IBM certificate plus a capstone certificate.",
        ],
    },
    answer: "Learnbay's data science course in Hyderabad is a live online Data Science and GenAI Program lasting 9 months, with optional lab sessions at HITEC City. It costs ₹1,20,000 + GST, and no-cost EMI over 6, 9 or 12 months is also an option. You earn an IBM certificate and a capstone certificate, plus placement assistance.",
    about: {
        h2: "Inside the Data Science Course in Hyderabad",
        intro: [
            "Hyderabad's global centres run on data from pharma trials, bank ledgers and factory lines. This program teaches you to clean that data, model it and explain the result. By the end, your portfolio holds:",
        ],
        outcomes: [
            { icon: "brain", title: "A forecasting model", body: "Time series or regression, checked against held-out data before anyone trusts it." },
            { icon: "layers", title: "An insight dashboard", body: "Power BI or Tableau views that a manager can read without you in the room." },
            { icon: "chat", title: "An LLM data assistant", body: "Answers questions over company files using retrieval, with sources shown." },
        ],
        note: [
            k("The city in numbers:"),
            " Hyderabad had 515 global capability centres in March 2026, around a fifth of India's total, with more than 3 lakh people on their payrolls (",
            src("People Matters on FICCI-Anarock, Sep 2026", GCC),
            ").",
        ],
        careerH2: "Is Data Science a Smart Career Move in Hyderabad?",
        career: [
            [
                "It is. Hyderabad captured roughly 40% of the greenfield GCCs set up in India across three years, ahead of Bengaluru's 33%, with BFSI, healthcare and manufacturing growing fastest (",
                src("Analytics India Magazine on Xpheno, Oct 2025", XPHENO),
                ").",
            ],
            [
                "Those sectors live on numbers. The same report notes BFSI centres in the city working on quantitative modelling and risk management, which is daily work for a data scientist.",
            ],
            ["New to the field? Start with ", link("8 data science tools employers ask for most", "/blogs/8-most-demanded-data-science-tools"), "."],
        ],
        stats: [
            { value: "515", label: "GCCs in Hyderabad, March 2026 (FICCI-Anarock)" },
            { value: "40%", label: "share of India's greenfield GCC launches, last three years (Xpheno)" },
            { value: "129%*", label: "average salary hike, Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} FICCI-Anarock and Xpheno numbers are market data, not Learnbay outcomes.`,
    },
    local: {
        h2: "Studying Data Science from Hyderabad: Sectors, Pay and Your Week",
        blocks: [
            {
                k: "p",
                r: [
                    "Hyderabad mixes pharma research, global banks and business-services hubs, and all of them run on data. So this section covers who pays data scientists, how each sector uses them, what a study week looks like and which projects suit the city.",
                ],
            },
            { k: "h3", t: "Employers Paying Most for Data Scientists in Hyderabad" },
            {
                k: "p",
                r: [
                    "Analytics firms and global tech brands lead the pay table. In fact, these Hyderabad employers top Indeed's list for average pay on data scientist openings advertised in the last three years (",
                    src("Indeed, Oct 2026", INDEED),
                    "):",
                ],
            },
            {
                k: "table",
                caption: "Highest-paying Hyderabad employers for data scientists on Indeed, three-year view. Market data, not Learnbay results.",
                head: ["Employer", "Average pay a year"],
                rows: [
                    ["Incedo", "₹22,50,000"],
                    ["PepsiCo", "₹21,33,333"],
                    ["Ivy", "₹20,33,333"],
                    ["Oracle", "₹18,00,000"],
                    ["Verizon", "₹18,00,000"],
                    ["Microsoft", "₹17,16,667"],
                ],
            },
            {
                k: "p",
                r: [
                    "On the same page, Hyderabad's ₹13,80,290 average ranks second among Indian cities. Only Gurgaon is higher, at ₹14,38,775, while Mumbai at ₹13,40,506 and Bengaluru at ₹12,38,786 sit below it.",
                ],
            },
            {
                k: "table",
                caption: "Hyderabad data science pay by title, per Indeed (Oct 2026). Market data, not Learnbay results.",
                head: ["Job title", "Average pay a year"],
                rows: [
                    ["Junior Data Scientist", "₹2,51,150"],
                    ["Data Scientist", "₹13,80,290"],
                    ["Senior Data Scientist", "₹13,18,575"],
                    ["Lead Data Scientist", "₹10,41,402"],
                    ["Principal Data Scientist", "₹15,06,336"],
                ],
            },
            {
                k: "p",
                r: [
                    "The title averages do not climb neatly, because small samples rarely do. So read them as a direction of travel: entry roles start low, but pay rises with the projects you can show.",
                ],
            },
            { k: "h3", t: "Life Sciences, Banking and Business Services: The Hyderabad Data Story" },
            {
                k: "p",
                r: [
                    "Pharma is the city's signature, above all in its capability centres. Johnson & Johnson, Merck Life Science, Sanofi, GSK, Bristol Myers Squibb, Eli Lilly, Amgen, Bayer and Sandoz all run capability centres here, and pharma took 30% of GCC leasing in 2024 (",
                    src("JLL, Nov 2025", JLL),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "JLL also counts about 15,000 specialised life sciences experts in the city and names AI-powered clinical trials as one driver. Besides that, Genome Valley adds 200+ firms on 300 acres, and was the country's first organised life sciences cluster.",
                ],
            },
            {
                k: "p",
                r: [
                    "New centres keep adding to it. For example, the new 137,000 sq ft Syneos Health site, its largest in Asia, started with 700+ staff across clinical development, commercialisation, technology and AI (",
                    src("Analytics India Magazine, Sep 2026", SYNEOS),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Business services count too. JLL's new Financial District centre, for instance, will grow to about 1,600 people handling finance, HR, lease administration and analytics with AI-enabled workflows (",
                    src("Deccan Chronicle, Aug 2026", DC_JLL),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "At that launch, the state IT minister also put the 20-month tally at nearly 150 new GCCs and close to 1.5 lakh tech jobs.",
                ],
            },
            {
                k: "p",
                r: [
                    "Hiring still moves in cycles, though. Quess recorded a dip of about 10% in Hyderabad's GCC tech hiring demand in July-September 2026 (",
                    src("CXOToday, Nov 2026", QUESS),
                    "), so build skills for the long run rather than one quarter.",
                ],
            },
            { k: "h3", t: "Matching Course Modules to Hyderabad Roles" },
            {
                k: "ul",
                items: [
                    [k("Pharma and clinical analytics:"), " hypothesis testing and sampling first, then NLP on study documents and safety reports."],
                    [k("Banking and risk centres:"), " regression, ensembles and SQL, because quantitative models, risk scoring and reconciliation all lean on them."],
                    [k("Business services hubs:"), " Excel, Power BI with DAX and Tableau, especially for finance, HR and lease reporting."],
                    [k("Analytics and tech firms:"), " Spark, MongoDB and RAG, so products can serve data to thousands of users."],
                ],
            },
            { k: "h3", t: "A Week of Study Alongside a Hyderabad Job" },
            {
                k: "ul",
                items: [
                    [k("Four weeknights, 8:00-10:30 PM IST:"), " live classes after work, joined from home in Kondapur, Kukatpally or Uppal."],
                    [k("One spare hour midweek:"), " finish the module assignment so the lesson is still fresh."],
                    [k("Saturday morning:"), " project work with your group and mentor, either online or at the HITEC City lab."],
                    [k("Sunday:"), " review, or else sit a missed class again in a parallel batch on the Flexi Pass."],
                ],
            },
            {
                k: "p",
                r: [
                    "On the weekend batch, classes fill both weekend mornings, 8:00 AM-12:00 noon IST, so it suits GCC staff on US or UK shift timings. Still, budget 8-10 hours a week either way.",
                ],
            },
            { k: "h3", t: "Project Ideas for Hyderabad's Industries" },
            {
                k: "p",
                r: ["These are ideas to discuss with your mentor for a BYOP or capstone, built on public data. Still, they are only suggestions, not past learner work."],
            },
            {
                k: "cards",
                items: [
                    { icon: "brain", title: "Forecast trial enrolment", body: "Model how fast sites recruit patients, using public trial registries and time series methods." },
                    { icon: "chat", title: "Sort safety reports", body: "Classify adverse-event text by severity and topic with embeddings and a BERT classifier." },
                    { icon: "layers", title: "A lease and cost dashboard", body: "Turn property or expense data into a Power BI view that flags anomalies for a finance team." },
                ],
            },
            { k: "h3", t: "Which Elective Suits Which Hyderabad Employer?" },
            {
                k: "p",
                r: ["Hyderabad rewards domain depth. So matching the electives to employers already named on this page gives you a starting point:"],
            },
            {
                k: "ul",
                items: [
                    [k("Healthcare and life sciences:"), " the pharma capability centres JLL lists, from Sanofi and GSK to Amgen and Eli Lilly, as well as Syneos Health's clinical teams."],
                    [k("BFSI:"), " banking centres doing quantitative modelling and risk, but also analytics firms such as Incedo."],
                    [k("Retail and consumer goods:"), " demand and marketing analytics, for example at companies like PepsiCo."],
                    [k("Business operations:"), " finance, HR and lease analytics at business-services hubs, especially JLL's Financial District centre."],
                ],
            },
            {
                k: "p",
                r: ["Coming from a pharma, bank or operations role? Then stay in that lane, because recruiters trust a capstone set in an industry you have already worked in."],
            },
            { k: "h3", t: "Shift Work and Study: Choosing Your Batch" },
            {
                k: "p",
                r: ["If your team works with US or UK clients, evening calls are likely. So if they often run past 8:00 PM, take the weekend batch; if your day ends on time, weeknights move faster through the modules."],
            },
            {
                k: "p",
                r: ["Shifts change, of course. That is why the 3-year Flexi Pass lets you move between batches or repeat a module."],
            },
            { k: "h3", t: "A Hyderabad Pre-Enrolment Checklist" },
            {
                k: "ul",
                items: [
                    ["First, attend a demo class in the slot that matches your shift pattern."],
                    ["Then finish the ten-minute skills test before you speak to a counsellor."],
                    ["Next, read a few data job ads from two Hyderabad employers on this page and note the tools they ask for."],
                    ["Also decide whether you will visit KPHB for counselling, HITEC City for labs, or stay fully online."],
                    ["Finally, have Aadhaar, PAN and salary slips handy if you plan to use the zero-interest loan."],
                ],
            },
            { k: "h3", t: "Hyderabad Openings in 2026 with Data Teams" },
            {
                k: "p",
                r: [
                    "Three 2026 announcements show the kind of data work arriving. First, Tredence, a data science and AI services firm, announced a 20,000 sq ft delivery and innovation centre in Nanakramguda at BioAsia 2026 (",
                    src("Deccan Chronicle, Feb 2026", TREDENCE),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Tredence already had 400+ people in Telangana and aims for over 2,200 by 2027, with about 700 new roles planned for 2026. Its clients also sit in the city's strongest sectors: life sciences, healthcare, retail and consumer goods."],
            },
            {
                k: "p",
                r: [
                    "Next, in August, Octave Intelligence opened a 2 lakh sq ft centre in HITEC City and plans to grow it to 2,000 engineers across software, AI, data and analytics, cloud and product work (",
                    src("People Matters, Aug 2026", OCTAVE),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["At that launch the state IT minister said Hyderabad drew 75 new GCCs in the past year, and he set a goal of 100 more in the next."],
            },
            {
                k: "p",
                r: [
                    "Then, in November, Mars opened a 60,000 sq ft centre set up with Genpact. It starts with over 400 Genpact staff, plans to reach 1,000 Mars associates, and lists data and analytics among its teams (",
                    src("Deccan Chronicle, Nov 2026", MARS),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["A consumer goods company, a software maker and an analytics firm: three different buyers of the same skills. In short, SQL, statistics and dashboards travel across all of them."],
            },
            { k: "h3", t: "Metro Lines for the Lab, the Counselling Centre and Your Area" },
            {
                k: "p",
                r: [
                    "Hyderabad's metro has three lines, but the two Learnbay addresses sit on different ones (",
                    src("Wikipedia, Hyderabad Metro, read Dec 2026", METRO),
                    "). So use this table to plan a visit:",
                ],
            },
            {
                k: "table",
                caption: "Hyderabad metro lines near common learner areas. Ameerpet is where the Red and Blue lines meet.",
                head: ["Area", "Line", "Useful for"],
                rows: [
                    ["HITEC City", "Blue Line (Nagole to Raidurg)", "The HITEC City lab, near Cyber Towers"],
                    ["KPHB Colony", "Red Line (Miyapur to LB Nagar)", "Counselling at the KPHB centre"],
                    ["Raidurg", "Blue Line, western end", "Gachibowli and Financial District side"],
                    ["Ameerpet", "Red and Blue lines", "Changing between the lab and KPHB"],
                    ["Miyapur", "Red Line, northern end", "Learners from Miyapur and Chandanagar"],
                    ["Uppal, Nagole", "Blue Line, eastern side", "Learners from the east, straight to HITEC City"],
                    ["LB Nagar", "Red Line, southern end", "Dilsukhnagar side, via Ameerpet to the lab"],
                    ["JBS", "Green Line", "Learners from the Secunderabad side"],
                ],
            },
            { k: "h3", t: "Turning a Hyderabad Job into a Data Career" },
            {
                k: "p",
                r: ["Hyderabad's mix of pharma, banking and services creates some unusual starting points. Still, most of them map onto a clear data role:"],
            },
            {
                k: "table",
                caption: "Likely data roles for common Hyderabad backgrounds. Guidance only, with no role promised.",
                head: ["Current role", "Data role to aim for", "Where to focus"],
                rows: [
                    ["Clinical data or pharmacovigilance associate", "Data analyst, life sciences", "Statistics, SQL, NLP on case text"],
                    ["Quality or regulatory specialist in pharma", "Data scientist, healthcare elective", "Hypothesis testing, sampling, dashboards"],
                    ["Risk or reconciliation analyst in a bank", "Data scientist, BFSI", "Regression, ensembles, analytical SQL"],
                    ["Finance or HR operations in a services hub", "BI analyst", "Excel, Power BI with DAX, Tableau"],
                    ["Java or .NET developer", "ML or GenAI engineer", "Python, RAG, agents, deployment"],
                    ["Support or infrastructure engineer", "Data engineer", "SQL, MongoDB, Spark"],
                ],
            },
            { k: "h3", t: "How to Read a Hyderabad Job Description" },
            {
                k: "ul",
                items: [
                    [k("Look for regulated-data words:"), " GxP, validated or audit trail mean pharma rules apply, so documentation counts as much as accuracy."],
                    [k("Check the stakeholder:"), " a role reporting to medical affairs differs sharply from one serving a credit team, so the questions differ too."],
                    [k("Separate tools from tasks:"), " a list of ten tools often hides two daily tasks; find those two first."],
                    [k("Note the shift:"), " roles supporting US teams may mean late calls, and that affects which batch you pick."],
                    [k("Read the seniority honestly:"), " lead titles expect people management, but analyst titles expect clean, fast execution."],
                ],
            },
            { k: "h3", t: "Interview Preparation for Hyderabad Employers" },
            {
                k: "ul",
                items: [
                    [k("Pharma and life sciences centres:"), " explain p-values and confidence intervals plainly, then talk about missing data in study records."],
                    [k("Banking centres:"), " walk through a risk model end to end, especially how you would explain it to an auditor."],
                    [k("Analytics services firms:"), " expect a case round where you scope a client problem first, before touching data."],
                    [k("Product and software makers:"), " expect coding and model deployment questions, but also a talk on LLM costs and failure modes."],
                ],
            },
            {
                k: "p",
                r: ["Pick the two employer types you care about most. Then spend your 1:1 mock interviews on them instead of spreading thin."],
            },
            { k: "h3", t: "Your First Visit: HITEC City Lab or KPHB Centre" },
            {
                k: "p",
                r: ["The two addresses do different jobs, so choose the right one before you set out."],
            },
            {
                k: "ul",
                items: [
                    [k("For counselling:"), " go to KPHB, Level 3, NSL Centrum Mall, opposite Forum Mall. It is open until 9:00 PM, which suits after-work visits."],
                    [k("For project sessions:"), " go to the HITEC City lab in HUDA Techno Enclave instead, close to Cyber Towers and HITEC City metro station."],
                    [k("Either way:"), " book ahead, bring your laptop set up, and come with the question you could not settle online."],
                ],
            },
            { k: "h3", t: "Stay in Hyderabad or Move to Bengaluru?" },
            {
                k: "p",
                r: ["On Indeed's figures, staying wins. In fact, the Hyderabad data scientist average of ₹13,80,290 sits above Bengaluru's ₹12,38,786, a gap of roughly ₹1.4 lakh a year in Hyderabad's favour."],
            },
            {
                k: "p",
                r: ["Xpheno's count of greenfield GCCs also points the same way, with Hyderabad at about 40% against Bengaluru's 33%. So relocating makes sense only for a specific team you cannot find here."],
            },
            { k: "h3", t: "Two Learner Paths" },
            {
                k: "p",
                r: ["Read these stories as illustrations."],
            },
            {
                k: "p",
                r: [k("A pharmacovigilance associate in Madhapur:"), " she reviews case reports by day and joins weeknight classes. Later, she plans a capstone that sorts adverse-event text by seriousness using the NLP modules."],
            },
            {
                k: "p",
                r: [k("A reconciliation analyst in Gachibowli:"), " his team works UK hours, so he takes the weekend batch and picks the BFSI elective. Then he builds a model that flags mismatched transactions before month-end close."],
            },
            { k: "h3", t: "How the Ten Modules Build on Each Other" },
            {
                k: "ul",
                items: [
                    [k("Start:"), " orientation and Python first, then the learning theory behind language models."],
                    [k("Next:"), " hands-on generative AI, and then agent building."],
                    [k("Middle:"), " statistics and machine learning, then text-focused advanced ML."],
                    [k("Finish:"), " analytics and BI tools, databases, and finally big data with Spark."],
                ],
            },
            { k: "h3", t: "Telangana's GCC Pipeline at a Glance" },
            {
                k: "p",
                r: ["Several separate sources describe the same expansion from different angles. Read together, though, they show a steady pipeline rather than a one-off spike:"],
            },
            {
                k: "table",
                caption: "Hyderabad GCC indicators from the sources on this page. Market data only, not Learnbay outcomes.",
                head: ["Indicator", "Figure", "Source"],
                rows: [
                    ["GCCs in Hyderabad, March 2026", "515", [src("People Matters on FICCI-Anarock, Sep 2026", GCC)]],
                    ["More GCCs expected within a year", "50-70", [src("People Matters on FICCI-Anarock, Sep 2026", GCC)]],
                    ["New GCCs in the past year, per the state IT minister", "75", [src("People Matters, Aug 2026", OCTAVE)]],
                    ["Share of India's greenfield GCCs over three years", "About 40%", [src("Analytics India Magazine on Xpheno, Oct 2025", XPHENO)]],
                    ["Pharma share of GCC leasing, 2024", "30%", [src("JLL, Nov 2025", JLL)]],
                    ["Tredence headcount target for Telangana by 2027", "2,200+", [src("Deccan Chronicle, Feb 2026", TREDENCE)]],
                ],
            },
            { k: "h3", t: "What Life Sciences Data Work Looks Like Day to Day" },
            {
                k: "p",
                r: ["Pharma centres are the city's signature employer, so it helps to know the data they handle. Most of it falls into four families:"],
            },
            {
                k: "ul",
                items: [
                    [k("Trial operations data:"), " site enrolment, visit schedules and dropout patterns, so forecasting and survival-style questions fit well."],
                    [k("Safety reports:"), " unstructured adverse event narratives, which need NLP before anyone can sort, tag and route them."],
                    [k("Commercial data:"), " prescriptions, territories and campaign response, usually analysed first with regression and then with dashboards."],
                    [k("Supply data:"), " batches, shelf life and distribution, where anomaly detection and SQL do most of the work."],
                ],
            },
            {
                k: "p",
                r: ["You do not need a pharmacy degree to work with these. But you do need patience with documentation, because regulated teams record every change."],
            },
            { k: "h3", t: "Portfolio Projects Hyderabad Recruiters Recognise" },
            {
                k: "p",
                r: ["Projects land better once the recruiter instantly sees the industry link. So here are strong choices for this city, built on public data:"],
            },
            {
                k: "ul",
                items: [
                    ["A dashboard of public clinical trial registrations by phase, sponsor and therapy area."],
                    ["A classifier that flags likely loan defaults, together with a one-page note on its main drivers."],
                    ["A retrieval assistant that answers questions over public drug labels and also cites the passage it used."],
                    ["A demand forecast for a consumer product line, then compared against a simple seasonal baseline."],
                ],
            },
            {
                k: "p",
                r: ["For each, write a short README: the question, the data, what you found, and what you would try next."],
            },
            { k: "h3", t: "Pitfalls to Sidestep as a Hyderabad Learner" },
            {
                k: "ul",
                items: [
                    [k("Choosing a batch that clashes with client calls:"), " check your next quarter's shift plan first, then commit."],
                    [k("Treating GenAI as the whole course:"), " pharma and banking interviews still lean hard on statistics and SQL."],
                    [k("Underselling domain years:"), " five years in pharmacovigilance or reconciliation is an asset, so lead with it."],
                    [k("Waiting until the end to job hunt:"), " start reading job ads around the middle of the course so your projects aim at real roles."],
                    [k("Visiting the wrong address:"), " counselling is at KPHB but project sessions are at HITEC City, so confirm before travelling."],
                ],
            },
            { k: "h3", t: "What to Ask at the KPHB Counselling Centre" },
            {
                k: "ul",
                items: [
                    ["Given my background, would the healthcare, BFSI or another elective serve me better?"],
                    ["If my shift changes mid-course, how do I move between weeknight and weekend batches?"],
                    ["Which preparation would help most before the Python module starts?"],
                    ["How do HITEC City lab sessions get booked, and how often can I use them?"],
                    ["What paperwork does the zero-interest loan need, and how long does approval take?"],
                ],
            },
            {
                k: "p",
                r: ["KPHB stays open until 9:00 PM, so an after-work visit is usually possible. Still, book the slot first."],
            },
            { k: "h3", t: "Where Hyderabad's Data Jobs Cluster" },
            {
                k: "p",
                r: ["The sources on this page place most new data employers on the western side. For example, JLL puts pharma capability centres mainly in HITEC City and Gachibowli, and Octave also chose HITEC City for its new centre."],
            },
            {
                k: "p",
                r: ["Similarly, Tredence picked Nanakramguda, and JLL's own business-services centre sits in the Financial District. So if you live in the east or south, factor that commute into any job decision, not only into lab visits."],
            },
            { k: "h3", t: "Making Sense of Hyderabad's Salary Numbers" },
            {
                k: "p",
                r: ["The Hyderabad figures on this page come from 27 salaries reported to Indeed. That is enough for a direction, but not for a forecast of your own offer."],
            },
            {
                k: "ul",
                items: [
                    [k("Odd ordering is a warning:"), " the senior average sits below the plain data scientist average here, so titles and samples are clearly mixed."],
                    [k("Employer averages are advertised pay:"), " the Incedo and PepsiCo figures come from job postings, yet final offers can differ."],
                    [k("Freshers start lower:"), " the junior average of ₹2,51,150 is the more honest starting point for someone new to data."],
                    [k("Domain moves the number:"), " a pharma or banking specialist with data skills is priced differently from a generalist."],
                ],
            },
            {
                k: "p",
                r: ["Keep market data and Learnbay's own reported figures apart. After all, the 129%* average hike on this page is a self-reported alumni number with its own disclaimer, not a market rate."],
            },
            { k: "h3", t: "Studying from Kukatpally, Gachibowli or Secunderabad" },
            {
                k: "p",
                r: ["Where you live shapes how you use the two centres. For instance, learners near KPHB can drop into the counselling centre on the way home, since it stays open until 9:00 PM."],
            },
            {
                k: "p",
                r: ["Learners in Gachibowli, Madhapur or Kondapur are closest to the HITEC City lab, so short capstone sessions are realistic between work commitments."],
            },
            {
                k: "p",
                r: ["From Secunderabad, Uppal or LB Nagar, though, both addresses are a longer ride. If that is you, keep everything online and plan one or two lab visits around major project reviews."],
            },
            {
                k: "p",
                r: ["Whichever side of the city you are on, the weeknight and weekend classes are identical, so location never limits what you learn."],
            },
            { k: "h3", t: "Getting Your First Fortnight Right in Hyderabad" },
            {
                k: "ul",
                items: [
                    [k("Block the calendar:"), " mark your class evenings or weekend mornings as busy before client calls claim them."],
                    [k("Tell your manager early:"), " a heads-up about your study slots avoids clashes during release or audit weeks."],
                    [k("Set up once, properly:"), " install Python and the course tools on the laptop you will actually carry to HITEC City."],
                    [k("Find your group:"), " meet your project group in the first weeks, because shared deadlines keep everyone moving."],
                    [k("Start a learning log:"), " write one line per class on what you learned; later, it becomes interview material."],
                ],
            },
            {
                k: "p",
                r: ["Small habits in the first two weeks decide whether the following months feel steady or rushed."],
            },
            { k: "h3", t: "Joining from Across Hyderabad, and Getting to HITEC City" },
            {
                k: "p",
                r: [
                    "Because classes are live online, learners join from every side of the city: Gachibowli, Madhapur and Kondapur in the west, Secunderabad, Tarnaka and Uppal in the east, Dilsukhnagar and Malakpet to the south.",
                ],
            },
            {
                k: "p",
                r: [
                    "The HITEC City lab sits in HUDA Techno Enclave, near Cyber Towers and the HITEC City station on the metro Blue Line. Counselling visits go to KPHB instead, which suits learners in Kukatpally, Miyapur and Nizampet.",
                ],
            },
            { k: "h3", t: "Fintech Centres in Hyderabad: What the Data Work Looks Like" },
            {
                k: "p",
                r: [
                    "Banking work here is no longer only back-office support. For example, UBS and Vanguard both set up Hyderabad capability centres within six months, according to a report from April 2026 (",
                    src("Analytics India Magazine, Apr 2026", FINTECH),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The same report follows InvoiceCloud, a US bill payment platform. Its Hyderabad team grew past 200 people in 14 months, and it now works on predictive analytics, fraud and failed payment detection, and AI-driven reconciliation.",
                ],
            },
            {
                k: "p",
                r: [
                    "That list reads almost like a syllabus. Fraud detection is a classification problem, so it draws on the machine learning module. Reconciliation, in turn, needs clean SQL joins and a clear audit trail.",
                ],
            },
            {
                k: "p",
                r: [
                    "So if you already work in a bank's operations team, the BFSI elective is the natural fit. Your capstone can then mirror the work these centres describe, built on public or synthetic data.",
                ],
            },
            { k: "h3", t: "Amazon's Largest Building, and Why Review Data Matters" },
            {
                k: "p",
                r: [
                    "Amazon's Hyderabad campus, on 9.7 acres, is its single largest building globally and was built for 15,000 employees (",
                    src("Amazon India, Aug 2019", AMAZON),
                    "). That figure is the design capacity, though, not a current headcount.",
                ],
            },
            {
                k: "p",
                r: [
                    "Still, it explains why e-commerce data skills are worth having here. Customer reviews are messy text, so turning them into a product signal needs cleaning, sentiment scoring and a clear chart.",
                ],
            },
            {
                k: "p",
                r: [
                    "That is also why the Amazon Customer Review Analysis project sits high on this page. It uses the same steps an online retailer uses: first collect the text, then score it, and finally show which products win or slip.",
                ],
            },
            { k: "h3", t: "From Genome Valley to a Dashboard: One Data Path" },
            {
                k: "p",
                r: [
                    "Genome Valley's makers, such as Dr. Reddy's, Bharat Biotech and Biological E, run research and production at scale (",
                    src("JLL, Nov 2025", JLL),
                    "). Meanwhile, the capability centres in HITEC City and Gachibowli handle the analysis around that work.",
                ],
            },
            {
                k: "p",
                r: [
                    "In practice, a data path in this sector moves through a few stages. First, records arrive from sites, labs or plants. Next, someone checks them for gaps and errors, because a regulated team cannot use them otherwise.",
                ],
            },
            {
                k: "p",
                r: [
                    "After that, statistics tells you whether a change is real or noise. Finally, a Power BI or Tableau view puts the answer in front of the people who decide. Each stage maps to a module you take in the program.",
                ],
            },
            {
                k: "p",
                r: [
                    "That is why the Samsung Health Monitor App project leads on this page. It also trains the habits health data demands: careful cleaning, honest metrics and results a reviewer can trace back.",
                ],
            },
            { k: "h3", t: "HR and Project Data in the Financial District" },
            {
                k: "p",
                r: [
                    "Business-services hubs also need analysts, not only coders. JLL's Financial District centre, for example, lists finance, HR, project management and analytics among its services (",
                    src("Deccan Chronicle, Aug 2026", DC_JLL),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "HR data answers plain questions: who might leave, which teams are stretched, and where hiring lags. So the IBM HR Analytics project is a good rehearsal, since it asks you to model employee performance with regression.",
                ],
            },
            {
                k: "p",
                r: [
                    "If you work in HR or project delivery today, pair that project with the HR or project management elective. Then your portfolio speaks the language of the teams you already know.",
                ],
            },
            {
                k: "note",
                r: [k("Please note:"), " employers, pay and sector figures in this section come from the linked sources and describe the market, not Learnbay placements or outcomes."],
            },
        ],
    },
    modes: {
        h3: "How Hyderabad Batches Learn: Online Classes, Optional Lab",
        intro: "Each batch works through one syllabus with one mentor pool. Shift workers usually pick weekends; nine-to-five staff often prefer weeknights.",
        weekday: ["Four live evenings, roughly 10 hours a week", "1:1 doubt sessions with your mentor", "Missed weeks at work? Switch to a later batch within your 3-year Flexi Pass"],
        weekend: ["Two live mornings, roughly 8 hours a week", "Domain projects with a dedicated project mentor", "Startup briefs through AI Co-Lab, or your own idea"],
        third: ["Online theory, with capstones and interview prep in the HITEC City classroom", "Counselling happens at our KPHB centre in Kukatpally"],
    },
    join: {
        h2: "How to Enrol from Hyderabad",
        steps: [
            [k("Sit in on a class:"), " book a demo, then discuss fees, EMI and batch timings with a counsellor on the phone or at our KPHB centre."],
            [k("Measure your starting point:"), " a ten-minute online test maps your skills against data roles."],
            [k("Career counselling:"), " we look at your background, recommend a domain elective and decide any scholarship, which can reach 25%."],
            [k("Lock in a batch:"), " weeknights or weekends; settle the ₹1,20,000 + GST fee at once, or choose no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "Weeknight sessions run Monday through Thursday, starting 8:00 PM IST and ending 10:30 PM. Weekend sessions: 8:00 AM to noon IST on Saturdays and Sundays. Budget extra hours for projects.",
    },
    why: {
        h2: "Why Choose Learnbay's Data Science Training in Hyderabad?",
        intro: [
            [
                "A certificate gets you shortlisted; projects get you hired. That is why the ",
                k("data science training in Hyderabad"),
                " pairs every module with practical work and runs 8 to 15 live industry projects plus 2 to 3 capstones.",
            ],
            [
                "Projects are done in groups, and each group has a project mentor. If the mentor's style does not work for you, say so and the team will reassign you.",
            ],
            ["More than 300 Learnbay data science alumni now hold leadership and management roles in data."],
        ],
        cards: [
            { icon: "file", title: "Industry-set projects", body: "Live projects and capstones framed in your chosen domain." },
            { icon: "layers", title: "A syllabus that moves", body: "Revised as tools change, from Pandas and SQL to RAG and agents." },
            { icon: "users", title: "Live experts, 1:1 help", body: "Interactive classes and personal doubt-clearing sessions." },
            { icon: "infinity", title: "Three years of access", body: "The Flexi Pass keeps classes and material open for three years." },
            { icon: "briefcase", title: "Career Services", body: "Mock rounds, resume and LinkedIn work, and interview calls." },
            { icon: "award", title: "IBM and capstone", body: "Two certificates that recruiters can verify, so your work speaks for itself." },
        ],
        whoH3: "Who Joins Data Science Batches in Hyderabad?",
        who: [
            { icon: "cpu", title: "Engineers in Cyberabad", body: "Developers, testers and support staff who want analytics and ML work." },
            { icon: "briefcase", title: "Pharma, BFSI and ops staff", body: "Analysts and specialists turning domain knowledge into data skills." },
            { icon: "brain", title: "Career switchers", body: "Teachers, graduates and non-tech staff; coding starts from the basics." },
        ],
        whoMore: [
            "Prefer to focus on models and ML engineering? Try the ",
            link("Machine Learning Course in Hyderabad", ML_HYD),
            ". Want GenAI apps and agents as the main event? See the ",
            link("AI Course in Hyderabad", AI_HYD),
            ".",
        ],
        fitH3: "Will This Program Suit You?",
        fit: {
            yes: ["You want to move into data, from any field", "You can find 8-10 hours each week", "You like working through real cases", "You want work samples, not only a certificate"],
            no: ["You are looking for a guaranteed job", "You only want to watch recordings", "You cannot keep up with group project work"],
        },
        vsH3: "How Learnbay Compares with a Typical Data Science Course",
    },
    domain: {
        h2: "Domain Electives: Hyderabad's Pharma, BFSI and More",
        intro: [
            "A model only helps if it fits the business. Learners in Learnbay's ",
            k("data science courses in Hyderabad"),
            " choose an elective, and a mentor helps match it to their industry, whether life sciences, banking or manufacturing.",
        ],
    },
    cert: {
        h2: "IBM and Capstone Certificates for Hyderabad Learners",
        lead: "Reach 70% across course tasks and projects, and you qualify for career support and both certificates:",
    },
    syllabus: {
        h2: "Hyderabad Data Science Syllabus, Updated for 2027",
        intro: "The syllabus is revised as the field moves. Today it spans ten modules: Python, GenAI foundations, generative and agentic AI, statistics and machine learning, advanced ML, analytics with Excel, Power BI and Tableau, databases, and big data with Spark.",
        bodies: [
            "Orientation with your mentors: the data roles inside Hyderabad's GCCs, tool setup and how group projects run.",
            "Python basics through OOP and regex, plus NumPy, Pandas, Matplotlib and Seaborn for analysis.",
            "The machine learning, deep learning and NLP ideas, BERT included, that large language models are built on.",
            "LLMs at work: Hugging Face models, prompt engineering, RAG and fine-tuning, GANs, diffusion, then Azure OpenAI.",
            "Autonomous agents on AutoGen, CrewAI and LangGraph, MCP and A2A protocols, low-code agents, ethics and AWS Bedrock.",
            "Statistics for regulated work: sampling, hypothesis testing, EDA, supervised and unsupervised models, SVMs and forecasting.",
            "Language data such as clinical notes or audit reports: preprocessing, embeddings, BERT, seq2seq, topic models and metrics.",
            "Analytics essentials, then DAX-driven Power BI reports and Tableau dashboards for monthly business reviews.",
            "Analytical SQL and MongoDB: the two ways enterprise systems in pharma and banking usually store their records.",
            "The Hadoop ecosystem and Spark for distributed processing, at the data volumes large capability centres handle.",
        ],
    },
    genai: {
        h2: "Generative AI for Data Scientists",
        body: [
            [
                "LLMs now sit in every data scientist's toolkit. In the GenAI module you write prompts, build retrieval over documents with LangChain, and learn when fine-tuning beats a better prompt.",
            ],
            [
                "Then agents: AutoGen, CrewAI and LangGraph workflows that call tools through MCP and run on AWS Bedrock. Curious where this leads? Read ",
                link("whether AI will replace data scientists", "/blogs/will-ai-replace-data-scientists"),
                ".",
            ],
        ],
    },
    tools: { h2: "The Hyderabad Data Science Tool Stack", lead: "tools in use across the modules, including Pandas, scikit-learn, Power BI, Tableau, MongoDB, Spark and LangGraph." },
    placement: {
        h2: "Career Services for Hyderabad Data Science Learners",
        lead: ["Career Services run alongside the course and stay open for the length of your Flexi Pass. They include:"],
        bullets: [
            "1:1 mock interviews with feedback after each",
            "Resume making and LinkedIn profile work",
            "Interview calls through 350+ hiring partners",
            "Portfolio review of your domain projects",
        ],
        jobsH2: "Data Roles Hiring in Hyderabad",
        jobsLead: ["Positions Hyderabad learners go after on finishing:"],
        market: [
            {
                k: "p",
                r: [
                    "Life sciences is the city's distinctive employer. JLL counts GCCs from 9 of the 18 largest global pharma, biotech and medical device makers here, mostly in HITEC City and Gachibowli (",
                    src("JLL, Nov 2025", JLL),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Analytics firms are arriving too. SplashBI, a data intelligence platform, opened a 275-seat Hyderabad centre in November 2026 with domain analytics and AI development teams, backed by $100 million+ over five to seven years (",
                    src("YourStory, Nov 2026", SPLASHBI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "These are company and market facts, not Learnbay placements. To see which industries suit data work, read ",
                    link("the strongest domains for data science and AI", "/blogs/best-domains-for-data-science-and-ai"),
                    ".",
                ],
            },
        ],
        salaryH3: "What Data Scientists Earn in Hyderabad",
        salaryLead: [
            "Data scientists in Hyderabad report an average of ₹13,80,290 a year across 27 salaries (",
            src("Indeed, updated Oct 2026", INDEED),
            "). For national ranges by role, see the table:",
        ],
        salaryNote: ["Freshers usually start below the average. These are market figures, not Learnbay results; your offer depends on skills, domain and employer."],
    },
    projects: {
        h2: "Real-Time Data Science Projects in the Program",
        intro: "You complete 8 to 15 live industry projects and 2 to 3 capstones, chosen to match your domain. Every project begins with a business question and ends in a result you can defend.",
        // Hyderabad hires most for life sciences and GCC work: health data first, then Amazon's review analytics (Amazon's
        // largest building is here), then HR analytics for the business-services hubs
        pick: [0, 2, 1],
        demand: {
            h3: "Data Science Projects Hyderabad Employers Hire For",
            lead: [
                "Pharma and capability centres set the tone here, so their projects come first. Each row pairs a local industry with employers named in sources we read, then with a project, module or elective you take in the program.",
            ],
            caption: "Hyderabad industries, the employers named in our sources, and the matching program work. Employer names are market facts, not Learnbay placements.",
            head: ["Local industry", "Who hires in Hyderabad (sourced)", "What you build in the program"],
            rows: [
                [
                    "Pharma and life sciences: Genome Valley, HITEC City, Gachibowli",
                    [
                        "Novartis (in HITEC City since 2018), Sanofi, GSK, Eli Lilly and Amgen capability centres; Dr. Reddy's, Bharat Biotech and Biological E in Genome Valley (",
                        src("JLL, Nov 2025", JLL),
                        ")",
                    ],
                    "Samsung Health Monitor App project, the healthcare elective and the statistics module's hypothesis testing",
                ],
                [
                    "Clinical research services",
                    ["Syneos Health, whose 137,000 sq ft centre covers clinical development, medical affairs, technology and AI (", src("Analytics India Magazine, Sep 2026", SYNEOS), ")"],
                    "Advanced ML module: NLP, embeddings and BERT on report text, with the healthcare elective",
                ],
                [
                    "BFSI and fintech GCCs",
                    [
                        "UBS and Vanguard, new GCCs; InvoiceCloud, whose 200+ person team works on predictive analytics, fraud detection and AI-driven reconciliation (",
                        src("Analytics India Magazine, Apr 2026", FINTECH),
                        ")",
                    ],
                    "BFSI elective with the statistics and machine learning module: classification, ensembles and risk scoring",
                ],
                [
                    "E-commerce",
                    ["Amazon, whose Hyderabad campus is its single largest building globally, built for 15,000 employees (", src("Amazon India, Aug 2019", AMAZON), ")"],
                    "Amazon Customer Review Analysis project, plus Power BI and Tableau dashboards",
                ],
                [
                    "Business services: finance, HR, project management",
                    ["JLL Business Services in the Financial District, scaling to about 1,600 staff across finance, HR, project management and analytics (", src("Deccan Chronicle, Aug 2026", DC_JLL), ")"],
                    "IBM HR Analytics project, the HR and project management electives, and SQL reporting",
                ],
                [
                    "Consumer goods",
                    ["Mars, whose centre set up with Genpact runs AI, data and analytics teams, starting with 400+ staff (", src("Deccan Chronicle, Nov 2026", MARS), ")"],
                    "Supply chain elective with time series forecasting from the statistics module",
                ],
            ],
            source: [
                k("Sources, read 10 Dec 2026: "),
                src("JLL, Nov 2025", JLL),
                "; ",
                src("Analytics India Magazine, Sep 2026", SYNEOS),
                "; ",
                src("Analytics India Magazine, Apr 2026", FINTECH),
                "; ",
                src("Amazon India, Aug 2019", AMAZON),
                "; ",
                src("Deccan Chronicle, Aug 2026", DC_JLL),
                "; ",
                src("Deccan Chronicle, Nov 2026", MARS),
                ". These describe employers and the market, so they are not Learnbay placements or outcomes.",
            ],
        },
    },
    centre: {
        h2: "Data Science Institute in Hyderabad: Labs in HITEC City, Counselling in KPHB",
        body: [
            ["Learnbay keeps two addresses here. Classroom project work take place at the ", k("HITEC City lab"), " in HUDA Techno Enclave, close to Cyber Towers."],
            ["Counselling is at our ", k("KPHB centre"), `: ${KPHB.address.replace(", Telangana", "")}. It is open until 9:00 PM; please book ahead.`],
            ["The lab is optional. Lessons, reviews and mock interviews all run online, so a learner in Uppal or Kompally follows the same course as one in Madhapur."],
        ],
    },
    guidesIntro: "Shortlisting institutes or mapping a move into data? These Learnbay guides cover choosing a course, data careers and the tools hiring managers expect.",
    faq: [
        {
            q: "What are the data science course fees in Hyderabad?",
            a: "Fees are ₹1,20,000 + 18% GST, via no-cost EMI over 6, 9 or 12 months or a zero-interest loan on Aadhaar, PAN and recent salary slips. Scholarships reach 25%. Learnbay's data science and AI range: ₹1,20,000 to ₹1,59,000.",
        },
        {
            q: "Where are Learnbay's data science centres in Hyderabad?",
            a: "Project labs run at HITEC City (C9WH+W92, HUDA Techno Enclave, 500081), near Cyber Towers. Counselling is at the KPHB centre, Level 3, NSL Centrum Mall, opposite Forum Mall, Kukatpally. Book either visit in advance.",
        },
        {
            q: "Is there an offline data science course in Hyderabad?",
            a: "There is a hybrid one. Theory classes run live online, and you can take capstone projects and interview preparation to the HITEC City classroom with mentors.",
        },
        {
            q: "How much does a data scientist earn in Hyderabad?",
            a: "Indeed puts the Hyderabad average at ₹13,80,290 a year, from 27 reported salaries (updated October 2026). Entry roles pay less and senior roles more. This is a market number, not a Learnbay outcome.",
        },
        {
            q: "Which industries hire data scientists in Hyderabad?",
            a: "Pharma and life sciences stand out: JLL (November 2025) counts capability centres of 9 of the 18 largest pharma, biotech and medtech companies in the city. BFSI centres hire for modelling and risk work, and SplashBI opened an analytics team in 2026.",
        },
        {
            q: "Will Hyderabad add more data jobs in 2027?",
            a: "A FICCI-Anarock report expects 50-70 more GCCs within a year, with analytics, BFSI and life sciences among the sectors (People Matters, September 2026). New centres usually need analysts and data scientists early.",
        },
        {
            q: "Can I join the data science course from Secunderabad or outside Hyderabad?",
            a: "Yes. Every class is live online, so learners in Secunderabad, LB Nagar or even Warangal join the same batches. The HITEC City lab and KPHB centre are there only if you want to visit.",
        },
        {
            q: "Which data science projects fit Hyderabad's pharma employers?",
            a: "Pharma and life sciences lead here, from Novartis in HITEC City to Dr. Reddy's in Genome Valley. So pair the Samsung Health Monitor App project with the healthcare elective and the statistics module's hypothesis testing. For clinical research work, add NLP, embeddings and BERT on report text.",
        },
    ],
    faqLabel: "Data Science Course in Hyderabad",
    faqSub: "For Hyderabad learners: fees, the HITEC City lab and KPHB centre, hybrid study, pay and hiring sectors",
    courseDescription: "Data science course for Hyderabad learners, taught live online over 9 months: Python, statistics, machine learning, Power BI, Tableau, SQL, Spark and generative AI. Includes domain electives, 8 to 15 industry projects, optional HITEC City lab sessions, an IBM course completion certificate, a capstone project certificate and placement assistance.",
    closing: {
        title: "Unsure where you stand? Try the 10-minute skill-gap test.",
        body: "Compare your current skills with the data roles open in Hyderabad. Rather speak to someone? Message us on WhatsApp, call, or drop in at KPHB.",
        related: [
            "Comparing institutes? Read ",
            link("how Hyderabad's data science courses stack up", DS_BLOG_HYD),
            ", or check the ",
            link("data science FAQ for all of India", `${DS_HUB}#faq`),
            ".",
        ],
    },
    areasLede: "From Gachibowli to Secunderabad, Hyderabad learners take the data science classes online and book HITEC City lab time when they want it.",
    sources: [
        `${TREDENCE} | Tredence Nanakramguda centre, 20,000 sq ft; 400+ staff, 2,200+ by 2027, ~700 roles in 2026 (Deccan Chronicle, 17 Feb 2026) | read 9 Dec 2026`,
        `${OCTAVE} | Octave Intelligence HITEC City GCC, 2 lakh sq ft, 2,000 engineers planned, AI and data; 75 new GCCs in a year (People Matters, 27 Aug 2026) | read 9 Dec 2026`,
        `${MARS} | Mars GCC with Genpact: 60,000 sq ft, 400+ staff, 1,000 associates planned; data and analytics (Deccan Chronicle, 12 Nov 2026) | read 9 Dec 2026`,
        `${METRO} | Hyderabad Metro lines: Red Miyapur-LB Nagar, Blue Nagole-Raidurg, Green JBS-MGBS; Ameerpet Red/Blue (Wikipedia) | read 9 Dec 2026`,
        `${GCC} | FICCI-Anarock: 515 GCCs (March 2026), 3 lakh+ employed, ~20% of India's GCCs, 50-70 more within a year incl. analytics, BFSI, life sciences (People Matters, 14 Sep 2026) | read 9 Dec 2026`,
        `${XPHENO} | Xpheno: Hyderabad ~40% of new greenfield GCCs over three years vs Bengaluru 33%; BFSI, healthcare, manufacturing fastest; BFSI GCCs on quantitative modelling and risk (Analytics India Magazine, 21 Oct 2025, updated 13 Nov 2025) | read 9 Dec 2026`,
        `${JLL} | Genome Valley 300 acres, 200+ firms; ~15,000 life sciences experts; J&J, Merck Life Science, Sanofi, GSK, BMS, Eli Lilly, Amgen, Bayer, Sandoz; GCCs of 9 of the top 18 pharma, biotech and medtech firms; pharma 30% of GCC leasing in 2024; HITEC City and Gachibowli; AI-powered clinical trials (JLL, 21 Nov 2025) | read 9 Dec 2026`,
        `${SPLASHBI} | SplashBI, enterprise data intelligence platform: 20,000 sq ft, 275 seats, $100 mn+ over 5-7 years; platform engineering, AI development, domain analytics, customer delivery (YourStory, 9 Nov 2026) | read 9 Dec 2026`,
        `${INDEED} | Data scientist, Hyderabad: ₹13,80,290 a year average, 27 salaries, updated 27 Oct 2026; top-paying companies (Incedo, PepsiCo, Ivy, Oracle, Verizon, Microsoft); pay by title; city comparison (Indeed India) | read 9 Dec 2026`,
        `${SYNEOS} | Syneos Health centre: 137,000 sq ft, 700+ staff, largest in Asia; clinical development, commercialisation, technology, AI (Analytics India Magazine, 24 Sep 2026) | read 9 Dec 2026`,
        `${DC_JLL} | JLL Business Services centre, Financial District: 1.2 lakh sq ft, ~1,600 staff in two years, finance, HR, lease admin, analytics, AI-enabled workflows; minister: ~150 GCCs and ~1.5 lakh jobs in 20 months (Deccan Chronicle, 6 Aug 2026) | read 9 Dec 2026`,
        `${QUESS} | Quess Q2 FY27: Hyderabad GCC tech hiring demand down ~10% (CXOToday, 5 Nov 2026) | read 9 Dec 2026`,
        "https://en.wikipedia.org/wiki/HITEC_City_metro_station | HITEC City metro station: Blue Line, near Cyber Towers (as read for the AI Hyderabad page) | 9 Dec 2026",
        `${JLL} | Re-read for the projects-in-demand table: Novartis in HITEC City since 2018; Dr. Reddy's, Biological E, Bharat Biotech, Hetero in Genome Valley (JLL, 21 Nov 2025) | read 10 Dec 2026`,
        `${SYNEOS} | Re-read: clinical development, commercialisation, medical affairs, technology, AI; 700+ staff (Analytics India Magazine, 24 Sep 2026) | read 10 Dec 2026`,
        `${FINTECH} | UBS and Vanguard Hyderabad GCCs; InvoiceCloud 200+ India team on predictive analytics, fraud and failed payment detection, AI-driven reconciliation (Analytics India Magazine, 2 Apr 2026) | read 10 Dec 2026`,
        `${AMAZON} | Amazon Hyderabad campus: 9.7 acres, 15,000 employees, single largest building globally (Amazon India, 23 Aug 2019, updated 22 May 2020) | read 10 Dec 2026`,
        `${DC_JLL} | Re-read: JLL Business Services, Financial District: finance, HR, project management, lease administration, analytics; ~1,600 staff in two years (Deccan Chronicle, 6 Aug 2026) | read 10 Dec 2026`,
        `${MARS} | Re-read: Mars GCC with Genpact: AI, software and cloud engineering, automation, data and analytics; 400+ Genpact staff (Deccan Chronicle, 12 Nov 2026) | read 10 Dec 2026`,
    ],
};
export const applyHyderabadDs = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
