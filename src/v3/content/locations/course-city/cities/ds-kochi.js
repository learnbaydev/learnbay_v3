import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Kochi: the live URL /datascience/india/data-science-course-training-in-kochi. URL and indexing
 * stay as they are. Sells the Data Science and GenAI Program (course-ds.ts). No Learnbay centre in Kerala: live online
 * only (centre null); nearest labs are Bengaluru and Chennai.
 *
 * Keywords (Keyword Owners sheet, 2,450/month): data science course in kochi, data science courses in kochi, data
 * science training in kochi, data science institute in kochi, data science course fees in kochi, data science course in
 * kerala, data science course in trivandrum. Kerala and Thiruvananthapuram (Technopark) learners are covered inside this
 * page (centre section, FAQs, areas). No AI or FDE page exists in Kochi (links.ts).
 *
 * Live page claims (data/datascience__india__data-science-course-training-in-kochi.json, read 9 Dec 2026):
 * CARRIED
 * - IBM certification, GenAI-rich tools, Bring Your Own Project: kit certificates, modules, projects block (BYOP).
 *   Certificates are IBM course completion and capstone; client, 10 Dec 2026: no other institute is tied to this program.
 * - 1:1 doubt sessions: modes (weekday card), why cards.
 * - 12+ real-time / capstone projects in your chosen domain, 10-12+ real-time projects: written as the course fact "8 to
 *   15 live industry projects and 2 to 3 capstones" (the count depends on the elective).
 * - Six domain electives (live brochure list kept by the kit): domain section, why cards.
 * - Career Service PRO (70% score in tasks and projects), mock interviews, resume review, job readiness program:
 *   placement lead and bullets.
 * - 1000+ alumni working soon after the course; 300+ in data science leadership or manager roles after the managers
 *   program: placement lead (attributed to that program, as the live page does).
 * - Weekday or weekend batches; recordings for missed classes; mentors reachable between classes (Learnbay app):
 *   modes and centre section.
 * - Duration about 9 months: kit duration.
 * - ₹1,20,000 + 18% GST, monthly installments / no-cost EMI within 12 months, up to 25% scholarship: kit fee block,
 *   answer, join, FAQ (no monthly figure, per the brief).
 * - Project cards (Samsung, IBM HR, Amazon, BMW): kept by the kit from the live data.
 * - Stories band (9K+ transitions, 175%), reviews, support block, phone: kept by the kit from the live data.
 * LEFT OUT
 * - Body copy about "data science institute in Pune" and "data analyst course in Pune" (About, Job and Projects
 *   sections), "Four assured job calls from Pune-based MNCs", "One 1:1 mock interview with any of the 450+ MNCs",
 *   "ace interviews with 100% success": Pune data analytics copy pasted into the Kochi page; it describes a different
 *   page and program. Flagged for the client.
 * - "Classroom and online", "online or offline sessions", "hybrid learning facility": no Learnbay centre in Kerala; the
 *   page says so and points to the Bengaluru and Chennai labs.
 * - "Master's program around 13 months": another program; this one is 9 months.
 * - "At least 6 months of work experience": conflicts with the program's eligibility (graduates and working
 *   professionals); eligibility is a shared hub question. Flagged for the client.
 * - Early-bird 15-20% discount, interest-free loans, refund, 1-year job assistance, mentor change, 24/7 support FAQs:
 *   shared questions, answered on the DS India hub linked from the FAQ.
 * - "Best" in the title and H1: "best" belongs to the comparison blogs.
 */
// Sources, each read on 9 Dec 2026
// Wikipedia, InfoPark Kochi: 584 companies, more than 73,500 professionals (2025); exports ₹120.6 billion in 2024-25;
// tenants include TCS, Cognizant, EY, IBM, UST and Wipro
const INFOPARK = "https://en.wikipedia.org/wiki/InfoPark_Kochi";
// PTI via HDFC Sky, 24 Sep 2026: Technopark FY 2025-26 software exports ₹17,092 crore, up about 17.3% from ₹14,575 crore;
// 540 IT/ITeS companies; 84,000 direct jobs
const TECHNOPARK = "https://hdfcsky.com/news/technopark-software-exports-rise-17-3-pc-to-rs-17092-cr-in-fy26";
// Onmanorama, 29 Jul 2026: I by Infopark (Ernakulam South metro) about 40% leased nine months after launch; Zoho on the
// fourth floor
const ONM = "https://www.onmanorama.com/news/kerala/2026/07/29/i-by-infopark-gains-traction-40-space-leased-in-nine-months.html";
// Indeed India, live page on 9 Dec 2026: header "100 Data Scientist Job Vacancies in Kochi"; IQVIA and Cyncly among
// employers listed
const INDEED = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Indeed India, live page on 9 Dec 2026: header "100 Data Analyst Job Vacancies in Kochi"; IQVIA (global data analyst:
// competitor research, benchmarking, dashboards), UST (reporting analyst; data management on security master, index and
// pricing feeds), Accenture, Vandalay Business Solutions (report writing, advanced Excel and Google Sheets)
const INDEED_DA = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// (TECHNOPARK above): also 768.63 acres, 13.147 million sq ft IT space, more than 2 lakh indirect jobs
// (ONM above): I by Infopark is nine storeys, 580 workstations, direct access from the Ernakulam South metro platform
// Taggd, "Data Science Jobs in India 2026" (Nov 2025): the national salary bands in DS_COURSE.salary
const TAGGD = "https://taggd.in/blogs/data-science-jobs/";
// Second round, each read on 9 Dec 2026
// Onmanorama, 1 Oct 2025: Infopark Phase 3, Kerala's first integrated AI township, due by 2030; 300 to 500 acres in Ernakulam
// district (Kunnathunad and Kizhakkambalam panchayats under consideration); about ₹25,000 crore investment; two lakh direct
// and four lakh indirect jobs; Infopark as developer, GCDA for land pooling; over 20 million sq ft of commercial space
const PH3 = "https://www.onmanorama.com/news/kerala/2025/09/30/kochi-infopark-ai-township.html";
// Onmanorama, 22 Sep 2026: Kochi Metro Phase 2 Pink Line, 11.2 km, JLN Stadium (Kaloor) to Infopark (Kakkanad); all 2,444
// rail pieces delivered; full commissioning targeted for August 2027
const METRO = "https://www.onmanorama.com/news/kerala/2026/09/22/kochi-metro-pink-line-rail-arrival.html";
// GKToday, 22 Jul 2026: Kerala has 45 GCCs; "Kerala GCC Outlook 2026" roadmap targets 150 by 2031 and about 2 lakh jobs;
// presented at a conclave at Technopark
const KGCC = "https://www.gktoday.in/kerala-targets-150-global-capability-centres-by-2031/";
// UNI, 4 Sep 2026: Kerala's Special Secretary for Electronics and IT restated the target of 150 GCCs by 2031 at the ET GCC
// World summit
const UNI = "https://www.uniindia.com/south-india/economy-kerala-gcc/169289";
// Projects-in-demand table, each read on 10 Dec 2026
// UST press release via PR Newswire, Sep 2024: new Kochi campus, "over 3,000 new jobs in the next 5 years"
const UST = "https://www.prnewswire.com/in/news-releases/ust-to-expand-india-presence-with-state-of-the-art-kochi-campus-and-create-over-3-000-new-jobs-in-the-next-5-years-302261016.html";
// IBM India newsroom, 8 Jul 2024: GenAI Innovation Center at the IBM India Software Lab in Kochi
const IBM_KOCHI = "https://in.newsroom.ibm.com/2024-07-08-IBM-to-launch-GenAI-Innovation-center";
// DP World, Nov 2025: DP World and Cochin Port Authority sign MoU on maritime infrastructure in Kerala (ICTT Vallarpadam)
const DPW = "https://www.dpworld.com/en/news/india/dp-world-cochin-port-authority-sign-mou-enhance-maritime-infrastructure-kerala";
// DP World, Sep 2026: Drydocks World and Cochin Shipyard form a joint venture
const CSL = "https://www.dpworld.com/en/news/india/drydocks-world-and-cochin-shipyard-form-joint-venture-agreement";
// Onmanorama, 22 Feb 2025: Aster DM Healthcare plans ₹850 crore investment in Kerala over three years
const ASTER = "https://onmanorama.com/news/business/2025/02/22/aster-dm-healthcare-announces-plan-invest-rs-850-crore-kerala-3-years.html";
// Amrita Hospital Kochi news page (live)
const AMRITA = "https://www.amritahospitals.org/kochi/news";
// PSU Connect, Jan 2026: Federal Bank, corporate office in Aluva
const FEDERAL = "https://www.psuconnect.in/bank-news/federal-bank-chairman-a-p-hota-retires-after-8-years-on-board";
// Onmanorama, 16 Oct 2025: Thrissur-headquartered South Indian Bank Q2 results
const SIB = "https://www.onmanorama.com/news/business/2025/10/16/south-indian-bank-q2-profit.html";
// Indian Masterminds, Aug 2026: BPCL Kochi Refinery expansion to 17 MMTPA (Project Aspire)
const BPCL = "https://indianmasterminds.com/news/bpcl-kochi-refinery-expansion-17-mmtpa-project-aspire-228157/";
export const DS_KOCHI_CITY = {
    course: "ds",
    place: "india",
    slug: "data-science-course-training-in-kochi",
    city: "Kochi",
    key: "kochi",
    locality: "Kochi",
    region: "Kerala",
    centre: null,
    title: "Data Science Course in Kochi with Placement - Learnbay",
    description: "Data science course in Kochi for Kerala professionals: live online classes, GenAI projects, IBM certification. ₹1,20,000 + GST with no-cost EMI.",
    ogDescription: "Live online data science training for Kochi, Thiruvananthapuram and all of Kerala: domain projects, GenAI and machine learning, IBM and capstone certificates, placement support.",
    keywords: [
        "data science course in Kochi",
        "data science courses in Kochi",
        "data science training in Kochi",
        "data science institute in Kochi",
        "data science course fees in Kochi",
        "data science course in Kerala",
        "data science course in Trivandrum",
    ],
    updated: "2026-12-10",
    h1: "Data Science Course in Kochi",
    h1Span: "for Kerala's Infopark and Technopark Professionals",
    reviewShuffle: 51,
};
const C = DS_KOCHI_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI Program · Live Online Across Kerala",
        lede: [
            "Learnbay's ",
            k("data science course in Kochi"),
            " is taught live online, so professionals in Kakkanad, Ernakulam and Thiruvananthapuram learn in the same batch. Build models, dashboards and GenAI apps with mentors, then prepare for interviews with placement support.",
        ],
    },
    answer: "The data science course in Kochi from Learnbay runs for 9 months, live online, as the Data Science and GenAI Program. It teaches statistics, Python, SQL, machine learning, GenAI and Power BI through domain projects. The fee is ₹1,20,000 + GST, and learners earn an IBM course completion certificate and a capstone certificate.",
    about: {
        h2: "Learnbay's Data Science Course in Kochi at a Glance",
        intro: [
            "You can spread the fee on no-cost EMI over 6, 9 or 12 months. There is no Learnbay classroom in Kerala. Instead, the whole program streams live, which suits shift work at Infopark or Technopark. At the end, your portfolio holds:",
        ],
        outcomes: [
            { icon: "zap", title: "A churn or risk model", body: "Built with scikit-learn and XGBoost, then scored on held-out data." },
            { icon: "chat", title: "An LLM-powered Q&A tool", body: "RAG over documents, also checked for wrong answers." },
            { icon: "file", title: "An executive dashboard", body: "Tableau or Power BI, telling one clear story." },
        ],
        note: [
            k("Kerala's two big IT parks:"),
            " Infopark Kochi hosts about 584 companies and over 73,500 professionals (",
            src("Wikipedia, 2025 figures", INFOPARK),
            "). Technopark in Thiruvananthapuram counts 540 companies and 84,000 direct jobs (",
            src("PTI, Sep 2026", TECHNOPARK),
            ").",
        ],
        careerH2: "Is Kerala a Good Place for a Data Science Career?",
        career: [
            [
                "It can, for people with real project work. Technopark's software exports grew about 17.3% to ₹17,092 crore in 2025-26 (",
                src("PTI, Sep 2026", TECHNOPARK),
                "), a sign of steady demand for tech skills in the state.",
            ],
            [
                "Kochi also keeps adding office space. The new I by Infopark building beside Ernakulam South metro station was about 40% leased within nine months, with Zoho on one floor (",
                src("Onmanorama, Jul 2026", ONM),
                ").",
            ],
            ["New to the field? Start with ", link("the latest data science trends", "/blogs/latest-data-science-trends"), "."],
        ],
        stats: [
            { value: "584", label: "companies at Infopark Kochi (2025)" },
            { value: "84,000", label: "direct jobs at Technopark (2025-26)" },
            { value: "129%*", label: "average salary hike, Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} IT park figures describe Kerala's market, not Learnbay outcomes.`,
    },
    modes: {
        h3: "Study Modes for Kochi and Thiruvananthapuram",
        intro: "Two live batches, one curriculum. So whether you sit in Kakkanad or Kazhakkoottam, the mentors and project briefs are identical.",
        weekday: ["Four evenings, roughly 10 live hours weekly", "Mentors answer doubts 1:1", "Class recordings for catch-up"],
        weekend: ["Weekend mornings, roughly 8 live hours", "Domain project reviews with a mentor", "Flexi Pass with three years of batch access"],
        third: ["Join from any Kerala district, at home or at work", "Closest optional labs: Bengaluru and Chennai"],
    },
    join: {
        h2: "Steps to Join from Kerala",
        steps: [
            [k("Watch a live class:"), " book a demo online, then put your questions on EMI and batches to a counsellor."],
            [k("Check your skills:"), " ten minutes online tells you which gaps to close first."],
            [k("Get a learning plan:"), " your profile goes to a counsellor, who recommends an elective and also settles any scholarship (up to 25%)."],
            [k("Enrol:"), " choose your batch and pay ₹1,20,000 + GST in a single payment, or on no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "Evening classes: 8:00-10:30 PM IST, Monday to Thursday. Morning classes: 8:00 AM-12:00 PM IST, Saturday and Sunday. Projects also need some extra time each week.",
    },
    why: {
        h2: "Why Kerala Professionals Pick Learnbay for Data Science",
        intro: [
            [
                "Hiring managers at Kerala's tech parks ask for projects, not just certificates. So Learnbay's ",
                k("data science training in Kochi"),
                " is built around 8 to 15 live industry projects and 2 to 3 capstones in the domain you choose.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Domain-based projects", body: "Live industry briefs and capstones tied to your elective." },
            { icon: "users", title: "Live, mentor-led classes", body: "Every session is interactive, with 1:1 doubt time." },
            { icon: "layers", title: "Six electives", body: "BFSI, healthcare, manufacturing, supply chain and more." },
            { icon: "infinity", title: "Three-year Flexi Pass", body: "Repeat a module in any later live batch." },
            { icon: "briefcase", title: "Career Service Pro", body: "CV and LinkedIn reviews, interview practice and referrals." },
            { icon: "award", title: "IBM certification", body: "An IBM course completion certificate, plus a capstone certificate." },
        ],
        whoH3: "Who Is the Kochi Data Science Program For?",
        who: [
            { icon: "cpu", title: "Infopark and Technopark engineers", body: "Developers, QA and support staff moving into data work." },
            { icon: "briefcase", title: "Healthcare, logistics and BFSI staff", body: "People who want to bring data skills to their own sector." },
            { icon: "brain", title: "Fresh graduates", body: "IT or non-IT; coding starts from zero, with extra help." },
        ],
        whoMore: [
            "Want a longer, deeper track? Compare the ",
            link("Data Science and AI Master Program", "/datascience/data-science-and-ai-master-certification-program"),
            ". Already work with data every day? Look at the ",
            link("Advanced Data Science Program", "/datascience/advance-data-science-certification-courses"),
            ".",
        ],
        fitH3: "Is This the Right Fit for You?",
        fit: {
            yes: ["You aim for a data analyst or scientist job", "You can keep aside 8-10 hours a week", "You enjoy working through messy data", "You want a portfolio to show employers"],
            no: ["You expect placement within a month", "You only want self-paced videos", "You cannot keep up with project deadlines"],
        },
        vsH3: "How Learnbay Stacks Up Against a Typical Program",
    },
    domain: {
        h2: "Choose an Industry Elective",
        intro: ["Kerala's employers range from IT services to healthcare, logistics and banking. So learning data science inside one of these domains helps you stand out, and counsellors help you pick from six electives."],
    },
    cert: { h2: "Your Data Science Certificates", lead: "Two credentials come with the program, so your CV shows both the course and your capstone:" },
    syllabus: {
        h2: "What the Data Science Syllabus Covers",
        intro: "Python and statistics come first; machine learning, NLP and generative AI follow; SQL, BI dashboards and Spark close the program. Each module also opens to show every topic.",
        bodies: [
            "Orientation: meet the mentor team and get your laptop set up, then review the data jobs Kerala employers advertise.",
            "Python fundamentals through to OOP, regex and exception handling, then Pandas, NumPy and charts on real datasets.",
            "How machines learn: regression and classification first, then neural networks and NLP basics, ending with the BERT transformer.",
            "LLMs, prompt engineering, RAG, LangChain and LlamaIndex, then fine-tuning, GANs, diffusion models and Azure OpenAI LLMOps.",
            "Agent design for real tasks: AutoGen, CrewAI and LangGraph agents first, then MCP-based tool use, low-code agents and AWS Bedrock.",
            "Sampling, probability and significance tests, then supervised and unsupervised models, tuning and forecasting.",
            "Deeper NLP for Kerala's multilingual text: embeddings and sequence models, then topic modelling and evaluation metrics.",
            "Analytics essentials first, then Tableau and Power BI (with DAX) reports built for busy managers.",
            "Advanced SQL for analytics plus MongoDB, because Kochi's reporting and data management posts ask for both.",
            "Hadoop and Spark ecosystems for large datasets, from distributed storage to fast in-memory processing.",
        ],
    },
    local: {
        h2: "Learning Data Science from Kerala: Employers, Parks and a Working Week",
        blocks: [
            { k: "p", r: ["Kerala's tech jobs cluster in two places: Infopark in Kakkanad and Technopark in Thiruvananthapuram. So here is what those parks look like, who was hiring data people this month, and how study fits around a park job."] },
            { k: "h3", t: "Kerala's Two Tech Parks Side by Side" },
            {
                k: "table",
                caption: "Kerala's main IT parks (sources in the rows; market figures, not Learnbay outcomes)",
                head: ["", "Infopark, Kochi", "Technopark, Thiruvananthapuram"],
                rows: [
                    ["Companies", ["About 584 (2025, ", src("Wikipedia", INFOPARK), ")"], ["540 IT/ITeS firms (", src("PTI, Sep 2026", TECHNOPARK), ")"]],
                    ["People employed", ["More than 73,500 professionals (2025, ", src("Wikipedia", INFOPARK), ")"], ["84,000 direct jobs (", src("PTI, Sep 2026", TECHNOPARK), ")"]],
                    ["Software exports", ["₹120.6 billion in 2024-25 (", src("Wikipedia", INFOPARK), ")"], ["₹17,092 crore in 2025-26 (", src("PTI, Sep 2026", TECHNOPARK), ")"]],
                    ["Named firms", ["TCS, Cognizant, EY, IBM, UST, Wipro (", src("Wikipedia", INFOPARK), ")"], "Not named in the source"],
                ],
            },
            {
                k: "p",
                r: [
                    "Technopark also reports 768.63 acres of land and 13.147 million sq ft of IT space, with more than 2 lakh indirect jobs around it (",
                    src("PTI, Sep 2026", TECHNOPARK),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Kochi is adding space closer to the city centre as well. I by Infopark, a nine-storey building linked to the Ernakulam South metro platform, offers 580 workstations (",
                    src("Onmanorama, Jul 2026", ONM),
                    ").",
                ],
            },
            { k: "h3", t: "Who Was Hiring Data People in Kochi This Month" },
            {
                k: "p",
                r: [
                    "Indeed's Kochi data analyst page showed 100 vacancies on 9 December 2026. IQVIA, UST and Accenture were among the employers (",
                    src("Indeed, Dec 2026", INDEED_DA),
                    ").",
                ],
            },
            { k: "p", r: ["The roles were specific. For example, IQVIA's global analyst post covered competitor research, benchmarking and dashboards. UST's posts, however, covered reporting across many applications and quality checks on securities pricing feeds."] },
            {
                k: "p",
                r: ["On the data scientist side, IQVIA and Cyncly appeared among Kochi employers the same day (", src("Indeed, Dec 2026", INDEED), ")."],
            },
            {
                k: "table",
                caption: "Data roles seen in Kochi listings on 9 December 2026 (Indeed; market snapshot, not Learnbay placements)",
                head: ["Sector", "Example employer", "What the post asked for"],
                rows: [
                    ["Life sciences data", "IQVIA", "Competitor research, data benchmarking, reports and dashboards"],
                    ["IT services, financial data", "UST", "Reporting across applications; checking pricing and index data feeds"],
                    ["Consulting and IT services", "Accenture", "Listed among data analyst employers"],
                    ["Business services", "Vandalay Business Solutions", "Report writing, advanced Excel and Google Sheets"],
                ],
            },
            { k: "note", r: ["Listings move every day. So treat these as a picture of demand, never as Learnbay placement records."] },
            { k: "h3", t: "What These Posts Mean for Your Learning Plan" },
            { k: "p", r: ["The Kochi posts read this month leaned towards reporting, data quality and dashboards, with modelling on top. The program follows the same order, so you can apply for analyst roles midway and aim higher by the capstone."] },
            {
                k: "ul",
                items: [
                    [k("Reporting and Excel-heavy work:"), " covered early through Python, Pandas and the analytics module."],
                    [k("Dashboards for managers:"), " Power BI with DAX and Tableau, all built on SQL queries."],
                    [k("Data feeds and quality checks:"), " exploratory data analysis, then SQL and MongoDB for checking records."],
                    [k("Model-based roles:"), " regression, classification, ensembles and forecasting first, then NLP and GenAI."],
                ],
            },
            { k: "h3", t: "A Week of Study Beside a Park Job" },
            { k: "p", r: ["Live online classes mean no evening drive out of Kakkanad or Kazhakkoottam. Also, the weekday batch starts at 8:00 PM IST, after a regular day shift has ended."] },
            {
                k: "ul",
                items: [
                    ["Monday to Thursday, 8:00 to 10:30 PM IST: live class and 1:1 doubts"],
                    ["Two short sessions in the week: rewatch a tricky part of the recording"],
                    ["Saturday: project work in your chosen domain elective"],
                    ["Sunday: submit your work for mentor review"],
                ],
            },
            { k: "p", r: ["Working night shifts for US or UK clients? Then the weekend batch fits: Saturday and Sunday, 8:00 AM to 12:00 PM IST. Either batch still needs roughly 8-10 hours a week."] },
            { k: "h3", t: "Project Ideas with a Kerala Angle" },
            { k: "p", r: ["Official briefs come from your elective. But learners can also shape practice projects around industries they know from Kerala:"] },
            {
                k: "cards",
                items: [
                    { icon: "chat", title: "Malayalam review analysis", body: "Classify hotel and homestay reviews by theme and sentiment." },
                    { icon: "zap", title: "Seafood export forecast", body: "Time-series forecasts of export volumes by product and season." },
                    { icon: "file", title: "Clinical trial dashboard", body: "A Power BI view of enrolment and site performance data." },
                    { icon: "layers", title: "Pricing feed checker", body: "Rules and anomaly detection that flag broken securities prices." },
                    { icon: "brain", title: "Policy document assistant", body: "A RAG tool that answers staff questions from HR or insurance policies." },
                    { icon: "rocket", title: "Remittance trend model", body: "Regression on monthly remittance and spending data for a bank." },
                ],
            },
            { k: "h3", t: "How Fast Kerala's Parks Have Grown" },
            {
                k: "p",
                r: [
                    "Infopark's software exports rose from ₹32 billion in 2016-17 to ₹120.6 billion in 2024-25 (",
                    src("Wikipedia, InfoPark Kochi", INFOPARK),
                    "). Technopark added ₹2,517 crore of exports in a single year, reaching ₹17,092 crore in 2025-26 (",
                    src("PTI, Sep 2026", TECHNOPARK),
                    ").",
                ],
            },
            { k: "p", r: ["Growth on that scale brings more reporting, more client data and more demand for people who can make sense of it. It does not promise anyone a job, but it does mean data skills have a local market."] },
            { k: "h3", t: "Typical Routes into Data from Kerala Jobs" },
            { k: "p", r: ["Learners here usually start from one of three places, and each has a clear path through the program:"] },
            {
                k: "ul",
                items: [
                    [k("QA or support engineer at a park company:"), " SQL and Python first, then dashboards and models, aiming at analyst and data scientist roles."],
                    [k("Reporting or MIS analyst:"), " you already build reports. So statistics, machine learning and GenAI take you from describing the past to predicting what comes next."],
                    [k("Healthcare, banking or logistics professional:"), " pick the matching elective, so your projects use the kind of data your sector produces."],
                ],
            },
            { k: "p", r: ["Graduates without work experience can also join. Python begins at the basics, and mentors give extra coding help to anyone from a non-technical background."] },
            { k: "h3", t: "Where Kerala Learners Join From" },
            { k: "p", r: ["Learners join from Kakkanad, Edappally, Vyttila, Kaloor, Aluva and Ernakulam, and from Thiruvananthapuram, Kollam, Thrissur, Kozhikode and Kottayam. Still, the batch is the same wherever you log in."] },
            { k: "p", r: ["Learnbay has no Kerala centre. Instead, the nearest optional labs are in Bengaluru and Chennai, a short flight or an overnight train away."] },
            { k: "h3", t: "Staying in Kerala, Working for Anywhere" },
            { k: "p", r: ["Plenty of Kerala professionals work for teams based in Bengaluru, the Gulf or Europe. Hybrid and remote data roles make that easier, and placement assistance also covers them."] },
            { k: "p", r: ["Reach 70% in assessments and then Career Service Pro kicks in: CV and LinkedIn feedback, practice interviews and referrals across 350+ hiring partners."] },
            { k: "h3", t: "Infopark Phase 3, the Planned AI Township" },
            {
                k: "p",
                r: [
                    "Infopark's third phase is planned as Kerala's first integrated AI township, due by 2030. Kunnathunad and Kizhakkambalam panchayats are under study for a site of 300 to 500 acres (",
                    src("Onmanorama, Oct 2025", PH3),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Planners expect about ₹25,000 crore of investment, two lakh direct jobs and four lakh indirect ones (",
                    src("Onmanorama, Oct 2025", PH3),
                    "). Still, read those as projections for a township that is still on paper.",
                ],
            },
            {
                k: "p",
                r: [
                    "Infopark will develop the site, while the Greater Cochin Development Authority handles land pooling. The plan includes over 20 million sq ft of commercial space (",
                    src("Onmanorama, Oct 2025", PH3),
                    ").",
                ],
            },
            { k: "h3", t: "Kerala's Target of 150 Capability Centres" },
            {
                k: "p",
                r: [
                    "Kerala counted 45 GCCs in July 2026. Its Kerala GCC Outlook 2026 roadmap aims for 150 by 2031, with about 2 lakh jobs (",
                    src("GKToday, Jul 2026", KGCC),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "The state's IT department repeated the 150 goal at an industry summit in September (",
                    src("UNI, Sep 2026", UNI),
                    "). Capability centres run global functions, so nearly every such function throws off data someone must analyse.",
                ],
            },
            { k: "note", r: ["Targets and projections describe what Kerala hopes to build. But they are not jobs that exist today, and none of them is a Learnbay result."] },
            { k: "h3", t: "The Pink Line and the Evening Run to Kakkanad" },
            {
                k: "p",
                r: [
                    "Kochi Metro's 11.2 km Pink Line will link JLN Stadium at Kaloor with Infopark in Kakkanad. Every rail had been delivered by September 2026, and full commissioning is aimed at August 2027 (",
                    src("Onmanorama, Sep 2026", METRO),
                    ").",
                ],
            },
            { k: "p", r: ["Until the line opens, Kakkanad traffic decides your evening. But class begins at 8 PM IST online, so you log in from home instead of chasing a classroom across Ernakulam."] },
            { k: "p", r: ["Once trains run, the ride itself may then turn into revision time: a metro seat is a fair place to replay twenty minutes of last night's recording."] },
            { k: "h3", t: "Matching Your Park Shift to a Live Batch" },
            { k: "p", r: ["Kerala's park jobs follow very different clocks. So this table pairs common shift patterns with the batch that usually suits them:"] },
            {
                k: "table",
                caption: "A planning guide only. Weekday batch: 8 PM to 10:30 PM IST, Monday to Thursday. Weekend batch: 8 AM to noon IST, Saturday and Sunday",
                head: ["Your shift", "Batch that tends to fit", "Where the practice hours go"],
                rows: [
                    ["Day shift, roughly 9 AM to 6 PM", "Weekday evenings", "A Saturday project block and a Sunday review"],
                    ["UK-overlap shift ending late evening", "Weekend mornings", "Two weekday mornings before logging in for work"],
                    ["US-overlap night shift", "Weekend mornings, with Friday-night sleep planned", "Short afternoons before the shift"],
                    ["Rotational support roster", "Whichever suits the next roster", "Rejoin a later batch on the 3-year Flexi Pass if a roster change breaks your rhythm"],
                ],
            },
            { k: "p", r: ["Whatever the clock, the weekly budget stays near 8-10 hours. So put those hours into your calendar before the batch begins, not after the first missed week."] },
            { k: "h3", t: "Decoding a Kochi Job Listing" },
            { k: "p", r: ["Read the post below as practice. It is written in the style of the reporting roles listed in Kochi this month."] },
            { k: "note", r: [k("Practice post:"), " Reporting Analyst, IT services firm, Kakkanad. 2-4 years. SQL, advanced Excel, Power BI. Daily quality checks on financial data feeds. Rotational shifts. Immediate joiners preferred."] },
            {
                k: "ul",
                items: [
                    [k("Core tools:"), " SQL, advanced Excel and Power BI. So a portfolio with all three gets past the first screen."],
                    [k("Hidden task:"), " checking data feeds every day. Also prepare to explain how you would catch a stale price or a missing file."],
                    [k("Shift line:"), " rotational. Ask whether nights are part of the rotation before you accept."],
                    [k("Joining line:"), " immediate joiners. If you have a notice period, then say so early and plainly."],
                    [k("Growth path:"), " reporting roles often lead to analytics teams, where statistics and modelling matter more."],
                ],
            },
            { k: "p", r: ["Run the same test on three real Kochi posts. Then note each skill you already have, and bring the missing ones to your counsellor."] },
            { k: "h3", t: "From a Kerala Job Today to a Data Role Tomorrow" },
            {
                k: "table",
                caption: "Common directions, not guaranteed outcomes; projects, effort and hiring cycles decide the actual role",
                head: ["Role today", "First data target", "Modules that matter most", "Portfolio piece"],
                rows: [
                    ["Software tester at Infopark or Technopark", "Data quality or reporting analyst", "SQL, Python, EDA", "An automated data-feed checker"],
                    ["Medical coder or clinical data associate", "Healthcare data analyst", "SQL, statistics, Power BI", "A readmission dashboard"],
                    ["Bank branch or credit officer", "Credit or risk analyst", "Statistics, classification", "A loan default model"],
                    ["Port or freight executive", "Supply chain analyst", "Forecasting, Power BI", "A container dwell-time forecast"],
                    ["Hotel or travel operations staff", "Business analyst in travel tech", "SQL, NLP", "A guest review theme tracker"],
                    ["Java, .NET or PHP developer", "Data scientist or ML engineer", "ML, GenAI, agents", "A RAG search over policy files"],
                ],
            },
            { k: "h3", t: "Home, Bengaluru or the Gulf" },
            { k: "p", r: ["Kerala learners weigh three routes. For example, some stay with park employers or hybrid teams, some move to Bengaluru, and some look at employers in the Gulf."] },
            {
                k: "ul",
                items: [
                    [k("Staying in Kerala:"), " Infopark and Technopark firms hire locally, and hybrid roles let you work for teams based elsewhere."],
                    [k("Moving to Bengaluru:"), " more specialist ML and research teams, at the cost of higher rent and a longer distance from home."],
                    [k("Looking at the Gulf:"), " check what documents the employer and visa process ask for long before an offer arrives."],
                ],
            },
            { k: "p", r: ["Placement assistance covers roles in any city, and remote ones. So starting locally, banking a year of experience and deciding after that is a sensible order."] },
            { k: "h3", t: "Further Project Ideas with Kerala Data" },
            { k: "p", r: ["Treat these as starting ideas. They are not past learners' work, and the official briefs still come from your elective."] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Cardamom auction prices", body: "Forecast auction prices from arrivals, rainfall and past seasons." },
                    { icon: "layers", title: "Houseboat demand planner", body: "Predict weekly bookings around holidays and monsoon months." },
                    { icon: "file", title: "Rubber price board", body: "A Power BI view of rubber prices against global benchmarks." },
                    { icon: "chat", title: "Malayalam news topics", body: "Topic models that group Malayalam headlines by theme over time." },
                    { icon: "cpu", title: "Clinic no-show model", body: "Classify appointments likely to be missed, so staff can call ahead." },
                    { icon: "brain", title: "Insurance claim helper", body: "An agent that reads claim forms and drafts a checklist for reviewers." },
                ],
            },
            { k: "h3", t: "Getting Ready for Kerala Interviews" },
            { k: "p", r: ["Expect the basics to be tested before anything clever. So prepare plain, confident answers to these first."] },
            {
                k: "ul",
                items: [
                    [k("A live SQL task:"), " filter, join and aggregate a table, then explain each step aloud."],
                    [k("A data quality question:"), " how you would spot duplicates or late records in a daily feed."],
                    [k("A model walk-through:"), " why you chose your algorithm, and also what you tried before it."],
                    [k("A client scenario:"), " for services firms, how you would explain a delay or a bad number to an overseas client."],
                ],
            },
            { k: "p", r: ["Use your six 1:1 mock interviews to cover each of these. Also ask the mentor to play a tough client at least once."] },
            { k: "h3", t: "A Checklist Before Joining from Kerala" },
            {
                k: "ol",
                items: [
                    ["Check that your broadband, or a backup mobile connection, can carry a long video class."],
                    ["Match your shift to a batch, using the table above."],
                    ["Pull three current Kochi or Technopark job posts and mark the common skills."],
                    ["Pick a probable elective: healthcare, BFSI, supply chain or another."],
                    ["Reserve 8-10 hours a week, including one fixed weekend block."],
                    ["Ask your counsellor about no-cost EMI options and any scholarship."],
                    ["Join a full demo class first, start to finish."],
                ],
            },
            { k: "p", r: ["Kerala's festival calendar is busy. So mark Onam and other family weeks now, and plan with the Flexi Pass in mind."] },
            { k: "h3", t: "Handling Release Weeks and Client Escalations" },
            { k: "p", r: ["Park jobs have peaks: go-lives, audits, quarter-end reporting. So plan for them instead of hoping they skip your study months."] },
            {
                k: "ul",
                items: [
                    [k("Know your calendar:"), " list the release or audit weeks you can already see, and pick a batch start that avoids the worst of them."],
                    [k("Bank the recordings:"), " if a crunch week steals a class, watch it within three days, while the next topic still builds on it."],
                    [k("Use the pass:"), " when a whole month goes to a client escalation, rejoin that module with a later batch instead of rushing."],
                ],
            },
            { k: "p", r: ["Keep client data out of your projects. Instead, build lookalike datasets or use public ones, so nothing from your employer leaves its systems."] },
            { k: "h3", t: "What to Ask During Your Demo Session" },
            { k: "p", r: ["Go into the demo with a short list. These questions, for example, tend to surface what matters for a Kerala learner:"] },
            {
                k: "ul",
                items: [
                    ["How do online project reviews work, and who reviews my code?"],
                    ["Which elective suits healthcare, logistics or banking experience?"],
                    ["Can I move between weekday and weekend batches if my shift changes?"],
                    ["How does placement support handle remote roles and roles outside Kerala?"],
                ],
            },
            { k: "p", r: ["Note each answer as you hear it, because a written record makes it simpler to compare programs later in the week."] },
            { k: "h3", t: "How to Tell You Are on Track" },
            { k: "p", r: ["After induction, about six weeks go to Python for GenAI. So by the end of that stretch you should load, clean and chart a dataset without copying code from a tutorial."] },
            { k: "p", r: ["If that still feels shaky, then say so in a 1:1 doubt session straight away. Gaps in Python grow quietly and surface later, in modelling and GenAI work."] },
            { k: "h3", t: "A Sample Saturday for a Thiruvananthapuram Learner" },
            { k: "p", r: ["Say you work at Technopark and chose the weekend batch. Then a Saturday could run like this, though your own will differ:"] },
            {
                k: "table",
                caption: "An illustration only; the weekend batch meets from 8 AM to noon IST on Saturday and Sunday",
                head: ["Time", "Activity"],
                rows: [
                    ["7:30 AM", "Tea, laptop on, yesterday's notes open"],
                    ["8 AM to noon", "Live class with a mentor, questions asked as they come"],
                    ["Noon to 2 PM", "Lunch and family time, no screens"],
                    ["2 PM to 4 PM", "Project work in your elective, one task finished"],
                    ["Evening", "Push the notebook for review and post any doubt in the batch group"],
                ],
            },
            { k: "p", r: ["Sunday repeats the morning class. Weeknights then stay light: two short sessions to replay recordings and tidy assignments."] },
            { k: "h3", t: "Getting Your Work Seen by Kerala Recruiters" },
            { k: "p", r: ["A finished project helps only if someone sees it. So give recruiters at Infopark, Technopark and remote firms an easy path to your work."] },
            {
                k: "ul",
                items: [
                    [k("A clean repository:"), " a short README with the problem, data source, method and result for each project."],
                    [k("A one-page portfolio:"), " three projects, each with a screenshot and a single line on its business value."],
                    [k("A profile that matches:"), " the same three projects pinned on LinkedIn, with your target role in the headline."],
                ],
            },
            { k: "p", r: ["The LinkedIn review in Career Service Pro is the right moment to polish all three together."] },
            { k: "h3", t: "When the Data Is in Malayalam" },
            { k: "p", r: ["Kerala businesses collect plenty of text in Malayalam: customer messages, feedback forms, news and reviews. Much of it also mixes Malayalam script with English words."] },
            { k: "p", r: ["The NLP modules teach preprocessing, embeddings and text classification. So applying them to mixed-language text is a practical way to make a portfolio project unmistakably Kerala's own."] },
            { k: "p", r: ["Start small. First label a few hundred messages by hand and test a baseline model, then compare it with a multilingual embedding model before reaching for an LLM."] },
            { k: "h3", t: "Kochi's Ports, Hospitals and Banks Run on Data Too" },
            {
                k: "p",
                r: ["Kochi's economy reaches well beyond its IT parks. For example, DP World and the Cochin Port Authority signed an MoU on Kerala's maritime infrastructure (", src("DP World, Nov 2025", DPW), "), and Drydocks World later formed a joint venture with Cochin Shipyard (", src("DP World, Sep 2026", CSL), ")."],
            },
            {
                k: "p",
                r: ["Healthcare and banking add more data work. Aster DM Healthcare announced an ₹850 crore plan for Kerala over three years (", src("Onmanorama, Feb 2025", ASTER), "), while Federal Bank keeps its corporate office in Aluva (", src("PSU Connect, Jan 2026", FEDERAL), ")."],
            },
            { k: "p", r: ["So a Kochi learner can aim a portfolio at container volumes, patient flow or loan books instead of generic samples. The table in the projects section maps each of these industries to the program."] },
            {
                k: "p",
                r: ["IT firms are adding GenAI work locally as well. UST announced a Kochi campus with over 3,000 new jobs planned across five years (", src("PR Newswire, Sep 2024", UST), "), and IBM placed a GenAI Innovation Center in its Kochi software lab (", src("IBM India, Jul 2024", IBM_KOCHI), ")."],
            },
            {
                k: "p",
                r: ["Then there is heavy industry. The BPCL Kochi Refinery is expanding to 17 MMTPA (", src("Indian Masterminds, Aug 2026", BPCL), "), and a refinery of that size logs pressure, flow and maintenance data around the clock."],
            },
            { k: "p", r: ["Pick the sector closest to your own work first. A Malayali engineer from Ambalamugal or Willingdon Island brings context that a classroom dataset cannot teach."] },
        ],
    },
    genai: {
        h2: "GenAI and Agents Inside the Data Science Track",
        body: [
            ["Generative AI has changed how analysts handle text and documents. So you learn prompt design, embeddings, RAG on LangChain and LlamaIndex, and fine-tuning."],
            [
                "Next, you build agents that plan and call tools with LangGraph, CrewAI and AutoGen. Our piece on ",
                link("how agentic AI is reshaping data science careers", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                " explains what this means for the role.",
            ],
        ],
    },
    tools: { h2: "Your Data Science Toolkit", lead: "tools taught live, including Python, TensorFlow, Tableau, MongoDB and AWS Bedrock." },
    placement: {
        h2: "Placement Help for Kerala Learners",
        lead: [
            "Placement help runs through the program; score 70% in assessments to qualify for Career Service Pro. Also, Learnbay counts 1000+ alumni who began working soon after their course, and 300+ who reached data science manager roles after its managers program.",
        ],
        bullets: ["Mock interviews, one to one, modelled on MNC panels", "A rebuilt resume and LinkedIn profile", "Portfolio feedback from your project mentor", "Profile referrals across 350+ hiring partners"],
        jobsH2: "Data Science Jobs in Kochi and Kerala",
        jobsLead: ["Roles you can apply for after the program:"],
        market: [
            {
                k: "p",
                r: [
                    "Indeed's Kochi page showed 100 data scientist openings on 9 December 2026, with IQVIA and Cyncly among the employers (",
                    src("Indeed, Dec 2026", INDEED),
                    "). Still, the count changes every day.",
                ],
            },
            {
                k: "p",
                r: [
                    "Infopark's tenants include TCS, Cognizant, EY, IBM, UST and Wipro (",
                    src("Wikipedia, InfoPark Kochi", INFOPARK),
                    "). Many data roles in Kerala are hybrid, and remote roles also add more options.",
                ],
            },
            { k: "p", r: ["None of these figures are Learnbay placement results; instead, they describe the job market."] },
        ],
        salaryH3: "What Data Roles Pay in India",
        salaryLead: ["Kerala-only salary data is thin, so the table shows national ranges by role (", src("Taggd, Nov 2025", TAGGD), "):"],
        salaryNote: ["Entry-level pay is usually below these ranges. Kerala offers also vary with skill, experience and employer; read these as market data, never as Learnbay results."],
    },
    projects: {
        h2: "Hands-On Data Science Projects",
        intro: "Your elective sets the projects: 8 to 15 live industry projects and 2 to 3 capstones, each checked by a mentor before it goes into your portfolio.",
        // Kochi hires in healthcare, IT services and consumer-facing firms: the health monitor app, IBM HR analytics and review
        // analysis show in full; the car pricing project stays listed by title
        pick: [0, 1, 2],
        demand: {
            h3: "Data Science Projects Kochi Employers Hire For",
            lead: [
                "Kochi's data work spans IT campuses, the port and shipyard, large hospital groups, Kerala's banks and the refinery. So each row below names employers from a public source and the program project, module or elective that builds the matching skill. Every source was read on 10 December 2026.",
            ],
            caption: "Local industries in Kochi and Kerala, who works in them, and what you build in the program (employers are public-source facts, not Learnbay hiring partners)",
            head: ["Local industry", "Who hires in Kochi or Kerala", "What you build in the program"],
            rows: [
                [
                    "IT services and GenAI labs",
                    [k("UST"), "'s Kochi campus, planned for 3,000+ jobs (", src("PR Newswire, Sep 2024", UST), "); ", k("IBM"), "'s GenAI Innovation Center at its Kochi software lab (", src("IBM India, Jul 2024", IBM_KOCHI), ")"],
                    "IBM HR Analytics project; Generative AI and Agentic AI modules",
                ],
                [
                    "Ports and shipbuilding",
                    [k("DP World and Cochin Port Authority"), " (", src("DP World, Nov 2025", DPW), "); ", k("Cochin Shipyard"), " and Drydocks World joint venture (", src("DP World, Sep 2026", CSL), ")"],
                    "Supply Chain domain elective; time-series forecasting in Statistics and Machine Learning",
                ],
                [
                    "Healthcare",
                    [k("Aster DM Healthcare"), ", investing in Kerala (", src("Onmanorama, Feb 2025", ASTER), "); ", k("Amrita Hospital, Kochi"), " (", src("Amrita Hospitals", AMRITA), ")"],
                    "Samsung Health Monitor App project; Healthcare domain elective",
                ],
                [
                    "Banking",
                    [k("Federal Bank"), ", corporate office in Aluva (", src("PSU Connect, Jan 2026", FEDERAL), "); ", k("South Indian Bank"), ", headquartered in Thrissur (", src("Onmanorama, Oct 2025", SIB), ")"],
                    "BFSI domain elective; classification models for credit and fraud",
                ],
                [
                    "Refining and process industry",
                    [k("BPCL Kochi Refinery"), ", expanding to 17 MMTPA (", src("Indian Masterminds, Aug 2026", BPCL), ")"],
                    "Manufacturing domain elective; Hadoop and Spark for plant sensor data",
                ],
            ],
            source: [
                k("Sources, read 10 Dec 2026:"),
                " the pages linked in each row. They show where these employers work; they do not promise openings, and none is named here as a Learnbay hiring partner.",
            ],
        },
    },
    centre: {
        h2: "Learn Online Anywhere in Kerala, from Kochi to Trivandrum",
        body: [
            ["Looking for a data science course in Kerala, or a data science course in Trivandrum? Then you are on the right page: the program, fee and mentors are identical."],
            ["Learnbay has no Kerala office or classroom, so every class, review and mock interview is live online."],
            ["Technopark staff in Thiruvananthapuram and Infopark staff in Kakkanad sit in the same evening or weekend batches. Mentors review projects over screen-share, and the batch group on the Learnbay app also handles doubts between classes."],
            ["Prefer an in-person session now and then? The nearest Learnbay labs are in Bengaluru and Chennai, but visits are optional."],
        ],
    },
    guidesIntro: "From an Infopark desk to a data role: these guides help Kerala learners compare programs, plan the switch and pick their skills.",
    faq: [
        {
            q: "How much do data science course fees in Kochi come to?",
            a: "₹1,20,000 + GST for Learnbay's 9-month program, the same as in every city. No-cost EMI over 6, 9 or 12 months is available, and a profile review can also bring up to 25% scholarship.",
        },
        {
            q: "Is there a data science course in Trivandrum too?",
            a: "Yes, the same live online program. So learners near Technopark join the same batches as Kochi learners, with the same mentors, projects and certificates.",
        },
        {
            q: "Does Learnbay have a centre in Kochi or anywhere in Kerala?",
            a: "No. Learnbay runs no classroom in Kerala; instead, the course is fully live online. Optional lab sessions are available in Bengaluru and Chennai if you travel there.",
        },
        {
            q: "Which companies hire data scientists in Kochi?",
            a: "In December 2026, Indeed listings in Kochi named IQVIA and Cyncly among employers hiring data scientists. Infopark also hosts firms such as TCS, Cognizant, EY, IBM and UST. Still, that is the market, not a Learnbay placement claim.",
        },
        {
            q: "Can I keep my Infopark or Technopark job while studying?",
            a: "Yes. Classes run on weekday evenings or weekend mornings, so they fit around a day shift. A clash with a release deadline? Then your 3-year Flexi Pass lets you slot into a later batch.",
        },
        {
            q: "What should I look for in a data science institute in Kochi?",
            a: "Look for live mentor-led classes, projects in your domain, known certificates and placement support. Learnbay offers all four online, with IBM and capstone certificates and 25 seats per batch.",
        },
        {
            q: "Which Kochi industries outside IT use data science?",
            a: "Ports and shipbuilding, healthcare, banking and refining all do. For example, DP World works with the Cochin Port Authority, Aster DM Healthcare is investing in Kerala, and Federal Bank runs its corporate office in Aluva (sources read 10 December 2026).",
        },
        {
            q: "Is data science in demand in Kerala?",
            a: "Kerala's IT parks keep growing: Technopark reports 84,000 direct jobs and Infopark over 73,500 professionals. So data roles exist across IT services, healthcare and finance, and many are hybrid or remote.",
        },
    ],
    faqLabel: "Data Science Course in Kochi",
    faqSub: "For learners in Kochi, Thiruvananthapuram and across Kerala: fees, online study and jobs",
    courseDescription: "A 9-month data science program taught live online to learners in Kochi, Thiruvananthapuram and the rest of Kerala. It covers Python, statistics, ML, GenAI, SQL and BI dashboards on domain projects, and awards an IBM course completion certificate and a capstone certificate, with placement assistance.",
    closing: {
        title: "Unsure if you're ready? Test your skills in 10 minutes.",
        body: "Take a quick online test to see how you match data roles in Kerala, or call or WhatsApp a counsellor first.",
        related: ["Want a wider view? Read ", link("our guide to choosing a data science program", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), "."],
    },
    areasLede: "Learners join from Kakkanad, Ernakulam, Thrissur, Thiruvananthapuram and every other part of Kerala.",
    sources: [
        "https://en.wikipedia.org/wiki/InfoPark_Kochi | 584 companies, 73,500+ professionals (2025), tenants TCS, Cognizant, EY, IBM, UST, Wipro | 9 Dec 2026",
        "https://hdfcsky.com/news/technopark-software-exports-rise-17-3-pc-to-rs-17092-cr-in-fy26 | Technopark FY26 exports ₹17,092 cr (+17.3%), 540 companies, 84,000 direct jobs | 9 Dec 2026",
        "https://www.onmanorama.com/news/kerala/2026/07/29/i-by-infopark-gains-traction-40-space-leased-in-nine-months.html | I by Infopark 40% leased, Zoho | 9 Dec 2026",
        "https://in.indeed.com/Data-Scientist-jobs-in-Kochi,-Kerala | 100 data scientist vacancies; IQVIA, Cyncly | 9 Dec 2026",
        "https://in.indeed.com/Data-Analyst-jobs-in-Kochi,-Kerala | 100 data analyst vacancies; IQVIA, UST, Accenture, Vandalay; skills asked | 9 Dec 2026",
        "https://taggd.in/blogs/data-science-jobs/ | national salary bands (DS_COURSE.salary) | 9 Dec 2026",
        "https://www.onmanorama.com/news/kerala/2025/09/30/kochi-infopark-ai-township.html | Infopark Phase 3 AI township: 2030, 300-500 acres, ₹25,000 cr, 2 lakh direct / 4 lakh indirect jobs | 9 Dec 2026",
        "https://www.onmanorama.com/news/kerala/2026/09/22/kochi-metro-pink-line-rail-arrival.html | Pink Line 11.2 km JLN Stadium to Infopark, rails delivered, August 2027 target | 9 Dec 2026",
        "https://www.gktoday.in/kerala-targets-150-global-capability-centres-by-2031/ | Kerala 45 GCCs, 150 by 2031, ~2 lakh jobs (Kerala GCC Outlook 2026) | 9 Dec 2026",
        "https://www.uniindia.com/south-india/economy-kerala-gcc/169289 | 150 GCCs by 2031 restated, Sep 2026 | 9 Dec 2026",
        `${UST} | UST Kochi campus, 3,000+ jobs in 5 years (Sep 2024, company release) | 10 Dec 2026`,
        `${IBM_KOCHI} | IBM GenAI Innovation Center, IBM India Software Lab Kochi (Jul 2024) | 10 Dec 2026`,
        `${DPW} | DP World and Cochin Port Authority MoU (Nov 2025) | 10 Dec 2026`,
        `${CSL} | Drydocks World and Cochin Shipyard JV (Sep 2026) | 10 Dec 2026`,
        `${ASTER} | Aster DM Healthcare ₹850 cr Kerala plan (Feb 2025) | 10 Dec 2026`,
        `${AMRITA} | Amrita Hospital Kochi news | 10 Dec 2026`,
        `${FEDERAL} | Federal Bank corporate office Aluva (Jan 2026) | 10 Dec 2026`,
        `${SIB} | South Indian Bank, Thrissur-headquartered (Oct 2025) | 10 Dec 2026`,
        `${BPCL} | BPCL Kochi Refinery expansion to 17 MMTPA (Aug 2026) | 10 Dec 2026`,
    ],
};
export const applyKochiDs = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
