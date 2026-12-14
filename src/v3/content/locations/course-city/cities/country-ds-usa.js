import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in the USA: the LIVE URL /datascience/usa/data-science-course-training-in-usa, moved onto the
 * course-city kit as a country page (client, 10 Dec 2026). Live online only, taught from India in IST: weekday classes
 * fall in the US morning and the weekend batch on Friday and Saturday nights; the page says so in each time zone. No
 * classroom claims in the US. Fee (client rule, 4 Dec 2026): the INR fee with a USD tab only (USA pages); the $1,700
 * the live page lists stays beside it. Sells the Data Science and GenAI Program (course-ds.ts), IBM only (client,
 * 10 Dec 2026). Keyword: data science course in USA (Austin has its own page; this page covers the whole country).
 *
 * Live claims (data/datascience__usa__data-science-course-training-in-usa.json, read 10 Dec 2026)
 * CARRIED
 * - Program curated with IBM; IBM course completion and project certificates: kit certificates, cert lead.
 * - Prerequisites: basic maths or statistics; bachelor's degree in any field; 6+ months of work experience; early and
 *   mid-career professionals; non-coders welcome, taught from scratch: fit list, who cards, FAQ.
 * - Domain electives (BFSI, HR, Marketing, Manufacturing, Healthcare, Supply Chain): kept by the kit.
 * - Syllabus highlights (statistics, Python, ML models, big data, deep learning, NLP, AWS and Azure deployment, GenAI):
 *   syllabus bodies, tools.
 * - Career Service Pro for learners with 70%+ in assessments: six mock interviews, resume build-up, LinkedIn review;
 *   job assistance for 1 year after the course (FAQ): placement section.
 * - Live projects with AI Co-Lab and BYOP; group projects with an assigned project mentor: kit projects intro, why.
 * - Roles (data analyst, data scientist, data engineer, database manager, data architect, ML engineer, data warehouse
 *   engineer, BI developer): kit roles plus the role table.
 * - 1,000+ alumni working right after the course; 300+ in project lead or manager roles after the managers program:
 *   placement lead, whoMore.
 * - Fee "$1700 to $1800" and the one-time payment block: listedFee "$1,700 (one-time payment)" beside the INR fee.
 * - Batch or mentor change on request, backup classes, Flexi Pass: modes, centre, FAQ.
 * LEFT OUT
 * - "Best", "premium", "prime", "epitome", "unbeatable", "assured success": superlatives (brief).
 * - BLS "35.2% rise by 2032": replaced by the current BLS figure, 35% for 2025-2035 (OOH, modified 30 Nov 2026).
 * - "100% placement assistance", "highly paid job offers across the US", "better job offers from leading MNCs": no
 *   course can guarantee a job, and Learnbay claims no US placements. FLAG
 * - "3 years of job assistance": the same page's FAQ says 1 year; the FAQ figure is used. FLAG which is current.
 * - "$1700 to $1800": the page keeps $1,700 as the listed one-time fee. FLAG whether $1,800 still applies anywhere.
 * - "Certificates from IBM & MS": DS pages name IBM only (client, 10 Dec 2026).
 * - "Similar to / equivalent to an M.S. in data science": not a degree; the page links the Woolf-awarded master's page
 *   for learners who want a degree.
 * - "Classroom and online modes", hybrid classroom: no centre in the US.
 * - "9 to 13 months": this program runs 9 months. "Around 18 hours of live project": not stated on the program page.
 * - "15-20% early-bird scholarship", group discounts, installments "based on promotional offers": time-bound; the fee
 *   block keeps up to 25% scholarship on profile review; the live page lists one-time payment (oneTime).
 * - Microsoft paragraph (company name missing on the live page): not this program's partner.
 *
 * Sources read 10 Dec 2026 are in COPY.sources. Pay figures are market data, never Learnbay outcomes. WebSearch was
 * rate-limited on 10 Dec 2026, so sources were fetched directly; BLS OES occupation pages redirected, so state and
 * metro wages come from O*NET's local wage tool (BLS 2025 data).
 */
// BLS Occupational Outlook Handbook, Data Scientists (last modified 30 Nov 2026): median pay $120,230 (May 2025);
// 275,600 jobs (2025); +35% 2025-2035; about 24,800 openings a year; bachelor's typical entry, some employers prefer
// a master's or doctorate; largest industries: publishing, broadcasting and content providers 12% ($142,240),
// insurance carriers 10% ($108,650), computer systems design 10% ($132,380), management of companies 10% ($128,050),
// credit intermediation 6% ($129,490)
const OOH = "https://www.bls.gov/ooh/math/data-scientists.htm";
// O*NET OnLine local wages, Data Scientists 15-2051, BLS 2025 wage data: US 10% $67,240, 25% $85,660, median
// $120,230, 75% $158,880, 90% $199,130
const ONET_US = "https://www.onetonline.org/link/localwages/15-2051.00";
// O*NET, California: 10% $77,480, median $141,590, 90% $224,920; San Jose metro median $185,080; San Francisco
// $170,110; San Diego $130,990; Los Angeles $129,740; Sacramento $103,700
const ONET_CA = "https://www.onetonline.org/link/localwages/15-2051.00?st=CA";
// O*NET, New York State: 10% $73,330, median $130,460, 90% $214,080; New York-Newark-Jersey City metro $135,980
const ONET_NY = "https://www.onetonline.org/link/localwages/15-2051.00?st=NY";
// Indeed Hiring Lab, 22 Jan 2026 (Cory Stahle): about 45% of US data & analytics postings mentioned AI in Dec 2025,
// the highest share of any sector; AI tracker 4.2% of all postings
const HIRING_LAB = "https://hiringlab.indeed.com/2026/01/22/january-labor-market-update-jobs-mentioning-ai-are-growing-amid-broader-hiring-weakness/";
// Capital One, Director, Data Science (R1005855), posted 13 Nov 2026: McLean, San Francisco, Cambridge, Richmond, New
// York; hybrid; Richmond $244,700-279,200, New York $293,600-335,100; bachelor's + 9 years, master's + 7 or PhD + 4
// years of analytics experience; tools Python, Conda, AWS, H2O, Spark; clustering, classification, sentiment
// analysis, time series, deep learning
const CAPONE = "/images/job-posts/capitalonecareers-job-mclean-director-data-science-1732.webp";
const MASTERS = "/datascience/usa/masters-degree-in-data-science-in-usa";
const AUSTIN = "/datascience/austin/data-science-course-training-in-austin";
export const DS_USA_COUNTRY = {
    course: "ds",
    place: "usa",
    slug: "data-science-course-training-in-usa",
    city: "USA",
    key: "usa",
    locality: "United States",
    region: "United States",
    centre: null,
    title: "Data Science Course in USA - Live GenAI Training - Learnbay",
    description: "Data science course in USA, taught live online: 9 months of Python, ML, SQL and GenAI with an IBM certificate. INR fee with a daily USD estimate.",
    ogDescription: "A live, mentor-led data science program for US professionals: statistics, machine learning, GenAI agents, Power BI and Spark, weekend batches on Friday and Saturday nights, and an IBM certificate.",
    keywords: ["data science course in USA", "online data science course USA", "data science training in USA", "data science certification USA", "data science course fees USA"],
    updated: "2026-12-10",
    h1: "Data Science Course in USA",
    h1Span: "Live Online, Mentor-Led, IBM Certified",
    reviewShuffle: 89,
    country: {
        name: "United States",
        currencies: ["USD"],
        zone: {
            label: "US time",
            weekday: "9:30 AM - 12:00 PM ET, 6:30 - 9:00 AM PT",
            weekend: "Friday and Saturday, 9:30 PM - 1:30 AM ET, 6:30 - 10:30 PM PT",
            note: "Standard time shown (November to March). Central time is one hour behind Eastern, so weekday classes run 8:30 - 11:00 AM CT. During daylight saving time each class is one hour later.",
        },
        listedFee: "$1,700 (one-time payment)",
        oneTime: 1,
        collab: ["ibm"],
    },
};
const C = DS_USA_COUNTRY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Live Online across the US",
        lede: [
            "Our ",
            k("data science course in USA"),
            " runs live from India, so mentors teach while most of America is asleep or just waking. As a result, West Coast learners join before work, whereas East Coast learners usually take the Friday and Saturday night batch.",
        ],
    },
    answer: "Learnbay's data science course in the USA is its Data Science and GenAI Program: nine months of mentor-led online sessions covering Python, statistics, machine learning, GenAI agents, Power BI, SQL and Spark. Pricing is ₹1,20,000 + GST with a daily dollar estimate, or a listed $1,700 one-time price. You earn IBM and capstone certificates.",
    about: {
        h2: "Data Science Course in USA: Key Facts",
        intro: [
            "Every session is taught live by a mentor, not pre-recorded. So you can stop a lesson and ask why a model failed. By the end, therefore, you should hold three portfolio pieces a US hiring manager can open:",
        ],
        outcomes: [
            { icon: "layers", title: "A KPI dashboard", body: "Built in Power BI or Tableau, on data you first modelled in SQL." },
            { icon: "brain", title: "A tested ML model", body: "With clear metrics and a baseline, plus a short write-up for non-experts." },
            { icon: "rocket", title: "A GenAI workflow", body: "A retrieval assistant or agent that also cites its sources." },
        ],
        note: [
            k("US outlook:"),
            " the Bureau of Labor Statistics projects a 35% rise in data scientist employment between 2025 and 2035, well above the all-jobs average, with about 24,800 openings a year (",
            src("BLS, Nov 2026", OOH),
            ").",
        ],
        careerH2: "Is Data Science a Good Career in the USA?",
        career: [
            [
                "For most analysts and engineers, yes. The median data scientist earned $120,230 in May 2025, and the field also held 275,600 jobs that year (",
                src("BLS, Nov 2026", OOH),
                ").",
            ],
            [
                "Still, the entry bar is real. BLS says a bachelor's degree is the usual entry point, and some employers prefer a master's or doctorate. That is why, in practice, a strong project portfolio matters so much.",
            ],
        ],
        stats: [
            { value: "$120,230", label: "US median pay, data scientists (May 2025)" },
            { value: "35%", label: "projected job growth, 2025-2035 (BLS)" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `The pay and growth figures above are federal labour statistics; they describe the US market rather than Learnbay results. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Choosing a Batch from the US",
        intro: "Both batches cover the same syllabus with the same mentors. However, your time zone decides which one you can attend live, so start there.",
        weekday: ["Dawn on the Pacific coast, but mid-morning on the Atlantic side", "1:1 doubt sessions right after class", "Recordings, so an overrunning meeting is not a problem"],
        weekend: ["Late Friday and Saturday evenings, coast to coast", "Mentor-led project work in small groups", "Therefore the usual pick for a nine-to-five job"],
        third: ["Classes, project feedback and practice interviews come to you online in any state", "Questions between classes go to mentors in the Learnbay app"],
    },
    join: {
        h2: "How Do You Join from the USA?",
        steps: [
            [k("Talk to a counsellor:"), " by phone or WhatsApp, at an hour that also suits your time zone."],
            [k("Sit a short assessment:"), " ten minutes online, so the plan starts where you are."],
            [k("Get a profile review:"), " it then sets your study plan and any scholarship of up to 25%."],
            [k("Choose a batch, then pay:"), " either ₹1,20,000 + GST or the listed $1,700, in one go, by internet banking or card."],
        ],
        hours: "Outside daylight time, the Monday-Thursday batch meets from 9:30 AM until noon Eastern, which is 6:30 to 9:00 AM Pacific. The weekend batch, by contrast, meets Friday and Saturday from 9:30 PM to 1:30 AM Eastern, or 6:30 to 10:30 PM Pacific. From March to November, add an hour.",
    },
    why: {
        h2: "Reasons US Learners Pick Learnbay for Data Science",
        intro: [
            [
                "Mainly because you learn by building. In particular, this ",
                k("data science training in USA"),
                " packs in 8 to 15 live industry projects plus 2 to 3 capstones, as well as AI Co-Lab work or a business problem you bring yourself.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Mentored projects", body: "Group projects with an assigned mentor, so each stage gets a review." },
            { icon: "layers", title: "Six domain electives", body: "BFSI, healthcare, HR, marketing, manufacturing or supply chain." },
            { icon: "users", title: "Live, not recorded", body: "Mentors teach every class live; recordings are only for catching up." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Work or family takes a month away? Then rejoin any live batch." },
            { icon: "briefcase", title: "Career Service Pro", body: "Six mock interviews, a rebuilt resume and, finally, LinkedIn feedback." },
            { icon: "award", title: "IBM certificate", body: "IBM course completion, and a second certificate for your capstone." },
        ],
        whoH3: "Who Joins This Program from the USA?",
        who: [
            { icon: "cpu", title: "Engineers and IT staff", body: "Developers and testers who also want modelling and GenAI skills." },
            { icon: "briefcase", title: "Business and finance analysts", body: "Early and mid-career staff who want to move beyond spreadsheets." },
            { icon: "brain", title: "Career switchers", body: "Graduates from any field; non-coders, though, start Python from zero." },
        ],
        whoMore: [
            "Managing a team? In that case, the ",
            link("Data Science and AI for Managers", "/datascience/data-science-ai-for-managers"),
            " program suits you better; 300+ of its learners now work as data science project leads or managers.",
        ],
        fitH3: "Is This Program a Good Fit?",
        fit: {
            yes: ["You hold a bachelor's degree in any field", "You have 6+ months of work experience", "You are at ease with basic maths and statistics", "Early-morning or late-night classes are workable"],
            no: ["You need a US university degree", "You want daytime classes in US hours", "You want a guaranteed job offer"],
        },
        vsH3: "Learnbay Beside a Typical US Online Course",
    },
    domain: {
        h2: "Choosing a Domain for the US Market",
        intro: ["Start with the industry you already know. For example, BLS counts insurance carriers and banks among the biggest employers of data scientists, so a finance background pairs well with the BFSI elective."],
    },
    cert: { h2: "Certificates for US Learners", lead: "Two certificates, and each is tied to work you complete in the course:" },
    syllabus: {
        h2: "What the 9-Month Syllabus Covers",
        intro: "The ten modules climb from Python through statistics and machine learning to GenAI, agents, BI, databases and big data. So open any module to see its chapters.",
        bodies: [
            "To start, meet your mentors, set up tools and map US data roles, from analyst to ML engineer.",
            "Python from first loops to OOP and regex comes next, then Pandas, NumPy and charts on real tables.",
            "Regression, classification and neural networks, followed by NLP fundamentals and, finally, the BERT model.",
            "LLMs, prompt engineering, Hugging Face and RAG, then fine-tuning, diffusion models and LLMOps with Azure OpenAI.",
            "Agent design with AutoGen, CrewAI and LangGraph; after that, tool use over MCP and AWS Bedrock deployment.",
            "Statistical thinking, hypothesis tests and EDA first, then ensembles, SVMs, clustering and time series.",
            "Deeper NLP, in particular word embeddings, transformer and sequence-to-sequence models, topic modelling and scoring.",
            "Excel for analysis to begin with, then Power BI with DAX and Tableau stories for business leaders.",
            "SQL for analytics, from joins to window functions; next, MongoDB for semi-structured data.",
            "In the end, Hadoop and Spark for datasets that outgrow a laptop.",
        ],
    },
    local: {
        h2: "Learning Data Science from the USA: Employers, Pay and Time Zones",
        blocks: [
            { k: "p", r: ["The US is the largest data science job market, but it is also the most uneven. Pay, competition and class times all change with your state, so this section breaks them down one by one."] },
            { k: "h3", t: "Where US Data Scientists Work" },
            { k: "p", r: ["Tech firms are only part of the story. In fact, insurers, banks and corporate head offices employ large shares of data scientists too (", src("BLS, Nov 2026", OOH), ")."] },
            {
                k: "table",
                caption: "Industries with the most data scientists and their median pay, May 2025 (BLS; market data, not Learnbay outcomes)",
                head: ["Industry", "Share of data scientists", "Median annual pay"],
                rows: [
                    ["Publishing, broadcasting and content providers", "12%", "$142,240"],
                    ["Insurance carriers and related activities", "10%", "$108,650"],
                    ["Computer systems design and related services", "10%", "$132,380"],
                    ["Management of companies and enterprises", "10%", "$128,050"],
                    ["Credit intermediation (banks and lenders)", "6%", "$129,490"],
                ],
            },
            { k: "p", r: ["So if you work in insurance or banking today, you are already close to the action. In short, your domain knowledge is an asset, not a detour."] },
            { k: "p", r: ["Content platforms top the list, though, and they pay the most. Their work leans on text, recommendations and user behaviour, so the NLP modules matter there."] },
            { k: "h3", t: "Growth and Openings, by the Numbers" },
            { k: "p", r: ["BLS projects 35% growth in data scientist jobs from 2025 to 2035. That works out to about 24,800 openings a year, including people who retire or change careers (", src("BLS, Nov 2026", OOH), ")."] },
            { k: "p", r: ["Growth does not mean easy entry, however. Many postings still ask for a degree plus experience, so plan to show finished projects rather than only a certificate."] },
            { k: "h3", t: "Pay Changes More by State Than by Title" },
            { k: "p", r: ["The national median is $120,230. Yet in California the median is $141,590, while in New York State it is $130,460 (", src("O*NET, CA, BLS 2025 data", ONET_CA), "; ", src("O*NET, NY, BLS 2025 data", ONET_NY), ")."] },
            {
                k: "ul",
                items: [
                    [k("San Jose metro:"), " median $185,080, therefore the highest in California."],
                    [k("San Francisco metro:"), " median $170,110, still far above the national figure."],
                    [k("New York metro:"), " median $135,980."],
                    [k("Los Angeles metro:"), " median $129,740, similar to San Diego at $130,990."],
                    [k("Sacramento metro:"), " median $103,700, in contrast below the national figure."],
                ],
            },
            { k: "p", r: ["Living costs rise with these numbers, of course. So compare take-home pay after rent before you assume a move pays off."] },
            { k: "h3", t: "Reading the National Pay Spread" },
            { k: "p", r: ["The national range is wide. In particular, the 10th percentile earns $67,240, whereas the 90th earns $199,130 (", src("O*NET, US, BLS 2025 data", ONET_US), ")."] },
            {
                k: "table",
                caption: "US data scientist wage percentiles, annual (BLS 2025 data via O*NET)",
                head: ["Percentile", "Annual wage", "Who tends to sit here"],
                rows: [
                    ["10th", "$67,240", "New entrants and lower-cost regions"],
                    ["25th", "$85,660", "Early-career analysts moving up"],
                    ["50th (median)", "$120,230", "Experienced individual contributors"],
                    ["75th", "$158,880", "Senior staff and high-cost metros"],
                    ["90th", "$199,130", "Specialists, leads and top tech hubs"],
                ],
            },
            { k: "p", r: ["The right-hand column is our reading, not BLS data. So use it as a rough map, and then check the range printed on each posting."] },
            { k: "h3", t: "What a Large US Employer Asks For" },
            {
                k: "p",
                r: [
                    "Job ads show which skills matter. For instance, a Capital One data science director post from November 2026 lists Python, Conda, AWS, H2O and Spark (",
                    src("Capital One careers, Nov 2026", CAPONE),
                    ").",
                ],
            },
            { k: "p", r: ["It also names clustering, classification, sentiment analysis, time series and deep learning. That is a senior role, but the toolkit is the same one you start building in this course."] },
            {
                k: "table",
                caption: "Skills in that posting, set against this program's modules",
                head: ["Skill named in the post", "Where you learn it"],
                rows: [
                    ["Python for large-scale analysis", "Python for GenAI"],
                    ["Clustering, classification, time series", "Statistics and Machine Learning"],
                    ["Sentiment analysis", "Advanced ML for text"],
                    ["Deep learning", "Foundation for GenAI"],
                    ["Spark", "Hadoop and Spark"],
                    ["AWS", "Agentic AI (AWS Bedrock deployment)"],
                ],
            },
            { k: "p", r: ["The same post also shows the ladder. It asks for a bachelor's plus 9 years, a master's plus 7, or a PhD plus 4 years of analytics experience."] },
            { k: "p", r: ["Its pay runs from $244,700 in Richmond up to $335,100 in New York or San Francisco. In other words, the top of the field pays well, but it takes years of hands-on work to reach."] },
            { k: "h3", t: "AI Is Now Part of Data Job Ads" },
            {
                k: "p",
                r: [
                    "Indeed's Hiring Lab found that about 45% of US data and analytics postings mentioned AI in December 2025, the highest share of any sector it tracked (",
                    src("Indeed Hiring Lab, Jan 2026", HIRING_LAB),
                    ").",
                ],
            },
            { k: "p", r: ["Across all US jobs, by contrast, only about 4.2% of postings mentioned AI. So data roles are clearly ahead, and hiring teams now assume data staff can work with LLMs."] },
            { k: "p", r: ["That is why this syllabus spends two full modules on generative AI and agents. Still, the statistics modules stay, because AI output needs testing like any other model."] },
            { k: "h3", t: "Class Times from Coast to Coast" },
            { k: "p", r: ["In winter, India is 10.5 hours ahead of New York and 13.5 hours ahead of Los Angeles. So the same class lands at very different points in your day:"] },
            {
                k: "table",
                caption: "Live class times in US standard time (one hour later during daylight saving time)",
                head: ["Time zone", "Weekday batch (Mon-Thu)", "Weekend batch"],
                rows: [
                    ["Eastern (New York, Atlanta)", "9:30 AM - 12:00 PM", "Fri and Sat, 9:30 PM - 1:30 AM"],
                    ["Central (Chicago, Dallas)", "8:30 - 11:00 AM", "Fri and Sat, 8:30 PM - 12:30 AM"],
                    ["Mountain (Denver)", "7:30 - 10:00 AM", "Fri and Sat, 7:30 - 11:30 PM"],
                    ["Pacific (Seattle, Los Angeles)", "6:30 - 9:00 AM", "Fri and Sat, 6:30 - 10:30 PM"],
                ],
            },
            { k: "p", r: ["Pacific learners therefore have the easiest fit: a weekday class before work. East Coast learners, meanwhile, usually choose the weekend batch, because weekday classes fall in office hours."] },
            { k: "h3", t: "A Study Week on Each Coast" },
            { k: "p", r: [k("Seattle, weekday batch:"), " class at 6:30 AM four days a week, then assignments at lunch, and finally a project block on Saturday morning."] },
            { k: "p", r: [k("New York, weekend batch:"), " class Friday and Saturday from 9:30 PM, a slow Sunday, and then two short weeknight sessions for exercises."] },
            { k: "p", r: ["Whichever coast you are on, budget 8-10 hours weekly in total. Also block the hour after class for questions, since doubts are easiest to clear while the topic is fresh."] },
            { k: "h3", t: "From Your Current Job to a US Data Role" },
            { k: "p", r: ["Most people switch sideways, so they reuse what they already know. Here are common US starting points:"] },
            {
                k: "table",
                caption: "Common US starting points and a first data target (examples, not guaranteed results)",
                head: ["Your job today", "Likely first data role", "Skills to add"],
                rows: [
                    ["Insurance claims or underwriting", "Claims or risk analyst", "SQL, classification models, BFSI elective"],
                    ["Bank or credit operations", "Credit analyst or BI developer", "Statistics, dashboards, time series"],
                    ["Marketing coordinator", "Marketing analyst", "Segmentation, A/B testing, marketing elective"],
                    ["Software developer", "ML engineer or data engineer", "Model evaluation, Spark, AWS deployment"],
                    ["Medical billing or hospital admin", "Clinical data analyst", "Power BI, A/B and hypothesis testing, healthcare elective"],
                    ["Database administrator", "Data warehouse or data engineer", "Python, MongoDB, Hadoop and Spark"],
                ],
            },
            { k: "h3", t: "The Nine Months at a Glance" },
            { k: "p", r: ["These bands mirror the module order. Since every batch posts its own calendar, though, read them as estimates."] },
            {
                k: "table",
                caption: "Rough month-by-month plan for a US learner (your batch calendar is final)",
                head: ["Roughly", "Focus", "Proof you can show"],
                rows: [
                    ["Month 1", "Orientation and Python", "Clean, commented notebooks on a business dataset"],
                    ["Months 2-3", "ML and deep learning foundations", "A first classifier with honest metrics"],
                    ["Months 3-4", "GenAI and LLMs", "A RAG app that answers from company files"],
                    ["Month 5", "Agentic AI", "Agents that split a task and call tools"],
                    ["Months 6-7", "Statistics, ML and text", "A forecast and a sentiment model"],
                    ["Months 8-9", "BI, SQL, MongoDB, Spark, capstones", "A KPI dashboard plus the elective capstone"],
                ],
            },
            { k: "h3", t: "How to Read a US Data Job Post" },
            {
                k: "ul",
                items: [
                    [k("Pay range:"), " many US posts now show one, as Capital One's does, so use it to compare roles fairly."],
                    [k("Work mode:"), " hybrid roles name an office; therefore check the commute before you apply."],
                    [k("Degree line:"), " \"or equivalent experience\" means a portfolio can also count."],
                    [k("Tools:"), " Spark and AWS signal data engineering, whereas LLM or RAG signals GenAI work."],
                ],
            },
            { k: "p", r: ["Next, paste three postings into a spreadsheet and mark every skill you already have. The gaps then tell you which modules to push hardest."] },
            { k: "h3", t: "Interview Preparation for US Panels" },
            { k: "p", r: ["US data interviews often include a take-home case or a live coding round. So practise in the same format:"] },
            {
                k: "ol",
                items: [
                    ["To start, solve SQL problems with joins, window functions and dates, against a timer."],
                    ["Second, walk through a model end to end: the question, the data, the metric and the trade-off."],
                    ["Third, answer \"tell me about a time\" questions with a clear situation, action and result."],
                    ["Finally, explain how you would check a GenAI answer for errors before a team relies on it."],
                ],
            },
            { k: "p", r: ["With Career Service Pro, six mock interviews give you a rehearsal for each round, with feedback. Also record yourself once, because hearing your own answer is the quickest fix."] },
            { k: "h3", t: "Building Proof for US Hiring Managers" },
            { k: "p", r: ["A certificate opens a conversation, but proof closes it. So treat every project as a small case study a manager can read in two minutes."] },
            {
                k: "ul",
                items: [
                    [k("Lead with impact:"), " for example, \"cut manual review time\" beats \"used XGBoost\"."],
                    [k("Show the baseline:"), " a model only matters next to what it replaced."],
                    [k("Keep code tidy:"), " a clean repository with a short readme, especially for the capstone."],
                    [k("Explain one failure:"), " in fact, honest notes on what did not work build trust."],
                ],
            },
            { k: "h3", t: "Certificate or Degree?" },
            { k: "p", r: ["This program gives you IBM and capstone certificates, not a US degree. Since BLS notes some employers prefer a master's, decide early which one you need."] },
            { k: "p", r: ["If a degree matters for your goal, look at Learnbay's separate Woolf-awarded online master's on the ", link("master's in data science in the USA", MASTERS), " page. Otherwise, this program plus a strong portfolio is the faster route."] },
            { k: "h3", t: "Paying from the USA" },
            { k: "p", r: ["Learnbay charges this course in rupees, so the INR figure is ₹1,20,000 + GST. For a dollar view, the fee section applies the day's exchange rate plus a 7% conversion charge; the exact charge is fixed when you pay."] },
            { k: "p", r: ["International learners also see a listed one-time price of $1,700. Because two figures appear, ask your counsellor which one applies to you before you pay by card or internet banking."] },
            { k: "h3", t: "Stay, Move or Go Remote?" },
            { k: "p", r: ["Pay gaps between states tempt people to relocate. For example, the California median of $141,590 sits about $21,000 above the national median."] },
            { k: "p", r: ["Moving costs money and time, though. So many US learners first target a role in their own metro, and only then weigh a move once they have a year of data experience."] },
            { k: "p", r: ["Remote work offers a third path. However, remote openings draw applicants from every state, so your portfolio has to stand out even more."] },
            { k: "h3", t: "Your First 90 Days in a US Data Job" },
            { k: "p", r: ["Landing the role is only half the work. In the first three months, most US managers judge you on how quickly you learn their data, not on how many models you know."] },
            {
                k: "ol",
                items: [
                    ["First month: map the main tables, owners and refresh schedules, and ask why each metric exists."],
                    ["Second month: ship one small, useful analysis, such as a cleaner weekly report."],
                    ["Third month: propose a model or automation, with a baseline and a clear success measure."],
                ],
            },
            { k: "p", r: ["Your capstone can follow the same rhythm. For instance, start with data exploration, then set a baseline, and only then add machine learning or GenAI."] },
            { k: "p", r: ["Communication carries as much weight as code. So get into the habit of writing a short summary for every course project, because it pays off early on the job."] },
            { k: "h3", t: "Common Pitfalls for US Learners" },
            {
                k: "ul",
                items: [
                    [k("Ignoring the clock change:"), " in March and November every class shifts an hour, so update your calendar."],
                    [k("Chasing tools, not questions:"), " instead, start each project from a business problem."],
                    [k("Leaving SQL late:"), " most US screens test it first, so practise it from month one."],
                    [k("Applying too broadly:"), " target one industry, then tailor your resume to it."],
                ],
            },
            { k: "h3", t: "Marcus: A Walk-Through" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Marcus, 29, processes auto insurance claims in Columbus, Ohio. His weekday mornings are packed, so he signs up for the Friday-Saturday batch and selects the BFSI elective."] },
            { k: "p", r: ["Around the fourth month he builds an assistant that answers questions from policy wording. Then, by month seven, he has a claims-fraud classifier on synthetic data, and his capstone predicts claim severity."] },
            { k: "p", r: ["Finally, he uses the mock interviews to explain his fraud model in plain English before applying for claims analytics roles."] },
            { k: "h3", t: "Remote Roles and Your Location" },
            { k: "p", r: ["Many US data teams hire for remote or hybrid work. However, a remote role may still require you to live in certain states, so read the location fine print."] },
            { k: "p", r: ["Also check the overlap hours. A team based in New York, for instance, may expect you online during Eastern business hours, even if you live in California."] },
            { k: "h3", t: "Before You Enroll: Four Checks" },
            {
                k: "ul",
                items: [
                    [k("Time zone:"), " trial the batch slot in your calendar for two weeks, ideally across a daylight saving change."],
                    [k("Domain:"), " choose the industry you know best, because it drives your elective and capstone."],
                    [k("Targets:"), " save three US job posts and also list their tools."],
                    [k("Fee:"), " read the dollar estimate in the fee section on the same day you plan to pay."],
                ],
            },
            { k: "p", r: ["Then book a live demo class. In short, sitting in on one class tells you more about the pace and mentors than any brochure."] },
            { k: "h3", t: "Where US Learners Join From" },
            { k: "p", r: ["Because classes are online, your state does not matter. So learners can join from New York, New Jersey, Texas, California, Washington, Illinois, Georgia or anywhere with steady internet."] },
            { k: "p", r: ["Living in Central Texas? Then see the ", link("data science course in Austin", AUSTIN), " page for Austin employers and Central-time class times."] },
            { k: "note", r: ["Wages, job counts and growth rates here come from BLS, O*NET and Indeed, each cited inline. They describe the US labour market; they are not Learnbay outcomes and not an offer of employment."] },
        ],
    },
    genai: {
        h2: "Generative AI Inside a Data Science Program",
        body: [
            ["Across US data teams, LLM work now sits beside classic modelling. Accordingly, the course covers prompting, embeddings, LangChain and LlamaIndex retrieval, and fine-tuning, plus careful use of ChatGPT-style tools."],
            [
                "Agents follow, assembled in AutoGen, CrewAI and LangGraph and joined up over MCP. For more context, read ",
                link("agents and the future of data science roles", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools You Learn to Use", lead: "tools across analysis, ML, GenAI, BI and big data, with deployment practice on AWS and Azure." },
    placement: {
        h2: "Career Support for Learners in the USA",
        lead: [
            "Over 1,000 Learnbay alumni stepped into jobs right after completing the course. To qualify for Career Service Pro, you need a 70% assessment score; support then lasts a year after the course and covers:",
        ],
        bullets: ["Six 1:1 mock interviews, matched to roles you target", "A resume rebuilt around your projects", "LinkedIn profile review", "Profile referrals through partner firms"],
        jobsH2: "Which Data Science Jobs Suit US Learners?",
        jobsLead: [
            "Learnbay does not claim US placements; instead, a counsellor tells you which partners recruit for US or remote roles. Roles this program prepares you for include data analyst, database manager, data architect and data warehouse engineer, as well as:",
        ],
        market: [
            { k: "p", r: ["US demand is broad: content and media firms, insurers, IT services, corporate head offices and banks all hire data scientists (", src("BLS, Nov 2026", OOH), ")."] },
            {
                k: "ul",
                items: [
                    [k("Jobs:"), " 275,600 data scientists in 2025, growing 35% by 2035 (", src("BLS, Nov 2026", OOH), ")."],
                    [k("AI in postings:"), " about 45% of data and analytics posts mentioned AI in December 2025 (", src("Indeed Hiring Lab, Jan 2026", HIRING_LAB), ")."],
                    [k("Big employers:"), " Capital One lists data science roles in McLean, Richmond, New York, San Francisco and Cambridge (", src("Capital One, Nov 2026", CAPONE), ")."],
                ],
            },
        ],
        salaryH3: "Data Scientist Salary in the USA",
        salaryLead: [
            "The US median for data scientists is $120,230, and the top 10% earn above $199,130 (",
            src("O*NET, US, BLS 2025 data", ONET_US),
            "). By area:",
        ],
        salaryNote: ["Read these as labour-market wages for the occupation. Your own pay will depend on experience, industry and city, and none of it is a Learnbay result."],
    },
    salary: {
        caption: "Annual data scientist wages by US area (BLS 2025 data via O*NET; market figures, not Learnbay outcomes)",
        head: ["Area", "10th percentile", "Median", "90th percentile"],
        rows: [
            ["United States", "$67,240", "$120,230", "$199,130"],
            ["California", "$77,480", "$141,590", "$224,920"],
            ["New York State", "$73,330", "$130,460", "$214,080"],
            ["San Jose metro", "-", "$185,080", "-"],
            ["San Francisco metro", "-", "$170,110", "-"],
            ["New York metro", "-", "$135,980", "-"],
            ["Los Angeles metro", "-", "$129,740", "-"],
        ],
    },
    projects: {
        h2: "Hands-On Projects for US Learners",
        intro: "You build projects in small teams, and every team gets its own project mentor. After that, you choose a capstone in your elective, and it earns you a project certificate.",
        pick: [2, 1],
        demand: {
            h3: "Which Projects Match US Demand?",
            lead: ["We set the industries that employ the most US data scientists beside this program's projects and modules:"],
            caption: "Where US hiring meets the program's projects (each source dated in the row)",
            head: ["Industry", "Evidence", "Matching project or module"],
            rows: [
                ["Publishing and content platforms", [src("BLS, Nov 2026", OOH), ": 12% of data scientists, median $142,240"], "Amazon Customer Review Analysis; advanced ML for text"],
                ["Insurance carriers", [src("BLS, Nov 2026", OOH), ": 10% of data scientists, median $108,650"], "BFSI elective; classification in Statistics and ML"],
                ["Banks and lenders", [src("Capital One, Nov 2026", CAPONE), ": Python, Spark, AWS, time series, deep learning"], "Statistics and ML; Hadoop and Spark"],
                ["Corporate head offices", [src("BLS, Nov 2026", OOH), ": 10% of data scientists, median $128,050"], "IBM HR Analytics; Power BI dashboards"],
                ["Tech and app firms", [src("BLS, Nov 2026", OOH), ": computer systems design, 10%, median $132,380"], "Samsung Health Monitor App; Agentic AI"],
            ],
            source: ["Industry shares are national averages. Before settling on a capstone, therefore, scan what employers in your own state are posting this month."],
        },
    },
    centre: {
        h2: "Learning Live Online from the USA",
        body: [
            ["Learnbay runs no classroom in the US. Instead, teaching, project critique and interview practice all take place live on screen at the times listed above."],
            ["If you miss a class, you get backup sessions in other batches as well as a recording. You can also ask to change your batch, timing or mentor through the Learnbay app."],
            ["Every Learnbay centre is in India, which is why US counselling runs over a call or WhatsApp."],
        ],
    },
    guidesIntro: "Planning a move into data from the US? These guides compare courses, list the tools employers test and track where the field is going.",
    faq: [
        {
            q: "What does the data science course cost for US learners?",
            a: "Learnbay charges ₹1,20,000 + 18% GST in Indian rupees; a dollar estimate, refreshed daily and including a 7% conversion fee, appears in the fee section. International learners also see a listed one-time price of $1,700, so confirm with a counsellor which amount applies.",
        },
        {
            q: "What time are classes in US time zones?",
            a: "Monday to Thursday, standard-time classes start at 9:30 AM Eastern, 8:30 AM Central or 6:30 AM Pacific and last two and a half hours. The weekend batch, however, starts Friday and Saturday at 9:30 PM Eastern and ends at 1:30 AM. Daylight saving pushes everything an hour later.",
        },
        {
            q: "Does Learnbay have a classroom in the USA?",
            a: "No. US learners study live online only. In practice, every lecture, review, practice interview and counselling session happens online or over the phone.",
        },
        {
            q: "What do data scientists earn in the USA?",
            a: "BLS puts the median at $120,230 for May 2025. In California, though, the median is $141,590, and in New York State $130,460, while the San Jose metro reaches $185,080. All are labour-market figures rather than Learnbay outcomes.",
        },
        {
            q: "Who can join from the USA?",
            a: "Anyone with a bachelor's degree in any subject, 6+ months of work experience, and basic maths or statistics. Coding is also taught from scratch, so non-programmers get extra help.",
        },
        {
            q: "Is this a degree?",
            a: "No. Instead, the program awards IBM's course completion certificate and a capstone project certificate. Should you need a degree, Learnbay lists a separate Woolf-awarded online master's.",
        },
        {
            q: "Will Learnbay place me in a US job?",
            a: "Learnbay does not claim US placements. Still, for a year after the course, Career Service Pro offers six mock interviews, resume help, LinkedIn review and partner referrals. A counsellor can then say which partners recruit for the roles you want.",
        },
        {
            q: "Which US industries employ the most data scientists?",
            a: "Publishing, broadcasting and content providers employ 12% of US data scientists, at a $142,240 median (BLS, May 2025). Insurance carriers, computer systems design and corporate head offices each employ 10%, and banks and lenders 6%. So if you work in insurance or banking today, your domain knowledge is an asset.",
        },
    ],
    faqLabel: "Data Science Course in USA",
    faqSub: "Questions from US learners: fees in USD, class times, pay and degrees",
    courseDescription: "Live online data science training for US professionals: 9 months of Python, statistics, ML, GenAI and agents, BI, SQL and Spark, with 8 to 15 live projects, IBM and capstone certificates, and Career Service Pro support.",
    closing: {
        title: "See your skill gap in 10 minutes.",
        body: "A short online test shows how far you are from the US data roles you want. Rather talk first? Then schedule a counsellor call at an hour that suits your coast.",
        related: ["Weighing several courses? Read ", link("how to choose a data science program", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), " before you decide."],
    },
    areasLede: "Learners join the live online classes from every US state.",
    sources: [
        `${OOH} | BLS OOH data scientists: median $120,230 (May 2025), 275,600 jobs (2025), +35% 2025-2035, ~24,800 openings/yr, bachelor's typical, industry shares and medians; last modified 30 Nov 2026 | 10 Dec 2026`,
        `${ONET_US} | O*NET local wages, BLS 2025: US 10% $67,240, 25% $85,660, median $120,230, 75% $158,880, 90% $199,130 | 10 Dec 2026`,
        `${ONET_CA} | California 10% $77,480, median $141,590, 90% $224,920; San Jose $185,080, San Francisco $170,110, San Diego $130,990, Los Angeles $129,740, Sacramento $103,700 | 10 Dec 2026`,
        `${ONET_NY} | New York State 10% $73,330, median $130,460, 90% $214,080; NY metro $135,980 | 10 Dec 2026`,
        `${HIRING_LAB} | Indeed Hiring Lab (22 Jan 2026): ~45% of data & analytics postings mention AI (Dec 2025); AI tracker 4.2% | 10 Dec 2026`,
        `${CAPONE} | Capital One Director, Data Science, posted 13 Nov 2026: locations, hybrid, pay bands, experience ladder, Python/Conda/AWS/H2O/Spark, clustering, classification, sentiment, time series, deep learning | 10 Dec 2026`,
    ],
};
export const applyCountry = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
