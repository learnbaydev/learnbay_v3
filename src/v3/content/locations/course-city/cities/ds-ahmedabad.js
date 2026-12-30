import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
import { NO_IBM_DS_COURSE, noIbmBase } from "../no-ibm-ds";
/**
 * Data Science Course in Ahmedabad: a NEW URL (client, 9 Dec 2026: "Build them now with public local data, employers,
 * salaries, Live online study - Plus add all our features and claims on these pages too that are present on other
 * pages"). Live from 30 Dec 2026, indexable. Built on the live DS Jaipur page's data ({ borrowed: true }), so the
 * claims below are carried from datascience__india__data-science-course-training-in-jaipur.json. Online only (no
 * Learnbay centre in Gujarat); covers Ahmedabad, Gandhinagar and GIFT City learners.
 * Keywords: data science course in Ahmedabad (590/month) + courses / training / institute variants.
 *
 * No IBM on this page (client, 21 Dec 2026): see ../no-ibm-ds.js.
 *
 * Claims carried from the base (Jaipur) page: course completion certificate; capstone project certificate; ₹1,20,000 + GST, up to 25% scholarship, no-cost EMI; six domain electives, updated with trends, 1:1
 * counselling; live industry projects (8 to 15) and 2 to 3 capstones, group projects, choose your capstone; 1:1 doubt
 * sessions, recorded classes, batch / timing / mentor change, Learnbay app; weekday or weekend batches; Career Service
 * Pro (70% to qualify, six 1:1 mock interviews, resume building, LinkedIn review, 350+ hiring partners); 6+ months of
 * work experience for placement; 1000+ alumni working after the course; 300+ into project lead or manager roles after
 * the Managers program; CS, IT and non-technical learners welcome; GenAI tools used ethically; AWS and Azure
 * deployment. Stories band (9K+ / 175%) and project cards are the base data's, untouched; 175% is not repeated here.
 *
 * Dropped (same reasons as the Jaipur file): "Best"; "9-13 months" (course is 9 months); classroom / offline option
 * (no centre here); Microsoft and "two IBM certificates" (DS certificates are course completion and capstone); R
 * and DSA (not in the modules); unsourced "INR 7-25 lacs"; early-bird / group discounts and interest-free loans
 * (time-bound offers, FLAG); job-assistance length (live page says both 3 years and 1 year, FLAG).
 * IIT Patna (client, 10 Dec 2026): not named on data science pages.
 *
 * Projects by local demand (10 Dec 2026): pick = BMW pricing (Maruti Suzuki Hansalpur), Samsung
 * Health (Zydus, Torrent pharma), HR analytics (GCC Policy hiring); demand table maps Gujarat industries.
 *
 * Local salary: Indeed's Ahmedabad data analyst figure (6 salaries, Aug 2026) is quoted with its sample size; the data
 * scientist figure (₹1,54,152 from 3 salaries, Aug 2024) is not credible and is not used.
 * Sources read 9 Dec 2026 are listed in COPY.sources.
 */
const GUJ_GCC = "https://deshgujarat.com/2025/02/11/gujarat-global-capability-centre-policy-2025-30-launched-at-gift-city-gandhinagar/";
const HEX = "https://deshgujarat.com/2026/06/13/hexaware-technologies-opens-new-delivery-centre-in-gift-city-gujarat/";
const GUJ_IT = "https://news.careers360.com/gujarat-government-launches-new-it-policy-aim-create-1-lakh-jobs-in-five-years-bhupendra-patel/amp";
const INDEED = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
const GIFT = "https://organiser.org/2026/03/29/346239/bharat/gift-city-crosses-100-billion-mark-indias-financial-hub-enters-a-new-phase/";
const GUJ_PHARMA = "https://btm.gujarat.gov.in/pharma-health-care-biotechnology.htm";
const ARVIND = "https://www.arvind.com/about-us";
const MARUTI = "https://www.businesstoday.in/industry/story/maruti-suzuki-starts-production-at-fourth-gujarat-plant-takes-total-annual-capacity-to-2-9-million-units-546238-2026-07-30";
const GUJ_CHEM = "https://egov.eletsonline.com/2026/11/central-gujarat-powering-indias-chemicals-and-petrochemicals-growth/";
const MUMBAI = "/datascience/mumbai/data-science-course-training-in-mumbai";
const MANAGERS = "/datascience/data-science-ai-for-managers";
export const DS_AHMEDABAD_CITY = {
    course: "ds",
    place: "india",
    slug: "data-science-course-training-in-ahmedabad",
    city: "Ahmedabad",
    key: "ahmedabad",
    locality: "Ahmedabad",
    region: "Gujarat",
    centre: null,
    // isNew left out: indexable, on the release plan for 30 Dec 2026
    title: "Data Science Course in Ahmedabad, Online - Learnbay",
    description: "Data science course in Ahmedabad, live online for Gandhinagar and GIFT City: 9 months, real projects, placement help. ₹1,20,000 + GST, no-cost EMI.",
    ogDescription: "Live online data science training for Ahmedabad, Gandhinagar and GIFT City: Python, ML and GenAI projects, a BFSI elective, a capstone certificate and placement support.",
    keywords: ["data science course in Ahmedabad", "data science courses in Ahmedabad", "data science training in Ahmedabad", "data science institute in Ahmedabad"],
    updated: "2026-12-30",
    h1: "Data Science Course in Ahmedabad",
    h1Span: "Live Online for Ahmedabad and Gandhinagar",
    areas: [
        "Navrangpura [380009]",
        "Ellisbridge [380006]",
        "Bodakdev [380054]",
        "Thaltej [380059]",
        "Bopal [380058]",
        "Ghatlodia [380061]",
        "Sola [380060]",
        "Naranpura Vistar [380013]",
        "Maninagar [380008]",
        "Chandkheda [382424]",
        "Gota [382481]",
        "GIFT City, Gandhinagar [382355]",
    ],
    reviewShuffle: 63,
};
const C = DS_AHMEDABAD_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Live Online in Gujarat",
        lede: [
            "This ",
            k("data science course in Ahmedabad"),
            " is taught live online for professionals across the city and Gandhinagar, GIFT City included. Learn Python, statistics, ML and GenAI, and apply them on industry projects in a domain you choose.",
        ],
    },
    answer: "Learnbay's data science course in Ahmedabad is the 9-month Data Science and GenAI Program, taught live online in weekday or weekend batches. It covers Python, statistics, machine learning, GenAI and Power BI. The fee is ₹1,20,000 + GST, payable by no-cost EMI, with course completion and capstone project certificates and placement assistance.",
    about: {
        h2: "About Our Data Science Course in Ahmedabad",
        intro: ["There is no Learnbay classroom in Ahmedabad, because the program is designed to run fully online. Whether you live in Navrangpura, Bopal or near GIFT City, you skip the commute and spend that time on projects instead. You finish with:"],
        outcomes: [
            { icon: "file", title: "A finance analytics case", body: "Risk or fraud signals found in transaction data, written up for a business reader." },
            { icon: "zap", title: "An automated pipeline", body: "SQL and Spark jobs that feed a dashboard without manual steps." },
            { icon: "brain", title: "A RAG question-answer tool", body: "An LLM that answers from company documents and cites them." },
        ],
        note: [
            k("Market signal:"),
            " Gujarat's GCC Policy 2025-30 targets at least 250 new GCC units and more than 50,000 jobs (",
            src("DeshGujarat, Feb 2025", GUJ_GCC),
            ").",
        ],
        careerH2: "What Is the Scope of Data Science in Ahmedabad?",
        career: [
            [
                "Wide, and tilted toward finance. In June 2026 Hexaware opened a GIFT City centre for global BFSI clients, aiming for about 1,000 jobs over three years across AI, cloud, data engineering and data analytics (",
                src("DeshGujarat, Jun 2026", HEX),
                ").",
            ],
            [
                "The state's IT and ITeS policy, in force to 2027, targets 1 lakh high-skilled jobs (",
                src("Careers360, Feb 2022", GUJ_IT),
                "). For a data career, that means more BFSI analytics, reporting and ML roles closer to home.",
            ],
        ],
        stats: [
            { value: "250+", label: "new GCC units in Gujarat's 2025-30 policy" },
            { value: "1,000", label: "jobs planned at Hexaware's GIFT City centre" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `Policy and employer figures are public targets, not Learnbay outcomes. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Weekday or Weekend: Choose Your Batch",
        intro: "Pick the batch that fits your office hours, since content and mentors stay the same. Then, if work gets heavy, the 3-year Flexi Pass lets you continue in a later batch.",
        weekday: ["Evening classes Monday to Thursday, roughly 10 hours a week", "Private doubt time with mentors", "Recorded sessions to catch up"],
        weekend: ["Morning classes Saturday and Sunday, roughly 8 hours a week", "Mentor-led project groups", "Fits a long weekday office routine"],
        third: ["Every session reaches you online in Ahmedabad or Gandhinagar", "Message mentors and classmates on the Learnbay app"],
    },
    join: {
        h2: "Joining from Ahmedabad: Four Steps",
        steps: [
            [k("Request a demo:"), " attend a live class, then ask about the fee, EMI and timings."],
            [k("Run the skill test:"), " a 10-minute check of where you stand for data roles."],
            [k("Plan with a counsellor:"), " your profile review then sets the learning path and any scholarship, up to 25%."],
            [k("Enroll:"), " ₹1,20,000 + GST, or no-cost EMI across 6, 9 or 12 months."],
        ],
        hours: "Weekday batches: Monday to Thursday, 8:00 to 10:30 PM IST. Weekend batches: Saturday and Sunday, 8:00 AM to 12:00 PM IST. Also add project hours on top.",
    },
    why: {
        h2: "Why Learnbay for Data Science Training in Ahmedabad?",
        intro: [
            [
                "Because the work is real. The ",
                k("data science training in Ahmedabad"),
                " we deliver online includes 8 to 15 live industry projects and 2 to 3 capstones, each reviewed by a mentor and tied to a domain.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Built around projects", body: "Industry projects and capstones you can show, instead of just quizzes." },
            { icon: "layers", title: "Six domain electives", body: "BFSI suits GIFT City, but healthcare, supply chain and more are open too." },
            { icon: "chat", title: "Mentor time 1:1", body: "Doubt sessions with the people who teach you." },
            { icon: "infinity", title: "Flexi Pass, 3 years", body: "Repeat any module in a later live batch." },
            { icon: "briefcase", title: "Career Service Pro", body: "Mock interviews, resume help and LinkedIn feedback." },
            { icon: "award", title: "Two certificates", body: "A course completion certificate and a capstone certificate." },
        ],
        whoH3: "Who Takes This Course in Ahmedabad?",
        who: [
            { icon: "briefcase", title: "BFSI and fintech staff", body: "Bank, insurance and GIFT City professionals moving into analytics." },
            { icon: "cpu", title: "Software engineers", body: "Developers adding ML and GenAI to their stack." },
            { icon: "brain", title: "Graduates switching field", body: "Commerce, science or engineering, because Python starts at the basics." },
        ],
        whoMore: [
            "Already managing people? Consider ",
            link("Data Science and AI for Managers", MANAGERS),
            "; 300+ learners have taken data science project lead or manager roles after that program.",
        ],
        fitH3: "Should You Enroll?",
        fit: {
            yes: ["You are ready to brush up maths and statistics", "You can find 8-10 hours a week", "You want projects in your own domain", "You aim for placement support (6+ months of work experience needed)"],
            no: ["You want a quick certificate only", "You will not attend live classes", "You need a job promise"],
        },
        vsH3: "Learnbay Against a Typical Data Science Course",
    },
    domain: {
        h2: "Domain Electives: Use the Industry You Know",
        intro: ["A domain elective turns your work history into an edge. Pick BFSI, healthcare, manufacturing or another field, and your projects then follow it. Electives also track hiring trends, so a counsellor helps you decide."],
    },
    cert: { h2: "What Certificates Do You Get?", lead: "Complete the program and you receive two certificates, one for the course and one for your capstone:" },
    syllabus: {
        h2: "Data Science Course Modules",
        intro: "Start with Python and statistics, move through machine learning and deep learning, then GenAI, agents, Power BI, SQL, MongoDB and Spark.",
        bodies: [
            "Kick-off days: meet the mentor team, set up your environment and plan a BFSI or other domain path.",
            "Hands-on Python: control flow, functions, exception handling and OOP, then data wrangling with Pandas and NumPy.",
            "The ML ideas behind GenAI: regression, classification, deep learning basics, NLP and the BERT model.",
            "Generative AI end to end: LLMs, prompt design, Hugging Face, RAG, LlamaIndex, fine-tuning, diffusion models and LLMOps.",
            "Autonomous agents with AutoGen, CrewAI and LangGraph, the MCP and A2A protocols, ethics, and AWS Bedrock.",
            "Probability, sampling and hypothesis testing, then supervised and unsupervised models and time series for risk and demand work.",
            "Language data for finance and beyond: cleaning text, embeddings, transformers, classification, topic models and evaluation.",
            "Build reports people actually use: Excel analysis, Power BI with DAX, and interactive Tableau dashboards.",
            "SQL for analysts, from basics to advanced queries, plus document data in MongoDB.",
            "Big data foundations: Hadoop, its ecosystem, and Spark for fast large-scale processing.",
        ],
    },
    local: {
        h2: "Learning Data Science from Ahmedabad: GIFT City, Policy and Your Week",
        blocks: [
            { k: "p", r: ["Ahmedabad's data opportunity is tied to finance and to Gujarat's push for GCCs, with GIFT City in Gandhinagar at the centre. Pharma, textiles, chemicals and cars add more. So you can build the skills online while you keep your current job."] },
            { k: "h3", t: "Who Is Hiring, According to Public Sources" },
            {
                k: "table",
                caption: "Ahmedabad and Gandhinagar: employers and policy (public sources; market facts, not Learnbay placements)",
                head: ["Employer or policy", "What the source reports", "Source"],
                rows: [
                    ["Hexaware, GIFT City", "Delivery centre opened in June 2026 for global BFSI clients; about 1,000 jobs over three years, including data analytics and data engineering", [src("DeshGujarat, Jun 2026", HEX)]],
                    ["Gujarat GCC Policy 2025-30", "At least 250 new GCC units, 50,000+ jobs and over ₹10,000 crore of investment targeted; launched at GIFT City", [src("DeshGujarat, Feb 2025", GUJ_GCC)]],
                    ["Gujarat IT and ITeS Policy", "1 lakh high-skilled jobs targeted; IT exports to grow from ₹3,000 crore to ₹25,000 crore a year", [src("Careers360, Feb 2022", GUJ_IT)]],
                    ["Pay benchmark", "Average data analyst base pay in Ahmedabad: ₹4,54,032 a year, from 6 salaries", [src("Indeed, Aug 2026", INDEED)]],
                ],
            },
            { k: "p", r: ["Six salaries is a small sample, so read the pay figure as a marker. Also, it describes the market, not what Learnbay learners earn."] },
            { k: "h3", t: "Why Finance Shapes Data Careers Here" },
            {
                k: "p",
                r: [
                    "Hexaware's new centre serves banking, financial services and insurance clients and lists data analytics among its roles (",
                    src("DeshGujarat, Jun 2026", HEX),
                    "). Finance teams, after all, lean on data for risk, fraud, reporting and customer insight.",
                ],
            },
            { k: "p", r: ["That makes the BFSI elective a natural choice for many Ahmedabad learners. So if you work in a bank or an insurer today, your domain knowledge becomes part of your pitch."] },
            { k: "h3", t: "What Gujarat's GCC Policy Offers Employers" },
            {
                k: "p",
                r: [
                    "In particular, the policy rewards companies that hire locally. New local hires kept for a year earn the employer a one-time 50% of a month's CTC, capped at ₹50,000 for men and ₹60,000 for women (",
                    src("DeshGujarat, Feb 2025", GUJ_GCC),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "GCC units can also claim up to 50% of course fees for working professionals they train, and 75% for students (",
                    src("DeshGujarat, Feb 2025", GUJ_GCC),
                    "). It also signals that the state expects GCCs to keep upskilling staff.",
                ],
            },
            { k: "p", r: ["These are targets and incentives, not jobs already created. Still, they show where hiring is being encouraged over the next few years."] },
            { k: "h3", t: "Skills by Target Role" },
            { k: "p", r: ["Here is how common Ahmedabad targets map to the course, with a portfolio piece that fits each:"] },
            {
                k: "table",
                caption: "Target roles, the modules behind them and a matching project",
                head: ["Role you want", "Core modules", "A portfolio piece that fits"],
                rows: [
                    ["BFSI data analyst", "Excel, SQL, Power BI", "A branch performance dashboard on public banking data"],
                    ["Risk or fraud data scientist", "Statistics, classification, ensembles", "A fraud model with a cost-based alert threshold"],
                    ["Data engineer", "SQL, MongoDB, Hadoop, Spark", "A pipeline that loads daily market data into a warehouse"],
                    ["GenAI analyst", "Generative AI, agentic AI", "An assistant that answers questions from annual reports"],
                ],
            },
            { k: "h3", t: "A Study Week Around an Ahmedabad Job" },
            { k: "p", r: ["For example, here is a weekday-batch week for someone working on SG Highway or in GIFT City:"] },
            {
                k: "ul",
                items: [
                    [k("Monday-Thursday evenings:"), " join from home after work, with no trip to a classroom."],
                    [k("Friday evening:"), " replay anything you missed, then note your doubts."],
                    [k("Saturday morning:"), " project work in your mentor group."],
                    [k("Sunday:"), " a short SQL or Python practice set, then rest."],
                ],
            },
            { k: "p", r: ["Weekends only? There is also a morning batch for that."] },
            { k: "h3", t: "Project Ideas from Gujarat's Industries" },
            { k: "p", r: ["Your capstone follows your elective, so here are some directions to explore with public or synthetic data:"] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Textile demand forecast", body: "Forecast fabric orders by season from sales history." },
                    { icon: "file", title: "Insurance claims triage", body: "Rank claims by risk so reviewers see the urgent ones first." },
                    { icon: "layers", title: "Diamond price model", body: "Predict stone prices from cut, clarity and carat data." },
                    { icon: "brain", title: "Pharma paper finder", body: "Use embeddings to surface related research papers quickly." },
                    { icon: "cpu", title: "Port cargo tracker", body: "Chart container volumes over time in Power BI." },
                    { icon: "rocket", title: "Annual report assistant", body: "A RAG bot that answers questions from company filings." },
                ],
            },
            { k: "h3", t: "Join from Anywhere in Ahmedabad or Gandhinagar" },
            { k: "p", r: ["You can log in from Navrangpura, Ellisbridge, Bodakdev, Thaltej, Bopal, Ghatlodia, Sola, Maninagar, Chandkheda, Gota or GIFT City. Even if you are in Vadodara, Surat or Rajkot, the same live batches are open to you."] },
            { k: "h3", t: "Gujarat's IT Policy and Data Infrastructure" },
            {
                k: "p",
                r: [
                    "Gujarat's IT and ITeS policy also backs data infrastructure directly. Data centres can get capital support of up to ₹150 crore and a power tariff subsidy of ₹1 per unit for five years (",
                    src("Careers360, Feb 2022", GUJ_IT),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "IT projects get 25% capital support up to ₹50 crore, or ₹200 crore for mega projects, plus yearly operating support of ₹20-40 crore (",
                    src("Careers360, Feb 2022", GUJ_IT),
                    "). More infrastructure, in turn, tends to mean more pipelines to build and data to analyse.",
                ],
            },
            { k: "p", r: ["For you, that points toward data engineering as well as analysis. In fact, the SQL, MongoDB, Hadoop and Spark modules exist for exactly that side of the work."] },
            { k: "h3", t: "Picking an Elective in Ahmedabad" },
            { k: "p", r: ["Start from what you already know. For example, a banker or insurance analyst gains most from BFSI. Someone from a pharma or hospital background should look at healthcare instead. Factory, textile or logistics experience then points to manufacturing or supply chain."] },
            { k: "p", r: ["Not sure? A counsellor then reviews your profile 1:1 and suggests an elective before you pay anything."] },
            { k: "h3", t: "Working in Gandhinagar, Studying After Hours" },
            { k: "p", r: ["If your office is in GIFT City or Gandhinagar, evening classes start once the workday is over, so there is no need to leave early. Weekend mornings, meanwhile, suit people whose weekday evenings go to family."] },
            { k: "p", r: ["Either way, missed sessions are recorded. Mentors and your batch also stay reachable on the Learnbay app between classes, so a busy quarter-end does not leave you behind."] },
            { k: "p", r: ["Finance staff in GIFT City also often face month-end and audit peaks. So plan those weeks in advance and catch up from the recordings."] },
            { k: "h3", t: "GIFT City in Numbers" },
            { k: "p", r: ["GIFT City is now a working financial centre, not just a plan. For example, a March 2026 report gives a snapshot (", src("Organiser, Mar 2026", GIFT), "):"] },
            {
                k: "table",
                caption: "GIFT City IFSC snapshot (public source; market facts, not Learnbay placements)",
                head: ["Measure", "Reported figure"],
                rows: [
                    ["IFSCA-registered entities", "Over 1,150"],
                    ["Banks present", "37, including HSBC, Citi and JP Morgan"],
                    ["Fund management entities operating", "More than 200"],
                    ["Funds launched", "Over 300"],
                    ["Banking assets", "Up from about $14 billion in 2020 to over $100 billion"],
                    ["Jobs projected", "Over 1.3 lakh by 2030 across DTA and SEZ"],
                ],
            },
            {
                k: "p",
                r: [
                    "The report also says Deloitte, PwC, HCLTech and Wipro have hiring plans there, running to thousands of roles over the coming years (",
                    src("Organiser, Mar 2026", GIFT),
                    "). However, it gives no per-company numbers.",
                ],
            },
            { k: "h3", t: "What International Finance Means for Data Work" },
            { k: "p", r: ["Banks, funds and insurers run on data, because every trade, policy and loan creates records that must be reconciled, reported and checked for risk."] },
            { k: "p", r: ["In short, that creates three kinds of data work. First, reporting roles turn transactions into dashboards and regulatory returns. Second, risk roles model credit, market and fraud exposure. Third, newer GenAI roles help teams search and summarise long documents."] },
            { k: "p", r: ["The course covers all three: SQL and Power BI for reporting, statistics and classification for risk, and RAG for document work."] },
            { k: "h3", t: "From Gujarat Industries to Data Roles" },
            {
                k: "table",
                caption: "Where Ahmedabad professionals often start, and a sensible first target (illustrative, not a guarantee)",
                head: ["Current field", "Data role to aim for", "Course pieces to lean on"],
                rows: [
                    ["Stock broking or wealth advisory", "Investment or portfolio analyst", "Time series, statistics, Python dashboards"],
                    ["Chartered accountancy or audit", "Finance analytics or audit analytics", "SQL, anomaly detection, Power BI"],
                    ["Pharma manufacturing or QA", "Quality or process analyst", "Hypothesis testing, control charts, healthcare elective"],
                    ["Textile or chemicals plant", "Production or demand analyst", "Forecasting, manufacturing elective"],
                    ["IT services developer", "Data engineer or ML engineer", "Spark, MongoDB, model deployment"],
                ],
            },
            { k: "p", r: ["A counsellor can also test your plan against your resume. Some moves take one step, while others work better through an analyst role first."] },
            { k: "h3", t: "Three Phases of the Program" },
            { k: "p", r: ["Overall, the ten modules group naturally into three phases. Durations here are rough guides, though; your batch schedule has the real dates."] },
            {
                k: "ul",
                items: [
                    [k("Build (roughly the first three months):"), " induction, Python and the foundations of ML and deep learning."],
                    [k("Extend (roughly months four to six):"), " generative AI, agents, then statistics and forecasting."],
                    [k("Apply (roughly the last three months):"), " text models, BI dashboards, SQL and MongoDB, Hadoop and Spark, and your capstones."],
                ],
            },
            { k: "p", r: ["Projects sit inside every phase. As a result, by the Apply phase your mentor reviews work that already looks like a job task."] },
            { k: "h3", t: "Reading a GIFT City or SG Highway Job Ad" },
            { k: "p", r: ["Finance job ads, though, use their own vocabulary. Once you learn to spot it, you will know which modules to highlight."] },
            {
                k: "ul",
                items: [
                    [k("KYC, AML or transaction monitoring:"), " fraud and anomaly models; show a classifier with a sensible alert threshold."],
                    [k("Fund accounting or NAV:"), " reconciliation and reporting; SQL accuracy matters more than fancy models."],
                    [k("Regulatory reporting:"), " clean pipelines and audit trails; mention data validation in your projects."],
                    [k("Python, PySpark or Databricks:"), " a data engineering slant; point to your Spark work."],
                ],
            },
            { k: "h3", t: "Preparing for BFSI Interview Questions" },
            { k: "p", r: ["Finance panels often probe judgement more than syntax. So expect questions like these:"] },
            {
                k: "ol",
                items: [
                    ["Say fraud is 0.5% of transactions. Why is accuracy a poor metric, and what would you use?"],
                    ["How would you explain a credit model's decision to a regulator or an auditor?"],
                    ["Then a dashboard shows a sudden spike. How do you check whether it is real or a data error?"],
                    ["Where would you not trust an LLM's answer in a finance workflow?"],
                ],
            },
            { k: "p", r: ["Next, work through answers in your 1:1 mock interviews. Precision, recall and explainability come up in the ML modules, so you will have examples ready."] },
            { k: "h3", t: "Ahmedabad, Mumbai or Remote?" },
            { k: "p", r: ["Ahmedabad and Gandhinagar now offer finance-linked data roles close to home, so you can grow without uprooting your family."] },
            { k: "p", r: ["Mumbai, home to many bank and fund headquarters, is the obvious place to widen the search. Remote analytics roles also add a third option without moving."] },
            { k: "p", r: ["You do not need to decide before enrolling. Instead, build the portfolio first, then apply where the strongest offers are."] },
            { k: "h3", t: "One Learner's Path" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Take Kunal, 29, who is an audit associate at a CA firm in Navrangpura. He joins the weekend batch, because late audit nights clash with weekday classes, and picks BFSI."] },
            { k: "p", r: ["He builds an anomaly detector for journal entries, then a document assistant that answers questions from annual reports. Finally, his capstone flags unusual transactions in a synthetic ledger."] },
            { k: "p", r: ["With that portfolio, he finally targets audit analytics and risk analyst roles in GIFT City and Ahmedabad."] },
            { k: "h3", t: "Regulation Creates Data Work Too" },
            {
                k: "p",
                r: [
                    "GIFT City's regulator, IFSCA, has issued more than 30 regulatory frameworks, and over 200 bonds worth close to $70 billion are listed there (",
                    src("Organiser, Mar 2026", GIFT),
                    ").",
                ],
            },
            { k: "p", r: ["Each framework, in turn, brings reporting duties. So firms need people who can pull clean figures from many systems, check them and explain any gaps, which is everyday data work."] },
            { k: "p", r: ["Similarly, if you come from compliance or operations, you already know the rules. Adding SQL, Python and dashboards then turns that knowledge into a data role."] },
            { k: "h3", t: "The Data Engineering Route in Ahmedabad" },
            { k: "p", r: ["Not every learner wants to build models. Some instead prefer making data reliable: moving it, cleaning it and keeping it ready for analysts."] },
            { k: "p", r: ["Hexaware's GIFT City centre lists data engineering among its planned roles (", src("DeshGujarat, Jun 2026", HEX), "), and Gujarat's IT policy funds data centres, so this route has local footing."] },
            {
                k: "ol",
                items: [
                    ["Get strong at SQL first, including window functions and query tuning."],
                    ["Next, learn MongoDB for semi-structured data such as logs and documents."],
                    ["Then use Hadoop and Spark for jobs too big for one machine."],
                    ["Finally, build a capstone pipeline that runs on a schedule and feeds a Power BI report."],
                ],
            },
            { k: "h3", t: "A Weekend Week for Gandhinagar Commuters" },
            { k: "p", r: ["If the daily drive between Ahmedabad and Gandhinagar leaves little energy at night, the weekend batch fits better:"] },
            {
                k: "ul",
                items: [
                    [k("Both weekend mornings:"), " live sessions, then the rest of the day is yours."],
                    [k("A weekday lunch break or two:"), " short reading or a quiz from the week's topic."],
                    [k("One weekday evening:"), " an hour of project work, or a 1:1 doubt session."],
                ],
            },
            { k: "h3", t: "Portfolio Pieces Finance Recruiters Notice" },
            {
                k: "ul",
                items: [
                    [k("A risk model with a business threshold:"), " show the cost of false alarms versus missed fraud, not just accuracy."],
                    [k("A reconciliation notebook:"), " match two messy data sources and report the breaks."],
                    [k("A document assistant:"), " answer questions from public annual reports, with the source shown next to each answer."],
                    [k("A dashboard for a manager:"), " three or four charts that answer one clear question."],
                ],
            },
            { k: "p", r: ["Mentors review each piece, so you learn what a finance panel will question before you face one."] },
            { k: "h3", t: "Your First Month" },
            { k: "p", r: ["The program opens with orientation and tool setup, then moves quickly into Python. Also expect weekly assignments from the start."] },
            { k: "p", r: ["Make month one count. Keep a running notebook of every function you learn, then redo the class examples on a dataset from your own work, with anything sensitive removed."] },
            { k: "h3", t: "Questions Ahmedabad Learners Ask" },
            {
                k: "ul",
                items: [
                    [k("Is there a Learnbay classroom in Ahmedabad?"), " No. Learning is live online, but the nearest Learnbay labs are in Mumbai and Pune."],
                    [k("Can a commerce graduate do this?"), " Yes. Non-technical learners can enroll, and they also get extra coding support."],
                    [k("Will the course help with GIFT City roles?"), " It builds the skills, while the BFSI elective and finance-style projects make the link clearer."],
                    [k("Can I pay in instalments?"), " Yes, through no-cost EMI over 6, 9 or 12 months."],
                ],
            },
            { k: "h3", t: "Where Ahmedabad and GIFT City Roles Are Posted" },
            {
                k: "ul",
                items: [
                    ["Careers pages of banks, fund houses and IT firms with GIFT City offices."],
                    ["LinkedIn searches for Gandhinagar and GIFT City as well as Ahmedabad, since postings use all three."],
                    ["Professional bodies and alumni groups for CAs, CFAs and MBAs, where finance roles are shared early."],
                    ["Referrals through Learnbay's hiring partners once you qualify for Career Service Pro."],
                ],
            },
            { k: "p", r: ["Track what you apply for in a simple sheet. Then, after 20 applications, patterns in replies show which skills to strengthen."] },
            { k: "h3", t: "A Resume Built for Finance Data Roles" },
            { k: "p", r: ["Put results before tools. For instance, \"Cut report preparation time from two days to two hours with SQL and Power BI\" says more than a list of software."] },
            { k: "p", r: ["Keep your domain visible. If you worked in audit, lending or insurance, say so in the headline, because that knowledge is rare among new data candidates."] },
            { k: "p", r: ["The resume support in Career Service Pro helps you turn projects into lines like these."] },
            { k: "h3", t: "GenAI and Confidential Financial Data" },
            { k: "p", r: ["Finance firms handle sensitive client data, so careless use of public chatbots is a real risk. Interviewers also increasingly test whether you know this."] },
            { k: "p", r: ["The course covers responsible use of tools like ChatGPT and enterprise platforms such as Azure OpenAI and AWS Bedrock. So build your GenAI projects on public filings or synthetic data, and say why in your write-up."] },
            { k: "h3", t: "Practising on Public Company Filings" },
            { k: "p", r: ["Listed companies publish annual reports, quarterly results and shareholding data. These make realistic practice material for a finance-minded data learner."] },
            { k: "p", r: ["First, pull a few years of results for companies in one sector, clean the tables in Python, and chart margins or growth in Power BI."] },
            { k: "p", r: ["Then build a GenAI assistant that answers questions from the same reports, citing the page it used."] },
            { k: "h3", t: "Ask Whether Your Employer Supports Training" },
            {
                k: "p",
                r: [
                    "If you work at a GCC in Gujarat, ask HR about training support. The state's GCC policy lets eligible units claim up to 50% of course fees for working professionals they upskill (",
                    src("DeshGujarat, Feb 2025", GUJ_GCC),
                    ").",
                ],
            },
            { k: "p", r: ["Whether your employer qualifies, and whether it passes any benefit on, is its decision. Still, it costs nothing to ask, and a sponsored learner often gets a project at work too."] },
            { k: "h3", t: "Navratri, Uttarayan and Your Study Plan" },
            { k: "p", r: ["Ahmedabad's festival calendar is full, and Navratri nights in particular can clash with evening classes. So look at the batch dates against the festival season before you choose."] },
            { k: "p", r: ["If a clash is unavoidable, the weekend batch or the recordings carry you through, and your mentor can help you plan the catch-up."] },
            { k: "p", r: ["Filings-based projects help here too. Because the data is public, you can show every step in your portfolio without any confidentiality worries."] },
            { k: "h3", t: "Learners from Across Gujarat" },
            { k: "p", r: ["Vadodara's industrial belt, Surat's diamond and textile trade and Rajkot's engineering units all produce data worth studying. So learners there join the same live batches as Ahmedabad."] },
            { k: "p", r: ["For them, GIFT City and Ahmedabad's IT firms are the nearest large employers, while remote roles form a second track."] },
            { k: "h3", t: "Before You Sign Up" },
            {
                k: "ul",
                items: [
                    ["Check your busiest months, such as audit season or quarter-end, against the batch calendar."],
                    ["Sit in on a demo class to judge the pace."],
                    ["Take the 10-minute skill test so your learning plan starts at the right level."],
                    ["Ask how the scholarship review and no-cost EMI work for your situation."],
                ],
            },
            { k: "note", r: ["The figures in this section come from named public sources and describe the market. They are not Learnbay outcomes and do not promise a job."] },
        ],
    },
    genai: {
        h2: "Generative AI for Data Scientists",
        body: [
            ["Teams now expect data scientists to work with LLMs. You practise prompting, embeddings, RAG and fine-tuning, and you learn where tools like ChatGPT help and where they need checking."],
            ["A separate module builds agents on AutoGen, CrewAI and LangGraph that reach tools through MCP. See ", link("the latest data science trends", "/blogs/latest-data-science-trends"), " for where this is heading."],
        ],
    },
    tools: { h2: "Tech Stack Covered", lead: "tools in all, Excel and Python through Power BI, Spark and LLM frameworks, with deployment on AWS and Azure." },
    placement: {
        h2: "Placement Assistance in Ahmedabad",
        lead: ["Learnbay counts 1,000+ alumni who started work soon after finishing. You qualify for Career Service Pro by reaching a 70% score across assignments and exams. It gives you:"],
        bullets: ["Six mock interviews, one to one", "Resume building with your project work", "LinkedIn profile feedback", "Introductions through 350+ hiring partners"],
        jobsH2: "Which Data Jobs Can You Get in Ahmedabad?",
        jobsLead: ["The program prepares you for roles such as:"],
        market: [
            { k: "p", r: ["Finance and GCC hiring is concentrated around GIFT City in Gandhinagar. Recent public data points:"] },
            {
                k: "ul",
                items: [
                    [k("Hexaware, GIFT City:"), " about 1,000 jobs planned, including data analytics roles (", src("DeshGujarat, Jun 2026", HEX), ")."],
                    [k("GCC Policy 2025-30:"), " 250 new units and 50,000+ jobs targeted (", src("DeshGujarat, Feb 2025", GUJ_GCC), ")."],
                    [k("IT and ITeS Policy:"), " 1 lakh high-skilled jobs targeted by 2027 (", src("Careers360, Feb 2022", GUJ_IT), ")."],
                ],
            },
        ],
        salaryH3: "Data Analyst and Data Scientist Pay in Ahmedabad",
        salaryLead: ["Indeed lists an average data analyst base of ₹4,54,032 a year in Ahmedabad, from 6 reported salaries (", src("Indeed, Aug 2026", INDEED), "). India-wide ranges by role:"],
        salaryNote: ["Market figures only, not Learnbay outcomes. Small samples move a lot; expect offers to depend on your experience, domain and employer."],
    },
    projects: {
        h2: "Projects You Build",
        intro: "Projects are done in mentor-led groups. You may choose your capstone around your elective, and it earns a project certificate.",
        // BMW pricing (Maruti Suzuki Hansalpur), Samsung Health (Gujarat pharma), HR analytics (GCC Policy hiring)
        pick: [3, 0, 1],
        demand: {
            h3: "Data Science Projects Ahmedabad and GIFT City Employers Hire For",
            lead: [
                "Gujarat's economy is broader than finance. Pharma, textiles, chemicals and car plants all sit within reach of Ahmedabad, and each needs a different kind of model. So use this table to match an industry you know to a project you can build here.",
            ],
            caption: "Gujarat industries, named employers and the program work that fits (names from the sources below; not Learnbay hiring partners)",
            head: ["Local industry", "Who hires in Ahmedabad or Gujarat", "What you build in the program"],
            rows: [
                [
                    "International finance (IFSC)",
                    ["37 banks at GIFT City, including HSBC, Citi and JP Morgan (", src("Organiser, Mar 2026", GIFT), "), plus Hexaware's BFSI delivery centre (", src("DeshGujarat, Jun 2026", HEX), ")"],
                    "BFSI elective: a credit-risk or fraud classifier, then a RAG assistant over long regulatory PDFs",
                ],
                [
                    "Pharmaceuticals",
                    ["Zydus Cadila, Torrent, Sun Pharma and Alembic, in a state with about 40% of India's pharma output (", src("Gujarat BTM", GUJ_PHARMA), ")"],
                    "Samsung Health Monitor App project, plus the healthcare elective and hypothesis tests for batch quality",
                ],
                [
                    "Textiles and apparel",
                    ["Arvind, headquartered on Naroda Road, Ahmedabad, with shirting and denim mills (", src("Arvind", ARVIND), ")"],
                    "Supply chain elective: a demand forecast with time series from the Statistics and ML module, shown in Power BI",
                ],
                [
                    "Chemicals and petrochemicals",
                    ["GSFC, GACL, GNFC and Deepak Nitrite, across Vadodara, Bharuch and Dahej (", src("Elets eGov, Nov 2026", GUJ_CHEM), ")"],
                    "Manufacturing elective: anomaly checks on plant sensor data, with Spark from the big data module",
                ],
                [
                    "Automotive",
                    ["Maruti Suzuki at Hansalpur, Gujarat, with capacity of 1 million cars a year (", src("Business Today, Jul 2026", MARUTI), ")"],
                    "BMW Used Car Price Optimization project on mileage, age and price data",
                ],
                [
                    "Global capability centres",
                    ["Gujarat's GCC Policy, which targets 250+ new centres and 50,000+ jobs (", src("DeshGujarat, Feb 2025", GUJ_GCC), ")"],
                    "HR Analytics project on employee performance, with the HR elective",
                ],
            ],
            source: [
                k("Sources, read 10 Dec 2026: "),
                src("Organiser, 29 Mar 2026", GIFT),
                "; ",
                src("DeshGujarat, 13 Jun 2026", HEX),
                "; ",
                src("Gujarat BTM pharma page (undated)", GUJ_PHARMA),
                "; ",
                src("Arvind, about us", ARVIND),
                "; ",
                src("Elets eGov, 13 Nov 2026", GUJ_CHEM),
                "; ",
                src("Business Today, 30 Jul 2026", MARUTI),
                "; ",
                src("DeshGujarat, 11 Feb 2025", GUJ_GCC),
                ". A named company shows where demand sits, not a live vacancy; check each careers page before you apply.",
            ],
        },
    },
    centre: {
        h2: "How Online Learning Works from Ahmedabad",
        body: [
            ["Learnbay does not run a classroom in Ahmedabad or Gandhinagar. Instead, all teaching, project reviews and mock interviews are live online."],
            ["Every class is recorded for catch-up. Doubts also go to mentors and batch-mates on the Learnbay app, and batch or mentor changes can be requested."],
            ["The nearest Learnbay labs are in Mumbai (Churchgate) and Pune (Viman Nagar). See the ", link("Data Science Course in Mumbai", MUMBAI), " page for the Mumbai centre."],
        ],
    },
    guidesIntro: "Comparing programs from Gujarat? Use these guides on choosing a course, building a roadmap and the tools employers want.",
    faq: [
        {
            q: "How much are data science course fees in Ahmedabad?",
            a: "Learnbay's 9-month program is ₹1,20,000 + GST in Ahmedabad, as everywhere. Split it with no-cost EMI over 6, 9 or 12 months; scholarships of up to 25% depend on a profile review.",
        },
        {
            q: "Is Learnbay's data science institute located in Ahmedabad?",
            a: "Not a physical one. Ahmedabad learners study live online. Learnbay's closest centres are in Mumbai and Pune, if you want to visit.",
        },
        {
            q: "Can I join from Gandhinagar or GIFT City?",
            a: "Yes. Classes are online, so Gandhinagar, GIFT City, Bopal or Chandkheda all work the same. Weekend batches suit people with long weekday office hours.",
        },
        {
            q: "Which companies hire data professionals around Ahmedabad?",
            a: "Hexaware's GIFT City centre plans about 1,000 jobs over three years, including data analytics (DeshGujarat, June 2026). Gujarat's GCC Policy targets 250 new GCC units. Remote roles with teams in other cities are open too.",
        },
        {
            q: "What is the average data analyst salary in Ahmedabad?",
            a: "Indeed shows ₹4,54,032 a year on average, based on 6 salaries (August 2026). With a sample that small, use it as a rough marker and check live job posts.",
        },
        {
            q: "Is the course useful for BFSI professionals at GIFT City?",
            a: "Yes. Choose the BFSI elective and your projects use banking and insurance data. Learnbay also runs a separate data science program for BFSI professionals.",
        },
        {
            q: "Can a non-IT graduate from Ahmedabad learn data science?",
            a: "Yes. Python starts from the basics, and non-technical learners get extra coding classes. Graduates from commerce, science and engineering can all join.",
        },
        {
            q: "Which projects suit Gujarat's industries?",
            a: "It depends on the sector you target. For instance, the BMW pricing project fits automotive firms such as Maruti Suzuki, the Samsung Health project fits pharma makers like Zydus and Torrent, and the HR analytics project fits the new GCCs. Finance learners add BFSI elective work for GIFT City banks.",
        },
    ],
    faqLabel: "Data Science Course in Ahmedabad",
    faqSub: "Ahmedabad and Gandhinagar questions: fees, online study, GIFT City and pay",
    courseDescription: "Data science taught live online to Ahmedabad, Gandhinagar and GIFT City: 9 months from Python and statistics to ML, GenAI and Spark, 8 to 15 industry projects, course completion and capstone certificates, placement assistance.",
    closing: {
        title: "Check how data-ready you are, in 10 minutes.",
        body: "A short online test measures your skills against data roles in Gujarat. Want to talk instead? Call or WhatsApp us.",
        related: ["Exploring finance analytics? See the ", link("data science program for BFSI professionals", "/datascience/data-science-for-bfsi-professional"), "."],
    },
    areasLede: "Learners take the live online classes from across Ahmedabad, Gandhinagar and GIFT City.",
    sources: [
        `${GIFT} | GIFT City (Organiser, 29 Mar 2026): 1,150+ IFSCA-registered entities, 37 banks incl. HSBC, Citi, JP Morgan, 200+ fund management entities, 300+ funds, banking assets ~$14 bn (2020) to $100 bn+, 1.3 lakh+ jobs projected by 2030, Deloitte, PwC, HCLTech, Wipro hiring plans (no counts); IFSCA 30+ regulatory frameworks; 200+ bonds worth close to $70 bn | 9 Dec 2026`,
        `${HEX} | Hexaware GIFT City delivery centre opened 13 Jun 2026; BFSI clients; ~1,000 jobs over 3 years incl. data engineering, data analytics | 9 Dec 2026`,
        `${GUJ_GCC} | Gujarat GCC Policy 2025-30 (11 Feb 2025, GIFT City): 250+ GCC units, 50,000+ jobs, ₹10,000 cr+; employment assistance 50% of one month CTC capped ₹50,000 / ₹60,000; skill development up to 50% of course fees (working professionals), 75% (students) | 9 Dec 2026`,
        `${GUJ_IT} | Gujarat IT/ITeS policy (8 Feb 2022, to 2027): 1 lakh high-skilled jobs; exports ₹3,000 cr to ₹25,000 cr; CAPEX 25% up to ₹50 cr (₹200 cr mega); OPEX ₹20-40 cr/yr; data centres CAPEX up to ₹150 cr + ₹1/unit power subsidy 5 years | 9 Dec 2026`,
        `https://in.indeed.com/career/data-analyst/salaries/Ahmedabad--Gujarat | Ahmedabad data analyst average base ₹4,54,032, 6 salaries, updated 6 Aug 2026 | 9 Dec 2026`,
        "https://in.indeed.com/career/data-scientist/salaries/Ahmedabad--Gujarat | ₹1,54,152 from 3 salaries (Aug 2024): not credible, not used | 9 Dec 2026",
        "PIN codes: buddyloan.com Ahmedabad list (Bopal 380058, Navrangpura 380009, Thaltej 380059, Bodakdev 380054, Maninagar 380008, Chandkheda 382424, Gota 382481, Ellisbridge 380006, Ghatlodia 380061, Sola 380060, Naranpura Vistar 380013); GIFT City 382355 (indiatvnews) | 9 Dec 2026",
        "Taggd salary table: from course-ds.ts",
        `${GIFT} | re-read for demand table: 37 banks incl. HSBC, Citi, JP Morgan | 10 Dec 2026`,
        `${GUJ_PHARMA} | Gujarat BTM pharma page (undated): ~40% of India's pharma production, 17% of exports, ~3,267 registered units; Zydus Cadila, Torrent, Sun Pharma, Alembic, Cadila Pharmaceuticals, Claris, Concord Biotech | 10 Dec 2026`,
        `${ARVIND} | Arvind about us (©2026): HQ Naroda Road, Ahmedabad; Santej shirting; India's first denim plant 1987 | 10 Dec 2026`,
        `${GUJ_CHEM} | Elets eGov (13 Nov 2026): Gujarat 60%+ of petrochemicals, nearly half of chemical output; GSFC, GACL, GNFC, OPaL, Deepak Nitrite; Dahej, Bharuch, Ankleshwar, Vadodara | 10 Dec 2026`,
        `${MARUTI} | Business Today (30 Jul 2026): Hansalpur, Gujarat 1 million units a year; Plant D 2.5 lakh; ₹25,288.7 cr cumulative; ~47% of FY26 exports; does not name Ahmedabad | 10 Dec 2026`,
    ],
};
export const applyAhmedabadDs = (d) => buildCourseCity(noIbmBase(d), NO_IBM_DS_COURSE, C, COPY, { borrowed: true });
