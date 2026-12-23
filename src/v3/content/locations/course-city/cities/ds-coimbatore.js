import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Coimbatore: the live URL /datascience/india/data-science-course-training-in-coimbatore. URL and
 * indexing stay as they are. Sells the Data Science and GenAI Program (course-ds.ts). No Learnbay centre in Coimbatore:
 * live online only (centre null); nearest labs are Chennai (Nungambakkam) and Bengaluru.
 *
 * Keywords (Keyword Owners sheet, 720/month): data science course in coimbatore, data science courses in coimbatore,
 * data science training in coimbatore, data science institute in coimbatore, data science course fees in coimbatore.
 * No AI or FDE page exists in Coimbatore (links.ts), so there is no same-city link to add.
 *
 * Live page claims (data/datascience__india__data-science-course-training-in-coimbatore.json, read 9 Dec 2026):
 * CARRIED
 * - IBM collaboration and IBM certificate: kit certificates (IBM course completion, capstone). Client, 10 Dec 2026: IIT
 *   Patna is not named on data science pages, so no line ties this program to it.
 * - 1:1 doubt sessions: modes (weekday card), why cards.
 * - "Job-ready with interview support", Career Service Pro (70% score in tasks), six 1:1 mock interviews, resume
 *   building, LinkedIn profile review: placement lead and bullets, why cards.
 * - "Designed for professionals", IT and non-IT graduates can join: who cards and a local FAQ.
 * - 12+ / 10-12+ real-time projects, capstones in your chosen domain, choose your own capstone: written as the course
 *   fact "8 to 15 live industry projects and 2 to 3 capstones" (the count depends on the elective); BYOP is in the kit.
 * - Six domain electives (BFSI, healthcare, marketing, supply chain, manufacturing; live brochure list kept by the kit).
 * - 350+ MNCs and startups (hiring partners): kit stats and placement bullets.
 * - 1000+ alumni working right after the course; 300+ in data science leadership or manager roles after the managers
 *   program: placement lead (attributed to that program, as the live page does).
 * - Weekday or weekend batches, recordings when you miss a class, mentors reachable between classes (Learnbay app):
 *   modes and centre section.
 * - ₹1,20,000 + 18% GST, no-cost EMI within 12 months, up to 25% scholarship: kit fee block, answer, join, FAQ.
 * - GenAI-rich syllabus, Python, SQL, Power BI, Tableau, ML, NLP, deep learning, AWS and Azure: kit modules and tools.
 * - Project cards (Samsung, IBM HR, Amazon, BMW): kept by the kit from the live data (DS_COURSE.projects is null).
 * - Stories band (9K+ transitions, 175%), reviews, support block, phone: kept by the kit from the live data.
 * LEFT OUT
 * - "Classroom and online", "online or offline sessions", "hybrid learning facility": Learnbay has no Coimbatore
 *   centre; the page says so and points to the Chennai and Bengaluru labs.
 * - "28+ real-time projects" (meta) and "12+ live projects": replaced by the program's 8 to 15 projects and 2 to 3
 *   capstones; 28+ conflicts with the page's own body copy. Flagged for the client.
 * - "Two IBM course certificates and one IBM project certificate", "IBM & MS certificates", "3 to 4 certifications":
 *   this program's certificates are IBM course completion and capstone (course-ds.ts); no Microsoft.
 * - Duration "9-13 months": 13 months is the master's program; this program is 9 months.
 * - "Six 1:1 mock interviews with any of the 450+ MNCs": the 450+ figure conflicts with 350+ hiring partners; the six
 *   mock interviews are kept without it.
 * - "100% job assist" (meta): no course can guarantee a job (placement stats note).
 * - Early-bird 15-20% discount, group discount, interest-free loans, refund, job assistance terms (1 year vs "three
 *   years"), mentor change, 24/7 support FAQs: shared questions, answered on the DS India hub linked from the FAQ.
 * - "At least six months of work experience": conflicts with the program's eligibility (graduates and working
 *   professionals); eligibility is a shared hub question. Flagged for the client.
 * - "Best" in the title and H1: "best" belongs to the comparison blogs.
 */
// Sources, each read on 9 Dec 2026
// EY India press release, 30 Sep 2026 (EY-CII "Leapfrog 2032"): Coimbatore has "more than 75 GCCs today", could reach
// "nearly 200 GCCs by 2032"; technology workforce "exceeding 300,000 professionals"; 137 engineering colleges; "more than
// 30,000 STEM graduates annually"; Tamil Nadu's "dedicated payroll-linked GCC incentive framework"
const EY = "https://www.ey.com/en_in/newsroom/2026/09/coimbatore-could-host-nearly-200-gccs-by-2032-up-from-over-75-today";
// Wikipedia, Economy of Coimbatore: IT parks (TIDEL Park, ELCOT SEZ, KGISL SEZ, KCT Techpark) and firms in the city
// (Cognizant, Bosch, TCS, Infosys, Wipro, Zoho, UST among them)
const WIKI = "https://en.wikipedia.org/wiki/Economy_of_Coimbatore";
// Indeed India, live page on 9 Dec 2026: header "100 Data Scientist Job Vacancies in Coimbatore"; Bosch Group, Blue
// Yonder and ZF among employers listed
const INDEED = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Indeed India, live page on 9 Dec 2026: header "100 Data Analyst Job Vacancies in Coimbatore"; Infosys, Capgemini
// Engineering, ZF, KG Hospital, Gusti Leder GmbH, Paramount Assure, Boost Tech among employers; posts asked for Power BI or
// Tableau, SQL, Excel, Python, DAX, data validation
const INDEED_DA = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// (WIKI above, read again 9 Dec 2026): motor and pump industry "supplies over 40% of India's requirements"; Maruti Suzuki
// and Tata Motors "source up to 30% of their automotive components from Coimbatore"; Wipro at ELCOT SEZ; Bosch,
// Cognizant and NTT Data at KGISL SEZ
// Taggd, "Data Science Jobs in India 2026" (Nov 2025): the national salary bands in DS_COURSE.salary
const TAGGD = "https://taggd.in/blogs/data-science-jobs/";
// Second round, each read on 9 Dec 2026
// DT Next, updated 8 Jul 2026: Ford Business Solutions opened an 82,000 sq ft centre at SVB Tech Park, Coimbatore; room for
// "over 800 employees", "over 230 workstations on each floor"; aim is uninterrupted delivery of key business functions; FBS
// India has taken "end-to-end ownership" of several of Ford's global processes
const FORD = "https://www.dtnext.in/news/business/ford-business-solutions-expands-to-coimbatore-bolsters-global-operations";
// DT Next, updated 23 Sep 2026: Capgemini office at ELCOT IT Park, about 1.37 lakh sq ft, "more than 1,500 seats", 28th office
// in India and ninth in Tamil Nadu; hubs for product engineering, robotics and power electronics; serves financial services,
// engineering, cloud infrastructure, insights and data, and digital units
const CAPG = "https://www.dtnext.in/news/business/capgemini-expands-footprint-in-kovai";
// EY India insight, 28 Sep 2026: Coimbatore strengths named as engineering R&D, product engineering, industrial software and
// technology services; target industries industrial technology, automotive and mobility, energy and electrification,
// healthcare and MedTech, manufacturing technology; priorities include Grade A office capacity, international connectivity
// and urban mobility
const EY_GCC = "https://www.ey.com/en_in/insights/consulting/global-capability-centers/how-coimbatore-can-build-its-path-to-200-gccs-by-2032";
// Swarajya, 20 Feb 2024: Tamil Nadu budget (announced 19 Feb 2024) offers payroll subsidies for new GCC jobs paying above
// ₹1 lakh a month: 30% in year one, 20% in year two, 10% in year three
const TN_GCC = "https://swarajyamag.com/tamil-nadu/tamil-nadu-announces-a-pli-like-scheme-but-for-global-capability-centres";
// Projects-in-demand table, each read on 10 Dec 2026
// Indian Textile Magazine, Aug 2026: KPR Mill's expansion; "₹450 crore will be invested in ... existing facilities in Coimbatore"
const KPR = "https://www.indiantextilemagazine.in/kpr-mills-unveils-%E2%82%B91225-crore-expansion-drive-to-accelerate-textile-and-apparel-growth/";
// LMW official site (live): "a leading Textile Machinery Manufacturer in India"; corporate office Kamaraj Road, Coimbatore
const LMW = "https://www.lmwglobal.com/";
// Covai Post, Sep 2016: "Coimbatore-based CRI Pumps has stepped into complete wastewater solutions"
const CRI = "https://www.covaipost.com/coimbatore/cri-pumps-to-offer-complete-wastewater-solutions/";
// Great Place To Work India (live): Texmo Group, HQ Coimbatore, manufacturer of pumps and motors
const TEXMO = "https://www.greatplacetowork.in/great/company/texmo-group";
// Machinist, Nov 2025: "Pricol Limited, headquartered in Coimbatore, manufactures automotive instrument clusters, sensors..."
const PRICOL = "https://machinist.in/2025/11/pricol-to-invest-up-to-inr-6-billion-over-two-years-for-capacity-expansion-new-plants-and-product-lines/";
// Autocar Professional, Jun 2025: ZF Group opened its 19th manufacturing plant in India, in Coimbatore
const ZF = "https://www.autocarpro.in/news/zf-group-opens-manufacturing-plant-in-coimbatore-126820";
// Bosch Global Software Technologies press release, Jan 2023: "BGSW Coimbatore center was the first R&D unit established
// outside Bangalore"
const BGSW = "https://www.bosch-softwaretechnologies.com/en/our-company/press-releases/2023/jan-2023_pr_bgsw_coimbatore-vehicle-validation-center_24-01-23/";
// NewsVoir release via The Wire, Jul 2025: IndiaLand Tech Park, Saravanampatti, tenants "Accenture, Hexaware, Amazon, Bosch,
// Cognizant, and now State Street"
const INDIALAND = "https://m.thewire.in/article/ptiprnews/a-new-chapter-begins-state-street-moves-into-indialand-tech-park-strengthening-coimbatores-rise-as-a-global-tech-hub";
// CRISIL rating rationale, Sep 2025: KMCH "operates a 854-bed multispecialty hospital in Coimbatore"
const KMCH = "https://www.crisil.com/mnt/winshare/Ratings/RatingList/RatingDocs/KovaiMedicalCenterandHospitalLimited_September%2026_%202025_RR_376955.html";
// PSG Hospitals, Coimbatore: a 1,400-bed tertiary care hospital of PSG IMSR (Wikipedia). The hospital's own events page
// went dead and its site stopped answering (SEMrush 23 Dec 2026)
const PSG = "https://en.wikipedia.org/wiki/PSG_Institute_of_Medical_Sciences_%26_Research";
export const DS_COIMBATORE_CITY = {
    course: "ds",
    place: "india",
    slug: "data-science-course-training-in-coimbatore",
    city: "Coimbatore",
    key: "coimbatore",
    locality: "Coimbatore",
    region: "Tamil Nadu",
    centre: null,
    title: "Data Science Course in Coimbatore, IBM Certified | Learnbay",
    description: "Data science course in Coimbatore by Learnbay: 9 months of live online classes, IBM certification, domain projects. ₹1,20,000 + GST on no-cost EMI.",
    ogDescription: "Coimbatore professionals and graduates learn data science live online: Python, ML and GenAI on domain projects, with IBM and capstone certificates and placement support.",
    keywords: [
        "data science course in Coimbatore",
        "data science courses in Coimbatore",
        "data science training in Coimbatore",
        "data science institute in Coimbatore",
        "data science course fees in Coimbatore",
    ],
    updated: "2026-12-10",
    h1: "Data Science Course in Coimbatore",
    h1Span: "Live Online, with IBM and Capstone Certificates",
    reviewShuffle: 49,
};
const C = DS_COIMBATORE_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI Program · Live Online from Coimbatore",
        lede: [
            "A live ",
            k("data science course in Coimbatore"),
            " for engineers, analysts and graduates in the city's software and manufacturing firms. Learn Python, machine learning and GenAI from mentors, build domain projects, then get ready for interviews with placement support.",
        ],
    },
    answer: "Learnbay's data science course in Coimbatore is the Data Science and GenAI Program: 9 months of live online classes covering Python, statistics, machine learning, generative AI, SQL and Power BI. It costs ₹1,20,000 + GST with no-cost EMI over 6, 9 or 12 months. It also awards an IBM course completion certificate and a capstone certificate, with placement assistance.",
    about: {
        h2: "Data Science Course in Coimbatore at a Glance",
        intro: [
            "Classes stream live to your laptop in Saravanampatti, Peelamedu or Gandhipuram. So there is no travel and no local classroom. You finish the full program online with three pieces of work to show:",
        ],
        outcomes: [
            { icon: "layers", title: "A forecasting model", body: "Demand or sales forecasts tested on real business data, then explained in plain terms." },
            { icon: "file", title: "A Power BI dashboard", body: "Built for managers, with the numbers that drive a decision up front." },
            { icon: "brain", title: "A GenAI data assistant", body: "An LLM app that answers questions over your own tables and files." },
        ],
        note: [
            k("Why Coimbatore:"),
            " the city already hosts more than 75 global capability centres, and an EY and CII study sees room for nearly 200 by 2032 (",
            src("EY and CII, Sep 2026", EY),
            ").",
        ],
        careerH2: "Is Data Science a Good Career in Coimbatore?",
        career: [
            [
                "Yes, for people who can show working models and dashboards. The same study counts a technology workforce above 300,000 in the city, fed by 137 engineering colleges and more than 30,000 STEM graduates a year (",
                src("EY and CII, Sep 2026", EY),
                ").",
            ],
            [
                "Large employers also run teams here. Cognizant, Bosch, TCS, Infosys, Wipro, Zoho and UST are among the firms in the city, spread over parks such as TIDEL Park, KGISL and ELCOT SEZ (",
                src("Wikipedia, Economy of Coimbatore", WIKI),
                ").",
            ],
            ["Planning your route? Follow the ", link("data science roadmap from beginner to specialist", "/blogs/data-science-roadmap-beginner-to-specialist"), "."],
        ],
        stats: [
            { value: "75+", label: "GCCs in Coimbatore today (EY and CII)" },
            { value: "30,000+", label: "STEM graduates a year in the city (EY and CII)" },
            { value: "129%*", label: "average salary hike, Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} EY and CII figures describe the city's market, not Learnbay outcomes.`,
    },
    modes: {
        h3: "Batch Options for Coimbatore Learners",
        intro: "Choose evening or weekend classes around your shift. Whichever you pick, the syllabus, mentors and projects still stay the same.",
        weekday: ["Monday to Thursday evenings, about 10 live hours a week", "1:1 doubt sessions after class", "A recording of every class if you miss one"],
        weekend: ["Saturday and Sunday mornings, about 8 live hours", "Project reviews with your domain mentor", "3-year Flexi Pass to rejoin a later batch"],
        third: ["Live online, weekday or weekend, from home or office", "Nearest optional labs are in Chennai and Bengaluru"],
    },
    join: {
        h2: "How to Enrol from Coimbatore",
        steps: [
            [k("Book a live demo:"), " sit in on a class online and ask a counsellor about timings, fees and EMI."],
            [k("Take the skill test:"), " a 10-minute online check then shows where your data skills stand today."],
            [k("Profile review:"), " a counsellor maps your work history to a domain elective and also decides any scholarship, up to 25%."],
            [k("Reserve your seat:"), " pick a batch and pay ₹1,20,000 + GST upfront, or by no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "Weekday classes run 8:00 to 10:30 PM IST, Monday to Thursday. Weekend classes instead run 8:00 AM to 12:00 PM IST, Saturday and Sunday. Projects also take a few more hours on top of class.",
    },
    why: {
        h2: "Why Learn Data Science with Learnbay in Coimbatore?",
        intro: [
            [
                "Coimbatore's economy spans engineering, textiles and software, so the program teaches through your own industry. This ",
                k("data science training in Coimbatore"),
                " starts with a choice of six domain electives.",
            ],
            ["Inside your elective you then build 8 to 15 live industry projects and 2 to 3 capstones, each one reviewed by a project mentor."],
        ],
        cards: [
            { icon: "layers", title: "Six domain electives", body: "Learn data science through the industry you already know." },
            { icon: "rocket", title: "Projects with real data", body: "8 to 15 live industry projects, plus 2 to 3 capstones." },
            { icon: "users", title: "Mentors in every class", body: "Live teaching with 1:1 doubt sessions, never just recordings." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Missed a module? Then rejoin a later live batch." },
            { icon: "briefcase", title: "Career Service Pro", body: "Resume, LinkedIn review and six 1:1 mock interviews." },
            { icon: "award", title: "IBM certification", body: "An IBM course completion certificate, plus a capstone certificate." },
        ],
        whoH3: "Who Joins from Coimbatore?",
        who: [
            { icon: "cpu", title: "Software engineers", body: "Developers and testers at the city's IT parks moving to data roles." },
            { icon: "briefcase", title: "Manufacturing and textile staff", body: "Plant, quality and supply chain people, so they can finally use their data." },
            { icon: "brain", title: "Recent graduates", body: "IT or non-IT degree holders; Python starts from the basics." },
        ],
        whoMore: [
            "Lead a team already? The ",
            link("Data Science and AI for Managers", "/datascience/data-science-ai-for-managers"),
            " program is built for that role. Want analytics with less coding? See ",
            link("Data Analytics with Generative AI", "/artificial-intelligence/generative-ai-analytics-course"),
            ".",
        ],
        fitH3: "Will This Program Suit You?",
        fit: {
            yes: ["A data analyst or scientist job is your goal", "You can spare 8-10 hours every week", "You like solving problems with numbers", "You want projects you can show recruiters"],
            no: ["You want a job promise in a few weeks", "You prefer recorded videos only", "You cannot submit project work on time"],
        },
        vsH3: "Learnbay Next to an Average Data Science Course",
    },
    domain: {
        h2: "Pick a Domain Elective for Your Data Science Track",
        intro: ["Recruiters in Coimbatore look for people who understand both the data and the business behind it. So there are six domain electives, and a counsellor helps you choose one before you enrol."],
    },
    cert: { h2: "Certificates: IBM and Your Capstone", lead: "Finish the program and you add two credentials to your CV, so both the course and your capstone are on record:" },
    syllabus: {
        h2: "Data Science and GenAI Syllabus",
        intro: "The modules run from Python basics and statistics through machine learning, generative AI and agents, then SQL, Power BI and big data. Each module also expands to list its topics.",
        bodies: [
            "Three days of onboarding: mentor introductions and tool setup, then a look at data roles in Coimbatore firms.",
            "Core and advanced Python, regex, OOP and exceptions, then NumPy, Pandas, Matplotlib and Seaborn for plant and sales data.",
            "Model foundations for Coimbatore engineers: regression and classification first, then neural networks, NLP and BERT.",
            "Prompting, LLMs, Hugging Face and RAG with LangChain first, then fine-tuning, Stable Diffusion, LLMOps and Azure OpenAI.",
            "Agent teams on AutoGen, CrewAI and LangGraph, wired up with MCP and then deployed on AWS Bedrock, with safety checks.",
            "Statistics on real samples, EDA, boosting, SVMs, clustering and the forecasting methods behind demand planning.",
            "Text cleaning and embeddings, then transformers, topic models and text classification for supplier mail and review data.",
            "Power BI with DAX and Tableau dashboards, because Coimbatore analyst job posts kept asking for them.",
            "SQL from basics to analytics queries, then MongoDB and NoSQL design for messy operational records.",
            "Hadoop and Spark fundamentals and their wider ecosystems, so data too large for one machine stays workable.",
        ],
    },
    local: {
        h2: "Studying Data Science While Working in Coimbatore",
        blocks: [
            { k: "p", r: ["Most learners here keep their jobs and study in the evenings or at weekends. So this section covers who is hiring, how a study week fits around work, and project ideas drawn from the city's own industries."] },
            { k: "h3", t: "Who Hires Data Talent in Coimbatore" },
            {
                k: "p",
                r: [
                    "Job posts read on 9 December 2026 point to two kinds of employer. Engineering and product firms such as Bosch, ZF and Blue Yonder were advertising data scientist roles (",
                    src("Indeed, Dec 2026", INDEED),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Analyst roles, however, came from a wider mix. Infosys, Capgemini Engineering, ZF and KG Hospital were among the names on Indeed's Coimbatore data analyst page, which also showed 100 vacancies (",
                    src("Indeed, Dec 2026", INDEED_DA),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["Those analyst posts asked for Power BI or Tableau, SQL, Excel and often Python. Several BI roles also wanted DAX and careful data checks, for example finding duplicates and reconciling figures with source systems."],
            },
            {
                k: "table",
                caption: "Coimbatore data job listings, Indeed, 9 Dec 2026. Shows market demand only; these are not Learnbay placements",
                head: ["Role", "Example employers on the listings"],
                rows: [
                    ["Data scientist", "Bosch Group, Blue Yonder, ZF"],
                    ["Data analyst", "Infosys, Capgemini Engineering, KG Hospital"],
                    ["BI analyst or Power BI developer", "Gusti Leder GmbH, Paramount Assure"],
                    ["MIS executive", "Boost Tech (SAP data extraction and MIS reports)"],
                ],
            },
            { k: "note", r: ["Job board counts and employer names change daily. So they show what the market wants, not where Learnbay learners were placed."] },
            { k: "h3", t: "How the Syllabus Lines Up with Those Job Posts" },
            { k: "p", r: ["Each skill the Coimbatore posts named is taught in a specific module, so you can see where the gap closes:"] },
            {
                k: "table",
                head: ["Skill named in local posts", "Where you learn it"],
                rows: [
                    ["Excel-style analysis and SQL", "Database Management Systems: SQL fundamentals and advanced SQL for analytics"],
                    ["Power BI, DAX and Tableau", "Data Analytics and Visualization Tools"],
                    ["Python for cleaning and reports", "Python for GenAI: Pandas, NumPy, Matplotlib and Seaborn"],
                    ["Spotting duplicates and bad records", "Statistics and Machine Learning: exploratory data analysis"],
                    ["Forecasting and predictive models", "Statistics and ML module: time series analysis and forecasting methods"],
                ],
            },
            { k: "h3", t: "The City's Tech and Industry Story" },
            {
                k: "p",
                r: [
                    "EY and CII sketch a city that could add around 125 capability centres in six years. Coimbatore has about 3.8 million people and over 300,000 in technology work (",
                    src("EY and CII, Sep 2026", EY),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Software teams sit in TIDEL Park, ELCOT SEZ, KGISL SEZ, KCT Techpark and other parks. Wipro works from ELCOT SEZ, while Bosch, Cognizant and NTT Data are named at KGISL (",
                    src("Wikipedia, Economy of Coimbatore", WIKI),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The older industries also produce data. Coimbatore's motor and pump makers supply over 40% of India's requirements, and Maruti Suzuki and Tata Motors source up to 30% of their components from the city (",
                    src("Wikipedia, Economy of Coimbatore", WIKI),
                    ").",
                ],
            },
            { k: "p", r: ["Textile mills, hosiery exporters in nearby Tiruppur and component suppliers all track orders, quality and machine time. So that is everyday material for a data scientist who knows the shop floor."] },
            { k: "h3", t: "A Study Week Around a Coimbatore Job" },
            { k: "p", r: ["The weekday batch meets Monday to Thursday, 8:00 to 10:30 PM IST, which leaves time to get home from an Avinashi Road or Saravanampatti office first. A typical week looks like this:"] },
            {
                k: "ul",
                items: [
                    ["Monday to Thursday: the live class, with doubts cleared before it ends"],
                    ["A lunch break midweek: revise the recording or the module notes"],
                    ["Saturday: push your current project forward and send it for mentor review"],
                    ["Sunday: finish assignments and plan the week ahead"],
                ],
            },
            { k: "p", r: ["On rotating shifts at a plant or support desk? Then the weekend batch fits: Saturday and Sunday, 8:00 AM to 12:00 PM IST. Either way, budget 8-10 hours a week in total."] },
            { k: "h3", t: "Project Ideas Drawn from Coimbatore's Industries" },
            { k: "p", r: ["Your elective sets the official briefs. Still, these are examples of what learners here can build with the skills in the syllabus:"] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Pump failure early warning", body: "Ensemble models that flag motor sensor readings drifting towards a breakdown." },
                    { icon: "layers", title: "Fabric order forecast", body: "Time-series forecasts of order volumes to plan yarn and fabric stock." },
                    { icon: "file", title: "Hospital patient-flow view", body: "A Power BI report on waiting times, fed by SQL queries." },
                    { icon: "chat", title: "Supplier mail triage", body: "An NLP classifier that sorts supplier emails by urgency and topic." },
                    { icon: "brain", title: "Quality manual assistant", body: "A RAG assistant that answers shop-floor questions from quality manuals." },
                    { icon: "cpu", title: "Component price check", body: "Regression on part, vendor and lead-time data to spot costly orders." },
                ],
            },
            { k: "h3", t: "Common Starting Points in Coimbatore" },
            { k: "p", r: ["People reach data science here from very different jobs. Three routes come up often, and the program supports each one:"] },
            {
                k: "ul",
                items: [
                    [k("Production or quality engineer:"), " you already read control charts and downtime logs. So statistics, forecasting and a manufacturing elective turn that into quality analytics."],
                    [k("Software tester or support engineer:"), " SQL and Python come quickly. Then dashboards and machine learning move you towards analyst and data scientist roles."],
                    [k("Textile merchandiser or planner:"), " you live with orders, stock and lead times. So time-series forecasting and Power BI make you the person who predicts them."],
                ],
            },
            { k: "p", r: ["None of these routes needs a computer science degree, because Python starts from the basics. Mentors also add extra coding help where you need it."] },
            { k: "h3", t: "What a Large Talent Pool Means for You" },
            {
                k: "p",
                r: [
                    "Coimbatore turns out more than 30,000 STEM graduates a year from 137 engineering colleges (",
                    src("EY and CII, Sep 2026", EY),
                    "). That is good news for employers, and it means entry-level data roles attract many applicants.",
                ],
            },
            { k: "p", r: ["A certificate alone rarely separates one candidate from the next. But a portfolio of domain projects, each one checked by a mentor, gives an interviewer something concrete to discuss."] },
            { k: "p", r: ["Work experience also helps. A few years on a shop floor, in a mill or in an IT support team is context most fresh graduates do not have, and the elective lets you put it to use."] },
            { k: "h3", t: "Where Coimbatore Learners Join From" },
            { k: "p", r: ["Because classes are online, learners join from anywhere in the district. Common areas include Saravanampatti, Peelamedu, Gandhipuram, RS Puram, Avinashi Road, Kuniyamuthur and Singanallur, along with Tiruppur, Pollachi and Mettupalayam."] },
            { k: "p", r: ["For an in-person session, the Learnbay lab at Nungambakkam in Chennai is the closest in Tamil Nadu, with Bengaluru as the other option. But neither visit is needed to finish the course."] },
            { k: "h3", t: "Remote and Hybrid Roles from Coimbatore" },
            { k: "p", r: ["Many data teams now hire for hybrid or remote work. So a Coimbatore learner can apply to teams in Bengaluru, Chennai or abroad without moving house."] },
            { k: "p", r: ["Placement assistance also covers those roles. Learners who score 70% or more in course tasks get resume and LinkedIn reviews, six 1:1 mock interviews and referrals through 350+ hiring partners."] },
            { k: "h3", t: "Two Big Openings in Coimbatore During 2026" },
            {
                k: "p",
                r: [
                    "Ford Business Solutions opened an 82,000 sq ft centre at SVB Tech Park in July 2026. The building has room for over 800 employees, with more than 230 workstations on each floor (",
                    src("DT Next, Jul 2026", FORD),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Its stated aim is uninterrupted delivery of key business functions. Ford's Indian business services arm says it now owns several of Ford's global processes end to end (",
                    src("DT Next, Jul 2026", FORD),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "In September, Capgemini opened about 1.37 lakh sq ft at ELCOT IT Park, with more than 1,500 seats. It is the firm's 28th office in India and ninth in Tamil Nadu (",
                    src("DT Next, Sep 2026", CAPG),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "That office houses hubs for product engineering, robotics and power electronics. It also serves Capgemini units in financial services, cloud infrastructure, and insights and data (",
                    src("DT Next, Sep 2026", CAPG),
                    ").",
                ],
            },
            { k: "note", r: ["Office openings are news about the market. They hint at where roles may appear, but they say nothing about where Learnbay learners work."] },
            { k: "h3", t: "The Kind of GCC Work Coimbatore Draws" },
            {
                k: "p",
                r: [
                    "EY names engineering R&D, product engineering, industrial software and technology services as the city's core strengths (",
                    src("EY India, Sep 2026", EY_GCC),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Its list of target industries reads like a map of local data: industrial technology, automotive and mobility, energy and electrification, healthcare and MedTech, and manufacturing technology (",
                    src("EY India, Sep 2026", EY_GCC),
                    ").",
                ],
            },
            { k: "p", r: ["For a data learner, that means sensor streams, test-bench logs, warranty claims and plant records. So such data rewards solid statistics and time-series skill more than a flashy chatbot demo."] },
            {
                k: "p",
                r: [
                    "EY is frank about the gaps too. Grade A office capacity, international connectivity and urban mobility all need work if growth is to continue (",
                    src("EY India, Sep 2026", EY_GCC),
                    ").",
                ],
            },
            { k: "h3", t: "Tamil Nadu's Payroll Incentive for New GCCs" },
            {
                k: "p",
                r: [
                    "In February 2024, Tamil Nadu announced a payroll subsidy for new GCC jobs paying above ₹1 lakh a month. It covers 30% of payroll in year one, 20% in year two and 10% in year three (",
                    src("Swarajya, Feb 2024", TN_GCC),
                    ").",
                ],
            },
            { k: "p", r: ["The scheme targets well-paid specialist roles. It does not set anyone's salary, but it shows which jobs the state most wants to pull into cities such as Coimbatore."] },
            { k: "h3", t: "A Live-Online Week Fitted to Coimbatore Office Hours" },
            { k: "p", r: ["Picture an analyst on a 9:30 AM to 6:30 PM day near Avinashi Road, on the weekday batch. Here, for example, is one workable layout for the week:"] },
            {
                k: "table",
                caption: "An example week, not a fixed timetable. Live classes are 8 PM to 10:30 PM IST, Monday to Thursday",
                head: ["Day", "How the evening is used"],
                rows: [
                    ["Monday", "Home by 7:30, dinner, then class at 8 PM; write down one question from the topic"],
                    ["Tuesday", "Class again; replay ten minutes of Monday's recording over lunch on Wednesday"],
                    ["Wednesday", "Class, then open the week's assignment notebook and load the data"],
                    ["Thursday", "Last class of the week; raise the question you saved on Monday"],
                    ["Friday", "No class; a short skim of the module notes, or rest"],
                    ["Saturday", "Two to three hours on the project, then send it for mentor review"],
                    ["Sunday", "Close out assignments and read mentor comments on the Learnbay app"],
                ],
            },
            { k: "p", r: ["Plant staff on rotating shifts in Kurichi or Ganapathy can instead swap the pattern: class on Saturday and Sunday mornings, practice on two quiet weekday evenings."] },
            { k: "p", r: ["Keep a phone hotspot ready as an internet backup. If a session is lost anyway, then the recording and a 1:1 doubt slot fill the gap."] },
            { k: "h3", t: "How to Read a Coimbatore Data Job Post" },
            { k: "p", r: ["Read the post below as practice. It is written in the style of this month's analyst listings."] },
            { k: "note", r: [k("Example only:"), " Data Analyst, auto components supplier, Coimbatore. 1-3 years. SQL, Power BI with DAX, Excel; Python preferred. Reconcile production figures with SAP reports. Tamil and English. Hybrid, three office days."] },
            {
                k: "ul",
                items: [
                    [k("The shortlist skills:"), " SQL, Power BI with DAX and Excel. So make sure one finished project shows each of them."],
                    [k("The tiebreaker:"), " Python is only preferred, yet a candidate who automates checks with it will stand out."],
                    [k("The real job:"), " matching production numbers to SAP. Expect questions on duplicates, missing rows and totals that refuse to agree."],
                    [k("The domain clue:"), " auto components. So a manufacturing elective project speaks straight to this employer."],
                    [k("The work pattern:"), " hybrid. Also ask how many office days apply during probation."],
                ],
            },
            { k: "p", r: ["Try this with three real posts before enrolling. Mark each skill as have, learning or missing, then take that list to your counsellor call."] },
            { k: "h3", t: "Current Coimbatore Job to Target Data Role" },
            {
                k: "table",
                caption: "Typical directions, not promised outcomes; your projects, pace and the market decide the role",
                head: ["Where you work now", "A realistic first target", "Modules to lean on", "A project that proves it"],
                rows: [
                    ["Tester at an IT park", "Data analyst or QA data analyst", "Python, SQL, EDA", "A defect-trend dashboard"],
                    ["Production planning engineer", "Operations or supply chain analyst", "Statistics, forecasting, Power BI", "A weekly forecast for one product line"],
                    ["Quality engineer at a foundry or pump unit", "Quality analytics specialist", "Statistics, classification", "Defect prediction from process readings"],
                    ["Hospital billing or MIS staff", "Healthcare data analyst", "SQL, Power BI, Tableau", "An outpatient waiting-time report"],
                    ["Merchandiser in Tiruppur knitwear", "Demand planning analyst", "Time series, Pandas", "A style-level order forecast"],
                    ["Java or .NET developer", "Data scientist or ML engineer", "ML, NLP, GenAI, agents", "A RAG assistant over product manuals"],
                ],
            },
            { k: "h3", t: "Stay in Coimbatore, or Move for the Role?" },
            { k: "p", r: ["Staying is a real choice now. Ford, Capgemini and the GCCs counted by EY all hire in the city, and hybrid roles with Bengaluru or Chennai teams also widen the field."] },
            { k: "p", r: ["Moving can still make sense for a specialist ML or research team with no local branch. Bengaluru is the usual next stop, whereas Chennai suits those who want to stay in Tamil Nadu."] },
            {
                k: "ul",
                items: [
                    ["Does the role want you in an office five days a week, or two?"],
                    ["Would the raise still look good after a metro city's rent?"],
                    ["Could you build a year of experience at home first, then move with a stronger CV?"],
                ],
            },
            { k: "p", r: ["Placement assistance covers roles in any city and remote openings, so you need not settle this question on day one."] },
            { k: "h3", t: "More Practice Ideas from Coimbatore's Industries" },
            { k: "p", r: ["These are ideas only. So none of them describes work by past learners, and your elective's official briefs always come first."] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Wet grinder warranty study", body: "Cluster warranty claims by fault and model to spot design weak points." },
                    { icon: "cpu", title: "Foundry power model", body: "Regression on furnace load and shift data to cut energy cost per tonne." },
                    { icon: "layers", title: "Spinning mill yarn checks", body: "Classify yarn lots likely to fail count or strength tests." },
                    { icon: "file", title: "Pump dealer sales view", body: "A Power BI report of dealer sales by district and season." },
                    { icon: "chat", title: "Tamil-English message tagger", body: "NLP that labels mixed-language customer messages by issue." },
                    { icon: "brain", title: "SAP export summariser", body: "An LLM agent that writes plain-language notes from exported tables." },
                ],
            },
            { k: "h3", t: "Interview Preparation for Coimbatore Employers" },
            { k: "p", r: ["Plan for a technical round and then a domain round. With engineering firms, also be ready to explain how your model coped with noisy sensor or plant data."] },
            {
                k: "ul",
                items: [
                    [k("SQL on the spot:"), " joins, window functions and a reconciliation query, typed without autocomplete."],
                    [k("Statistics in plain words:"), " explain a confidence interval to a production manager in two sentences."],
                    [k("Your project story:"), " one slide each for the problem, the data, the model and the business result."],
                    [k("Domain basics:"), " know the process flow of the plant, mill or hospital your project drew on."],
                ],
            },
            { k: "p", r: ["Career Service Pro gives you six 1:1 mock interviews. So spend at least one of them on the domain conversation, not only on code."] },
            { k: "h3", t: "Before You Enrol: A Coimbatore Checklist" },
            {
                k: "ol",
                items: [
                    ["Test that your home connection holds a two-and-a-half-hour video call."],
                    ["Choose weekday evenings or weekend mornings, based on your shift."],
                    ["Save three current Coimbatore job posts and list the skills they share."],
                    ["Shortlist a domain elective: manufacturing, healthcare, BFSI or another."],
                    ["Block 8-10 hours a week in your calendar for the first month."],
                    ["Ask about no-cost EMI over 6, 9 or 12 months and any scholarship."],
                    ["Sit through one full demo class before you pay anything."],
                ],
            },
            { k: "p", r: ["A plan made before day one is much easier to protect across nine months of work, family and festivals."] },
            { k: "h3", t: "Telling Your Coimbatore Manager About the Course" },
            { k: "p", r: ["You do not need permission to study in the evenings. Still, a short word with your manager often helps, especially in plants where overtime is common."] },
            {
                k: "ul",
                items: [
                    [k("Frame it as a gain for the team:"), " a forecast or dashboard built in class could use your unit's own, anonymised numbers."],
                    [k("Protect the class nights:"), " ask that late meetings avoid Monday to Thursday after 7:30 PM where possible."],
                    [k("Offer a demo:"), " after the first dashboard module, show your manager what you built in ten minutes."],
                ],
            },
            { k: "p", r: ["Never upload company data to a public tool. Instead, mask names and figures, or build a lookalike dataset, before any work data goes near a project."] },
            { k: "h3", t: "Questions Worth Asking in a Demo Class" },
            { k: "p", r: ["A demo is your chance to test the course, not only to hear about it. So go in with questions written down:"] },
            {
                k: "ul",
                items: [
                    ["How are project reviews run online, and how long does a mentor spend on each one?"],
                    ["Which domain elective suits a manufacturing or textile background?"],
                    ["What happens if I miss two weeks during a plant audit or a release?"],
                    ["How does Career Service Pro decide whom to refer, and to which roles?"],
                ],
            },
            { k: "p", r: ["Write the answers down, because comparing them across options is easier than recalling a phone call days later."] },
            { k: "h3", t: "Your Opening Weeks, Roughly" },
            { k: "p", r: ["The course opens with three days of induction: mentors, tools and a look at the roles you can aim for. Then Python for GenAI follows and runs about a month and a half."] },
            { k: "p", r: ["For someone from a pump unit or a mill office, those Python weeks matter most. So finish every exercise, even the dull ones; Pandas speed pays off in every module after it."] },
            { k: "h3", t: "A LinkedIn Profile That Coimbatore Recruiters Can Read" },
            { k: "p", r: ["Recruiters at engineering and services firms skim. So make your profile say, within five seconds, which data role you want and what you have built."] },
            {
                k: "ul",
                items: [
                    [k("Headline:"), " the target role plus your domain, such as data analyst with a manufacturing background."],
                    [k("Featured section:"), " pin your strongest dashboard and one model, each with a two-line summary."],
                    [k("Experience:"), " rewrite current duties as data tasks, for example weekly scrap reports or vendor delivery tracking."],
                    [k("Location:"), " list Coimbatore, and add that you are open to hybrid or remote roles if true."],
                ],
            },
            { k: "p", r: ["Career Service Pro includes a LinkedIn review, so bring this draft to it rather than starting from a blank page."] },
            { k: "h3", t: "Three Early Mistakes to Avoid" },
            {
                k: "ul",
                items: [
                    [k("Skipping the dull Python drills:"), " they feel slow, yet every later module leans on them."],
                    [k("Saving projects for the weekend before review:"), " small daily steps produce far better work than one panicked Saturday."],
                    [k("Staying silent about doubts:"), " the 1:1 sessions exist for exactly the question you think is too basic."],
                ],
            },
            { k: "h3", t: "Weighing an Offer from a New Coimbatore Centre" },
            { k: "p", r: ["When a new capability centre opens nearby, an early offer can feel like a prize. Still, look past the logo before you sign."] },
            { k: "p", r: ["Ask what share of the job is reporting and what share is modelling, who leads the data team, and whether the centre plans to grow analytics work here or keep it elsewhere."] },
            { k: "h3", t: "Coimbatore's Factories and Hospitals as Data Employers" },
            {
                k: "p",
                r: ["The city's older industries are investing, not standing still. For example, Pricol, headquartered in Coimbatore, makes instrument clusters and sensors (", src("Machinist, Nov 2025", PRICOL), "), and ZF opened its 19th Indian plant here (", src("Autocar Professional, Jun 2025", ZF), ")."],
            },
            {
                k: "p",
                r: ["Healthcare is large too. Kovai Medical Center and Hospital runs an 854-bed multispecialty hospital in the city (", src("CRISIL, Sep 2025", KMCH), "), so patient-flow and billing data are everyday material."],
            },
            { k: "p", r: ["So a Coimbatore portfolio can point at plants, mills or hospitals instead of generic datasets. The table in the projects section below maps each industry to the course."] },
            {
                k: "p",
                r: ["Mills are a case in point. KPR Mill announced a ₹1,225 crore expansion, part of it in its Coimbatore facilities (", src("Indian Textile Magazine, Aug 2026", KPR), "), while LMW builds textile machinery from its Kamaraj Road base (", src("LMW", LMW), ")."],
            },
            {
                k: "p",
                r: ["Software work also sits close to the factories. For example, Bosch Global Software Technologies set up its first R&D unit outside Bangalore in Coimbatore (", src("BGSW, Jan 2023", BGSW), "), which ties code to vehicle testing."],
            },
            { k: "p", r: ["Pump makers such as Texmo and CRI then add motor, warranty and dealer records to the mix. A forecasting or quality project on that kind of data shows a recruiter you understand how Kovai's plants actually run."] },
        ],
    },
    genai: {
        h2: "How GenAI Fits into a Data Science Career",
        body: [
            ["Data teams now use LLMs to clean text, summarise reports and answer questions over company data. The GenAI module covers prompting, RAG with LangChain and fine-tuning."],
            [
                "The agents module goes further, with AutoGen, CrewAI, LangGraph and MCP. Wondering what this means for the job itself? Read ",
                link("whether AI will replace data scientists", "/blogs/will-ai-replace-data-scientists"),
                ".",
            ],
        ],
    },
    tools: { h2: "Data Science Tools You Will Use", lead: "tools in this program; Coimbatore learners use Seaborn, XGBoost, Tableau, Hadoop and AutoGen along the way." },
    placement: {
        h2: "Placement Support for Coimbatore Learners",
        lead: [
            "Career help starts during the course: score 70% in course tasks to join Career Service Pro. Of Learnbay's alumni, 1000+ were employed right after finishing, and 300+ reached data science manager or leadership roles via the managers program.",
        ],
        bullets: ["Six 1:1 mock interviews, each like a real hiring round", "Resume building and LinkedIn profile review", "A mentor-reviewed project portfolio", "Referrals to 350+ hiring partners"],
        jobsH2: "Data Science Jobs in Coimbatore",
        jobsLead: ["Coimbatore learners finishing the program can apply for:"],
        market: [
            {
                k: "p",
                r: [
                    "On 9 December 2026, Indeed's Coimbatore page showed 100 data scientist vacancies, with Bosch, Blue Yonder and ZF among the employers (",
                    src("Indeed, Dec 2026", INDEED),
                    "). Counts change daily.",
                ],
            },
            {
                k: "p",
                r: ["Tamil Nadu supports new capability centres with a payroll-linked GCC incentive (", src("EY and CII, Sep 2026", EY), "). Many data roles are also open to hybrid or remote work."],
            },
            { k: "p", r: ["These are market figures, so they are not Learnbay placement results."] },
        ],
        salaryH3: "Data Science Salaries in India",
        salaryLead: ["We found no reliable salary figure for Coimbatore alone, so here are national bands by role (", src("Taggd, Nov 2025", TAGGD), "):"],
        salaryNote: ["Freshers tend to begin below these bands. Also, the table reflects the wider market rather than Learnbay results, and offers vary by skill, experience and company."],
    },
    projects: {
        h2: "Data Science Projects in the Program",
        intro: "Pick projects in your domain elective: 8 to 15 live industry projects and 2 to 3 capstones, and a mentor signs off every one.",
        // Coimbatore hires in auto components, textiles and consumer products, and IT parks: the BMW pricing model (automotive),
        // review analysis (consumer goods) and IBM HR analytics show in full; the health monitor stays listed by title
        pick: [3, 2, 1],
        demand: {
            h3: "Data Science Projects Coimbatore Employers Hire For",
            lead: [
                "Coimbatore's data comes from mills, pump and component plants, software parks and large hospitals. So each row pairs an employer named in a source with the program project, module or elective that builds the matching skill. We read every source on 10 December 2026.",
            ],
            caption: "Local industries in Coimbatore, who works in them, and what you build in the program (employers are public-source facts, not Learnbay hiring partners)",
            head: ["Local industry", "Who hires in Coimbatore or Tamil Nadu", "What you build in the program"],
            rows: [
                [
                    "Textiles and textile machinery",
                    [k("KPR Mill"), ", investing in its Coimbatore facilities (", src("Indian Textile Magazine, Aug 2026", KPR), "); ", k("LMW"), ", textile machinery, corporate office in Coimbatore (", src("LMW", LMW), ")"],
                    "Manufacturing domain elective; Amazon Customer Review Analysis (product review text); order forecasting",
                ],
                [
                    "Pumps and motors",
                    [k("CRI Pumps"), ", Coimbatore-based (", src("Covai Post, Sep 2016", CRI), "); ", k("Texmo"), ", pumps and motors, HQ in Coimbatore (", src("Great Place To Work India", TEXMO), ")"],
                    "Manufacturing domain elective; failure classification and ensembles in Statistics and Machine Learning",
                ],
                [
                    "Auto components",
                    [k("Pricol"), ", headquartered in Coimbatore (", src("Machinist, Nov 2025", PRICOL), "); ", k("ZF Group"), "'s Coimbatore plant (", src("Autocar Professional, Jun 2025", ZF), ")"],
                    "BMW Used Car Price Optimization (pricing regression); Hadoop and Spark for sensor logs",
                ],
                [
                    "IT, software and GCCs",
                    [k("Bosch Global Software Technologies"), " R&D centre (", src("BGSW, Jan 2023", BGSW), "); ", k("State Street, Accenture and Cognizant"), " at IndiaLand Tech Park (", src("NewsVoir via The Wire, Jul 2025", INDIALAND), ")"],
                    "IBM HR Analytics project; Generative AI and Agentic AI modules",
                ],
                [
                    "Healthcare",
                    [k("Kovai Medical Center and Hospital"), ", 854 beds (", src("CRISIL, Sep 2025", KMCH), "); ", k("PSG Hospitals"), " (", src("Wikipedia", PSG), ")"],
                    "Samsung Health Monitor App project; Healthcare domain elective",
                ],
            ],
            source: [
                k("Sources, read 10 Dec 2026:"),
                " the pages linked in each row. They show where these employers work; they do not promise openings, and none is named here as a Learnbay hiring partner.",
            ],
        },
    },
    centre: {
        h2: "Learn Live Online from Coimbatore",
        body: [
            ["Learnbay has no office or classroom in Coimbatore. So every class, project review and mock interview happens live online, and learners from Ukkadam to Saravanampatti join on equal terms."],
            ["Classes run in the evening on weekdays or in the morning at weekends. Mentors review projects over screen-share, and doubts between classes then go to the batch group on the Learnbay app."],
            ["Want to meet a mentor face to face? The nearest Learnbay labs are in Chennai, at Nungambakkam, and in Bengaluru. Still, lab visits are optional; the course is complete online."],
        ],
    },
    guidesIntro: "Still deciding which program suits a Coimbatore career, or how to move from engineering into data? Then start with these reads.",
    faq: [
        {
            q: "How much does Learnbay charge for data science in Coimbatore?",
            a: "₹1,20,000 + GST covers the full 9-month Data Science and GenAI Program, and Coimbatore learners pay what every city pays. Split it into no-cost EMI over 6, 9 or 12 months; scholarships reach 25% after a profile review.",
        },
        {
            q: "Is there an offline Learnbay classroom in Coimbatore?",
            a: "No. Learnbay has no classroom in Coimbatore, so all classes, reviews and mock interviews are live online. If you travel to Chennai or Bengaluru, you can book an optional session at the Learnbay lab there.",
        },
        {
            q: "Which companies hire data scientists in Coimbatore?",
            a: "Indeed listings in December 2026 named Bosch, Blue Yonder and ZF among employers hiring data scientists in the city. Large IT firms such as Cognizant, TCS and Infosys also have offices here. Still, treat these as market facts rather than Learnbay placement claims.",
        },
        {
            q: "Is Coimbatore a good city for a data science career?",
            a: "It is growing. An EY and CII study counts more than 75 global capability centres in Coimbatore today and sees room for nearly 200 by 2032. Many roles also allow hybrid or remote work.",
        },
        {
            q: "Are there weekend data science classes for working professionals in Coimbatore?",
            a: "Yes. The weekend batch meets Saturday and Sunday, 8:00 AM to 12:00 PM IST. A weekday evening batch also meets Monday to Thursday, 8:00 to 10:30 PM IST.",
        },
        {
            q: "Can engineers from Coimbatore's manufacturing firms join?",
            a: "Yes. Graduates from IT or non-IT backgrounds can join, because Python is taught from the basics. A manufacturing or supply chain elective then lets you apply data science to work you already know.",
        },
        {
            q: "Which Coimbatore industries outside IT use data science?",
            a: "Textiles, pumps and motors, auto components and healthcare all do. For example, Pricol and ZF make components here, Texmo makes pumps, and KMCH runs an 854-bed hospital (sources read 10 December 2026).",
        },
        {
            q: "What makes a good data science institute in Coimbatore for working people?",
            a: "Check four things: live classes with mentors, real projects in your domain, recognised certificates and placement support. Learnbay's program covers all four online, with IBM and capstone certificates and 25 seats per batch.",
        },
    ],
    faqLabel: "Data Science Course in Coimbatore",
    faqSub: "Answers for Coimbatore learners: fees, online classes, local jobs and timings",
    courseDescription: "Coimbatore learners study this data science program live online for 9 months: Python, statistics, machine learning, generative AI, SQL, Power BI, Hadoop and Spark, applied in a domain elective. Learners earn an IBM course completion certificate and a capstone certificate; placement assistance is included.",
    closing: {
        title: "Unsure of your starting point? Take a 10-minute skill check.",
        body: "Ten minutes online tells you which data skills to work on before applying in Coimbatore. Prefer a conversation? Ring or WhatsApp our counsellors.",
        related: ["Still comparing? See ", link("how data science courses in India compare", "/blogs/best-data-science-course-in-india"), "."],
    },
    areasLede: "Learners join the live classes from every part of Coimbatore and from nearby towns such as Tiruppur and Pollachi.",
    sources: [
        "https://www.ey.com/en_in/newsroom/2026/09/coimbatore-could-host-nearly-200-gccs-by-2032-up-from-over-75-today | 75+ GCCs, ~200 by 2032, 300,000+ tech workforce, 137 engineering colleges, 30,000+ STEM graduates, TN payroll-linked GCC incentive | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/Economy_of_Coimbatore | IT parks and SEZs, employers in the city | 9 Dec 2026",
        "https://in.indeed.com/Data-Scientist-jobs-in-Coimbatore,-Tamil-Nadu | 100 data scientist vacancies; Bosch, Blue Yonder, ZF | 9 Dec 2026",
        "https://in.indeed.com/Data-Analyst-jobs-in-Coimbatore,-Tamil-Nadu | 100 data analyst vacancies; Infosys, Capgemini Engineering, ZF, KG Hospital; skills asked | 9 Dec 2026",
        "https://en.wikipedia.org/wiki/Economy_of_Coimbatore | pumps and motors over 40% of India's requirements; Maruti Suzuki and Tata Motors source up to 30% of components | 9 Dec 2026",
        "https://taggd.in/blogs/data-science-jobs/ | national salary bands (DS_COURSE.salary) | 9 Dec 2026",
        "https://www.dtnext.in/news/business/ford-business-solutions-expands-to-coimbatore-bolsters-global-operations | Ford Business Solutions centre at SVB Tech Park: 82,000 sq ft, 800+ employees | 9 Dec 2026",
        "https://www.dtnext.in/news/business/capgemini-expands-footprint-in-kovai | Capgemini at ELCOT IT Park: 1.37 lakh sq ft, 1,500+ seats, hubs and units served | 9 Dec 2026",
        "https://www.ey.com/en_in/insights/consulting/global-capability-centers/how-coimbatore-can-build-its-path-to-200-gccs-by-2032 | Coimbatore GCC strengths, target industries, constraints | 9 Dec 2026",
        "https://swarajyamag.com/tamil-nadu/tamil-nadu-announces-a-pli-like-scheme-but-for-global-capability-centres | TN payroll subsidy for GCC jobs above ₹1 lakh/month: 30/20/10% | 9 Dec 2026",
        `${KPR} | KPR Mill investment in Coimbatore facilities (Aug 2026) | 10 Dec 2026`,
        `${LMW} | LMW textile machinery, corporate office Coimbatore | 10 Dec 2026`,
        `${CRI} | CRI Pumps, Coimbatore-based (Sep 2016) | 10 Dec 2026`,
        `${TEXMO} | Texmo pumps and motors, HQ Coimbatore | 10 Dec 2026`,
        `${PRICOL} | Pricol headquartered in Coimbatore (Nov 2025) | 10 Dec 2026`,
        `${ZF} | ZF Group's 19th India plant, Coimbatore (Jun 2025) | 10 Dec 2026`,
        `${BGSW} | BGSW Coimbatore, first R&D unit outside Bangalore (Jan 2023) | 10 Dec 2026`,
        `${INDIALAND} | IndiaLand Tech Park tenants incl. Accenture, Cognizant, State Street (Jul 2025, company release) | 10 Dec 2026`,
        `${KMCH} | KMCH 854-bed hospital, Coimbatore (CRISIL, Sep 2025) | 10 Dec 2026`,
        `${PSG} | PSG Hospitals, Coimbatore: a 1,400-bed tertiary care hospital (PSG IMSR, Wikipedia) | 23 Dec 2026`,
    ],
};
export const applyCoimbatoreDs = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
