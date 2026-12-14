import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Egypt: the LIVE URL /datascience/egypt/data-science-course-training-in-egypt, moved onto the
 * course-city kit as a country page (client, 10 Dec 2026). Live online only, taught from India in IST; the page gives
 * the batch times in Egypt time (EET, UTC+2; one hour later in summer time), makes no classroom or lab claim in Egypt
 * and shows the INR fee with a USD / EGP conversion tab (client rule, 4 Dec 2026). The $1,700 the live page lists stays
 * beside it. Sells the Data Science and GenAI Program (course-ds.ts). Partner: IBM only (client, 10 Dec 2026).
 *
 * Live claims (data/datascience__egypt__data-science-course-training-in-egypt.json, read 10 Dec 2026)
 * CARRIED
 * - 1:1 doubt sessions, "job-ready with interview support", IBM project certificate, "designed for professionals":
 *   modes, why, placement, kit certificates.
 * - Project-based learning with 12+ real-time projects in BFSI, healthcare, manufacturing, HR, supply chain and
 *   marketing, guided by industry experts; IBM project certificate: projects (inside the course's 8 to 15 projects).
 * - Job-ready skills list (Power BI and Tableau, big data, ML, deep learning, GenAI): syllabus and tools.
 * - Career Service Pro: 70% to qualify, mock interviews, resume building and LinkedIn profiling; 350+ hiring partners;
 *   1000+ alumni working on completion: placement.
 * - Fee $1700 (listed fee, kept by the fee tab); group discount; backup classes, batch change, mentor change, Flexi
 *   Pass: FAQ, modes. Instalments only as "depends on the current promotion, ask a counsellor".
 * LEFT OUT
 * - "100% job and placement support", "assured success", "endless job calls from MNCs in Egypt and overseas", "premium
 *   job offers globally": guarantees or unverified local placements (no course can guarantee a job). FLAG
 * - "Job and placement support for 3 years" (other FAQs say 1 year): left out until the client confirms. FLAG
 * - "Egypt's data center market expects a 12.8% rise by 2030", "since 2019 Egypt recognises data science", "a huge
 *   skill gap": no source on the page; replaced with sourced facts (ITIDA, MCIT, Valeo, Levels.fyi). FLAG
 * - "Best" in title and H1, "best institute": no superlatives (brief).
 * - Zero-interest loan with Aadhaar, PAN and salary slips: Indian documents, not usable from Egypt.
 * - Classroom or hybrid classroom mode, "9-13 months", "15-20% early-bird": no centre abroad; 9-month program; the
 *   current up to 25% scholarship is shown.
 * - "No-cost EMI on a credit card for up to 9 months": dropped, because country pages are one-time payment (client
 *   rule) and the live fee block itself says one-time payment. FLAG: confirm whether card EMI is offered in Egypt.
 *
 * Web search budget ran out during research (10 Dec 2026): figures come from pages fetched directly that day. Salary
 * figures are market data (Levels.fyi), never Learnbay outcomes. Egypt's Personal Data Protection Center site timed out,
 * so the page names no data law.
 */
// ITIDA home page (read 10 Dec 2026): Digital Egypt Offshoring Strategy 2022-2026 aims to triple offshoring revenues;
// Deloitte Cairo innovation hub adds $40M, completing a $110M plan (25 Oct 2026); FPT Cairo office targets 500
// employees (13 Nov 2026); Noventiq plans to double its Egyptian workforce (3 Dec 2026); AI for public finance hackathon
// (25 Nov 2026); startup ecosystem report 2026: 1,500+ active tech startups, $2.1B+ VC funding
const ITIDA = "https://itida.gov.eg/English/Pages/default.aspx";
// Valeo Egypt: software R&D centre in Cairo since 2005 (25 engineers then); 3,000+ software engineers; AI and algorithm
// engineering, data science, cloud, automotive cybersecurity; develops 50% of Valeo Group's global software production
const VALEO = "https://www.valeo.com/en/egypt/";
// MCIT: National AI Strategy, Second Edition 2025-2030; six pillars: governance, data, infrastructure, technology,
// talent, ecosystem; goal: a regional AI hub for Africa and the Middle East
const MCIT_AI = "https://mcit.gov.eg/en/Artificial_Intelligence";
// Synapse Analytics: agentic credit decisioning platform for regulated financial institutions; Egypt among client
// markets; Doxter reads documents and runs eKYC in Arabic and English
const SYNAPSE = "https://synapse-analytics.io/";
// Levels.fyi, data scientist, Greater Cairo (updated 10 Dec 2026): median total pay EGP 648K a year (EGP 54,003 a
// month); 25th EGP 334K; 75th EGP 811K; 90th EGP 1.28M
const LV_DS = "https://www.levels.fyi/en-gb/t/data-scientist/locations/greater-cairo";
// Levels.fyi, software engineer, Greater Cairo (updated 10 Dec 2026): median EGP 539K (370 salaries); 25th EGP 336,565;
// 75th EGP 908,633
const LV_SWE = "https://www.levels.fyi/t/software-engineer/locations/greater-cairo";
// timeanddate, Egypt time changes: 2026 summer time from 24 Apr to 29-30 Oct; next change 30 Apr 2027; EET UTC+2, EEST UTC+3
const DST = "https://www.timeanddate.com/time/change/egypt";
// Wikipedia, Workweek and weekend: Egypt works Sunday to Thursday; weekend Friday and Saturday
const WEEK = "https://en.wikipedia.org/wiki/Workweek_and_weekend";
export const DS_EGYPT_COUNTRY = {
    course: "ds",
    place: "egypt",
    slug: "data-science-course-training-in-egypt",
    city: "Egypt",
    key: "egypt",
    locality: "Cairo",
    region: "Cairo Governorate",
    centre: null,
    title: "Data Science Course in Egypt - Live Online GenAI - Learnbay",
    description: "Data science course in Egypt, taught live online from 4:30 PM Cairo time: 9 months of Python, statistics, ML and GenAI, with an IBM certificate.",
    ogDescription: "Learn data science live online from Cairo, Giza or Alexandria: Python, machine learning, Arabic and English text projects, GenAI and agents, an IBM certificate and 25 seats per batch.",
    keywords: [
        "data science course in Egypt",
        "data science courses in Egypt",
        "data science training in Egypt",
        "online data science course Egypt",
        "data science course in Cairo",
    ],
    updated: "2026-12-10",
    h1: "Data Science Course in Egypt",
    h1Span: "Live Online Classes on Cairo Time",
    reviewShuffle: 127,
    projectPick: [0, 3, 2],
    country: {
        name: "Egypt",
        currencies: ["USD", "EGP"],
        zone: {
            label: "Egypt time",
            weekday: "4:30 - 7:00 PM EET",
            weekend: "4:30 - 8:30 AM EET",
            note: "Times are in winter time (EET, UTC+2). During Egypt's summer time, from late April to late October, each class is one hour later. Egypt's weekend is Friday and Saturday, so the Sunday class falls on a working morning.",
        },
        listedFee: "$1,700 (one-time payment)",
        oneTime: 1,
        collab: ["ibm"],
    },
};
const C = DS_EGYPT_COUNTRY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Live Online for Egypt",
        lede: [
            "Our ",
            k("data science course in Egypt"),
            " runs live online, so New Cairo, Maadi, Smart Village or Alexandria is close enough. You learn Python, statistics, ML and GenAI, including text work in Arabic and English, through mentor-reviewed projects.",
        ],
    },
    answer: "Learnbay's data science course in Egypt is a nine-month live online program, the Data Science and GenAI Program. In winter, weekday lessons begin at 4:30 PM Cairo time, an hour later in summer. Billing is ₹1,20,000 + GST in rupees, shown in pounds below, and IBM certifies the course.",
    about: {
        h2: "Data Science Course in Egypt: Program at a Glance",
        intro: [
            "Learnbay runs no classroom in Egypt, so the course comes to you online. Even so, you get the complete program, mentors and projects included. When you finish, three pieces of work should stand out:",
        ],
        outcomes: [
            { icon: "file", title: "A bilingual text model", body: "It sorts Arabic and English customer messages by topic and tone." },
            { icon: "brain", title: "A forecasting model", body: "Demand or price forecasts, tested and explained with clear metrics." },
            { icon: "rocket", title: "A GenAI knowledge assistant", body: "An LLM tool that answers questions from a company's documents." },
        ],
        note: [
            k("Why Egypt, why now:"),
            " Egypt's National AI Strategy, second edition, runs from 2025 to 2030 and names talent as one of its six pillars (",
            src("MCIT, read Dec 2026", MCIT_AI),
            ").",
        ],
        careerH2: "Is Data Science a Good Career in Egypt?",
        career: [
            [
                "Yes, and much of the demand comes from global firms working out of Cairo. For example, Valeo's Cairo centre alone lists more than 3,000 software engineers, with AI and data science among its fields (",
                src("Valeo Egypt, read Dec 2026", VALEO),
                ").",
            ],
            [
                "Pay is rising with it. On Levels.fyi, Greater Cairo data scientists report a middle value of about EGP 648,000 a year in total pay (",
                src("Levels.fyi, Dec 2026", LV_DS),
                "). Still, treat that as a market figure, not a Learnbay result.",
            ],
        ],
        stats: [
            { value: "3,000+", label: "software engineers at Valeo Egypt" },
            { value: "EGP 648K", label: "median Cairo data scientist pay a year (Levels.fyi)" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `Valeo's headcount and the Cairo pay median are public market data, so they say nothing about Learnbay learners. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Batch Options for Learners in Egypt",
        intro: "One syllabus, one mentor team, two time slots. In Egypt, the weekday class begins late in the afternoon, whereas the weekend class runs at dawn; on Sunday, moreover, that dawn falls on a working day.",
        weekday: ["Starts 4:30 PM in winter, 5:30 PM in summer time", "Private doubt help from a mentor", "Make up a lost lesson in a sister batch"],
        weekend: ["Saturday and Sunday at dawn, Egypt time", "Project work with your mentor group", "Saturday fits your weekend; Sunday is before work"],
        third: ["Cairo, Giza or Alexandria: every session reaches you online", "Change batch, slot or mentor if your shift pattern moves"],
    },
    join: {
        h2: "Enrolling from Egypt: Step by Step",
        steps: [
            [k("Start with a counsellor:"), " a WhatsApp chat or call covers the modules, the pound estimate and how summer time shifts your slot."],
            [k("Try the gap test:"), " it takes about ten minutes and shows which modules you can move through quickly."],
            [k("Profile review:"), " your background shapes the study plan, and it can unlock a scholarship worth up to 25%."],
            [k("Secure your place:"), " settle the rupee invoice by card or internet banking, and you are added to a batch."],
        ],
        hours: "In winter, weekday classes run 4:30 to 7:00 PM and weekend classes 4:30 to 8:30 AM, Egypt time. In summer time, add one hour to each. Plan extra project time each week too.",
    },
    why: {
        h2: "Reasons Egyptian Learners Pick Learnbay for Data Science",
        intro: [
            [
                "In short, because you learn by building. This ",
                k("data science training in Egypt"),
                " counts 12+ real-time projects across six domains, and then your capstone lets you go deep on the one you know best.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "12+ real-time projects", body: "Guided by industry mentors, across six business domains." },
            { icon: "layers", title: "Domain electives", body: "Healthcare, manufacturing, supply chain, BFSI, marketing or HR." },
            { icon: "users", title: "1:1 doubt sessions", body: "Book mentor time when you are stuck, not days later." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Sit later live batches again to revise before interviews." },
            { icon: "briefcase", title: "Career Service Pro", body: "Mock interviews, resume building and LinkedIn profiling." },
            { icon: "award", title: "IBM certificates", body: "IBM course completion plus an IBM-backed project certificate." },
        ],
        whoH3: "Who Joins from Egypt?",
        who: [
            { icon: "cpu", title: "Engineers in global centres", body: "Software, testing and support staff at offshoring and R&D centres in Cairo." },
            { icon: "briefcase", title: "Bank and telecom analysts", body: "Reporting and operations staff who want to build models." },
            { icon: "brain", title: "Graduates in any field", body: "With 6+ months of work experience; coding starts from zero." },
        ],
        whoMore: [
            "Leading people at a Cairo delivery centre? Then compare this with ",
            link("Data Science and AI for Managers", "/datascience/data-science-ai-for-managers"),
            ", whose graduates include more than 300 now in data science lead or manager seats.",
        ],
        fitH3: "Is This Program Right for You?",
        fit: {
            yes: ["Graduate with at least six months in a job", "Able to keep 8-10 study hours weekly, even in Ramadan or summer time", "Aiming at interviews in Cairo's global centres", "At ease with introductory statistics"],
            no: ["Hoping for a certificate with no project work", "Wanting in-person lessons in Cairo", "Counting on a guaranteed job"],
        },
        vsH3: "How Learnbay Stacks Up for Egyptian Learners",
    },
    domain: {
        h2: "Picking an Industry Elective in Egypt",
        intro: ["Start from the work you know. In Egypt that is often telecom, banking or outsourced services; however, manufacturing and healthcare teams need analysts too. So settle the elective in a 1:1 call before your batch begins."],
    },
    cert: { h2: "Certificates for Egyptian Learners", lead: "Both certificates carry IBM's name, and the second one is earned on a capstone from your own domain:" },
    syllabus: {
        h2: "Data Science Syllabus for 2027",
        intro: "The course climbs in steps: Python, then statistics and ML, then GenAI and agents, and finally BI, databases and Spark. Open each of the ten modules to read its chapters.",
        bodies: [
            "Meet the mentors, install your tools and map the data roles in Cairo's global centres and local firms.",
            "Python step by step: loops, functions, OOP and regex, then NumPy, Pandas and clear charts.",
            "The core of ML: regression, classification, neural networks and NLP through BERT, with the maths kept light.",
            "Prompting, Hugging Face, RAG with LangChain, fine-tuning, image models and LLMOps on Azure OpenAI.",
            "Agents built with AutoGen, CrewAI and LangGraph that call tools through MCP and run on AWS Bedrock.",
            "Probability, sampling, hypothesis tests and EDA, ending with forecasting models for seasonal demand.",
            "Text in depth: tokenising, embeddings, transformers and topic models, useful for Arabic and English data alike.",
            "Excel analysis, then Power BI with DAX and Tableau reports that a client team can read quickly.",
            "SQL for real reporting queries, then MongoDB for flexible document data.",
            "Hadoop and Spark for logs and records too large for one machine.",
        ],
    },
    local: {
        h2: "Egypt's Data Science Scene: Global Centres, Strategy and Your Week",
        blocks: [
            { k: "p", r: ["Egypt's tech story is about exporting skills. Global firms run engineering and service centres in Greater Cairo, and the state is also pushing AI. So this section covers who hires, what the strategy says and how the timetable fits a Sunday-to-Thursday week."] },
            { k: "h3", t: "Cairo as an Offshoring and R&D Base" },
            {
                k: "p",
                r: [
                    "ITIDA, the state IT agency, runs the Digital Egypt Offshoring Strategy for 2022 to 2026, which aims to triple offshoring revenues (",
                    src("ITIDA, read Dec 2026", ITIDA),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "New centres keep arriving. ITIDA reports that Deloitte's Cairo innovation hub completed a $110 million investment plan, and that FPT's Cairo office targets 500 employees (",
                    src("ITIDA, Oct and Nov 2026", ITIDA),
                    ").",
                ],
            },
            { k: "p", r: ["For a learner, that means many data jobs here serve clients abroad. As a result, clear English, tidy documentation and client communication count as much as model skills."] },
            { k: "h3", t: "Who Hires Data Talent in Egypt" },
            {
                k: "table",
                caption: "Data and AI employers with a public footprint in Egypt (official pages; market facts, not Learnbay placements)",
                head: ["Employer or group", "What the source reports", "Source"],
                rows: [
                    ["Valeo Egypt", "Cairo software R&D since 2005; 3,000+ software engineers; AI, data science and cloud work; 50% of Valeo's global software", [src("Valeo, read Dec 2026", VALEO)]],
                    ["Deloitte", "Cairo innovation hub; $110M investment plan completed", [src("ITIDA, Oct 2026", ITIDA)]],
                    ["FPT", "Cairo office targeting 500 employees", [src("ITIDA, Nov 2026", ITIDA)]],
                    ["Noventiq", "Plans to double its workforce in Egypt", [src("ITIDA, Dec 2026", ITIDA)]],
                    ["Synapse Analytics", "AI credit decisioning for banks and lenders, with Egypt among its markets", [src("Synapse, read Dec 2026", SYNAPSE)]],
                ],
            },
            { k: "p", r: ["A company list is not a hiring list. So use it to aim your projects, then check each employer's career page for current openings."] },
            { k: "h3", t: "Valeo and Automotive Software" },
            {
                k: "p",
                r: [
                    "Valeo opened its Cairo centre in 2005 with 25 engineers. Today it says the site produces half of the group's global software, including AI, algorithm engineering and data science (",
                    src("Valeo Egypt, read Dec 2026", VALEO),
                    ").",
                ],
            },
            { k: "p", r: ["That matters because car software creates sensor, test and log data at scale. Therefore Spark, time series and anomaly detection are worth extra attention if you aim at automotive or embedded teams."] },
            { k: "h3", t: "Startups and the Funding Picture" },
            {
                k: "p",
                r: [
                    "Startups add a second door. ITIDA's 2026 ecosystem report counts more than 1,500 active tech startups and over $2.1 billion in venture funding (",
                    src("ITIDA, read Dec 2026", ITIDA),
                    ").",
                ],
            },
            { k: "p", r: ["Startup data roles are usually broader than centre roles. For instance, one person may own SQL reporting, a pricing model and a chatbot at once, so a wide portfolio helps more than a narrow one."] },
            { k: "p", r: ["ITIDA also lists an AI hackathon for public finance in November 2026. Events like that are a useful way to test your skills against local problems before you apply."] },
            { k: "h3", t: "What the National AI Strategy Means for You" },
            {
                k: "p",
                r: [
                    "The second edition of Egypt's National AI Strategy, for 2025 to 2030, rests on six pillars: governance, data, infrastructure, technology, talent and ecosystem. Its stated goal is a regional AI hub for Africa and the Middle East (",
                    src("MCIT, read Dec 2026", MCIT_AI),
                    ").",
                ],
            },
            { k: "p", r: ["The strategy page gives no hiring numbers, so read it as direction, not as jobs already open. Still, \"data\" and \"talent\" as pillars point to demand for people who can prepare data and build models responsibly."] },
            { k: "h3", t: "Arabic and English: Your Text Advantage" },
            {
                k: "p",
                r: [
                    "Much of Egypt's business data is text in two languages. For example, Synapse Analytics markets document reading and eKYC in both Arabic and English to financial institutions (",
                    src("Synapse, read Dec 2026", SYNAPSE),
                    ").",
                ],
            },
            { k: "p", r: ["The advanced text module covers tokenising, embeddings and transformers. So you can apply it to Arabic reviews, support chats or forms, which is a skill many global teams cannot easily hire."] },
            { k: "p", r: ["In practice, Egyptian customers also write Arabic in Latin letters and mix in English words. Hence a project that handles that mix will stand out in interviews."] },
            { k: "h3", t: "The Sunday-to-Thursday Week and Summer Time" },
            {
                k: "p",
                r: [
                    "Egypt works Sunday to Thursday, with Friday and Saturday off (",
                    src("Wikipedia, read Dec 2026", WEEK),
                    "). The weekend batch meets on Saturday and Sunday, so Saturday is easy, but Sunday lands before a working day.",
                ],
            },
            {
                k: "p",
                r: [
                    "Clocks also move. In 2026 Egypt's summer time ran from 24 April to 29 October, and the next change is due on 30 April 2027 (",
                    src("timeanddate, read Dec 2026", DST),
                    "). During summer time, therefore, every class here is one hour later.",
                ],
            },
            {
                k: "table",
                caption: "Class times in Egypt (IST batches converted)",
                head: ["Batch", "Winter (EET, UTC+2)", "Summer time (EEST, UTC+3)"],
                rows: [
                    ["Weekday, Monday to Thursday", "4:30 - 7:00 PM", "5:30 - 8:00 PM"],
                    ["Weekend, Saturday and Sunday", "4:30 - 8:30 AM", "5:30 - 9:30 AM"],
                ],
            },
            { k: "p", r: ["Note that Monday to Thursday overlaps your working week only partly, since Sunday is a workday and Friday is not. In practice, most learners here find the weekday batch easier."] },
            { k: "h3", t: "Planning Around Ramadan" },
            { k: "p", r: ["Evening routines change in Ramadan. If iftar clashes with class, take the same lesson in another batch, or else repeat the module later through the 3-year Flexi Pass. Tell your mentor early, so your project deadlines can shift too."] },
            { k: "h3", t: "Studying from Alexandria and Beyond" },
            { k: "p", r: ["The course works the same from Alexandria, Mansoura, Assiut or the Canal cities, because nothing is in person. However, most centre and startup data jobs sit in Greater Cairo, so expect interviews there or remote ones."] },
            { k: "p", r: ["Until you move, remote projects for Cairo or foreign clients can bridge the gap. Either way, a GitHub portfolio does the travelling for you."] },
            { k: "h3", t: "Night Shifts at Global Centres" },
            { k: "p", r: ["Many Cairo centres serve clients in Europe and the Americas. So some teams work late or rotating shifts, which can clash with either batch."] },
            { k: "p", r: ["If your rota changes monthly, tell your counsellor before you enroll. Then you can plan which batch to follow each month, and use parallel batches or the Flexi Pass to fill gaps, rather than falling behind quietly."] },
            { k: "h3", t: "Writing for Clients Abroad" },
            { k: "p", r: ["In an offshoring role, your report often matters more than your notebook. That is because the client reads the summary, not the code."] },
            {
                k: "ul",
                items: [
                    [k("Start with the answer:"), " one sentence on what the data shows, then the evidence."],
                    [k("Name the uncertainty:"), " for example, say how sure the forecast is, and why."],
                    [k("Use plain charts:"), " one message per chart, labelled in full words, not column codes."],
                    [k("Close with next steps:"), " what you recommend, and what extra data would change your mind."],
                ],
            },
            { k: "p", r: ["You will practise this throughout the projects, since each one ends in a short written summary that your mentor reviews."] },
            { k: "h3", t: "Banking, Telecom and Public Data Work" },
            { k: "p", r: ["Outside the centres, Egyptian banks, telecom operators and government bodies also build data teams. Their work is usually local: Arabic customer data, branch or network reports, and fraud or churn models."] },
            { k: "p", r: ["These roles often expect stronger Arabic communication and closer knowledge of local rules. Therefore, if you aim there, pick the BFSI or marketing elective and build one fully Arabic project."] },
            { k: "h3", t: "A Portfolio for Cairo Panels" },
            { k: "p", r: ["Keep it short and specific. For instance, three projects can cover most Cairo interviews:"] },
            {
                k: "ol",
                items: [
                    ["A bilingual text classifier, with notes on how you handled mixed Arabic and English."],
                    ["A forecast or pricing model, explained in plain English with its error range."],
                    ["A GenAI assistant or agent, with a list of the questions it gets wrong."],
                ],
            },
            { k: "p", r: ["Then put all three on one page with a two-line summary each. That way, a recruiter at a global centre can judge you in under five minutes."] },
            { k: "h3", t: "From Your Current Role to a Data Role" },
            {
                k: "table",
                caption: "Moves people in Egypt often plan (sample routes only; your result depends on you and the market)",
                head: ["Starting point", "Target role", "Skills to stack"],
                rows: [
                    ["Support or service agent at a global centre", "Operations or text analyst", "SQL, NLP on tickets, dashboards"],
                    ["Software tester or developer", "ML engineer or data engineer", "Statistics, model tuning, Spark, LLMOps"],
                    ["Bank reporting or MIS staff", "Credit or risk analyst", "Python, classification, BFSI elective"],
                    ["Telecom sales or network staff", "Churn or customer analyst", "Churn models, segmentation, Power BI"],
                    ["Manufacturing or quality engineer", "Process or quality data analyst", "Time series, anomaly detection, manufacturing elective"],
                    ["Pharmacist or hospital admin", "Healthcare data analyst", "Statistics, dashboards, healthcare elective"],
                ],
            },
            { k: "h3", t: "Your Path Through the Modules" },
            { k: "p", r: ["Each batch publishes its own calendar, so the steps below are approximate. Even so, they show how your portfolio grows in Egypt's context:"] },
            {
                k: "ol",
                items: [
                    [k("Weeks 1-6:"), " induction and Python, ending with a script that cleans a messy ticket or sales export."],
                    [k("Around months 2-3:"), " ML foundations and a small neural network on bilingual review data."],
                    [k("Around month 4:"), " generative AI, with a knowledge assistant built on public service manuals."],
                    [k("Around month 5:"), " agents, such as one that drafts a weekly client status note and then checks it."],
                    [k("Around months 6-7:"), " statistics, forecasting and an Arabic-English text classifier."],
                    [k("Final stretch:"), " Power BI, SQL, Spark and a capstone in your chosen elective."],
                ],
            },
            { k: "h3", t: "Reading a Cairo Data Job Post" },
            {
                k: "ul",
                items: [
                    [k("\"Client-facing\" or \"stakeholder\":"), " a global centre role, so expect English interviews and questions on how you explain results."],
                    [k("Python, scikit-learn, model deployment:"), " a modelling role; lead with a tested model and its write-up."],
                    [k("Power BI, SQL, reporting:"), " an analyst role, where a clean dashboard project fits best."],
                    [k("Arabic NLP:"), " a text role; therefore show your bilingual classifier from the text module."],
                ],
            },
            { k: "p", r: ["Apply when you meet the core tasks. After all, lists of tools are usually wish lists, not hard filters."] },
            { k: "h3", t: "Interview Practice for Global Centres" },
            {
                k: "ol",
                items: [
                    ["First, explain one project in English in two minutes, starting with the business result."],
                    ["Then write SQL for joins and window functions under time pressure."],
                    ["Next, walk through how you checked a model for bias or data leakage."],
                    ["Finally, describe a time you worked with a team in another time zone."],
                ],
            },
            { k: "p", r: ["Career Service Pro's mock interviews let you rehearse each answer with feedback before the real panel."] },
            { k: "h3", t: "Project Ideas with an Egyptian Angle" },
            { k: "p", r: ["Your capstone can follow your elective. For example, these are ideas you could build with public or synthetic data:"] },
            {
                k: "cards",
                items: [
                    { icon: "file", title: "Arabic review sentiment", body: "Score Arabic and English product reviews for an e-commerce or telecom brand." },
                    { icon: "zap", title: "Tourism demand forecast", body: "Predict seasonal hotel or attraction visits with time series models." },
                    { icon: "layers", title: "Port and freight dashboard", body: "Track shipment delays and costs in Power BI for a supply chain elective." },
                    { icon: "brain", title: "SME loan scoring", body: "Score small-business loans with features a credit officer can follow." },
                    { icon: "cpu", title: "Factory quality alerts", body: "Spot defects early from production sensor data." },
                    { icon: "rocket", title: "Bilingual help assistant", body: "A RAG tool that answers from Arabic and English service guides." },
                ],
            },
            { k: "h3", t: "Mariam's Path" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Mariam, 26, handles customer escalations at a global service centre in New Cairo. She joins the weekday batch, because her shift ends at 4:00 PM, and she picks the marketing elective."] },
            { k: "p", r: ["By month four she has an assistant that answers from service manuals. Then, by month seven, she has a bilingual ticket classifier, and her capstone segments customers for a telecom brand on synthetic data."] },
            { k: "p", r: ["Finally, she practises explaining the classifier in English mock interviews and applies to analytics teams at global centres in Cairo."] },
            { k: "h3", t: "Paying the Fee from Egypt" },
            { k: "p", r: ["The program is priced in rupees, so what you pay in Egyptian pounds depends on the day's rate. Accordingly, the fee section estimates it in dollars and pounds, including a 7% conversion fee."] },
            { k: "p", r: ["Learners abroad will also see a $1,700 one-time price. So before paying, confirm which figure applies, and which card or bank transfer works best from Egypt."] },
            { k: "h3", t: "A Pre-Enrolment Checklist" },
            {
                k: "ul",
                items: [
                    [k("Calendar:"), " check the class times in both winter and summer time against your shifts."],
                    [k("Sunday mornings:"), " if you choose the weekend batch, plan how you will reach work after class."],
                    [k("Language:"), " be ready to present projects in English, while Arabic data skills are a bonus."],
                    [k("Targets:"), " save three Cairo job posts and list the skills each one asks for."],
                ],
            },
            { k: "p", r: ["Then sit in on a demo class, so you see the pace and meet a mentor before committing."] },
            { k: "h3", t: "Tourism, Logistics and Seasonal Data" },
            { k: "p", r: ["Egypt's economy moves with the seasons: tourist arrivals, Ramadan shopping and summer travel all shift demand. Hence forecasting is one of the most useful skills you can show a local employer."] },
            { k: "p", r: ["Shipping and logistics work adds route, delay and cost data. So if you come from transport or trade, a supply chain capstone with a delay forecast is a strong choice."] },
            { k: "h3", t: "Quick Answers for Learners in Egypt" },
            {
                k: "ul",
                items: [
                    [k("Will my English be good enough?"), " Classes are in English, and mentors explain slowly when asked. Meanwhile, project write-ups give you steady practice."],
                    [k("Can I use Arabic datasets?"), " Yes. In fact, the text module and your capstone both welcome Arabic or bilingual data."],
                    [k("Does summer time change my batch?"), " No, your batch stays the same; only the local clock time moves one hour later."],
                    [k("Is a job promised?"), " No. Instead, Career Service Pro supports your search with mock interviews and referrals."],
                ],
            },
            { k: "note", r: ["We cite the publisher beside each Egyptian pound figure, headcount and date above. They show the state of Egypt's market, not what Learnbay learners earned, and they promise no job."] },
        ],
    },
    genai: {
        h2: "GenAI in This Program, for Learners in Egypt",
        body: [
            ["Global centres in Cairo now ship LLM features for clients abroad. Therefore the GenAI module trains you in prompts, embeddings, LangChain and LlamaIndex retrieval and fine-tuning, along with safe handling of client data."],
            [
                "Next come agents built on AutoGen, CrewAI and LangGraph. If you want more context first, read ",
                link("agentic AI's effect on data science careers", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                ".",
            ],
        ],
    },
    salary: {
        caption: "Greater Cairo yearly pay in Egyptian pounds for data and software roles (Levels.fyi, Dec 2026). Figures show the market; they are not Learnbay outcomes.",
        head: ["Role", "25th percentile", "Median", "75th percentile"],
        rows: [
            ["Data scientist, Greater Cairo", "EGP 334,000", "About EGP 648,000", "EGP 811,000"],
            ["Software engineer, Greater Cairo (370 salaries)", "EGP 336,565", "About EGP 539,000", "EGP 908,633"],
        ],
    },
    tools: { h2: "Tools You Will Use", lead: "tools on the program; for Cairo's global centres in particular, Python, SQL and cloud deployment matter most, while Spark helps with automotive and telecom data." },
    placement: {
        h2: "Placement Support for Learners in Egypt",
        lead: [
            "Upwards of 1,000 alumni had jobs waiting soon after the course. Then, for you, Career Service Pro unlocks at a 70% task and exam score and gives you:",
        ],
        bullets: ["Mock interviews for global centre and startup roles", "Resume building around your projects", "LinkedIn profiling", "Referrals through Learnbay's 350+ hiring partners"],
        jobsH2: "Which Data Science Jobs Suit Egyptian Learners?",
        jobsLead: ["After the program, aim your applications at roles such as:"],
        market: [
            { k: "p", r: ["In Egypt, global R&D and offshoring centres, banks, telecoms and startups lead the demand, mostly in Greater Cairo. Meanwhile, remote work for clients abroad is common in the centres."] },
            {
                k: "ul",
                items: [
                    [k("Valeo Egypt:"), " 3,000+ software engineers, with AI and data science work (", src("Valeo, read Dec 2026", VALEO), ")."],
                    [k("New centres:"), " Deloitte's Cairo hub and FPT's Cairo office (", src("ITIDA, Oct-Nov 2026", ITIDA), ")."],
                    [k("Verify first:"), " a counsellor can say which Learnbay hiring partners are taking candidates in Egypt or for remote work."],
                ],
            },
        ],
        salaryH3: "Data Scientist Salary in Egypt",
        salaryLead: [
            "In Greater Cairo, a data scientist's yearly total pay centres on about EGP 648,000, per Levels.fyi (",
            src("Levels.fyi, Dec 2026", LV_DS),
            "). Software engineers, for comparison, sit a little lower:",
        ],
        salaryNote: ["Levels.fyi samples lean toward global firms, so local company pay is often lower. In any case, these are market numbers, not what Learnbay learners earn."],
    },
    projects: {
        h2: "Real-Time Data Science Projects",
        intro: "Work through 12+ real-time projects across six domains, guided by industry mentors, plus capstones in your elective. Each completed capstone then earns an IBM project certificate.",
        pick: [0, 3, 2],
        demand: {
            h3: "Projects That Match Demand in Egypt",
            lead: ["Lead with the projects closest to the work Cairo employers do. Here, local signals sit beside the program's projects and modules:"],
            caption: "Egypt's demand signals beside the course projects (official and company pages; no Learnbay placement is implied)",
            head: ["Demand in Egypt", "Backed by", "Course project or module"],
            rows: [
                ["Automotive software and data", [src("Valeo Egypt", VALEO)], "BMW Used Car Price Optimization (pricing models), Statistics and ML"],
                ["Device and app data in R&D centres", [src("ITIDA, 2026", ITIDA)], "Samsung Health Monitor App (activity tracking from mobile data)"],
                ["Bilingual customer text", [src("Synapse Analytics", SYNAPSE)], "Amazon Customer Review Analysis (NLP), Advanced ML for text"],
                ["National data and talent push", [src("MCIT, AI Strategy 2025-2030", MCIT_AI)], "Domain elective capstone, Generative AI module"],
            ],
            source: ["Every signal above comes from an official or company page checked on 10 Dec 2026. It reflects where Egypt's demand sits, not a Learnbay hiring tie-up."],
        },
    },
    centre: {
        h2: "Learning Live Online from Egypt",
        body: [
            ["Egypt has no Learnbay centre; even so, you lose nothing. Classes, project reviews and mock interviews all run live online, on the Cairo times shown above."],
            ["Did Ramadan hours or a late shift cost you a session? Then catch it with a sister batch, transfer to a later one, or ask to change mentor."],
            ["Learnbay keeps its centres and labs in India only. Accordingly, the program asks for no travel at any stage."],
        ],
    },
    guidesIntro: "Mapping a data career from Cairo or Alexandria? Begin with these reads on comparing programs, building a roadmap and the roles that follow.",
    faq: [
        {
            q: "How much does the course cost in Egypt?",
            a: "The invoice reads ₹1,20,000 with 18% GST added, settled in a single rupee payment by card or internet banking. Since pound values change, the fee section estimates it at today's rate with a 7% conversion fee. A $1,700 price also appears for learners abroad, so check with a counsellor which one you pay.",
        },
        {
            q: "What are the class timings in Egypt?",
            a: "Between November and April, the weekday group meets 4:30-7:00 PM from Monday to Thursday, and the weekend group 4:30-8:30 AM on Saturday and Sunday. However, once Egypt moves its clocks forward in late April, add an hour until late October.",
        },
        {
            q: "Does Learnbay have a classroom in Cairo?",
            a: "No. Learnbay has no premises in Egypt at all. Rather, you log in from Cairo, Giza, Alexandria or any town with steady internet, and the full program reaches you there.",
        },
        {
            q: "Which companies hire data scientists in Egypt?",
            a: "Global R&D and service centres lead: Valeo Egypt lists 3,000+ software engineers with AI and data science work, and Deloitte and FPT have expanded in Cairo. Also, banks, telecoms and startups such as Synapse Analytics need data talent.",
        },
        {
            q: "What is a data scientist's salary in Egypt?",
            a: "Greater Cairo's data scientist median on Levels.fyi was close to EGP 648,000 a year in December 2026. Still, global firms dominate that sample, and it reflects the market, not Learnbay learners.",
        },
        {
            q: "Can I pay in instalments from Egypt?",
            a: "The standard route is one payment. Any instalment option depends on the promotion running when you join, so a counsellor confirms it. In addition, scholarships after a profile review reach 25%, and enrolling as a group of two or more lowers the price further.",
        },
        {
            q: "Will the course cover Arabic text data?",
            a: "The advanced text module teaches tokenising, embeddings, transformers and topic models, which apply to Arabic as well as English. So you can choose an Arabic or bilingual dataset for a project or your capstone.",
        },
        {
            q: "Do learners in Egypt get placement support?",
            a: "Yes. Score 70% in course tasks, and you get mock interviews, resume building and LinkedIn profiling. Then a counsellor shares which partners are hiring for roles in Egypt, although no course can guarantee a job.",
        },
    ],
    faqLabel: "Data Science Course in Egypt",
    faqSub: "Questions from learners in Egypt: the EGP estimate, Cairo class times, employers and salaries",
    courseDescription: "Live online data science training for Egypt, with batch times converted to Cairo time: 9 months on Python, statistics, ML, GenAI and agents, Arabic and English text data, BI and Spark, with 12+ real-time projects, IBM certificates and placement assistance.",
    closing: {
        title: "See your skill gap in 10 minutes, then decide.",
        body: "The short test measures your skills against what Cairo's global centres and startups ask for. Would you rather talk first? In that case, call or WhatsApp a counsellor.",
        related: ["Torn between several programs? Our guide on ", link("how to choose a data science program", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), " lays out the checks."],
    },
    areasLede: "Learners join the live online classes from Cairo, Giza, Alexandria and across Egypt.",
    sources: [
        `${ITIDA} | ITIDA: Digital Egypt Offshoring Strategy 2022-2026 (triple offshoring revenues); Deloitte Cairo hub $110M plan (25 Oct 2026); FPT Cairo office, 500 staff target (13 Nov 2026); Noventiq to double Egypt workforce (3 Dec 2026); AI public finance hackathon (25 Nov 2026); 1,500+ startups, $2.1B+ VC (2026 report) | 10 Dec 2026`,
        `${VALEO} | Valeo Egypt: Cairo software R&D since 2005 (25 engineers then), 3,000+ software engineers, AI, data science, 50% of Valeo's global software | 10 Dec 2026`,
        `${MCIT_AI} | MCIT: National AI Strategy, Second Edition 2025-2030, six pillars | 10 Dec 2026`,
        `${SYNAPSE} | Synapse Analytics: agentic credit decisioning; Egypt among client markets; Arabic and English document reading and eKYC | 10 Dec 2026`,
        `${LV_DS} | data scientist, Greater Cairo: median total pay EGP 648K/yr, 25th EGP 334K, 75th EGP 811K, 90th EGP 1.28M (updated 10 Dec 2026) | 10 Dec 2026`,
        `${LV_SWE} | software engineer, Greater Cairo: median EGP 539K/yr, 370 salaries, 25th EGP 336,565, 75th EGP 908,633 (updated 10 Dec 2026) | 10 Dec 2026`,
        `${DST} | Egypt summer time 2026: 24 Apr to 29-30 Oct; next change 30 Apr 2027; EET UTC+2 / EEST UTC+3 (zone page) | 10 Dec 2026`,
        `${WEEK} | Egypt: working week Sunday-Thursday, weekend Friday-Saturday | 10 Dec 2026`,
    ],
};
export const applyCountry = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
