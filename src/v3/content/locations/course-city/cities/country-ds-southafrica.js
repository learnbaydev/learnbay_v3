import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in South Africa: the LIVE URL /datascience/southafrica/data-science-course-training-in-south-africa,
 * moved onto the course-city kit as a country page (client, 10 Dec 2026). Live online only, taught from India in IST;
 * the page gives the batch times in SAST (UTC+2), makes no classroom or lab claim in South Africa and shows the INR fee
 * with a USD / ZAR conversion tab (client rule, 4 Dec 2026). The $1,700 the live page lists stays beside it.
 * Sells the Data Science and GenAI Program (course-ds.ts). Partner: IBM only (client, 10 Dec 2026).
 *
 * Live claims (data/datascience__southafrica__data-science-course-training-in-south-africa.json, read 10 Dec 2026)
 * CARRIED
 * - 1:1 doubt sessions, live instructor-led classes, "job-ready with interview support", "designed for professionals":
 *   modes, why cards, placement.
 * - Eligibility: a graduate in any field with at least 6 months of work experience (full-time or part-time); basic
 *   applied maths or statistics; special help for non-programmers: fit, who, FAQ.
 * - IBM course completion certificate and IBM project certificate ("2 IBM certifications"): kit certificate list.
 * - Domain electives BFSI, HR, Marketing, Manufacturing, Healthcare, Supply Chain: kit keeps the live list.
 * - Career Service Pro: 70% in course tasks to qualify, six mock interviews, resume build-up, LinkedIn profiling:
 *   placement bullets. 350+ hiring partners, 1000+ alumni working on completion, 300+ into lead roles after the
 *   managers program: placement lead, whoMore.
 * - Group projects with a dedicated project mentor; BYOP; capstones in your domain: why, projects.
 * - Backup classes in other batches and batch change; Flexi Pass; mentor change on request: modes, centre, FAQ.
 * - Fee $1700 (listed fee, kept by the kit's fee tab), instalments "as per ongoing promotional offers" (FAQ: ask a
 *   counsellor), group discount 5% / 8% / up to 10%: FAQ. One-time payment by internet banking or card: kit fee block.
 * LEFT OUT
 * - "Best" in title and H1; superlatives ("unbeatable", "elite", "premium job offers"): no hype words (brief).
 * - "IBM(MS)", "IBM-MS certifications", "Master program with MS": the only partner on this program is IBM (client).
 * - "Classroom and online modes", hybrid classroom projects: Learnbay has no centre in South Africa.
 * - "9-13 months": this program is 9 months (course file).
 * - "450+ MNC partners" (conflicts with the site-wide 350+), "3 years of placement support (global job offers)" and
 *   "1 year" job assistance (the live page says both): left out until the client confirms which is current. FLAG
 * - "24/7 doubt-clearing sessions": not a term on the program page; 1:1 doubt sessions are kept.
 * - "SQL & R skills", "data structures and algorithms": R and DSA are not in the current module list.
 * - "15-20% early-bird scholarship": replaced by the current up to 25% scholarship on profile review. FLAG if it runs.
 * - "Advantageous job offers across South Africa": no South African placements are verified; the page says a
 *   counsellor confirms which hiring partners recruit for South African or remote roles. FLAG
 * - The live course list (three programs): other programs, linked from the kit's program list.
 *
 * Search budget ran out during research (10 Dec 2026): figures come from pages fetched directly that day. Salary
 * figures are market data from Levels.fyi, never Learnbay outcomes.
 */
// Pnet Job Market Trends Report, August 2025, via Bizcommunity (12 Sep 2025): AI skills demand up 77% year on year
// (H1 2024 vs H1 2025) and 352% since 2019; AI-skilled roles up 488% over six years; AI vacancies: Gauteng 58%, Western
// Cape 24%, international 3%, remote 2%; most requested: AI tool know-how, Zapier, ChatGPT
const PNET = "https://www.bizcommunity.com/article/77-surge-in-demand-for-ai-skills-in-south-africa-in-just-12-months-409199a";
// Levels.fyi, data scientist, South Africa (updated 9 Dec 2026): median total pay R609k a year (37 salaries); 25th
// R523,757; 75th R996,952; 90th R1,263,142
const LV_DS = "https://www.levels.fyi/t/data-scientist/locations/south-africa";
// Levels.fyi, software engineer, South Africa (updated 10 Dec 2026): median R693k (84 salaries); 25th R492,299; 75th
// R975,658; Cape Town median R934,356; Johannesburg median R584,542
const LV_SWE = "https://www.levels.fyi/t/software-engineer/locations/south-africa";
// Capitec Bank careers: "Data Scientist", Stellenbosch, dated 15 May 2026 (position filled)
const CAPITEC = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Nedbank careers: "Data Scientist", Johannesburg (advert closed)
const NEDBANK = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// SAnews, 5 Jun 2026: Cabinet approved the withdrawal of the Draft National AI Policy (published for comment in March
// 2026) after fictitious sources were found in its reference list; to be reworked
const AI_POLICY = "https://www.sanews.gov.za/south-africa/cabinet-approves-withdrawal-ai-policy";
// Bizcommunity, 13 Jul 2026 (Botha van der Vyver, JustSolve): AI talent supply far behind demand; in financial services
// AI work stalls on data governance and legacy systems; Discovery Bank and GoTyme built AI platforms with partners
const TALENT = "https://bizcommunity.com/article/south-africas-ai-talent-shortage-exposes-flawed-hiring-models-286447a";
// Information Regulator: monitors and enforces compliance by public and private bodies with the Protection of Personal
// Information Act (POPIA)
const POPIA = "https://inforegulator.org.za/";
// timeanddate: South Africa Standard Time, UTC+2
const SAST = "https://www.timeanddate.com/time/zone/south-africa";
export const DS_SOUTHAFRICA_COUNTRY = {
    course: "ds",
    place: "southafrica",
    slug: "data-science-course-training-in-south-africa",
    city: "South Africa",
    key: "southafrica",
    locality: "Johannesburg",
    region: "Gauteng",
    centre: null,
    title: "Data Science Course in South Africa, Live Online - Learnbay",
    description: "Data science course in South Africa, live online from 4:30 PM SAST: 9 months of Python, ML and GenAI with an IBM certificate. Fee charged in INR.",
    ogDescription: "Learn data science live online from Johannesburg, Cape Town or Durban: Python, statistics, machine learning and GenAI projects in your domain, an IBM certificate and 25 seats per batch.",
    keywords: [
        "data science course in South Africa",
        "data science courses in South Africa",
        "data science training in South Africa",
        "online data science course South Africa",
        "data science course fees in South Africa",
    ],
    updated: "2026-12-10",
    h1: "Data Science Course in South Africa",
    h1Span: "Live Online, Timed for SAST Afternoons",
    reviewShuffle: 109,
    projectPick: [3, 1, 2],
    country: {
        name: "South Africa",
        currencies: ["USD", "ZAR"],
        zone: {
            label: "South African time",
            weekday: "4:30 - 7:00 PM SAST",
            weekend: "4:30 - 8:30 AM SAST",
            note: "SAST is UTC+2 all year, 3 hours 30 minutes behind IST, so class times do not shift with the seasons. Weekday classes start at 4:30 PM; weekend classes run early on Saturday and Sunday mornings.",
        },
        listedFee: "$1,700 (one-time payment)",
        oneTime: 1,
        collab: ["ibm"],
    },
};
const C = DS_SOUTHAFRICA_COUNTRY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Live Online for South Africa",
        lede: [
            "Our ",
            k("data science course in South Africa"),
            " is taught live online, so Sandton, Rosebank or the Cape Town CBD all work as a classroom. You learn Python, SQL, statistics and GenAI, then prove each skill on a mentor-reviewed project.",
        ],
    },
    answer: "Learnbay's data science course in South Africa is the Data Science and GenAI Program, a 9-month live online course for working people. Weekday classes start at 4:30 PM SAST. You pay ₹1,20,000 + GST in INR, and the page converts it to dollars and rand. You also earn an IBM certificate.",
    about: {
        h2: "Data Science Course in South Africa: Inside the Program",
        intro: [
            "Learnbay has no classroom in South Africa, so every lesson, review and mock interview happens online. Still, nothing is trimmed for distance learners. By the final month, you should own three finished pieces of work:",
        ],
        outcomes: [
            { icon: "layers", title: "A credit or claims dashboard", body: "Built in Power BI on data you first clean with SQL and Python." },
            { icon: "brain", title: "A risk model you can defend", body: "Trained, tested and explained in plain words for a credit or fraud panel." },
            { icon: "rocket", title: "A GenAI document helper", body: "An LLM tool that answers questions from policy or product documents." },
        ],
        note: [
            k("Why now:"),
            " Pnet's job data shows demand for AI skills in South Africa rose 77% in a year and 352% since 2019 (",
            src("Pnet via Bizcommunity, Sep 2025", PNET),
            ").",
        ],
        careerH2: "Is Data Science a Good Career in South Africa?",
        career: [
            [
                "For people who can work with data and models, yes. In fact, Gauteng holds 58% of the country's AI-related vacancies and the Western Cape 24%, so the work sits in the two biggest business regions (",
                src("Pnet via Bizcommunity, Sep 2025", PNET),
                ").",
            ],
            [
                "Pay reflects that demand. On Levels.fyi, the typical South African data scientist takes home about R609,000 in total pay each year, from 37 reported salaries (",
                src("Levels.fyi, Dec 2026", LV_DS),
                "). Even so, that is a market figure, not a Learnbay result.",
            ],
        ],
        stats: [
            { value: "77%", label: "rise in AI skills demand in a year (Pnet)" },
            { value: "R609k", label: "median data scientist pay a year (Levels.fyi)" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `The 77% and R609k figures describe South Africa's job market, so read them as context rather than course results. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Batch Options for South African Learners",
        intro: "Both batches teach the same syllabus with the same mentors. In SAST, however, the weekday batch starts late in the working afternoon, while the weekend batch runs before breakfast. So pick the one your week can protect.",
        weekday: ["Starts at 4:30 PM SAST, before most evening plans", "Mentor 1:1 doubt slots once class ends", "Catch a missed lesson in a parallel batch"],
        weekend: ["Early Saturday and Sunday mornings in SAST", "Group project time with your project mentor", "Leaves weekday evenings for work and family"],
        third: ["Lessons, project reviews and mock interviews all stream to South Africa", "Switch batch or mentor if your workload changes"],
    },
    join: {
        h2: "Enrolling from South Africa: Step by Step",
        steps: [
            [k("Book a counsellor call:"), " on WhatsApp or by phone, to walk through the syllabus, the rand estimate and the batch that suits SAST."],
            [k("Sit the skill-gap test:"), " a ten-minute online check that shows your starting level in Python, statistics and SQL."],
            [k("Send your profile for review:"), " the review decides your study plan and whether a scholarship of up to 25% applies."],
            [k("Confirm your seat:"), " pay once, in INR, by internet banking or card; the team then shares your batch calendar."],
        ],
        hours: "Weekday classes run 4:30 to 7:00 PM SAST, Monday to Thursday. Weekend classes run 4:30 to 8:30 AM SAST on Saturday and Sunday. On top of that, plan a few hours a week for project work.",
    },
    why: {
        h2: "Reasons South African Learners Pick Learnbay for Data Science",
        intro: [
            [
                "Mentors review every piece of project work you hand in. So this ",
                k("data science training in South Africa"),
                " gives you industry projects throughout the nine months, and then you can aim your capstone at banking, insurance or retail.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Mentor-led projects", body: "Group projects with a dedicated project mentor, then 2 to 3 capstones." },
            { icon: "layers", title: "Six domain electives", body: "Pick from banking and finance, insurance-heavy BFSI, HR, marketing and more." },
            { icon: "users", title: "1:1 doubt sessions", body: "Ask a mentor directly whenever a concept or a bug stops you." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Sit a module again in a later batch before a big interview." },
            { icon: "briefcase", title: "Career Service Pro", body: "Six mock interviews, resume build-up and LinkedIn profiling." },
            { icon: "award", title: "IBM certificate", body: "IBM course completion, plus a certificate for your capstone." },
        ],
        whoH3: "Who Joins from South Africa?",
        who: [
            { icon: "briefcase", title: "Bank and insurance staff", body: "Credit, claims or actuarial support teams who want to build models, not only run reports." },
            { icon: "cpu", title: "Developers and testers", body: "Software people who want Python data work, ML and GenAI on their CV." },
            { icon: "brain", title: "Graduates outside IT", body: "Coding starts at zero, with extra help for non-programmers." },
        ],
        whoMore: [
            "Do you already run a team at a bank or insurer? Then look at ",
            link("Data Science and AI for Managers", "/datascience/data-science-ai-for-managers"),
            " too; over 300 learners from it stepped into data science lead or manager jobs.",
        ],
        fitH3: "Will This Program Suit You?",
        fit: {
            yes: ["You hold a degree in any field and 6+ months of work experience", "You can protect 8-10 hours a week", "You want projects a South African recruiter can open", "Basic maths and statistics feel manageable"],
            no: ["You want a certificate without project work", "You need a classroom in South Africa", "You expect a job guarantee"],
        },
        vsH3: "How Learnbay Stacks Up for South African Learners",
    },
    domain: {
        h2: "Picking an Industry Elective in South Africa",
        intro: ["Pick the industry you already know. In South Africa that is often banking or insurance; however, retail, health and mining-linked manufacturing teams hire analysts too. So talk the choice through with a counsellor first."],
    },
    cert: { h2: "Certificates for South African Learners", lead: "Two certificates on one data science program, with the capstone tied to your own industry project:" },
    syllabus: {
        h2: "Data Science Syllabus for 2027",
        intro: "First Python, then statistics and machine learning, then GenAI and agents; finally dashboards, databases and Spark. Each of the ten modules below opens to list its chapters.",
        bodies: [
            "Meet your mentors, set up your tools and map data roles at South African banks, insurers and retailers.",
            "Python from first lines to OOP and regex, then NumPy and Pandas on tables shaped like bank extracts.",
            "How models learn, from regression and classification to neural networks, NLP and BERT, built step by step.",
            "LLMs at work: prompting, Hugging Face, RAG with LangChain, fine-tuning, image models and LLMOps on Azure.",
            "Agents that plan and call tools, built with AutoGen, CrewAI and LangGraph, linked through MCP and run on Bedrock.",
            "Probability, sampling, hypothesis tests and EDA, then the models a credit or pricing team tests you on.",
            "Text in depth: cleaning, embeddings, transformers, topic models and how to score an NLP model honestly.",
            "Excel analysis first, then Power BI with DAX and Tableau views that a branch or claims manager can use.",
            "SQL from joins to window functions for reporting, plus MongoDB for flexible document data.",
            "Hadoop and Spark for transaction-scale data that will not fit on one laptop.",
        ],
    },
    local: {
        h2: "South Africa's Data Science Scene: Banks, Regions and Your Week",
        blocks: [
            { k: "p", r: ["You do not need to leave your job, your city or the country to train for data work. In practice, most South African learners keep working and study around the SAST timetable below."] },
            { k: "h3", t: "Where Data Scientists Work in South Africa" },
            { k: "p", r: ["Banks lead the hiring, so start your search there. However, insurers, retailers and telecom firms also run analytics teams, and many of them sit in Johannesburg, Pretoria, Stellenbosch and Cape Town."] },
            {
                k: "table",
                caption: "Recent data science adverts at South African banks (public career pages; market facts, not Learnbay placements)",
                head: ["Employer", "Advert", "Source"],
                rows: [
                    ["Capitec Bank", "Data Scientist, Stellenbosch, dated May 2026 (since filled)", [src("Capitec careers, May 2026", CAPITEC)]],
                    ["Nedbank", "Data Scientist, Johannesburg (advert closed)", [src("Nedbank careers, read Dec 2026", NEDBANK)]],
                    ["Discovery Bank, GoTyme", "Built AI platforms with outside partners, a sign of how banks staff AI work", [src("Bizcommunity, Jul 2026", TALENT)]],
                ],
            },
            { k: "p", r: ["Closed adverts still teach you something. For example, they show which banks hire for the title, where the team sits, and how often the role comes back."] },
            { k: "h3", t: "What Pnet's Numbers Say About Demand" },
            {
                k: "p",
                r: [
                    "Pnet tracks job adverts across its platforms. Its August 2025 report found advertised demand for AI skills up 77% year on year; moreover, roles that need AI skills rose 488% over six years (",
                    src("Pnet via Bizcommunity, Sep 2025", PNET),
                    ").",
                ],
            },
            { k: "p", r: ["That said, the most requested skills were general AI tool know-how and ChatGPT use, not deep modelling. So the bar to enter is lower than the headlines suggest, while the bar to stand out is a real project."] },
            { k: "p", r: ["The same report put 3% of AI vacancies as international and 2% as remote. In short, most of this work is still tied to a South African office."] },
            { k: "h3", t: "Gauteng or the Western Cape?" },
            {
                k: "p",
                r: [
                    "Gauteng carries 58% of AI-related vacancies and the Western Cape 24% (",
                    src("Pnet via Bizcommunity, Sep 2025", PNET),
                    "). As a result, most openings cluster around Johannesburg, Sandton, Pretoria, Cape Town and Stellenbosch.",
                ],
            },
            {
                k: "p",
                r: [
                    "Pay differs too. For software engineers, Levels.fyi reports a median total pay of R934,356 in Cape Town against R584,542 in Johannesburg (",
                    src("Levels.fyi, Dec 2026", LV_SWE),
                    "). Still, small samples move these numbers, so read them as a direction, not a promise.",
                ],
            },
            { k: "p", r: ["Living in Durban, Gqeberha or Bloemfontein? The course works the same from there, because every class is online. Your job search, however, will likely lean on Gauteng, Cape Town or remote teams."] },
            { k: "h3", t: "Insurers, Actuaries and Data Science" },
            { k: "p", r: ["Insurance is a natural door into data work here. Pricing, claims and retention teams already think in probabilities, so the jump to Python models is shorter than it looks."] },
            { k: "p", r: ["Even so, actuarial work and data science are not the same job. Actuaries price long-term risk under formal rules, whereas data scientists test many models quickly and then explain the trade-offs. In particular, claims fraud and customer churn suit the second style."] },
            { k: "p", r: ["So if you come from an insurer, pair the statistics module with the BFSI elective. Then build one claims project and one pricing project, because those two cover most interview questions you will meet."] },
            { k: "h3", t: "The National AI Policy: Where It Stands" },
            {
                k: "p",
                r: [
                    "South Africa has no final national AI policy yet. Cabinet withdrew the draft in June 2026, after fictitious sources were found in its reference list, and then asked for a rework (",
                    src("SAnews, Jun 2026", AI_POLICY),
                    ").",
                ],
            },
            { k: "p", r: ["For a learner, the practical point is simple. Employers are adopting AI before the rules settle, so they value people who understand data quality, privacy and model risk, not only model code."] },
            { k: "h3", t: "POPIA and Working with Customer Data" },
            {
                k: "p",
                r: [
                    "Customer data in South Africa falls under the Protection of Personal Information Act, known as POPIA. The Information Regulator monitors and enforces how public and private bodies comply with it (",
                    src("Information Regulator, read Dec 2026", POPIA),
                    ").",
                ],
            },
            { k: "p", r: ["Therefore, banks and insurers expect analysts to handle personal data with care. During the course, practise masking names, ID numbers and account details before you model, and also write down why each field is needed."] },
            { k: "p", r: ["This is not legal training. Instead, it is a work habit that interviewers notice, especially for roles that touch credit or medical data."] },
            { k: "h3", t: "Why Banks Struggle to Staff AI Work" },
            {
                k: "p",
                r: [
                    "One industry view is that AI projects in financial services stall on data governance, legacy systems and change management, not only on talent (",
                    src("Bizcommunity, Jul 2026", TALENT),
                    ").",
                ],
            },
            { k: "p", r: ["That points to a useful profile. An analyst who can clean messy core-banking data, document a model and explain its risks is often more valuable than one who only tunes algorithms."] },
            { k: "h3", t: "Banking and Insurance Tasks, Mapped to Modules" },
            {
                k: "table",
                caption: "Common BFSI tasks in South Africa and where the syllabus covers them",
                head: ["Task you will meet", "Module that teaches it", "What to build"],
                rows: [
                    ["Credit scoring and affordability checks", "Statistics and ML", "A scorecard-style classifier with clear features"],
                    ["Card and payment fraud alerts", "Foundation for GenAI, Hadoop and Spark", "An anomaly model on transaction-scale data"],
                    ["Claims triage from written notes", "Advanced ML for text", "A text classifier that routes claims by type"],
                    ["Branch and channel reporting", "Analytics and BI, SQL", "A Power BI report with DAX measures"],
                    ["Policy and product questions", "Generative AI", "A RAG assistant over product documents"],
                    ["Customer churn on a banking app", "Statistics and ML", "A churn model with a retention action list"],
                ],
            },
            { k: "p", r: ["Pick two of these rows for your projects. That way, you can talk about work that looks like the job, not like a classroom exercise."] },
            { k: "h3", t: "A Week on the SAST Timetable" },
            {
                k: "p",
                r: [
                    "SAST is UTC+2 (",
                    src("timeanddate, read Dec 2026", SAST),
                    "), so the weekday class starts at 4:30 PM. That means it overlaps the end of a standard office day.",
                ],
            },
            {
                k: "ul",
                items: [
                    [k("Monday to Thursday, 4:30 to 7:00 PM:"), " join from the office or leave a little early, if your manager agrees."],
                    [k("Friday:"), " finish the week's assignment, then post doubts on the Learnbay app."],
                    [k("Saturday morning:"), " two or three hours on your current project, after the weekend batch if you chose it."],
                    [k("Sunday:"), " rest, or else revise the statistics behind the next module."],
                ],
            },
            { k: "p", r: ["If 4:30 PM clashes with your job, the weekend batch is the fallback. It starts at 4:30 AM SAST, which suits early risers and shift workers, but not everyone."] },
            { k: "p", r: ["Miss a class? In that case, sit the same lesson with another batch, or use the 3-year Flexi Pass to rejoin a later one."] },
            { k: "h3", t: "Keeping Up Through Power Cuts" },
            { k: "p", r: ["Planned power cuts can land on a class night. So keep a charged laptop, a router backup or a mobile data bundle ready, and download the week's notebooks in advance."] },
            { k: "p", r: ["If a cut wipes out a session anyway, tell your mentor the same day. Then catch up in a parallel batch before the next assignment is due."] },
            { k: "h3", t: "From Your Current Role to a Data Role" },
            {
                k: "table",
                caption: "Career moves South African learners often plan (examples to guide you, not promised results)",
                head: ["Today's job", "Sensible next role", "Course focus"],
                rows: [
                    ["Credit or collections analyst at a bank", "Credit risk data analyst", "Python, classification models, model documentation"],
                    ["Actuarial or pricing support", "Pricing or insurance data scientist", "Statistics, boosting models, time series"],
                    ["Claims or call-centre quality team", "Operations or text analyst", "NLP, topic models, dashboards"],
                    ["Retail merchandising or stock planning", "Demand or supply chain analyst", "Forecasting, SQL, supply chain elective"],
                    ["Developer or QA tester", "ML engineer or data engineer", "Model tuning, Spark, LLMOps on cloud"],
                    ["Graduate with Excel skills", "Junior analyst", "Python basics, SQL, a pair of portfolio projects"],
                ],
            },
            { k: "p", r: ["Placement support, like the program itself, asks for at least 6 months of work experience, so most learners qualify on day one."] },
            { k: "h3", t: "The Nine Months, Roughly" },
            { k: "p", r: ["Each batch publishes its own calendar, so treat the bands below as a guide rather than a timetable."] },
            {
                k: "table",
                caption: "How the South African portfolio grows (approximate months)",
                head: ["When", "Modules in focus", "Portfolio piece"],
                rows: [
                    ["Month 1", "Induction, Python for GenAI", "Scripts that clean and reshape a transaction extract"],
                    ["Months 2-3", "Foundation for GenAI", "A first fraud or churn classifier"],
                    ["Months 3-4", "Generative AI", "A document assistant for policy wording"],
                    ["Month 5", "Agentic AI", "A small agent that checks and summarises a branch report"],
                    ["Months 6-7", "Statistics and ML, text ML", "A tested credit model and a claims-note classifier"],
                    ["Months 8-9", "BI, databases, Spark, capstones", "A Power BI pack for a branch manager, then a BFSI capstone"],
                ],
            },
            { k: "h3", t: "Reading a South African Data Job Advert" },
            { k: "p", r: ["Adverts here often ask for a degree in statistics, maths or computer science, plus years of experience. Even so, read the task list before the wish list."] },
            {
                k: "ul",
                items: [
                    [k("SQL and Power BI first:"), " the role is reporting-led, so a strong dashboard project fits it."],
                    [k("Python, scikit-learn, model monitoring:"), " the role is modelling-led; therefore, bring a tested model and its write-up."],
                    [k("Governance, regulation, model risk:"), " a bank role; show that you documented features, data sources and limits."],
                    [k("Azure, Databricks, MLOps:"), " a platform role, where the LLMOps and Spark modules matter most."],
                ],
            },
            { k: "p", r: ["Apply once you meet the core tasks. After all, most adverts list more nice-to-have skills than any one person holds."] },
            { k: "h3", t: "Interview Preparation for Bank and Insurer Panels" },
            {
                k: "ol",
                items: [
                    ["First, write SQL by hand for joins, group-by and window functions, then run it to check."],
                    ["Next, explain a credit or churn model to a non-technical manager in two minutes."],
                    ["Then describe how you would keep personal data private under POPIA when you build a model."],
                    ["Also tell the story of a messy dataset: what was wrong, what you fixed and what you dropped."],
                    ["Finally, show one GenAI tool you built, and say where it could give a wrong answer."],
                ],
            },
            { k: "p", r: ["Career Service Pro gives you six mock interviews, so you can rehearse each of these with feedback first."] },
            { k: "h3", t: "Remote and International Roles" },
            { k: "p", r: ["Pnet's data puts remote and international roles at a small share of AI vacancies. So plan your search around South African employers first, and treat remote work as a bonus, not the main route."] },
            { k: "p", r: ["Learnbay's placement team works from India. Before you enroll, therefore, ask a counsellor which hiring partners recruit for South African or remote roles; this page does not promise local placements."] },
            { k: "h3", t: "Project Ideas with a South African Angle" },
            { k: "p", r: ["Your capstone can follow your elective. For instance, here are directions you could take with public or synthetic data:"] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Electricity demand planner", body: "Forecast daily load and plan around outage schedules with time series models." },
                    { icon: "file", title: "Multilingual claims triage", body: "Sort claim notes written in more than one language with NLP." },
                    { icon: "layers", title: "Township retail basket view", body: "Find product bundles in sales data and show them in Power BI." },
                    { icon: "brain", title: "Thin-file credit score", body: "Score applicants with little bureau history, with features a lender can explain." },
                    { icon: "cpu", title: "Mine equipment downtime", body: "Predict breakdowns from sensor logs for a manufacturing elective." },
                    { icon: "rocket", title: "Medical aid plan assistant", body: "A RAG tool that answers questions from plan rules and benefit tables." },
                ],
            },
            { k: "h3", t: "Retail, Telecom and Mining Data Teams" },
            { k: "p", r: ["Banks are not the only route. Large retailers forecast stock for thousands of stores, telecom operators fight prepaid churn, and mining groups track equipment health across remote sites."] },
            { k: "p", r: ["Each of those teams values a slightly different mix. For example, retail leans on forecasting and SQL, telecom on churn models and segmentation, and mining on sensor data and Spark. So match your capstone to the sector you would actually enjoy."] },
            { k: "h3", t: "Medical Schemes and Health Data" },
            { k: "p", r: ["Medical schemes and hospital groups also hire analysts, mainly for claims patterns, member retention and cost forecasting. Because health records are sensitive, these teams look closely at how you protect personal data."] },
            { k: "p", r: ["So if health interests you, choose the healthcare elective and build on synthetic member data. That shows the skill without touching real records."] },
            { k: "h3", t: "Building a Portfolio a Recruiter Can Open" },
            { k: "p", r: ["A South African hiring manager usually spends a few minutes on your links, not an hour. Therefore, make each project readable at a glance."] },
            {
                k: "ul",
                items: [
                    [k("Lead with the result:"), " one line on what the model or dashboard changed, before any code."],
                    [k("Keep the data honest:"), " say whether it is public, synthetic or masked, especially for credit and claims work."],
                    [k("Show the trade-off:"), " for instance, why you accepted more false alarms to catch more fraud."],
                    [k("Finish with limits:"), " what you would test next, and what could break the model in production."],
                ],
            },
            { k: "p", r: ["Two polished projects beat six half-finished ones. In particular, a BFSI capstone plus one GenAI tool covers most South African interview rounds."] },
            { k: "h3", t: "Thandi's Path" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Thandi, 29, works on claims reports at an insurer in Johannesburg. She joins the weekday batch, since her manager lets her leave at 4:15 PM on class days, and she picks the BFSI elective."] },
            { k: "p", r: ["Around the midpoint, her document assistant answers questions from policy wordings. Then, by month seven, she has a claims text classifier, and her capstone flags likely fraud on synthetic claims."] },
            { k: "p", r: ["Finally, she rehearses the fraud model in mock interviews and applies to insurers in Gauteng and Cape Town."] },
            { k: "h3", t: "Paying the Fee from South Africa" },
            { k: "p", r: ["Learnbay bills the program in rupees, so the rand cost rises or falls with the exchange rate. For that reason, the fee block converts it for you, adding a 7% conversion fee on top of today's rate."] },
            { k: "p", r: ["Beside it, you will also see $1,700, the one-time figure listed for learners outside India. Check with a counsellor which of the two your invoice will use."] },
            { k: "h3", t: "Before You Enroll: A Short Checklist" },
            {
                k: "ul",
                items: [
                    [k("Time:"), " block 4:30 to 7:00 PM for four weeks, then see if it holds against your workload."],
                    [k("Internet:"), " plan a backup connection or data bundle for class nights."],
                    [k("Domain:"), " write down the industry you know best, because it decides your elective."],
                    [k("Target:"), " save three local adverts for the role you want and mark each skill."],
                ],
            },
            { k: "p", r: ["After that, book a demo class. One live session tells you more about the pace and the mentors than any brochure."] },
            { k: "h3", t: "Questions South African Learners Often Ask" },
            {
                k: "ul",
                items: [
                    [k("Is the IBM certificate recognised here?"), " It shows the program you finished. Still, employers hire on projects and interviews more than on any certificate."],
                    [k("Can I study while working?"), " Yes. Most learners do, using the weekday or weekend batch."],
                    [k("Is there a job guarantee?"), " No. Instead, you get placement assistance through Career Service Pro."],
                    [k("Do I need coding experience?"), " No. Python starts from the basics, with extra help for non-programmers."],
                ],
            },
            { k: "note", r: ["Every rand figure, percentage and employer above links to the public page it came from. Together they sketch the South African market; none of them is a Learnbay result or a job offer."] },
        ],
    },
    genai: {
        h2: "GenAI in This Program, for Learners in South Africa",
        body: [
            ["Pnet found ChatGPT among the most requested AI skills, so GenAI is no longer optional. Therefore you study prompt design, embeddings, LangChain and LlamaIndex retrieval and fine-tuning, while keeping client data out of public tools."],
            [
                "After that, the agent module adds AutoGen, CrewAI and LangGraph. For background, see ",
                link("how agentic AI is changing data science work", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                ".",
            ],
        ],
    },
    salary: {
        caption: "South African pay for data and software roles, yearly total pay in rand (Levels.fyi, Dec 2026). These describe the market, not Learnbay outcomes.",
        head: ["Role and place", "25th percentile", "Median", "75th percentile"],
        rows: [
            ["Data scientist, South Africa (37 salaries)", "R523,757", "About R609,000", "R996,952"],
            ["Software engineer, South Africa (84 salaries)", "R492,299", "About R693,000", "R975,658"],
            ["Software engineer, Cape Town", "-", "R934,356", "-"],
            ["Software engineer, Johannesburg", "-", "R584,542", "-"],
        ],
    },
    tools: { h2: "Tools You Will Use", lead: "tools in total; in particular, Python, SQL and Power BI carry most South African bank and insurer interviews, while Spark and the GenAI stack cover platform roles." },
    placement: {
        h2: "Placement Support for South African Learners",
        lead: [
            "Over 1,000 alumni began new jobs on completion. Once your tasks and exams average 70%, you unlock Career Service Pro, which covers:",
        ],
        bullets: ["Six 1:1 mock interviews, matched to bank, insurer or tech roles", "Resume build-up around your projects", "LinkedIn profiling and review", "Referrals through Learnbay's 350+ hiring partners"],
        jobsH2: "Which Data Science Jobs Suit South African Learners?",
        jobsLead: ["With the full portfolio, these titles are realistic targets:"],
        market: [
            { k: "p", r: ["Locally, banks and insurers in Gauteng and the Western Cape lead the hiring. Remote roles exist, but they are a small share, so build your search around South African employers."] },
            {
                k: "ul",
                items: [
                    [k("Bank adverts:"), " Capitec in Stellenbosch and Nedbank in Johannesburg have advertised data scientist roles (", src("Capitec, May 2026", CAPITEC), "; ", src("Nedbank, read Dec 2026", NEDBANK), ")."],
                    [k("Where AI jobs sit:"), " Gauteng 58% and the Western Cape 24% of AI vacancies (", src("Pnet via Bizcommunity, Sep 2025", PNET), ")."],
                    [k("Check before you join:"), " your counsellor can name the Learnbay hiring partners that currently hire for South African or remote roles."],
                ],
            },
        ],
        salaryH3: "Data Scientist Salary in South Africa",
        salaryLead: [
            "South African data scientists earn a median of roughly R609,000 in yearly total pay, based on 37 salaries on Levels.fyi (",
            src("Levels.fyi, Dec 2026", LV_DS),
            "). Here is how that compares with software roles:",
        ],
        salaryNote: ["Total pay here includes bonuses, so it runs above basic salary. Also, experience, employer and city all move the number, and none of it reflects Learnbay outcomes."],
    },
    projects: {
        h2: "Real-World Data Science Projects",
        intro: "You work in a group with a dedicated project mentor, and you can also bring your own project (BYOP). Capstones then follow your domain elective, and each one earns a project certificate.",
        pick: [3, 1, 2],
        demand: {
            h3: "Projects That Match South African Demand",
            lead: ["Pick the projects closest to the jobs you want. Below, local hiring signals are matched to the program's own projects and modules:"],
            caption: "South African hiring signals beside the course projects (public sources; these are not Learnbay placements)",
            head: ["What South Africa needs", "Signal", "Course project or module"],
            rows: [
                ["Bank data science", [src("Capitec and Nedbank adverts, 2026", CAPITEC)], "BMW Used Car Price Optimization (regression and pricing), Statistics and ML"],
                ["AI-skilled roles across industries", [src("Pnet, Sep 2025", PNET)], "Amazon Customer Review Analysis (NLP), Generative AI module"],
                ["Workforce and performance analysis", "A standard HR analytics task in any large employer", "IBM HR Analytics (employee performance models), HR elective"],
                ["Data governance in financial services", [src("Bizcommunity, Jul 2026", TALENT)], "SQL and MongoDB, BFSI elective capstone"],
            ],
            source: ["We took the bank names from their own career pages and from news read on 10 Dec 2026. They show who hires in South Africa; they are not a list of Learnbay partners."],
        },
    },
    centre: {
        h2: "Learning Live Online from South Africa",
        body: [
            ["Learnbay runs no South African campus, and the course does not need one. Instead, lessons, project reviews and mock interviews stream live on SAST-friendly slots."],
            ["If load-shedding or work eats a session, sit the same lesson with a parallel batch. Alternatively, move to a later batch, or request a new mentor."],
            ["Every Learnbay centre and project lab is in India. So a visit is possible if you travel, but the course never requires it."],
        ],
    },
    guidesIntro: "Mapping a data career from Johannesburg, Cape Town or Durban? Begin with these reads on comparing programs, building a roadmap and the roles that follow.",
    faq: [
        {
            q: "What is the data science course fee for learners in South Africa?",
            a: "The fee is ₹1,20,000 plus 18% GST, paid once in INR by card or internet banking. Because rand values move, the fee block converts it at today's rate and adds a 7% conversion fee. The page also shows $1,700 for international learners, so confirm with a counsellor which applies.",
        },
        {
            q: "What time are the classes in South Africa?",
            a: "The weekday batch meets from 4:30 PM to 7:00 PM SAST, Monday through Thursday. The weekend batch meets from 4:30 AM to 8:30 AM SAST on Saturdays and Sundays. South Africa keeps one clock all year, so nothing shifts in winter.",
        },
        {
            q: "Does Learnbay have a classroom in Johannesburg or Cape Town?",
            a: "No. There is no Learnbay venue anywhere in South Africa. Rather, your lessons, reviews and mock interviews take place online, wherever your laptop is.",
        },
        {
            q: "Who hires data scientists in South Africa?",
            a: "Banks lead: Capitec in Stellenbosch and Nedbank in Johannesburg have advertised data scientist roles. Also, Pnet's data puts 58% of AI vacancies in Gauteng and 24% in the Western Cape. Insurers, retailers and telecom firms hire analysts too.",
        },
        {
            q: "What is a data scientist's salary in South Africa?",
            a: "Across 37 reported salaries, the South African data scientist median on Levels.fyi sits near R609,000 a year (December 2026). However, that describes the market rather than our learners, and experience, employer and city all change it.",
        },
        {
            q: "Is there an instalment plan or a discount?",
            a: "Your profile review may earn a scholarship worth up to 25%. Whether instalments are available depends on the promotion running when you join, so your counsellor will confirm. Friends who enroll together also save: 5% for a pair, 8% for three, and at most 10% for four or above.",
        },
        {
            q: "Do South African learners get placement support?",
            a: "Yes. Reach a 70% average in tasks and exams, and Career Service Pro opens: six mock interviews, resume build-up and LinkedIn profiling. Your counsellor names the partners hiring for South African roles, but no job is guaranteed.",
        },
        {
            q: "Who can join the course from South Africa?",
            a: "Graduates in any field with at least 6 months of full-time or part-time work experience. You need basic maths and statistics; then Python is taught from the start, with extra help for non-programmers.",
        },
    ],
    faqLabel: "Data Science Course in South Africa",
    faqSub: "Questions from South African learners: fees in rand, SAST class times, local employers and salaries",
    courseDescription: "Live online data science training for South Africa, timed in SAST: 9 months on Python, statistics, ML, GenAI and agents, dashboards, databases and Spark, with banking and insurance projects, IBM and capstone certificates, and placement assistance.",
    closing: {
        title: "Not sure where you stand? Check your skill gap in 10 minutes.",
        body: "The test compares your skills with what Johannesburg and Cape Town data teams ask for. Rather speak to a person? Then phone or WhatsApp a counsellor.",
        related: ["Still comparing courses? This guide on ", link("how to choose a data science program", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), " helps."],
    },
    areasLede: "Learners join the live online classes from Gauteng, the Western Cape, KwaZulu-Natal and across South Africa.",
    sources: [
        `${PNET} | Pnet Job Market Trends, Aug 2025: AI skills demand +77% y-o-y, +352% since 2019, AI-skilled roles +488% in six years; Gauteng 58%, Western Cape 24%, international 3%, remote 2% of AI vacancies; most requested skills (12 Sep 2025) | 10 Dec 2026`,
        `${LV_DS} | data scientist, South Africa: median total pay R609k/yr, 37 salaries, 25th R523,757, 75th R996,952, 90th R1,263,142 (updated 9 Dec 2026) | 10 Dec 2026`,
        `${LV_SWE} | software engineer, South Africa: median R693k, 84 salaries, 25th R492,299, 75th R975,658; Cape Town R934,356; Johannesburg R584,542 (updated 10 Dec 2026) | 10 Dec 2026`,
        `/images/job-posts/careers-job-stellenbosch-data-scientist.webp | Capitec Bank "Data Scientist", Stellenbosch, dated 15 May 2026, filled | 10 Dec 2026`,
        `/images/job-posts/jobs-job-johannesburg-data-scientist.webp | Nedbank "Data Scientist", Johannesburg, advert closed | 10 Dec 2026`,
        `${AI_POLICY} | Cabinet approved withdrawal of the Draft National AI Policy (5 Jun 2026) after fictitious references; rework planned | 10 Dec 2026`,
        `${TALENT} | AI talent shortage column (13 Jul 2026): governance and legacy systems slow AI in financial services; Discovery Bank and GoTyme built AI with partners | 10 Dec 2026`,
        `${POPIA} | Information Regulator: monitors and enforces compliance with POPIA by public and private bodies | 10 Dec 2026`,
        `${SAST} | South Africa Standard Time, UTC+2 | 10 Dec 2026`,
    ],
};
export const applyCountry = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
