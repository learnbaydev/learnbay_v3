import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Singapore: the LIVE URL /datascience/singapore/data-science-course-training-in-singapore,
 * moved onto the course-city kit as a country page (client, 10 Dec 2026). Live online only, taught from India in IST:
 * the page states the batch times in Singapore time (UTC+8, no daylight saving), makes no classroom or lab claim in
 * Singapore, and shows the INR fee with a USD / SGD conversion tab (client rule, 4 Dec 2026). The live "$1700" fee
 * figure stays (listedFee). Sells the Data Science and GenAI Program (course-ds.ts); partner: IBM only. Keyword:
 * "data science course in singapore" (Semrush SG, 140/mo; plan 1.3). "ai course singapore" belongs to a planned AI page.
 *
 * Live claims (data/datascience__singapore__data-science-course-training-in-singapore.json, read 10 Dec 2026)
 * CARRIED
 * - IBM alliance; "2 course completion and project certifications (IBM)": kit certificates (IBM course completion +
 *   capstone project certificate) and the IBM collaboration mark.
 * - GenAI module, AI Co-Lab and bring your own project (meta description): kit projects intro, genai section.
 * - Live instructor-led sessions; domain electives (BFSI, HR, Marketing, Manufacturing, Healthcare, Supply Chain).
 * - Eligibility: a graduate from any field; basic statistics; at least six months of work experience for the
 *   placement program: who, fit, FAQ.
 * - Career Service Pro: six mock interviews, resume, LinkedIn review, 350+ hiring partners, 70% eligibility.
 * - 1000+ alumni started working after the course; 300+ project lead / manager moves after the Managers program.
 * - $1700 fee figure: kept beside the INR fee (country.listedFee), one-time payment by internet banking or card.
 * LEFT OUT
 * - "Best" in title and H1: no superlatives (brief).
 * - "Over forty data centres; 4th largest data-centre market in Asia-Pacific": no source on the page and none read
 *   today; left out rather than repeated unsourced. FLAG
 * - "Well-paid job offers across Singapore and overseas", "placement support for 3 years" (the live FAQ also says
 *   1 year): no Singapore placement is claimed; job-support length left out until the client confirms. FLAG
 * - Classroom / hybrid modes from the live FAQ: Learnbay has no centre in Singapore.
 * - No-cost EMI up to 9 months, interest-free loan with Aadhaar, PAN and payslips, 15-20% early-bird scholarship, group
 *   discount: the live fee block is a one-time payment; up to 25% scholarship on profile review is kept. FLAG
 * - "Data Structures and Algorithms", "R": not in the program's current modules.
 * - The four-program list and "9-13 months": other programs; this page sells the 9-month program.
 * - No SkillsFuture Credit or other Singapore subsidy is claimed: none is published for this program.
 *
 * Sources read 10 Dec 2026 are in COPY.sources. Salary figures are market data, never Learnbay outcomes.
 */
// MOM, Occupational Wage Survey 2025 statistical tables (released 30 Jun 2026; reference June 2025), Table 1, full-time
// resident employees, all industries, median monthly basic / gross wage: AI/ML engineer S$10,300 / S$10,700; data
// scientist S$9,522 / S$10,111; data engineer S$8,551 / S$8,721; software developer S$7,605 / S$7,808; statistician
// S$7,723 / S$7,723; statistical officer / data analyst S$5,694 / S$5,869
const MOM = "https://stats.mom.gov.sg/Pages/Occupational-Wages-Tables2025.aspx";
// Levels.fyi, Data Scientist, Singapore, updated 10 Dec 2026: median total pay S$123K a year (S$10,262 a month), 128
// reports; 25th S$91,030, 75th S$162,191, 90th S$201,883; top-paying: Airwallex, Grab, DBS Bank, ByteDance, GovTech
const LEVELS_DS = "https://www.levels.fyi/t/data-scientist/locations/singapore";
// Levels.fyi, Data Analyst, Singapore, updated 10 Dec 2026: median S$78.1K (38 reports); OKX, Delivery Hero, Binance,
// ByteDance, Bosch Global
const LEVELS_DA = "https://www.levels.fyi/t/data-analyst/locations/singapore";
// Singapore National AI Strategy 2.0 (published 4 Dec 2023): Action 6, boost the AI practitioner pool to 15,000; redesign
// the AI Apprenticeship Programme (9-month, full-time, company-led); TechSkills Accelerator (IMDA with SSG, WSG, NTUC);
// remain open to global tech talent
const NAIS = "https://file.go.gov.sg/nais2023.pdf";
// Wikipedia, Workweek and weekend: Singapore's common working week runs Monday to Friday
const WEEK = "https://en.wikipedia.org/wiki/Workweek_and_weekend";
const DS_HUB = "/datascience/data-science-course-training-in-india";
const MANAGERS = "/datascience/data-science-ai-for-managers";
export const DS_SINGAPORE_COUNTRY = {
    course: "ds",
    place: "singapore",
    slug: "data-science-course-training-in-singapore",
    city: "Singapore",
    key: "singapore",
    locality: "Singapore",
    region: "Singapore",
    centre: null,
    title: "Data Science Course in Singapore, Live Online - Learnbay",
    description: "Data science course in Singapore, live online: 9 months of Python, ML and GenAI with IBM certificates. Weekend classes 10:30 AM SGT; ₹1,20,000 + GST.",
    ogDescription: "Learn data science live online from Singapore: Python, statistics, machine learning, GenAI and dashboards, weekend classes at 10:30 AM SGT, domain projects and IBM certificates, with an SGD fee estimate.",
    keywords: ["data science course in Singapore", "data science course Singapore", "data science training in Singapore", "online data science course Singapore", "data science course fees Singapore"],
    updated: "2026-12-10",
    h1: "Data Science Course in Singapore",
    h1Span: "Live Online, Weekend Classes at 10:30 AM SGT",
    reviewShuffle: 103,
    country: {
        name: "Singapore",
        currencies: ["USD", "SGD"],
        zone: {
            label: "Singapore time",
            weekday: "10:30 PM - 1:00 AM SGT",
            weekend: "10:30 AM - 2:30 PM SGT",
            note: "Singapore time is UTC+8 with no daylight saving, 2 hours 30 minutes ahead of India, so these times hold all year. Weekday classes run late into the night; weekend classes sit in the middle of the day.",
        },
        listedFee: "$1,700 (one-time payment)",
        oneTime: 1,
        collab: ["ibm"],
    },
};
const C = DS_SINGAPORE_COUNTRY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Live Online for Singapore",
        lede: [
            "Learnbay's ",
            k("data science course in Singapore"),
            " meets live online on Saturday and Sunday from 10:30 AM, or on weeknights for night owls. You master Python, SQL, statistics, machine learning and GenAI, then prove them on mentor-reviewed projects.",
        ],
    },
    answer: "Learnbay's data science course in Singapore is its Data Science and GenAI Program, taught live online over 9 months. Lessons cover Python, statistics, machine learning, GenAI and Power BI, and the weekend batch meets from 10:30 AM to 2:30 PM SGT. You pay ₹1,20,000 + GST in INR and earn IBM certificates.",
    about: {
        h2: "Data Science Course in Singapore: Program at a Glance",
        intro: [
            "Singapore learners join the same live batches as everyone else; there is no Learnbay classroom on the island. What you get is a mentor, a batch of 25 and projects that someone reviews. By month nine, aim to hold:",
        ],
        outcomes: [
            { icon: "layers", title: "An executive dashboard", body: "Power BI built on data you cleaned in Python and SQL first." },
            { icon: "brain", title: "A validated ML model", body: "With the metrics and trade-offs a bank or platform panel asks about." },
            { icon: "rocket", title: "A retrieval assistant", body: "An LLM tool that answers from documents you choose, using RAG." },
        ],
        note: [
            k("Singapore context:"),
            " the National AI Strategy 2.0 sets out to grow the pool of AI practitioners to 15,000 (",
            src("Smart Nation, Dec 2023", NAIS),
            ").",
        ],
        careerH2: "Does Data Science Pay Off in Singapore?",
        career: [
            [
                "The official numbers say yes. In June 2025, the median full-time resident data scientist earned S$10,111 a month gross, against S$5,869 for a data analyst (",
                src("MOM, Jun 2026", MOM),
                ").",
            ],
            [
                "That gap is the point of the course. An analyst reports what happened; a data scientist models what comes next. So the move from one to the other runs through statistics, machine learning and clear explanation, which is where most of the syllabus goes.",
            ],
        ],
        stats: [
            { value: "S$10,111", label: "median monthly gross pay, data scientists (MOM, Jun 2025)" },
            { value: "15,000", label: "AI practitioners Singapore's strategy aims for" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `MOM pay data and the national target describe Singapore as a whole, not what Learnbay learners earned. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Batch Options in Singapore Time",
        intro: "One syllabus, two schedules. Because Singapore is 2 hours 30 minutes ahead of India, the weekend batch lands at a comfortable late morning, while the weekday batch runs past midnight. Most Singapore learners therefore pick weekends.",
        weekday: ["Monday to Thursday nights, about 10 live hours a week", "Works for night owls and late-shift staff", "Backup classes in another batch if you miss one"],
        weekend: ["Saturday and Sunday from 10:30 AM, about 8 live hours a week", "Leaves weekday evenings for work and family", "Mentor-group project time built in"],
        third: ["Every lesson, review and mock interview is streamed live to Singapore", "Change of batch, timing or mentor on request"],
    },
    join: {
        h2: "Enrolling from Singapore: Step by Step",
        steps: [
            [k("Speak to a counsellor:"), " on a call or WhatsApp, about modules, the INR fee and which batch suits Singapore time."],
            [k("Do the skill-gap test:"), " ten minutes online to find your starting level."],
            [k("Have your profile reviewed:"), " your experience decides the learning plan, and also whether a scholarship of up to a quarter of the fee applies."],
            [k("Confirm your seat:"), " ₹1,20,000 + GST, one payment by internet banking or card. Check today's SGD estimate in the fee section before you pay."],
        ],
        hours: "Weekend classes run 10:30 AM to 2:30 PM SGT on Saturday and Sunday. Weekday classes run 10:30 PM to 1:00 AM SGT, Monday to Thursday nights. Expect extra weekly hours for project work.",
    },
    why: {
        h2: "Why Study Data Science with Learnbay from Singapore?",
        intro: [
            [
                "Mainly because the work gets checked. This ",
                k("data science training in Singapore"),
                " has you complete between 8 and 15 live industry projects plus 2 or 3 capstones; you move on only after a mentor has reviewed each.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Reviewed projects", body: "Group projects with a project mentor, then capstones in your domain." },
            { icon: "layers", title: "Six domain tracks", body: "BFSI, healthcare, supply chain, manufacturing, HR or marketing." },
            { icon: "users", title: "Batches of 25", body: "Small enough for real questions, live, every week." },
            { icon: "infinity", title: "Flexi Pass, 3 years", body: "Travel for work across Asia? Rejoin a later live batch." },
            { icon: "briefcase", title: "Career Service Pro", body: "Six 1:1 mock rounds, a reworked CV and LinkedIn feedback." },
            { icon: "award", title: "IBM certificates", body: "IBM course completion, plus a capstone project certificate." },
        ],
        whoH3: "Who Signs Up from Singapore?",
        who: [
            { icon: "briefcase", title: "Bank and fintech staff", body: "Operations, risk and finance people moving from reports to models." },
            { icon: "cpu", title: "Engineers and developers", body: "Coders who want statistics, ML and GenAI on top of their stack." },
            { icon: "brain", title: "Graduates from any field", body: "Python starts at zero, with extra help for non-programmers." },
        ],
        whoMore: [
            "Running a team that buys data work rather than doing it? Then ",
            link("Data Science and AI for Managers", MANAGERS),
            " is the closer match; 300+ of its learners took up data science project lead or manager roles afterwards.",
        ],
        fitH3: "Is It a Fit for You in Singapore?",
        fit: {
            yes: ["Your weekend late mornings are usually clear", "You can set aside 8-10 hours a week", "You want projects to show a hiring panel", "You have 6+ months of work experience (for placement support)"],
            no: ["You need a SkillsFuture-funded course", "You want classes in a Singapore classroom", "You expect a job guarantee"],
        },
        vsH3: "What Sets This Program Apart Online",
    },
    domain: {
        h2: "Picking a Sector Elective for Singapore's Data Jobs",
        intro: ["Pick the field you already know. In Singapore, BFSI and supply chain are common picks because banks, payments firms and logistics companies hire analysts, but healthcare and manufacturing work too. If you are unsure, a counsellor talks it through with you one to one."],
    },
    cert: { h2: "Certificates You Earn from Singapore", lead: "Two certificates, issued online, identical for every learner on the program:" },
    syllabus: {
        h2: "Data Science Syllabus for 2027",
        intro: "The syllabus climbs in ten steps: Python first, then models and GenAI, then agents, statistics, reporting tools, databases and big data. Open any module for its full chapter breakdown.",
        bodies: [
            "Orientation with your mentors, tool setup and a map of data roles in Singapore banks and platforms.",
            "Python step by step: control flow, functions, OOP and regex, then NumPy, Pandas and plotting.",
            "Supervised models, neural networks and NLP basics through BERT: the ground under every GenAI tool.",
            "LLMs in practice: prompts, Hugging Face, RAG with LangChain, fine-tuning, image models and Azure OpenAI.",
            "Agentic systems with AutoGen, CrewAI and LangGraph, tool use through MCP, deployed on AWS Bedrock.",
            "Probability, sampling, testing and EDA, then regression, classification, clustering and time series.",
            "Text in depth: embeddings, transformers, sequence models, topic modelling and NLP evaluation.",
            "Excel for quick analysis, then Power BI with DAX and Tableau for management reporting.",
            "SQL for analytics, from joins to window functions, plus MongoDB for document data.",
            "Hadoop and Spark for transaction and log data too big for one machine.",
        ],
    },
    local: {
        h2: "Singapore's Data Science Scene: Pay, Policy and Your Week",
        blocks: [
            { k: "p", r: ["Singapore publishes unusually good labour data, so you can plan this move on facts. Below you will find the official pay gaps, the employers in public pay data, the national AI plan and what Singapore time means for your week."] },
            { k: "h3", t: "The Official Pay Ladder for Data Roles" },
            { k: "p", r: ["The Ministry of Manpower's Occupational Wage Survey lists median monthly pay for full-time resident employees. Here is the data ladder from its June 2025 tables (", src("MOM, Jun 2026", MOM), "):"] },
            {
                k: "table",
                caption: "Median gross monthly wage by data role, June 2025 (MOM; market figures, not Learnbay outcomes)",
                head: ["Role", "Median gross monthly wage"],
                rows: [
                    ["Statistical officer / data analyst", "S$5,869"],
                    ["Statistician", "S$7,723"],
                    ["Software developer", "S$7,808"],
                    ["Data engineer", "S$8,721"],
                    ["Data scientist", "S$10,111"],
                    ["AI / machine learning engineer", "S$10,700"],
                ],
            },
            { k: "p", r: ["First, read the ladder from the top down. Each step up adds modelling, engineering or ML skills. In other words, the course is built to move you up two or three rungs, not to make you an analyst again."] },
            { k: "h3", t: "Two Pay Sources, Two Different Pictures" },
            { k: "p", r: ["Self-reported data tells a higher story. Levels.fyi shows a median total pay of S$123,000 a year for Singapore data scientists, across 128 reports (", src("Levels.fyi, Dec 2026", LEVELS_DS), ")."] },
            { k: "p", r: ["Why the gap with MOM? First, Levels.fyi counts bonus and stock. Second, it leans toward big tech and finance. So use MOM to set expectations for a first role, and Levels.fyi to see what senior roles at large firms can reach."] },
            { k: "h3", t: "Employers That Appear in Singapore Pay Data" },
            { k: "p", r: ["Pay reports name the firms that employ data people. As of 10 December 2026, these appear among the top-paying names (", src("Levels.fyi, Dec 2026", LEVELS_DS), "; ", src("Levels.fyi, Dec 2026", LEVELS_DA), "):"] },
            {
                k: "table",
                caption: "Employers named in Singapore pay data for data roles (Levels.fyi, Dec 2026; not Learnbay hiring partners)",
                head: ["Employer", "Sector", "Role in the data"],
                rows: [
                    ["DBS Bank", "Banking", "Data scientist"],
                    ["Airwallex", "Payments", "Data scientist"],
                    ["Grab", "Ride-hailing and delivery", "Data scientist"],
                    ["GovTech", "Public sector technology", "Data scientist"],
                    ["ByteDance", "Social media and content", "Data scientist and analyst"],
                    ["Bosch Global", "Engineering and manufacturing", "Data analyst"],
                ],
            },
            { k: "p", r: ["Of course, the list is a signal, not a job board. Still, it tells you which sectors pay for data skills here: finance, platforms, government and engineering. That should guide your elective and your capstone."] },
            { k: "h3", t: "Reading NAIS 2.0 as a Career Signal" },
            { k: "p", r: ["Singapore's National AI Strategy 2.0, published in December 2023, commits to growing the AI practitioner pool to 15,000 (", src("Smart Nation, Dec 2023", NAIS), "). It plans to scale training programmes and to stay open to global tech talent."] },
            { k: "p", r: ["For a learner already in Singapore, that means a deeper pool of AI and data roles over time. However, it also means more trained competitors. Hence a portfolio with real, reviewed work matters more each year."] },
            { k: "h3", t: "How This Course Compares with AIAP and TeSA" },
            { k: "p", r: ["Singapore runs its own programmes. The AI Apprenticeship Programme is a 9-month, full-time, company-led course, and the TechSkills Accelerator is run by IMDA with SkillsFuture Singapore, Workforce Singapore and NTUC (", src("Smart Nation, Dec 2023", NAIS), ")."] },
            { k: "p", r: ["This course is different in one key way: it is part-time and live online, so you keep your job. Also, no SkillsFuture Credit or other Singapore subsidy is claimed for it. If funding is your deciding factor, compare the national options first."] },
            { k: "h3", t: "Your Week on Singapore Time" },
            {
                k: "table",
                caption: "Learnbay batch times converted to Singapore time (no daylight saving, so they hold all year)",
                head: ["Batch", "India (IST)", "Singapore (SGT)"],
                rows: [
                    ["Weekday, Monday to Thursday", "8:00 - 10:30 PM", "10:30 PM - 1:00 AM, the next day"],
                    ["Weekend, Saturday and Sunday", "8:00 AM - 12:00 PM", "10:30 AM - 2:30 PM"],
                ],
            },
            { k: "p", r: ["Singapore's common working week runs Monday to Friday (", src("Wikipedia, read Dec 2026", WEEK), "). So the weekend batch meets on your days off, at an hour when most people are awake and fed."] },
            {
                k: "ul",
                items: [
                    [k("Saturday, 10:30 AM:"), " the week's first live class, with questions taken in the session."],
                    [k("Sunday, 10:30 AM:"), " the second class, often moving into project work."],
                    [k("One weekday evening:"), " an hour or two on assignments after dinner."],
                    [k("When stuck:"), " book a 1:1 doubt session instead of waiting for Saturday."],
                ],
            },
            { k: "h3", t: "Who Can Handle the Late Weekday Batch" },
            { k: "p", r: ["Admittedly, the weekday batch ends at 1:00 AM SGT, so it suits few people. Even so, some do well with it: staff on late shifts, people who work with Indian or European teams anyway, and natural night owls."] },
            { k: "p", r: ["Otherwise, choose weekends. Then use the Flexi Pass to repeat a module live if a busy work quarter costs you a few Saturdays."] },
            { k: "h3", t: "Moving from Your Current Role" },
            {
                k: "table",
                caption: "Where Singapore learners often start, and where they can aim (examples only; results vary)",
                head: ["Starting point", "A first target", "What to stress in the course"],
                rows: [
                    ["Bank operations or risk support", "Risk or fraud analyst", "Classification, SQL, the BFSI elective"],
                    ["Logistics or port operations", "Supply chain analyst", "Forecasting, dashboards, the supply chain elective"],
                    ["Software engineer", "Data or ML engineer", "Statistics, Spark, deployment practice"],
                    ["E-commerce or marketing executive", "Marketing or growth analyst", "Segmentation, A/B tests, review mining"],
                    ["Public officer handling reports", "Data analyst in the public sector", "Python, Power BI, clean data habits"],
                    ["Fresh graduate", "Graduate analyst trainee", "Coding basics first, then a polished portfolio pair"],
                ],
            },
            { k: "h3", t: "A Nine-Month Map for a Weekend Learner" },
            { k: "p", r: ["The months below are rough, because every batch publishes its own calendar. Nonetheless, they show the order in which skills build up."] },
            {
                k: "table",
                caption: "Weekend-batch module order, approximately (your batch calendar is final)",
                head: ["Around", "Modules covered", "Something you could demo"],
                rows: [
                    ["Month 1", "Induction, Python for GenAI", "A notebook that cleans and charts open data"],
                    ["Months 2-3", "Foundation for GenAI", "A classifier with a confusion matrix explained"],
                    ["Months 3-4", "Generative AI", "An LLM tool that cites its documents"],
                    ["Month 5", "Agentic AI", "A two-step agent that calls a tool"],
                    ["Months 6-7", "Statistical modelling, then language data", "A demand forecast plus a review-theme study"],
                    ["Months 8-9", "Power BI and Tableau, SQL, MongoDB, Spark", "A board-ready report and your sector capstone"],
                ],
            },
            { k: "h3", t: "Decoding a Singapore Data Job Ad" },
            {
                k: "ul",
                items: [
                    [k("Regional scope:"), " \"APAC\" or \"regional\" in a title often means data from several markets, so expect messy currencies and formats."],
                    [k("Domain words:"), " payments, trade finance or AML point to BFSI; fleet, routing or fulfilment point to supply chain."],
                    [k("Stack line:"), " SQL and dashboards mean analyst work; Python, Spark and model deployment mean data science or engineering."],
                    [k("Must-haves:"), " apply when you meet the core list; nobody ticks every box."],
                ],
            },
            { k: "p", r: ["To start, save five ads and highlight each skill. After a month you will see which modules to revise twice, and which ones simply need to be finished."] },
            { k: "h3", t: "Interviews at Singapore Banks and Platforms" },
            { k: "p", r: ["Panels here often run several rounds. In most cases there is a timed SQL or Python test, a case discussion and a behavioural round."] },
            {
                k: "ol",
                items: [
                    ["Practise SQL under a timer: joins, window functions and rolling totals."],
                    ["Prepare one case where you chose a metric and defended it."],
                    ["Explain a model's errors in money terms, such as fraud missed or orders delayed."],
                    ["Have a clear answer on data privacy and responsible GenAI use."],
                ],
            },
            { k: "p", r: ["Then use Career Service Pro's six 1:1 mock interviews to drill every round with a reviewer."] },
            { k: "h3", t: "Fintech and Payments: The Closest Local Fit" },
            { k: "p", r: ["Payments and crypto names show up often in Singapore pay data: Airwallex for data scientists, and OKX and Binance for analysts (", src("Levels.fyi, Dec 2026", LEVELS_DA), ")."] },
            { k: "p", r: ["Those firms live on fraud checks, risk scores and transaction monitoring. Therefore the BFSI elective, plus the classification work in the statistics and ML module, maps closely to what they test."] },
            { k: "h3", t: "Project Ideas for a Singapore Portfolio" },
            { k: "p", r: ["Shape your capstone around your elective. Each idea below works with open or synthetic data, and none of them describes an earlier learner's project:"] },
            {
                k: "cards",
                items: [
                    { icon: "layers", title: "Resale flat price model", body: "Regression on public resale records, with the main drivers in Power BI." },
                    { icon: "zap", title: "Ride demand forecast", body: "Predict demand by hour and weather, the way platforms plan supply." },
                    { icon: "file", title: "Payment fraud flags", body: "A classifier tuned for rare events, with costs of misses explained." },
                    { icon: "brain", title: "Food review themes", body: "Topic models over restaurant reviews to find what diners praise or dislike." },
                    { icon: "cpu", title: "Port volume outlook", body: "A time series view of container throughput for a logistics elective." },
                    { icon: "rocket", title: "Policy Q&A assistant", body: "A RAG tool that answers from public guidance documents." },
                ],
            },
            { k: "h3", t: "Working Across Asia from Singapore" },
            { k: "p", r: ["In addition, many Singapore data roles cover the region, so you may work with teams in India, Indonesia or Vietnam. That makes clear writing and tidy notebooks part of the job."] },
            { k: "p", r: ["Fortunately, the course trains this naturally. After all, your mentors and batchmates work across time zones too, so every review doubles as practice in explaining work to people you rarely meet in person."] },
            { k: "h3", t: "Checklist Before You Sign Up" },
            {
                k: "ol",
                items: [
                    ["Decide weekend or weekday, and test the slot for four weeks in your calendar."],
                    ["Check today's SGD estimate in the fee section and confirm the final figure with a counsellor."],
                    ["Choose the sector you know best; it sets your elective and capstone."],
                    ["Compare five Singapore job ads with the module list."],
                    ["Sit in on a demo class to judge the pace."],
                ],
            },
            { k: "h3", t: "One Singapore Learner's Path" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Wei Ling, 29, handles payment operations at a fintech in the CBD. She joins the weekend batch and picks the BFSI elective, because her days are already full of transaction queries."] },
            { k: "p", r: ["By month five she has an agent that drafts answers to merchant questions from policy documents. Next, her capstone flags unusual payments on synthetic data. Finally, she uses the mock interviews to practise explaining false positives to a risk manager."] },
            { k: "h3", t: "What Singapore Learners Ask Us" },
            {
                k: "ul",
                items: [
                    [k("Is this a recognised Singapore qualification?"), " It is not. Think of it as professional training that ends in IBM certificates; it is neither a degree nor a WSQ course."],
                    [k("Can I claim SkillsFuture Credit?"), " No such funding is claimed for this program, so plan to pay the fee yourself."],
                    [k("Will I be placed in a Singapore job?"), " Nothing of the sort is promised. Instead, your counsellor shares which partner companies currently hire for Singapore-based or remote work."],
                    [k("Do I need a work pass to study?"), " The course is online; any work-pass question about a future job is between you and the employer."],
                ],
            },
            { k: "h3", t: "Keeping Momentum Through a Busy Quarter" },
            { k: "p", r: ["Year-end and quarter-end are heavy in banks and platforms. So plan for them now: tell your mentor early, watch for backup classes in another batch, and protect one weekend morning for the course."] },
            { k: "p", r: ["Also keep a running log of what you finish each week. When interviews come, that log becomes your list of stories, and it shows your mentor where to help."] },
            { k: "h3", t: "Why Statistics Still Decides Singapore Interviews" },
            { k: "p", r: ["GenAI gets the headlines, yet panels here still test the basics first. For example, a bank may ask why a fraud model's precision fell, or how you would test a new pricing rule."] },
            { k: "p", r: ["That is why the statistics and ML module is the longest in the course. Once you can explain sampling, bias and error in plain words, the GenAI work on top becomes far easier to defend."] },
            { k: "h3", t: "Using Your Industry as the Edge" },
            { k: "p", r: ["Singapore has many people with data skills; fewer combine them with deep sector knowledge. So your past job is an asset, not a detour."] },
            { k: "p", r: ["For instance, a former logistics planner who can model port delays speaks the hiring manager's language at once. Similarly, an ex-relationship manager who builds a churn model for wealth clients needs no domain briefing. Therefore choose your capstone where your experience already runs deep."] },
            { k: "h3", t: "Open Singapore Data for Practice" },
            { k: "p", r: ["Singapore publishes plenty of public data, which makes realistic projects easy to start. In particular, look at the national open data portal, the Department of Statistics tables and MOM's own labour statistics."] },
            { k: "p", r: ["Because a recruiter can check your results against the same public numbers, such projects carry more weight than a tidy classroom dataset. In short, real data makes your portfolio credible."] },
            { k: "h3", t: "Using the MOM Tables When You Negotiate" },
            { k: "p", r: ["Official wage tables are useful long after you finish the course. For example, when an offer arrives, you can compare it with the median for that exact occupation instead of guessing."] },
            { k: "p", r: ["Bear in mind, though, that the MOM figures cover full-time residents across all industries and all levels of experience. Consequently, a first data role may sit below the median, while a senior post in finance may sit well above it."] },
            { k: "h3", t: "Public Sector Data Work" },
            { k: "p", r: ["GovTech appears among the top-paying names for data scientists in Singapore (", src("Levels.fyi, Dec 2026", LEVELS_DS), "). Beyond it, ministries and statutory boards also run analytics teams for planning, health and transport."] },
            { k: "p", r: ["Public sector panels often value clear documentation and careful handling of personal data. Therefore, keep a tidy README for each project, and explain how you protected any sensitive fields."] },
            { k: "h3", t: "Mid-Career Switchers in Singapore" },
            { k: "p", r: ["Many learners here are not fresh graduates; instead, they bring ten or more years in banking, shipping or operations. That experience is valuable, because it tells you which questions matter to a business."] },
            { k: "p", r: ["The challenge is usually confidence with code, not ability. So the course starts Python from zero, adds extra classes for non-programmers, and lets you repeat modules with the Flexi Pass. In other words, you can go at a steady pace without falling behind."] },
            { k: "h3", t: "Logistics and the Port Economy" },
            { k: "p", r: ["Singapore's role as a shipping and trade hub creates steady analytics work: routing, demand planning, inventory and delay prediction. Similarly, airlines and freight forwarders track huge volumes of timing data."] },
            { k: "p", r: ["The supply chain elective fits this world closely. Moreover, forecasting from the statistics module is the core skill most logistics teams test, so plan a capstone around it if you already work in the sector."] },
            { k: "h3", t: "The PDPA and Careful Data Habits" },
            { k: "p", r: ["Singapore's Personal Data Protection Act shapes how firms collect and use customer records. As a result, hiring managers notice candidates who treat personal data with care."] },
            { k: "p", r: ["Therefore, make privacy visible in your projects. For example, mask NRIC-style identifiers, keep only the fields your model needs, and note these steps in your README. Likewise, never feed real customer data into a public LLM while you experiment."] },
            { k: "h3", t: "Why Weekend Learners Tend to Finish" },
            { k: "p", r: ["Steady pacing beats bursts of effort. Because the Singapore weekend batch meets at a civil hour, most learners can keep it going through busy months."] },
            { k: "p", r: ["Still, plan for the dips. Chinese New Year, Hari Raya, Deepavali and year-end leave can each cost a weekend. So mark them in your calendar on day one, and decide in advance which backup class you will use."] },
            { k: "h3", t: "Questions to Ask at Your Demo Class" },
            { k: "p", r: ["A demo class is your chance to test fit before paying. So arrive with a short list, and listen for specific answers rather than general promises."] },
            {
                k: "ul",
                items: [
                    ["How many projects will a mentor review in detail, and how fast is the feedback?"],
                    ["Which batch would suit a learner who travels for work in the region?"],
                    ["What happens if I fall behind during a heavy quarter at the bank or port?"],
                    ["Which hiring partners currently recruit for Singapore or remote roles?"],
                ],
            },
            { k: "p", r: ["Afterwards, compare the answers with this page. If anything differs, ask the counsellor to confirm it in writing before you enroll."] },
            { k: "note", r: ["We read every source named here on 10 December 2026. The figures describe Singapore's pay and policy in general; none of them is a Learnbay result or an offer of work."] },
        ],
    },
    genai: {
        h2: "GenAI in This Program, for Learners in Singapore",
        body: [
            ["Singapore employers now expect data people to work with LLMs as well as classic models. So you practise prompt design, embeddings, retrieval through LangChain and LlamaIndex, and fine-tuning, and you learn when an LLM is the wrong tool."],
            [
                "Next come AutoGen, CrewAI and LangGraph agents, wired together with MCP. For the career angle, read ",
                link("agentic AI for working data scientists", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools You Will Use", lead: "tools found in Singapore analytics roles, from spreadsheets and Python notebooks to BI dashboards, Spark and LLM frameworks running on AWS and Azure." },
    placement: {
        h2: "Placement Support for Singapore Learners",
        lead: [
            "Placement help begins once your assessments average 70% or better. Learnbay-wide, over 1,000 alumni moved into jobs right after finishing. Career Service Pro then gives you:",
        ],
        bullets: ["Six 1:1 mock interviews, modelled on multi-round panels", "A CV rebuilt around projects and numbers", "A LinkedIn profile review", "Introductions through 350+ hiring partners, where one recruits for your target role"],
        jobsH2: "Which Data Science Jobs Suit Singapore Learners?",
        jobsLead: ["Once you finish, these are the job titles the syllabus prepares you to apply for:"],
        market: [
            { k: "p", r: ["No Singapore placement record is claimed here. Instead, you get interview practice and CV and portfolio help, while your counsellor points out the partner firms hiring for Singapore or remote roles. Public data, meanwhile, shows who pays for data skills here:"] },
            {
                k: "ul",
                items: [
                    [k("Data scientists:"), " DBS Bank, Airwallex, Grab, ByteDance and GovTech appear among the top-paying names (", src("Levels.fyi, Dec 2026", LEVELS_DS), ")."],
                    [k("Data analysts:"), " OKX, Delivery Hero, Binance, ByteDance and Bosch Global appear in the same data (", src("Levels.fyi, Dec 2026", LEVELS_DA), ")."],
                    [k("National direction:"), " a strategy to grow the AI practitioner pool to 15,000 (", src("Smart Nation, Dec 2023", NAIS), ")."],
                ],
            },
        ],
        salaryH3: "Data Scientist Salary in Singapore",
        salaryLead: [
            "In June 2025, the median full-time resident data scientist in Singapore earned S$10,111 a month gross, and S$9,522 basic (",
            src("MOM, Jun 2026", MOM),
            "). By role:",
        ],
        salaryNote: ["These are official medians for full-time resident employees across all industries. They are market figures, not Learnbay results; experience, sector and employer all move the number."],
    },
    salary: {
        caption: "Median monthly wages of full-time resident employees, June 2025 (MOM Occupational Wage Survey, released Jun 2026; market figures, not Learnbay outcomes)",
        head: ["Role", "Median basic wage", "Median gross wage"],
        rows: [
            ["AI / Machine Learning Engineer", "S$10,300", "S$10,700"],
            ["Data Scientist", "S$9,522", "S$10,111"],
            ["Data Engineer", "S$8,551", "S$8,721"],
            ["Software Developer", "S$7,605", "S$7,808"],
            ["Statistical Officer / Data Analyst", "S$5,694", "S$5,869"],
        ],
    },
    projects: {
        h2: "Hands-On Data Science Projects for Singapore Learners",
        intro: "Projects run in small groups under a project mentor. Your capstone can follow your elective, so the work speaks to the sector you want to join.",
        pick: [2, 0],
        demand: {
            h3: "Projects in Demand in Singapore",
            lead: ["Each program project below lines up with a sector that pays for data skills in Singapore:"],
            caption: "Singapore sectors in public pay data, the evidence, and the matching program project or module",
            head: ["Sector", "Evidence (named, dated)", "Program project or module"],
            rows: [
                ["Banking and payments", [src("DBS Bank, Airwallex in data scientist pay data, Levels.fyi, Dec 2026", LEVELS_DS)], "BFSI elective; statistics and ML (classification)"],
                ["Delivery and ride-hailing platforms", [src("Grab, Delivery Hero in pay data, Levels.fyi, Dec 2026", LEVELS_DA)], "Amazon Customer Review Analysis; text analytics module"],
                ["Content and social platforms", [src("ByteDance in data scientist and analyst pay data, Levels.fyi, Dec 2026", LEVELS_DS)], "Advanced ML for text; GenAI module"],
                ["Engineering and devices", [src("Bosch Global in analyst pay data, Levels.fyi, Dec 2026", LEVELS_DA)], "Samsung Health Monitor App (sensor data); manufacturing elective"],
                ["Public sector technology", [src("GovTech in data scientist pay data, Levels.fyi, Dec 2026", LEVELS_DS)], "IBM HR Analytics; analytics and BI module"],
            ],
            source: ["Firm names come straight from public pay reports. Naming them implies no tie with Learnbay, whether as client, recruiter or partner."],
        },
    },
    centre: {
        h2: "Learning Live Online from Singapore",
        body: [
            ["Learnbay has no centre in Singapore, and you will not need one. Lessons, project reviews and mock interviews all happen live online, at the Singapore times shown above."],
            ["Missed a Saturday? A backup class in a parallel batch covers it, and the Flexi Pass lets you shift to a later batch altogether. Timing or mentor changes are open on request too."],
            ["All of Learnbay's physical classrooms sit in India. For that reason, every Singapore enrolment is an online enrolment, start to finish."],
        ],
    },
    guidesIntro: "Weighing data science against analytics, or comparing programs? These guides cover course choice, interview skills and where data careers are heading.",
    faq: [
        {
            q: "What is the data science course fee in Singapore?",
            a: "You pay ₹1,20,000 plus 18% GST in Indian rupees, in a single payment by card or internet banking. Because your bank converts it, the fee section estimates the SGD and USD cost using today's rate plus a 7% conversion fee. International learners will also see $1,700 listed; a counsellor confirms the final figure.",
        },
        {
            q: "What are the class timings in Singapore time?",
            a: "Weekend classes run 10:30 AM to 2:30 PM SGT on Saturday and Sunday. Weekday classes run 10:30 PM to 1:00 AM SGT, Monday to Thursday nights. Singapore has no daylight saving, so the times stay fixed.",
        },
        {
            q: "Is there a Learnbay classroom in Singapore?",
            a: "No. Singapore learners take every class live online. Learnbay's classrooms are in India.",
        },
        {
            q: "How much does a data scientist earn in Singapore?",
            a: "MOM's survey puts the median gross monthly wage at S$10,111 for full-time resident data scientists (June 2025). Self-reported data on Levels.fyi shows a median total pay of S$123,000 a year. Both are market figures, not Learnbay outcomes.",
        },
        {
            q: "Can I use SkillsFuture Credit for this course?",
            a: "No SkillsFuture Credit or other Singapore subsidy is claimed for this program, so plan to pay the fee yourself. If funding decides your choice, compare national programmes such as AIAP or TeSA too.",
        },
        {
            q: "Will Learnbay help me get a data job in Singapore?",
            a: "Learnbay does not claim Singapore placements. Once you score 70% in course tasks, Career Service Pro gives six mock interviews, CV help and LinkedIn review, and a counsellor confirms which hiring partners recruit here.",
        },
        {
            q: "Do I need coding experience to join from Singapore?",
            a: "No. Python starts from the basics, and non-programmers get extra classes. You should know basic statistics. Placement support needs 6+ months of work experience.",
        },
        {
            q: "Which employers pay for data skills in Singapore?",
            a: "Levels.fyi pay data from December 2026 names DBS Bank, Airwallex, Grab, GovTech and ByteDance among top-paying employers for data scientists, and Bosch Global for analysts. So finance, platforms, government and engineering all pay for data skills. These are signals, though, not Learnbay hiring partners.",
        },
    ],
    faqLabel: "Data Science Course in Singapore",
    faqSub: "Questions from Singapore learners: SGD fees, class times, pay and funding",
    courseDescription: "Live online data science training for Singapore learners: 9 months of Python, statistics, machine learning, GenAI and agents, Power BI, SQL and Spark, with 8 to 15 live industry projects, IBM course completion and capstone certificates and Career Service Pro.",
    closing: {
        title: "Not sure where you stand? Take the 10-minute skill-gap test.",
        body: "In ten minutes it maps your current skills against Singapore data job requirements. Would you rather speak to someone first? Ring or message a counsellor on WhatsApp.",
        related: ["Comparing options? Read ", link("how to choose a data science program", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), ", or visit the ", link("data science course in India hub", DS_HUB), "."],
    },
    areasLede: "Learners join the live online classes from every part of Singapore.",
    sources: [
        `${MOM} | Occupational Wage Survey 2025 tables (released 30 Jun 2026, ref. June 2025), Table 1: data scientist S$9,522 basic / S$10,111 gross; AI/ML engineer S$10,300 / S$10,700; data engineer S$8,551 / S$8,721; software developer S$7,605 / S$7,808; statistician S$7,723; data analyst S$5,694 / S$5,869 | 10 Dec 2026`,
        `${LEVELS_DS} | Data Scientist Singapore: median S$123K/yr (S$10,262/mo), 128 reports; 25th S$91,030, 75th S$162,191, 90th S$201,883; Airwallex, Grab, DBS Bank, ByteDance, GovTech | 10 Dec 2026`,
        `${LEVELS_DA} | Data Analyst Singapore: median S$78.1K (38); OKX, Delivery Hero, Binance, ByteDance, Bosch Global | 10 Dec 2026`,
        `${NAIS} | National AI Strategy 2.0 (published 4 Dec 2023): AI practitioner pool to 15,000; AIAP 9-month full-time; TeSA (IMDA, SSG, WSG, NTUC); open to global talent | 10 Dec 2026`,
        `${WEEK} | Singapore common working week Monday to Friday | 10 Dec 2026`,
    ],
};
export const applyCountry = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
