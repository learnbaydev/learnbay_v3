import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Dubai: the LIVE URL /datascience/dubai/data-science-course-training-in-dubai, moved onto the
 * course-city kit as a country page (client, 10 Dec 2026). Live online only: Learnbay has no centre in the UAE, so the
 * page states the IST batches in UAE time and makes no classroom claim. Sells the Data Science and GenAI Program
 * (course-ds.ts); partner IBM only (client, 10 Dec 2026). Fee: ₹1,20,000 + 18% GST with a USD / AED conversion tab
 * (client rule, 4 Dec 2026). Keyword (plan 1.3, Semrush UAE): "data science course in dubai" (110/mo in the UAE, plus
 * 140 from India).
 *
 * Live claims (data/datascience__dubai__data-science-course-training-in-dubai.json, read 10 Dec 2026)
 * CARRIED
 * - IBM association, IBM course completion certificate, IBM project certificate for the capstone (kit certificates)
 * - 8 to 15 real industry projects and 2 to 3 capstones; group projects with a project mentor (why, projects)
 * - domain electives incl. Energy, Oil and Gas (live list kept by the kit; domain intro)
 * - programming classes for non-technical learners (module 0 / Python from the basics), live interactive classes and
 *   extra doubt sessions, cloud lab practice (why, modes)
 * - resume building, mock interviews, career coaching, referrals through partner companies (placement)
 * - backup class in another batch, batch change, mentor change on request, 3-year Flexi subscription (modes, FAQ)
 * - no-cost EMI on a credit card (the live fee block shows EMI; kit wording: 6, 9 or 12 months), up to 25% scholarship
 * - job assistance eligibility (70% in assessments) and 1 year of job assistance: answered on the DS hub (faqMore)
 * - "a typical data scientist earns around AED 20,000 per month": kept, now sourced and scoped (Levels.fyi entry-level
 *   median total pay AED 240,000 a year, 12 reports, Dec 2026)
 * LEFT OUT (with the reason)
 * - "Best", "global pioneer": no superlatives (brief)
 * - "9-13 months": this program runs 9 months
 * - classroom and hybrid modes, "classroom mode for capstones": there is no Learnbay centre in the UAE
 * - the list of four programs and the ₹1,20,000-1,59,000 range: other programs' facts
 * - "1 to 8 IBM certifications", a separate "Gen AI certification from IBM": the program page lists IBM course
 *   completion and a capstone project certificate. FLAG for the client if extra IBM badges still ship
 * - "Lifetime access to Learnbay LMS": not on the program page. FLAG
 * - "100% job assistance ... complete refund in case of unsuccessful placement": not a term of this program; no course
 *   can guarantee a job. FLAG
 * - "Numerous students landed data science jobs in Dubai firms": no verifiable record; no placement in the UAE is claimed.
 *   FLAG
 * - Aadhaar / PAN interest-free loan: Indian documents, not suited to UAE residents; 15-20% early-bird and group
 *   discounts: time-bound offers not on the program page. FLAG if they still apply abroad
 * - "R", "data structures and algorithms" electives: not in the current module list
 */
const GDP = "https://www.mediaoffice.ae/en/news/2026/july/08-07/dubai-gdp-reaches-aed232-billion-in-q1-2026-recording-2-growth";
const DIFC = "https://mediaoffice.ae/en/news/2026/july/28-07/difc-records-industry-leading-achievements-in-h1-2026";
const FORTUNE = "https://fortune.com/2026/10/28/how-dubai-is-using-data-and-ai-to-build-the-city-of-the-future/";
const LV_DS = "https://www.levels.fyi/t/data-scientist/levels/entry-level/locations/united-arab-emirates";
const LV_DA = "https://www.levels.fyi/t/data-analyst/locations/united-arab-emirates";
const DNATA = "/images/job-posts/talentmate-jobs-uae-dubai-data-scientist-ai-engineer-dnata-travel-management-2606.webp";
const WEEKEND = "https://en.wikipedia.org/wiki/Workweek_and_weekend";
const MANAGERS = "/datascience/data-science-ai-for-managers";
export const DS_DUBAI_CITY = {
    course: "ds",
    place: "dubai",
    slug: "data-science-course-training-in-dubai",
    city: "Dubai",
    key: "dubai",
    locality: "Dubai",
    region: "Dubai",
    centre: null,
    title: "Data Science Course in Dubai - Live Online, IBM - Learnbay",
    description: "Data science course in Dubai, live online at 6:30 PM UAE time: 9 months of Python, ML and GenAI projects and an IBM certificate. INR fee, AED estimate.",
    ogDescription: "Learn data science from Dubai in live evening classes: Python, statistics, machine learning, GenAI and Power BI, industry projects in your domain, and an IBM certificate.",
    keywords: ["data science course in Dubai", "data science courses in Dubai", "data science training in Dubai", "online data science course UAE", "data science course fees in Dubai"],
    updated: "2026-12-10",
    h1: "Data Science Course in Dubai",
    h1Span: "IBM-Certified, Live Online After Work",
    reviewShuffle: 79,
    projectPick: [2, 0],
    country: {
        name: "United Arab Emirates",
        currencies: ["USD", "AED"],
        zone: {
            label: "UAE time",
            weekday: "6:30 - 9:00 PM UAE time",
            weekend: "6:30 - 10:30 AM UAE time",
            note: "UAE time is UTC+4 all year, 1 hour 30 minutes behind IST, with no daylight saving. Weekday classes end at 9:00 PM; weekend classes run on Saturday and Sunday mornings.",
        },
        collab: ["ibm"],
    },
};
const C = DS_DUBAI_CITY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Live Online for the UAE",
        lede: [
            "Our ",
            k("data science course in Dubai"),
            " meets live at 6:30 PM UAE time, after a normal office day. Learn Python, SQL, statistics, machine learning and GenAI, then show it on projects built around your industry.",
        ],
    },
    answer: "Learnbay's data science course in Dubai is the Data Science and GenAI Program: 9 months of live online classes, held at 6:30 PM UAE time on weekdays or on weekend mornings. It covers Python, statistics, machine learning, GenAI and Power BI. The fee is ₹1,20,000 + GST, with an AED estimate shown, and you earn IBM and capstone certificates.",
    about: {
        h2: "Data Science Course in Dubai: The Short Version",
        intro: [
            "Nothing here depends on a classroom in the UAE. Mentors teach live from India, so the evening batch starts as most Dubai offices close. Over nine months, you build three kinds of proof:",
        ],
        outcomes: [
            { icon: "layers", title: "A trade or retail dashboard", body: "Sales and stock data cleaned in SQL and Python, then shown in Power BI." },
            { icon: "brain", title: "A risk or churn model", body: "A classifier you can defend line by line in front of a bank or telco panel." },
            { icon: "rocket", title: "A document Q&A assistant", body: "A RAG app that answers questions from policy or tender documents." },
        ],
        note: [
            k("Why now:"),
            " finance and insurance grew 6.5% in Dubai's first quarter of 2026 and made up 14% of GDP, the largest single source of growth (",
            src("Dubai Media Office, Jul 2026", GDP),
            ").",
        ],
        careerH2: "Does a Data Science Career Make Sense in Dubai?",
        career: [
            [
                "Yes, if you can work with business data in English and code. DIFC alone counted 10,018 active companies by mid-2026, and its AI, FinTech and innovation firms rose 39% in a year to 1,933 (",
                src("Dubai Media Office, Jul 2026", DIFC),
                ").",
            ],
            [
                "The government is a data employer too. Digital Dubai's framework has guided more than 100 AI systems inside government entities, so analysts who understand data quality are in demand (",
                src("Fortune, Oct 2026", FORTUNE),
                ").",
            ],
        ],
        stats: [
            { value: "1,933", label: "AI, FinTech and innovation firms in DIFC (H1 2026)" },
            { value: "14%", label: "of Dubai's GDP from finance and insurance (Q1 2026)" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `The DIFC and GDP figures describe Dubai's economy, not Learnbay results. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Batch Options for Learners in the UAE",
        intro: "Both batches follow one syllabus with one mentor team. Pick the slot that fits your shifts; the 3-year Flexi Pass lets you move to a later batch if work gets heavy.",
        weekday: ["Starts at 6:30 PM UAE time, Monday to Thursday", "Extra doubt sessions after class", "Recordings if a client call runs late"],
        weekend: ["Saturday and Sunday from 6:30 AM UAE time", "Project time in your mentor group", "Suits rotating shifts and travel weeks"],
        third: ["Every class, review and mock interview reaches you in Dubai, Sharjah or Abu Dhabi", "Cloud lab and the Learnbay app for practice and questions"],
    },
    join: {
        h2: "Enrolling from the UAE: Step by Step",
        steps: [
            [k("Book a call:"), " a counsellor explains the syllabus, the batches in UAE time and how the INR fee converts."],
            [k("Take the skill test:"), " ten minutes online shows where your Python, statistics and SQL stand."],
            [k("Profile review:"), " a mentor reads your CV, suggests an elective and checks scholarship eligibility (as much as 25%)."],
            [k("Reserve a seat:"), " choose weekday or weekend, then pay ₹1,20,000 + GST in one go or on no-cost EMI where your card allows."],
        ],
        hours: "Weekday classes run 8:00 to 10:30 PM IST, which is 6:30 to 9:00 PM in Dubai. Weekend classes run 8:00 AM to 12:00 PM IST, or 6:30 to 10:30 AM in Dubai. Budget a few more hours each week for projects.",
    },
    why: {
        h2: "Why Choose Learnbay's Data Science Training in Dubai?",
        intro: [
            [
                "In short, the course is built on reviewed work, not lectures alone. This ",
                k("data science training in Dubai"),
                " includes 8 to 15 live industry projects and 2 to 3 capstones, and a project mentor checks each one.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Projects with review", body: "Industry projects and capstones, each checked by your project mentor." },
            { icon: "layers", title: "Gulf-relevant electives", body: "BFSI, energy, oil and gas, healthcare, supply chain and retail, manufacturing." },
            { icon: "users", title: "Live doubt sessions", body: "Extra sessions to clear doubts with mentors, not a forum queue." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Rejoin later live batches to revise a module before interviews." },
            { icon: "briefcase", title: "Career support", body: "Resume building, 1:1 mock interviews and portfolio feedback." },
            { icon: "award", title: "IBM certification", body: "An IBM course completion certificate plus a capstone project certificate." },
        ],
        whoH3: "Who Joins from Dubai and the Wider UAE?",
        who: [
            { icon: "briefcase", title: "Bank and insurance staff", body: "Operations, risk and MIS teams who want to model data, not just report it." },
            { icon: "cpu", title: "IT and support engineers", body: "Developers, testers and BI staff adding Python modelling to their toolkit." },
            { icon: "brain", title: "Trade and logistics analysts", body: "People in retail, freight or aviation who already live in spreadsheets." },
        ],
        whoMore: [
            "Managing an analytics team? The ",
            link("Data Science and AI for Managers", MANAGERS),
            " program is designed for leads who direct data work rather than write every model themselves.",
        ],
        fitH3: "Will This Course Suit You?",
        fit: {
            yes: ["You can give 8-10 hours a week around work", "School-level maths is fine; the stats module fills the rest", "You want projects to show UAE recruiters", "You prefer live mentors to recorded videos"],
            no: ["You need a classroom in Dubai", "You want a certificate without project work", "You expect a guaranteed job offer"],
        },
        vsH3: "How Learnbay Stacks Up for UAE Learners",
    },
    domain: {
        h2: "Picking an Industry Elective in Dubai",
        intro: [
            "Pick the industry you already understand. A Dubai bank, airline or energy firm values a model built on its own kind of data, and a counsellor helps you choose 1:1 before you enroll. Electives are part of the program at no extra charge.",
        ],
    },
    cert: { h2: "Certificates for UAE Learners", lead: "Two certificates, both tied to finished work rather than attendance alone:" },
    syllabus: {
        h2: "Data Science Syllabus for 2027",
        intro: "Ten modules take a Dubai professional from first Python lines to GenAI agents, dashboards and Spark. Tap a module to read its chapters.",
        bodies: [
            "Orientation in UAE time: meet mentors, set up tools and map data roles open in Dubai and remotely.",
            "Python from zero, then NumPy, Pandas and charts on trade, booking and transaction tables.",
            "How models learn: regression, classification, neural networks and early language models up to BERT.",
            "LLMs at work: prompting, Hugging Face, RAG with LangChain, fine-tuning and Azure OpenAI deployment.",
            "Agents that act: AutoGen, CrewAI and LangGraph workflows, linked through MCP and run on AWS Bedrock.",
            "Probability, sampling, hypothesis tests and EDA, then the core ML models and seasonal forecasting.",
            "Advanced text work: embeddings, transformers and topic models, useful for English and Arabic review data.",
            "Excel analytics, then Power BI with DAX and Tableau dashboards a Dubai manager reads in minutes.",
            "SQL from basics to analytic queries, then MongoDB for flexible, document-style records.",
            "Hadoop and Spark for logs, sensor feeds and transaction histories too large for one laptop.",
        ],
    },
    local: {
        h2: "Dubai's Data Science Scene: Sectors, Timings and Your Plan",
        blocks: [
            { k: "p", r: ["You can retrain for data work without leaving your job in Dubai. The emirate's economy runs on trade, finance and services, and each of these produces the kind of data this course teaches you to use."] },
            { k: "h3", t: "Where Dubai's Economy Creates Data Work" },
            { k: "p", r: ["Start with the GDP mix, because it shows where data roles cluster. Dubai's GDP reached AED 232 billion in the first quarter of 2026, up 2.4% on a year earlier (", src("Dubai Media Office, Jul 2026", GDP), ")."] },
            {
                k: "table",
                caption: "Dubai's GDP by sector, Q1 2026 (Dubai Media Office, Jul 2026; market facts, not Learnbay placements)",
                head: ["Sector", "Share of GDP", "Growth vs Q1 2025", "Typical data work"],
                rows: [
                    ["Wholesale and retail trade", "About 22%", "2.6%", "Demand forecasts, pricing, stock dashboards"],
                    ["Finance and insurance", "14%", "6.5%", "Credit risk, fraud flags, customer churn"],
                    ["Real estate", "11.2%", "3.1%", "Price models, rental yield analysis"],
                    ["Construction", "8.1%", "8.2%", "Cost and schedule analytics"],
                    ["Information and communication", "About 5.2%", "2.7%", "Usage analytics, network data"],
                    ["Human health and social work", "1.5%", "17.5%", "Patient flow, claims analysis"],
                ],
            },
            { k: "p", r: ["So trade and finance together make up more than a third of the economy. That is why SQL, dashboards and classification models show up in so many Dubai job posts."] },
            { k: "p", r: ["Health is small but grew fastest. As a result, healthcare analytics is a sensible elective if you already work at a hospital, clinic or insurer."] },
            { k: "h3", t: "DIFC: A Dense Cluster of Data Employers" },
            { k: "p", r: ["The financial centre deserves its own look. By the end of June 2026, DIFC counted 1,134 regulated financial firms, including 327 banking and capital markets firms and 165 insurers and reinsurers (", src("Dubai Media Office, Jul 2026", DIFC), ")."] },
            { k: "p", r: ["It also hosts 592 wealth and asset managers. In addition, DIFC expects its move to an AI-native financial centre to create 25,000 jobs (", src("Dubai Media Office, Jul 2026", DIFC), "). That is a projection, not a count of open roles."] },
            { k: "p", r: ["For a learner, the message is simple. Finance firms in Dubai need people who can turn transaction and client data into decisions, and the BFSI elective is built for that."] },
            { k: "h3", t: "Government Data: Digital Dubai and the AI Matrix" },
            { k: "p", r: ["Public bodies are also heavy data users. In April 2026, Digital Dubai introduced an AI Integration Matrix Framework, which has guided more than 100 AI systems across government entities (", src("Fortune, Oct 2026", FORTUNE), ")."] },
            { k: "p", r: ["Then, in July 2026, Digital Dubai updated its Dubai Data Manual with standards on data quality, governance and AI readiness (", src("Fortune, Oct 2026", FORTUNE), "). In practice, that means more demand for staff who can clean, document and check data."] },
            { k: "p", r: ["Its Dubai Population Now platform also uses machine learning to estimate how many people are in the emirate. It put residents at 4.58 million at the end of 2025, with a daytime peak of 6.39 million (", src("Fortune, Oct 2026", FORTUNE), ")."] },
            { k: "h3", t: "What a Dubai Data Job Post Asks For" },
            { k: "p", r: ["A real example helps. A Data Scientist / AI Engineer post for dnata Travel Management in Dubai, posted in June 2026, asked for SQL, R and Python, plus LLMs, prompt engineering and RAG (", src("Talentmate, Jun 2026", DNATA), ")."] },
            { k: "p", r: ["The same post listed the Azure AI stack, Git, CI/CD and Docker, and 2 to 4 years in analytics. It also asked candidates to pick the right technique, whether ML, optimisation or LLMs, for each business problem."] },
            {
                k: "table",
                caption: "One Dubai job post mapped to the syllabus (dnata Travel Management, Jun 2026; the post is closed, shown as an example)",
                head: ["What the post asked for", "Where the course covers it"],
                rows: [
                    ["Python, SQL, statistics and ML", "Python for GenAI; Statistics and ML; SQL and MongoDB"],
                    ["LLMs, prompt engineering and RAG", "Generative AI module (LangChain, LlamaIndex, fine-tuning)"],
                    ["Azure OpenAI and AI search", "Generative AI module, LLMOps on Azure OpenAI"],
                    ["Agent-based AI workflows", "Agentic AI module (AutoGen, CrewAI, LangGraph, MCP)"],
                    ["Recommendations for business teams", "Analytics and BI module, project reviews"],
                ],
            },
            { k: "p", r: ["The course does not teach Docker pipelines in depth, so treat that line as a gap to close on the job. Even so, most of the post maps cleanly onto the modules."] },
            { k: "h3", t: "Data Science Pay in the UAE" },
            {
                k: "p",
                r: [
                    "Levels.fyi puts the median total pay for entry-level data scientists in the UAE at AED 240,000 a year, about AED 20,000 a month, from 12 reports (",
                    src("Levels.fyi, Dec 2026", LV_DS),
                    "). That includes bonus and stock where reported.",
                ],
            },
            { k: "p", r: ["Data analysts sit close behind, at a median of AED 238,000 a year from 9 reports (", src("Levels.fyi, Dec 2026", LV_DA), "). Treat both as a rough guide, because a small sample moves easily."] },
            { k: "p", r: ["Pay also differs by employer. The same Levels.fyi page lists Careem, Talabat and G42 among the higher-paying names for data scientists, so tech firms usually sit above the median."] },
            { k: "h3", t: "What UAE Time Means for Your Week" },
            { k: "p", r: ["The weekday batch runs 6:30 to 9:00 PM in Dubai, Monday to Thursday. That leaves time to get home from Business Bay, JLT or Dubai Silicon Oasis before class starts."] },
            { k: "p", r: ["The weekend batch runs 6:30 to 10:30 AM on Saturday and Sunday. Most UAE offices now take a Saturday and Sunday weekend (", src("Wikipedia, read Dec 2026", WEEKEND), "). So the rest of your Saturday stays yours."] },
            {
                k: "ul",
                items: [
                    [k("Monday to Thursday, 6:30 PM:"), " live class from home, after the evening drive or metro ride."],
                    [k("Friday evening:"), " catch up on any recording and post doubts in the Learnbay app."],
                    [k("Saturday:"), " a long project block, then a doubt session whenever a bug holds you up."],
                    [k("Sunday:"), " light revision of the statistics behind next week's module."],
                ],
            },
            { k: "p", r: ["During Ramadan, office hours often shift. If iftar clashes with class, watch the recording that night and use the Flexi Pass if a whole module slips."] },
            { k: "h3", t: "From Your Current Role to a Data Role" },
            { k: "p", r: ["Your past work counts. Most learners in Dubai already handle part of the data chain, so the course fills the gaps instead of starting over. Below, each Gulf job family sits beside a sensible next step:"] },
            {
                k: "table",
                caption: "Gulf job families and a next data step (examples only; outcomes depend on you and the market)",
                head: ["Your job family in the UAE", "Next data step to aim for", "Course parts to lean on"],
                rows: [
                    ["Bank operations or MIS", "Risk or credit analyst", "SQL, statistics, classification, BFSI elective"],
                    ["Retail or e-commerce merchandising", "Demand or pricing analyst", "Time series, Power BI, supply chain elective"],
                    ["Airline, freight or port operations", "Operations analyst", "Python, forecasting, dashboards"],
                    ["Software developer or QA", "ML or data engineer", "Model tuning, Spark, GenAI deployment"],
                    ["Hospital admin or insurance claims", "Healthcare data analyst", "EDA, NLP on notes, healthcare elective"],
                    ["Oil and gas engineering", "Energy data analyst", "Sensor data, anomaly models, energy elective"],
                ],
            },
            { k: "p", r: ["To use placement support, you need the course scores and projects described on the hub page. Fresh graduates still learn the full syllabus, then build a longer portfolio first."] },
            { k: "h3", t: "Nine Months, Seen from a Dubai Desk" },
            { k: "p", r: ["The stages below follow the module order. However, each batch sets its own calendar, so treat the seasons as a loose guide."] },
            {
                k: "table",
                caption: "Program stages with a Dubai example for each (a loose guide; every batch keeps its own calendar)",
                head: ["Stage", "Modules in this stage", "A Dubai-flavoured result"],
                rows: [
                    ["Opening weeks", "Induction, Python for GenAI", "A cleaned table of mall footfall or ticket sales"],
                    ["Early stage", "Foundation for GenAI", "A model that sorts loan files into risk bands"],
                    ["Middle stage", "Generative AI, Agentic AI", "An assistant that reads tender PDFs and drafts answers"],
                    ["Later stage", "Statistics and ML, advanced text", "A Ramadan-aware sales forecast and a bilingual review study"],
                    ["Final stage", "BI, SQL and MongoDB, Hadoop and Spark, capstones", "A Power BI board and a capstone in your elective"],
                ],
            },
            { k: "p", r: ["Also note that projects run beside the modules, not after them. As a result, you finish with several reviewed pieces of work instead of one rushed final project."] },
            { k: "h3", t: "How to Read a Dubai Data Job Advert" },
            { k: "p", r: ["Titles in the UAE vary a lot. \"Data Scientist\", \"AI Engineer\" and \"Analytics Specialist\" can describe similar jobs, so read the duties first."] },
            {
                k: "ul",
                items: [
                    [k("Tools line:"), " Excel and SQL point to reporting; Python and scikit-learn point to modelling; Azure OpenAI or RAG point to GenAI work."],
                    [k("Degree line:"), " many posts ask for an MSc. However, strong projects and domain experience can still get you to interview."],
                    [k("Language line:"), " some roles ask for Arabic as a plus. Check whether it is required or preferred."],
                    [k("Nationality line:"), " roles marked for Emiratisation are reserved for UAE nationals, so focus your effort elsewhere if that does not apply."],
                ],
            },
            { k: "p", r: ["Then collect five adverts you like in one sheet and tick each skill you already have. After a month, the gaps tell you which modules to revise first."] },
            { k: "h3", t: "Interview Preparation for Gulf Employers" },
            { k: "p", r: ["Hiring rounds at Gulf banks, carriers and retail groups usually probe live querying, plain-English model talk and data clean-up stories. So prepare for each:"] },
            {
                k: "ol",
                items: [
                    ["Practise timed queries on a sample bookings table: ranking, running totals and monthly roll-ups."],
                    ["Pitch your best model to an imagined branch manager in ninety seconds, leading with the money it saves."],
                    ["Keep one honest war story ready: the dirty column, the wrong first guess and the fix."],
                    ["Also have a calm answer on personal data, because regulators and clients in the UAE ask about it."],
                ],
            },
            { k: "p", r: ["Career Service Pro's mock rounds then let you run these drills with a reviewer, so the real panel feels familiar."] },
            { k: "h3", t: "Paying the Fee from the UAE" },
            { k: "p", r: ["The program fee is charged in Indian rupees: ₹1,20,000 + 18% GST. The fee section shows today's USD and AED estimate, which uses the day's exchange rate plus a 7% currency conversion fee."] },
            { k: "p", r: ["The dirham is pegged to the US dollar, so the two estimates move together. Still, the rupee rate changes daily, which is why the final amount is set at payment."] },
            { k: "p", r: ["Ask your counsellor whether your UAE card supports no-cost EMI. If it does not, a single payment by card or bank transfer is the simpler route."] },
            { k: "h3", t: "Project Ideas with a Dubai Angle" },
            { k: "p", r: ["Your capstone can follow your elective. The six themes below suit Dubai; build each on open or synthetic data, never on an employer's files:"] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Tourist footfall forecast", body: "Predict weekly visitor numbers for malls or attractions with seasonal models." },
                    { icon: "layers", title: "Rental yield dashboard", body: "Compare areas by rent and price in Power BI, with clear filters." },
                    { icon: "file", title: "Remittance fraud flags", body: "Score unusual transfers with an imbalanced classification model." },
                    { icon: "brain", title: "Bilingual review mining", body: "Group English and Arabic product reviews into topics with NLP." },
                    { icon: "cpu", title: "Fleet fuel analysis", body: "Find drivers or routes with unusual fuel use from trip logs." },
                    { icon: "rocket", title: "Tender document assistant", body: "Retrieval-based Q&A over long public tender files, with cited pages." },
                ],
            },
            { k: "h3", t: "Remote Work and Hybrid Roles" },
            { k: "p", r: ["Many Dubai data teams work hybrid, with some days at home. As a result, clear written updates and tidy notebooks matter almost as much as accurate models."] },
            { k: "p", r: ["The course gives you practice in both. Every project ends in a review, so presenting results and taking feedback become routine long before your first interview."] },
            { k: "h3", t: "Faisal's Year" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Faisal, 29, works in credit operations at a Dubai bank and builds monthly reports in Excel. He joins the weekday batch, so class starts after he gets home from Deira."] },
            { k: "p", r: ["He picks the BFSI elective. By month four he has a small assistant that answers questions from product terms. By month seven he has a default-risk model, and his capstone flags unusual transfers on synthetic data."] },
            { k: "p", r: ["He then uses the mock interviews to practise explaining the risk model, and applies for risk analyst roles in Dubai banks and DIFC firms."] },
            { k: "h3", t: "Learners Across the Emirates" },
            { k: "p", r: ["The batch is not limited to Dubai. Learners in Sharjah, Ajman, Abu Dhabi and Ras Al Khaimah join the same classes, so this page applies to them too."] },
            { k: "p", r: ["The only difference is commute time. If you drive in from Sharjah each day, the weekend batch may leave you fresher than a weekday evening class."] },
            { k: "h3", t: "Before You Enroll: A Short Checklist" },
            {
                k: "ul",
                items: [
                    [k("Your slot:"), " block 6:30 to 9:00 PM in your calendar for two weeks and see if it survives work."],
                    [k("Your domain:"), " name the industry you know best; it decides your elective and capstone."],
                    [k("Your laptop:"), " any recent machine runs Python; heavy jobs go to the cloud lab."],
                    [k("Your target:"), " pick two job titles and read five current Dubai adverts for each."],
                ],
            },
            { k: "p", r: ["Done all four? Then book a demo class and watch one live session in UAE time. It is the fastest way to judge the pace and the mentors before you commit."] },
            { k: "h3", t: "Questions Learners in Dubai Often Ask" },
            {
                k: "ul",
                items: [
                    [k("Is there a Learnbay campus in Dubai?"), " No. Everything is live online, and the nearest Learnbay centres are in India."],
                    [k("Can a commerce or engineering graduate join?"), " Yes. Python is taught from line one, and non-programmers get extra coding classes."],
                    [k("Will Gulf recruiters hire on the IBM badge alone?"), " Seldom. They hire on projects you can explain; the certificate supports that."],
                    [k("Will Learnbay place me in a UAE company?"), " There is no job guarantee. You get placement support; a counsellor confirms which hiring partners recruit for UAE or remote roles."],
                ],
            },
            { k: "h3", t: "Study Habits That Work in a Dubai Flat" },
            { k: "p", r: ["Claim one corner as your study desk and use a headset with a microphone. Shared flats and villas get loud around dinner, so agree a quiet slot with flatmates before the batch starts."] },
            { k: "p", r: ["Then keep a short weekly log in a notebook or a note app. Write down one thing that worked, one bug that beat you, and how you fixed it. Later, that log turns into ready-made interview answers."] },
            { k: "h3", t: "How Dubai Ranks as a Data City" },
            { k: "p", r: ["Outside views point the same way. In August 2026, BCG's Intelligent Cities Index placed Dubai second of 61 cities and first for AI adoption (", src("Fortune, Oct 2026", FORTUNE), ")."] },
            { k: "p", r: ["Also, Dubai's AI initiatives aim to add more than AED 10 billion to GDP within two years, according to the same report. That is a target, not a result. Still, it tells you that public bodies plan to keep buying data skills."] },
            { k: "p", r: ["For you, the practical point is narrower. Because so many services now run on data, even non-tech teams in Dubai expect staff to read a dashboard and question a number."] },
            { k: "h3", t: "New Firms and Startups in DIFC" },
            { k: "p", r: ["Growth is not limited to large banks. In the first half of 2026, DIFC added 2,318 new companies, and its Innovation Hub alone took in 361 new firms (", src("Dubai Media Office, Jul 2026", DIFC), ")."] },
            { k: "p", r: ["Young firms often hire generalists. So a startup may want one person who writes SQL, builds the dashboard and also tests a small model. This program trains exactly that mix."] },
            { k: "p", r: ["However, startups also move fast and expect you to learn on the job. Therefore, a portfolio that shows you can finish work counts for more there than any certificate."] },
            { k: "h3", t: "Reading the UAE Pay Spread" },
            { k: "p", r: ["A median hides a wide range. For data analysts in the UAE, Levels.fyi shows the spread below, from 9 reports (", src("Levels.fyi, Dec 2026", LV_DA), ")."] },
            {
                k: "table",
                caption: "UAE data analyst total pay by percentile (Levels.fyi, read 10 Dec 2026; small sample, market figures only)",
                head: ["Percentile", "Total pay a year", "Roughly a month"],
                rows: [
                    ["25th", "AED 191,992", "AED 16,000"],
                    ["50th (median)", "AED 238,000", "AED 19,834"],
                    ["75th", "AED 252,035", "AED 21,000"],
                    ["90th", "AED 288,039", "AED 24,000"],
                ],
            },
            { k: "p", r: ["Then compare employers. On the entry-level data scientist page, Levels.fyi lists Careem at a median of AED 519,999, Talabat at AED 479,585 and G42 at AED 429,653 (", src("Levels.fyi, Dec 2026", LV_DS), ")."] },
            { k: "p", r: ["But those are the top of the market, with few reports each. So use them as a ceiling for research, not as what a first data job will pay."] },
            { k: "h3", t: "Skills Dubai Posts Add on Top" },
            { k: "p", r: ["Job posts often list tools beyond any one course. For example, the dnata post also named MLflow, Databricks, vector databases and agent workflows as a plus (", src("Talentmate, Jun 2026", DNATA), ")."] },
            {
                k: "ul",
                items: [
                    [k("Vector databases:"), " the RAG projects in the GenAI module already store and search embeddings, so you meet the idea early."],
                    [k("Agent workflows:"), " covered in the Agentic AI module with AutoGen, CrewAI and LangGraph."],
                    [k("MLflow and Databricks:"), " not taught in depth. Instead, add them after the course with the vendors' own tutorials."],
                    [k("Docker and CI/CD:"), " likewise outside the syllabus, but a mentor can point you to a starting project."],
                ],
            },
            { k: "p", r: ["In short, the program covers the core that every post shares. Meanwhile, the extras differ by employer, so learn them once you know which team you are aiming at."] },
            { k: "h3", t: "Practising on Dubai-Style Data" },
            { k: "p", r: ["Each module is easier to remember when the data feels familiar. So, during practice, swap the sample tables for Dubai-style ones built from public or synthetic data:"] },
            {
                k: "ul",
                items: [
                    [k("Python:"), " reshape a year of daily metro or taxi trips by area and hour."],
                    [k("Statistics:"), " test whether weekend footfall at two malls really differs."],
                    [k("Machine learning:"), " predict late deliveries for a quick-commerce order log."],
                    [k("NLP:"), " sort hotel reviews into topics such as staff, pool and breakfast."],
                    [k("Power BI:"), " build a sales board that splits Ramadan weeks from the rest of the year."],
                    [k("Spark:"), " count events in a large log of app sessions."],
                ],
            },
            { k: "p", r: ["Never upload your employer's real records, though. Instead, rebuild a similar table with sample values; the skill transfers just the same."] },
            { k: "h3", t: "Talking to Your Manager About the Course" },
            { k: "p", r: ["Many learners in Dubai keep their job while they study. Therefore, it helps to tell your manager early, especially if you may miss the odd late meeting."] },
            { k: "p", r: ["Also offer something back. For instance, propose a small dashboard or clean-up task for your own team, built on approved data. Once it works, you have a real story for interviews."] },
            { k: "p", r: ["If your company funds training, ask HR for its rules first. Some firms need an invoice or a course outline before they approve a claim."] },
            { k: "h3", t: "Your First Two Weeks" },
            {
                k: "ol",
                items: [
                    ["First, install the tools in the induction session and run one notebook end to end."],
                    ["Next, finish the Python warm-up tasks, even if you have coded before."],
                    ["Then pick a domain elective with your counsellor, so projects start in the right direction."],
                    ["Finally, choose one public Dubai-style dataset to reuse across modules."],
                ],
            },
            { k: "p", r: ["After that, the routine settles: classes, a doubt session when needed, and steady project hours on weekends."] },
            { k: "h3", t: "Working with Arabic and English Text" },
            { k: "p", r: ["Many Dubai datasets mix two languages. For example, customer messages, reviews and form fields often switch between Arabic and English in one line."] },
            { k: "p", r: ["The NLP modules teach the general method: clean the text, turn it into embeddings, then classify or group it. However, Arabic needs extra care with spelling variants, diacritics and right-to-left display."] },
            { k: "p", r: ["So, if your team handles Arabic text, test multilingual embedding models early. Then check a sample of results by hand with a native reader before you trust any chart."] },
            { k: "h3", t: "What a Strong Portfolio Looks Like to a Dubai Panel" },
            { k: "p", r: ["Recruiters skim fast. Therefore, three tidy projects beat ten half-done ones. Each should open with a one-line business question and end with a clear answer."] },
            {
                k: "ul",
                items: [
                    [k("A README that a manager can read:"), " the problem, the data, the result and one chart, all on the first screen."],
                    [k("Clean notebooks:"), " short cells, named steps and no stray error messages."],
                    [k("One deployed piece:"), " for instance, a small app or dashboard link that works without setup."],
                    [k("Honest limits:"), " a short note on what the model gets wrong and why."],
                ],
            },
            { k: "p", r: ["Also, match the projects to the jobs you want. A bank panel cares about risk and fraud, while a retail panel wants demand and pricing work."] },
            { k: "h3", t: "Mistakes Dubai Learners Can Avoid" },
            {
                k: "ul",
                items: [
                    [k("Skipping statistics:"), " interviews test it, even for GenAI roles, so do not rush that module."],
                    [k("Waiting for the perfect project:"), " start small in month one, then improve it later."],
                    [k("Studying alone:"), " instead, use doubt sessions and your project group; that is what they are for."],
                    [k("Applying too late:"), " begin shaping your CV once your first project passes review, not at the very end."],
                    [k("Ignoring the summer:"), " travel season empties offices, so plan any catch-up weeks before you fly."],
                ],
            },
            { k: "h3", t: "Questions to Ask Before You Pay" },
            { k: "p", r: ["A counsellor call should answer the practical points for a UAE learner. Before you reserve a seat, ask these:"] },
            {
                k: "ol",
                items: [
                    ["What is today's AED estimate of the INR fee, and how is the conversion fee charged?"],
                    ["Does my UAE card qualify for no-cost EMI, or should I pay once?"],
                    ["Which batch start best fits my work calendar and any travel?"],
                    ["Which hiring partners, if any, recruit for UAE or remote roles right now?"],
                    ["How do I move batches if a project at work takes over for a month?"],
                ],
            },
            { k: "p", r: ["Write the answers down. Then compare them with this page and the program page, so nothing surprises you later."] },
            { k: "h3", t: "A Short Glossary for Dubai Job Posts" },
            {
                k: "ul",
                items: [
                    [k("Churn:"), " the share of customers who leave, a common target for banks and telcos."],
                    [k("Credit scoring:"), " a model that ranks how likely a borrower is to repay."],
                    [k("Footfall:"), " visitor counts, which malls and attractions track closely."],
                    [k("RAG:"), " retrieval-augmented generation, where an LLM answers from your own documents."],
                    [k("MIS:"), " management information reports, often the starting point for analysts."],
                    [k("Data governance:"), " the rules for who owns data, how good it is and who may use it."],
                ],
            },
            { k: "p", r: ["Once these words feel normal, job posts become much easier to read. In practice, most of them appear in your first four modules."] },
            { k: "note", r: ["Each figure in this section links to the public page it came from. These numbers describe Dubai's economy and pay, so read them as context, never as a Learnbay result or a hiring promise."] },
        ],
    },
    genai: {
        h2: "GenAI in This Program, for Learners in Dubai",
        body: [
            ["Dubai data jobs increasingly mention LLMs, so the program treats GenAI as core. First come prompts and embeddings; then retrieval with LangChain and LlamaIndex, fine-tuning, and an assistant deployed on Azure OpenAI."],
            [
                "After that, you build agents with AutoGen, CrewAI and LangGraph and connect them through MCP. Curious how agents change a data scientist's day? Our guide on ",
                link("agentic AI for data science careers", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                " walks through it.",
            ],
        ],
    },
    tools: { h2: "Tools You Will Use", lead: "tools in daily use across Dubai data teams, from spreadsheets and notebooks to BI boards, big-data engines and LLM frameworks on AWS and Azure." },
    placement: {
        h2: "Placement Support for Learners in the UAE",
        lead: [
            "Score 70% or more across course tasks and exams, and Career Service Pro unlocks. Because it runs online, a learner in Dubai gets the same help:",
        ],
        bullets: ["1:1 mock interviews matched to the roles you target", "Resume building around your projects", "LinkedIn and portfolio feedback", "Referrals through Learnbay's 350+ hiring partners, where roles fit"],
        jobsH2: "Which Data Science Jobs Suit Learners in Dubai?",
        jobsLead: ["Roles that match the program's skills include:"],
        market: [
            { k: "p", r: ["Hiring centres on finance, trade, travel and government. A counsellor can tell you which Learnbay hiring partners recruit for UAE or remote roles; no placement in the UAE is promised."] },
            {
                k: "ul",
                items: [
                    [k("Finance cluster:"), " 1,134 regulated firms in DIFC by June 2026 (", src("Dubai Media Office, Jul 2026", DIFC), ")."],
                    [k("Fast growth:"), " health and social work grew 17.5% in Q1 2026 (", src("Dubai Media Office, Jul 2026", GDP), ")."],
                    [k("Public sector:"), " more than 100 AI systems guided by Digital Dubai's framework (", src("Fortune, Oct 2026", FORTUNE), ")."],
                ],
            },
        ],
        salaryH3: "Data Scientist Salary in Dubai and the UAE",
        salaryLead: [
            "Levels.fyi reports an entry-level median of AED 240,000 a year for data scientists in the UAE, from 12 reports (",
            src("Levels.fyi, Dec 2026", LV_DS),
            "). The table sets out what the two Levels.fyi pages show:",
        ],
        salaryNote: ["These are market figures, not Learnbay outcomes. Seniority, employer, bonus and housing allowances all change the number, and small samples swing easily."],
    },
    salary: {
        caption: "Data pay in the UAE, total compensation (Levels.fyi, read 10 Dec 2026; market figures, not Learnbay outcomes)",
        head: ["Role", "Median a year", "About a month", "Reports"],
        rows: [
            ["Data Scientist, entry level", "AED 240,000", "AED 20,000", "12"],
            ["Data Analyst, all levels", "AED 238,000", "AED 19,834", "9"],
        ],
    },
    projects: {
        h2: "Real-World Data Science Projects for Dubai Learners",
        intro: "You work in a group with a project mentor, and you can aim a capstone at your elective. Each brief ends with a result you can present to a Dubai hiring panel.",
        pick: [2, 0],
        demand: {
            h3: "Projects in Demand in Dubai",
            lead: ["The program's projects and modules line up with the sectors that drive Dubai's economy. Here is how they map:"],
            caption: "Dubai sectors, the public evidence, and the matching program project, module or elective",
            head: ["Sector", "Evidence (source)", "Program match"],
            rows: [
                ["Retail and trade", ["About 22% of Q1 2026 GDP (", src("Dubai Media Office, Jul 2026", GDP), ")"], "Amazon Customer Review Analysis; supply chain, e-commerce and retail elective"],
                ["Banking and insurance", ["1,134 regulated firms in DIFC (", src("Dubai Media Office, Jul 2026", DIFC), ")"], "Statistics and ML module (classification); BFSI elective"],
                ["Healthcare", ["Health and social work up 17.5% (", src("Dubai Media Office, Jul 2026", GDP), ")"], "Samsung Health Monitor App; healthcare elective"],
                ["Travel and aviation", ["dnata post asks for ML, LLMs and RAG (", src("Talentmate, Jun 2026", DNATA), ")"], "Generative AI and Agentic AI modules"],
                ["Government services", ["100+ AI systems under Digital Dubai's framework (", src("Fortune, Oct 2026", FORTUNE), ")"], "Analytics and BI module (Power BI, Tableau)"],
            ],
            source: ["Evidence describes the market, not Learnbay placements. Project titles are the program's own briefs."],
        },
    },
    centre: {
        h2: "Learning Live Online from Dubai",
        body: [
            ["Your classroom is a laptop at home, since Learnbay runs no Dubai campus. Even so, lessons, project reviews and mock interviews are all live, timed for UAE evenings or weekend mornings."],
            ["Did a client call run late? Then watch the recording, or sit the same lesson in another batch's backup class. You can also switch batch or mentor on request."],
            ["Between classes, post questions to your batch and mentors in the Learnbay app. That way, a stuck notebook does not wait a whole week."],
        ],
    },
    guidesIntro: "Planning a data career from the Gulf? Start with these reads on comparing programs, building a roadmap and the roles that follow.",
    faq: [
        {
            q: "What is the data science course fee in Dubai?",
            a: "The program costs ₹1,20,000 + 18% GST and is charged in Indian rupees. The fee section shows today's USD and AED estimate, at the day's exchange rate plus a 7% conversion fee. A profile review can unlock up to 25% scholarship.",
        },
        {
            q: "What time are the classes in Dubai?",
            a: "Choose evenings or weekends. The evening batch meets Monday to Thursday from 6:30 PM until 9:00 PM Dubai time. Alternatively, the weekend batch meets Saturday and Sunday from 6:30 AM until 10:30 AM. Because the UAE skips daylight saving, these times hold all year.",
        },
        {
            q: "Is there a Learnbay classroom or institute in Dubai?",
            a: "No. Learnbay teaches learners in the UAE live online, and there is no campus or lab in Dubai. Projects, doubt sessions and mock interviews all run online.",
        },
        {
            q: "What is a data scientist's salary in Dubai?",
            a: "Levels.fyi puts the UAE entry-level median at AED 240,000 a year in total pay, about AED 20,000 a month, from 12 reports (December 2026). Pay rises with experience and varies a lot by employer.",
        },
        {
            q: "Which sectors in Dubai hire data science talent?",
            a: "Trade, finance and insurance lead Dubai's economy, and DIFC alone had 1,134 regulated financial firms by June 2026. Government bodies, airlines, healthcare and retail groups also use data teams.",
        },
        {
            q: "Can I pay the fee in instalments from the UAE?",
            a: "No-cost EMI runs on a credit card, so ask your counsellor whether your UAE card qualifies. Otherwise, pay once by card or bank transfer at the INR fee.",
        },
        {
            q: "Will I get a job in Dubai after the course?",
            a: "No course can guarantee a job. You get resume help, 1:1 mock interviews and referrals through Learnbay's hiring partners where roles fit; a counsellor confirms which partners recruit for UAE or remote roles.",
        },
        {
            q: "Can I study from Abu Dhabi or Sharjah?",
            a: "Yes. The classes are online, so any emirate works. The timings, mentors, projects and IBM certificate are the same wherever you join from.",
        },
    ],
    faqLabel: "Data Science Course in Dubai",
    faqSub: "Questions from learners in the UAE: fees in AED, class times, local employers and salaries",
    courseDescription: "Live online data science training for learners in Dubai and the UAE: 9 months on Python, statistics, ML, GenAI and agents, BI, databases and Spark, in UAE evening or weekend slots, with 8 to 15 live industry projects, IBM and capstone certificates, and placement support.",
    closing: {
        title: "Working in Dubai and unsure of your level? Take the 10-minute test.",
        body: "A short online test maps your Python, SQL and statistics against Dubai data roles. Would you rather speak to someone first? A counsellor answers by call or WhatsApp in UAE hours.",
        related: ["Still weighing programs? Our guide on ", link("picking a data science program for your goals", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), " can help."],
    },
    areasLede: "Learners join the live online classes from across Dubai and the other emirates.",
    sources: [
        `${GDP} | Dubai GDP AED 232bn in Q1 2026, +2.4%; sector shares and growth (trade ~22%, finance 14% +6.5%, real estate 11.2%, construction 8.1%, ICT ~5.2%, health 1.5% +17.5%) (Dubai Media Office, 8 Jul 2026) | 10 Dec 2026`,
        `${DIFC} | DIFC H1 2026: 10,018 active companies; 1,134 regulated financial firms (327 banking and capital markets, 165 insurance, 592 wealth and asset management); 1,933 AI, FinTech and innovation firms (+39%); AI-native plan: 25,000 jobs projected (28 Jul 2026) | 10 Dec 2026`,
        `${FORTUNE} | Digital Dubai AI Integration Matrix Framework (Apr 2026), 100+ AI systems; Dubai Data Manual update (Jul 2026); Dubai Population Now: 4.58m residents end-2025, daytime peak 6.39m (Fortune, 28 Oct 2026) | 10 Dec 2026`,
        `${LV_DS} | UAE entry-level data scientist median total pay AED 240K/yr (AED 20,000/month), 12 reports; Careem, Talabat, G42 listed among top payers; updated 10 Dec 2026 | 10 Dec 2026`,
        `${LV_DA} | UAE data analyst median total pay AED 238K/yr (AED 19,834/month), 9 reports; updated 10 Dec 2026 | 10 Dec 2026`,
        `${DNATA} | dnata Travel Management, Dubai: Data Scientist AI Engineer, posted 22 Jun 2026 (closed): SQL, R, Python, LLMs, prompt engineering, RAG, Azure OpenAI, Git, CI/CD, Docker, 2-4 years | 10 Dec 2026`,
        `${WEEKEND} | UAE Saturday-Sunday weekend | 10 Dec 2026`,
    ],
};
export const applyCountry = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
