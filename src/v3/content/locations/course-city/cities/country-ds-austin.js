import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Austin: the LIVE URL /datascience/austin/data-science-course-training-in-austin, moved onto the
 * course-city kit as a country page (client, 10 Dec 2026; a US city, so the USA fee rule applies: INR fee with a USD
 * tab only, and the $1,700 the live page lists stays). Live online only, taught from India in IST: weekday classes land
 * on Central-time mornings and the weekend batch on Friday and Saturday nights. No classroom in Texas. Sells the Data
 * Science and GenAI Program (course-ds.ts), IBM only (client, 10 Dec 2026). This page is about Austin and Texas; the
 * USA page covers the whole country and owns "data science course in USA".
 *
 * Live claims (data/datascience__austin__data-science-course-training-in-austin.json, read 10 Dec 2026)
 * CARRIED
 * - Industry collaboration with IBM; IBM certificates for the course and the capstone project: kit certificates.
 * - GenAI-rich modules; Excel, statistics, Python, SQL, ML, deep learning, NLP, big data, Hadoop, Tableau, Power BI,
 *   AWS and Azure deployment: syllabus bodies, tools.
 * - Domain electives (BFSI, HR, Marketing, Manufacturing, Healthcare, Supply Chain); 6+ months of work experience to
 *   choose an elective for a career change: domain intro, fit list.
 * - Real-time projects in the chosen domain ("12+"; inside the program's 8 to 15 live projects), mentor guidance on
 *   projects: why, projects intro.
 * - Career Service PRO for learners with 70%+: six mock interviews with partner MNCs and startups (350+ hiring
 *   partners), resume build-up, LinkedIn profiling: placement section.
 * - Roles: data analyst, data scientist, data consultant, BI developer, data engineer, AI/ML specialist, database
 *   manager, data architect, data warehouse engineer: kit roles and role table.
 * - The master's note (a Woolf-awarded degree with an IBM project certificate): linked to the USA master's page.
 * - Fee $1700 and the one-time payment block: listedFee "$1,700 (one-time payment)" beside the INR fee.
 * LEFT OUT
 * - "Best", "top-tier", "top-notch", "game-changer", "incomparably engaging": superlatives (brief).
 * - "As per BLS, around 11.5 million data scientist jobs shall be created by 2026": not a BLS figure; replaced with
 *   BLS and Projections Central numbers (US 275,600 jobs in 2025; Texas 21,940 in 2024, +48% by 2034).
 * - "100% job and placement support", "help experts land their dream jobs", "global-scale job offers": no course can
 *   guarantee a job; Learnbay claims no Austin placements. FLAG
 * - "Three years of placement support": the USA and Canada FAQs say 1 year after the course; the page states 1 year.
 *   FLAG which is current.
 * - "24/7 placement team" and "24/7 guidance from mentors": not stated on the program page; the base data's support
 *   band stays. FLAG
 * - "R" as a course language: not in the current module list.
 * - The alliance sentence with the partner's name missing: not reconstructed (DS pages name IBM only).
 *
 * Sources read 10 Dec 2026 are in COPY.sources. Pay figures are market data, never Learnbay outcomes. WebSearch was
 * rate-limited on 10 Dec 2026, so every source was fetched directly; Austin Chamber's major-employer pages and
 * twc.texas.gov did not load, so Texas Workforce Commission data is not used.
 */
// BLS Southwest news release 26-1358-DAL, 13 Aug 2026, Occupational Employment and Wages in Austin-Round Rock-San
// Marcos, May 2025: all occupations mean $35.85/h vs US $33.54/h; data scientists 3,730 jobs, location quotient 1.71,
// mean $60.97/h, $126,830/yr; software developers 31,960, LQ 2.28, $143,630; operations research analysts 1,600, LQ
// 1.77, $98,030; database administrators 1,110, LQ 1.90, $117,420; computer and information research scientists 300,
// LQ 0.96, $144,400
const BLS_AUS = "https://www.bls.gov/regions/southwest/news-release/2026/occupationalemploymentandwages_austin_20260813.htm";
// O*NET local wages (BLS 2025 data), Austin-Round Rock-San Marcos: 10% $74,640, 25% $85,780, median $127,360, 75%
// $161,560, 90% $186,010
const ONET_AUS = "https://www.onetonline.org/link/localwages/15-2051.00?zip=78701";
// O*NET local wages, Texas (BLS 2025 data): 10% $64,540, median $122,090, 90% $170,780; metros: Austin $127,360, Dallas-
// Fort Worth-Arlington $127,750, Houston-Pasadena-The Woodlands $106,750, San Antonio-New Braunfels $103,290
const ONET_TX = "https://www.onetonline.org/link/localwages/15-2051.01?st=TX";
// O*NET local trends (updated 6 Oct 2026): Texas data scientists 21,940 (2024) to 32,370 (2034), +48%, 2,470 openings a
// year (Projections Central); US 275,600 (2025) to 371,000 (2035), +35%, 24,800 openings a year (BLS)
const ONET_TRENDS = "https://www.onetonline.org/link/localtrends/15-2051.00?st=TX";
// Apple Newsroom, 20 Nov 2019: $1 billion, 3-million-square-foot campus in north Austin on 133 acres; 5,000 employees
// initially, room for 15,000
const APPLE = "https://www.apple.com/newsroom/2019/11/apple-expands-in-austin/";
// Austin Chamber home page, 10 Dec 2026: partner list incl. Samsung Semiconductor, TEL, HID Global, Accenture, Bank of
// America, Texas Mutual, University Federal Credit Union, Baylor Scott & White Health, St. David's HealthCare, Ascension
// Seton; an "Innovate Austin" event on what students need to learn in the age of AI
const CHAMBER = "https://www.austinchamber.com/";
// Samsung Austin Semiconductor, 10 Dec 2026: a foundry with "30 years of storied history in the Central Texas area"
const SAS = "https://semiconductor.samsung.com/sas/";
const MASTERS = "/datascience/usa/masters-degree-in-data-science-in-usa";
const USA = "/datascience/usa/data-science-course-training-in-usa";
export const DS_AUSTIN_COUNTRY = {
    course: "ds",
    place: "austin",
    slug: "data-science-course-training-in-austin",
    city: "Austin",
    key: "austin",
    locality: "Austin",
    region: "Texas",
    centre: null,
    title: "Data Science Course in Austin, TX - Live Online | Learnbay",
    description: "Data science course in Austin, TX, taught live online: weekend classes on Friday and Saturday evenings Central time, Python to GenAI, IBM certificate.",
    ogDescription: "Live online data science training for Austin, Round Rock and San Marcos: Python, ML, GenAI agents and Power BI, Central-time class times, an IBM certificate and Career Service Pro.",
    keywords: ["data science course in Austin", "data science training in Austin", "data science classes Austin TX", "online data science course Austin", "data science bootcamp alternative Austin"],
    updated: "2026-12-10",
    h1: "Data Science Course in Austin",
    h1Span: "Live Online on Central Time, IBM Certificate",
    reviewShuffle: 97,
    country: {
        name: "United States",
        currencies: ["USD"],
        zone: {
            label: "Central time",
            weekday: "8:30 - 11:00 AM CT",
            weekend: "Friday and Saturday, 8:30 PM - 12:30 AM CT",
            note: "Central standard time shown (November to March). Between March and November, daylight time moves classes an hour later: 9:30 AM on weekdays and 9:30 PM on Friday and Saturday.",
        },
        listedFee: "$1,700 (one-time payment)",
        oneTime: 1,
        collab: ["ibm"],
    },
};
const C = DS_AUSTIN_COUNTRY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Live Online for Austin",
        lede: [
            "Skip the drive down MoPac: our ",
            k("data science course in Austin"),
            " is taught live from India. As a result, most working learners join the Friday and Saturday night batch, which starts at 8:30 PM Central.",
        ],
    },
    answer: "Learnbay's data science course in Austin runs as the Data Science and GenAI Program: nine months of live, mentor-taught sessions on Python, statistics, machine learning, generative AI, Power BI, SQL and Spark, held on Central-time mornings or Friday and Saturday nights. It costs ₹1,20,000 + GST, shown daily in dollars, and ends with an IBM certificate.",
    about: {
        h2: "Data Science Course in Austin: What to Expect",
        intro: [
            "There is no classroom to drive to. Instead, a mentor teaches each session live, and then you build projects between classes. So by month nine your portfolio holds three finished pieces:",
        ],
        outcomes: [
            { icon: "layers", title: "An operations dashboard", body: "Power BI or Tableau, fed by SQL you also wrote yourself." },
            { icon: "brain", title: "A forecasting model", body: "Time series or regression, so it is tested on data it has never seen." },
            { icon: "rocket", title: "An LLM assistant", body: "A RAG app that answers questions, but only from your own documents." },
        ],
        note: [
            k("Austin by the numbers:"),
            " the metro had 3,730 data scientists in May 2025, with a location quotient of 1.71, so the role is far more concentrated here than nationally (",
            src("BLS, Aug 2026", BLS_AUS),
            ").",
        ],
        careerH2: "Is Data Science a Good Career in Austin?",
        career: [
            [
                "Yes. Austin data scientists averaged $126,830 a year in May 2025. Moreover, the metro's all-jobs mean wage also sits above the national figure (",
                src("BLS, Aug 2026", BLS_AUS),
                ").",
            ],
            [
                "Texas is also growing faster than the country. In fact, data scientist jobs in the state are projected to rise 48% from 2024 to 2034, against 35% nationally (",
                src("O*NET, Oct 2026", ONET_TRENDS),
                ").",
            ],
        ],
        stats: [
            { value: "3,730", label: "data scientists in metro Austin (May 2025)" },
            { value: "48%", label: "projected Texas growth, 2024-2034" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `The job and pay figures are from BLS and Projections Central, so they are not Learnbay outcomes. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Which Batch Fits an Austin Schedule?",
        intro: "One syllabus and one mentor team serve both batches. Still, the clock differs: on Central time, one runs mid-morning, whereas the other runs late at night.",
        weekday: ["8:30 to 11:00 AM CT, Monday to Thursday", "Suits fab shifts or flexible mornings", "Recordings, so a stand-up clash costs nothing"],
        weekend: ["Friday and Saturday nights in Austin", "Mentor-led project groups after the lecture", "Most picked by people with a day job"],
        third: ["From Leander to Lockhart, every lesson and review streams to you", "Message your cohort and mentors in the Learnbay app any day"],
    },
    join: {
        h2: "How to Enroll from Austin",
        steps: [
            [k("Book a counselling call:"), " pick a Central-time slot, then talk through the syllabus and the two batches."],
            [k("Take a 10-minute test:"), " it first shows your starting point in Python, statistics and SQL."],
            [k("Have your profile reviewed:"), " it then shapes your study plan and decides any scholarship, up to a quarter of the fee."],
            [k("Reserve your seat:"), " finally, make one payment of ₹1,20,000 + GST, or the listed $1,700, by internet banking or card."],
        ],
        hours: "In Central standard time, weekday classes run 8:30 to 11:00 AM, Monday to Thursday. Weekend classes, however, run 8:30 PM to 12:30 AM on Friday and Saturday. During daylight saving time, each class therefore starts an hour later.",
    },
    why: {
        h2: "Reasons Austin Learners Pick Learnbay for Data Science",
        intro: [
            [
                "Because the course is built around projects, not slides. In fact, this ",
                k("data science training in Austin"),
                " includes 8 to 15 live projects in your chosen domain and 2 to 3 capstones, each guided by a mentor.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Domain projects", body: "Real-time projects in your elective, so the work matches your industry." },
            { icon: "layers", title: "Six electives", body: "BFSI, healthcare, manufacturing, HR, marketing or supply chain." },
            { icon: "users", title: "1:1 doubt sessions", body: "Book a mentor slot whenever a topic still feels unclear." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "A product launch eats a month? Then rejoin a later live batch." },
            { icon: "briefcase", title: "Career Service PRO", body: "Mock interviews first, then resume build-up and LinkedIn profiling." },
            { icon: "award", title: "IBM certificate", body: "Course completion from IBM, plus a separate capstone certificate." },
        ],
        whoH3: "Who Joins from Austin?",
        who: [
            { icon: "cpu", title: "Tech and chip workers", body: "Engineers, testers and fab staff who also want analytics and ML." },
            { icon: "briefcase", title: "Finance and insurance staff", body: "Bank, credit union and insurer analysts who want to model, not only report." },
            { icon: "brain", title: "State and health workers", body: "Agency and hospital staff who build reports today but want more." },
        ],
        whoMore: [
            "Managing analysts rather than coding daily? Then the ",
            link("Data Science and AI for Managers", "/datascience/data-science-ai-for-managers"),
            " program fits better; more than 300 of its learners moved into data project lead or manager roles.",
        ],
        fitH3: "Does This Program Fit Your Situation?",
        fit: {
            yes: ["Six months or more of work experience", "Comfort with school-level maths and statistics", "Late Friday and Saturday nights are workable", "You want a portfolio of real projects"],
            no: ["You want an in-person class in Austin", "You need a university degree", "You expect a guaranteed job"],
        },
        vsH3: "How Learnbay Compares for Austin Learners",
    },
    domain: {
        h2: "Picking an Elective for Austin's Industries",
        intro: ["Choose the industry you know. For example, someone from a chip fab gains most from manufacturing, whereas a credit union analyst should pick BFSI. Once you have 6+ months of work experience, any elective is open to you."],
    },
    cert: { h2: "Certificates You Earn from Austin", lead: "Two IBM-linked credentials, and both are earned through completed work:" },
    syllabus: {
        h2: "Data Science Syllabus for Austin Learners",
        intro: "The ten modules start with Python and GenAI agents, then move on to statistics, BI, databases and Spark. Open a module to see its chapters.",
        bodies: [
            "First, orientation and tool setup, plus a tour of data roles at Austin's tech, health and finance employers.",
            "Next, Python from fundamentals to OOP and regex, then NumPy, Pandas and Seaborn on real tables.",
            "Then the building blocks of ML: regression, classification, neural networks, NLP basics and BERT.",
            "After that, working with LLMs: prompts, Hugging Face, RAG, LangChain, fine-tuning, GANs, diffusion and LLMOps.",
            "Next come agents that plan and act, so you use AutoGen, CrewAI, LangGraph, MCP and AWS Bedrock.",
            "Then probability, sampling and hypothesis tests, followed by EDA and models from regression to time series.",
            "Advanced text work follows: embeddings, transformers, topic models and, finally, metrics for NLP systems.",
            "Spreadsheet analysis comes first here, then Power BI with DAX and Tableau reports for decision makers.",
            "SQL from basics to analytical queries, and also MongoDB for flexible data.",
            "Finally, distributed processing with Hadoop and Spark for very large datasets.",
        ],
    },
    local: {
        h2: "Austin's Data Science Scene: Employers, Pay and Your Week",
        blocks: [
            { k: "p", r: ["Austin already has one of the densest data workforces in Texas. So the real question is not whether jobs exist. Instead, it is how to stand out, and how to fit study around a Central-time workday."] },
            { k: "h3", t: "Austin's Data Workforce in Numbers" },
            { k: "p", r: ["The latest federal wage survey for the Austin-Round Rock-San Marcos metro covers May 2025. Here, then, is how data roles compare (", src("BLS, Aug 2026", BLS_AUS), "):"] },
            {
                k: "table",
                caption: "Computer and maths jobs in metro Austin, May 2025 (BLS; a location quotient above 1 means more concentrated than the US)",
                head: ["Occupation", "Jobs", "Location quotient", "Mean annual pay"],
                rows: [
                    ["Software developers", "31,960", "2.28", "$143,630"],
                    ["Data scientists", "3,730", "1.71", "$126,830"],
                    ["Operations research analysts", "1,600", "1.77", "$98,030"],
                    ["Database administrators", "1,110", "1.90", "$117,420"],
                    ["Computer and information research scientists", "300", "0.96", "$144,400"],
                ],
            },
            { k: "p", r: ["Notice the software developer count first. Because Austin has so many engineers, a developer who adds statistics and ML has a natural path into data work."] },
            { k: "p", r: ["Note, too, that the metro's mean wage across all jobs is $35.85 an hour, against $33.54 nationally. So Austin pays above average even before you look at tech roles."] },
            { k: "h3", t: "Texas Is Growing Faster Than the Nation" },
            { k: "p", r: ["Projections Central expects Texas to go from 21,940 data scientists in 2024 to 32,370 in 2034. In other words, that is 48% growth and about 2,470 openings a year (", src("O*NET, Oct 2026", ONET_TRENDS), ")."] },
            { k: "p", r: ["For comparison, BLS projects 35% growth nationally over 2025-2035. Texas, and Austin with it, is therefore one of the stronger markets to train for."] },
            { k: "p", r: ["Openings include people who retire or change careers, though. So growth helps, but a sharp portfolio still decides who gets the interview."] },
            { k: "h3", t: "Big Names Around Austin" },
            {
                k: "p",
                r: [
                    "Apple's north Austin campus is one example of the scale here. When it was announced, Apple said the $1 billion site would start with 5,000 employees and also have room for 15,000 (",
                    src("Apple Newsroom, Nov 2019", APPLE),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Chips matter too. For instance, Samsung's Austin foundry describes 30 years of history in Central Texas (",
                    src("Samsung Semiconductor, Dec 2026", SAS),
                    "). Fabs produce sensor and yield data around the clock, so they need people who can read it.",
                ],
            },
            {
                k: "p",
                r: [
                    "The Austin Chamber's partners also span the sectors that hire analysts: Samsung Semiconductor and TEL in chips, Bank of America, Texas Mutual and University Federal Credit Union in finance, and Baylor Scott & White, St. David's and Ascension Seton in health (",
                    src("Austin Chamber, Dec 2026", CHAMBER),
                    ").",
                ],
            },
            { k: "p", r: ["A partner list is not a hiring list, of course. Still, it shows which sectors have a real Austin presence, and that should guide your elective."] },
            { k: "h3", t: "Austin Against Other Texas Metros" },
            { k: "p", r: ["Austin's median data scientist pay is $127,360. Dallas-Fort Worth is close at $127,750, whereas Houston ($106,750) and San Antonio ($103,290) sit lower (", src("O*NET, BLS 2025 data", ONET_TX), ")."] },
            { k: "p", r: ["So Austin pays near the top of the state. In addition, it sits within driving distance of Dallas, Houston and San Antonio, in case a hybrid role there comes up."] },
            { k: "h3", t: "What Austin Pays Along the Range" },
            { k: "p", r: ["The median hides a wide spread. In metro Austin, the 10th percentile is $74,640, yet the 90th is $186,010 (", src("O*NET, BLS 2025 data", ONET_AUS), ")."] },
            {
                k: "ul",
                items: [
                    [k("Around $74,640 to $85,780:"), " the 10th to 25th percentile, where most new entrants land first."],
                    [k("Around $127,360:"), " the middle of the market, so typically a few years in."],
                    [k("Around $161,560 to $186,010:"), " the 75th to 90th percentile, therefore mostly senior or specialist roles."],
                ],
            },
            { k: "p", r: ["Percentiles are not job levels, however. So treat these bands as a rough guide, and then compare them with the range printed on each posting."] },
            { k: "h3", t: "Neighbouring Roles Worth a Look" },
            { k: "p", r: ["Data scientist is not the only door. For example, Austin had 1,600 operations research analysts and 1,110 database administrators in May 2025 (", src("BLS, Aug 2026", BLS_AUS), ")."] },
            { k: "p", r: ["Operations research work leans on optimisation and forecasting, so the Statistics and ML module fits it well. Database roles, meanwhile, lean on the SQL and MongoDB module."] },
            { k: "p", r: ["Moving sideways first is common, especially for career changers. Then, after a year of hands-on data work, a data scientist title is easier to reach."] },
            { k: "h3", t: "Central Time and the Two Batches" },
            { k: "p", r: ["India is 11.5 hours ahead of Austin in winter. As a result, the weekday batch runs 8:30 to 11:00 AM CT, which overlaps most office mornings."] },
            { k: "p", r: ["The weekend batch therefore suits most full-time workers. During standard time, it runs Friday and Saturday from 8:30 PM to 12:30 AM CT."] },
            { k: "p", r: ["From March to November, however, daylight saving shifts both batches one hour later. So set a reminder for the two weekends when the clocks change."] },
            { k: "h3", t: "A Weekend-Batch Week in Austin" },
            {
                k: "ul",
                items: [
                    [k("Friday, 8:30 PM:"), " the first live session of the week, so eat dinner early."],
                    [k("Saturday daytime:"), " kept clear for family, errands or a Longhorns game."],
                    [k("Saturday, 8:30 PM:"), " the second live session, which often moves into project work."],
                    [k("Sunday afternoon:"), " then two hours on your current project."],
                    [k("Monday and Wednesday:"), " also a 45-minute slot each for practice sets and app questions."],
                ],
            },
            { k: "p", r: ["That adds up to the 8-10 hours a week most learners need. Then, if a big release at work wipes out a week, the Flexi Pass lets you catch up in a later batch."] },
            { k: "h3", t: "A Weekday-Batch Week for Shift Workers" },
            { k: "p", r: ["Rotating shifts are common in fabs and hospitals. So for some Austin learners, the morning batch is actually easier than late weekend nights."] },
            {
                k: "ul",
                items: [
                    [k("Night-shift weeks:"), " sleep first, then join the 8:30 AM class on your days off."],
                    [k("Day-shift weeks:"), " watch the recording that evening instead, and post doubts on the app."],
                    [k("Rest days:"), " meanwhile, use one longer block for the current project."],
                ],
            },
            { k: "p", r: ["Switching batches later is allowed too, whenever the other batch has room. Therefore, a shift change at work does not end your course."] },
            { k: "h3", t: "From Your Austin Job to a Data Role" },
            { k: "p", r: ["You do not have to start over. Instead, build on the industry you already know. Here are common Austin routes:"] },
            {
                k: "table",
                caption: "Sideways moves Austin learners often aim for (examples only; nothing here is a promised result)",
                head: ["Your role today", "A sensible first target", "Course focus"],
                rows: [
                    ["Semiconductor fab or process technician", "Manufacturing data analyst", "Python, statistics, time series, manufacturing elective"],
                    ["Software developer or QA engineer", "Machine learning engineer", "Experiment tracking, Spark, AWS Bedrock deployment"],
                    ["Credit union or bank operations", "Risk or credit analyst", "SQL, classification models, BFSI elective"],
                    ["Hospital admin or billing", "Patient-flow analyst", "Power BI dashboards, significance tests, healthcare elective"],
                    ["State agency analyst", "BI developer or data analyst", "SQL, DAX dashboards, Python automation"],
                    ["Marketing coordinator at a startup", "Growth analyst", "Customer clustering, experiment design, marketing elective"],
                ],
            },
            { k: "h3", t: "Nine Months, Mapped Roughly" },
            { k: "p", r: ["The bands follow the syllabus order. Each batch sets its own calendar, though, so read them as a guide only."] },
            {
                k: "table",
                caption: "Month bands for an Austin batch (indicative; your batch calendar decides)",
                head: ["Roughly", "Modules", "Something you can show"],
                rows: [
                    ["Month 1", "Orientation and Python", "A tidy, charted dataset from a Texas source"],
                    ["Months 2-3", "ML and neural network basics", "A baseline model, honestly scored"],
                    ["Months 3-4", "LLMs and RAG", "A manual-reading assistant"],
                    ["Month 5", "Agents", "A two-agent workflow that calls tools"],
                    ["Months 6-7", "Statistical ML and text models", "A demand forecast plus a review classifier"],
                    ["Months 8-9", "Dashboards, databases, Spark and capstones", "An ops dashboard and your elective capstone"],
                ],
            },
            { k: "h3", t: "Domain Electives for Austin's Sectors" },
            {
                k: "table",
                caption: "Electives mapped to sectors on the Austin Chamber's partner list (not a hiring list; not Learnbay partners)",
                head: ["Elective", "Austin presence", "A project angle"],
                rows: [
                    ["Manufacturing", "Samsung Semiconductor, TEL", "Wafer yield or equipment downtime prediction"],
                    ["BFSI", "Bank of America, Texas Mutual, University Federal Credit Union", "Loan default or workers' comp claim scoring"],
                    ["Healthcare", "Baylor Scott & White, St. David's, Ascension Seton", "Emergency room demand forecasting"],
                    ["Supply Chain", "Chip and hardware supply lines", "Parts shortage early-warning model"],
                ],
            },
            { k: "h3", t: "Project Ideas with a Central Texas Angle" },
            { k: "p", r: ["Your capstone can also use public Texas data. These are directions you could take, but they are not past learner projects:"] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Summer power demand", body: "Forecast peak electricity load during Texas heat waves, so time series is the core." },
                    { icon: "layers", title: "Housing market board", body: "Track Austin-area listings, prices and days on market, then publish it in Power BI." },
                    { icon: "cpu", title: "Traffic and commute times", body: "Model travel time on major corridors, and also add weather and event features." },
                    { icon: "brain", title: "Music venue reviews", body: "Mine public reviews of live music venues; then group them with NLP topic models." },
                    { icon: "file", title: "Wildfire risk scoring", body: "Classify fire risk days from drought and weather data, especially in summer." },
                    { icon: "rocket", title: "Permit rules assistant", body: "A retrieval bot grounded in Austin's public permitting documents." },
                ],
            },
            { k: "h3", t: "How to Read an Austin Data Job Post" },
            {
                k: "ul",
                items: [
                    [k("Hybrid or remote:"), " many Austin roles name an office in the Domain, downtown or Round Rock, so check the commute."],
                    [k("Tools:"), " SQL and Tableau point to analysis; Python and PyTorch, by contrast, point to modelling, and LLM or RAG to GenAI."],
                    [k("Domain words:"), " yield and tool downtime mean manufacturing, whereas claims and underwriting mean insurance."],
                    [k("Degree line:"), " \"or equivalent experience\" means projects can therefore count."],
                ],
            },
            { k: "p", r: ["Then copy three posts into a sheet and mark the skills you have. The gaps show, in short, where to focus next."] },
            { k: "h3", t: "Interview Preparation for Austin Employers" },
            { k: "p", r: ["Austin panels often blend a technical screen with a product or business round. So prepare both sides:"] },
            {
                k: "ol",
                items: [
                    ["First, hand-write SQL covering joins, window functions and date math."],
                    ["Next, explain one model's business value to a manager in two minutes."],
                    ["Then walk through a dirty-data episode: the failure, your fix, and what changed."],
                    ["Finally, show how you would check an LLM answer before it reaches a customer."],
                ],
            },
            { k: "p", r: ["Use Career Service PRO's six mock interviews to rehearse every round first. Also, ask for feedback on the business round, because that is where technical candidates often slip."] },
            { k: "h3", t: "A Portfolio Austin Recruiters Can Scan" },
            { k: "p", r: ["Recruiters skim, so make your work easy to judge in a minute. For example, each project page should open with the business question, not the code."] },
            {
                k: "ul",
                items: [
                    [k("One line up top:"), " the problem, the data and the result, in plain English."],
                    [k("A chart, then the code:"), " so a non-technical reader still sees the point."],
                    [k("Honest limits:"), " say what the model cannot do; senior reviewers notice this."],
                    [k("A live demo:"), " especially for your RAG assistant, since a link beats a screenshot."],
                ],
            },
            { k: "h3", t: "Meeting People Without a Campus" },
            { k: "p", r: ["Studying online means building your network on purpose. For instance, the Austin Chamber's site listed an event on what students need to learn in the age of AI (", src("Austin Chamber, Dec 2026", CHAMBER), ")."] },
            { k: "p", r: ["Local events like that are useful because hiring managers attend them too. Meanwhile, your Learnbay batch gives you peers to review projects with each week."] },
            { k: "h3", t: "Paying from Austin" },
            { k: "p", r: ["Learnbay bills this program in rupees, at ₹1,20,000 + GST. So for budgeting, the fee section converts it to dollars at today's rate and then adds a 7% currency conversion fee."] },
            { k: "p", r: ["A one-time international price of $1,700 is also listed. You pay by card or internet banking; still, confirm the amount that applies with a counsellor first."] },
            { k: "h3", t: "Program or Degree?" },
            { k: "p", r: ["This program ends with IBM and capstone certificates, not a degree. So if your target employer insists on a master's, Learnbay also lists an online master's awarded by Woolf; see the ", link("master's in data science in the USA", MASTERS), " page."] },
            { k: "h3", t: "What a First Austin Data Role Looks Like Day to Day" },
            { k: "p", r: ["Job titles sound glamorous, yet first-year work is mostly practical. On a fab floor, for example, you might spend mornings checking sensor feeds and afternoons explaining yield dips to engineers."] },
            {
                k: "ul",
                items: [
                    [k("At a chip plant:"), " pulling tool logs with SQL, then flagging drifts before they cost wafers."],
                    [k("At a hospital system:"), " building weekly Power BI views of admissions and bed use."],
                    [k("At a credit union:"), " refreshing a default-risk model and documenting why scores changed."],
                    [k("At a software company:"), " testing an LLM feature against real user questions before launch."],
                ],
            },
            { k: "p", r: ["Each of those tasks maps to a module you will have practised. Consequently, your interview answers can point to a project that already did something similar."] },
            { k: "p", r: ["Stakeholders also matter more than newcomers expect. So build the habit of a short plain-English summary for every course project; it carries straight into the job."] },
            { k: "h3", t: "Mistakes Austin Learners Should Avoid" },
            {
                k: "ul",
                items: [
                    [k("Picking the batch by habit:"), " test the 8:30 PM Friday slot for two weeks first, because late nights wear thin."],
                    [k("Skipping statistics:"), " GenAI is exciting, yet interviews still probe probability and testing."],
                    [k("A generic capstone:"), " instead, choose a problem from the sector you want to join."],
                    [k("Waiting to apply:"), " start applying around month seven, once two projects are finished."],
                ],
            },
            { k: "h3", t: "Dana's Path" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Dana, 33, works as a process technician at a chip plant near Taylor. Rotating shifts push her toward the Friday-Saturday batch, and she chooses manufacturing as her elective."] },
            { k: "p", r: ["Four months in, she has an assistant that reads equipment manuals for her team. Then, by month seven, a downtime forecast is done, and her capstone predicts yield loss on synthetic sensor data."] },
            { k: "p", r: ["Finally, she rehearses the yield story in mock interviews and applies for manufacturing analyst roles in Central Texas."] },
            { k: "h3", t: "Where Austin Learners Join From" },
            { k: "p", r: ["Because classes are online, any address works. So learners can join from downtown, the Domain, East Austin, Round Rock, Cedar Park, Pflugerville, Georgetown, Leander, Kyle or San Marcos."] },
            { k: "p", r: ["You only need a laptop that runs Python and reliable internet. Mentors then set up every tool with you during orientation."] },
            { k: "h3", t: "Four Things to Settle Before You Pay" },
            {
                k: "ul",
                items: [
                    [k("The slot:"), " hold the batch hours on your calendar for a fortnight, then see if they survive."],
                    [k("The domain:"), " pick the industry you know best, since it drives your elective and capstone."],
                    [k("The target:"), " save three Austin job posts and also list their tools."],
                    [k("The budget:"), " check the dollar estimate in the fee section right before you pay."],
                ],
            },
            { k: "p", r: ["Then book a live demo class and judge the pace yourself. Living elsewhere in the US? In that case, see the ", link("data science course in USA", USA), " page for national employers and every time zone."] },
            { k: "note", r: ["Every Austin and Texas figure here is public labour-market data with a dated source. It reflects the market rather than Learnbay learner earnings, and no job is promised."] },
        ],
    },
    genai: {
        h2: "How GenAI Fits into This Course",
        body: [
            ["Austin's tech teams now ship LLM features alongside classic models. So the course drills prompt writing, vector embeddings, LangChain and LlamaIndex retrieval and model fine-tuning, along with responsible ChatGPT use."],
            [
                "Agent building comes after that, with AutoGen, CrewAI and LangGraph talking over MCP. For background, read ",
                link("agentic AI and the data science career", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                ".",
            ],
        ],
    },
    tools: { h2: "Your Data Science Toolkit", lead: "tools, from Excel, Python and SQL to Tableau, Power BI, Spark and GenAI frameworks, with deployment on AWS and Azure." },
    placement: {
        h2: "Career Support for Austin Learners",
        lead: [
            "Career Service PRO opens once you score at least 70% in course tasks and exams. It then runs for one year after the course and includes:",
        ],
        bullets: ["Six mock interviews with partner MNCs and startups", "A resume rebuilt around your Austin-relevant projects", "LinkedIn profiling, so recruiters find you", "Profile referrals through Learnbay's 350+ hiring partners"],
        jobsH2: "Which Data Science Jobs Suit Austin Learners?",
        jobsLead: [
            "Learnbay does not claim placements in Austin. Instead, a counsellor checks which partners recruit for the roles you qualify for. Roles this course prepares you for include data consultant, database manager, data architect and data warehouse engineer, plus:",
        ],
        market: [
            { k: "p", r: ["Austin's demand comes from software, chips, finance and healthcare. In fact, the data scientist role is 1.71 times as concentrated here as nationally (", src("BLS, Aug 2026", BLS_AUS), ")."] },
            {
                k: "ul",
                items: [
                    [k("Scale:"), " 31,960 software developers and 3,730 data scientists in the metro (", src("BLS, Aug 2026", BLS_AUS), ")."],
                    [k("Growth:"), " Texas data scientist jobs projected to rise 48% by 2034 (", src("O*NET, Oct 2026", ONET_TRENDS), ")."],
                    [k("Big campuses:"), " Apple's north Austin campus was built for up to 15,000 people (", src("Apple, Nov 2019", APPLE), ")."],
                ],
            },
        ],
        salaryH3: "Data Scientist Salary in Austin",
        salaryLead: [
            "The median data scientist in metro Austin earns $127,360, and the top 10% earn above $186,010 (",
            src("O*NET, BLS 2025 data", ONET_AUS),
            "). Austin against Texas:",
        ],
        salaryNote: ["These are market wages, so they are not Learnbay results. Experience, employer and work mode also move the figure."],
    },
    salary: {
        caption: "Data scientist pay in Austin and Texas, annual (BLS 2025 wage data via O*NET and the BLS Austin release; market figures, not Learnbay outcomes)",
        head: ["Area", "Low (10%)", "Median", "High (90%)"],
        rows: [
            ["Austin-Round Rock-San Marcos", "$74,640", "$127,360", "$186,010"],
            ["Texas", "$64,540", "$122,090", "$170,780"],
            ["Dallas-Fort Worth-Arlington", "-", "$127,750", "-"],
            ["Houston-Pasadena-The Woodlands", "-", "$106,750", "-"],
            ["San Antonio-New Braunfels", "-", "$103,290", "-"],
        ],
    },
    projects: {
        h2: "Data Science Projects for Austin Learners",
        intro: "You build in a small group with a project mentor. Next, a capstone in your elective earns a separate project certificate.",
        pick: [0, 3],
        demand: {
            h3: "Which Projects Match Austin's Demand?",
            lead: ["Here is how Austin's main sectors line up with this program's projects and modules:"],
            caption: "Austin demand mapped to program projects and modules (sources read 10 Dec 2026)",
            head: ["Sector", "Evidence", "Matching project or module"],
            rows: [
                ["Consumer tech and devices", [src("Apple Newsroom, Nov 2019", APPLE), ": north Austin campus for up to 15,000 staff"], "Samsung Health Monitor App; Amazon Customer Review Analysis"],
                ["Semiconductors", [src("Samsung Semiconductor, Dec 2026", SAS), ": an Austin foundry with 30 years in Central Texas"], "Manufacturing elective; time series in Statistics and ML"],
                ["Banks, insurers, credit unions", [src("Austin Chamber, Dec 2026", CHAMBER), ": Bank of America, Texas Mutual, UFCU"], "BMW Used Car Price Optimization (valuation); BFSI elective"],
                ["Healthcare systems", [src("Austin Chamber, Dec 2026", CHAMBER), ": Baylor Scott & White, St. David's, Ascension Seton"], "Healthcare elective; Power BI dashboards"],
                ["Software teams", [src("BLS, Aug 2026", BLS_AUS), ": 31,960 software developers in the metro"], "Agentic AI; Hadoop and Spark"],
            ],
            source: ["Partner and campus facts show where industries sit, not who is hiring today. So look at live Austin openings before you lock in a capstone topic."],
        },
    },
    centre: {
        h2: "Learning Live Online from Austin",
        body: [
            ["Learnbay has no classroom in Texas. Instead, every lesson, project review and mock interview runs live online at the Central-time slots above."],
            ["If you miss a class, you can watch the recording or sit in on another batch. You can also ask for a batch or timing change on the Learnbay app."],
            ["All Learnbay centres sit in India; Austin learners therefore get counselling by phone or WhatsApp."],
        ],
    },
    guidesIntro: "Want more reading before you commit? Start with these guides on picking a course, the skills Texas employers test, and the road ahead for data work.",
    faq: [
        {
            q: "How much is the data science course in Austin?",
            a: "Learnbay bills ₹1,20,000 + 18% GST in rupees. For a dollar view, the fee section refreshes its estimate daily and builds in a 7% conversion fee. A $1,700 one-time international price is listed too, and a counsellor confirms which one applies to you.",
        },
        {
            q: "What time are the classes in Austin?",
            a: "In Central standard time, the weekday batch runs 8:30 to 11:00 AM, Monday to Thursday. The weekend batch, however, runs 8:30 PM to 12:30 AM on Friday and Saturday. During daylight saving time, both therefore start one hour later.",
        },
        {
            q: "Is there an in-person data science class in Austin?",
            a: "No. Learnbay teaches Austin learners live online only. So you attend lectures, get project feedback, practise interviews and speak to counsellors online or by phone.",
        },
        {
            q: "How much do data scientists make in Austin?",
            a: "The median in the Austin-Round Rock-San Marcos metro is $127,360, from BLS 2025 data, and the BLS mean is $126,830. Meanwhile, the top 10% earn above $186,010. Still, treat them as market data, never as Learnbay outcomes.",
        },
        {
            q: "Which industries hire data talent in Austin?",
            a: "Mainly software, semiconductors, finance and healthcare. For example, the Austin Chamber's partners include Samsung Semiconductor, Bank of America, Texas Mutual and Baylor Scott & White, and Apple also runs a large north Austin campus. These are not Learnbay hiring partners, though.",
        },
        {
            q: "Can I keep my full-time Austin job while studying?",
            a: "Yes. Most full-time workers pick the Friday and Saturday night batch. Every session is also recorded, so a busy week is not lost; for longer gaps, the 3-year Flexi Pass puts you back in a later batch.",
        },
        {
            q: "Do I need a degree or coding experience?",
            a: "You need basic maths or statistics and at least 6 months of work experience for the elective and career track. Coding, however, starts from scratch, so non-programmers can join.",
        },
        {
            q: "How many data scientists work in Austin?",
            a: "BLS counted 3,730 data scientist jobs in the Austin-Round Rock-San Marcos metro in May 2025. The location quotient was 1.71, so the role is more concentrated there than in the US overall. Texas is also projected to grow from 21,940 data scientists in 2024 to 32,370 in 2034, or 48%.",
        },
    ],
    faqLabel: "Data Science Course in Austin",
    faqSub: "Questions from Austin learners: Central-time classes, fees in USD, pay and employers",
    courseDescription: "Live online data science training for Austin, Texas: 9 months of Python, statistics, ML, GenAI and agents, BI, SQL and Spark, on Central-time batches, with 8 to 15 live projects, IBM and capstone certificates, and Career Service PRO.",
    closing: {
        title: "Test your readiness for Austin data roles first.",
        body: "Ten minutes online shows how ready you are for Austin's data roles. Prefer a conversation instead? Then pick a Central-time slot for a counsellor call.",
        related: ["Still deciding between programs? Our guide on ", link("choosing a data science program", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), " walks through the trade-offs."],
    },
    areasLede: "Learners join the live online classes from across Austin and Central Texas.",
    sources: [
        `${BLS_AUS} | BLS release 26-1358-DAL (13 Aug 2026), Austin metro May 2025: data scientists 3,730, LQ 1.71, $126,830; software developers 31,960, LQ 2.28, $143,630; OR analysts 1,600, $98,030; DBAs 1,110, $117,420; CIRS 300, $144,400; all occupations $35.85/h vs US $33.54/h | 10 Dec 2026`,
        `${ONET_AUS} | O*NET local wages, BLS 2025, Austin: 10% $74,640, 25% $85,780, median $127,360, 75% $161,560, 90% $186,010 | 10 Dec 2026`,
        `${ONET_TX} | Texas 10% $64,540, median $122,090, 90% $170,780; Dallas $127,750, Houston $106,750, San Antonio $103,290 | 10 Dec 2026`,
        `${ONET_TRENDS} | Texas 21,940 (2024) to 32,370 (2034), +48%, 2,470 openings/yr; US +35% 2025-2035; updated 6 Oct 2026 | 10 Dec 2026`,
        `${APPLE} | Apple Newsroom 20 Nov 2019: $1B, 3M sq ft campus, 133 acres, 5,000 employees initially, room for 15,000 | 10 Dec 2026`,
        `${SAS} | Samsung Austin Semiconductor: foundry, 30 years of history in Central Texas | 10 Dec 2026`,
        `${CHAMBER} | Austin Chamber partner list: Samsung Semiconductor, TEL, HID Global, Accenture, Bank of America, Texas Mutual, UFCU, Baylor Scott & White, St. David's, Ascension Seton; Innovate Austin event on learning in the age of AI | 10 Dec 2026`,
    ],
};
export const applyCountry = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
