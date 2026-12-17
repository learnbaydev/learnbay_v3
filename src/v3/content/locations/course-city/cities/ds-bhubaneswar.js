import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Bhubaneswar: the live URL /datascience/india/data-science-course-training-in-bhubaneswar, kept
 * indexed. Built on the page's own live data (stories, support, fee block, domain electives, project cards). Learnbay
 * has no centre in Bhubaneswar, so the page is live online only (centre: null) and never implies a local office; the
 * nearest optional lab named in the copy is Salt Lake Sector V, Kolkata (contact.ts labsSection).
 *
 * Keywords (Semrush India, Keyword Owners sheet, 590/month): data science course in bhubaneswar, data science courses
 * in bhubaneswar, data science training in bhubaneswar, data science institute in bhubaneswar, data science course
 * fees in bhubaneswar. No AI head terms in headings (no AI Bhubaneswar page exists, so no AI link).
 *
 * Live page claims (data/datascience__india__data-science-course-training-in-bhubaneswar.json, read 9 Dec 2026):
 * CARRIED
 *  - IBM course and project certificates: kit certificates (IBM, capstone). Client, 10 Dec 2026: IIT Patna is not
 *    named on data science pages, so no line ties this program to it.
 *  - GenAI-inclusive syllabus, ChatGPT-style tools, ethical practice: genai section, syllabus bodies (agent safety).
 *  - Domain-oriented training and electives (BFSI, Manufacturing, Energy/Oil and Gas, Healthcare, Supply Chain/Retail):
 *    kit keeps the live list; domain intro.
 *  - Real-world / live projects, capstones in chosen domains, 10-12+ real-time projects: carried as the course file's
 *    "8 to 15 live industry projects and 2 to 3 capstone projects"; Bring Your Own Project.
 *  - "Big data course": Hadoop and Spark module (syllabus bodies, cards).
 *  - Comprehensive career support: resume building, 1:1 doubt clearing, mock interviews, LinkedIn profile review, job
 *    calls / referrals: placement bullets; 350+ hiring partners (the live page's own "350+ leading MNCs").
 *  - Prerequisites (basic maths/statistics, basic domain knowledge); CS, IT or non-technical graduates: fit, who.
 *  - 1000+ alumni working right after the course; 300+ in data science lead or manager roles after the Data Science and
 *    AI program for Managers and Leaders: placement market paragraph.
 *  - Flexible weekday or weekend batches, hybrid learning facility: modes (live online; the hybrid lab is in Kolkata).
 *  - No-cost EMI, installments, zero-interest loans within 12 months: kit fee block, local fee FAQ.
 *  - Recorded sessions for missed classes, batch/timing change on request, mentor change on request: modes, why intro.
 *  - 24/7 learner support, phone and WhatsApp, reviews, the 9K+ / 175% band: kept by the kit (175% not repeated).
 * LEFT OUT
 *  - "Best"/"Top" in title and H1: "best" belongs to the city blogs.
 *  - Duration 9-13 months: this program is 9 months.
 *  - "Classroom and online instructor-led training" (FAQ answer): there is no Learnbay classroom in Bhubaneswar; the
 *    copy names the nearest optional lab (Kolkata) instead.
 *  - "INR 4.5-15 lacs per year in Bhubaneswar": no source on the page and none found; Taggd's national table is shown.
 *  - "Two IBM certifications ... and MS (Microsoft) certification": Microsoft is not a certificate of the Data Science
 *    and GenAI Program (course-ds.ts); flagged for the client. The kit keeps the live collaboration artwork.
 *  - "100% job and placement support", "assured career success": absolute promises.
 *  - "Job and placement services for three years": conflicts with the published 1-year job assistance term (hub FAQ).
 *  - "Six 1:1 mock interviews": the count is not published for this program; kept as 1:1 mock interviews.
 *  - Early-bird 15-20% discount: superseded by up to 25% scholarship. 70% eligibility, 6 months' experience for the
 *    placement program, group discount, refund: hub FAQ.
 *  - Extra role titles (e.g. "Data Analyst (Commercial & E-commerce)"): the kit shows the course's own role list.
 */
// Sources, each read on 9 Dec 2026
// Sambad English, 9 Oct 2025: Odisha E&IT Department: 300+ IT companies in Bhubaneswar, Jatni and Khordha, nearly 35,000
// professionals; 27,000+ jobs 2018-2024, ~80% from Odisha; 70+ companies opened offices in 7 years; Infocity-SEZ and
// Infocity-II (Infovalley); Odisha Technology Centre houses Accenture and Cognizant; IT towers incl. OCAC Tower, Fortune Tower
const SAMBAD = "https://sambadenglish.com/latest-news/bhubaneswar-emerging-as-major-it-hub-with-over-70-companies-in-last-7-years-10543230";
// Sambad English, 25 Aug 2025: Odisha IT Policy 2025 approved; direct and indirect employment for 1 million people in IT
// and ITeS; capital and interest subsidies, land and rental support, GST reimbursement
const IT_POLICY = "https://sambadenglish.com/latest-news/odisha-approves-it-policy-2025-eyes-1-million-new-jobs-9743807";
// Odisha Bytes, 21 Nov 2025: Odisha GCC Policy 2025: Rs 1,000 crore+ investment, at least five GCC hubs, 50,000+ direct
// and indirect jobs
const GCC = "https://odishabytes.com/odisha-to-have-gcc-policy-2025-to-attract-rs-1000-cr-investments-create-50000-jobs/";
// Indeed India: "25 Data Scientist Job Vacancies in Bhubaneswar, Odisha"; Tata Insights and Quants, Mindfire Solutions,
// Tatwa Technologies, Accenture among employers
const INDEED = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Indeed India: "25 Data Analyst Job Vacancies in Bhubaneswar, Odisha"; Inbow Labs, Tata Insights and Quants, Tatwa
// Technologies, InstaSafe among employers; some listings titled MIS Executive or Business Analyst
const INDEED_DA = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Indeed India, same day: "800 Data Scientist Job Vacancies in Marathahalli, Bengaluru" (radius search), for comparison
const INDEED_BLR = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// foundit via Business Today, 1 Jul 2026: 64% of new GCC roles in 2026 need AI, data science or automation skills
const FOUNDIT = "https://www.businesstoday.in/amp/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
// Taggd, 25 Nov 2025: the national data science salary table in course-ds.ts
const TAGGD = "https://taggd.in/blogs/data-science-jobs/";
// Projects-in-demand table, each read on 10 Dec 2026
// Invest Odisha, IT/ITES and ESDM page (live, undated): "Presence of India's leading IT companies such as Tata Consultancy
// Services, Infosys, Wipro, etc."
const INVEST = "https://investodisha.gov.in/esdm";
// OrissaPOST, Aug 2023: "The new centre of Infosys BPM ... is the first such facility of the company in eastern India."
const INFY_BPM = "https://www.orissapost.com/odisha-cm-naveen-patnaik-inaugurates-infosys-bpm-centre-in-bhubaneswar";
// PSU Connect, Nov 2026: NALCO e-office workshop in Bhubaneswar for executives of the corporate office
const NALCO = "https://www.psuconnect.in/psu-news/nalco-organises-e-office-workshop-for-corporate-executives";
// Tata Steel press release, May 2025: Chief Minister of Odisha inaugurated the expanded Tata Steel Kalinganagar plant
const TSK = "https://www.tatasteel.com/newsroom/press-releases/india/2025/tata-steel-inaugurates-phase-ii-expansion-of-kalinganagar-operations/";
// Medical Dialogues, Jan 2026: AIIMS Bhubaneswar "recognised as the No. 1 Government Facility in Health Record Linking"
const AIIMS = "https://medicaldialogues.in/amp/news/health/hospital-diagnostics/aiims-bhubaneswar-achieves-top-rank-in-health-records-linking-under-ayushman-bharat-163275";
// OrissaPOST, May 2024: Manipal Hospitals integrated the 400-bed AMRI hospital in Bhubaneswar
const MANIPAL = "https://www.orissapost.com/manipal-hospitals-takes-over-amri-bhubaneswar/";
// ANI via Asianet Newsable, Apr 2026: Paradip Port's record 156.45 MMT cargo; Kalinga International Coal Terminal grew 18.92%
const PARADIP = "https://newsable.asianetnews.com/india/paradip-port-joins-155-mmt-club-with-record-15645-mmt-cargo-haul-articleshow-siknnbt";
// Republic World (company release), 17 Feb 2026: Bhubaneswar-based Annapurna Finance secured a USD 100 million social loan
const ANNAPURNA = "https://www.republicworld.com/initiatives/annapurna-finance-raises-usd-100-million-through-syndicated-multi-currency-social-loan-facility";
const MANAGERS = "/datascience/data-science-ai-for-managers";
const ANALYTICS = "/artificial-intelligence/generative-ai-analytics-course";
const DS_INDIA_BLOG = "/blogs/best-data-science-course-in-india";
export const DS_BHUBANESWAR_CITY = {
    course: "ds",
    place: "india",
    slug: "data-science-course-training-in-bhubaneswar",
    city: "Bhubaneswar",
    key: "bhubaneswar",
    locality: "Bhubaneswar",
    region: "Odisha",
    centre: null,
    // 57 characters
    title: "Data Science Course in Bhubaneswar, Live Online - Learnbay",
    description: "Data science course in Bhubaneswar with no commute: 9 months of live online classes, industry projects, placement help. ₹1,20,000 + GST, no-cost EMI.",
    ogDescription: "Odisha learners study data science live online with Learnbay: Python, statistics, machine learning, BI and LLM projects, plus IBM and capstone certificates and help with the job search.",
    keywords: [
        "data science course in Bhubaneswar",
        "data science courses in Bhubaneswar",
        "data science training in Bhubaneswar",
        "data science institute in Bhubaneswar",
        "data science course fees in Bhubaneswar",
    ],
    updated: "2026-12-10",
    h1: "Data Science Course in Bhubaneswar",
    h1Span: "Live Online for Working Professionals",
    reviewShuffle: 41,
};
const C = DS_BHUBANESWAR_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI Program · 100% Live Online",
        lede: [
            "The ",
            k("data science course in Bhubaneswar"),
            " from Learnbay streams every class live, so Patia, Nayapalli or Khandagiri works as your classroom. Over 9 months, mentors first take you through Python scripts, then ML models, dashboards and LLM projects.",
        ],
    },
    answer: "The data science course in Bhubaneswar that Learnbay offers is its Data Science and GenAI Program, run fully live online for 9 months on weekday evenings or weekend mornings. It costs ₹1,20,000 + GST with no-cost EMI over 6, 9 or 12 months. It also awards an IBM course completion certificate and a capstone certificate, and includes placement assistance.",
    about: {
        h2: "Data Science Course in Bhubaneswar: Program Overview",
        intro: [
            "One live online syllabus moves you from Python basics to machine learning, LLM apps, BI and big data, through 8 to 15 industry projects and 2 to 3 capstones. So you leave with:",
        ],
        outcomes: [
            { icon: "zap", title: "A churn prediction model", body: "Flags the customers likely to leave, then gives reasons a manager can act on." },
            { icon: "chat", title: "A text analytics pipeline", body: "Turns reviews or tickets into topics and sentiment you can track over time." },
            { icon: "file", title: "A Tableau data story", body: "A short, clear narrative from raw data, built for a business audience." },
        ],
        note: [
            k("Odisha's IT base:"),
            " over 300 IT companies operate across Bhubaneswar, Jatni and Khordha, employing nearly 35,000 professionals, according to the state's Electronics and IT Department (",
            src("Sambad English, Oct 2025", SAMBAD),
            ").",
        ],
        careerH2: "How Strong Is the Data Science Job Market in Bhubaneswar?",
        career: [
            [
                "It is growing, from a smaller base than the metros. Between 2018 and 2024, more than 27,000 people found jobs at IT firms in and around the city, about 80% of them from Odisha (",
                src("Sambad English, Oct 2025", SAMBAD),
                ").",
            ],
            [
                "Policy also adds momentum. Odisha's GCC Policy 2025 targets over ₹1,000 crore of investment, at least five GCC hubs and 50,000+ direct and indirect jobs (",
                src("Odisha Bytes, Nov 2025", GCC),
                "). Still, those are targets, not results.",
            ],
            ["Many data roles open to Odisha learners are hybrid or based in bigger hubs, so studying live online keeps both doors open. Worried about automation? Our blog weighs up ", link("the risk of AI taking data scientist jobs", "/blogs/will-ai-replace-data-scientists"), "."],
        ],
        stats: [
            { value: "300+", label: "IT companies in Bhubaneswar, Jatni and Khordha (Odisha E&IT Dept)" },
            { value: "50,000+", label: "jobs targeted by Odisha's GCC Policy 2025" },
            { value: "129%*", label: "mean pay rise in alumni self-reports" },
        ],
        statsNote: `${STAR_NOTE} State figures are market data and policy targets, not Learnbay outcomes.`,
    },
    modes: {
        h3: "How Bhubaneswar Learners Study: Fully Live Online",
        intro: "Learnbay has no centre in Bhubaneswar, but the course does not need one. So both batches stream live with the same mentors and projects.",
        weekday: ["Monday to Thursday nights, roughly 10 hours live", "Personal doubt-solving time with a mentor", "Recorded sessions when a shift runs late"],
        weekend: ["Two weekend mornings, roughly 8 hours live", "Bring Your Own Project from your current job", "3-year Flexi subscription to repeat any module"],
        third: ["Built for learners in Bhubaneswar, Cuttack and across Odisha", "Nearest optional Learnbay lab: Salt Lake Sector V, Kolkata"],
    },
    join: {
        h2: "Four Steps to Join from Bhubaneswar",
        steps: [
            [k("Book a live demo:"), " attend a real class online, then call a counsellor to settle questions on the fee, EMI and timings."],
            [k("Take the 10-minute test:"), " it then maps your current skills against the data roles you are aiming for."],
            [k("Get your plan:"), " a counsellor reviews your profile, sets a learning plan and also confirms any scholarship of up to 25%."],
            [k("Enroll online:"), " choose your batch, then pay ₹1,20,000 + GST upfront or spread it as no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "Weekday batch: Monday to Thursday, 8:00-10:30 PM IST. Weekend batch: Saturday and Sunday, 8:00 AM-12:00 PM IST. Projects also take a few more hours each week.",
    },
    why: {
        h2: "Why Learnbay for Data Science Training in Bhubaneswar?",
        intro: [
            [
                "Employers judge data candidates on the problems they have solved. That is why Learnbay's ",
                k("data science training in Bhubaneswar"),
                " ties every module to a project, reviewed by a mentor before the next one starts.",
            ],
            ["You work in a small group with your own project mentor. Still, you can ask for a different mentor if the teaching style does not suit you, and batch or timing changes are possible on request."],
        ],
        cards: [
            { icon: "rocket", title: "Projects with real data", body: "8 to 15 live industry projects and 2 to 3 capstones in your domain." },
            { icon: "cpu", title: "Python to big data", body: "NumPy, Pandas and SQL first, then MongoDB, Hadoop and Spark." },
            { icon: "chat", title: "Live, interactive classes", body: "Raise questions in class, or book personal doubt time later." },
            { icon: "infinity", title: "Three years of Flexi access", body: "Rejoin a later live batch, so you can revise any topic you found hard." },
            { icon: "briefcase", title: "Job-readiness support", body: "Resume, LinkedIn and mock interview help, plus referrals." },
            { icon: "award", title: "IBM certification", body: "An IBM course completion certificate and a capstone project certificate." },
        ],
        whoH3: "Who Takes This Course from Bhubaneswar?",
        who: [
            { icon: "cpu", title: "Infocity professionals", body: "Coders, QA staff and application support teams ready for analytics." },
            { icon: "briefcase", title: "Domain specialists", body: "Banking, energy or healthcare staff, because they already understand the data." },
            { icon: "brain", title: "Recent graduates", body: "From CS, IT or non-technical streams; Python is taught from scratch." },
        ],
        whoMore: [
            "Prefer analytics with GenAI over full data science? Look at ",
            link("Data Analytics with Generative AI", ANALYTICS),
            ". Leading a team already? See ",
            link("Data Science and AI for Managers", MANAGERS),
            ".",
        ],
        fitH3: "Should You Join This Course?",
        fit: {
            yes: ["You want to move into data science from any background", "You have 8-10 hours a week for classes and projects", "School-level maths and statistics feel manageable", "You want work you can show in interviews"],
            no: ["You want a guaranteed job in a few months", "You only want self-paced videos", "You need a classroom in Bhubaneswar itself"],
        },
        vsH3: "How Learnbay Compares with a Typical Program",
    },
    domain: {
        h2: "Domain Electives: Make Your Data Skills Industry-Specific",
        intro: [
            "When you compare ",
            k("data science courses in Bhubaneswar"),
            ", check for domain depth. Here you choose one elective (banking, manufacturing, energy, healthcare or retail), and a mentor guides you towards the closest match to your work.",
        ],
    },
    cert: { h2: "IBM and Capstone Certification", lead: "You finish with two certificates employers can check, so both your course and your capstone are on record:" },
    syllabus: {
        h2: "Data Science Syllabus: Ten Modules Over 9 Months",
        intro: "Modules begin with orientation and Python, then cover model foundations, LLMs, agents, statistics and machine learning, advanced ML, BI tools, databases and big data. Tap a module, then its chapters appear.",
        bodies: [
            "A first week of setup and mentor introductions, then a plan for the data roles open to Odisha learners.",
            "Python from loops and functions to OOP, regex and error handling, then NumPy and Pandas for real tables.",
            "How models learn: regression, classification and neural networks, then NLP and BERT, as groundwork for LLMs.",
            "LLMs hands-on: prompt engineering, Hugging Face and RAG first, then fine-tuning, GANs and VAEs, image models and LLMOps.",
            "Build agents with AutoGen, CrewAI and LangGraph, link them through MCP, and also learn where agents need human checks.",
            "Statistics you will be tested on, EDA, then regression, classification, clustering, boosting and classical forecasting.",
            "A deeper NLP module: cleaning text and word embeddings, then transformers, seq2seq models, topic modelling and evaluation.",
            "Analytics essentials, then Power BI dashboards with DAX and Tableau stories for business readers.",
            "Write SQL that answers business questions, then store and query documents in MongoDB.",
            "Hadoop and Spark basics and ecosystems, so you are ready the day your dataset outgrows Pandas.",
        ],
    },
    local: {
        h2: "Studying Data Science from Bhubaneswar: Jobs, Policy and Routine",
        blocks: [
            { k: "p", r: ["Bhubaneswar is a growing IT city rather than a metro, so that shapes how you should plan a data career from here. The facts below come from state and news sources read in December 2026."] },
            { k: "h3", t: "The city's IT base: Infocity, Infovalley and the towers" },
            {
                k: "p",
                r: [
                    "Infocity-SEZ and Infocity-II (Infovalley) are the city's IT special economic zones, and many firms also rent space in towers such as OCAC Tower, Fortune Tower and O-Hub (",
                    src("Sambad English, Oct 2025", SAMBAD),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["More than 70 IT companies opened offices in the last seven years. Also, the Odisha Technology Centre houses Accenture and Cognizant (", src("Sambad English, Oct 2025", SAMBAD), ")."],
            },
            { k: "h3", t: "What the hiring record says about local talent" },
            {
                k: "p",
                r: [
                    "The state's numbers favour people who stay. Of the 27,000+ jobs IT firms created around Bhubaneswar between 2018 and 2024, roughly 80% went to people from Odisha (",
                    src("Sambad English, Oct 2025", SAMBAD),
                    ").",
                ],
            },
            {
                k: "p",
                r: ["The report does not split those jobs by role, so the share in data work is unknown. But with fewer specialist openings than a metro, a portfolio of finished projects carries real weight when you apply locally."],
            },
            {
                k: "p",
                r: ["The same report also mentions a Zoho data centre planned in Khordha district. Data centres hire for infrastructure first, but they also bring log, energy and capacity data that someone has to analyse."],
            },
            { k: "h3", t: "What Odisha's policies aim for" },
            {
                k: "ul",
                items: [
                    [k("IT Policy 2025:"), " direct and indirect jobs for 1 million people in IT and ITeS, backed by capital and interest subsidies, land and rental support and GST reimbursement (", src("Sambad English, Aug 2025", IT_POLICY), ")."],
                    [k("GCC Policy 2025:"), " over ₹1,000 crore of investment, at least five GCC hubs and 50,000+ direct and indirect jobs (", src("Odisha Bytes, Nov 2025", GCC), ")."],
                    [k("Why it matters for data skills:"), " foundit's 2026 tracker put the share of new GCC openings in India demanding AI, data or automation expertise at 64% (", src("Business Today, 1 July 2026", FOUNDIT), ")."],
                ],
            },
            { k: "note", r: [k("Targets, not outcomes."), " Policy numbers describe what the state hopes to attract. So they are not Learnbay results, and they will take years to show up in hiring."] },
            { k: "h3", t: "Data openings listed in Bhubaneswar this month" },
            { k: "p", r: ["Indeed's Bhubaneswar searches on 9 December 2026 showed a modest but real local market. Still, expect these counts to change week to week."] },
            {
                k: "table",
                caption: "Bhubaneswar snapshot from Indeed, taken 9 Dec 2026; the firms are advertisers, not Learnbay recruiters",
                head: ["Role", "Listings", "Hiring firms named", "Link"],
                rows: [
                    ["Data Scientist", "25", "Tata Insights and Quants, Mindfire Solutions, Tatwa Technologies, Accenture", [src("Indeed, Dec 2026", INDEED)]],
                    ["Data Analyst", "25", "Inbow Labs, Tata Insights and Quants, Tatwa Technologies, InstaSafe", [src("Indeed, Dec 2026", INDEED_DA)]],
                ],
            },
            {
                k: "p",
                r: ["Some analyst listings carry titles such as MIS Executive or Business Analyst. If you work in reporting today, those titles are a natural first step, and the SQL, Power BI and statistics modules cover the core of them."],
            },
            { k: "p", r: ["With 25 openings per search, it pays to widen the net. So apply locally, to hybrid roles, and to hubs such as Bengaluru, Hyderabad and Kolkata where data teams are larger."] },
            { k: "h3", t: "Which modules each Bhubaneswar title needs" },
            {
                k: "table",
                caption: "Learnbay's guide to the titles seen in Bhubaneswar listings and the program modules behind them",
                head: ["Listing title", "What the job asks", "Where the course covers it"],
                rows: [
                    ["MIS Executive", "Excel-style reporting moved into SQL and dashboards", "DBMS module; Power BI and Tableau module"],
                    ["Business Analyst", "Turning questions from managers into numbers", "Statistics and ML; analytics essentials"],
                    ["Data Analyst", "Cleaning, exploring and charting data", "Python, Pandas and Seaborn; EDA; SQL"],
                    ["Data Scientist", "Predictive models and their evaluation", "Statistics and ML; advanced ML; capstones"],
                ],
            },
            { k: "p", r: ["If you already hold one of the first two titles, the course lets you keep that job while you build toward the last two."] },
            {
                k: "p",
                r: ["One practical route: use your current MIS or reporting role as a testing ground. First rebuild one recurring report in SQL and Power BI, then add a simple forecast to it. So it becomes a project you can explain in any interview."],
            },
            { k: "h3", t: "A realistic study week" },
            { k: "p", r: ["Learnbay's batches are set for people with day jobs. So, with no commute to a classroom, your week can look like this:"] },
            {
                k: "ul",
                items: [
                    [k("Weekday batch:"), " live classes Monday to Thursday, 8:00-10:30 PM IST, then a few weekend hours on projects."],
                    [k("Weekend batch:"), " live classes Saturday and Sunday, 8:00 AM-12:00 PM IST, with project work on two or three weekday evenings."],
                    [k("Either way:"), " plan 8-10 hours a week, and use recordings when office work runs late."],
                ],
            },
            { k: "p", r: ["A steady broadband connection and a laptop that runs Python notebooks are all the equipment you need. Heavier work then runs in Google Colab in the browser."] },
            { k: "h3", t: "Habits that help online learners in Odisha finish" },
            {
                k: "ul",
                items: [
                    [k("Fix your slot:"), " treat the 8:00 PM class like a work meeting that nobody at home should interrupt."],
                    [k("Keep a backup connection:"), " a phone hotspot covers a broadband cut on a stormy evening, and recordings cover the rest."],
                    [k("Use your batch group:"), " post doubts the same night, while the class is fresh, instead of saving them for the weekend."],
                    [k("Book 1:1 time early:"), " a short mentor call in week three saves a stuck project in week six."],
                ],
            },
            { k: "h3", t: "Project ideas with an Odisha angle" },
            { k: "p", r: ["Choose one of these for Bring Your Own Project, or instead adapt it to your employer's data. They are suggestions, not records of past learners' work."] },
            {
                k: "cards",
                items: [
                    { icon: "layers", title: "Steel and metals demand model", body: "Forecast demand or prices for a metals product with the course's time series methods." },
                    { icon: "zap", title: "Power outage predictor", body: "Use weather and grid data to flag the feeders most at risk on stormy days." },
                    { icon: "file", title: "Tourism footfall dashboard", body: "Track visitor trends for Puri or Konark in Tableau from public data." },
                ],
            },
            { k: "p", r: ["Over nine months, steady habits beat bursts of effort. So keep the same two or three study slots each week; the capstone stage is then far easier than cramming before every deadline."] },
            { k: "h3", t: "Joining from anywhere in Odisha" },
            {
                k: "p",
                r: ["All it takes is a stable connection: Patia, Chandrasekharpur, Nayapalli, Saheed Nagar and Khandagiri in the city, or Cuttack, Puri and Khordha nearby. The classes, mentors and certificates are also the same as in every Learnbay city."],
            },
            {
                k: "p",
                r: ["Want to build in person one day? Learnbay's closest lab to Odisha is in Kolkata's Salt Lake Sector V. But it is optional, and nothing in the course depends on visiting it."],
            },
            { k: "h3", t: "Bhubaneswar's IT addresses at a glance" },
            { k: "p", r: ["Knowing where employers sit helps you target applications and networking events. For example, the state's own figures, reported in October 2025, describe these clusters:"] },
            {
                k: "table",
                caption: "IT clusters around Bhubaneswar named by Odisha's E&IT Department, via Sambad English, Oct 2025",
                head: ["Cluster", "What it is", "Worth knowing"],
                rows: [
                    ["Infocity-SEZ", "IT special economic zone", "One of the two IT SEZs in the city"],
                    ["Infocity-II", "Second IT special economic zone", "Also known as Infovalley"],
                    ["Government IT towers", "OCAC Tower, Fortune Tower, IDCO Tower, Tower-2000, O-Hub, Shakti Bhawan", "Office space for many smaller firms"],
                    ["Odisha Technology Centre", "A 51,000 sq ft facility", "Houses Accenture and Cognizant"],
                    ["Khordha district", "Planned Zoho data centre", "A sign of infrastructure investment nearby"],
                ],
            },
            { k: "p", r: ["Source: ", src("Sambad English, Oct 2025", SAMBAD), ". Company presence is a market fact, so it says nothing about who Learnbay places."] },
            { k: "h3", t: "Your present role and a sensible first data target" },
            { k: "p", r: ["Odisha learners come from varied jobs. Still, these pairings are planning suggestions from Learnbay, not records of what past learners achieved."] },
            {
                k: "table",
                caption: "Planning pairs for Bhubaneswar backgrounds, prepared by Learnbay",
                head: ["Today you are", "Aim first for", "Your proof project"],
                rows: [
                    ["Application support engineer in Infocity", "Data analyst", "Ticket-volume analysis with a weekly forecast"],
                    ["Bank or cooperative bank officer", "Credit or risk analyst", "A loan default model that explains each score"],
                    ["Mining or metals operations engineer", "Operations analyst", "Equipment downtime prediction from logs"],
                    ["Maths or statistics teacher", "Junior data scientist", "A hypothesis-testing study on public data"],
                    ["Final-year BTech or MCA student", "Trainee data analyst", "An end-to-end SQL plus Tableau case study"],
                ],
            },
            { k: "h3", t: "The course month by month (approximate)" },
            { k: "p", r: ["Exact dates depend on your batch. Still, as a rough guide, a Bhubaneswar learner on either batch can expect this progression:"] },
            {
                k: "ol",
                items: [
                    [k("First month:"), " orientation and Python, ending with a cleaned dataset and your first charts."],
                    [k("Second and third months:"), " model foundations and generative AI, ending with a document Q&A demo."],
                    [k("Fourth month:"), " agentic AI, where you wire an agent to tools with LangGraph or CrewAI."],
                    [k("Fifth and sixth months:"), " statistics, machine learning and advanced NLP, the heart of most interviews."],
                    [k("Seventh month:"), " Power BI, DAX and Tableau, so your results reach decision makers."],
                    [k("Last two months:"), " SQL, MongoDB, Hadoop and Spark, alongside 2 to 3 capstone projects."],
                ],
            },
            { k: "p", r: ["If a stretch runs into office deadlines or exams, the 3-year Flexi subscription lets you take it again with a later live batch."] },
            { k: "h3", t: "Decoding a data job listing in Bhubaneswar" },
            { k: "p", r: ["With about 25 openings per search on Indeed (", src("Indeed, Dec 2026", INDEED), "), each local post deserves a careful read. Ask these questions before applying:"] },
            {
                k: "ul",
                items: [
                    [k("Is it analytics or engineering?"), " A 'data scientist' search also returns engineering-heavy posts, so judge the duties rather than the title."],
                    [k("Is the role on-site?"), " First check whether the post says in person, hybrid or remote, then plan around it."],
                    [k("Which stack is named?"), " Then match your strongest project to it: SQL and Power BI for analyst posts, Python and Spark for engineering."],
                    [k("Is a domain mentioned?"), " Banking, healthcare or e-commerce in the text is a cue to lead with your elective."],
                ],
            },
            { k: "h3", t: "Interview preparation for local employers" },
            {
                k: "p",
                r: ["The local listings mix analytics specialists such as Tata Insights and Quants, software firms such as Mindfire Solutions and Tatwa Technologies, and global services firms such as Accenture (", src("Indeed, Dec 2026", INDEED), ")."],
            },
            {
                k: "ul",
                items: [
                    [k("Analytics specialists:"), " expect statistics questions, so revise hypothesis tests, sampling and model evaluation metrics."],
                    [k("Software firms:"), " expect a Python coding round and SQL joins, so practise both under a timer."],
                    [k("Global services firms:"), " prepare a clear walkthrough of one capstone and how it would scale for a client."],
                ],
            },
            { k: "p", r: ["So ask your career consultant to frame each 1:1 mock interview around one of these employer types."] },
            { k: "h3", t: "Staying in Odisha or moving for work" },
            {
                k: "p",
                r: ["Staying is a real option. For example, of the 27,000+ jobs created around the city between 2018 and 2024, about 80% went to people from Odisha (", src("Sambad English, Oct 2025", SAMBAD), ")."],
            },
            {
                k: "p",
                r: ["Still, bigger hubs list far more data roles. An Indeed search centred on Bengaluru's Marathahalli showed 800 data scientist vacancies on the same day (", src("Indeed, Dec 2026", INDEED_BLR), "), against 25 in Bhubaneswar."],
            },
            { k: "p", r: ["Because every class is online, you can build your portfolio at home, apply locally first, and decide on a move only when a concrete offer is on the table."] },
            { k: "h3", t: "Setting up a home study corner" },
            {
                k: "ul",
                items: [
                    ["A laptop with 8 GB of RAM or more handles the notebooks, but Colab covers heavier models."],
                    ["A headset with a microphone makes it easy to ask questions in live class."],
                    ["A second screen, even a basic one, also helps when you code along with the mentor."],
                    ["A fixed desk, however small, tells your brain it is study time."],
                ],
            },
            { k: "h3", t: "A pre-enrolment checklist for Odisha learners" },
            {
                k: "ul",
                items: [
                    ["First sit in on a live demo and check that your connection holds through a full class."],
                    ["Choose weekday evenings or weekend mornings, then clear those slots for nine months."],
                    ["Shortlist a domain elective that matches your current or target industry."],
                    ["Settle the fee route: full payment, no-cost EMI over 6, 9 or 12 months, or a zero-interest loan."],
                    ["Note that there is no Bhubaneswar centre; decide whether an occasional Kolkata lab visit matters to you."],
                ],
            },
            { k: "h3", t: "Matching an elective to Odisha's industries" },
            { k: "p", r: ["The program offers electives in banking and finance, manufacturing, energy and oil and gas, healthcare, and supply chain and retail. So pick the one closest to the data you can actually reach."] },
            {
                k: "table",
                caption: "Elective suggestions by background, drawn up by Learnbay for Odisha learners",
                head: ["If your work touches", "Consider this elective", "Example question to model"],
                rows: [
                    ["Steel, aluminium or mining operations", "Manufacturing", "Which machines are likely to fail next month?"],
                    ["Power distribution or utilities", "Energy", "How much load will each feeder carry on a hot evening?"],
                    ["Banks, insurers or microfinance", "BFSI", "Which borrowers are drifting toward default?"],
                    ["Hospitals, labs or diagnostics", "Healthcare", "How long will patients wait at each department?"],
                    ["Retail chains or distributors", "Supply chain and retail", "How much stock should each store hold?"],
                ],
            },
            { k: "h3", t: "What to ask before paying" },
            {
                k: "ul",
                items: [
                    ["How do I reach my mentor between classes, and how quickly are doubts answered?"],
                    ["Can I switch from the weekend to the weekday batch if my shift pattern changes?"],
                    ["How do online project reviews and mock interviews get scheduled?"],
                    ["Which scholarship band might apply to my profile, and what decides it?"],
                    ["If I want one in-person lab session later, how is a Kolkata slot booked?"],
                ],
            },
            { k: "h3", t: "A typical weekday-batch fortnight" },
            {
                k: "table",
                caption: "An illustrative two-week rhythm for an Odisha learner on the weekday batch",
                head: ["When", "Activity", "Hours, roughly"],
                rows: [
                    ["Mon-Thu, week 1", "Live classes, 8:00-10:30 PM IST", "10"],
                    ["Saturday, week 1", "Assignment and project work at home", "3"],
                    ["Mon-Thu, week 2", "Live classes plus one 1:1 doubt session", "10-11"],
                    ["Sunday, week 2", "Project review prep and revision", "3"],
                ],
            },
            { k: "p", r: ["The numbers are a planning aid, not a requirement. Some weeks are lighter, but capstone weeks need more."] },
            { k: "h3", t: "Odisha IT Policy 2025: the support on offer" },
            { k: "p", r: ["The policy approved in August 2025 sets out what the state will offer IT and ITeS firms that invest in Odisha:"] },
            {
                k: "table",
                caption: "Support measures in Odisha's IT Policy 2025, as reported by Sambad English, Aug 2025",
                head: ["Measure", "What it means for firms"],
                rows: [
                    ["Capital and interest subsidies", "Lower cost of setting up and financing new offices"],
                    ["Land and rental support", "Cheaper space in the state's IT locations"],
                    ["GST reimbursement", "A share of tax paid returned to eligible firms"],
                    ["Employment goal", "Direct and indirect jobs for 1 million people in IT and ITeS"],
                ],
            },
            { k: "p", r: ["Source: ", src("Sambad English, Aug 2025", IT_POLICY), ". These are incentives and goals; whether they turn into data roles depends on which firms arrive and what they build."] },
            { k: "h3", t: "Words you will meet in Odisha data listings" },
            {
                k: "ul",
                items: [
                    [k("MIS:"), " management information system reports, usually built in Excel today and in SQL or Power BI tomorrow."],
                    [k("ETL:"), " extract, transform and load; moving data between systems, taught through SQL and Spark."],
                    [k("KPI dashboard:"), " a live view of key numbers for managers, built in the Power BI and Tableau module."],
                    [k("Predictive model:"), " a model that estimates what happens next, covered in Statistics and ML."],
                    [k("GenAI or LLM:"), " tools such as RAG assistants and agents, covered in two dedicated modules."],
                ],
            },
            { k: "h3", t: "Festival weeks and family commitments" },
            {
                k: "p",
                r: ["Rath Yatra, Durga Puja and wedding season can each take a week out of an Odisha calendar. So mark them when you choose your batch, and plan to catch up from recordings instead of skipping a module."],
            },
            { k: "p", r: ["If a longer break is unavoidable, the 3-year Flexi subscription lets you rejoin the same module with a later live batch, so nothing is lost."] },
            { k: "h3", t: "Is your portfolio ready to send out?" },
            {
                k: "ul",
                items: [
                    ["Each project has a one-paragraph summary a recruiter can read in thirty seconds."],
                    ["Your notebooks run top to bottom without errors on a fresh machine."],
                    ["At least one project uses data from banking, energy, manufacturing or another Odisha-relevant sector."],
                    ["Your LinkedIn headline names the role you want, not only the one you have."],
                ],
            },
            { k: "p", r: ["Your career consultant reviews the resume and LinkedIn profile, so bring this checklist to that session."] },
            { k: "h3", t: "One learner from Patia" },
            { k: "note", r: ["Read the story as an illustration."] },
            {
                k: "p",
                r: ["Suppose Sourav supports a banking application at an Infocity firm. He takes the weekend batch, studies two evenings a week, then uses anonymised ticket data for his own project."],
            },
            {
                k: "p",
                r: ["His capstones cover loan default prediction and a Power BI view of ticket trends. So in interviews he can explain the data, the model, the error rate and what the business would do with it."],
            },
            { k: "h3", t: "Beyond Infocity: Odisha's metals, health and port data" },
            {
                k: "p",
                r: ["Odisha's economy runs on more than IT services. For example, NALCO runs its corporate office in Bhubaneswar (", src("PSU Connect, Nov 2026", NALCO), "), and Tata Steel expanded its Kalinganagar plant in 2025 (", src("Tata Steel, May 2025", TSK), ")."],
            },
            {
                k: "p",
                r: ["Healthcare is generating data too. AIIMS Bhubaneswar was named the top government facility for health record linking under Ayushman Bharat (", src("Medical Dialogues, Jan 2026", AIIMS), ")."],
            },
            { k: "p", r: ["So an Odisha learner can aim a capstone at plants, hospitals or Paradip's cargo flows, not only at IT tickets. The table in the projects section below maps each one to the course."] },
            {
                k: "p",
                r: ["Cargo is a good example of public numbers worth modelling. Paradip Port reported a record 156.45 MMT in a single year, and its Kalinga International Coal Terminal grew by 18.92% (", src("ANI via Asianet Newsable, Apr 2026", PARADIP), ")."],
            },
            {
                k: "p",
                r: ["Hospital data is another. Manipal Hospitals took over the 400-bed AMRI hospital in Bhubaneswar (", src("OrissaPOST, May 2024", MANIPAL), "), so admissions, bed use and billing records now sit inside a larger network."],
            },
            { k: "p", r: ["First pick one of these sectors, then match it to an elective and a dataset you can legally use. That way your Odisha capstone reads as local knowledge, not a copied tutorial."] },
        ],
    },
    genai: {
        h2: "Generative Models and Agents in the Syllabus",
        body: [
            ["Data work now includes language models. You learn prompting, RAG with vector stores, LangChain and LlamaIndex, and fine-tuning, then build image models with Stable Diffusion and Flux."],
            [
                "A separate module covers agents that call tools and work together, using LangGraph, CrewAI, AutoGen and MCP, with a chapter on ethics and safety. Our blog on ",
                link("growing a data science career with agentic AI", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                " shows where this leads.",
            ],
        ],
    },
    tools: { h2: "Data Science Tools and Tech Stack", lead: "tools you will use, from Colab notebooks and Seaborn charts to Hadoop, Spark and Azure OpenAI." },
    placement: {
        h2: "Placement Assistance for Bhubaneswar Learners",
        lead: ["Placement help is part of the program, not an add-on. You get:"],
        bullets: ["1:1 mock interviews modelled on real MNC rounds", "Resume building and LinkedIn profile review", "Portfolio feedback on every project", "Profile referrals to 350+ hiring partners"],
        jobsH2: "Data Jobs in Bhubaneswar: Who Is Hiring",
        jobsLead: ["Course graduates go after roles like:"],
        market: [
            {
                k: "p",
                r: [
                    "Local openings exist but are fewer than in the metros. On 9 December 2026 Indeed carried 25 data scientist vacancies in Bhubaneswar; Tata Insights and Quants, Mindfire Solutions, Tatwa Technologies and Accenture were posting (",
                    src("Indeed, Dec 2026", INDEED),
                    ").",
                ],
            },
            { k: "p", r: ["On Learnbay's side, over 1,000 alumni were employed the moment they finished, and more than 300 grew into data science leads or managers through the Data Science and AI program for Managers and Leaders."] },
            { k: "p", r: ["The firms and openings mentioned above come from job boards, so they are not Learnbay placements."] },
        ],
        salaryH3: "What Data Science Roles Pay in India",
        salaryLead: ["Reliable salary data for Bhubaneswar alone is thin, so here are Taggd's national ranges (", src("Taggd, Nov 2025", TAGGD), "):"],
        salaryNote: ["Freshers start below these bands. Also, the ranges describe the wider market rather than Learnbay outcomes, and offers vary with skills, experience and employer."],
    },
    projects: {
        h2: "Live Industry Projects and Capstones",
        intro: "Each project starts from a business question and a real dataset. Then, over the course, you complete 8 to 15 of them, plus 2 to 3 capstones in your chosen domain.",
        // Odisha hires in Infocity IT services, metals and mining, and healthcare: IBM HR analytics (IT services), the BMW
        // pricing model (price drivers, as in metals) and the health monitor show in full; review analysis stays listed by title
        pick: [1, 3, 0],
        demand: {
            h3: "Data Science Projects Bhubaneswar and Odisha Employers Hire For",
            lead: [
                "Odisha's data work spans Infocity IT firms, metals and mining, hospitals, Paradip's port and rural lenders. So each row pairs an employer named in a source with the program project, module or elective that builds the matching skill. We read every source on 10 December 2026.",
            ],
            caption: "Local industries in Bhubaneswar and Odisha, who works in them, and what you build in the program (employers are public-source facts, not Learnbay hiring partners)",
            head: ["Local industry", "Who hires in Bhubaneswar or Odisha", "What you build in the program"],
            rows: [
                [
                    "IT services (Infocity, Infovalley)",
                    [k("TCS, Infosys and Wipro"), " (", src("Invest Odisha", INVEST), "); ", k("Infosys BPM"), "'s Bhubaneswar centre, its first in eastern India (", src("OrissaPOST, Aug 2023", INFY_BPM), ")"],
                    "IBM HR Analytics project; Statistics and Machine Learning module",
                ],
                [
                    "Metals and mining",
                    [k("NALCO"), ", corporate office in Bhubaneswar (", src("PSU Connect, Nov 2026", NALCO), "); ", k("Tata Steel Kalinganagar"), " (", src("Tata Steel, May 2025", TSK), ")"],
                    "Manufacturing domain elective; BMW Used Car Price Optimization (price drivers by regression); Hadoop and Spark for plant logs",
                ],
                [
                    "Healthcare",
                    [k("AIIMS Bhubaneswar"), ", top government facility for health record linking (", src("Medical Dialogues, Jan 2026", AIIMS), "); ", k("Manipal Hospitals"), ", 400-bed Bhubaneswar hospital (", src("OrissaPOST, May 2024", MANIPAL), ")"],
                    "Samsung Health Monitor App project; Healthcare domain elective",
                ],
                [
                    "Ports and logistics",
                    [k("Paradip Port Authority"), " and ", k("Kalinga International Coal Terminal"), " (", src("ANI, Apr 2026", PARADIP), ")"],
                    "Supply Chain, E-Commerce and Retail elective; time series forecasting of volumes",
                ],
                [
                    "Banking and microfinance",
                    [k("Annapurna Finance"), ", based in Bhubaneswar (", src("Republic World company release, Feb 2026", ANNAPURNA), ")"],
                    "BFSI domain elective; default-risk classification; SQL in Database Management Systems",
                ],
            ],
            source: [
                k("Sources, read 10 Dec 2026:"),
                " the pages linked in each row. They show where these employers work; they do not promise openings, and none is named here as a Learnbay hiring partner.",
            ],
        },
    },
    centre: {
        h2: "Learn Data Science Live Online from Bhubaneswar",
        body: [
            ["Every class streams live, so a learner in Patia, Saheed Nagar or Cuttack gets the same mentors and projects as one in a metro. Each class is also recorded."],
            ["Project reviews happen on video calls with your mentor, and mock interviews run online. Your batch also shares a group on the Learnbay app for doubts and updates between classes."],
            ["Want hands-on lab time one day? Kolkata's Sector V centre is the closest, with others in Hyderabad and Bengaluru. But labs are optional."],
        ],
    },
    guidesIntro: "Still weighing programs, or sketching your path into a data job from Odisha? Then these Learnbay articles help with both.",
    faq: [
        {
            q: "How much are the data science course fees in Bhubaneswar?",
            a: "Odisha learners pay what every Learnbay learner pays: ₹1,20,000 plus 18% GST for 9 months. Split it into no-cost EMI over 6, 9 or 12 months or a zero-interest loan. A scholarship can take up to 25% off.",
        },
        {
            q: "Does Learnbay have a data science institute in Bhubaneswar?",
            a: "No. Learnbay has no centre in Bhubaneswar, so the course runs fully live online, with the same mentors, projects and certificates as every city. For optional in-person lab time, Kolkata's Sector V centre is the closest.",
        },
        {
            q: "Can I complete data science training in Bhubaneswar entirely online?",
            a: "Yes. Classes, doubt sessions, project reviews and mock interviews all happen online. So you never need to travel to finish the course or earn the IBM and capstone certificates.",
        },
        {
            q: "Which Odisha industries outside IT need data skills?",
            a: "Metals and mining, healthcare, ports and microfinance all do. For example, NALCO runs its corporate office in Bhubaneswar, AIIMS Bhubaneswar leads on health record linking, and Paradip Port handles record cargo (sources read 10 December 2026).",
        },
        {
            q: "Which companies hire data professionals in Bhubaneswar?",
            a: "Indeed's listings on 9 December 2026 named Tata Insights and Quants, Mindfire Solutions, Tatwa Technologies and Accenture, among others. Accenture and Cognizant also work from the Odisha Technology Centre (Sambad English). Still, these are market facts, not Learnbay placements.",
        },
        {
            q: "How many IT companies are there in Bhubaneswar?",
            a: "Odisha's Electronics and IT Department counts over 300 IT companies across Bhubaneswar, Jatni and Khordha, employing nearly 35,000 professionals (Sambad English, October 2025). The Infocity and Infovalley SEZs and towers such as OCAC Tower house many of them.",
        },
        {
            q: "Will Odisha's GCC policy create data science jobs?",
            a: "It aims to. The GCC Policy 2025 targets 50,000+ direct and indirect jobs and at least five GCC hubs, and foundit's tracker shows GCCs across India leaning hard on AI and data skills. But these are targets, not promises.",
        },
        {
            q: "Will studying online from Odisha limit where I can work?",
            a: "No. Your certificates and portfolio are the same as any Learnbay learner's, and referrals go to 350+ hiring partners across India. So you can apply in Bhubaneswar, to hybrid roles, or to hubs like Bengaluru, Hyderabad and Kolkata.",
        },
    ],
    faqLabel: "Bhubaneswar Questions",
    faqSub: "Answers for Bhubaneswar learners: online study, fees, local IT employers and Odisha's GCC plans",
    courseDescription: "An online-only data science program for Bhubaneswar and the rest of Odisha. Nine months take you through Python, statistics, ML, LLMs, agents, BI, SQL and big data, with 8 to 15 industry projects and 2 to 3 capstones. Graduates collect an IBM course completion certificate and a capstone certificate, and placement help is included.",
    closing: {
        title: "Not sure you are ready? Find out before you enrol.",
        body: "Ten minutes of online questions show where you stand for the data roles open to Odisha learners. Would a chat help more? WhatsApp or call the counselling team.",
        related: ["Still comparing? See ", link("how India's data science programs stack up", DS_INDIA_BLOG), "."],
    },
    areasLede: "Learners from Bhubaneswar, Cuttack and the rest of Odisha join every class live online.",
    sources: [
        `${SAMBAD} | Odisha E&IT Dept: 300+ IT companies in Bhubaneswar, Jatni, Khordha; ~35,000 professionals; 27,000+ jobs 2018-2024, ~80% Odia; 70+ new companies in 7 years; Infocity-SEZ, Infovalley; Accenture and Cognizant at Odisha Technology Centre (9 Oct 2025) | read 9 Dec 2026`,
        `${IT_POLICY} | Odisha IT Policy 2025: jobs for 1 million in IT/ITeS; capital and interest subsidies, land and rental support, GST reimbursement (25 Aug 2025) | read 9 Dec 2026`,
        `${GCC} | Odisha GCC Policy 2025: Rs 1,000 cr+, 5+ GCC hubs, 50,000+ jobs (21 Nov 2025) | read 9 Dec 2026`,
        `in.indeed.com/Data-Scientist-jobs-in-Bhubaneswar,-Odisha | 25 data scientist vacancies; Tata Insights and Quants, Mindfire, Tatwa, Accenture | read 9 Dec 2026`,
        `in.indeed.com/Data-Analyst-jobs-in-Bhubaneswar,-Odisha | 25 data analyst vacancies; Inbow Labs, Tata Insights and Quants, Tatwa, InstaSafe; MIS Executive and Business Analyst titles | read 9 Dec 2026`,
        `in.indeed.com/Data-Scientist-jobs-in-Marathahalli,-Bengaluru,-Karnataka | 800 data scientist vacancies in a Marathahalli-centred Bengaluru search, used as a hub comparison | read 9 Dec 2026`,
        `${FOUNDIT} | 64% of new GCC roles in 2026 need AI, data science or automation skills (1 Jul 2026) | read 9 Dec 2026`,
        `${TAGGD} | national data science salary bands (course-ds.ts table, 25 Nov 2025) | course file`,
        `${INVEST} | Invest Odisha: TCS, Infosys, Wipro present in Odisha | read 10 Dec 2026`,
        `${INFY_BPM} | Infosys BPM centre in Bhubaneswar, first in eastern India (Aug 2023) | read 10 Dec 2026`,
        `${NALCO} | NALCO corporate office executives, Bhubaneswar (Nov 2026) | read 10 Dec 2026`,
        `${TSK} | Tata Steel Kalinganagar phase II inaugurated (May 2025) | read 10 Dec 2026`,
        `${AIIMS} | AIIMS Bhubaneswar No. 1 government facility in health record linking (Jan 2026) | read 10 Dec 2026`,
        `${MANIPAL} | Manipal Hospitals integrates 400-bed AMRI Bhubaneswar (May 2024) | read 10 Dec 2026`,
        `${PARADIP} | Paradip Port record cargo; Kalinga International Coal Terminal growth (Apr 2026) | read 10 Dec 2026`,
        `${ANNAPURNA} | Annapurna Finance, Bhubaneswar, USD 100 million social loan (company release, 17 Feb 2026) | read 10 Dec 2026`,
    ],
};
export const applyBhubaneswarDs = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
