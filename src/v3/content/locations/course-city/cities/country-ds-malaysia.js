import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Malaysia: the LIVE URL /datascience/malaysia/data-science-course-training-in-malaysia, moved
 * onto the course-city kit as a country page (client, 10 Dec 2026). Live online only, taught from India in IST: the
 * page states batch times in Malaysia time (MYT, UTC+8, no daylight saving), makes no classroom or lab claim in
 * Malaysia, and shows the INR fee with a USD / MYR conversion tab (client rule, 4 Dec 2026). The live "$1700" fee
 * figure stays (listedFee). Sells the Data Science and GenAI Program (course-ds.ts); partner: IBM only.
 *
 * Live claims (data/datascience__malaysia__data-science-course-training-in-malaysia.json, read 10 Dec 2026)
 * CARRIED
 * - "In collaboration with IBM"; two IBM certificates (course completion and project): kit certificates.
 * - GenAI-rich syllabus with Python, SQL, statistics, ML, NLP, Power BI, Tableau, big data: syllabus.
 * - Computer science and non-technical learners can both enroll; extra classes for non-IT learners: who, FAQ.
 * - Six months of work experience for placement support; Career Service Pro (70%, six 1:1 mock interviews, resume,
 *   LinkedIn, 350+ hiring partners): placement.
 * - Domain electives (BFSI, HR, Marketing, Manufacturing, Healthcare, Supply Chain); group projects with a mentor; BYOP.
 * - 1000+ alumni started working after the course; 300+ project lead / manager moves after the Managers program.
 * - $1700 fee figure: kept beside the INR fee (country.listedFee), one-time payment by internet banking or card.
 * LEFT OUT
 * - "A data scientist in Malaysia on average earns MYR 15,000 per month": no source on the live page, and the only
 *   public figure read today is far lower (Levels.fyi: median total pay MYR 78.6K a year, about MYR 6,549 a month, from
 *   15 reports). Replaced with the sourced figure and its small sample stated. FLAG
 * - "Best" in title and H1: no superlatives (brief).
 * - Placement support "three years" and "1 year" (the live page says both): left out until the client confirms. FLAG
 * - Classroom / hybrid modes: Learnbay has no centre in Malaysia.
 * - No-cost EMI, interest-free loan with Aadhaar, PAN and payslips, early-bird and group discounts: the live fee block is
 *   a one-time payment; up to 25% scholarship on profile review is kept. FLAG
 * - "R", "Data Structures and Algorithms": not in the program's current modules.
 * - No HRD Corp claimable status or other Malaysian levy funding is claimed: none is published for this program. FLAG
 * - Visa / work-pass programs (MDEC FTMS) not mentioned: the page stays visa-neutral.
 *
 * Sources read 10 Dec 2026 are in COPY.sources. Salary figures are market data, never Learnbay outcomes. Malaysian pay
 * samples on Levels.fyi are small (15 and 17 reports for data roles); the page says so. FLAG: the client may supply a
 * larger Malaysian salary survey (JobStreet, Hays) that could not be read today (403 / sign-in walls).
 */
// Levels.fyi, Data Scientist, Malaysia, read 10 Dec 2026: median total pay MYR 78.6K a year (MYR 6,549 a month), 15
// reports; 25th MYR 60,149, 75th MYR 120,086, 90th MYR 143,177
const LEVELS_DS = "https://www.levels.fyi/t/data-scientist/locations/malaysia";
// Levels.fyi, Data Analyst, Malaysia, updated 10 Dec 2026: median MYR 77K (about MYR 6,420 a month), 17 reports; 25th
// MYR 58,174, 75th MYR 87,491, 90th MYR 163,920
const LEVELS_DA = "https://www.levels.fyi/t/data-analyst/locations/malaysia";
// Levels.fyi, Software Engineer, Malaysia, read 10 Dec 2026: median MYR 94.9K (MYR 7,911 a month), 152 reports; Kuala
// Lumpur median MYR 108,307; top-paying names include Bybit, Grab, MoneyLion, Intel, Dell
const LEVELS_SWE = "https://www.levels.fyi/t/software-engineer/locations/malaysia";
// AI Malaysia / National AI Office (NAIO), read 10 Dec 2026: national agency under the Ministry of Digital; AI Nation
// 2030; National AI Action Plan 2026-2030; focus areas healthcare, transport, agriculture, public services, education,
// MSMEs; AI Code of Ethics
const NAIO = "https://ai.gov.my/";
// Grab careers, Malaysia, read 10 Dec 2026: Grab was founded in Malaysia in 2013; Kuala Lumpur office; teams include
// engineering, data science and data analytics
const GRAB = "https://www.grab.careers/en/locations/malaysia/";
// Microsoft News Centre Asia, 2 May 2024: US$2.2 billion over four years in cloud and AI in Malaysia, its largest in 32
// years there; AI skilling for an additional 200,000 people in Malaysia
const MSFT = "https://news.microsoft.com/apac/2024/05/02/microsoft-announces-us2-2-billion-investment-to-fuel-malaysias-cloud-and-ai-transformation/";
// Wikipedia, Workweek and weekend: most Malaysian states work Monday to Friday; Kedah, Kelantan and Terengganu work
// Sunday to Thursday; Johor moved to a Saturday-Sunday weekend from 1 January 2025
const WEEK = "https://en.wikipedia.org/wiki/Workweek_and_weekend";
const DS_HUB = "/datascience/data-science-course-training-in-india";
const MANAGERS = "/datascience/data-science-ai-for-managers";
export const DS_MALAYSIA_COUNTRY = {
    course: "ds",
    place: "malaysia",
    slug: "data-science-course-training-in-malaysia",
    city: "Malaysia",
    key: "malaysia",
    locality: "Kuala Lumpur",
    region: "Kuala Lumpur",
    centre: null,
    title: "Data Science Course in Malaysia with IBM Certificates",
    description: "Data science course in Malaysia, live online in MYT: 9 months of Python, SQL, ML and GenAI with IBM certificates. Weekend classes start 10:30 AM.",
    ogDescription: "Live online data science for Malaysian professionals: Python, SQL, statistics, machine learning and GenAI over 9 months, weekend classes from 10:30 AM MYT, domain projects, IBM certificates and an MYR fee estimate.",
    keywords: ["data science course in Malaysia", "data science course Malaysia", "data science course Kuala Lumpur", "online data science course Malaysia", "data science course fees Malaysia"],
    updated: "2026-12-10",
    h1: "Data Science Course in Malaysia",
    h1Span: "Live Online in Malaysia Time, with IBM",
    reviewShuffle: 107,
    country: {
        name: "Malaysia",
        currencies: ["USD", "MYR"],
        zone: {
            label: "Malaysia time",
            weekday: "10:30 PM - 1:00 AM MYT",
            weekend: "10:30 AM - 2:30 PM MYT",
            note: "Malaysia time is UTC+8 all year, 2 hours 30 minutes ahead of India. Weekday classes run late at night; weekend classes fall at midday on Saturday and Sunday.",
        },
        listedFee: "$1,700 (one-time payment)",
        oneTime: 1,
        collab: ["ibm"],
    },
};
const C = DS_MALAYSIA_COUNTRY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Live Online for Malaysia",
        lede: [
            "Join a ",
            k("data science course in Malaysia"),
            " that fits around work: live online classes at midday on Saturday and Sunday, a mentor who reviews your code, and projects in Python, SQL, machine learning and GenAI.",
        ],
    },
    answer: "Learnbay runs its data science course in Malaysia as the Data Science and GenAI Program, a 9-month live online course. You study Python, SQL, statistics, machine learning, GenAI and Power BI, with weekend classes from 10:30 AM to 2:30 PM MYT. It costs ₹1,20,000 + GST, billed in INR, and awards IBM certificates.",
    about: {
        h2: "Data Science Course in Malaysia: Program at a Glance",
        intro: [
            "There is no Learnbay classroom in Malaysia, so the program comes to you live online. You still learn in a batch of 25, with a mentor checking your work. Plan to leave with three pieces of proof:",
        ],
        outcomes: [
            { icon: "layers", title: "A business dashboard", body: "Built in Power BI on data you first cleaned with SQL and Python." },
            { icon: "brain", title: "A tested prediction model", body: "With accuracy, errors and business impact explained simply." },
            { icon: "rocket", title: "A GenAI helper", body: "A RAG tool that answers questions from your own documents." },
        ],
        note: [
            k("Malaysia context:"),
            " the National AI Office is steering the country toward its AI Nation 2030 goal under a National AI Action Plan for 2026 to 2030 (",
            src("NAIO, Dec 2026", NAIO),
            ").",
        ],
        careerH2: "Is Data Science a Smart Move in Malaysia?",
        career: [
            [
                "It can be, as long as your expectations rest on real figures. Self-reported pay for Malaysian data scientists has a median of MYR 78,600 a year in total, about MYR 6,549 a month (",
                src("Levels.fyi, Dec 2026", LEVELS_DS),
                ").",
            ],
            [
                "That sample holds only 15 reports, so treat it as a rough marker. Still, it sits well above many reporting jobs, and the upper quarter passes MYR 120,000. Moving up depends on modelling skill and domain depth, which is what the course builds.",
            ],
        ],
        stats: [
            { value: "MYR 6,549", label: "median monthly total pay, data scientists (Levels.fyi, 15 reports)" },
            { value: "200,000", label: "people Microsoft pledged to train in AI skills in Malaysia" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `Pay and skilling figures refer to Malaysia's wider market; Learnbay did not produce them. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Batch Options in Malaysia Time",
        intro: "There are two schedules on one syllabus. Malaysia is 2 hours 30 minutes ahead of India, so the weekend batch lands at midday, while the weekday batch ends around 1:00 AM. For most learners, weekends are the practical choice.",
        weekday: ["Monday to Thursday nights, roughly 10 live hours a week", "Fits late shifts and natural night owls", "Backup classes in another batch when you miss one"],
        weekend: ["Saturday and Sunday from 10:30 AM, roughly 8 live hours a week", "Keeps weeknights open for work and family", "Project sessions with your mentor group"],
        third: ["Every class, review and mock interview is online, wherever you live in Malaysia", "Batch, timing or mentor change on request"],
    },
    join: {
        h2: "Enrolling from Malaysia: Step by Step",
        steps: [
            [k("Chat with a counsellor:"), " by phone or WhatsApp; ask about modules, the rupee fee and the batch that suits Malaysian hours."],
            [k("Sit the skill-gap test:"), " ten minutes, online, to place you on the syllabus."],
            [k("Get a profile review:"), " your background decides the plan and whether a scholarship, at most 25%, applies."],
            [k("Pay and lock your seat:"), " ₹1,20,000 + GST in one payment by internet banking or card. First, look at today's MYR estimate in the fee section."],
        ],
        hours: "On Saturday and Sunday, class starts at 10:30 AM MYT and ends at 2:30 PM. From Monday to Thursday, it starts at 10:30 PM MYT and ends at 1:00 AM. Also set aside a few hours each week for projects.",
    },
    why: {
        h2: "Why Choose Learnbay for Data Science in Malaysia?",
        intro: [
            [
                "Above all, because you build and defend real work. This ",
                k("online data science course in Malaysia"),
                " asks you to finish 8 to 15 live industry projects plus 2 to 3 capstones, and a mentor signs off every one.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Mentor-checked projects", body: "Group work under a project mentor, then a capstone in your field." },
            { icon: "layers", title: "Six electives", body: "BFSI, healthcare, manufacturing, supply chain, HR or marketing." },
            { icon: "users", title: "25 per batch", body: "A batch small enough for your questions to get answered." },
            { icon: "infinity", title: "Three-year Flexi Pass", body: "Busy season at work? Pick up the same module again in a later live batch." },
            { icon: "briefcase", title: "Career Service Pro", body: "Six 1:1 mock interviews, a sharper CV and LinkedIn feedback." },
            { icon: "award", title: "IBM certificates", body: "IBM course completion and a capstone project certificate." },
        ],
        whoH3: "Who Enrolls from Malaysia?",
        who: [
            { icon: "cpu", title: "IT and shared-services staff", body: "Engineers, testers and support analysts moving into data work." },
            { icon: "briefcase", title: "Finance and operations people", body: "Accountants, planners and MIS owners who want models, not only reports." },
            { icon: "brain", title: "Non-technical graduates", body: "Any degree works; Python starts at zero with extra classes." },
        ],
        whoMore: [
            "If you manage the people who do data work, ",
            link("Data Science and AI for Managers", MANAGERS),
            " fits better. More than 300 learners moved into data science project lead or manager jobs after it.",
        ],
        fitH3: "Does This Course Fit Your Life in Malaysia?",
        fit: {
            yes: ["Saturday and Sunday middays are mostly open for you", "You can commit 8-10 hours a week", "You want projects you can show at interviews", "You have 6+ months of work experience (for placement support)"],
            no: ["You need an HRD Corp claimable course", "You want classes in a Malaysian classroom", "You expect a guaranteed job"],
        },
        vsH3: "How It Differs from Self-Paced Courses",
    },
    domain: {
        h2: "Picking an Industry Elective as a Malaysian Learner",
        intro: ["Start from the sector you know. In Malaysia, manufacturing and electronics, banking and Islamic finance, and logistics all use data heavily, so those electives travel well. A counsellor helps you weigh the choice, 1:1."],
    },
    cert: { h2: "Certificates You Earn from Malaysia", lead: "Two certificates, issued online and identical for every learner:" },
    syllabus: {
        h2: "Data Science Syllabus for 2027",
        intro: "Ten modules take you from first Python lines through statistics and machine learning to GenAI, agents, dashboards, databases and Spark. Expand a module to see its chapters.",
        bodies: [
            "Mentor introductions, tool installs and a look at data roles in Malaysian firms.",
            "Python basics up to OOP and regex, then Pandas, NumPy and charts on Malaysian trade tables.",
            "Core machine learning, neural networks and NLP up to BERT, the base under modern GenAI.",
            "LLMs hands-on: prompting, Hugging Face, RAG with LangChain, fine-tuning, image models and Azure OpenAI.",
            "Multi-step agents: AutoGen, CrewAI, LangGraph, the MCP protocol, and hosting on AWS Bedrock.",
            "Probability, sampling, tests and EDA, then regression, classification, clustering and forecasting.",
            "Language data: embeddings, transformers, sequence models, topic modelling and evaluation.",
            "Excel analysis, then Power BI with DAX and Tableau for reports a manager acts on.",
            "SQL for analysis, joins through window functions, and MongoDB for flexible records.",
            "Hadoop and Spark for factory, telco and transaction data at scale.",
        ],
    },
    local: {
        h2: "Malaysia's Data Science Scene: Pay, Plans and Your Week",
        blocks: [
            { k: "p", r: ["Planning a switch into data from Malaysia raises three questions: what the work pays, who hires, and how live classes from India fit your week. Each one is answered below, with sources."] },
            { k: "h3", t: "What Data Roles Pay in Malaysia" },
            { k: "p", r: ["In fact, public Malaysian pay data for data roles is thin. The figures below come from self-reported total pay, so read the sample sizes before you rely on them:"] },
            {
                k: "table",
                caption: "Self-reported total pay in Malaysia, Dec 2026 (Levels.fyi; small samples; market figures, not Learnbay outcomes)",
                head: ["Role", "Median a year", "About a month", "Reports"],
                rows: [
                    ["Data Scientist", "MYR 78,600", "MYR 6,549", "15"],
                    ["Data Analyst", "MYR 77,000", "MYR 6,420", "17"],
                    ["Software Engineer", "MYR 94,900", "MYR 7,911", "152"],
                ],
            },
            { k: "p", r: ["The software engineer figure has the largest sample, so it is the most reliable anchor (", src("Levels.fyi, Dec 2026", LEVELS_SWE), "). Data roles at large firms tend to track it closely."] },
            { k: "h3", t: "Why We Changed the Old Salary Figure" },
            { k: "p", r: ["An earlier version of this page said a Malaysian data scientist earns MYR 15,000 a month on average. However, it gave no source, and the public data we could check points much lower."] },
            { k: "p", r: ["So we replaced it. The data scientist median we found is about MYR 6,549 a month, while the upper quarter starts near MYR 10,000 a month (", src("Levels.fyi, Dec 2026", LEVELS_DS), "). Senior roles can earn more, but that is not the typical case."] },
            { k: "h3", t: "Kuala Lumpur and Beyond" },
            { k: "p", r: ["As a rule, pay is higher in the capital. For software engineers, the Kuala Lumpur median is MYR 108,307 a year, against MYR 94,900 nationally (", src("Levels.fyi, Dec 2026", LEVELS_SWE), ")."] },
            { k: "p", r: ["That said, data work is not only in KL. Penang's electronics plants, Johor's logistics hubs and shared-services centres across the Klang Valley also need analysts. Because the course is online, you can study from any of them."] },
            { k: "h3", t: "Firms That Show Malaysia's Data Demand" },
            {
                k: "table",
                caption: "Public signals of data and AI demand in Malaysia (named, dated sources; not Learnbay hiring partners)",
                head: ["Organisation", "What the source says", "Source"],
                rows: [
                    ["Grab", "Founded in Malaysia in 2013; KL teams include data science and data analytics", [src("Grab Careers, Dec 2026", GRAB)]],
                    ["Microsoft", "US$2.2 billion for cloud and AI in Malaysia over four years", [src("Microsoft, May 2024", MSFT)]],
                    ["National AI Office", "National AI Action Plan 2026-2030 toward AI Nation 2030", [src("NAIO, Dec 2026", NAIO)]],
                    ["Bybit, MoneyLion, Intel, Dell", "Among top-paying names for Malaysian software engineers", [src("Levels.fyi, Dec 2026", LEVELS_SWE)]],
                ],
            },
            { k: "p", r: ["Together these show where demand comes from: platforms, cloud, fintech and electronics. Therefore your elective and capstone should point at one of them."] },
            { k: "h3", t: "What the National AI Push Means for Learners" },
            { k: "p", r: ["To start, the National AI Office sits under the Ministry of Digital and leads the AI Nation 2030 agenda (", src("NAIO, Dec 2026", NAIO), "). Its applied focus areas include healthcare, transport, agriculture, public services, education and small businesses."] },
            { k: "p", r: ["For you, that list is a map of future projects. For example, a forecasting model for clinic demand, or a dashboard for a farm co-operative, speaks directly to stated national priorities."] },
            { k: "h3", t: "The Microsoft Investment and Skills" },
            { k: "p", r: ["In May 2024 Microsoft announced US$2.2 billion for cloud and AI infrastructure in Malaysia, its largest investment there in 32 years (", src("Microsoft, May 2024", MSFT), "). It also pledged AI skills training for an additional 200,000 people."] },
            { k: "p", r: ["More cloud capacity means more firms running data work locally. Meanwhile, wider basic AI training raises the floor, so employers will look for people who go beyond the basics. In short, depth is the differentiator."] },
            { k: "h3", t: "Your Week on Malaysia Time" },
            { k: "p", r: ["Classes are scheduled in India time, which runs two and a half hours behind Malaysia. As a result, the Saturday and Sunday sessions begin at 10:30 in the morning here and wrap up by 2:30 in the afternoon, which leaves time for lunch with family."] },
            { k: "p", r: ["By contrast, the Monday to Thursday sessions start at 10:30 at night and close after midnight."] },
            { k: "p", r: ["Check your state's weekend first. Most states work Monday to Friday, but Kedah, Kelantan and Terengganu work Sunday to Thursday, while Johor moved to a Saturday-Sunday weekend in 2025 (", src("Wikipedia, read Dec 2026", WEEK), ")."] },
            { k: "p", r: ["So if you live in one of those three states, the Sunday class falls on a working day. In that case, ask a counsellor how to cover Sunday sessions with backup classes before you enroll."] },
            { k: "h3", t: "A Weekend Rhythm That Works" },
            {
                k: "ul",
                items: [
                    [k("Saturday, 10:30 AM:"), " the first live class; bring questions from the week."],
                    [k("Saturday afternoon:"), " a short break, then one hour on the new assignment."],
                    [k("Sunday late morning:"), " class two, which usually turns into hands-on build time."],
                    [k("One weeknight:"), " ninety minutes to finish code and post doubts to your mentor."],
                ],
            },
            { k: "p", r: ["Also guard these hours during festive seasons such as Hari Raya and Chinese New Year. If a long holiday clashes, the Flexi Pass lets you repeat a module live later."] },
            { k: "h3", t: "From Your Present Role to a Data Role" },
            {
                k: "table",
                caption: "Common starting points in Malaysia and a realistic first target (examples only; results differ)",
                head: ["You work as", "A sensible next role", "Course parts to stress"],
                rows: [
                    ["MIS or reporting executive", "Data analyst", "SQL, Power BI with DAX, Python basics"],
                    ["Process or quality engineer in a plant", "Manufacturing data analyst", "Statistics, forecasting, the manufacturing elective"],
                    ["Bank operations or credit officer", "Risk or credit analyst", "Classification, SQL, the BFSI elective"],
                    ["Shared-services finance analyst", "Finance or FP&A analyst", "Forecasting, dashboards, Excel to Python"],
                    ["Software or QA engineer", "Data or ML engineering role", "Big data with Spark, tuning, shipping models"],
                    ["Fresh graduate, any degree", "Entry-level reporting analyst", "Basic coding, then one dashboard and one model"],
                ],
            },
            { k: "h3", t: "A Nine-Month Path, Roughly" },
            { k: "p", r: ["In practice, every batch publishes its own calendar, so these bands are estimates. Even so, they show how the skills stack up month by month."] },
            {
                k: "table",
                caption: "Approximate order of modules (your batch calendar is final)",
                head: ["Around", "Modules", "Something to show"],
                rows: [
                    ["Month 1", "Induction, Python for GenAI", "Clean charts from a public dataset"],
                    ["Months 2-3", "Foundation for GenAI", "A palm-oil yield classifier with its errors explained"],
                    ["Months 3-4", "Generative AI", "A chatbot grounded in files you pick"],
                    ["Month 5", "Agentic AI", "An agent that uses a tool to finish a task"],
                    ["Months 6-7", "Statistics, ML and text models", "A sales forecast and a Malay-English review study"],
                    ["Months 8-9", "Dashboards, databases, Spark and the capstone", "A management report plus your elective capstone"],
                ],
            },
            { k: "h3", t: "Reading a Malaysian Data Job Ad" },
            {
                k: "ul",
                items: [
                    [k("Language line:"), " many ads ask for English and Bahasa Malaysia, and some for Mandarin; note which you can offer."],
                    [k("Regional scope:"), " \"SEA\" or \"APAC\" means data from several countries, so expect mixed currencies."],
                    [k("Tool list:"), " SQL, Excel and Power BI point to analyst work; Python, Spark and cloud point to data science."],
                    [k("Must-haves versus nice-to-haves:"), " apply when you meet the core list rather than every line."],
                ],
            },
            { k: "p", r: ["First, save five ads you want and highlight the skills. After a few weeks, compare them with your progress. Then spend extra practice time on the two skills that appear in every ad."] },
            { k: "h3", t: "Preparing for Interviews in Malaysia" },
            {
                k: "ol",
                items: [
                    ["Practise SQL by hand: joins, grouping and window functions under a timer."],
                    ["Prepare a five-minute walk-through of your capstone, from question to result."],
                    ["Explain one model's errors in ringgit or hours saved, not just accuracy."],
                    ["Have a clear answer on handling personal data responsibly."],
                ],
            },
            { k: "p", r: ["You will practise all four in Career Service Pro, which includes six one-to-one mock rounds. After each round, a reviewer tells you what to tighten."] },
            { k: "h3", t: "Working Remotely from Malaysia" },
            { k: "p", r: ["Some Malaysian data professionals work for regional or overseas teams. Because Malaysia shares UTC+8 with Singapore and sits close to Indian and Australian hours, the overlap is practical."] },
            { k: "p", r: ["Still, remote roles expect strong written English, tidy notebooks and clear dashboards. In practice, the course builds these habits, since every project goes to a mentor you meet only online."] },
            { k: "h3", t: "Project Ideas with a Malaysian Angle" },
            { k: "p", r: ["Let your elective steer the capstone. The ideas below run on open or synthetic data and are starting points only, not earlier learners' projects:"] },
            {
                k: "cards",
                items: [
                    { icon: "cpu", title: "Wafer yield predictor", body: "Model defect rates from synthetic sensor data, as electronics plants do." },
                    { icon: "zap", title: "Food delivery demand", body: "Forecast orders by hour and rain, the way platforms plan riders." },
                    { icon: "file", title: "Loan default scorecard", body: "A BFSI classifier with features a credit team can follow." },
                    { icon: "layers", title: "Palm oil price drivers", body: "A regression on public commodity data, explained in Power BI." },
                    { icon: "brain", title: "Bilingual review themes", body: "Topic models over English and Malay product reviews." },
                    { icon: "rocket", title: "Circular lookup bot", body: "Retrieval over public agency circulars, citing the paragraph it used." },
                ],
            },
            { k: "h3", t: "Before You Pay: A Malaysia Checklist" },
            {
                k: "ol",
                items: [
                    ["Confirm your state's weekend and test the class slot for four weeks."],
                    ["Look up today's ringgit estimate in the fee section, and ask your counsellor to confirm the exact charge."],
                    ["Name the industry you understand most deeply, since your elective and capstone follow from it."],
                    ["Note that no HRD Corp funding is claimed for this course, so budget for the fee yourself."],
                    ["Attend a demo class to judge the pace."],
                ],
            },
            { k: "h3", t: "One Malaysian Learner's Path" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Aiman, 30, is a process engineer at an electronics plant in Penang. He joins the weekend batch and picks the manufacturing elective, because his days already involve yield reports."] },
            { k: "p", r: ["By month four he has a RAG assistant over his plant's public safety guides. Next, his capstone predicts defects from synthetic sensor data. Finally, he rehearses explaining false alarms in a mock interview before applying for data roles in Penang."] },
            { k: "h3", t: "What Malaysian Learners Often Ask" },
            {
                k: "ul",
                items: [
                    [k("Is this an MQA-accredited qualification?"), " MQA accreditation does not apply here: you earn IBM certificates from skills training, not a Malaysian degree or diploma."],
                    [k("Can my employer claim it through HRD Corp?"), " No such status is claimed, so check with your HR team before assuming any funding."],
                    [k("Will I be placed in a Malaysian company?"), " Nobody can promise that. Your counsellor will, however, share which partner firms are hiring for Malaysian or remote openings."],
                    [k("Do I need a computer science degree?"), " No. Both technical and non-technical graduates join, and non-IT learners get extra classes."],
                ],
            },
            { k: "h3", t: "Staying on Track Through Busy Months" },
            { k: "p", r: ["Quarter-end in shared services and peak season in logistics can swallow weekends. So tell your mentor early, use backup classes in another batch, and ring-fence at least one weekend morning for study."] },
            { k: "p", r: ["A brief weekly log of finished work helps as well. Later, that log turns into interview stories, and in the meantime it shows your mentor where you need help."] },
            { k: "h3", t: "Bahasa, English and Mandarin Data" },
            { k: "p", r: ["Malaysian text data rarely arrives in one language. Customer chats mix Malay and English in a single sentence, and some reviews add Mandarin or Tamil. As a result, a model trained on clean English text often stumbles here."] },
            { k: "p", r: ["The advanced ML for text module helps because it teaches embeddings and transformers, which cope better with mixed language than word counts do. Moreover, a capstone that handles code-switched reviews is rare, so it makes a memorable portfolio piece."] },
            { k: "h3", t: "Manufacturing Analytics in Penang and Kulim" },
            { k: "p", r: ["Electronics plants in the north generate sensor, test and yield data every minute. Even so, much of it still ends up in spreadsheets reviewed once a week."] },
            { k: "p", r: ["That gap is where a data-minded engineer adds value fast. For instance, an early-warning model on test results can flag a drifting machine days before scrap rises. Therefore the manufacturing elective, paired with the statistics module, suits engineers already on the shop floor."] },
            { k: "h3", t: "Banking, Takaful and Islamic Finance" },
            { k: "p", r: ["Malaysia's finance sector includes conventional banks, Islamic banks and takaful operators. All of them score credit, watch for fraud and forecast cash, which are classic data science tasks."] },
            { k: "p", r: ["In addition, Shariah-compliant products bring their own rules, so domain knowledge matters. If you already work in this space, the BFSI elective lets you build a capstone that a risk head will understand at once."] },
            { k: "h3", t: "Shared-Services Centres as a Stepping Stone" },
            { k: "p", r: ["The Klang Valley hosts many regional shared-services and outsourcing centres. Typically, their finance and operations teams run large monthly reports by hand."] },
            { k: "p", r: ["Consequently, these centres are a natural first step into data work. Automate one recurring report with Python and SQL, then present the hours saved. In practice, that single win often opens an internal move into an analytics team."] },
            { k: "h3", t: "Open Data You Can Practise On" },
            { k: "p", r: ["Malaysia publishes a growing range of public data. In particular, the national open data portal and the Department of Statistics release tables on prices, trade, population and the labour force."] },
            { k: "p", r: ["Since anyone can download those tables, a hiring manager can verify your results. So a capstone on Malaysian prices or trade carries far more weight than a borrowed toy dataset."] },
            { k: "h3", t: "If You Live in Sabah or Sarawak" },
            { k: "p", r: ["East Malaysia uses the same time zone as the peninsula, so class times do not change. However, home internet can vary by area, so test a video call at 10:30 AM on a Saturday before you enroll."] },
            { k: "p", r: ["If your connection drops during a class, backup classes in another batch let you catch up. Meanwhile, remote data roles make it easier to build a career without moving to Kuala Lumpur."] },
            { k: "h3", t: "Respecting Personal Data in Malaysia" },
            { k: "p", r: ["Malaysia's Personal Data Protection Act sets rules for handling customer information. Accordingly, employers here like to see that a candidate already works carefully with personal records."] },
            { k: "p", r: ["In your projects, strip out IC numbers and phone numbers you do not need. Furthermore, write one line in each README explaining how you protected sensitive fields. That small step often sparks a good interview conversation."] },
            { k: "h3", t: "Balancing Study with Family Commitments" },
            { k: "p", r: ["Many Malaysian learners juggle work, children and caring for parents. Hence the midday weekend slot matters: you can join after breakfast and still have the evening for family."] },
            { k: "p", r: ["Even so, agree on study hours with your household before month one. Then protect them the way you would protect a work meeting. Learners who plan this early tend to reach the capstone without a scramble."] },
            { k: "h3", t: "Questions Worth Asking a Counsellor" },
            { k: "p", r: ["Before you pay, book a short call and ask direct questions. In particular, ask about the things that change your week, not only the syllabus."] },
            {
                k: "ul",
                items: [
                    ["Which batch suits someone in a state with a Friday-Saturday weekend?"],
                    ["How quickly do mentors return feedback on a project?"],
                    ["What happens if a festive holiday falls on two class weekends in a row?"],
                    ["Which partner companies are hiring now for Malaysian or remote roles?"],
                ],
            },
            { k: "p", r: ["Then compare the answers with this page. If anything differs, ask for it in writing; that way, both sides know exactly what was agreed."] },
            { k: "h3", t: "Ringgit, Rupees and the Final Charge" },
            { k: "p", r: ["The fee is set in Indian rupees, so the ringgit amount moves with the exchange rate. For that reason, the fee section shows an estimate using today's rate plus a 7% conversion fee."] },
            { k: "p", r: ["Your bank or card issuer may add its own charge, too. Therefore, check your card's foreign-currency fee before you pay, and keep the payment receipt for your records."] },
            { k: "note", r: ["All sources on this page were checked on 10 December 2026. Their numbers speak about Malaysia as a whole; they do not report what Learnbay learners earned, and no job is promised."] },
        ],
    },
    genai: {
        h2: "How GenAI Changes Data Science Work",
        body: [
            ["Malaysian teams increasingly pair classic models with LLMs. So you practise prompt design, embeddings, retrieval through LangChain and LlamaIndex, and fine-tuning, and you also learn when a simple model beats an LLM."],
            [
                "After that, you build agents with AutoGen, CrewAI and LangGraph, joined through MCP. For the career view, read ",
                link("what AI agents mean for a data career", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools You Will Use", lead: "tools in daily use at Malaysian firms: Excel, Python and SQL first, then Power BI, Spark, LLM frameworks and cloud deployment on AWS or Azure." },
    placement: {
        h2: "Placement Support for Malaysian Learners",
        lead: [
            "Career support opens when your assessments average 70% or higher. Across Learnbay, over 1,000 alumni began working straight after the course. Here is what Career Service Pro includes for Malaysian learners:",
        ],
        bullets: ["Six 1:1 mock interviews tied to your target role", "A CV rebuilt to lead with projects and results", "A review of your LinkedIn profile", "Introductions via 350+ hiring partners, where one recruits for your role"],
        jobsH2: "Which Data Science Jobs Suit Malaysian Learners?",
        jobsLead: ["Finish the program and these job titles become realistic targets:"],
        market: [
            { k: "p", r: ["No Malaysian placement record is claimed on this page. Rather, you get mock interviews, CV and portfolio help, and a counsellor names the hiring partners that recruit for Malaysian or remote roles. Public sources show where demand sits:"] },
            {
                k: "ul",
                items: [
                    [k("Platforms:"), " Grab, founded in Malaysia, runs data science and data analytics teams in Kuala Lumpur (", src("Grab Careers, Dec 2026", GRAB), ")."],
                    [k("Cloud and AI:"), " a US$2.2 billion Microsoft investment in Malaysian cloud and AI (", src("Microsoft, May 2024", MSFT), ")."],
                    [k("Policy:"), " a National AI Action Plan for 2026 to 2030 (", src("NAIO, Dec 2026", NAIO), ")."],
                ],
            },
        ],
        salaryH3: "Data Scientist Salary in Malaysia",
        salaryLead: [
            "Self-reported total pay for data scientists in Malaysia has a median of MYR 78,600 a year, about MYR 6,549 a month, from 15 reports (",
            src("Levels.fyi, Dec 2026", LEVELS_DS),
            "). By role:",
        ],
        salaryNote: ["These samples are small, so read them as rough markers. They are market figures, not Learnbay results; employer, city and seniority all shift the number."],
    },
    salary: {
        caption: "Self-reported median total pay in Malaysia, Dec 2026 (Levels.fyi; market figures, not Learnbay outcomes; small samples)",
        head: ["Role", "Median a year", "About a month", "25th to 75th percentile", "Reports"],
        rows: [
            ["Software Engineer", "MYR 94,900", "MYR 7,911", "MYR 62,209 - 137,747", "152"],
            ["Data Scientist", "MYR 78,600", "MYR 6,549", "MYR 60,149 - 120,086", "15"],
            ["Data Analyst", "MYR 77,000", "MYR 6,420", "MYR 58,174 - 87,491", "17"],
        ],
    },
    projects: {
        h2: "Practical Data Science Projects for Malaysian Learners",
        intro: "You work in small groups under a project mentor, and you can bring your own project. Your capstone can follow your elective, so it speaks to the sector you want.",
        pick: [3, 0],
        demand: {
            h3: "Projects in Demand in Malaysia",
            lead: ["Each program project below maps to a Malaysian sector with public evidence of data demand:"],
            caption: "Where Malaysian demand shows up, who says so, and which part of the course answers it",
            head: ["Malaysian sector", "Public signal (named, dated)", "Course project or module that fits"],
            rows: [
                ["Ride-hailing and delivery platforms", [src("Grab data science teams in KL, Grab Careers, Dec 2026", GRAB)], "Amazon Customer Review Analysis; advanced ML for text"],
                ["Electronics and devices", [src("Intel and Dell among top-paying names, Levels.fyi, Dec 2026", LEVELS_SWE)], "Samsung Health Monitor App (sensor data); manufacturing elective"],
                ["Fintech and banking", [src("Bybit and MoneyLion in pay data, Levels.fyi, Dec 2026", LEVELS_SWE)], "BFSI elective; statistics and ML (classification)"],
                ["Healthcare and public services", [src("NAIO applied AI focus areas, Dec 2026", NAIO)], "Healthcare elective; IBM HR Analytics for workforce data"],
                ["Pricing and resale markets", [src("Cloud and AI investment, Microsoft, May 2024", MSFT)], "BMW Used Car Price Optimization (price regression)"],
            ],
            source: ["Company and agency names are taken from the public sources linked. None of them is a Learnbay partner, client or recruiter because of this table."],
        },
    },
    centre: {
        h2: "Learning Live Online from Malaysia",
        body: [
            ["Learnbay has no centre in Malaysia, and the course does not rely on one. Classes, reviews and mock interviews run live online at the Malaysia times above."],
            ["Lost a weekend to a family event? Catch up in a parallel batch's backup class, or, with the Flexi Pass, slot into a later batch. Requests for a new timing or mentor are also accepted."],
            ["Learnbay's classrooms are in India, so Malaysian learners, like its other learners abroad, take the full program online."],
        ],
    },
    guidesIntro: "Still deciding between analytics and data science, or comparing programs? These guides cover choosing a course, interview skills and where data careers are going.",
    faq: [
        {
            q: "How much is the data science course fee in Malaysia?",
            a: "The program costs ₹1,20,000 plus 18% GST, billed in Indian rupees as one payment by card or internet banking. The fee section estimates the MYR and USD amount at today's rate plus a 7% conversion fee. The page also shows $1,700 for international learners; a counsellor confirms what you pay.",
        },
        {
            q: "What time are classes in Malaysia?",
            a: "The Saturday-Sunday batch meets 10:30 AM to 2:30 PM MYT. The Monday-Thursday batch meets 10:30 PM to 1:00 AM MYT. Because Malaysia never changes its clocks, these hours hold all year.",
        },
        {
            q: "Does Learnbay have a centre in Kuala Lumpur?",
            a: "No. Malaysian learners attend every class live online, and Learnbay's classrooms are in India.",
        },
        {
            q: "What does a data scientist earn in Malaysia?",
            a: "Levels.fyi, where employees post their own pay, puts the median at MYR 78,600 a year in total, roughly MYR 6,549 a month. Only 15 people reported, though, so read it as a rough guide. It reflects the market, not Learnbay outcomes.",
        },
        {
            q: "Is the course claimable under HRD Corp?",
            a: "HRD Corp claimable status is not stated for this program. Unless your employer confirms funding in writing, budget to cover the fee on your own.",
        },
        {
            q: "Is there job support for learners in Malaysia?",
            a: "There is no Malaysian placement record to quote. What you do get, after reaching 70% in assessments, is Career Service Pro: six practice interviews, a reworked CV and LinkedIn feedback. Ask your counsellor which partner companies hire for Malaysian or remote roles.",
        },
        {
            q: "Can a non-IT graduate in Malaysia join?",
            a: "Yes. Coding begins at the very first line, and learners from non-IT backgrounds get additional sessions. Some comfort with school-level statistics helps. To use placement support, you need at least six months of work experience.",
        },
        {
            q: "Does the Sunday class clash with work in some Malaysian states?",
            a: "It can. Kedah, Kelantan and Terengganu work Sunday to Thursday, so the Sunday class falls on a working day there. Johor, however, moved to a Saturday-Sunday weekend in 2025. If you live in one of those three states, ask a counsellor how to cover Sunday sessions with backup classes before you enroll.",
        },
    ],
    faqLabel: "Data Science Course in Malaysia",
    faqSub: "Questions from Malaysian learners: MYR fees, class times, pay and funding",
    courseDescription: "Live online data science training for Malaysian learners: 9 months of Python, SQL, statistics, machine learning, GenAI and agents, Power BI and Spark, with 8 to 15 live industry projects, IBM course completion and capstone certificates and Career Service Pro.",
    closing: {
        title: "How ready are you for a data role? Find out in ten minutes.",
        body: "A quick online test compares what you can do now with what Malaysian data jobs ask for. Prefer a conversation? Phone or WhatsApp a counsellor instead.",
        related: ["Comparing programs? Read ", link("how to choose a data science program", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), ", or see the ", link("data science course in India hub", DS_HUB), "."],
    },
    areasLede: "Learners join the live online classes from Kuala Lumpur, Selangor, Penang, Johor and every other state.",
    sources: [
        `${LEVELS_DS} | Data Scientist Malaysia: median total pay MYR 78.6K/yr (MYR 6,549/mo), 15 reports; 25th MYR 60,149, 75th MYR 120,086, 90th MYR 143,177 | 10 Dec 2026`,
        `${LEVELS_DA} | Data Analyst Malaysia: median MYR 77K (about MYR 6,420/mo), 17 reports; 25th MYR 58,174, 75th MYR 87,491 | 10 Dec 2026`,
        `${LEVELS_SWE} | Software Engineer Malaysia: median MYR 94.9K (MYR 7,911/mo), 152 reports; KL MYR 108,307; Bybit, Grab, MoneyLion, Intel, Dell | 10 Dec 2026`,
        `${NAIO} | National AI Office under the Ministry of Digital; AI Nation 2030; National AI Action Plan 2026-2030; focus areas | 10 Dec 2026`,
        `${GRAB} | Grab founded in Malaysia 2013; KL teams incl. data science, data analytics | 10 Dec 2026`,
        `${MSFT} | Microsoft, 2 May 2024: US$2.2bn over four years for cloud and AI in Malaysia; AI skilling for 200,000 more people | 10 Dec 2026`,
        `${WEEK} | Malaysian states' working weeks: Kedah, Kelantan, Terengganu Sunday-Thursday; Johor Saturday-Sunday weekend from 1 Jan 2025 | 10 Dec 2026`,
    ],
};
export const applyCountry = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
