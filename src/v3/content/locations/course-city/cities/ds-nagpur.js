import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Nagpur: the live URL /datascience/india/data-science-course-training-in-nagpur. URL and indexing
 * stay as they are. Sells the Data Science and GenAI Program (course-ds.ts). No Learnbay centre in Nagpur: live online
 * only (centre null); the nearest lab is Pune (Viman Nagar).
 *
 * Keywords (Keyword Owners sheet, 590/month): data science course in nagpur, data science courses in nagpur, data
 * science training in nagpur, data science institute in nagpur, data science course fees in nagpur. No AI or FDE page
 * exists in Nagpur (links.ts).
 *
 * Live page claims (data/datascience__india__data-science-course-training-in-nagpur.json, read 9 Dec 2026):
 * CARRIED
 * - IBM certifications (course completion and project certificates): kit certificates (IBM course completion,
 *   capstone). Client, 10 Dec 2026: no other institute is tied to this program on data science pages.
 * - 1:1 doubt sessions: modes and why cards.
 * - 12+ / 10-12+ real-time projects in your domain, project-based learning as the USP: written as the course fact "8 to
 *   15 live industry projects and 2 to 3 capstones" (the count depends on the elective).
 * - Six domain electives (live brochure list kept by the kit): domain section, why cards.
 * - Career support for learners with 70% in tasks, six 1:1 mock interviews, resume and LinkedIn help, counsellors to
 *   reach with questions: placement lead, bullets and why cards.
 * - 350+ leading MNCs and unicorn startups (hiring partners): kit stats and placement bullets.
 * - 1000+ alumni working soon after the course; 300+ in data science leadership or manager roles after the managers
 *   program: placement lead (attributed to that program, as the live page does).
 * - Weekday or weekend batches, recordings for missed classes, mentors reachable between classes: modes and centre.
 * - ₹1,20,000 + 18% GST, no-cost EMI within 12 months, up to 25% scholarship: kit fee block, answer, join, FAQ.
 * - MS Excel, Python, SQL, Power BI, Tableau, ML, NLP, deep learning: kit modules and tools.
 * - Project cards (Samsung, IBM HR, Amazon, BMW), stories band (9K+, 175%), reviews, support block: kept by the kit.
 * LEFT OUT
 * - "Classroom and online", "online or offline sessions", "hybrid learning facility": no Learnbay centre in Nagpur; the
 *   page says so and points to the Pune lab.
 * - "Course completion and project certificates from IBM and MS", "IBM & MS" certifications: this program's
 *   certificates are IBM course completion and capstone (course-ds.ts); no Microsoft.
 * - "100% job and placement support": no course can guarantee a job.
 * - "450+ MNCs" (partnership line): conflicts with 350+ hiring partners.
 * - Duration "9-13 months": 13 months is the master's program; this program is 9 months.
 * - Early-bird 15-20% discount, interest-free loans, refund, 1-year job assistance, mentor change, 24/7 support FAQs:
 *   shared questions, answered on the DS India hub linked from the FAQ.
 * - "Best" in the title and H1: "best" belongs to the comparison blogs.
 */
// Sources, each read on 9 Dec 2026
// Nagpur Today, 19 Feb 2026: MIHAN IT-SEZ hosts Infosys, TCS, HCL Technologies and Tech Mahindra, plus Hexaware,
// GlobalLogic and Infocepts; Virtual Galaxy took 8,000 sq ft more at the Central Facility Building, Essent applying for
// 8,000 sq ft; "around 150 new jobs", preference to Vidarbha candidates; non-SEZ plots almost exhausted
const NT = "https://www.nagpurtoday.in/mihan-it-sez-expansion-to-create-150-jobs-as-two-it-firms-scale-up/";
// People Matters, 3 Oct 2025: Maharashtra GCC Policy aims for 400 new centres and 4 lakh high-skilled jobs over five
// years; names Nashik, Nagpur and Chhatrapati Sambhajinagar for expansion beyond Mumbai and Pune; capital subsidies of
// ₹10 crore, ₹20 crore and ₹50 crore by unit size
const PM = "https://www.peoplematters.in/news/economy-policy/maharashtra-approves-gcc-policy-to-set-up-400-centres-create-4-lakh-jobs-46662";
// Indeed India, live page on 9 Dec 2026: header "25 Data Scientist Job Vacancies in Nagpur"; Accenture, HCLTech,
// i4Systems Services, Tantransh Solutions among employers
const INDEED = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Indeed India, live page on 9 Dec 2026: header "25 Data Analyst Job Vacancies in Nagpur"; HCLTech, Vithoba Healthcare
// and Research (MIS: Python for cleaning and automation, pivot tables), Karan Communications (demand forecasting,
// predictive modelling), Prestige Track (data analyst / AI engineer: preparing datasets, analysing model outputs),
// Walbrosoft (business analyst)
const INDEED_DA = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Taggd, "Data Science Jobs in India 2026" (Nov 2025): the national salary bands in DS_COURSE.salary
const TAGGD = "https://taggd.in/blogs/data-science-jobs/";
// Second round, each read on 9 Dec 2026
// Nagpur Today, 15 Dec 2025: CM Fadnavis told the legislature all six of the IT "Big Six" operate in MIHAN; 31 companies
// operational, 22 more to begin shortly; indirect employment for around 1.27 lakh people
const MIHAN = "https://www.nagpurtoday.in/new-nagpur-modelled-on-bkc-to-generate-over-5-lakh-jobs-fadnavis/";
// Nagpur Today, 20 Apr 2026: feeder bus from Khapri Metro Station to MIHAN employers (TCS, AIIMS Nagpur, National Cancer
// Institute, Tech Mahindra, Infosys) since July 2024; HCL Technologies and KC Overseas Education asked for more trips; 15 buses
// on 226 trips, 5 to 6 more under consideration
const FEEDER = "https://www.nagpurtoday.in/mihan-sez-sees-surge-in-public-transport-demand-companies-seek-more-feeder-bus-trips";
// India Briefing, 31 Jul 2023: Maharashtra IT/ITeS Policy 2023; Zone I = municipal corporation areas in Mumbai and the Pune
// Metropolitan Region; 100% exemption on listed instruments for new IT park units outside Zone I vs 50-75% inside it; targets
// 3.5 million jobs and ₹1 trillion exports
const MHIT = "https://www.india-briefing.com/news/maharashtras-it-ites-policy-2023-key-points-for-foreign-investors-in-india-29107.html";
// Projects-in-demand table, each read on 10 Dec 2026
// Nagpur Today, Jul 2025: MIHAN SEZ aviation MRO; Air India Engineering Services and Indamer Aviation already run MRO units
const MRO = "https://www.nagpurtoday.in/reliance-defence-to-set-up-nagpurs-first-military-aircraft-mro-at-mihan-sez/";
// Construction World, Mar 2026: Coal Minister reviewed Western Coalfields (WCL) at Nagpur, including digital monitoring
const WCL = "https://www.constructionworld.in/policy-updates-and-economic-news/coal-minister-inaugurates-projects-and-reviews-wcl-in-nagpur/88338";
// MOIL official site (live): MOIL Bhawan, Katol Road, Nagpur (registered and head office)
const MOIL = "https://www.moil.nic.in/";
// Construction World, Mar 2026: CWC and MADC to build a logistics park in MIHAN
const CWC = "https://www.constructionworld.in/urban-infrastructure/warehouse-and-logistics/cwc-and-madc-to-build-logistics-park-in-mihan/88829";
// Tribune India (ANI), Apr 2025: commercial operations begin at the Multi-Modal Logistics Park in Nagpur (Sindi)
const MMLP = "https://www.tribuneindia.com/news/business/commercial-operations-begin-at-multi-modal-logistic-park-in-nagpur/amp";
// News On AIR, Feb 2026: AIIMS Nagpur first public hospital in Maharashtra with complete NABH accreditation
const AIIMS = "https://www.newsonair.gov.in/aiims-nagpur-becomes-first-public-hospital-in-maharashtra-to-secure-complete-nabh-accreditation";
// Nagpur Today, Apr 2026: Premji Invest backs NewEra Hospitals, which runs hospitals in Nagpur
const NEWERA = "https://www.nagpurtoday.in/premji-invest-backs-newera-hospitals-to-expand-quality-quaternary-care-in-maharashtra/";
// UNI, Sep 2026: Butibori emerging as an industrial growth hub, including Avaada's solar manufacturing
const BUTIBORI = "https://www.uniindia.com/west-india/butibori-emerging-as-mahas-industrial-growth-hub/186282";
// Free Press Journal, Mar 2026: Waaree Energies launches a 10 GW ingot-wafer facility in Nagpur
const WAAREE = "https://www.freepressjournal.in/business/waaree-energies-launches-10-gw-ingot-wafer-facility-in-nagpur-with-6200-crore-investment";
export const DS_NAGPUR_CITY = {
    course: "ds",
    place: "india",
    slug: "data-science-course-training-in-nagpur",
    city: "Nagpur",
    key: "nagpur",
    locality: "Nagpur",
    region: "Maharashtra",
    centre: null,
    title: "Data Science Course in Nagpur, Fees and Syllabus | Learnbay",
    description: "Data science course in Nagpur by Learnbay: live online classes, domain projects, IBM certification, placement help. ₹1,20,000 + GST, no-cost EMI.",
    ogDescription: "Vidarbha's professionals and graduates can learn data science live online: statistics, Python, ML and GenAI on domain projects, IBM and capstone certificates and placement help.",
    keywords: [
        "data science course in Nagpur",
        "data science courses in Nagpur",
        "data science training in Nagpur",
        "data science institute in Nagpur",
        "data science course fees in Nagpur",
    ],
    updated: "2026-12-10",
    h1: "Data Science Course in Nagpur",
    h1Span: "with Domain Electives and Live Projects",
    reviewShuffle: 55,
};
const C = DS_NAGPUR_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI Program · Live Online in Vidarbha",
        lede: [
            "Learnbay's live ",
            k("data science course in Nagpur"),
            " is for professionals and graduates across Vidarbha. Mentors teach Python, statistics, machine learning and GenAI in real time, and then you build projects in the industry you know.",
        ],
    },
    answer: "Learnbay's data science course in Nagpur runs live online for 9 months as the Data Science and GenAI Program. Modules span Python, SQL, statistics, ML, Power BI and GenAI, on domain projects. It costs ₹1,20,000 + GST, payable on no-cost EMI over 6, 9 or 12 months, and you also earn an IBM course completion certificate and a capstone certificate.",
    about: {
        h2: "Data Science Course in Nagpur: The Short Version",
        intro: ["Learnbay has no Nagpur classroom; instead, every batch is taught live online, whether you log in from Dharampeth or MIHAN. Three projects anchor your portfolio:"],
        outcomes: [
            { icon: "zap", title: "A demand forecasting model", body: "Time-series forecasts that plan stock or staffing." },
            { icon: "file", title: "A SQL and Tableau report", body: "Clean data, clear charts and one recommendation." },
            { icon: "rocket", title: "A GenAI analytics helper", body: "An LLM tool that answers plain-English data questions." },
        ],
        note: [
            k("Local signal:"),
            " MIHAN's IT SEZ hosts Infosys, TCS, HCLTech and Tech Mahindra, along with Hexaware, GlobalLogic and InfoCepts (",
            src("Nagpur Today, Feb 2026", NT),
            ").",
        ],
        careerH2: "Can You Build a Data Science Career in Nagpur?",
        career: [
            [
                "Yes, with portfolio work to show. Maharashtra's GCC Policy aims for 400 new capability centres and 4 lakh skilled jobs in five years, and names Nagpur among the cities it wants to grow beyond Mumbai and Pune (",
                src("People Matters, Oct 2025", PM),
                ").",
            ],
            [
                "MIHAN is also still expanding. In February 2026, two IT firms took more space there, adding about 150 jobs with preference for Vidarbha candidates (",
                src("Nagpur Today, Feb 2026", NT),
                ").",
            ],
            ["Thinking long term? Read ", link("which domains pair well with data science and AI", "/blogs/best-domains-for-data-science-and-ai"), "."],
        ],
        stats: [
            { value: "400", label: "new GCCs targeted by Maharashtra's policy" },
            { value: "150", label: "new MIHAN IT jobs announced, Feb 2026" },
            { value: "129%*", label: "average salary hike, Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} Policy and MIHAN figures describe the market, not Learnbay outcomes.`,
    },
    modes: {
        h3: "Weekday or Weekend: Choose Your Nagpur Batch",
        intro: "Both batches cover identical modules with the same mentor team. So choose the slot that leaves your working day clear.",
        weekday: ["Monday-Thursday evenings, around 10 live hours", "One-to-one doubt clearing with mentors", "Recorded sessions for any class you miss"],
        weekend: ["Saturday-Sunday mornings, around 8 live hours", "Mentor reviews of your domain projects", "Three-year Flexi Pass for later batches"],
        third: ["Attend from anywhere in Nagpur or Vidarbha", "Closest optional lab: Pune, Viman Nagar"],
    },
    join: {
        h2: "Your Path to Enrolment from Nagpur",
        steps: [
            [k("Join a demo session:"), " see a class live, then talk through batches, fees and EMI with a counsellor."],
            [k("Assess your skills:"), " a short online test, about 10 minutes, shows your starting point."],
            [k("Plan with a counsellor:"), " your background decides your elective and learning plan; scholarships of up to 25% are also set here."],
            [k("Secure your seat:"), " pick a batch, then pay ₹1,20,000 + GST in one go or over 6, 9 or 12 months on no-cost EMI."],
        ],
        hours: "Classes: weekday evenings, Monday to Thursday, 8:00-10:30 PM IST, or weekend mornings, Saturday and Sunday, 8:00 AM-12:00 PM IST. Also keep a few hours aside for projects.",
    },
    why: {
        h2: "Reasons Nagpur Learners Choose Learnbay",
        intro: [
            [
                "Employers at MIHAN and in the city ask what you have built. So Learnbay's ",
                k("data science training in Nagpur"),
                " answers that with 8 to 15 live industry projects and 2 to 3 capstones, set in your chosen domain.",
            ],
        ],
        cards: [
            { icon: "layers", title: "Learn in your domain", body: "Six electives, so your projects match your industry." },
            { icon: "rocket", title: "Capstones that count", body: "2 to 3 capstones with a dedicated project mentor." },
            { icon: "users", title: "Small live batches", body: "25 seats, live teaching and 1:1 doubt sessions." },
            { icon: "infinity", title: "Access for three years", body: "Flexi Pass: move to a later live batch any time." },
            { icon: "briefcase", title: "Career Service Pro", body: "Six 1:1 mock interviews with resume and LinkedIn help." },
            { icon: "award", title: "IBM certification", body: "An IBM course completion certificate, plus a capstone certificate." },
        ],
        whoH3: "Who Is This Course For in Nagpur?",
        who: [
            { icon: "cpu", title: "IT professionals at MIHAN", body: "Engineers and testers who want data science roles." },
            { icon: "briefcase", title: "Logistics and manufacturing staff", body: "Supply chain, plant and operations people with data to use." },
            { icon: "brain", title: "Graduates from any stream", body: "Python taught from scratch, with extra coding help." },
        ],
        whoMore: [
            "Prefer analytics with GenAI and lighter coding? Try ",
            link("Data Analytics with Generative AI", "/artificial-intelligence/generative-ai-analytics-course"),
            ". Already working with data? Look at the ",
            link("Advanced Data Science Program", "/datascience/advance-data-science-certification-courses"),
            ".",
        ],
        fitH3: "Does This Course Match Your Goals?",
        fit: {
            yes: ["You are aiming for a data role, local or remote", "8-10 hours a week is time you can guard", "You prefer hands-on projects to theory", "You want proof of skill for interviewers"],
            no: ["You want a placement promise up front", "You only learn from recorded lessons", "You cannot meet regular project deadlines"],
        },
        vsH3: "Learnbay and a Typical Data Science Course, Side by Side",
    },
    domain: {
        h2: "Domain Electives for Nagpur Professionals",
        intro: ["Nagpur's work spans IT services, logistics, energy and manufacturing. So choosing one of six electives lets you practise data science on problems from that world, with a counsellor's help."],
    },
    cert: { h2: "Certificates You Earn", lead: "The program awards two certificates, so your CV shows both the course and your capstone:" },
    syllabus: {
        h2: "Inside the Data Science Syllabus",
        intro: "It opens with Python, regex and Pandas, then covers statistics, machine learning, NLP and GenAI, and ends with SQL, MongoDB, Power BI and Spark. So click a module to see its topics.",
        bodies: [
            "Three days to meet mentors and set goals, then see which data roles Nagpur and remote employers want.",
            "Python for analysts: syntax, loops, functions, exceptions and OOP, then NumPy, Pandas and plotting libraries.",
            "The maths and models behind AI: regression and classification first, then neural networks, NLP and the BERT transformer.",
            "Working with LLMs: Hugging Face models, prompts, RAG pipelines and fine-tuning, then GANs, VAEs and LLMOps with Azure OpenAI.",
            "Agents that take actions: AutoGen, CrewAI, LangGraph and MCP first, then ethics, safety and AWS Bedrock deployment.",
            "Probability, EDA and hypothesis tests, then the full machine learning toolkit up to forecasting for logistics data.",
            "Text analytics in depth: preprocessing and embeddings first, then transformers, text classification and topic models.",
            "Power BI and Tableau from data preparation to DAX dashboards, because Nagpur MIS posts ask for that reporting skill.",
            "SQL fundamentals and advanced queries, then MongoDB, so you can fetch and reshape data on your own.",
            "Hadoop and Spark basics and tools, so logs and transactions at scale stay workable.",
        ],
    },
    local: {
        h2: "Data Science from Nagpur: MIHAN, Local Hiring and Your Week",
        blocks: [
            { k: "p", r: ["Nagpur sits at the centre of India and at the heart of Vidarbha's job market. So here you will find the employers hiring for data skills, what their posts ask for, and how to study without giving up your job."] },
            { k: "h3", t: "MIHAN and the City's IT Employers" },
            {
                k: "p",
                r: [
                    "Most large IT employers in Nagpur work out of the MIHAN SEZ near the airport. Infosys, TCS, HCLTech and Tech Mahindra are there, with Hexaware, GlobalLogic and InfoCepts (",
                    src("Nagpur Today, Feb 2026", NT),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Demand for space is also high. For example, Virtual Galaxy took another 8,000 sq ft at the Central Facility Building, Essent applied for the same again, and non-SEZ plots are almost used up (",
                    src("Nagpur Today, Feb 2026", NT),
                    ").",
                ],
            },
            { k: "h3", t: "What Nagpur Data Job Posts Asked For" },
            {
                k: "p",
                r: [
                    "Indeed listed 25 data analyst vacancies in Nagpur on 9 December 2026, from HCLTech to healthcare and telecom businesses (",
                    src("Indeed, Dec 2026", INDEED_DA),
                    "). The data scientist page also showed 25, with Accenture and HCLTech among employers (",
                    src("Indeed, Dec 2026", INDEED),
                    ").",
                ],
            },
            {
                k: "table",
                caption: "Sample Nagpur data openings from Indeed, 9 Dec 2026; employers' needs, not Learnbay placement data",
                head: ["Role", "Example employer", "What the post asked for"],
                rows: [
                    ["Data analyst", "Karan Communications", "Demand forecasting and predictive modelling on historical data"],
                    ["MIS executive", "Vithoba Healthcare and Research", "Python for cleaning and automation; pivot tables and reports"],
                    ["Data analyst / AI engineer", "Prestige Track", "Preparing datasets and analysing model outputs"],
                    ["Business analyst", "Walbrosoft", "Analysis, requirement gathering, project management"],
                ],
            },
            { k: "note", r: ["Job board numbers and names move daily. So they show market demand, not where Learnbay learners have been placed."] },
            { k: "p", r: ["Notice how many of these posts mix analysis with Python and modelling. For example, even MIS roles in Nagpur asked for Python automation, and one analyst post centred on forecasting."] },
            { k: "h3", t: "Matching Nagpur Posts to the Program" },
            {
                k: "table",
                head: ["Skill in local posts", "Where the program teaches it"],
                rows: [
                    ["Python for cleaning and automation", "Python for GenAI: core and advanced Python, Pandas"],
                    ["Demand forecasting, predictive models", "Statistics and Machine Learning: time series and classical forecasting"],
                    ["Pivot tables, MIS reports, dashboards", "Data Analytics and Visualization Tools: Power BI and Tableau"],
                    ["Preparing datasets for AI models", "Foundation for GenAI and the Generative AI module"],
                    ["Pulling data from systems", "Database Management Systems: SQL and MongoDB"],
                ],
            },
            { k: "h3", t: "Maharashtra's GCC Push and Nagpur" },
            {
                k: "p",
                r: [
                    "Maharashtra's GCC Policy offers one-time capital subsidies of ₹10 crore, ₹20 crore or ₹50 crore depending on unit size (",
                    src("People Matters, Oct 2025", PM),
                    "). Also, Nagpur is one of three cities named for growth outside Mumbai and Pune.",
                ],
            },
            { k: "p", r: ["A policy is a plan, not a list of new jobs. But if capability centres do follow, they will need analysts and data scientists who already live in Vidarbha."] },
            { k: "h3", t: "A Study Week for a Nagpur Professional" },
            { k: "p", r: ["The weekday batch starts at 8:00 PM IST, after the drive back from MIHAN or Butibori. The weekend batch, however, runs on Saturday and Sunday mornings from 8:00 AM to 12:00 PM IST."] },
            {
                k: "ul",
                items: [
                    ["Four weekday evenings or two weekend mornings of live class"],
                    ["One short session to revise a recording and note your doubts"],
                    ["A block at the weekend for your domain project"],
                    ["A mentor review before each project goes into your portfolio"],
                ],
            },
            { k: "p", r: ["Budget 8-10 hours weekly, all told. Still, a heavy month at work need not derail you: retake the module with a later batch, which the 3-year Flexi Pass allows."] },
            { k: "h3", t: "Project Ideas from Vidarbha's Industries" },
            { k: "p", r: ["The official briefs follow your elective. But these are practice ideas learners here can also build with what the syllabus teaches:"] },
            {
                k: "cards",
                items: [
                    { icon: "layers", title: "Warehouse demand forecast", body: "Predict weekly orders for a logistics hub near MIHAN." },
                    { icon: "zap", title: "Orange crop price model", body: "Regression on mandi arrivals and prices across the season." },
                    { icon: "file", title: "Hospital MIS dashboard", body: "Automate a Python pipeline into a Power BI daily report." },
                    { icon: "cpu", title: "Power plant sensor alerts", body: "Spot unusual turbine or boiler readings with anomaly detection." },
                    { icon: "chat", title: "Telecom complaint sorter", body: "Classify customer complaints by issue with NLP." },
                    { icon: "brain", title: "Policy Q&A assistant", body: "Retrieval-augmented chat over company manuals for frontline staff." },
                ],
            },
            { k: "h3", t: "MIHAN's Space Squeeze and Smaller Firms" },
            {
                k: "p",
                r: [
                    "Industrial associations have asked for around 40% of the SEZ area to be converted to non-SEZ land, so small and medium units can set up (",
                    src("Nagpur Today, Feb 2026", NT),
                    "). If that happens, then Nagpur could see more mid-size tech firms.",
                ],
            },
            { k: "p", r: ["Smaller firms often hire one or two data people who handle everything from SQL pulls to dashboards to a first model. So a broad program prepares you for that kind of all-round role."] },
            { k: "h3", t: "Typical Routes into Data from Nagpur Jobs" },
            { k: "p", r: ["Learners in Vidarbha tend to start from one of these points:"] },
            {
                k: "ul",
                items: [
                    [k("IT services engineer at MIHAN:"), " Python and SQL come quickly, so there is more room for statistics, machine learning and GenAI."],
                    [k("MIS or operations executive:"), " the analytics and Power BI modules turn manual reports into automated ones, and forecasting then adds prediction."],
                    [k("Logistics, energy or plant professional:"), " pick the matching elective, then build models on the data your work already produces."],
                ],
            },
            { k: "p", r: ["Fresh graduates are also welcome. Coding starts from the ground up, with additional support for anyone who has not programmed before."] },
            { k: "p", r: ["Whichever route you take, aim to finish with projects you can explain line by line. After all, Nagpur interviewers tend to probe how you built something, not just what tools you used."] },
            { k: "h3", t: "Areas Learners Join From" },
            { k: "p", r: ["Learners log in from Dharampeth, Sitabuldi, Civil Lines, Manish Nagar, Wardha Road and MIHAN, and from Amravati, Wardha and Chandrapur. Still, it is one live batch for all of them."] },
            { k: "p", r: ["Learnbay has no Nagpur centre. Instead, the nearest optional lab is in Pune, at Viman Nagar, an overnight train or a short flight away."] },
            { k: "h3", t: "Staying in Nagpur, Applying Widely" },
            { k: "p", r: ["You can study here and still apply to teams in Pune, Mumbai or abroad. Many data roles now accept hybrid or remote staff, and placement assistance also covers them."] },
            { k: "p", r: ["Clear 70% in assessments and then Career Service Pro follows, with six practice interviews one to one, help on your CV and LinkedIn, and referrals into 350+ hiring partners."] },
            { k: "h3", t: "MIHAN by the Numbers" },
            {
                k: "p",
                r: [
                    "In December 2025, Chief Minister Devendra Fadnavis told the state legislature that all six of the IT sector's Big Six operate in MIHAN. He put the count at 31 operational companies, with 22 more about to start (",
                    src("Nagpur Today, Dec 2025", MIHAN),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "He also linked MIHAN's IT firms to indirect employment for around 1.27 lakh people (",
                    src("Nagpur Today, Dec 2025", MIHAN),
                    "). Indirect work includes the services that grow around campuses, so read it as a broad signal, not a headcount.",
                ],
            },
            { k: "note", r: ["Figures from statements and news reports describe Nagpur's market. So they are not Learnbay placement numbers."] },
            { k: "h3", t: "Khapri Metro, Feeder Buses and the MIHAN Commute" },
            {
                k: "p",
                r: [
                    "Since July 2024, a Maha Metro and municipal feeder bus has linked Khapri Metro Station with MIHAN employers, among them TCS, Tech Mahindra, Infosys and AIIMS Nagpur (",
                    src("Nagpur Today, Apr 2026", FEEDER),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "In April 2026, HCL Technologies asked for more trips, citing staff reliance on public transport. The service then ran 15 buses on 226 trips, with 5 to 6 more under review (",
                    src("Nagpur Today, Apr 2026", FEEDER),
                    ").",
                ],
            },
            { k: "p", r: ["A metro plus a feeder bus takes time at both ends of the day. But with class online from 8 PM IST, you reach home, eat and log in, with no second journey into Sitabuldi."] },
            { k: "h3", t: "Maharashtra's IT Policy Outside Mumbai and Pune" },
            {
                k: "p",
                r: [
                    "Maharashtra's IT/ITeS Policy 2023 defines Zone I as the municipal corporation areas of Mumbai and the Pune Metropolitan Region, which leaves Nagpur outside it (",
                    src("India Briefing, Jul 2023", MHIT),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "New units in IT parks outside Zone I can claim a 100% exemption on listed instruments such as lease deeds, against 50% to 75% inside it. The policy targets 3.5 million jobs statewide (",
                    src("India Briefing, Jul 2023", MHIT),
                    ").",
                ],
            },
            { k: "p", r: ["Read alongside the GCC Policy above, the direction is plain: the state is using incentives to pull tech firms beyond its two biggest cities, and Nagpur is on the list."] },
            { k: "h3", t: "A Live-Online Week Around a MIHAN or Butibori Day" },
            { k: "p", r: ["Here is one way an engineer who leaves MIHAN at about 6 PM could organise a weekday-batch week. It is an illustration, so adjust it to your own roster."] },
            {
                k: "table",
                caption: "Illustrative plan; weekday batch classes run from 8 PM to 10:30 PM IST, Monday to Thursday",
                head: ["When", "What happens"],
                rows: [
                    ["6:00 to 7:15 PM", "Feeder bus and metro, or the drive home along Wardha Road"],
                    ["7:15 to 7:55 PM", "Dinner and a five-minute look at today's topic"],
                    ["8:00 to 10:30 PM, four weeknights", "Live class with the mentor; doubts cleared in the session"],
                    ["Friday evening", "Nothing scheduled; replay one recording only if needed"],
                    ["Saturday morning", "A focused project block of two to three hours"],
                    ["Sunday", "Assignments finished and uploaded for mentor review"],
                ],
            },
            { k: "p", r: ["Plant engineers in Butibori or Hingna on rotating shifts may prefer the weekend batch instead. Its classes meet on Saturday and Sunday mornings, so weekdays stay open for practice."] },
            { k: "p", r: ["Nagpur summers are harsh, and the heat can sap evening focus. So in April and May, many learners may find early-morning revision easier than late-night practice."] },
            { k: "h3", t: "How to Read a Nagpur Job Listing" },
            { k: "p", r: ["Read the listing below as practice. It is modelled on Nagpur's analyst and MIS posts this month."] },
            { k: "note", r: [k("Sample listing:"), " Data Analyst, healthcare group, Nagpur. 0-2 years. Python for cleaning and automation, pivot tables, SQL. Monthly MIS for hospital units. Forecasting a plus. Marathi or Hindi helpful."] },
            {
                k: "ul",
                items: [
                    [k("Must-haves:"), " Python automation, pivots and SQL. So bring a project that turns a messy export into a clean monthly report."],
                    [k("The plus point:"), " forecasting. For example, a time-series model of patient visits would make you memorable."],
                    [k("The audience:"), " hospital unit heads. So expect to show a dashboard and explain it without jargon."],
                    [k("Language:"), " Marathi or Hindi helps here, so mention it on your CV if you speak either."],
                    [k("Experience band:"), " 0-2 years. But a strong portfolio can stand in for missing job history."],
                ],
            },
            { k: "p", r: ["Collect three real Nagpur postings and do the same breakdown. Your counsellor can then map each gap to a module."] },
            { k: "h3", t: "From Today's Vidarbha Job to a Data Role" },
            {
                k: "table",
                caption: "Typical directions, not promises; your projects, persistence and hiring demand decide the outcome",
                head: ["Job now", "A sensible first data role", "Modules to prioritise", "One project to show"],
                rows: [
                    ["Engineer at a MIHAN IT services firm", "ML engineer, then data scientist", "Machine learning, NLP, GenAI and agents", "A ticket routing model"],
                    ["MIS executive at a hospital or school group", "MIS or business analyst", "Python, SQL, Power BI", "An automated monthly MIS"],
                    ["Engineer at a thermal power or coal unit", "Operations data analyst", "Statistics, anomaly detection", "A boiler reading alert model"],
                    ["Warehouse or transport supervisor", "Supply chain analyst", "Forecasting, Power BI", "A route-wise demand forecast"],
                    ["Bank or co-operative bank officer", "Credit analyst", "Statistics, classification", "A loan repayment risk model"],
                    ["Agri-business or cotton trade staff", "Commodity data analyst", "Time series, SQL", "A cotton price outlook"],
                ],
            },
            { k: "h3", t: "Stay in Nagpur, or Relocate to Pune, Hyderabad or Bengaluru?" },
            { k: "p", r: ["Nagpur's central location cuts both ways. Hyderabad, Pune and Bengaluru are all reachable, yet MIHAN's growth gives you more reasons to stay than before."] },
            {
                k: "ul",
                items: [
                    [k("Staying:"), " MIHAN's IT firms, hospitals and logistics companies hire locally, and living costs also stay lower."],
                    [k("Hybrid with a Pune or Mumbai team:"), " a few office days a month can be enough for some roles. So ask about it during interviews."],
                    [k("Relocating:"), " worth it for specialist ML or research teams that have no Nagpur desk."],
                ],
            },
            { k: "p", r: ["Placement assistance supports each route, including remote roles. So you can apply wide, compare offers, then choose."] },
            { k: "h3", t: "Further Vidarbha Project Ideas" },
            { k: "p", r: ["Use these as sparks only. They are not past learners' work, and your elective still sets the official briefs."] },
            {
                k: "cards",
                items: [
                    { icon: "layers", title: "Cotton price outlook", body: "Forecast Vidarbha cotton prices from arrivals, rain and past seasons." },
                    { icon: "zap", title: "Heatwave power demand", body: "Model city electricity demand against summer temperature spikes." },
                    { icon: "file", title: "Metro ridership report", body: "A Power BI view of station-level trips by month and weekday." },
                    { icon: "cpu", title: "Tiger reserve footfall", body: "Predict safari bookings at nearby reserves by season and holiday." },
                    { icon: "chat", title: "Marathi-Hindi complaint tagger", body: "Classify civic complaints written in Marathi, Hindi or English." },
                    { icon: "brain", title: "Freight paperwork agent", body: "An agent that reads e-way bill exports and flags mismatches." },
                ],
            },
            { k: "h3", t: "Interview Preparation for Nagpur Employers" },
            { k: "p", r: ["Services firms at MIHAN and local businesses test different things. So prepare for both a client-style round and a hands-on technical round."] },
            {
                k: "ul",
                items: [
                    [k("Technical round:"), " Python cleaning code, a SQL join and a quick chart, explained as you type."],
                    [k("Model round:"), " how you split data, which metric you chose and then why."],
                    [k("Client round:"), " how you would present a forecast that disagrees with a manager's gut feel."],
                    [k("Local round:"), " for hospitals or logistics firms, what their monthly numbers mean in daily work."],
                ],
            },
            { k: "p", r: ["Map each of these to one of your six 1:1 mock interviews, and also ask your mentor for blunt feedback after each."] },
            { k: "h3", t: "A Nagpur Learner's Pre-Enrolment Checklist" },
            {
                k: "ol",
                items: [
                    ["Check that home internet, with a mobile backup, survives a long video session."],
                    ["Pick the batch your shift allows: weeknights or weekend mornings."],
                    ["Bookmark three live Nagpur postings and circle the repeated skills."],
                    ["Shortlist an elective: healthcare, supply chain, BFSI or another."],
                    ["Reserve 8-10 hours weekly, starting with a fixed Saturday block."],
                    ["Raise no-cost EMI and scholarship questions with your counsellor."],
                    ["Attend one entire demo class before paying."],
                ],
            },
            { k: "p", r: ["Ganeshotsav and Diwali can crowd the calendar in Vidarbha. So mark them now, and remember the Flexi Pass if a module slips."] },
            { k: "h3", t: "A Word with Your MIHAN Team Lead" },
            { k: "p", r: ["Studying in your own time needs no approval. Still, a quick chat with your lead can save clashes, particularly on accounts with late client calls."] },
            {
                k: "ul",
                items: [
                    [k("Name the nights:"), " say that four weeknights from 8 PM are booked, and ask for calls to land before then."],
                    [k("Offer something back:"), " a cleaner status dashboard for the team, built once the Power BI module is done."],
                    [k("Plan the crunch:"), " agree in advance how you will handle a release week that collides with class."],
                ],
            },
            { k: "p", r: ["Keep client and company data out of your coursework. Instead, public datasets or synthetic lookalikes work just as well for learning, and carry no risk."] },
            { k: "h3", t: "What to Ask Before You Pay" },
            { k: "p", r: ["The demo class and counsellor call are where doubts should end. So take these questions with you:"] },
            {
                k: "ul",
                items: [
                    ["Who reviews my projects online, and how long does feedback take?"],
                    ["Which elective fits logistics, energy or hospital work?"],
                    ["If my MIHAN shift changes, can I rejoin a later batch for the module I miss?"],
                    ["Do referrals cover Pune, Hyderabad and remote openings as well as Nagpur?"],
                ],
            },
            { k: "p", r: ["Jot the replies down as you go. Then seeing them on paper later in the week makes the final decision far calmer."] },
            { k: "h3", t: "The First Three Months for a MIHAN Engineer" },
            { k: "p", r: ["An IT services engineer brings coding habits, so the early modules move faster. Still, the bands below are approximate and only show one possible rhythm."] },
            {
                k: "table",
                caption: "Illustrative; the live batch schedule decides actual timing",
                head: ["Roughly when", "Module", "A milestone worth hitting"],
                rows: [
                    ["First days", "Induction and orientation", "Tools installed and a target role written down"],
                    ["Next six weeks or so", "Python for GenAI", "A clean Pandas pipeline over a public logistics dataset"],
                    ["Month three", "Foundation for GenAI", "A classification model with a confusion matrix you can explain"],
                    ["Every weekend", "Project block", "One small, reviewed step on your elective project"],
                ],
            },
            { k: "p", r: ["Use the speed you gain in Python to go deeper on statistics, because that is where many developers find their real gaps."] },
            { k: "h3", t: "Being Visible to Nagpur Hiring Teams" },
            { k: "p", r: ["MIHAN recruiters and local business owners rarely have time to dig. So put your proof where it takes one click to find."] },
            {
                k: "ul",
                items: [
                    [k("Portfolio link on the CV:"), " right under your name, pointing to three finished projects."],
                    [k("Short project write-ups:"), " problem, data, method and result, each in two or three sentences."],
                    [k("Local framing:"), " where you can, show logistics, healthcare or energy data, since those sectors run large operations in Vidarbha."],
                ],
            },
            { k: "p", r: ["Bring these to the Career Service Pro resume and LinkedIn sessions, where a mentor can tighten them before referrals begin."] },
            { k: "h3", t: "Checking an Offer Before You Say Yes" },
            { k: "p", r: ["A first data offer is exciting, but it deserves a careful read. So before accepting a Nagpur or remote role, get clear answers on a few points:"] },
            {
                k: "ul",
                items: [
                    ["Will the work be mostly reporting, mostly modelling, or a real mix of both?"],
                    ["Is the role in MIHAN, in the city, hybrid with Pune, or fully remote?"],
                    ["Who reviews your work, and is there a senior data person on the team?"],
                    ["What shift timings apply, including during client releases?"],
                ],
            },
            { k: "p", r: ["The answers matter more than the title. For example, a role labelled analyst with a strong mentor can teach more than a grander title with no one to learn from."] },
            { k: "h3", t: "Mines, Hangars and Hospitals: Nagpur's Non-IT Data Work" },
            {
                k: "p",
                r: ["Nagpur's data jobs reach well beyond MIHAN's IT campuses. For example, Air India Engineering Services and Indamer Aviation already run aircraft MRO units in the MIHAN SEZ (", src("Nagpur Today, Jul 2025", MRO), "), and the Coal Minister reviewed Western Coalfields' projects in Nagpur (", src("Construction World, Mar 2026", WCL), ")."],
            },
            {
                k: "p",
                r: ["Healthcare is growing too. AIIMS Nagpur became the first public hospital in Maharashtra with complete NABH accreditation (", src("News On AIR, Feb 2026", AIIMS), "), while a logistics park by CWC and MADC is planned inside MIHAN (", src("Construction World, Mar 2026", CWC), ")."],
            },
            { k: "p", r: ["So a Nagpur portfolio can point at mine output, aircraft checks, patient flow or freight instead of generic samples. The table in the projects section maps each of these industries to the program."] },
            {
                k: "p",
                r: ["Freight is already moving through new hubs. Commercial operations began at the Multi-Modal Logistics Park at Sindi (", src("Tribune India, Apr 2025", MMLP), "), and MOIL runs its manganese business from MOIL Bhawan on Katol Road (", src("MOIL", MOIL), ")."],
            },
            {
                k: "p",
                r: ["Butibori is turning into a solar belt too. Waaree Energies launched a 10 GW ingot-wafer facility in Nagpur (", src("FPJ, Mar 2026", WAAREE), "), and Avaada is part of the same industrial push (", src("UNI, Sep 2026", BUTIBORI), ")."],
            },
            { k: "p", r: ["Each of these plants records yield, downtime and defects every shift. So a quality or forecasting capstone built on similar public data speaks directly to Vidarbha's newest employers."] },
        ],
    },
    genai: {
        h2: "Generative AI and Agentic AI for Data Scientists",
        body: [
            ["LLMs are now part of everyday analysis. So the GenAI module teaches prompting, embeddings, RAG pipelines and fine-tuning. It also touches image generation with Stable Diffusion and Flux."],
            [
                "Then you build agents that take actions, using LangGraph, CrewAI, AutoGen and MCP. Our guide to ",
                link("agentic AI projects that get you hired", "/blogs/agentic-ai-projects-that-get-you-hired"),
                " shows what employers look for.",
            ],
        ],
    },
    tools: { h2: "The Data Science Stack You'll Practise", lead: "tools used in class and projects, from Seaborn and XGBoost to MongoDB, Tableau and CrewAI." },
    placement: {
        h2: "Placement Assistance in Nagpur",
        lead: [
            "Placement support is built in: hit 70% in assessments to unlock Career Service Pro. Also, Learnbay has 1000+ alumni who started jobs soon after their course, and 300+ who became data science managers or project leads after the managers program.",
        ],
        bullets: ["Six 1:1 mock interviews on MNC patterns", "Resume building and a LinkedIn review", "Mentor sign-off on your project portfolio", "Referrals into 350+ hiring partners"],
        jobsH2: "Data Science Roles and Employers in Nagpur",
        jobsLead: ["You can target roles such as:"],
        market: [
            {
                k: "p",
                r: [
                    "Nagpur's data scientist listings on Indeed numbered 25 on 9 December 2026, with HCLTech and Accenture among the employers (",
                    src("Indeed, Dec 2026", INDEED),
                    "). Still, listings change daily.",
                ],
            },
            { k: "p", r: ["Many data roles open to Nagpur learners are hybrid or remote, which widens the field."] },
            { k: "p", r: ["These describe the job market, so they are not Learnbay placement outcomes."] },
        ],
        salaryH3: "How Much Data Science Roles Pay in India",
        salaryLead: ["We found no reliable Nagpur-only salary figure, so the table gives national ranges (", src("Taggd, Nov 2025", TAGGD), "):"],
        salaryNote: ["New entrants usually start below these ranges. Also, the figures are market data, not Learnbay results; what you earn depends on your experience, skills and employer."],
    },
    projects: {
        h2: "Live Data Science Projects and Capstones",
        intro: "Your elective decides the briefs: 8 to 15 live industry projects and 2 to 3 capstones, each reviewed by your project mentor.",
        // Nagpur hires in MIHAN IT services, healthcare and manufacturing: IBM HR analytics, the health monitor app and the BMW
        // pricing model show in full; review analysis stays listed by title
        pick: [1, 0, 3],
        demand: {
            h3: "Data Science Projects Nagpur Employers Hire For",
            lead: [
                "Nagpur's data comes from MIHAN's IT campuses, aircraft hangars, coal and manganese mines, new logistics parks, large hospitals and solar factories. So each row names employers from a public source and the program project, module or elective that builds the matching skill. We read every source on 10 December 2026.",
            ],
            caption: "Local industries in Nagpur and Vidarbha, who works in them, and what you build in the program (employers are public-source facts, not Learnbay hiring partners)",
            head: ["Local industry", "Who hires in Nagpur or Vidarbha", "What you build in the program"],
            rows: [
                [
                    "IT services at MIHAN",
                    [k("Infosys, TCS, HCLTech and Tech Mahindra"), " in the MIHAN IT SEZ (", src("Nagpur Today, Feb 2026", NT), ")"],
                    "IBM HR Analytics project; Generative AI and Agentic AI modules",
                ],
                [
                    "Aircraft maintenance (MRO)",
                    [k("Air India Engineering Services"), " and ", k("Indamer Aviation"), " MRO units at MIHAN (", src("Nagpur Today, Jul 2025", MRO), ")"],
                    "Manufacturing domain elective; anomaly detection and classification in Statistics and Machine Learning",
                ],
                [
                    "Coal and manganese mining",
                    [k("Western Coalfields"), " (", src("Construction World, Mar 2026", WCL), "); ", k("MOIL"), ", head office on Katol Road, Nagpur (", src("MOIL", MOIL), ")"],
                    "Energy, Oil and Gas domain elective; Hadoop and Spark for production and sensor logs",
                ],
                [
                    "Logistics and warehousing",
                    [k("CWC and MADC"), " logistics park in MIHAN (", src("Construction World, Mar 2026", CWC), "); the ", k("Multi-Modal Logistics Park"), " at Sindi (", src("Tribune India, Apr 2025", MMLP), ")"],
                    "Supply Chain, E-Commerce and Retail domain elective; demand forecasting and Power BI",
                ],
                [
                    "Healthcare",
                    [k("AIIMS Nagpur"), " (", src("News On AIR, Feb 2026", AIIMS), "); ", k("NewEra Hospitals"), " (", src("Nagpur Today, Apr 2026", NEWERA), ")"],
                    "Samsung Health Monitor App project; Healthcare domain elective",
                ],
                [
                    "Solar manufacturing at Butibori",
                    [k("Avaada"), " (", src("UNI, Sep 2026", BUTIBORI), "); ", k("Waaree Energies"), "' ingot-wafer facility (", src("FPJ, Mar 2026", WAAREE), ")"],
                    "BMW Used Car Price Optimization (regression); Manufacturing domain elective",
                ],
            ],
            source: [
                k("Sources, read 10 Dec 2026:"),
                " the pages linked in each row. They show where these employers work; they do not promise openings, and none is named here as a Learnbay hiring partner.",
            ],
        },
    },
    centre: {
        h2: "Studying Live Online from Nagpur",
        body: [
            ["There is no Learnbay classroom or office in Nagpur. So you attend every class, project review and mock interview live online, from Sitabuldi, Dharampeth or Wardha Road."],
            ["Evening and weekend batches keep the course clear of your working day. Mentors open your notebooks live during reviews; questions between classes then go to your batch's Learnbay app group."],
            ["The nearest Learnbay lab is in Pune, at Viman Nagar, for optional in-person project sessions. But you do not need it to finish the course."],
        ],
    },
    guidesIntro: "Before you commit, compare programs and career paths. These Learnbay guides also explain the options, the roles and the skills that get tested.",
    faq: [
        {
            q: "What does Learnbay's data science course in Nagpur cost?",
            a: "Learnbay's 9-month Data Science and GenAI Program costs ₹1,20,000 + GST, the same in every city. Pay in full or spread it as no-cost EMI over 6, 9 or 12 months. Then a profile review decides any scholarship, capped at 25%.",
        },
        {
            q: "Can I study at a Learnbay data science institute in Nagpur?",
            a: "Learnbay has no Nagpur centre. Instead, the course is fully live online, with the same mentors and certificates as everywhere else. Optional lab sessions run at the Pune centre in Viman Nagar.",
        },
        {
            q: "Which companies at MIHAN hire for data and IT roles?",
            a: "Infosys, TCS, HCLTech and Tech Mahindra operate in MIHAN's IT SEZ, with Hexaware, GlobalLogic and InfoCepts. In December 2026, Indeed also showed HCLTech and Accenture hiring data scientists in Nagpur. Still, these are market facts, not Learnbay placement claims.",
        },
        {
            q: "Can I prepare for data jobs in Pune or Mumbai while living in Nagpur?",
            a: "Yes. The course is online, and placement support covers roles in any city as well as remote positions. So you can study from home and interview with employers elsewhere.",
        },
        {
            q: "Is data science training in Nagpur suitable for freshers?",
            a: "Yes. Graduates from any stream can join, and Python starts from the basics with extra help for non-technical learners. A domain elective also helps freshers pick a direction early.",
        },
        {
            q: "Which Nagpur industries outside IT use data science?",
            a: "Aircraft maintenance, mining, logistics, healthcare and solar manufacturing all do. For example, Air India Engineering Services runs an MRO unit at MIHAN, MOIL has its head office in Nagpur, and AIIMS Nagpur holds full NABH accreditation (sources read 10 December 2026).",
        },
        {
            q: "Are weekend data science classes available in Nagpur?",
            a: "Yes, on Saturday and Sunday from 8:00 AM to 12:00 PM IST, live online. There is also a weekday evening batch, Monday to Thursday, 8:00 to 10:30 PM IST.",
        },
        {
            q: "Which data science projects suit MIHAN and Nagpur's other employers?",
            a: "Start with MIHAN. For its IT services firms, build the IBM HR Analytics project. For aircraft MRO units, take the manufacturing elective with anomaly detection and classification. For AIIMS Nagpur and other hospitals, in turn, pair the Samsung Health Monitor App project with the healthcare elective.",
        },
    ],
    faqLabel: "Data Science Course in Nagpur",
    faqSub: "Nagpur and Vidarbha questions: fees, online study, MIHAN employers and timings",
    courseDescription: "For Nagpur and Vidarbha: a live online, 9-month data science program on Python, SQL, statistics, ML, Power BI and GenAI. Learners build projects inside a domain elective and leave with an IBM course completion certificate and a capstone certificate, backed by placement assistance.",
    closing: {
        title: "Ten minutes to see your data skill gap.",
        body: "Ten minutes online maps your readiness for data roles in Nagpur and further afield. Would you rather talk first? Call or WhatsApp us.",
        related: ["Planning the long road? See the ", link("data science roadmap, beginner to specialist", "/blogs/data-science-roadmap-beginner-to-specialist"), "."],
    },
    areasLede: "Learners join from Dharampeth, Sitabuldi, Manish Nagar, MIHAN and towns across Vidarbha.",
    sources: [
        "https://www.nagpurtoday.in/mihan-it-sez-expansion-to-create-150-jobs-as-two-it-firms-scale-up/ | MIHAN IT-SEZ tenants, Virtual Galaxy and Essent expansion, ~150 jobs, Vidarbha preference | 9 Dec 2026",
        "https://www.peoplematters.in/news/economy-policy/maharashtra-approves-gcc-policy-to-set-up-400-centres-create-4-lakh-jobs-46662 | Maharashtra GCC Policy: 400 centres, 4 lakh jobs, Nagpur named, subsidy tiers | 9 Dec 2026",
        "https://in.indeed.com/Data-Scientist-jobs-in-Nagpur,-Maharashtra | 25 data scientist vacancies; HCLTech, Accenture | 9 Dec 2026",
        "https://in.indeed.com/Data-Analyst-jobs-in-Nagpur,-Maharashtra | 25 data analyst vacancies; role details in the local table | 9 Dec 2026",
        "https://taggd.in/blogs/data-science-jobs/ | national salary bands (DS_COURSE.salary) | 9 Dec 2026",
        "https://www.nagpurtoday.in/new-nagpur-modelled-on-bkc-to-generate-over-5-lakh-jobs-fadnavis/ | MIHAN: all Big Six IT firms, 31 companies operational, 22 more coming, ~1.27 lakh indirect jobs | 9 Dec 2026",
        "https://www.nagpurtoday.in/mihan-sez-sees-surge-in-public-transport-demand-companies-seek-more-feeder-bus-trips | Khapri metro feeder buses to MIHAN employers; HCL request; 15 buses, 226 trips | 9 Dec 2026",
        "https://www.india-briefing.com/news/maharashtras-it-ites-policy-2023-key-points-for-foreign-investors-in-india-29107.html | Maharashtra IT/ITeS Policy 2023: Zone I definition, 100% vs 50-75% exemptions, 3.5 million jobs target | 9 Dec 2026",
        `${MRO} | MIHAN MRO units: Air India Engineering Services, Indamer Aviation (Jul 2025) | 10 Dec 2026`,
        `${WCL} | Coal Minister reviews WCL in Nagpur (Mar 2026) | 10 Dec 2026`,
        `${MOIL} | MOIL head office, MOIL Bhawan, Katol Road, Nagpur | 10 Dec 2026`,
        `${CWC} | CWC and MADC logistics park in MIHAN (Mar 2026) | 10 Dec 2026`,
        `${MMLP} | MMLP Nagpur (Sindi) commercial operations begin (Apr 2025) | 10 Dec 2026`,
        `${AIIMS} | AIIMS Nagpur complete NABH accreditation (Feb 2026) | 10 Dec 2026`,
        `${NEWERA} | NewEra Hospitals, Nagpur (Apr 2026) | 10 Dec 2026`,
        `${BUTIBORI} | Butibori industrial hub incl. Avaada solar (Sep 2026) | 10 Dec 2026`,
        `${WAAREE} | Waaree 10 GW ingot-wafer facility, Nagpur (Mar 2026) | 10 Dec 2026`,
    ],
};
export const applyNagpurDs = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
