import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Canada: the LIVE URL /datascience/canada/data-science-course-training-in-canada, moved onto the
 * course-city kit as a country page (client, 10 Dec 2026). Live online only, taught from India in IST: the page gives
 * the batch times in Eastern and Pacific time and says plainly that weekday classes fall in the Canadian morning. No
 * classroom or lab in Canada. Fee: the INR fee with a USD / CAD tab (client rule, 4 Dec 2026). Sells the Data Science
 * and GenAI Program (course-ds.ts): IBM is the certification partner (client, 10 Dec 2026: no IIT Patna, no Microsoft
 * on DS pages). Keyword (Semrush CA, 70/month): data science course in Canada.
 *
 * Live claims (data/datascience__canada__data-science-course-training-in-canada.json, read 10 Dec 2026)
 * CARRIED
 * - IBM course completion certificate and the IBM-backed capstone project certificate: kit certificate list, cert lead.
 * - Fully online with convenient scheduling; choose a batch, and ask for a different mentor if the teaching does not
 *   suit you: modes, centre section, FAQ.
 * - 3-year Flexi subscription; sessions live and interactive; backup classes in other batches if you miss some: kit
 *   schedule, why cards, FAQ.
 * - Module 0 style programming support for non-technical learners (extra classes for non-coders); basic maths or
 *   statistics expected: who cards, fit list.
 * - Domain electives (BFSI, Manufacturing, Energy/Oil and Gas, Healthcare, Supply Chain/E-Commerce/Retail): kept by the
 *   kit from the live list; elective change within the access period: domain intro.
 * - 8 to 15 real-time projects and 2 to 3 capstones, group projects with an assigned project mentor, cloud lab: why,
 *   projects intro.
 * - Job assistance: resume preparation, soft skills, company-specific mock interviews, referrals through partner
 *   consultancies and companies, 70% assessment score to qualify, 1 year after completion: placement section, FAQ.
 * - 1,000+ alumni placed in data roles; 300+ alumni in senior and managerial positions; partners named on the live page
 *   (Accenture, EY, Salesforce): placement lead, whoMore (as Learnbay-wide facts, not Canadian placements). FLAG
 *   whether these three still recruit through this program.
 * - Fee ₹1,20,000 + GST, no-cost EMI on a credit card, scholarship on profile review: kit fee block, FAQ.
 * LEFT OUT
 * - "Best", "Top-Notch", "most comprehensive", "ultimate destination", "demand is exploding": superlatives (brief).
 * - "Guaranteed job assistance" (meta) and "assured 100% job assistance": no course can guarantee a job. FLAG
 * - "Refund of fees if no data science job within six months": not a published term of this program. FLAG
 * - "Classroom and online modes", hybrid classroom for capstones: Learnbay has no centre in Canada.
 * - "9-13 months": this program runs 9 months. "R Studio", "R programming": not in the current module list.
 * - The list of four or five programs, per-program capstone counts and Flexi lengths: facts of other programs.
 * - "Up to 11 months" EMI and the zero-interest loan on Aadhaar, PAN and salary slips: the kit states the program's
 *   6, 9 or 12-month no-cost EMI; Indian documents do not apply to most Canadian learners. FLAG whether Canadian cards
 *   qualify for EMI.
 * - "15-20% early-bird scholarship" and group discounts: time-bound offers; the fee block keeps up to 25% on review.
 * - "Gen AI Certification from IBM" and "1 to 8 certificates": the program file lists IBM course completion and a
 *   capstone certificate only. FLAG if a separate IBM GenAI certificate still ships with this program.
 * - "Several students got jobs after completing 70% of the course": not verifiable.
 *
 * Sources read 10 Dec 2026 are in COPY.sources. Pay figures are market data, never Learnbay outcomes. WebSearch was
 * rate-limited on 10 Dec 2026, so every source was fetched directly; Statistics Canada occupation pages returned 404,
 * so Job Bank (ESDC) is the official source used.
 */
// Job Bank (Government of Canada), wages for NOC 21211 (data scientists), updated 18 Nov 2026, reference period
// 2024-2025, CA$ per hour low / median / high: Canada 31.30 / 49.66 / 76.92; Ontario 32.69 / 51.37 / 81.03; BC
// 32.00 / 51.92 / 86.54; Quebec 32.69 / 46.15 / 60.44; Alberta 26.44 / 43.27 / 71.79; Nova Scotia 30.00 / 47.90 /
// 73.85; Saskatchewan 32.69 / 48.56 / 69.71; Manitoba 26.44 / 44.95 / 60.10; New Brunswick 25.28 / 44.99 / 71.14;
// Newfoundland and Labrador 36.00 / 45.87 / 66.67
const JB_WAGES = "https://www.jobbank.gc.ca/marketreport/wages-occupation/24510/ca";
// Job Bank outlook, data scientists (NOC 21211), 2025-2027 (updated 10 Dec 2025): Moderate in NS, NB, SK, AB, BC;
// Limited in QC and ON; Ontario about 23,450 employed; Quebec about 8,300; Alberta about 4,150, "Most employment
// opportunities will be in Calgary or Edmonton"; BC: analytical duties likely to change with digital innovation
const JB_OUTLOOK = "https://www.jobbank.gc.ca/outlookreport/occupation/24510";
// Job Bank job search "data scientist", 10 Dec 2026: 29 results, incl. Mercor (Toronto, $60-70/h), PCL Construction
// (Edmonton, $26-78/h), MapleRecord (Bowmanville, $71.85/h), Macropus IT Services (Victoria, $50/h), ApoSys
// Technologies (Mississauga, lead data scientist, $95,000/yr), The Semios Group (Vancouver, data engineer,
// $95,000-115,000/yr), Project X (Toronto, data engineer, $120,000-145,000/yr), 49 Solutions (Ottawa, data engineer,
// $150,000-250,000/yr), E6 Asset Management (Moncton, $90,000/yr)
const JB_SEARCH = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Shopify careers, Data discipline, 10 Dec 2026: Staff Product Data Scientists (Remote - Americas), Senior Data
// Scientist - External Insights (Remote - Canada), data science managers; staff data engineers build pipelines over
// petabytes; "Turn data into decisions"
const SHOPIFY = "/images/job-posts/shopify-data-roles-remote.webp"; // our own screenshot, no job-board link (client, 17 Dec 2026)
// WorkBC (Government of British Columbia), Data scientists (NOC 21211) career profile, read 10 Dec 2026: "Forecasted Job
// Openings (2025-2035): 1,150" (B.C. Labour Market Outlook); Mainland/Southwest 1,050; "Data science is a new and
// expanding field, and demand for workers is high." No last-updated date on the page.
const WORKBC = "https://www.workbc.ca/career-profiles/data-scientists";
// Statistics Canada, The Daily, 17 Jun 2026, "Workplace artificial intelligence use ... September 2024 to July 2025"
// (Canadian Survey on Working Conditions, employed population aged 15 to 69): "Generative AI use among Canadian workers
// nearly doubled over the study period", "increasing from 17% in September 2024 to 30% in July 2025"; "half (49%) of
// workers in natural and applied science occupations" had used it in the previous 12 months
const STATCAN = "https://www150.statcan.gc.ca/n1/daily-quotidien/260617/dq260617b-eng.htm";
// Gouvernement du Québec, Data Scientists (21211), "Last update: June 19, 2026": hourly wage minimum $31.73, median
// $45.45, maximum $63.46; "The hourly wage is calculated by averaging wages from 2023 to 2025."
const QUEBEC = "https://www.quebec.ca/en/employment/learn-trade-occupation/choosing-career/jobs-future/exploring-job-future-1/21211-data-scientists";
const DS_HUB = "/datascience/data-science-course-training-in-india";
export const DS_CANADA_COUNTRY = {
    course: "ds",
    place: "canada",
    slug: "data-science-course-training-in-canada",
    city: "Canada",
    key: "canada",
    locality: "Canada",
    region: "Canada",
    centre: null,
    title: "Data Science Course in Canada: Live Online, IBM - Learnbay",
    description: "Data science course in Canada, live online: 9 months of Python, ML and GenAI with an IBM certificate. ₹1,20,000 + GST, shown in USD and CAD daily.",
    ogDescription: "Mentor-led data science classes you join live from Toronto, Calgary or Vancouver: Python, statistics, machine learning, GenAI agents, Power BI and Spark, with IBM and capstone certificates.",
    keywords: ["data science course in Canada", "data science courses in Canada", "data science training in Canada", "online data science course Canada", "data science course fees in Canada"],
    updated: "2026-12-10",
    h1: "Data Science Course in Canada",
    h1Span: "Live Online Classes, IBM Certificate",
    reviewShuffle: 83,
    country: {
        name: "Canada",
        currencies: ["USD", "CAD"],
        zone: {
            label: "Eastern and Pacific time",
            weekday: "9:30 AM - 12:00 PM ET, 6:30 - 9:00 AM PT",
            weekend: "Friday and Saturday, 9:30 PM - 1:30 AM ET, 6:30 - 10:30 PM PT",
            note: "Standard time shown. From March to November, daylight saving makes each class one hour later in Canada. Mountain time sits one hour after Pacific.",
        },
        collab: ["ibm"],
    },
};
const C = DS_CANADA_COUNTRY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Live Online from Canada",
        lede: [
            "This ",
            k("data science course in Canada"),
            " is taught live from Bengaluru, so your class time depends on your province. For example, Vancouver learners finish a weekday class before the office opens, whereas Toronto learners usually prefer the late weekend batch.",
        ],
    },
    answer: "Learnbay's data science course in Canada means nine months of live online sessions in the Data Science and GenAI Program: Python, statistics, machine learning, generative AI, agents, Power BI, SQL and Spark. Billing is ₹1,20,000 + GST in rupees, shown each day in USD and CAD. Graduates receive IBM course completion and capstone certificates.",
    about: {
        h2: "Data Science Course in Canada: The Short Version",
        intro: [
            "You study from home in Canada, but every class is live with a mentor. So you can ask questions in the moment, not in a forum. By month nine, then, your portfolio should hold three kinds of work:",
        ],
        outcomes: [
            { icon: "layers", title: "A business dashboard", body: "Power BI and Tableau views, built on tables you cleaned yourself in SQL and Python." },
            { icon: "brain", title: "A predictive model", body: "Regression or classification, tuned and then explained in plain language." },
            { icon: "rocket", title: "A GenAI assistant", body: "A retrieval app or agent that answers questions, especially from real documents." },
        ],
        note: [
            k("Canada at a glance:"),
            " for 2025-2027, Job Bank gives data scientists a moderate rating out west in BC and Alberta, in Saskatchewan, and in Nova Scotia and New Brunswick, but a limited one in Ontario and Quebec (",
            src("Job Bank outlook, Dec 2025", JB_OUTLOOK),
            ").",
        ],
        careerH2: "Is Data Science a Good Career Move in Canada?",
        career: [
            [
                "Yes, if you plan around the regions. The median data scientist wage in Canada is CA$49.66 an hour, which is roughly CA$103,000 a year at full-time hours (",
                src("Job Bank wages, Nov 2026", JB_WAGES),
                ").",
            ],
            [
                "However, Ontario and Quebec already have large pools of data talent, so openings there are tighter. In contrast, Alberta's openings cluster in Calgary and Edmonton, and BC expects new positions from employment growth.",
            ],
        ],
        stats: [
            { value: "CA$49.66", label: "median hourly wage, data scientists, Canada" },
            { value: "29", label: "data scientist posts on Job Bank (10 Dec 2026)" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `The wage and posting counts are Government of Canada Job Bank data, so they describe the market, not Learnbay results. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Two Batches, Two Very Different Canadian Days",
        intro: "Whichever batch you choose, the syllabus and mentors stay identical. Still, the clock decides more than the content does. So pick the slot that fits your province first, and only then your job.",
        weekday: ["Lands in the morning: before work on the West Coast, yet mid-morning in the East", "One-to-one doubt clearing after each class", "Recordings, so a meeting clash is not a lost lesson"],
        weekend: ["Late Friday and Saturday in Canada (Saturday and Sunday mornings in India)", "Project work with your mentor group", "Therefore suits anyone with a fixed nine-to-five"],
        third: ["Lectures, code reviews and practice interviews all stream to you in Canada", "A Learnbay app channel for your cohort and mentors"],
    },
    join: {
        h2: "Enrolling from Canada: Step by Step",
        steps: [
            [k("Book a call:"), " first, a counsellor explains the modules, the rupee fee and which batch suits your time zone."],
            [k("Take the skill test:"), " ten minutes online, so the plan starts from what you already know."],
            [k("Get a profile review:"), " it then fixes your study path and whether you qualify for a scholarship (up to 25%)."],
            [k("Confirm your seat:"), " finally, lock in a batch by paying ₹1,20,000 + GST in full, or spread it with no-cost EMI across 6, 9 or 12 months."],
        ],
        hours: "Weekday sessions, Monday to Thursday, start at 9:30 AM Eastern (6:30 AM Pacific) and end at noon Eastern. Weekend sessions, meanwhile, start Friday and Saturday at 9:30 PM Eastern and finish at 1:30 AM. Both shift one hour later while clocks are on daylight time.",
    },
    why: {
        h2: "Why Learn Data Science with Learnbay from Canada?",
        intro: [
            [
                "Because you build real projects with a mentor watching, not alone with videos. In fact, this ",
                k("data science training in Canada"),
                " includes 8 to 15 real-time projects and 2 to 3 capstones, chosen around the domain you know.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Projects with a mentor", body: "Group projects, each with an assigned project mentor and also a cloud lab." },
            { icon: "layers", title: "Domain electives", body: "BFSI, energy, healthcare, manufacturing, supply chain and retail." },
            { icon: "users", title: "Mentor choice", body: "Not happy with a mentor's style? Then ask, and the team can reassign you." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Rejoin any live batch, so a busy quarter at work does not end your course." },
            { icon: "briefcase", title: "Job assistance", body: "Resume work and soft skills first, then company-specific mock interviews." },
            { icon: "award", title: "IBM certificate", body: "An IBM course completion certificate, plus one more for your capstone." },
        ],
        whoH3: "Who Joins This Program from Canada?",
        who: [
            { icon: "cpu", title: "Developers and QA staff", body: "Engineers who want modelling and GenAI skills on top of their code." },
            { icon: "briefcase", title: "Analysts and accountants", body: "Finance, insurance or operations staff who still live in Excel today." },
            { icon: "brain", title: "Career changers", body: "Graduates from any field; extra classes, moreover, help non-coders start Python." },
        ],
        whoMore: [
            "Managing analysts rather than coding daily? The ",
            link("Data Science and AI for Managers", "/datascience/data-science-ai-for-managers"),
            " program suits team leads; besides, more than 300 Learnbay alumni hold senior or managerial roles today.",
        ],
        fitH3: "Is This Course Right for You?",
        fit: {
            yes: ["You can set aside 8-10 hours weekly, class time included", "You are comfortable with basic maths and statistics", "Morning or late-evening classes work for you", "You want a project portfolio, not only a certificate"],
            no: ["You need a classroom in Canada", "You want a Canadian university credential", "You expect a guaranteed job offer"],
        },
        vsH3: "Learnbay Compared, from a Canadian Point of View",
    },
    domain: {
        h2: "Which Domain Fits Your Canadian Career?",
        intro: ["Pick the industry where you already have experience. For example, an analyst at a Calgary energy firm gains more from the energy elective than from retail. You can also switch electives later, within your access period."],
    },
    cert: { h2: "Certificates for Canadian Learners", lead: "Two certificates, and both are earned through projects you can show an employer:" },
    syllabus: {
        h2: "Data Science Syllabus, Module by Module",
        intro: "Ten modules take you from your first Python script to GenAI agents, dashboards and big data. So open each one to see its chapters.",
        bodies: [
            "Orientation comes first: meet mentors, install tools, and survey data roles open to Canadian learners.",
            "Core and advanced Python, regex and OOP; then NumPy, Pandas, Matplotlib and Seaborn on business data.",
            "ML basics, regression and classification first; after that, deep learning, NLP and the BERT transformer.",
            "Prompting, LLMs and Hugging Face, then RAG with LangChain, fine-tuning, image models and LLMOps on Azure OpenAI.",
            "Autonomous agents with AutoGen, CrewAI and LangGraph, also linked through MCP and deployed on AWS Bedrock.",
            "Probability, sampling, hypothesis tests and EDA; next, supervised, unsupervised and time series models.",
            "Text pipelines in depth, in particular embeddings, transformer models, topic modelling and how to score NLP output.",
            "Excel analytics to start, then DAX-powered Power BI and Tableau dashboards a manager can read at a glance.",
            "Relational SQL from joins to window functions, and then document data in MongoDB.",
            "Hadoop basics and, finally, Spark jobs for data too large for one machine.",
        ],
    },
    local: {
        h2: "Learning Data Science from Canada: Jobs, Provinces and Time Zones",
        blocks: [
            { k: "p", r: ["You can train for a Canadian data role without leaving your job or your province. Still, three things shape the plan: where the openings are, how Canadian pay is quoted, and what time your class starts."] },
            { k: "h3", t: "Who Is Hiring Data Scientists in Canada Right Now" },
            {
                k: "p",
                r: [
                    "A Job Bank search for \"data scientist\" on 10 December 2026 returned 29 results (",
                    src("Job Bank search, Dec 2026", JB_SEARCH),
                    "). The employers range from construction to IT services, so the field is wider than pure tech.",
                ],
            },
            {
                k: "table",
                caption: "A sample of data posts on Job Bank, 10 Dec 2026 (public postings; not Learnbay placements or partners)",
                head: ["Employer", "City", "Role", "Pay as posted"],
                rows: [
                    ["PCL Construction", "Edmonton, AB", "Data scientist", "CA$26-78 an hour"],
                    ["Mercor", "Toronto, ON", "Data scientist", "CA$60-70 an hour"],
                    ["MapleRecord", "Bowmanville, ON", "Data scientist", "CA$71.85 an hour"],
                    ["Macropus IT Services", "Victoria, BC", "Data scientist", "CA$50 an hour"],
                    ["ApoSys Technologies", "Mississauga, ON", "Lead data scientist", "CA$95,000 a year"],
                    ["E6 Asset Management", "Moncton, NB", "Data role", "CA$90,000 a year"],
                    ["The Semios Group", "Vancouver, BC", "Data engineer", "CA$95,000-115,000 a year"],
                    ["Project X", "Toronto, ON", "Data engineer", "CA$120,000-145,000 a year"],
                    ["49 Solutions", "Ottawa, ON", "Data engineer", "CA$150,000-250,000 a year"],
                ],
            },
            { k: "p", r: ["Job Bank is only one channel, so treat this as a snapshot. In practice, many larger employers post on their own career sites and on LinkedIn instead."] },
            {
                k: "p",
                r: [
                    "Shopify is one example. Its data team lists product data scientist roles as remote across the Americas, plus a senior data scientist role tagged remote in Canada (",
                    src("Shopify careers, Dec 2026", SHOPIFY),
                    ").",
                ],
            },
            { k: "p", r: ["Shopify also describes staff data engineers who build pipelines over petabytes of data. So e-commerce hires both modellers and builders, and the Spark module serves the second group."] },
            { k: "h3", t: "The Provincial Picture, Read Plainly" },
            { k: "p", r: ["Job Bank publishes a three-year outlook for each province. For data scientists, the ratings split the country in two (", src("Job Bank outlook, Dec 2025", JB_OUTLOOK), ")."] },
            {
                k: "table",
                caption: "Data scientist outlook by province, 2025-2027 (Job Bank, NOC 21211)",
                head: ["Province", "Outlook", "What Job Bank notes"],
                rows: [
                    ["British Columbia", "Moderate", "Employment growth will create several new positions; some analytical duties will change with digital tools"],
                    ["Alberta", "Moderate", "About 4,150 employed; most openings in Calgary or Edmonton"],
                    ["Saskatchewan, Nova Scotia, New Brunswick", "Moderate", "Fair prospects over the period"],
                    ["Ontario", "Limited", "About 23,450 employed; employment expected to stay fairly stable"],
                    ["Quebec", "Limited", "About 8,300 employed; a few new positions from growth"],
                ],
            },
            { k: "p", r: ["\"Limited\" does not mean no jobs. Instead, it means more competition for each opening. So a Toronto learner should lean harder on a strong portfolio and on a clear domain story."] },
            { k: "p", r: ["Ontario, after all, still employs about 23,450 people in the occupation, nearly three times Quebec's 8,300. Many openings there come from people moving on, not from growth."] },
            { k: "p", r: ["British Columbia's own forecast is upbeat too. WorkBC expects 1,150 job openings for data scientists in the province from 2025 to 2035, and 1,050 of them in the Mainland/Southwest region (", src("WorkBC, Dec 2026", WORKBC), ")."] },
            { k: "p", r: ["WorkBC also calls data science \"a new and expanding field\" and says demand for workers is high. So BC learners get a second official view that fits Job Bank's moderate rating."] },
            { k: "h3", t: "Province by Province: Where Pay Lands" },
            { k: "p", r: ["Job Bank also publishes low, median and high hourly wages for each province (", src("Job Bank wages, Nov 2026", JB_WAGES), "). The smaller provinces tell their own story:"] },
            {
                k: "ul",
                items: [
                    [k("Newfoundland and Labrador:"), " the highest low-end wage, CA$36.00 an hour, so entry pay starts strong."],
                    [k("New Brunswick:"), " a median of CA$44.99, yet a high of CA$71.14, therefore a wide spread."],
                    [k("Manitoba:"), " a median of CA$44.95, with a high of CA$60.10."],
                    [k("Quebec:"), " a CA$46.15 median, but the narrowest top end, at CA$60.44."],
                    [k("British Columbia:"), " the highest top end, at CA$86.54 an hour."],
                ],
            },
            { k: "p", r: ["Quebec's government also publishes its own figure, and it lands close to Job Bank's. Its median is $45.45 an hour, based on wages from 2023 to 2025 (", src("Gouvernement du Québec, Jun 2026", QUEBEC), ")."] },
            { k: "p", r: ["In short, BC and Ontario pay most at the top, whereas Atlantic Canada pays relatively well at entry. So the right province depends on where you are in your career."] },
            { k: "h3", t: "What Your Class Time Really Looks Like" },
            { k: "p", r: ["Classes follow India Standard Time. In winter, Toronto trails it by 10.5 hours and Vancouver by 13.5, and that gap, in the end, decides your batch."] },
            {
                k: "ul",
                items: [
                    [k("Vancouver and Victoria:"), " weekday class at 6:30 to 9:00 AM PT, then a normal workday, so early risers like it."],
                    [k("Calgary and Edmonton:"), " weekday class at 7:30 to 10:00 AM MT, so it overlaps the start of office hours."],
                    [k("Toronto, Ottawa and Montreal:"), " weekday class at 9:30 AM to noon ET, which clashes with most day jobs."],
                    [k("Halifax:"), " weekday class at 10:30 AM to 1:00 PM AT, therefore best for shift or part-time workers."],
                ],
            },
            { k: "p", r: ["For most full-time workers in the East, then, the weekend batch is the practical choice. Outside daylight time, its two sessions begin at 9:30 PM ET on Friday and Saturday and wrap up at 1:30 AM."] },
            { k: "p", r: ["Once daylight saving starts in March, each class moves one hour later in Canada until November. So plan your calendar twice a year, when the clocks change."] },
            { k: "h3", t: "A Study Week in Two Canadian Cities" },
            { k: "p", r: [k("A Vancouver analyst on the weekday batch:")] },
            {
                k: "ul",
                items: [
                    [k("Monday to Thursday, 6:30 AM:"), " live class with coffee, so it is done before the commute."],
                    [k("Lunch breaks:"), " short assignment tasks or, alternatively, a recorded recap."],
                    [k("Saturday morning:"), " then two or three hours on the current project."],
                ],
            },
            { k: "p", r: [k("A Toronto developer on the weekend batch:")] },
            {
                k: "ul",
                items: [
                    [k("Friday and Saturday, 9:30 PM:"), " live class after dinner, although it ends past midnight."],
                    [k("Sunday:"), " sleep in, then a project block in the afternoon."],
                    [k("Tuesday and Thursday evenings:"), " roughly 45 minutes each to finish exercises and post doubts on the app."],
                ],
            },
            { k: "p", r: ["Both routes cover the same modules. However, the weekend route asks for late nights, so protect your Sunday mornings."] },
            { k: "h3", t: "Hourly Pay and Annual Pay: Doing the Maths" },
            { k: "p", r: ["Canadian postings mix hourly and yearly pay, as the Job Bank sample shows. So convert before you compare offers."] },
            { k: "p", r: ["A simple rule: multiply the hourly rate by 2,080, which is 40 hours over 52 weeks. For example, the national median of CA$49.66 an hour works out to about CA$103,300 a year."] },
            { k: "p", r: ["Contract roles quoted by the hour may not include paid leave or benefits, though. Therefore, compare the whole package, not only the headline figure."] },
            { k: "p", r: ["Wide hourly ranges need care too. For instance, PCL's CA$26-78 range spans junior to senior, so ask which level the role really is before you get excited."] },
            { k: "h3", t: "Data Engineering: A Side Door Worth Knowing" },
            { k: "p", r: ["Several of the best-paid posts in the sample are data engineering roles. Ottawa's 49 Solutions, for example, lists CA$150,000-250,000 a year, while Project X in Toronto lists CA$120,000-145,000."] },
            { k: "p", r: ["Data engineers build the pipelines that data scientists use. So if you come from software or databases, the SQL, MongoDB, Hadoop and Spark modules can take you there first."] },
            { k: "p", r: ["Many people then move from engineering into modelling a year or two later. In other words, the side door often leads to the same room."] },
            { k: "h3", t: "From Your Current Job to a Canadian Data Role" },
            { k: "p", r: ["Few Canadian learners begin with a blank slate. Rather, they carry their industry knowledge sideways into data work. Typical routes look like this:"] },
            {
                k: "table",
                caption: "Canadian career pivots into data (sketches for planning; outcomes vary and are not promised)",
                head: ["Starting point", "First data role to aim for", "Modules and elective to lean on"],
                rows: [
                    ["Bank or insurance operations, Toronto", "Risk or credit analyst", "SQL, statistics, classification models, BFSI elective"],
                    ["Field or project engineer, Alberta", "Operations data analyst", "Python, time series, energy elective, dashboards"],
                    ["Backend or app developer", "Machine learning or data engineer", "Statistics, hyperparameter tuning, Spark, AWS deployment"],
                    ["Retail or e-commerce merchandiser", "Demand or customer analyst", "Forecasting, segmentation, review mining with NLP"],
                    ["Hospital or clinic administrator", "Healthcare data analyst", "Power BI, hypothesis testing, healthcare elective"],
                    ["New graduate", "Entry-level data analyst", "Python basics, SQL, two complete portfolio pieces"],
                ],
            },
            { k: "h3", t: "The Nine Months, Roughly" },
            { k: "p", r: ["Month bands below track the module sequence. Your batch's own calendar, however, takes priority, so use these only for planning."] },
            {
                k: "table",
                caption: "How the nine months usually unfold for a Canadian batch (the published calendar wins)",
                head: ["When", "Modules", "Evidence for your portfolio"],
                rows: [
                    ["First month", "Orientation and Python", "Notebooks that tidy and plot a company dataset"],
                    ["Second and third months", "ML and deep learning basics", "A regression baseline plus a small neural net"],
                    ["Around month four", "GenAI with LLMs", "A question-answering tool over your own PDFs"],
                    ["Fifth month", "Agents", "Cooperating agents that use external tools"],
                    ["Sixth and seventh months", "Statistical modelling and text ML", "A validated forecast and a text-mining notebook"],
                    ["Final two months", "BI tools, databases, big data and capstones", "Power BI views and a capstone in your chosen domain"],
                ],
            },
            { k: "h3", t: "How to Read a Canadian Data Job Post" },
            { k: "p", r: ["Titles vary a lot. One employer's \"data scientist\" is another's \"analyst\", so read the duties first."] },
            {
                k: "ul",
                items: [
                    [k("Pay line:"), " hourly pay often signals a contract, whereas an annual range usually signals a permanent role."],
                    [k("Tool list:"), " SQL and Power BI mean reporting; Python with scikit-learn means modelling; LLM or RAG, in turn, means GenAI work."],
                    [k("Location tag:"), " \"Remote - Canada\" and \"Remote - Americas\" differ, so check where you may legally work."],
                    [k("Must-haves:"), " if you meet the core list, apply anyway, even with one or two extras missing."],
                ],
            },
            { k: "h3", t: "Interview Preparation for Canadian Panels" },
            { k: "p", r: ["Canadian interviews often use behavioural questions alongside a technical round. So prepare stories as well as code."] },
            {
                k: "ol",
                items: [
                    ["First, practise SQL joins, window functions and aggregations under a timer."],
                    ["Then explain one model's trade-offs to someone outside tech, in under two minutes."],
                    ["Next, prepare a story about messy data: what went wrong, what you changed, and the result."],
                    ["Finally, be ready to discuss bias and privacy in a model, because many teams now ask."],
                ],
            },
            { k: "p", r: ["The mock interviews in Learnbay's job assistance let you rehearse each step with feedback first. Also, keep your answers short, since panels often run several questions in an hour."] },
            { k: "h3", t: "Domain Electives Mapped to Canadian Sectors" },
            { k: "p", r: ["Your elective works best when it matches an industry you can actually target. For instance:"] },
            {
                k: "table",
                caption: "Electives against the employers in the Job Bank sample and Job Bank's regional notes (not Learnbay partners)",
                head: ["Elective", "Canadian link", "A project angle"],
                rows: [
                    ["Energy, Oil and Gas", "Alberta openings cluster in Calgary and Edmonton", "Equipment downtime or energy demand forecasting"],
                    ["Manufacturing", "PCL Construction posts a data scientist role in Edmonton", "Cost overrun prediction from project logs"],
                    ["Supply Chain, E-Commerce & Retail", "Shopify hires remote data scientists", "Merchant churn or delivery delay prediction"],
                    ["BFSI", "Ontario's large data workforce", "Credit default scoring with explainable features"],
                    ["Healthcare", "Public health systems in every province", "Clinic wait-time forecasting on open data"],
                ],
            },
            { k: "h3", t: "Project Ideas with a Canadian Angle" },
            { k: "p", r: ["Your capstone can use Canadian open data. Here are directions you could take; however, they are ideas, not past learner work:"] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Wildfire smoke and air quality", body: "Forecast air quality from weather data, so time series models do the work." },
                    { icon: "layers", title: "Housing price dashboard", body: "Track listings and price changes by city, then publish them in Power BI." },
                    { icon: "file", title: "Bilingual review insights", body: "Group English and French product reviews, especially with NLP topic models." },
                    { icon: "cpu", title: "Transit ridership forecast", body: "Predict daily boardings for a city system, using regression and also seasonality." },
                    { icon: "brain", title: "Grain price signals", body: "Model prairie crop prices with weather and, in addition, export features." },
                    { icon: "rocket", title: "Benefits guide assistant", body: "A retrieval chatbot grounded in public federal and provincial benefit guides." },
                ],
            },
            { k: "h3", t: "Atlantic Canada and the Prairies" },
            { k: "p", r: ["Most advice focuses on Toronto and Vancouver. Yet Job Bank rates Nova Scotia, New Brunswick and Saskatchewan moderate for data scientists, the same as BC and Alberta."] },
            { k: "p", r: ["The Job Bank sample also includes a CA$90,000 data role at E6 Asset Management in Moncton. So smaller markets do post data work, though in smaller numbers."] },
            { k: "p", r: ["If you live there, remote roles widen the field further. Still, keep a local option in view, because local teams often value someone who knows the region."] },
            { k: "h3", t: "Paying an INR Fee from Canada" },
            { k: "p", r: ["Your invoice is in Indian rupees, at ₹1,20,000 + GST. To make budgeting easier, the fee section converts that into US and Canadian dollars at the current rate, then adds 7% for currency conversion."] },
            { k: "p", r: ["Because rates move daily, the final charge is set on the day you pay. Also check with your counsellor that your Canadian credit card supports no-cost EMI before you choose a plan."] },
            { k: "h3", t: "Working Remotely for Teams Outside Canada" },
            { k: "p", r: ["Some Canadians work for US or global teams from home. That widens your options, but it also brings new checks: the hiring entity, the currency of pay and the hours you must overlap."] },
            { k: "p", r: ["So read every remote post for its location tag before you apply. A \"Remote - Americas\" role, for example, is different from one open only in the United States."] },
            { k: "h3", t: "Calgary or Toronto? Weighing Two Markets" },
            { k: "p", r: ["Imagine a learner choosing where to job-hunt. Toronto pays more at the median: Ontario sits at CA$51.37 an hour, while Alberta sits at CA$43.27 (", src("Job Bank wages, Nov 2026", JB_WAGES), ")."] },
            { k: "p", r: ["Yet the outlook points the other way. Alberta is rated moderate, whereas Ontario is rated limited, mainly because Ontario's existing workforce is so large."] },
            {
                k: "table",
                caption: "Two provincial markets side by side (Job Bank wages and 2025-2027 outlook; market data only)",
                head: ["Factor", "Alberta (Calgary, Edmonton)", "Ontario (Toronto, Ottawa)"],
                rows: [
                    ["Median hourly wage", "CA$43.27", "CA$51.37"],
                    ["Top of the range", "CA$71.79", "CA$81.03"],
                    ["Outlook, 2025-2027", "Moderate", "Limited"],
                    ["People employed (approx.)", "4,150", "23,450"],
                    ["Electives that fit", "Energy, Oil and Gas; Manufacturing", "BFSI; Supply Chain, E-Commerce & Retail"],
                ],
            },
            { k: "p", r: ["So there is no single right answer. In practice, a career changer may find a first role faster in Alberta, whereas an experienced analyst may earn more in Ontario."] },
            { k: "h3", t: "Questions Worth Asking a Canadian Recruiter" },
            {
                k: "ol",
                items: [
                    ["Is the role permanent or a contract, and are benefits included in the quoted pay?"],
                    ["Which tools does the team use daily: SQL and Power BI, or Python and cloud platforms?"],
                    ["How many days a week, if any, must I be in the office?"],
                    ["Does the team already use LLMs, and if so, for what kind of work?"],
                ],
            },
            { k: "p", r: ["Asking these early saves time on both sides. Moreover, the answers tell you which modules to show off in the next round."] },
            { k: "h3", t: "Mistakes Canadian Learners Make" },
            {
                k: "ul",
                items: [
                    [k("Comparing hourly and yearly pay directly:"), " convert first, otherwise a contract looks better than it is."],
                    [k("Skipping the language line:"), " some Quebec posts ask for French, so read that line before you apply."],
                    [k("Choosing the weekday batch in Ontario:"), " unless your mornings are truly open, it rarely lasts."],
                    [k("Building only US-style projects:"), " instead, use Canadian data so interviewers see local context."],
                ],
            },
            { k: "h3", t: "Before You Enroll: A Short Checklist" },
            {
                k: "ul",
                items: [
                    [k("Your slot:"), " pencil the batch hours into your calendar for a fortnight, including the clock change, and see if they hold."],
                    [k("Your domain:"), " name the industry you know best, since it decides your elective and capstone."],
                    [k("Your target:"), " save three Canadian job posts you would apply to and note their tools."],
                    [k("Your budget:"), " look at the live USD and CAD figure in the fee section just before paying."],
                ],
            },
            { k: "p", r: ["Ready on all four? Then book a live demo class and see how the mentors teach before you commit."] },
            { k: "h3", t: "Priya's Story" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Priya, 31, is a credit operations analyst in Mississauga. Her weekday mornings belong to her employer, so she enrols in the Friday-Saturday batch and chooses the BFSI elective."] },
            { k: "p", r: ["In month four she ships an assistant that answers questions from product disclosures. By month seven, moreover, she has a default-risk model, and her capstone scores card applications on synthetic data."] },
            { k: "p", r: ["Next, she rehearses that model walkthrough in mock interviews before applying to GTA risk analyst openings."] },
            { k: "h3", t: "Where Canadian Learners Join From" },
            { k: "p", r: ["The batch is online, so your city does not matter. Learners can therefore join from Toronto, Mississauga, Brampton, Ottawa, Montreal, Calgary, Edmonton, Vancouver, Surrey, Winnipeg or Halifax."] },
            { k: "p", r: ["A laptop capable of running Python and a dependable connection are enough. Mentors then help you install every tool during orientation."] },
            { k: "h3", t: "Using the Flexi Pass Across Time Zones" },
            { k: "p", r: ["The 3-year Flexi Pass helps when your time zone fights your schedule. For example, if a project deadline at work wrecks a month of weekday classes, you can rejoin that module in a later batch."] },
            { k: "p", r: ["You can also switch between the weekday and weekend batches later, whenever the other batch has room. That flexibility matters more in Canada than in India, because of the hours."] },
            { k: "h3", t: "Questions Canadian Learners Often Ask" },
            {
                k: "ul",
                items: [
                    [k("Is this a Canadian credential?"), " No. What you receive is IBM's course completion certificate plus a capstone certificate; neither is a Canadian college diploma."],
                    [k("Will Learnbay place me in Canada?"), " Learnbay does not claim placements in Canada; however, a counsellor can tell you which partners recruit for roles open to you."],
                    [k("Can I keep my job?"), " Yes, because the weekend batch runs outside standard Canadian office hours."],
                ],
            },
            { k: "note", r: ["Canadian wages, outlooks and postings on this page come from Job Bank and employer career sites, each dated. They show market conditions only; they are not Learnbay outcomes, and they promise no job."] },
        ],
    },
    genai: {
        h2: "Where Generative AI Fits in the Syllabus",
        body: [
            ["Data teams now pair classic models with LLMs. Therefore you practise prompt design, embeddings, retrieval and fine-tuning, and you learn when a tool like ChatGPT helps and when it misleads."],
            ["Canadian workers are moving the same way. Generative AI use among them nearly doubled, from 17% in September 2024 to 30% in July 2025 (", src("Statistics Canada, Jun 2026", STATCAN), ")."],
            ["Use is highest in technical work: half (49%) of workers in natural and applied science jobs had used it. So the GenAI modules are a core skill, not an extra."],
            [
                "Later modules turn to agents: AutoGen, CrewAI and LangGraph, wired together over MCP. For context, read ",
                link("how agentic AI changes data science careers", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                ".",
            ],
        ],
    },
    tools: { h2: "The Tool Stack You Practise On", lead: "tools Canadian data teams list in job ads, spanning spreadsheets, Python notebooks, Power BI, Spark and LLM frameworks, all deployed on AWS and Azure." },
    placement: {
        h2: "Job Assistance for Learners in Canada",
        lead: [
            "Learnbay's job assistance begins after the course, once you reach 70% in assessments and finish the recommended projects. It then runs for one year and includes:",
        ],
        bullets: ["Resume preparation sessions built around your projects", "Soft skills training for interviews", "Company-specific 1:1 mock interviews", "Profile referrals through partner consultancies and companies"],
        jobsH2: "Data Roles You Can Target from Canada",
        jobsLead: [
            "More than 1,000 Learnbay alumni have moved into data roles, and the live page names Accenture, EY and Salesforce among partners. However, these are Learnbay-wide facts, not Canadian placements; a counsellor confirms which partners recruit for roles open to you. Roles to aim for:",
        ],
        market: [
            { k: "p", r: ["In Canada, demand spreads across construction, IT services, e-commerce and finance. For example, recent Job Bank posts came from Edmonton, Toronto, Mississauga, Victoria, Ottawa, Moncton and Vancouver (", src("Job Bank search, Dec 2026", JB_SEARCH), ")."] },
            {
                k: "ul",
                items: [
                    [k("Western growth:"), " Job Bank rates BC and Alberta moderate, with Alberta's openings mostly in Calgary or Edmonton (", src("Job Bank outlook, Dec 2025", JB_OUTLOOK), ")."],
                    [k("Remote options:"), " Shopify lists data scientist roles as remote in Canada and across the Americas (", src("Shopify careers, Dec 2026", SHOPIFY), ")."],
                    [k("Central Canada:"), " Ontario employs about 23,450 people in the occupation, but Job Bank expects few new openings there."],
                ],
            },
        ],
        salaryH3: "Data Scientist Salary in Canada",
        salaryLead: [
            "Job Bank reports a national median of CA$49.66 an hour for data scientists, with BC and Ontario above that (",
            src("Job Bank wages, Nov 2026", JB_WAGES),
            "). By province, in Canadian dollars:",
        ],
        salaryNote: ["The yearly column multiplies each hourly median by 2,080 hours, so it is an approximation. Sector, seniority and city all shift real offers, and no figure here is a Learnbay result."],
    },
    salary: {
        caption: "Data scientist wages by province, CA$ (Job Bank, NOC 21211, 2024-2025 data, updated Nov 2026; market figures, not Learnbay outcomes)",
        head: ["Area", "Low (hourly)", "Median (hourly)", "High (hourly)", "Median, yearly (approx.)"],
        rows: [
            ["Canada", "CA$31.30", "CA$49.66", "CA$76.92", "CA$103,300"],
            ["British Columbia", "CA$32.00", "CA$51.92", "CA$86.54", "CA$108,000"],
            ["Ontario", "CA$32.69", "CA$51.37", "CA$81.03", "CA$106,800"],
            ["Saskatchewan", "CA$32.69", "CA$48.56", "CA$69.71", "CA$101,000"],
            ["Nova Scotia", "CA$30.00", "CA$47.90", "CA$73.85", "CA$99,600"],
            ["Quebec", "CA$32.69", "CA$46.15", "CA$60.44", "CA$96,000"],
            ["Newfoundland and Labrador", "CA$36.00", "CA$45.87", "CA$66.67", "CA$95,400"],
            ["New Brunswick", "CA$25.28", "CA$44.99", "CA$71.14", "CA$93,600"],
            ["Manitoba", "CA$26.44", "CA$44.95", "CA$60.10", "CA$93,500"],
            ["Alberta", "CA$26.44", "CA$43.27", "CA$71.79", "CA$90,000"],
        ],
    },
    projects: {
        h2: "Data Science Projects for Canadian Learners",
        intro: "You work in a group with an assigned project mentor, using the cloud lab. After that, a capstone in your elective earns its own project certificate.",
        pick: [1, 3],
        demand: {
            h3: "Which Projects Match Canadian Demand?",
            lead: ["We matched each project and module to the employers and regions in this page's sources. The table, in short, shows what each one prepares you for:"],
            caption: "Canadian demand mapped to program projects and modules (employers are public postings, not Learnbay partners)",
            head: ["Sector", "Evidence (read 10 Dec 2026)", "Matching project or module"],
            rows: [
                ["E-commerce and retail", [src("Shopify careers, Dec 2026", SHOPIFY), ": remote product data scientists for Canada and the Americas"], "Amazon Customer Review Analysis; advanced ML for text"],
                ["Construction and energy, Alberta", [src("Job Bank search, Dec 2026", JB_SEARCH), ": PCL Construction data scientist, Edmonton; Alberta openings mostly in Calgary or Edmonton"], "Energy, Oil and Gas elective; time series and regression"],
                ["Data engineering, BC and Ontario", [src("Job Bank search, Dec 2026", JB_SEARCH), ": data engineers at The Semios Group (Vancouver), Project X (Toronto), 49 Solutions (Ottawa)"], "Hadoop and Spark; SQL and MongoDB"],
                ["Tech and pricing services, Ontario", [src("Job Bank search, Dec 2026", JB_SEARCH), ": data scientist posts by Mercor (Toronto) and ApoSys (Mississauga)"], "BMW Used Car Price Optimization; IBM HR Analytics"],
            ],
            source: ["Job Bank listings turn over quickly, so this table shows where the skills apply rather than who is hiring today. Re-check openings in your province before you fix your capstone."],
        },
    },
    centre: {
        h2: "Learning Live Online from Canada",
        body: [
            ["You will not find a Learnbay campus in any Canadian city, and the course does not need one. Teaching, project feedback and interview practice all take place live on screen, at the times shown above."],
            ["Missed a session? You get backup classes in other batches, plus recordings. Your batchmates and mentors also stay a message away on the Learnbay app, and a batch or mentor change is available on request."],
            ["Learnbay's classroom centres are all in India. So for Canadian learners, every part of the program, including counselling, happens online or on a call."],
        ],
    },
    guidesIntro: "Mapping a data career from Toronto, Vancouver or Montreal? Begin with these reads on comparing programs, planning a roadmap and the roles that follow.",
    faq: [
        {
            q: "How much does the data science course cost in Canada?",
            a: "Learnbay bills ₹1,20,000 + 18% GST in rupees. For planning, the fee section shows that amount in USD and CAD using the current exchange rate plus a 7% conversion charge, and the exact figure is set at payment. Also ask whether your Canadian card qualifies for no-cost EMI.",
        },
        {
            q: "When do live classes run in Canadian time?",
            a: "On weekdays, Monday to Thursday, class starts at 9:30 AM Eastern, which is 6:30 AM in Vancouver. On weekends, by contrast, it starts Friday and Saturday at 9:30 PM Eastern and runs to 1:30 AM. During daylight saving time, everything shifts an hour later.",
        },
        {
            q: "Is there a Learnbay classroom in Canada?",
            a: "No. Canadian learners study entirely in live online sessions, so lectures, feedback, interview practice and counselling reach you in any province.",
        },
        {
            q: "Which companies hire data scientists in Canada?",
            a: "On 10 December 2026, Job Bank listed data posts from PCL Construction in Edmonton, Mercor in Toronto, ApoSys Technologies in Mississauga and The Semios Group in Vancouver, among others. Shopify also lists remote data scientist roles. These are public postings, though, not Learnbay placements.",
        },
        {
            q: "How much do data scientists earn in Canada?",
            a: "Job Bank reports a median of CA$49.66 an hour for data scientists in Canada, about CA$103,300 a year at full-time hours, using 2024-2025 data. BC and Ontario medians are higher, whereas Alberta's is lower.",
        },
        {
            q: "Which certificates do Canadian learners earn?",
            a: "Two: IBM's course completion certificate and a capstone project certificate. Neither is a Canadian college or university credential, so pair them with a portfolio of finished projects.",
        },
        {
            q: "Does Learnbay offer job placement in Canada?",
            a: "Learnbay does not claim placements in Canada. Instead, its job assistance covers resume work, soft skills, mock interviews and partner referrals during the year after you finish. A counsellor then confirms which partners recruit for roles open to you.",
        },
        {
            q: "Which provinces have the best outlook for data scientists?",
            a: "For 2025-2027, Job Bank rates the outlook moderate in BC, Alberta, Saskatchewan, Nova Scotia and New Brunswick, but limited in Ontario and Quebec. In Alberta, most openings are in Calgary or Edmonton. WorkBC also forecasts 1,150 openings in BC from 2025 to 2035. So Ontario learners should lean harder on a strong portfolio.",
        },
    ],
    faqLabel: "Data Science Course in Canada",
    faqSub: "Questions from Canadian learners: fees in CAD, class times, employers and pay",
    courseDescription: "Live online data science training for learners in Canada: 9 months on Python, statistics, ML, GenAI and agents, dashboards, databases and Spark, with 8 to 15 real-time projects, IBM and capstone certificates, and job assistance.",
    closing: {
        title: "Measure your skill gap before choosing a batch.",
        body: "A 10-minute online test shows where you stand against Canadian data roles. Prefer to talk it through? Then schedule a counsellor call at an hour that works in your province.",
        related: ["Still comparing options? Read ", link("how to choose a data science program", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), ", or see the ", link("data science course in India", DS_HUB), " page."],
    },
    areasLede: "Learners join the live online classes from every Canadian province.",
    sources: [
        `${JB_WAGES} | NOC 21211 wages, CA$/hour low/median/high: Canada 31.30/49.66/76.92; ON 32.69/51.37/81.03; BC 32.00/51.92/86.54; QC 32.69/46.15/60.44; AB 26.44/43.27/71.79; NS 30.00/47.90/73.85; SK 32.69/48.56/69.71; MB 26.44/44.95/60.10; NB 25.28/44.99/71.14; NL 36.00/45.87/66.67; updated 18 Nov 2026, reference 2024-2025 | 10 Dec 2026`,
        `${JB_OUTLOOK} | data scientists 2025-2027 outlook: Moderate NS, NB, SK, AB, BC; Limited QC, ON; ON ~23,450 employed; QC ~8,300; AB ~4,150, most openings in Calgary or Edmonton; BC duties changing with digital innovation | 10 Dec 2026`,
        `www.jobbank.gc.ca/jobsearch/jobsearch?searchstring=data+scientist&sort=M | 29 results for "data scientist"; employers and pay as listed in the local table | 10 Dec 2026`,
        `www.shopify.com/careers/disciplines/data | Staff Product Data Scientists (Remote - Americas), Senior Data Scientist - External Insights (Remote - Canada), data science managers, staff data engineers on petabyte pipelines | 10 Dec 2026`,
        `${WORKBC} | WorkBC data scientists (NOC 21211): forecasted job openings 2025-2035: 1,150 (B.C. Labour Market Outlook); Mainland/Southwest 1,050; "demand for workers is high" | 10 Dec 2026`,
        `${STATCAN} | Statistics Canada, The Daily, 17 Jun 2026: generative AI use among Canadian workers 17% (Sep 2024) to 30% (Jul 2025); 49% in natural and applied science occupations | 10 Dec 2026`,
        `${QUEBEC} | Gouvernement du Québec, Data Scientists (21211), updated 19 Jun 2026: hourly wage min $31.73, median $45.45, max $63.46, averaged 2023-2025 | 10 Dec 2026`,
    ],
};
export const applyCountry = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
