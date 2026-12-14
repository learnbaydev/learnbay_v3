import { DS_COURSE } from "../course-ds";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Data Science Course in Nigeria: the LIVE URL /datascience/nigeria/data-science-course-training-in-nigeria, moved onto
 * the course-city kit as a country page (client, 10 Dec 2026). Live online only, taught from India in IST; the page
 * gives the batch times in WAT (UTC+1), makes no classroom or lab claim in Nigeria and shows the INR fee with a USD /
 * NGN conversion tab (client rule, 4 Dec 2026). The $1,700 the live page lists stays beside it. Sells the Data Science
 * and GenAI Program (course-ds.ts). Partner: IBM only (client, 10 Dec 2026).
 *
 * Live claims (data/datascience__nigeria__data-science-course-training-in-nigeria.json, read 10 Dec 2026)
 * CARRIED
 * - 1:1 doubt sessions, "job-ready with interview support", IBM project certificate, "designed for professionals":
 *   modes, why, placement, kit certificates (IBM course completion and project certificates).
 * - Eligibility: a graduate in any stream with a good academic record and at least 6 months of work experience (tech
 *   or non-tech, full-time or part-time); basic statistics and maths: fit, who, FAQ.
 * - Domain electives BFSI, HR, Marketing, Manufacturing, Healthcare, Supply Chain; choose by career interest: kit list.
 * - Learning outcomes (Python, Power BI and Tableau, ML, NLP, deep learning, big data, ChatGPT, AWS and Azure): syllabus.
 * - Live and real-time simulation projects by domain; IBM project certificate after the capstone: projects.
 * - Career Service Pro (70% to qualify, mock interviews, resume, LinkedIn), 350+ hiring partners, 1000+ alumni working
 *   on completion, 300+ into lead roles after the managers program; the managers program for leaders: placement, who.
 * - Fee $1700 (listed fee, kept by the fee tab); instalments as per ongoing offers; group discount 5% / 8% / up to 10%;
 *   backup classes and batch change; mentor change on request; Flexi Pass: FAQ, modes, centre.
 * LEFT OUT
 * - "Best" in title and H1; "assured career transition", "assured success", "untapped career horizons": hype or
 *   guarantees (brief: no course can guarantee a job).
 * - "Alliance with two tech giants", "MS certificate": the only partner on this program is IBM (client).
 * - "Premium job offers in Nigeria and overseas": no Nigerian placements are verified; a counsellor confirms which
 *   hiring partners recruit for Nigerian or remote roles. FLAG
 * - "Nigeria is one of the fastest-growing African countries", "enrollment rates increased", "Learnbay is widely known in
 *   Nigeria": no source. FLAG if Learnbay has data.
 * - Classroom or hybrid classroom mode, "9-13 months", "450+ MNC partners", "3 years" vs "1 year" job assistance,
 *   "15-20% early-bird" offer, SQL and R / DSA: as on the other country pages (no centre abroad; 9-month program;
 *   350+ site-wide; client to confirm assistance length; up to 25% scholarship; R and DSA not in modules). FLAG
 * - The master's-program suggestion: a different product with its own page.
 *
 * Web search budget ran out during research (10 Dec 2026): figures come from pages fetched directly that day. Salary
 * figures are market data (Levels.fyi, Legit.ng), never Learnbay outcomes.
 */
// Legit.ng, 15 Sep 2026 (Simon Ayub): data analyst pay in Nigeria a month: entry ₦120,000-₦200,000, mid ₦250,000-
// ₦500,000, senior ₦500,000-₦700,000+; remote dollar roles $1,500-$3,500+ a month; employers named: GTBank, Access Bank,
// Zenith Bank, First Bank, Stanbic IBTC; Flutterwave, Paystack, Kuda, Moniepoint, PiggyVest; MTN, Airtel, Glo; Dangote
const LEGIT = "https://www.legit.ng/ask-legit/guides/1730945-data-analyst-salary-nigeria-2026-local-pay-remote-dollars/";
// Levels.fyi, data scientist, Lagos (updated 10 Dec 2026): median total pay NGN 5.45M a year (9 salaries); 25th
// NGN 2,213,719; 75th NGN 18,295,611
const LV_DS = "https://levels.fyi/t/data-scientist/locations/lagos-nga";
// Levels.fyi, software engineer, Lagos (updated 10 Dec 2026): median NGN 8.29M (26 salaries); 25th NGN 3,102,326; 75th
// NGN 17,107,159
const LV_SWE = "https://www.levels.fyi/t/software-engineer/locations/lagos-nga";
// Standard Bank Group "Scientist, Data", Victoria Island, Lagos (expired): AI and analytics delivery; predictive,
// prescriptive and generative models for credit scoring and fraud detection; MLOps and AIOps; Azure; 5-6 years in data
// science, AI or ML; BSc in CS, statistics, maths or engineering; banking experience strongly preferred
const STANBIC = "/images/job-posts/jobs-standardbankgroup-scientist-data.webp";
// Flutterwave careers: offices incl. Lagos; headquarters San Francisco and Nigeria; banking licence in Nigeria, its
// largest market
const FLW = "https://flutterwave.com/ng/careers";
// 3MTT (Federal Ministry of Communications, Innovation and Digital Economy, with NITDA): 12 skills incl. Data Science,
// Data Analysis & Visualization, AI / Machine Learning; Phase 1 from Dec 2023, 30,000 fellows in 36 states and FCT;
// Phase 2 about 270,000 in three cohorts; average course about three months, hybrid
const MTT = "https://3mtt.nitda.gov.ng/";
// Nigeria Data Protection Commission: "established under the Nigeria Data Protection Act 2023, safeguards data privacy,
// enforces regulations"
const NDPC = "https://ndpc.gov.ng/";
// timeanddate: West Africa Time, UTC+1, no daylight saving
const WAT = "https://www.timeanddate.com/time/zone/nigeria";
export const DS_NIGERIA_COUNTRY = {
    course: "ds",
    place: "nigeria",
    slug: "data-science-course-training-in-nigeria",
    city: "Nigeria",
    key: "nigeria",
    locality: "Lagos",
    region: "Lagos",
    centre: null,
    title: "Data Science Course in Nigeria - IBM Certificate - Learnbay",
    description: "Data science course in Nigeria, live online from 3:30 PM WAT: 9 months of Python, SQL, ML and GenAI with an IBM certificate. INR fee with a naira estimate.",
    ogDescription: "Learn data science live online from Lagos, Abuja or Port Harcourt: Python, statistics, ML and GenAI projects aimed at banking and fintech, an IBM certificate and 25 seats per batch.",
    keywords: [
        "data science course in Nigeria",
        "data science courses in Nigeria",
        "data science training in Nigeria",
        "data science certification in Nigeria",
        "data science course in Lagos",
    ],
    updated: "2026-12-10",
    h1: "Data Science Course in Nigeria",
    h1Span: "Fintech-Ready Skills, Taught Live Online",
    reviewShuffle: 113,
    projectPick: [2, 0, 1],
    country: {
        name: "Nigeria",
        currencies: ["USD", "NGN"],
        zone: {
            label: "Nigerian time",
            weekday: "3:30 - 6:00 PM WAT",
            weekend: "3:30 - 7:30 AM WAT",
            note: "West Africa Time is UTC+1 all year, 4 hours 30 minutes behind IST, with no daylight saving. Weekday classes start mid-afternoon in Nigeria, and the weekend batch starts before dawn.",
        },
        listedFee: "$1,700 (one-time payment)",
        oneTime: 1,
        collab: ["ibm"],
    },
};
const C = DS_NIGERIA_COUNTRY;
const COPY = {
    hero: {
        eyebrow: "Data Science & GenAI · Live Online for Nigeria",
        lede: [
            "Our ",
            k("data science course in Nigeria"),
            " is taught live online, so you can learn from Yaba, Lekki, Ikeja or Abuja without a commute. You build Python, SQL and ML skills on projects shaped like banking and fintech work.",
        ],
    },
    answer: "Learnbay's data science course in Nigeria is its Data Science and GenAI Program. Over 9 months, mentors teach Python, SQL, ML and GenAI live, with weekday sessions from 3:30 PM WAT. The ₹1,20,000 + GST fee is billed in rupees, and a naira estimate sits in the fee section. IBM certifies completion.",
    about: {
        h2: "Data Science Course in Nigeria: The Short Version",
        intro: [
            "There is no Learnbay classroom in Nigeria. Instead, mentors teach every session live online, and you build a portfolio as you go. Here are the three pieces a Lagos recruiter is most likely to open:",
        ],
        outcomes: [
            { icon: "brain", title: "A fraud or credit model", body: "Tested on imbalanced data, with the trade-offs a risk team asks about." },
            { icon: "layers", title: "A transactions dashboard", body: "Power BI on payment data you first clean with SQL and Python." },
            { icon: "rocket", title: "A GenAI support helper", body: "An LLM tool that answers customer questions from product documents." },
        ],
        note: [
            k("The local signal:"),
            " Standard Bank's Lagos data science advert asked for predictive and generative models in credit scoring and fraud detection (",
            src("Standard Bank Group advert, read Dec 2026", STANBIC),
            ").",
        ],
        careerH2: "Is Data Science a Good Career in Nigeria?",
        career: [
            [
                "Yes, especially in finance. According to Legit.ng, banks such as GTBank, Access and Stanbic IBTC, fintechs such as Flutterwave, Kuda and Moniepoint, and telecoms such as MTN all compete for data talent (",
                src("Legit.ng, Sep 2026", LEGIT),
                ").",
            ],
            [
                "Pay, however, varies widely. A Lagos data scientist's median sits near NGN 5.45 million a year on Levels.fyi, yet just 9 people reported it (",
                src("Levels.fyi, Dec 2026", LV_DS),
                "). So treat it as a rough marker.",
            ],
        ],
        stats: [
            { value: "₦5.45M", label: "median Lagos data scientist pay a year (Levels.fyi)" },
            { value: "12", label: "tech skills in 3MTT, data science among them" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `The naira pay and 3MTT figures describe Nigeria, not our learners; also, a 9-salary sample swings easily. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Batch Options for Nigerian Learners",
        intro: "Both batches share one syllabus and one mentor team. In WAT, though, the weekday batch lands in your working afternoon and the weekend batch begins before sunrise. So check which one your week can actually hold.",
        weekday: ["Starts at 3:30 PM WAT, Monday to Thursday", "Doubt-clearing with a mentor, one to one", "Rejoin a skipped topic through another batch"],
        weekend: ["Pre-dawn Saturday and Sunday sessions in WAT", "Project time with your group and mentor", "Keeps your working days untouched"],
        third: ["From Lagos to Kano, you attend everything over the internet", "Request a new timing, batch or mentor when your job changes"],
    },
    join: {
        h2: "Enrolling from Nigeria: Step by Step",
        steps: [
            [k("Message or call a counsellor:"), " ask about the modules, the naira estimate and whether the 3:30 PM or 3:30 AM slot suits you."],
            [k("Do the online skill check:"), " ten minutes, after which you know which modules will feel easy and which need extra time."],
            [k("Get matched to a plan:"), " a profile review sets your pace, and it also decides any scholarship, capped at 25%."],
            [k("Pay in a single transfer:"), " the program is billed in rupees through card or internet banking, then your seat is locked."],
        ],
        hours: "Weekday classes run 3:30 to 6:00 PM WAT, Monday to Thursday. Weekend classes run 3:30 to 7:30 AM WAT on Saturday and Sunday. Project work adds a few more hours each week.",
    },
    why: {
        h2: "Reasons Nigerian Learners Pick Learnbay for Data Science",
        intro: [
            [
                "Because the projects look like the work. This ",
                k("data science training in Nigeria"),
                " uses real-time business simulations, so you can point most of them at BFSI, the sector that hires most data people in Lagos.",
            ],
        ],
        cards: [
            { icon: "rocket", title: "Real-time simulation projects", body: "Live and capstone projects, each with a project mentor." },
            { icon: "layers", title: "Domain electives", body: "Choose by career goal: BFSI for fintech, or HR, marketing, healthcare and more." },
            { icon: "users", title: "1:1 doubt sessions", body: "Mentor time when a model or a query will not behave." },
            { icon: "infinity", title: "3-year Flexi Pass", body: "Rejoin later live batches to repeat a hard module." },
            { icon: "briefcase", title: "Interview support", body: "Mock interviews, resume build-up and LinkedIn profiling." },
            { icon: "award", title: "IBM certificates", body: "IBM course completion and a project certificate for your capstone." },
        ],
        whoH3: "Who Joins from Nigeria?",
        who: [
            { icon: "briefcase", title: "Bankers and fintech staff", body: "Operations, risk and reconciliation teams who want to model, not just reconcile." },
            { icon: "cpu", title: "Telecom and IT staff", body: "Network, support and software people moving into data roles." },
            { icon: "brain", title: "Graduates from any stream", body: "With 6+ months of work experience; Python starts at zero." },
        ],
        whoMore: [
            "Heading a unit at a bank or telco? In that case, the ",
            link("Data Science and AI for Managers", "/datascience/data-science-ai-for-managers"),
            " track may fit better; it has moved 300+ people into data science leadership.",
        ],
        fitH3: "Is the Program a Match for You?",
        fit: {
            yes: ["Any-stream graduate with half a year or more at work", "Ready to spend around 8-10 hours weekly", "Keen on work samples that Lagos panels will review", "Comfortable with school-level statistics"],
            no: ["Only after a certificate, not projects", "Need face-to-face teaching in Nigeria", "Looking for a promised job"],
        },
        vsH3: "How Learnbay Stacks Up for Nigerian Learners",
    },
    domain: {
        h2: "Picking an Industry Elective in Nigeria",
        intro: ["Choose the field you already understand. For many Nigerian learners that means banking or payments; still, telecom, FMCG and health teams need analysts too. Your counsellor can weigh the options with you one to one."],
    },
    cert: { h2: "Certificates for Nigerian Learners", lead: "Finish the program and its capstone, and IBM's name appears on both certificates:" },
    syllabus: {
        h2: "Data Science Syllabus for 2027",
        intro: "Ten modules carry you from your first Python line to agents and Spark. Along the way, statistics and ML come before GenAI, so the newer tools rest on solid basics. Open a module to see every chapter.",
        bodies: [
            "Orientation with your mentors, tool setup and a map of data roles in Nigerian banks, fintechs and telecoms.",
            "Python basics to functions, OOP and regex, then NumPy, Pandas and charts on payment-style tables.",
            "Regression, classification, neural networks and NLP up to BERT, taught so you can explain each model.",
            "Prompting, Hugging Face, RAG with LangChain, fine-tuning, image generation and LLMOps on Azure OpenAI.",
            "AutoGen, CrewAI and LangGraph agents that plan and call tools, linked by MCP and run on AWS Bedrock.",
            "Probability, sampling, tests and EDA, then the models used for credit, churn and fraud decisions.",
            "Text data: cleaning, embeddings, transformers, topic models and NLP scoring for support tickets and reviews.",
            "Excel first, then Power BI with DAX and Tableau dashboards a product or ops lead reads at a glance.",
            "SQL from simple queries to window functions, plus MongoDB for app and event data.",
            "Hadoop and Spark for data volumes like a busy payment platform's.",
        ],
    },
    local: {
        h2: "Nigeria's Data Science Scene: Fintech, Pay and Your Week",
        blocks: [
            { k: "p", r: ["You can train for data work from Nigeria without relocating. The demand is real in Lagos, and remote roles exist as well. Still, the WAT timetable needs a plan, so this section starts with who hires and ends with your week."] },
            { k: "h3", t: "Who Competes for Data Talent in Nigeria" },
            {
                k: "p",
                r: [
                    "Legit.ng names the employers that hire data analysts most often. Broadly, they fall into four groups (",
                    src("Legit.ng, Sep 2026", LEGIT),
                    "):",
                ],
            },
            {
                k: "table",
                caption: "Employers named for data roles in Nigeria (Legit.ng, Sep 2026; market facts, not Learnbay hiring partners)",
                head: ["Sector", "Employers named", "Typical data work"],
                rows: [
                    ["Banks", "GTBank, Access Bank, Zenith Bank, First Bank, Stanbic IBTC", "Credit risk, fraud, customer analytics"],
                    ["Fintechs", "Flutterwave, Paystack, Kuda, Moniepoint, PiggyVest", "Transaction monitoring, growth, product analytics"],
                    ["Telecoms", "MTN, Airtel, Glo", "Churn, usage and network analytics"],
                    ["Conglomerates", "Dangote Group", "Supply chain and sales reporting"],
                ],
            },
            { k: "p", r: ["The table shows who is in the market, not who is hiring this month. So check each company's career page and set alerts before you apply."] },
            { k: "h3", t: "Why Fintech Leads the Demand" },
            {
                k: "p",
                r: [
                    "Payments firms live on data. For example, Flutterwave describes Nigeria as its largest market, holds a banking licence there and keeps an office in Lagos (",
                    src("Flutterwave careers, read Dec 2026", FLW),
                    ").",
                ],
            },
            { k: "p", r: ["Every transfer, card swipe and POS payment leaves a record. As a result, fintech teams need people who can spot fraud, measure growth and explain why customers drop off, often within days, not months."] },
            { k: "p", r: ["That speed shapes interviews too. In particular, fintechs tend to value a working notebook and a clear write-up over a long list of certificates."] },
            { k: "h3", t: "What a Senior Lagos Data Role Asked For" },
            {
                k: "p",
                r: [
                    "One useful example is Standard Bank Group's \"Scientist, Data\" advert for Victoria Island, Lagos, now expired. It asked for 5-6 years in data science or ML and a degree in computer science, statistics, maths or engineering (",
                    src("Standard Bank Group, read Dec 2026", STANBIC),
                    ").",
                ],
            },
            {
                k: "table",
                caption: "That Lagos advert, line by line, against our modules (requirements are the bank's)",
                head: ["Requirement in the advert", "Module that builds it"],
                rows: [
                    ["Predictive models for credit scoring and fraud detection", "Statistics and ML; Foundation for GenAI"],
                    ["Generative AI models", "Advanced Generative AI; Agentic AI"],
                    ["MLOps and AIOps pipelines", "LLMOps on Azure OpenAI; deployment practice on AWS and Azure"],
                    ["Big data frameworks and data engineering", "SQL and MongoDB; Hadoop and Spark"],
                    ["Azure cloud experience", "Azure OpenAI work in the GenAI module"],
                ],
            },
            { k: "p", r: ["You will not match a senior advert after one course. However, the table shows the ladder: start as an analyst, then grow into roles like this one."] },
            { k: "h3", t: "Naira Pay Versus Dollar Pay" },
            {
                k: "p",
                r: [
                    "Legit.ng puts local data analyst pay at ₦120,000 to ₦200,000 a month at entry level, ₦250,000 to ₦500,000 at mid level and ₦500,000 to ₦700,000 or more for seniors (",
                    src("Legit.ng, Sep 2026", LEGIT),
                    ").",
                ],
            },
            { k: "p", r: ["The same article lists remote, dollar-paid analyst roles at about $1,500 to $3,500 or more a month. That gap explains why many Nigerian learners aim for remote work, although those roles are fewer and more contested."] },
            {
                k: "p",
                r: [
                    "For data scientists in Lagos, Levels.fyi reports a 25th percentile of NGN 2,213,719 and a 75th percentile of NGN 18,295,611 a year (",
                    src("Levels.fyi, Dec 2026", LV_DS),
                    "). In other words, employer and experience matter more than the title.",
                ],
            },
            { k: "h3", t: "3MTT and the National Talent Push" },
            {
                k: "p",
                r: [
                    "The federal 3 Million Technical Talent programme, run with NITDA, trains people in 12 skills, including data science, data analysis and AI. Phase 1 began in December 2023 with 30,000 fellows across all 36 states and the FCT (",
                    src("3MTT, read Dec 2026", MTT),
                    ").",
                ],
            },
            { k: "p", r: ["Phase 2 aims to train about 270,000 more, in three cohorts. Consequently, entry-level data candidates in Nigeria will become more common, and a deeper portfolio will matter more."] },
            { k: "h3", t: "3MTT or a Nine-Month Program?" },
            { k: "p", r: ["They suit different needs. According to its site, 3MTT courses average about three months and run in a hybrid format. That makes them a good start for fundamentals."] },
            { k: "p", r: ["This program, by contrast, runs nine months with live mentors, GenAI and agents, domain capstones and placement support. So it suits people who want depth and a reviewed portfolio, and some learners do both in turn."] },
            { k: "h3", t: "The Data Protection Act and Your Projects" },
            {
                k: "p",
                r: [
                    "Nigeria's Data Protection Commission was established under the Nigeria Data Protection Act 2023 to safeguard data privacy and enforce its rules (",
                    src("NDPC, read Dec 2026", NDPC),
                    ").",
                ],
            },
            { k: "p", r: ["So expect banks and fintechs to ask how you handle BVNs, phone numbers and account data. In your projects, therefore, mask personal fields early and keep a short note on why each one is used."] },
            { k: "p", r: ["This is a habit, not legal advice. Even so, it gives you a strong answer when a panel asks about privacy."] },
            { k: "h3", t: "Living with the WAT Timetable" },
            {
                k: "p",
                r: [
                    "Nigeria runs on West Africa Time, UTC+1, with no daylight saving (",
                    src("timeanddate, read Dec 2026", WAT),
                    "). So the IST batches fall at awkward hours, and it is better to plan for that than to hope.",
                ],
            },
            {
                k: "ul",
                items: [
                    [k("Weekday batch, 3:30 to 6:00 PM:"), " workable if your employer allows flexible hours or you finish early on class days."],
                    [k("Weekend batch, 3:30 to 7:30 AM:"), " suits early risers, shift workers and people who keep weekdays for work."],
                    [k("Power and data:"), " keep a charged laptop, a backup power source and a spare data bundle for class time."],
                    [k("A missed class:"), " attend the matching session in a parallel batch, or else rejoin later with the 3-year Flexi Pass."],
                ],
            },
            { k: "p", r: ["Talk to your manager before you enroll. A short, honest request for an early finish twice a week often works better than quietly logging in from your desk."] },
            { k: "h3", t: "Studying Outside Lagos" },
            { k: "p", r: ["Abuja, Port Harcourt, Ibadan, Enugu and Kano all work for the course, because nothing is in person. However, most fintech and bank data teams still sit in Lagos, so your applications will often go there or to remote employers."] },
            { k: "p", r: ["If you cannot move, then lean on remote-friendly roles and on public-sector or oil and gas data work closer to home. Either way, a strong portfolio travels well."] },
            { k: "h3", t: "Telecom Data: Churn, Usage and Airtime" },
            {
                k: "p",
                r: [
                    "Telecoms are the second big employer group. Legit.ng lists MTN, Airtel and Glo among companies hiring data analysts (",
                    src("Legit.ng, Sep 2026", LEGIT),
                    ").",
                ],
            },
            { k: "p", r: ["Their data is huge and fast: calls, data bundles, airtime top-ups and SIM activity. As a result, telecom teams prize SQL speed, churn models and Spark, because a laptop cannot hold a month of usage logs."] },
            { k: "p", r: ["If you already work in a telco, use that. For instance, a capstone on bundle uptake or churn by region speaks directly to the people who will interview you."] },
            { k: "h3", t: "Working for Foreign Employers from Nigeria" },
            { k: "p", r: ["WAT sits close to European working hours, so remote roles with UK or European teams overlap well with a Lagos day. By contrast, American teams usually mean late evenings."] },
            { k: "p", r: ["Remote employers judge you almost entirely on written work. Therefore, write clear READMEs, keep your GitHub tidy, and record a short video walking through one project."] },
            { k: "p", r: ["Also, be ready for paid trial tasks and contract roles before a full-time offer. That is normal for remote data work, not a red flag on its own."] },
            { k: "h3", t: "A Portfolio Built for Lagos and Remote Panels" },
            {
                k: "ul",
                items: [
                    [k("One fintech project:"), " fraud, credit or transaction monitoring, with the cost of errors spelled out."],
                    [k("One text or GenAI project:"), " a ticket sorter or help-centre assistant, since support teams are large here."],
                    [k("One dashboard:"), " Power BI on payment or sales data, because bank panels nearly always test reporting."],
                    [k("A short write-up for each:"), " the question, the data, the method and the business answer."],
                ],
            },
            { k: "p", r: ["Keep each repository public only if the data allows it. Otherwise, use synthetic data and say so clearly."] },
            { k: "h3", t: "Fintech Problems You Can Practise On" },
            { k: "p", r: ["These are directions for course projects or BYOP, using public or synthetic data. Note that they are not claims about past learner work:"] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Card fraud alerts", body: "Flag unusual transactions on imbalanced data, then tune the alert threshold." },
                    { icon: "brain", title: "Thin-file credit scoring", body: "Score borrowers with little bureau history from repayment behaviour." },
                    { icon: "layers", title: "Agent cash forecasting", body: "Forecast daily cash needs for a network of POS agents with time series." },
                    { icon: "file", title: "Support ticket sorter", body: "Route customer complaints by topic and urgency with NLP." },
                    { icon: "cpu", title: "Telecom churn model", body: "Predict which subscribers will leave and what offer might keep them." },
                    { icon: "rocket", title: "Product FAQ assistant", body: "A RAG chatbot that answers from a fintech's help-centre articles." },
                ],
            },
            { k: "h3", t: "From Your Current Job to a Data Job" },
            {
                k: "table",
                caption: "Switches Nigerian professionals commonly aim for (a planning aid; results vary by person)",
                head: ["Your role now", "First data target", "Focus in the course"],
                rows: [
                    ["Bank operations or reconciliation", "Risk or fraud analyst", "SQL, classification, anomaly detection"],
                    ["Fintech customer support lead", "Product or support analyst", "NLP on tickets, Power BI, A/B testing basics"],
                    ["Telecom network or sales staff", "Churn or revenue analyst", "Statistics, churn models, dashboards"],
                    ["FMCG sales or distribution", "Supply chain analyst", "Forecasting, SQL, supply chain elective"],
                    ["Backend or mobile developer", "ML engineer", "Model tuning, Spark, LLMOps"],
                    ["Accountant or auditor", "Financial data analyst", "Python, Excel to Power BI, BFSI elective"],
                ],
            },
            { k: "h3", t: "Your Nine Months in Three Stretches" },
            { k: "p", r: ["The bands below are approximate. Even so, they show how the portfolio builds up steadily, rather than arriving all at the end."] },
            {
                k: "table",
                caption: "Three stretches of roughly three months each (a guide, since every batch sets its own calendar)",
                head: ["Stretch", "Modules", "What a Lagos recruiter could see"],
                rows: [
                    ["Months 1-3", "Induction, Python for GenAI, Foundation for GenAI", "Clean notebooks and a first fraud classifier"],
                    ["Months 4-6", "Generative AI, Agentic AI, Statistics and ML", "A support assistant, a small agent and a tested credit model"],
                    ["Months 7-9", "Text ML, BI, SQL and MongoDB, Hadoop and Spark, capstones", "A ticket classifier, a dashboard and a BFSI capstone"],
                ],
            },
            { k: "h3", t: "How to Read a Nigerian Data Job Post" },
            {
                k: "ul",
                items: [
                    [k("\"Data analyst\" at a bank:"), " expect SQL, Excel and Power BI tests first; models come later."],
                    [k("\"Data scientist\" at a fintech:"), " expect Python, a take-home task and questions on fraud or growth metrics."],
                    [k("\"Remote, paid in USD\":"), " expect a portfolio link, a written test and an English-language video interview."],
                    [k("Years of experience:"), " treat it as a guide, since a strong project can stand in for some of it at junior level."],
                ],
            },
            { k: "h3", t: "Preparing for Take-Home Tests" },
            { k: "p", r: ["Fintechs often send a dataset and a deadline. So practise the full loop during the course, not just the model:"] },
            {
                k: "ol",
                items: [
                    ["First, read the brief twice and write the business question in one line."],
                    ["Then clean the data and note every assumption you made."],
                    ["Next, start with a simple model, and improve it only if the gain is clear."],
                    ["Finally, add a one-page summary a manager can read in two minutes."],
                ],
            },
            { k: "p", r: ["Career Service Pro's mock interviews then let you defend that work aloud, with feedback."] },
            { k: "h3", t: "Chidi's Story" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Chidi, 28, works in revenue assurance at a telecom firm in Abuja. Because his evenings are busy, he joins the weekend batch at 3:30 AM WAT and naps afterwards."] },
            { k: "p", r: ["By month five he has a churn model and a small agent that summarises weekly revenue reports. Then his BFSI capstone scores fraud risk on synthetic mobile-money data, and he applies to Lagos fintechs."] },
            { k: "h3", t: "Paying in INR from Nigeria" },
            { k: "p", r: ["Your invoice is in Indian rupees, so the naira total shifts whenever exchange rates do. To help, the fee panel shows dollar and naira estimates built from today's rate, with a 7% conversion fee included."] },
            { k: "p", r: ["In addition, a $1,700 one-time figure appears for overseas learners. Before paying, ask your counsellor which amount applies and which card or bank route works best from Nigeria."] },
            { k: "h3", t: "Before You Enroll: Five Checks" },
            {
                k: "ul",
                items: [
                    [k("Hours:"), " test the 3:30 PM or 3:30 AM slot for two weeks before you commit."],
                    [k("Power and internet:"), " confirm your backup setup works for a 2.5 or 4-hour class."],
                    [k("Manager:"), " agree class-day hours if you choose the weekday batch."],
                    [k("Domain:"), " pick the industry you know, since it shapes your elective and capstone."],
                    [k("Target roles:"), " save three Lagos or remote adverts and track the skills they ask for."],
                ],
            },
            { k: "h3", t: "Oil, Gas and Public-Sector Data" },
            { k: "p", r: ["Away from Lagos fintech, energy firms in the Niger Delta and public agencies in Abuja also collect large datasets. Their focus tends to be reporting, forecasting and equipment or asset data, rather than consumer apps."] },
            { k: "p", r: ["So if you work near Port Harcourt or Abuja, consider the manufacturing or supply chain elective. Then build a forecasting capstone, because it transfers well to energy and government work."] },
            { k: "h3", t: "When to Start Applying" },
            { k: "p", r: ["Do not wait for the certificate. Once your first fraud or churn model is reviewed, usually around the middle of the course, start applying for analyst roles that match it."] },
            { k: "p", r: ["Meanwhile, keep building. Each new project gives you something fresh to discuss, and early interviews show you which skills to sharpen before the capstone."] },
            { k: "h3", t: "Common Questions from Nigerian Learners" },
            {
                k: "ul",
                items: [
                    [k("Do I need a computer science degree?"), " No. Graduates from any stream can join with 6+ months of work experience."],
                    [k("Will the IBM certificate get me hired?"), " Not by itself. Projects and interviews carry most of the weight."],
                    [k("Is there a job guarantee?"), " No, but you do get placement assistance through Career Service Pro."],
                    [k("Can I join from Port Harcourt or Ibadan?"), " Yes. Classes are online, so any city with a stable connection works."],
                ],
            },
            { k: "note", r: ["The naira, dollar and headcount figures in this section each link to their publisher. They describe Nigeria's job market only; none of them is a Learnbay outcome, and none promises a job."] },
        ],
    },
    genai: {
        h2: "GenAI in This Program, for Learners in Nigeria",
        body: [
            ["Fintech support and operations teams already use LLMs. So you cover prompting, embeddings, retrieval pipelines in LangChain and LlamaIndex, and fine-tuning; you also learn to keep customer data out of public chatbots."],
            [
                "Then you move on to agents with AutoGen, CrewAI and LangGraph. For a wider look at agents, see ",
                link("agentic AI and the data scientist's job", "/blogs/accelerate-data-science-careers-in-agentic-ai"),
                ".",
            ],
        ],
    },
    salary: {
        caption: "Nigerian data pay from two sources: yearly totals from Levels.fyi (Dec 2026) and monthly analyst bands from Legit.ng (Sep 2026). Both describe the market, not Learnbay outcomes.",
        head: ["Role", "Figure", "Source"],
        rows: [
            ["Data scientist, Lagos (9 salaries)", "Median about NGN 5.45 million a year", "Levels.fyi, Dec 2026"],
            ["Software engineer, Lagos (26 salaries)", "Median about NGN 8.29 million a year", "Levels.fyi, Dec 2026"],
            ["Data analyst, entry level", "₦120,000 - ₦200,000 a month", "Legit.ng, Sep 2026"],
            ["Data analyst, mid level", "₦250,000 - ₦500,000 a month", "Legit.ng, Sep 2026"],
            ["Data analyst, senior", "₦500,000 - ₦700,000+ a month", "Legit.ng, Sep 2026"],
        ],
    },
    tools: { h2: "Tools You Will Use", lead: "tools across the course; for Lagos fintech and bank roles, especially, SQL, Python and Power BI come up first, while Spark and Azure matter for platform jobs." },
    placement: {
        h2: "Placement Support for Nigerian Learners",
        lead: [
            "Above 1,000 of our alumni moved straight into work after graduating. Hit a 70% average across course tasks, and Career Service Pro then covers:",
        ],
        bullets: ["1:1 mock interviews for bank, fintech or remote roles", "Resume preparation around your projects", "LinkedIn profiling", "Profile referrals through Learnbay's 350+ hiring partners"],
        jobsH2: "Which Data Science Jobs Suit Nigerian Learners?",
        jobsLead: ["Once your capstone is done, you can apply for titles like these:"],
        market: [
            { k: "p", r: ["In Nigeria, banks, fintechs and telecoms lead the hiring, mostly in Lagos. In addition, remote roles paid in dollars are open to strong portfolios."] },
            {
                k: "ul",
                items: [
                    [k("Banks and fintechs:"), " GTBank, Access, Stanbic IBTC, Flutterwave, Kuda and Moniepoint are among employers named (", src("Legit.ng, Sep 2026", LEGIT), ")."],
                    [k("Flutterwave:"), " offices in Lagos and a banking licence in Nigeria, its largest market (", src("Flutterwave careers, read Dec 2026", FLW), ")."],
                    [k("Get it confirmed:"), " before enrolling, ask which Learnbay hiring partners currently take Nigerian or remote candidates."],
                ],
            },
        ],
        salaryH3: "Data Scientist Salary in Nigeria",
        salaryLead: [
            "Nine Lagos data scientists on Levels.fyi put the yearly median near NGN 5.45 million (",
            src("Levels.fyi, Dec 2026", LV_DS),
            "). Because that sample is tiny, the table adds monthly analyst bands from a Nigerian publisher:",
        ],
        salaryNote: ["Treat these as rough guides: small samples, the exchange rate and dollar-paid remote jobs all push them around. Also, none of them is a Learnbay result."],
    },
    projects: {
        h2: "Hands-On Data Science Projects",
        intro: "Projects are real-time simulations of business problems, done in groups under a project mentor. Then you choose a capstone in your domain, and earn an IBM project certificate once you finish it.",
        pick: [2, 0, 1],
        demand: {
            h3: "Projects That Match Nigerian Demand",
            lead: ["Use this table to decide which projects to lead with when you apply in Nigeria:"],
            caption: "Where Nigerian hiring meets the course projects (signals from public pages; Learnbay placements are not implied)",
            head: ["Need in Nigeria", "Where it shows", "Matching project or module"],
            rows: [
                ["Customer feedback at banks and fintechs", [src("Legit.ng, Sep 2026", LEGIT)], "Amazon Customer Review Analysis (NLP), Advanced ML for text"],
                ["Credit scoring and fraud models", [src("Standard Bank Group advert", STANBIC)], "Statistics and ML module, BFSI elective capstone"],
                ["App and device data", "A common product analytics task in consumer apps", "Samsung Health Monitor App (activity tracking from mobile data)"],
                ["Staff performance in large teams", "A standard HR analytics task", "IBM HR Analytics (employee performance models), HR elective"],
            ],
            source: ["Company and advert details were checked on their public pages on 10 Dec 2026. They describe Nigerian demand, and none of them implies a Learnbay partnership."],
        },
    },
    centre: {
        h2: "Learning Live Online from Nigeria",
        body: [
            ["Nigeria has no Learnbay centre, and you will not miss one. All teaching, project feedback and interview practice happen live online, at the WAT times listed above."],
            ["Should a power cut or a work call knock out a session, attend it with another batch. Or, if needed, shift to a later batch or ask for a new mentor."],
            ["The company's centres and labs are all in India; however, nothing in the program requires you to go there."],
        ],
    },
    guidesIntro: "Building a data career from Lagos or Abuja? Start with these reads on comparing programs, planning a roadmap and the jobs that follow.",
    faq: [
        {
            q: "How much is the data science course for learners in Nigeria?",
            a: "You pay ₹1,20,000 plus 18% GST in a single payment, billed in rupees by card or internet banking. The fee panel turns that into dollars and naira at today's rate, with a 7% conversion fee. A $1,700 figure is also listed for overseas learners; your counsellor confirms which applies.",
        },
        {
            q: "What are the class times in Nigeria?",
            a: "Weekday classes run Monday to Thursday, 3:30 to 6:00 PM WAT. Weekend classes run Saturday and Sunday, 3:30 to 7:30 AM WAT. Because Nigeria does not use daylight saving, the times hold all year.",
        },
        {
            q: "Is there a Learnbay classroom in Lagos or Abuja?",
            a: "No. Nigerian learners attend purely over the internet, so a phone hotspot in Ikeja works as well as an office in Victoria Island. Lessons, project feedback and interview practice are all remote.",
        },
        {
            q: "Which companies hire data professionals in Nigeria?",
            a: "Legit.ng names banks such as GTBank, Access, Zenith, First Bank and Stanbic IBTC, fintechs such as Flutterwave, Paystack, Kuda and Moniepoint, telecoms such as MTN and Airtel, and Dangote Group. Then check each company's career page for current openings.",
        },
        {
            q: "What does a data scientist earn in Nigeria?",
            a: "For Lagos, Levels.fyi shows a median near NGN 5.45 million a year, though only 9 people reported (December 2026). Meanwhile, Legit.ng places mid-level analysts at ₦250,000 to ₦500,000 monthly. Both describe the market, so neither is a Learnbay outcome.",
        },
        {
            q: "How is this different from 3MTT?",
            a: "3MTT is a federal programme with courses that average about three months. By contrast, this is a nine-month, mentor-led program with GenAI, agents, domain capstones and placement support. So some learners start with 3MTT and add depth here later.",
        },
        {
            q: "Are part payments or discounts possible?",
            a: "Part payments depend on the offer running at the time, so check with your counsellor. Also, a strong profile can earn a scholarship of up to 25%, and colleagues who sign up together get 5% off as two, 8% as three and a ceiling of 10% from four.",
        },
        {
            q: "Do Nigerian learners get placement support?",
            a: "Yes. After you reach 70% in course tasks, you get mock interviews, resume help and LinkedIn profiling. A counsellor then tells you which partners are hiring for Nigerian or remote roles. Still, no job is guaranteed.",
        },
    ],
    faqLabel: "Data Science Course in Nigeria",
    faqSub: "Questions from Nigerian learners: the naira estimate, WAT class times, employers and salaries",
    courseDescription: "Live online data science training for Nigeria, on WAT-converted batches: 9 months on Python, statistics, ML, GenAI and agents, dashboards, databases and Spark, with fintech-style simulation projects, IBM certificates and placement assistance.",
    closing: {
        title: "Find your starting point: a 10-minute skill-gap test.",
        body: "In ten minutes, see how your skills compare with what Lagos banks, fintechs and remote teams test. Prefer a conversation? Then a counsellor is a call or WhatsApp away.",
        related: ["Weighing up several courses? Start with ", link("how to choose a data science program", "/blogs/how-to-choose-the-right-data-science-program-for-your-career-goals"), "."],
    },
    areasLede: "Learners join the live online classes from Lagos, Abuja, Port Harcourt, Ibadan and across Nigeria.",
    sources: [
        `${LEGIT} | Data analyst pay in Nigeria (15 Sep 2026): entry ₦120,000-₦200,000/month, mid ₦250,000-₦500,000, senior ₦500,000-₦700,000+; remote $1,500-$3,500+; employers named (banks, fintechs, telecoms, Dangote) | 10 Dec 2026`,
        `${LV_DS} | data scientist, Lagos: median total pay NGN 5.45M/yr, 9 salaries, 25th NGN 2,213,719, 75th NGN 18,295,611 (updated 10 Dec 2026) | 10 Dec 2026`,
        `${LV_SWE} | software engineer, Lagos: median NGN 8.29M/yr, 26 salaries (updated 10 Dec 2026) | 10 Dec 2026`,
        `${STANBIC} | Standard Bank Group "Scientist, Data", Victoria Island, Lagos (expired): credit scoring, fraud detection, generative AI, MLOps, Azure, 5-6 years | 10 Dec 2026`,
        `${FLW} | Flutterwave careers: Lagos office, HQ San Francisco and Nigeria, banking licence in Nigeria | 10 Dec 2026`,
        `${MTT} | 3MTT: 12 skills incl. data science; Phase 1 Dec 2023, 30,000 fellows, 36 states + FCT; Phase 2 ~270,000; courses ~3 months, hybrid | 10 Dec 2026`,
        `${NDPC} | Nigeria Data Protection Commission, established under the Nigeria Data Protection Act 2023 | 10 Dec 2026`,
        `${WAT} | West Africa Time, UTC+1, no daylight saving | 10 Dec 2026`,
    ],
};
export const applyCountry = (d) => buildCourseCity(d, DS_COURSE, C, COPY);
