import { DS_COURSE, DS_HUB } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Dhaka: the LIVE URL /datascience/bangladesh/data-science-course-training-in-dhaka, moved onto
 * the course-city kit as a country page (client, 10 Dec 2026). Live online only, taught from India in IST; the page
 * states the batch times in Bangladesh time (UTC+6), makes no classroom, institute or lab claim in Dhaka and shows the
 * INR fee with a USD / BDT conversion tab (client rule, 4 Dec 2026). Sells the Data Science and GenAI Program
 * (course-ds.ts); partner IBM only. The national picture is on the Bangladesh page (country-ds-bangladesh.ts); this page
 * stays inside the capital: Motijheel's banks, Gulshan and Banani's multinationals, export software firms, telecom and
 * mobile money at Dhaka scale, and what traffic and the metro mean for a study week. Its title and H1 never carry
 * "data science course in Bangladesh" (that page's keyword).
 *
 * Live claims (data/datascience__bangladesh__data-science-course-training-in-dhaka.json, read 10 Dec 2026)
 * CARRIED
 * - 1:1 doubt sessions, job-ready with interview support, "designed for professionals": modes, why, who.
 * - Two IBM certificates (course and project): kit certificate list (IBM course completion, capstone project certificate).
 * - Six domain electives (BFSI, HR, Marketing, Manufacturing, Healthcare, Supply Chain); 6+ months of work experience:
 *   kept by the kit; fit list.
 * - Career Service PRO at 70% in tasks and projects; 1:1 mock interviews (six); LinkedIn revision; resume optimisation;
 *   350+ hiring partners: placement bullets.
 * - "12+ real-time projects" in BFSI, HR, marketing, healthcare, supply chain and manufacturing: inside the program's
 *   8 to 15 live industry projects (why intro, why cards); capstone projects.
 * - Python, SQL, Tableau, Power BI, big data and Hadoop, GenAI tools, deep learning, NLP, Azure and AWS deployment:
 *   tools, syllabus, genai.
 * - Networking with industry experts and mentorship: why cards, modes.
 * - 1000+ alumni working right after the course; 300+ project leads after the Managers program: placement, whoMore.
 * - Fee ₹1,20,000 + 18% GST, scholarship up to 25%, one-time payment (live fee block): kit fee block, FAQ.
 * LEFT OUT
 * - "Best" and "institute in Dhaka" phrasing that implies a local institute: Learnbay has no centre in Dhaka.
 * - "Unlimited job calls across the MNCs in Dhaka and overseas", "unlimited job and placement offers", "extensive
 *   recognition from top-tier MNCs in Dhaka", "job offers with hikes across Dhaka": not verifiable; no placement in
 *   Dhaka is claimed. FLAG
 * - "Constant job and placement services for three years" vs the FAQ's 1 year: conflicting; left out. FLAG
 * - "24/7 career experts", "dedicated placement cell": not restated.
 * - Woolf master's degree notes ("60+ countries-approved degree"): another program, not this page's.
 * - "R" in the languages list: not in the program's current modules.
 * - Interest-free loan with Indian documents and credit-card EMI (live FAQ): the live fee block lists one-time payment
 *   (country.oneTime). FLAG whether EMI is open to Bangladeshi cards.
 * - Full project briefs: one (Amazon Customer Review Analysis) shows in full; the other three stay listed by title and
 *   domain, because the long briefs repeat on every DS page (uniqueness rule).
 *
 * Sources read 10 Dec 2026 are in COPY.sources. Salary figures are market data, never Learnbay outcomes.
 */
// Wikipedia, Motijheel (read 10 Dec 2026): Dhaka's main business district, nicknamed "bankpara"; Bangladesh Bank, Sonali,
// Janata, Agrani and Pubali banks; head offices of Dutch Bangla Bank, Eastern Bank and IFIC Bank; served by the metro
const MOTIJHEEL = "https://en.wikipedia.org/wiki/Motijheel";
// Wikipedia, Gulshan Thana: most foreign embassies; local HQs of Standard Chartered, P&G, GSK, Reckitt Benckiser,
// Siemens, Coca-Cola, PepsiCo, Microsoft, Ericsson; Banglalink based there; Banani once part of Gulshan Thana
const GULSHAN = "https://en.wikipedia.org/wiki/Gulshan_Thana";
// Wikipedia, Economy of Dhaka: Dhaka Stock Exchange and Bangladesh Bank HQs; BEXIMCO, Bashundhara Group, PRAN-RFL HQs;
// regional HQs of HSBC, Nestle, GSK, British American Tobacco; metro population 36.6 mn (2025)
const ECON = "https://en.wikipedia.org/wiki/Economy_of_Dhaka";
// Wikipedia, MRT Line 6: Uttara North to Motijheel, 20.1 km operational, 16 stations open (Mirpur 11, Mirpur 10,
// Agargaon, Karwan Bazar, Shahbag, Motijheel among them); about 400,000 passengers a day (14 Feb 2025)
const MRT = "https://en.wikipedia.org/wiki/MRT_Line_6";
// bdnews24, 19 Jul 2017 (World Bank analysis): Dhaka traffic speed fell from 21 km/h to 7 km/h in ten years; about
// 3.2 million working hours lost a day
const TRAFFIC = "https://bdnews24.com/bangladesh/dhaka-traffic-three-times-slower-in-a-decade-world-bank";
// The Daily Star, 18 Feb 2026: IT exports Jul-Nov FY26 $269.84 mn, up 13.54%; Cefalo, a Dhaka-based software firm with
// about 300 employees, says AI raises demand for new kinds of software
const DS_IT = "https://www.thedailystar.net/business/economy/news/it-exports-14-jul-nov-ai-driven-demand-4108691";
// Digibanglatech, 27 Jan 2026: BASIS IT Exporters Night 2026 in Dhaka marks 10,000 IT exporters; 2,700+ members
const BASIS = "https://digibanglatech.news/165494";
// The Business Standard, 13 May 2026: bKash Q1 2026, over 80 mn customers, 3.5 lakh agents, net revenue Tk 1,802 crore;
// BRAC Bank 51%, Alipay Singapore 14.87%, IFC 10.36%
const BKASH = "https://www.tbsnews.net/economy/stocks/bkash-reports-tk184cr-profit-jan-mar-1438551";
// Grameenphone Q3 2026 release (26 Oct 2026): 86.8 mn subscribers
const GP = "https://www.inderes.fi/releases/grameenphone-results-for-the-third-quarter-2026";
// Levels.fyi, updated 10 Dec 2026: software engineer, Bangladesh, median BDT 1.17M (59 salaries); top paying companies
// Optimizely BDT 1,735,026, Cefalo BDT 1,632,632, Enosis Solutions BDT 824,372, Samsung BDT 790,704; data scientist
// median BDT 989K (12 salaries)
const LV_SWE = "https://www.levels.fyi/t/software-engineer/locations/bangladesh";
const LV_DS = "https://www.levels.fyi/t/data-scientist/locations/bangladesh";
// The Daily Star, 26 Jan 2026: draft National AI Policy 2026-2030, Bangla LLM, compute at the National Data Center
const AI_POLICY = "https://www.thedailystar.net/business/economy/news/draft-ai-policy-targets-innovation-better-public-services-4090431";
// Wikipedia, Workweek and weekend: Bangladesh works Sunday to Thursday
const WEEKEND = "https://en.wikipedia.org/wiki/Workweek_and_weekend";
const BANGLADESH = "/datascience/bangladesh/data-science-course-training-in-bangladesh";
const MANAGERS = "/datascience/data-science-ai-for-managers";
export const DS_DHAKA_COUNTRY = {
    course: "ds",
    place: "bangladesh",
    slug: "data-science-course-training-in-dhaka",
    city: "Dhaka",
    key: "dhaka",
    locality: "Dhaka",
    region: "Dhaka Division",
    centre: null,
    title: "Data Science Course in Dhaka: Live Online, IBM - Learnbay",
    description: "Data science course in Dhaka, live online from 8:30 PM: 9 months of Python, SQL, ML and GenAI, an IBM certificate and no commute. INR fee, BDT estimate.",
    ogDescription: "Study data science from Gulshan, Uttara or Mirpur without crossing Dhaka's traffic: live evening classes in Bangladesh time, banking and telecom projects, an IBM certificate and Career Service PRO.",
    keywords: ["data science course in Dhaka", "data science courses in Dhaka", "data science training in Dhaka", "data science institute in Dhaka", "data science course fees in Dhaka"],
    updated: "2026-12-10",
    h1: "Data Science Course in Dhaka",
    h1Span: "Live Classes After Office Hours, No Commute",
    reviewShuffle: 137,
    country: {
        name: "Bangladesh",
        currencies: ["USD", "BDT"],
        oneTime: 1,
        collab: ["ibm"],
        zone: {
            label: "Dhaka time",
            weekday: "8:30 - 11:00 PM Dhaka time",
            weekend: "8:30 AM - 12:30 PM Dhaka time",
            note: "Dhaka keeps UTC+6 all year. Offices work Sunday to Thursday, so a Saturday class lands on your day off while a Sunday class meets on a working morning.",
        },
    },
};
const C = DS_DHAKA_COUNTRY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Live Online for Dhaka",
        lede: [
            "Our ",
            k("data science course in Dhaka"),
            " goes live at 8:30 PM, after the traffic has done its worst. So you learn from home in Uttara, Mirpur or Dhanmondi: Python, SQL, machine learning and GenAI, with a mentor reviewing every project.",
        ],
    },
    answer: "Learnbay's data science course in Dhaka is the Data Science and GenAI Program: 9 months of live online classes, Monday to Thursday from 8:30 PM Dhaka time. You pay ₹1,20,000 + GST in INR, and the fee section converts it to BDT. Then, on finishing, you hold IBM and capstone certificates plus access to Career Service PRO.",
    about: {
        h2: "Data Science Course in Dhaka: The Short Version",
        intro: [
            "No Learnbay institute operates in Dhaka; instead, mentors teach the whole program live online. That suits a city where a short drive can eat an hour. After nine months, you should own three things:",
        ],
        outcomes: [
            { icon: "file", title: "A credit-risk notebook", body: "Loan or wallet data modelled and explained the way a bank panel expects." },
            { icon: "layers", title: "A Power BI report", body: "Sales or campaign data turned into a page a manager acts on." },
            { icon: "rocket", title: "A document assistant", body: "An LLM app that answers questions from policies or product manuals." },
        ],
        note: [
            k("Why Dhaka, why now:"),
            " a Dhaka software firm says AI is raising demand for new software, while national IT exports rose 13.54% in five months of FY26 (",
            src("The Daily Star, Feb 2026", DS_IT),
            ").",
        ],
        careerH2: "Is Data Science a Good Career in Dhaka?",
        career: [
            [
                "Yes, because Dhaka holds the head offices that own the data. For instance, Motijheel houses Bangladesh Bank and the head offices of banks such as Dutch Bangla Bank and Eastern Bank (",
                src("Wikipedia, read Dec 2026", MOTIJHEEL),
                ").",
            ],
            [
                "Meanwhile, Gulshan hosts local head offices of multinationals such as Standard Chartered, P&G, Siemens and Microsoft (",
                src("Wikipedia, read Dec 2026", GULSHAN),
                "). Each one also runs reporting, forecasting and customer analytics.",
            ],
        ],
        stats: [
            { value: "86.8M", label: "Grameenphone subscribers (Q3 2026)" },
            { value: "36.6M", label: "people in greater Dhaka (2025)" },
            { value: "129%*", label: "mean hike Learnbay alumni report" },
        ],
        statsNote: `Subscriber and population figures are public market data, so they say nothing about Learnbay outcomes. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Batch Options for Dhaka Learners",
        intro: "Both batches share one syllabus and one mentor team. Since Dhaka runs 30 minutes ahead of India, you log in at 8:30 PM on weeknights or 8:30 AM at the weekend.",
        weekday: ["Monday to Thursday, so about 10 live hours a week", "1:1 doubt sessions once class ends", "Every class recorded, so a night stuck on Airport Road costs nothing"],
        weekend: ["Saturday and Sunday, roughly 8 live hours a week", "Saturday is your day off, but Sunday is a working morning", "Good for founders, shift staff and anyone with flexible Sundays"],
        third: ["Lessons, reviews and mock interviews reach you anywhere in Dhaka, so there is no travel", "Ask to switch batch, timing or mentor at any point"],
    },
    join: {
        h2: "Enrolling from Dhaka: Step by Step",
        steps: [
            [k("To start, call or WhatsApp a counsellor:"), " go through the syllabus, the INR fee and the batch that fits your office hours."],
            [k("Next, sit the 10-minute skill test:"), " it shows where you stand before you commit."],
            [k("Then have your profile reviewed:"), " this shapes your plan and any scholarship, up to 25% of the fee."],
            [k("Finally, make a one-time payment:"), " ₹1,20,000 + GST by internet banking or card, once you have checked today's BDT estimate."],
        ],
        hours: "In Dhaka time, the weeknight batch meets 8:30 to 11:00 PM from Monday to Thursday. Meanwhile, the weekend batch meets 8:30 AM to 12:30 PM across Saturday and Sunday. Either way, add a few hours of project work each week.",
    },
    why: {
        h2: "Reasons Dhaka Learners Pick Learnbay for Data Science",
        intro: [
            [
                "Put simply, Dhaka employers hire people who can show work, and this ",
                k("data science training in Dhaka"),
                " is built around that. So you complete 8 to 15 live industry projects and 2 to 3 capstones, each reviewed by a mentor.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "12+ real projects", body: "Across BFSI, HR, marketing, healthcare, supply chain and manufacturing." },
            { icon: "users", title: "Mentors and peers", body: "Batches capped at 25 seats, and group work you can also network through." },
            { icon: "layers", title: "Domain electives", body: "Pick your current employer's sector, so your experience counts." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Busy closing month at the bank? Then rejoin a later live batch." },
            { icon: "briefcase", title: "Career Service PRO", body: "Six 1:1 mock interviews, plus resume rework and LinkedIn revision." },
            { icon: "award", title: "IBM certificates", body: "IBM course completion, and then a capstone project certificate." },
        ],
        whoH3: "Who Joins from Dhaka?",
        who: [
            { icon: "briefcase", title: "Bankers in Motijheel", body: "MIS, credit and operations staff who want to model risk, not just report it." },
            { icon: "chat", title: "Telco and MFS teams", body: "Analysts at operators and wallets who handle millions of daily records." },
            { icon: "cpu", title: "Software engineers", body: "Developers at export firms who also want ML and GenAI in client work." },
        ],
        whoMore: [
            "Already running a team? In that case, look at ",
            link("Data Science and AI for Managers", MANAGERS),
            " instead, a program for leads whose alumni include more than 300 people now in data science lead or manager roles.",
        ],
        fitH3: "Is This Course a Fit for You?",
        fit: {
            yes: ["Basic maths and statistics do not scare you", "Weeknight classes from home suit your routine", "You want a portfolio that Dhaka panels can test", "Six months or more of work history, so placement support applies"],
            no: ["A classroom institute in Dhaka is a must", "Self-paced video is all you want", "Guaranteed job offers are your goal"],
        },
        vsH3: "Learnbay Next to a Typical Data Science Program",
    },
    domain: {
        h2: "Which Domain Fits a Dhaka Career?",
        intro: ["Match the elective to the business you know. Bankers pick BFSI and brand executives pick marketing; likewise, HR officers pick HR. Still torn? Then book a short counsellor call and weigh the electives together."],
    },
    cert: { h2: "Certificates for Dhaka Learners", lead: "You earn two certificates, both issued online and each tied to work you complete:" },
    syllabus: {
        h2: "Data Science Syllabus for 2027",
        intro: "The ten modules move from Python to statistics, machine learning, GenAI and agents, then dashboards, SQL and Spark. Click a module title to see its chapters.",
        bodies: [
            "Orientation with your mentors and tool setup first, then a map of the data roles Dhaka employers advertise.",
            "Python basics to OOP, and then NumPy, Pandas and Matplotlib on bank and retail tables.",
            "Regression, classification and neural networks, then onward to BERT and modern language models.",
            "LLMs in practice: prompting, embeddings, RAG with LangChain, fine-tuning and also image generation.",
            "Agents with AutoGen, CrewAI and LangGraph, wired through MCP and finally deployed on AWS Bedrock.",
            "Statistics and machine learning in depth: tests, EDA, ensembles and, above all, seasonal forecasting.",
            "Natural language processing for support tickets, reviews and especially mixed-script customer messages.",
            "Excel first, then Power BI with DAX and Tableau, for reports a Gulshan head office reads.",
            "SQL joins, window functions and analytics queries, plus MongoDB for app data.",
            "Hadoop and Spark, because telecom and payment volumes soon outgrow one machine.",
        ],
    },
    local: {
        h2: "Learning Data Science in Dhaka: Districts, Employers and Your Week",
        blocks: [
            { k: "p", r: ["Dhaka is where Bangladesh's data decisions are made. Greater Dhaka holds about 36.6 million people, and the central bank, the stock exchange and the largest conglomerates are all headquartered here (", src("Wikipedia, read Dec 2026", ECON), ")."] },
            { k: "p", r: ["So local demand for analysts runs deeper here than anywhere else in the country. Looking at the wider country instead? Then the ", link("Data Science Course in Bangladesh", BANGLADESH), " page covers Chattogram, Sylhet, Rajshahi and Khulna."] },
            { k: "h3", t: "Dhaka's Data Map, District by District" },
            { k: "p", r: ["Different districts hold different kinds of data work. This table is therefore a starting map, built only from public sources:"] },
            {
                k: "table",
                caption: "Where data-heavy employers sit in Dhaka (public sources; not Learnbay hiring partners)",
                head: ["District", "Who is there", "Data work it suggests"],
                rows: [
                    ["Motijheel", "Bangladesh Bank; Sonali, Janata, Agrani and Pubali banks; Dutch Bangla, Eastern and IFIC head offices", "Credit risk, compliance reporting, branch analytics"],
                    ["Gulshan and Banani", "Standard Chartered, P&G, GSK, Reckitt Benckiser, Siemens, Coca-Cola, PepsiCo, Microsoft, Ericsson, Banglalink", "Sales analytics, demand planning, customer insight"],
                    ["Across the city", "BEXIMCO, Bashundhara Group and PRAN-RFL head offices; regional HQs of HSBC, Nestle and BAT", "Group finance, HR analytics, supply chain"],
                ],
            },
            { k: "p", r: ["Sources: ", src("Wikipedia, Motijheel", MOTIJHEEL), "; ", src("Wikipedia, Gulshan Thana", GULSHAN), "; ", src("Wikipedia, Economy of Dhaka", ECON), " (all read 10 Dec 2026). A head office is not a job advert, however, so check each firm's careers page for current openings."] },
            { k: "h3", t: "Motijheel: The Banking Quarter" },
            { k: "p", r: ["Locals call Motijheel \"bankpara\", the neighbourhood of banks. In fact, the central bank and several state banks sit there, along with private head offices (", src("Wikipedia, read Dec 2026", MOTIJHEEL), ")."] },
            { k: "p", r: ["Banks run on data: loan books, deposit trends, branch traffic and compliance returns. So bank staff who learn SQL, classification and clear reporting can move from producing MIS sheets to building the models behind them."] },
            { k: "p", r: ["For that reason, the BFSI elective is the natural pick for Motijheel learners. Your capstone could then score loan default or flag unusual transactions on synthetic data."] },
            { k: "h3", t: "Gulshan and Banani: Multinational Head Offices" },
            { k: "p", r: ["Gulshan holds most of Dhaka's embassies and many multinational offices, from consumer brands to engineering firms (", src("Wikipedia, read Dec 2026", GULSHAN), "). Banani, next door, was once part of the same thana."] },
            { k: "p", r: ["Consumer goods firms need demand forecasts, distributor dashboards and campaign analysis. Engineering and telecom vendors, in contrast, need service and network analytics. In both cases, though, Power BI skill plus one good model goes a long way."] },
            { k: "h3", t: "Embassies, Missions and Development Programs" },
            { k: "p", r: ["Gulshan and the Baridhara diplomatic zone host most of the foreign missions in Bangladesh (", src("Wikipedia, read Dec 2026", GULSHAN), "). Around them sit donor-funded programs, research teams and consultancies."] },
            { k: "p", r: ["Such teams track surveys, field visits and results frameworks. So monitoring and evaluation roles often want clean data handling, sound statistics and plain-English reporting, which the statistics and BI modules cover."] },
            { k: "h3", t: "Conglomerates and Group Head Offices" },
            { k: "p", r: ["Dhaka is also home to large local groups such as BEXIMCO, Bashundhara Group and PRAN-RFL (", src("Wikipedia, read Dec 2026", ECON), "). Each runs many businesses under one roof."] },
            { k: "p", r: ["That spread creates a particular kind of data work. For example, group finance teams consolidate dozens of units, and group HR teams track thousands of staff. As a result, HR analytics and supply chain electives fit these employers well."] },
            { k: "h3", t: "The Stock Exchange and Capital Markets" },
            { k: "p", r: ["The Dhaka Stock Exchange is headquartered in the city as well (", src("Wikipedia, read Dec 2026", ECON), "). Brokerages, asset managers and listed companies therefore produce price, volume and disclosure data every trading day."] },
            { k: "p", r: ["In practice, that means time series, dashboards and text mining of company filings. So the statistics module and the NLP module both serve finance learners who sit near the market."] },
            { k: "h3", t: "Telecom and Mobile Money at Dhaka Scale" },
            { k: "p", r: ["Two numbers show the size of Dhaka-run customer data. First, Grameenphone ended September 2026 with 86.8 million subscribers (", src("Grameenphone, Oct 2026", GP), ")."] },
            { k: "p", r: ["Second, bKash reported over 80 million customers and 3.5 lakh agents in early 2026, with BRAC Bank owning 51% (", src("TBS, May 2026", BKASH), ")."] },
            { k: "p", r: ["Data at this size needs churn models, fraud checks, agent-network planning and big-data tools. That is why the course ends with Hadoop and Spark, not only spreadsheets."] },
            { k: "h3", t: "Software Firms and the Export Desk" },
            { k: "p", r: ["Dhaka is also the base of Bangladesh's software exporters. Notably, BASIS marked 10,000 IT exporters at a Dhaka event in January 2026 (", src("Digibanglatech, Jan 2026", BASIS), ")."] },
            { k: "p", r: ["Cefalo, a Dhaka firm of about 300 staff, told The Daily Star that AI is lifting demand for new software (", src("The Daily Star, Feb 2026", DS_IT), "). Concretely, that means client projects with LLM features, which the GenAI modules teach."] },
            { k: "h3", t: "Wholesale Markets, Shops and Online Sellers" },
            { k: "p", r: ["Not every data job sits in a tower. Dhaka's wholesalers, retail chains and Facebook-first sellers also keep order books, stock sheets and ad accounts."] },
            { k: "p", r: ["Most of that data lives in Excel or chat threads. So a learner who can tidy it, chart margins and forecast stock can add value quickly, even freelancing for family businesses during the course."] },
            { k: "p", r: ["In practice, the Excel, Power BI and forecasting chapters cover exactly this work, and a small-business dataset makes a credible BYOP capstone."] },
            { k: "h3", t: "What Tech and Data Work Pays in Dhaka" },
            { k: "p", r: ["Levels.fyi does not split Bangladesh by city. However, most firms on its Bangladesh list are Dhaka-based, so its company figures make a useful Dhaka benchmark (", src("Levels.fyi, Dec 2026", LV_SWE), ")."] },
            { k: "p", r: ["The salary table further down lists them. Read them as total pay for software engineers at firms that report to Levels.fyi; these skew toward export and multinational employers, so local roles often pay less."] },
            { k: "h3", t: "Traffic, the Metro and Your Study Hours" },
            { k: "p", r: ["Traffic is the main reason an online course works here. A World Bank analysis found speeds fell from 21 km/h to 7 km/h in ten years, costing about 3.2 million working hours daily (", src("bdnews24, Jul 2017", TRAFFIC), ")."] },
            { k: "p", r: ["MRT Line 6 now runs from Uttara North to Motijheel and carries about 400,000 people a day (", src("Wikipedia, read Dec 2026", MRT), "). It helps; still, most homes are a ride away from a station."] },
            { k: "p", r: ["So a classroom across town would cost you an extra hour or more each way. Live online classes remove that, and the 8:30 PM start also gives you time to get home first."] },
            {
                k: "table",
                caption: "Getting home before class: a rough guide by area (metro stations from Wikipedia; times vary daily)",
                head: ["You work near", "Metro option", "A realistic plan"],
                rows: [
                    ["Motijheel", "Motijheel station, Line 6", "Ride north toward Agargaon, Mirpur or Uttara; home well before 8:30 PM"],
                    ["Karwan Bazar", "Karwan Bazar station", "Line 6 north or south; leave by 7:00 PM on busy days"],
                    ["Agargaon", "Agargaon station", "Short hops to Mirpur 10 or Mirpur 11"],
                    ["Gulshan or Banani", "No Line 6 station in the area", "Road travel; on a late day, join the class from your office"],
                    ["Uttara", "Uttara North station", "If you work locally, you have the easiest commute in the city"],
                ],
            },
            { k: "p", r: ["Stuck in traffic anyway? Every class is recorded, so you can catch up that night and then bring doubts to a 1:1 session."] },
            { k: "h3", t: "A Dhaka Week, Planned Around the Commute" },
            {
                k: "ul",
                items: [
                    [k("Sunday to Wednesday:"), " office days; then on Monday to Wednesday nights you join class at 8:30 PM."],
                    [k("Thursday night:"), " the last class of the week, just before your weekend."],
                    [k("Friday:"), " family and prayers first; later, a short recap of the week's recordings."],
                    [k("Saturday:"), " a two- or three-hour project block, especially useful while the roads are quieter."],
                ],
            },
            { k: "p", r: ["The weekend batch works differently. Its Sunday class starts at 8:30 AM, which is a working morning in Bangladesh (", src("Wikipedia, read Dec 2026", WEEKEND), "). So choose it only if your Sundays start late."] },
            { k: "h3", t: "From a Dhaka Job to a Data Role" },
            { k: "p", r: ["Most learners keep their job and build on it. Below are common moves; still, they are typical paths, not promised outcomes."] },
            {
                k: "table",
                caption: "Typical moves for Dhaka professionals (illustrative only)",
                head: ["Your role today", "A first data target", "What the course adds"],
                rows: [
                    ["Bank MIS or credit officer", "Credit risk analyst", "SQL, logistic regression, BFSI elective"],
                    ["Wallet or agent-network operations", "Fraud or operations analyst", "Anomaly detection, Spark, dashboards"],
                    ["FMCG sales or trade marketing", "Sales or marketing analyst", "Power BI, segmentation, marketing elective"],
                    ["HR officer at a large group", "People analytics analyst", "Attrition models, HR elective"],
                    ["Software engineer at an export firm", "ML or GenAI engineer", "Statistics, RAG, agents, deployment"],
                    ["Call-centre team lead", "Customer insight analyst", "NLP on tickets, clustering, reporting"],
                ],
            },
            { k: "p", r: ["Career Service PRO needs 6+ months of work experience. Fresh graduates learn the same syllabus, so they simply build more projects before applying."] },
            { k: "h3", t: "How to Read a Dhaka Data Job Post" },
            { k: "p", r: ["Job titles in Dhaka can mislead. For example, an \"MIS executive\" may do analytics, while a \"data scientist\" may mostly build reports. So read the duties instead."] },
            {
                k: "ul",
                items: [
                    [k("Banking terms:"), " NPL, provisioning or Basel point to risk work, so build your BFSI capstone around them."],
                    [k("Telco and MFS terms:"), " ARPU, churn, KYC or agent float point to customer and fraud analytics."],
                    [k("Tool lines:"), " Oracle, SQL Server or Power BI mean reporting first, whereas Python and Spark mean modelling."],
                    [k("English and client calls:"), " common in export firms, so also practise presenting your projects aloud."],
                ],
            },
            { k: "h3", t: "Interview Preparation for Dhaka Panels" },
            { k: "p", r: ["Banks tend to test SQL and risk reasoning. Telcos and wallets, however, probe scale and fraud logic. Export software firms test code and how you would explain a model to a foreign client."] },
            {
                k: "ol",
                items: [
                    ["Solve three SQL problems on paper: a join, a group-by and finally a window function."],
                    ["Explain a default model to a branch manager without using the word \"algorithm\"."],
                    ["Walk through a project where the data was wrong, and then how you found out."],
                    ["Answer how you would keep customer data private, because banks and wallets always ask."],
                ],
            },
            { k: "p", r: ["Next, rehearse each answer in your six 1:1 mock interviews, and adjust after the feedback."] },
            { k: "h3", t: "Project Ideas from Dhaka's Own Industries" },
            { k: "p", r: ["These are directions for your capstone or BYOP, using public or synthetic data. They are suggestions, though, not past learner work:"] },
            {
                k: "cards",
                items: [
                    { icon: "file", title: "Loan default scorecard", body: "A logistic model with features a credit committee can follow." },
                    { icon: "zap", title: "Wallet anomaly alerts", body: "Flag odd transfers by agent, time and amount." },
                    { icon: "users", title: "Prepaid churn model", body: "Spot users likely to switch operator from usage patterns." },
                    { icon: "layers", title: "Distributor sales board", body: "A Power BI view of FMCG sales by area and outlet." },
                    { icon: "brain", title: "Support ticket router", body: "NLP that sorts mixed Bangla and English messages by topic." },
                    { icon: "rocket", title: "Policy Q&A assistant", body: "A RAG bot over a bank's public product terms." },
                ],
            },
            { k: "h3", t: "Where GenAI Meets Dhaka's Plans" },
            { k: "p", r: ["The government's draft National AI Policy proposes a Bangla-language LLM and shared GPU capacity at the National Data Center (", src("The Daily Star, Jan 2026", AI_POLICY), ")."] },
            { k: "p", r: ["It is still a draft. Even so, it signals that Bangla text, documents and public-service chatbots will need builders, which is exactly where the NLP and GenAI modules point."] },
            { k: "h3", t: "Nusrat's Path" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Nusrat, 29, works in credit operations at a Motijheel bank and lives in Mirpur. So she rides Line 6 home, joins the weekday batch at 8:30 PM and chooses the BFSI elective."] },
            { k: "p", r: ["Around month four, she builds a bot that reads loan policy PDFs and answers staff questions. Later, by month seven, a default model follows, and her capstone forecasts branch cash demand on synthetic data."] },
            { k: "p", r: ["Finally, she practises explaining the default model in mock interviews before applying for risk analyst roles at banks and wallets."] },
            { k: "h3", t: "Studying at Home in a Busy City" },
            { k: "p", r: ["Dhaka homes are often shared and noisy, so set up early. Use headphones with a microphone, keep one fixed study corner, and also tell family your class hours."] },
            { k: "p", r: ["Plan for power cuts too. A charged laptop, a UPS for the router or mobile data as backup will therefore save a class or two over nine months."] },
            { k: "h3", t: "Uttara and Mirpur: Learning from the Northern Suburbs" },
            { k: "p", r: ["Many Dhaka learners live north of the centre. Line 6 links Uttara North, Mirpur 11, Mirpur 10 and Agargaon to Karwan Bazar and Motijheel (", src("Wikipedia, read Dec 2026", MRT), ")."] },
            { k: "p", r: ["That changes the evening maths. A Motijheel banker living in Mirpur can often reach home by train before class, whereas the road trip may run past 8:30 PM. So test your route for a week first."] },
            { k: "p", r: ["Meanwhile, learners in Gulshan, Banani or Bashundhara rely on roads, so the recordings matter more for them on late office days."] },
            { k: "h3", t: "Before You Enroll: Four Checks" },
            {
                k: "ul",
                items: [
                    [k("Your evenings:"), " can you be home and online by 8:30 PM four nights a week?"],
                    [k("Your sector:"), " pick the elective that matches your bank, brand or software firm."],
                    [k("Your targets:"), " save three Dhaka job posts, then mark the skills they ask for."],
                    [k("Your fee plan:"), " note the INR fee and today's BDT estimate, because the rate moves daily."],
                ],
            },
            { k: "p", r: ["All four ticked? Then reserve a demo and watch a live class first. If not, take the skill test or speak to a counsellor instead."] },
            { k: "note", r: ["Every market figure above comes from a named public source. Therefore it describes Dhaka's market, not Learnbay results, and it does not promise a job."] },
        ],
    },
    genai: {
        h2: "GenAI Skills Dhaka Employers Now Expect",
        body: [
            ["Dhaka's data teams now build with LLMs as well as classic models. So you learn prompting, embeddings, LangChain and LlamaIndex retrieval, and fine-tuning. You also learn to use tools such as ChatGPT ethically with client and customer data."],
            [
                "After that come agents built with AutoGen, CrewAI and LangGraph. For the career angle, read ",
                link("how agentic AI changes data science careers", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools and Tech Stack", lead: "tools, from Excel, Python and SQL through Tableau, Power BI, Hadoop and Spark to GenAI frameworks, with deployment on Azure and AWS." },
    placement: {
        h2: "Career Support for Dhaka Learners",
        lead: [
            "Learnbay counts 1,000+ alumni who found work straight after the program. Score 70% or more across tasks and projects, and Career Service PRO then gives you:",
        ],
        bullets: ["Six 1:1 mock interviews, each shaped around a target role", "Resume optimisation built on your projects", "LinkedIn profile revision with written feedback", "Referrals via 350+ hiring partners; first, though, a counsellor checks which hire for roles open to Dhaka learners"],
        jobsH2: "Which Data Science Jobs Suit Dhaka Learners?",
        jobsLead: ["After graduating, you can apply for titles like these:"],
        market: [
            { k: "p", r: ["Learnbay does not claim placements in Dhaka. However, the city's employers are easy to name, so aim your projects at them and also at remote roles abroad."] },
            {
                k: "ul",
                items: [
                    [k("Banks:"), " Bangladesh Bank, state banks and private head offices in Motijheel (", src("Wikipedia, read Dec 2026", MOTIJHEEL), ")."],
                    [k("Multinationals:"), " Standard Chartered, P&G, Siemens, Microsoft and others in Gulshan (", src("Wikipedia, read Dec 2026", GULSHAN), ")."],
                    [k("Software:"), " for example, Optimizely, Cefalo, Enosis Solutions and Samsung report Bangladesh pay on Levels.fyi (", src("Levels.fyi, Dec 2026", LV_SWE), ")."],
                ],
            },
        ],
        salaryH3: "Data Scientist and Tech Salaries in Dhaka",
        salaryLead: [
            "No Dhaka-only figure exists, so the nearest guide is Levels.fyi's national data scientist median: BDT 989,000 a year, from a small sample (",
            src("Levels.fyi, Dec 2026", LV_DS),
            "). Company rows below are software engineer medians at firms with Dhaka offices:",
        ],
        salaryNote: ["Monthly figures are the yearly total divided by 12, not base pay. Above all, these are market figures, not Learnbay results; role, experience and employer move them a lot."],
    },
    salary: {
        caption: "Median total pay, Bangladesh (Levels.fyi, updated 10 Dec 2026; market figures, not Learnbay outcomes)",
        head: ["Benchmark", "Median a year", "About a month"],
        rows: [
            ["Data scientist, all employers (12 reports)", "BDT 989,000", "BDT 82,436"],
            ["Software engineer, all employers (59 reports)", "BDT 1,170,000", "BDT 97,180"],
            ["Software engineer, Optimizely", "BDT 1,735,026", "BDT 144,586"],
            ["Software engineer, Cefalo", "BDT 1,632,632", "BDT 136,053"],
            ["Software engineer, Enosis Solutions", "BDT 824,372", "BDT 68,698"],
            ["Software engineer, Samsung", "BDT 790,704", "BDT 65,892"],
        ],
    },
    projects: {
        h2: "Real-Time Data Science Projects for Dhaka",
        intro: "Real-time projects run in groups under a project mentor, across electives Dhaka employers value. Capstones can also follow your own industry, and each earns a project certificate.",
        pick: [2],
        demand: {
            h3: "Projects in Demand in Dhaka",
            lead: ["How does program work line up with Dhaka's employers? Each row pairs a sourced local fact with the project, module or elective that trains for it."],
            caption: "Dhaka employers matched to program projects and electives (employer facts sourced; matches are Learnbay's syllabus)",
            head: ["Dhaka employer group", "Evidence", "Program project or module"],
            rows: [
                ["Motijheel banks", [src("Bangladesh Bank and bank head offices", MOTIJHEEL)], "BFSI elective; classification in Statistics and ML"],
                ["Mobile wallets", [src("bKash 80M+ customers, Q1 2026", BKASH)], "Hadoop and Spark; anomaly detection"],
                ["Consumer brands in Gulshan", [src("P&G, Reckitt, Coca-Cola, PepsiCo offices", GULSHAN)], "Amazon Customer Review Analysis; marketing elective"],
                ["Large group head offices", [src("BEXIMCO, Bashundhara, PRAN-RFL", ECON)], "IBM HR Analytics; HR elective"],
                ["Pricing and retail teams", [src("Multinational and group HQs", ECON)], "BMW Used Car Price Optimization (regression pricing)"],
                ["Export software firms", [src("AI-led demand, Feb 2026", DS_IT)], "Generative AI and Agentic AI modules"],
            ],
            source: ["Employer facts come from the linked public sources, read 10 Dec 2026. They are not Learnbay hiring partners or placements."],
        },
    },
    centre: {
        h2: "Studying Live Online from Dhaka",
        body: [
            ["There is no Learnbay institute in Dhaka. Instead, classes, project feedback and mock interviews run live on screen, so nobody crosses the city for a lesson."],
            ["Miss a session, and the recording waits for you; questions then go to your batch or mentor on the Learnbay app. Switching batch, timing or mentor is also possible on request."],
            ["Learnbay keeps its classroom labs in India. Dhaka learners, meanwhile, follow the full program from home with the identical mentor team and certificates."],
        ],
    },
    guidesIntro: "Weighing a data career in Dhaka's banks, telcos or software firms? These guides cover choosing a course, the skills employers test and also where the field is going.",
    faq: [
        {
            q: "What are the data science course fees in Dhaka?",
            a: "₹1,20,000 + 18% GST, settled in rupees through one payment by internet banking or card. The fee section converts it to USD and BDT at today's rate plus a 7% conversion fee. A profile review may add a scholarship.",
        },
        {
            q: "Is there a Learnbay data science institute in Dhaka?",
            a: "No. Learnbay teaches Dhaka learners live online, so there is no local classroom or institute. Instead, you get live classes, recordings, 1:1 doubt sessions and mock interviews online, with the same mentors and certificates as in India.",
        },
        {
            q: "What time do classes start in Dhaka?",
            a: "The weeknight batch runs 8:30 to 11:00 PM Dhaka time, Monday to Thursday. The weekend batch, by contrast, meets Saturday and Sunday mornings from 8:30. Because Sunday is a working day, most office staff pick weeknights.",
        },
        {
            q: "Which Dhaka employers use data science?",
            a: "Banks in Motijheel, including Bangladesh Bank and private head offices; multinationals in Gulshan such as Standard Chartered and P&G; telecom and mobile money firms such as Grameenphone and bKash; and export software firms. Check their career pages for openings.",
        },
        {
            q: "What does a data scientist earn in Dhaka?",
            a: "There is no Dhaka-only figure. Still, Levels.fyi's Bangladesh median for data scientists is BDT 989,000 a year, and most reporting firms are in Dhaka. Software engineer medians at firms like Optimizely and Cefalo run above BDT 1.6 million.",
        },
        {
            q: "Can I study while working full time in Dhaka?",
            a: "Yes. The weeknight batch starts at 8:30 PM, after most commutes, and every class is recorded. The 3-year Flexi Pass also lets you rejoin a later batch during a heavy month at work.",
        },
        {
            q: "Which part of Dhaka has the most data-heavy employers?",
            a: "It depends on the sector. Motijheel holds Bangladesh Bank and many bank head offices, whereas Gulshan and Banani hold multinational offices such as Standard Chartered, P&G and Siemens. Large groups and software exporters, meanwhile, spread across the city.",
        },
        {
            q: "Do I need to travel anywhere in Dhaka for the course?",
            a: "No. Everything happens online, so you never cross the city for a class, a review or an interview. That matters in Dhaka, where a World Bank analysis found traffic crawls at about 7 km/h.",
        },
    ],
    faqLabel: "Data Science Course in Dhaka",
    faqSub: "Questions from Dhaka learners: fees in INR and BDT, class times, employers and pay",
    courseDescription: "Live online data science training for Dhaka, in evening hours: 9 months on Python, statistics, ML, GenAI and agents, Power BI, SQL and Spark, with 8 to 15 live industry projects in banking, telecom and other electives, IBM and capstone certificates, and Career Service PRO.",
    closing: {
        title: "Wondering if you are ready? A 10-minute test will tell you.",
        body: "This short online test compares your skills with the data roles Dhaka employers advertise. Would you rather talk it over? Then call or WhatsApp a counsellor.",
        related: ["Weighing programs side by side? Start with ", link("how to choose a data science program", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), ", then browse the ", link("data science course in India hub", DS_HUB), "."],
    },
    areasLede: "Learners join the live online classes from every part of Dhaka, from Uttara to Old Dhaka.",
    sources: [
        `${MOTIJHEEL} | Motijheel: main business district ("bankpara"); Bangladesh Bank, Sonali, Janata, Agrani, Pubali; Dutch Bangla, Eastern, IFIC head offices | 10 Dec 2026`,
        `${GULSHAN} | Gulshan: most foreign embassies; local HQs of Standard Chartered, P&G, GSK, Reckitt Benckiser, Siemens, Coca-Cola, PepsiCo, Microsoft, Ericsson; Banglalink; Banani once part of Gulshan Thana | 10 Dec 2026`,
        `${ECON} | Dhaka: DSE and Bangladesh Bank HQs; BEXIMCO, Bashundhara Group, PRAN-RFL HQs; regional HQs of HSBC, Nestle, GSK, BAT; population 36.6 mn (2025) | 10 Dec 2026`,
        `${MRT} | MRT Line 6: Uttara North-Motijheel, 20.1 km operational, 16 stations open; about 400,000 passengers a day (14 Feb 2025) | 10 Dec 2026`,
        `${TRAFFIC} | World Bank analysis: Dhaka traffic speed 21 km/h to 7 km/h in ten years; 3.2 mn working hours lost daily (bdnews24, 19 Jul 2017) | 10 Dec 2026`,
        `${DS_IT} | IT exports Jul-Nov FY26 $269.84 mn, up 13.54%; Cefalo, Dhaka, about 300 staff, on AI-led demand (The Daily Star, 18 Feb 2026) | 10 Dec 2026`,
        `${BASIS} | BASIS IT Exporters Night 2026, Dhaka: 10,000 IT exporters; 2,700+ members (Digibanglatech, 27 Jan 2026) | 10 Dec 2026`,
        `${BKASH} | bKash Q1 2026: 80 mn+ customers, 3.5 lakh agents; BRAC Bank 51% (TBS, 13 May 2026) | 10 Dec 2026`,
        `${GP} | Grameenphone Q3 2026: 86.8 mn subscribers (26 Oct 2026) | 10 Dec 2026`,
        `${LV_SWE} | software engineer, Bangladesh: median BDT 1.17M (59 salaries); Optimizely BDT 1,735,026; Cefalo BDT 1,632,632; Enosis Solutions BDT 824,372; Samsung BDT 790,704 (updated 10 Dec 2026) | 10 Dec 2026`,
        `${LV_DS} | data scientist, Bangladesh: median BDT 989K/yr (BDT 82,436/month), 12 salaries | 10 Dec 2026`,
        `${AI_POLICY} | draft National AI Policy 2026-2030: Bangla LLM, National Data Center compute (The Daily Star, 26 Jan 2026) | 10 Dec 2026`,
        `${WEEKEND} | Bangladesh: Sunday-Thursday work week | 10 Dec 2026`,
    ],
};
export const applyCountry = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
