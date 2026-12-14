import { ML_COURSE } from "../course-ml";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Machine Learning Course in Canada: the LIVE URL /datascience/canada/machine-learning-course-training-in-canada, moved
 * onto the course-city kit as a country page (client, 10 Dec 2026). Live online only, taught from India in IST; the page
 * states the batches in Eastern and Pacific time and says plainly that the weekday batch is a Canadian morning. No
 * classroom or lab claim in Canada; the INR fee shows with a USD / CAD conversion tab (client rule, 4 Dec 2026). Sells
 * the Generative AI and Machine Learning Program for Tech Professionals (course-ml.ts): IBM and Microsoft certificates
 * (never IIT Patna), 9 months, 2-year Flexi Pass, 8-10 interview calls. Keywords: machine learning course in Canada,
 * ML course in Canada, machine learning training in Canada, machine learning certification Canada. AI terms stay with
 * the AI Canada page; data science terms with the DS Canada page.
 *
 * Live claims (data/datascience__canada__machine-learning-course-training-in-canada.json, read 10 Dec 2026)
 * CARRIED
 * - Program for working professionals with little or no ML experience; Module 0 programming classes for non-coders and
 *   hackathons to self-assess coding: who cards, syllabus (Python bootcamp), FAQ.
 * - Co-powered by IBM; IBM course completion certificate and IBM project certificate: kit certificate list (IBM,
 *   Microsoft, capstone).
 * - Domain electives (BFSI, Manufacturing, Energy/Oil and Gas, Healthcare, Supply Chain/E-Commerce/Retail), included in
 *   the fee and chosen by experience: kept by the kit from the live list; domain intro, FAQ.
 * - Live interactive sessions with personal attention; choose batch and instructor; mentor change on request; backup
 *   classes in another batch: modes, centre section.
 * - Cloud lab for live projects; group projects with a project mentor; 2 capstones by domain: projects intro, local.
 * - Job assistance: 1:1 career counselling, resume preparation, soft skills, mock interviews, referrals to partner
 *   companies and consultancies, 1 year after completion, 70% eligibility: placement bullets with the program's 8-10
 *   interview calls; eligibility and length answered on the program page (the kit's FAQ hub).
 * - "Learnbay has a network of learners working at 350+ companies": kit logos and stats (350+ hiring partners).
 * - ₹1,59,000 (+ 18% GST on the fee block), no-cost EMI on a credit card, scholarship on profile review (up to 25%).
 * - Regression, decision trees, clustering; theory and practice weighted equally: syllabus bodies.
 * LEFT OUT
 * - "13 months" (program, FAQ): the program is 9 months, about 275 hours (course-ml.ts).
 * - "3 years" Flexi subscription: the program FAQ gives 2 years.
 * - "6 certificates", "15 live industrial MNC projects": counts not on the program page; the page names the program's
 *   IBM, Microsoft and capstone certificates and the live project cards. FLAG if the extra IBM badges are still issued.
 * - "Hundreds of learners ... securing top positions at JP Morgan, Adobe and Salesforce" and "mock interviews to the
 *   standards of major MNCs across Canada": no Canada-specific hiring or placement is verified. FLAG
 * - "Classroom and online modes", hybrid classroom capstones: Learnbay has no centre in Canada.
 * - EMI "INR 7,539/month up to 18 months", interest-free loan on Aadhaar, PAN and payslips, "15-20% early-bird
 *   scholarship": no monthly figure is published for this program; Indian loan documents do not suit Canadian learners;
 *   the current offer is up to 25% on profile review. FLAG whether EMI works on Canadian cards.
 * - "Fee inclusive of GST" (FAQ) vs "+ 18% GST" (fee block): the kit's "+ 18% GST" is the program page's. FLAG
 * - "Machine learning, also known as AI": inaccurate; "best", "world-class", "most comprehensive": superlatives.
 * - "Python and R programming", "cloud computing and DevOps electives": not in the current modules or elective list.
 *
 * Sources read 10 Dec 2026 are in COPY.sources. Salary figures are market data, never Learnbay outcomes.
 */
// Job Bank (Government of Canada), Machine Learning Engineer, NOC 21211, wages updated 18 Nov 2026 (reference period
// 2024-2025), hourly CAD low / median / high by economic region: Toronto 32.69 / 52.20 / 82.05; Ottawa 32.00 / 53.85 /
// 71.79; Kitchener-Waterloo-Barrie 38.35 / 51.37 / 66.67 (Ontario page)
const JB_ON = "https://www.jobbank.gc.ca/marketreport/wages-occupation/296364/ON";
// Job Bank, BC page: Lower Mainland-Southwest 34.45 / 55.00 / 88.94; Vancouver Island and Coast 30.95 / 49.50 / 74.29
const JB_BC = "https://www.jobbank.gc.ca/marketreport/wages-occupation/296364/BC";
// Job Bank, Quebec page: Montreal 30.00 / 45.00 / 60.44
const JB_QC = "https://www.jobbank.gc.ca/marketreport/wages-occupation/296364/QC";
// Job Bank, Alberta page: Calgary 28.21 / 51.01 / 75.00; Edmonton 29.77 / 46.77 / 67.96
const JB_AB = "https://www.jobbank.gc.ca/marketreport/wages-occupation/296364/AB";
// Job Bank, requirements for NOC 21211 (modified 1 Dec 2026): a bachelor's degree in statistics, mathematics, computer
// science or computer systems engineering, or a college program in computer science, is usually required; a master's
// or doctoral degree is usually required; programming and statistical modelling or ML experience usually required;
// "this occupation is not regulated in Canada"
const JB_REQ = "https://www.jobbank.gc.ca/marketreport/requirements/296364/ca";
// Levels.fyi, ML / AI software engineer, Canada, updated 10 Dec 2026: median total pay CA$152,651 (501 salaries); 25th
// CA$118,877, 75th CA$210,378, 90th CA$270,373
const LEVELS_ML = "https://www.levels.fyi/t/software-engineer/focus/ml-ai/locations/canada";
// Levels.fyi, data scientist, Canada, updated 9 Dec 2026: median CA$123,993 (253 salaries); 25th CA$102,327, 75th
// CA$154,884, 90th CA$202,105
const LEVELS_DS = "https://www.levels.fyi/t/data-scientist/locations/canada";
// TD Stories, 20 Aug 2025: Layer 6 is TD's AI research and development centre, "over 200 colleagues", grown more than
// 10 times since TD acquired it in 2018; built the TD Securities AI virtual assistant; works with every TD business;
// hires about 60% of its talent straight after university programs
const LAYER6 = "https://stories.td.com/ca/en/article/td-ai-jobs-layer-6";
// Vector Institute, 2024-25 annual report post (22 Jul 2025): knowledge transfer across 32 industry sponsors; CIBC
// (founding sponsor), Unilever (new Gold sponsor), Hitachi Rail (Gold sponsor); 92% of graduates from Vector-recognized
// programs employed or in further education, 91% remaining in Ontario
const VECTOR = "https://vectorinstitute.ai/?p=24386";
// CIFAR, Pan-Canadian AI Strategy page (read 10 Dec 2026): launched 2017 as the first national AI strategy in the
// world; National AI Institutes Amii (Edmonton), Mila (Montreal), Vector Institute (Toronto); more than 125 leading
// researchers supported
const CIFAR = "https://cifar.ca/ai/";
export const ML_CANADA_COUNTRY = {
    course: "ml",
    place: "canada",
    slug: "machine-learning-course-training-in-canada",
    city: "Canada",
    key: "canada",
    locality: "Canada",
    region: "Canada",
    centre: null,
    title: "Machine Learning Course in Canada, Live Online | Learnbay",
    description: "Machine learning course in Canada, live online: 9 months of Python, statistics, ML models, TensorFlow and GenAI, with IBM and Microsoft certificates.",
    ogDescription: "Live online machine learning training for working professionals across Canada: early-morning West Coast or Friday-night batches, domain capstones, 25 seats per batch, and IBM and Microsoft certificates.",
    keywords: ["machine learning course in Canada", "ML course in Canada", "machine learning training in Canada", "machine learning certification Canada", "online machine learning course Canada"],
    updated: "2026-12-10",
    h1: "Machine Learning Course in Canada",
    h1Span: "Live Online, with IBM and Microsoft Certificates",
    reviewShuffle: 73,
    country: {
        name: "Canada",
        currencies: ["USD", "CAD"],
        zone: {
            label: "Eastern and Pacific time",
            weekday: "9:30 AM - 12:00 PM ET, 6:30 - 9:00 AM PT",
            weekend: "Friday and Saturday, 9:30 PM - 1:30 AM ET, 6:30 - 10:30 PM PT",
            note: "These are standard-time conversions. From March to November, daylight saving moves every class one hour later on the Canadian clock.",
        },
    },
};
const C = ML_CANADA_COUNTRY;
const COPY = {
    hero: {
        eyebrow: "Machine Learning & GenAI · Live Online for Canada",
        lede: [
            "Our ",
            k("machine learning course in Canada"),
            " runs on India time, which suits early risers in BC and night owls in Ontario. Build regression, boosting and TensorFlow models with a mentor, then finish with capstones in your own field.",
        ],
    },
    answer: "Learnbay's machine learning course in Canada is the Generative AI and Machine Learning Program for Tech Professionals: 9 months, about 275 hours, of live online classes from Python basics to boosted models, neural networks and LLM apps. Weekday classes start 6:30 AM PT (9:30 AM ET). Billed in rupees at ₹1,59,000 + GST, it ends with IBM and Microsoft certificates.",
    about: {
        h2: "Machine Learning Course in Canada: The Short Version",
        intro: [
            "This is an online program for people who already hold a job, so nothing needs a campus. Every module ends in a piece of work a Canadian hiring manager can open and test. By month nine you will have:",
        ],
        outcomes: [
            { icon: "brain", title: "A model comparison", body: "Four classifiers on one dataset, judged with the right metric." },
            { icon: "layers", title: "A Spark and SQL pipeline", body: "Data pulled, cleaned and summarised at a size a laptop cannot hold." },
            { icon: "cpu", title: "A TensorFlow model", body: "A neural network for text or images, trained on cloud ML services." },
        ],
        note: [
            k("Why Canada, why now:"),
            " Canada launched the world's first national AI strategy in 2017, and its three AI institutes in Edmonton, Montreal and Toronto still anchor the field (",
            src("CIFAR, read Dec 2026", CIFAR),
            ").",
        ],
        careerH2: "Is Machine Learning a Good Career Choice in Canada?",
        career: [
            [
                "Yes, if you bring experience as well as skills. Job Bank says most ML engineer and data scientist roles usually ask for a degree in a quantitative field, and often a graduate degree (",
                src("Job Bank, Dec 2026", JB_REQ),
                ").",
            ],
            [
                "So this course works best as an upskilling route for people already in tech, finance or engineering. It adds working models to a background employers already trust.",
            ],
        ],
        stats: [
            { value: "CA$152K", label: "median ML / AI engineer pay, Canada (501 reports)" },
            { value: "$52.20", label: "median hourly wage, Toronto Region, NOC 21211" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `Canadian market figures above come from linked sources, not from Learnbay results. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Which Batch Works on a Canadian Clock",
        intro: "In winter, Toronto sits ten and a half hours behind the trainers, and Vancouver thirteen and a half. So the slots flip: an Indian evening class becomes your morning, and a Saturday-morning class in India becomes your Friday night.",
        weekday: ["Monday to Thursday mornings on the Canadian clock", "Before work on the West Coast, about 10 live hours a week", "Recordings for days a meeting clashes"],
        weekend: ["Friday and Saturday nights on the Canadian clock", "Evening in BC and Alberta, late night in Ontario and Quebec", "About 8 live hours a week, with project time"],
        third: ["Lectures, reviews and mock interviews online from any province", "Batch and mentor chat on the Learnbay app"],
    },
    join: {
        h2: "Joining the ML Program from Canada",
        steps: [
            [k("Speak to a counsellor:"), " on a call or WhatsApp, about the modules, the INR fee and the slot that suits your province."],
            [k("Do the skill check:"), " a 10-minute online test of your Python and statistics."],
            [k("Get your profile reviewed:"), " it confirms your year of work experience and sets any scholarship, up to 25%."],
            [k("Secure your seat:"), " pay ₹1,59,000 + GST after you check today's CAD estimate in the fee section."],
        ],
        hours: "In standard time the weekday class runs 6:30 to 9:00 AM in Vancouver and 9:30 AM to noon in Toronto, Monday to Thursday. The weekend class runs Friday and Saturday, 6:30 to 10:30 PM Pacific or 9:30 PM to 1:30 AM Eastern. Add one hour under daylight saving.",
    },
    why: {
        h2: "Why Choose Learnbay's Machine Learning Training from Canada?",
        intro: [
            [
                "Because it is built around your existing career, not a fresh start. This ",
                k("machine learning training in Canada"),
                " needs a year of work experience, then turns that experience into electives and capstones.",
            ],
        ],
        cards: [
            { icon: "users", title: "Live mentor classes", body: "Questions answered in the session, plus 1:1 doubt slots." },
            { icon: "layers", title: "Domain capstones", body: "Two capstones in banking, health, energy, retail or manufacturing." },
            { icon: "briefcase", title: "8-10 interview calls", body: "With resume work, soft skills sessions and mock interviews." },
            { icon: "infinity", title: "2-year Flexi Pass", body: "Switch batches when daylight saving or a new job shifts your week." },
            { icon: "cpu", title: "Cloud lab", body: "Run projects in the cloud lab, then train on AWS and Azure ML." },
            { icon: "award", title: "IBM and Microsoft", body: "Certificates from both, with a separate one for your capstone." },
        ],
        whoH3: "Who Joins This Program from Canada?",
        who: [
            { icon: "cpu", title: "Developers and QA engineers", body: "Tech staff adding model building, testing and deployment to their work." },
            { icon: "briefcase", title: "Analysts in banks and insurers", body: "People who already know SQL and want predictive models." },
            { icon: "brain", title: "Engineers outside software", body: "Rail, energy or plant engineers who want forecasting skills." },
        ],
        whoMore: [
            "More interested in GenAI apps and AI agents? The ",
            link("AI course in Canada", "/datascience/canada/artificial-intelligence-ai-course-training-canada"),
            " page covers the GenAI and Agentic AI Master Program.",
        ],
        fitH3: "Is This Program Right for You?",
        fit: {
            yes: ["You bring at least a year on the job, in any field", "One of the two slots fits your province", "Roughly 8-10 weekly hours are yours to give until the end", "You want IBM and Microsoft certificates with projects"],
            no: ["You need a Canadian degree or diploma", "Neither the morning nor the Friday-night slot fits", "You expect a guaranteed job offer"],
        },
        vsH3: "Learnbay Compared with Videos and a Full Degree",
    },
    domain: {
        h2: "Which Domain Should You Pair with Machine Learning?",
        intro: ["Recruiters prefer ML skills tied to an industry, because domain knowledge improves feature choices. So pick the sector you work in now. For example, a credit analyst picks BFSI and a rail engineer picks manufacturing. Electives and capstones are part of the fee."],
    },
    cert: { h2: "Certificates for Learners in Canada", lead: "This program issues three certificates, delivered digitally, so you can share them from any province:" },
    syllabus: {
        h2: "Machine Learning Syllabus for 2027",
        intro: "Six modules move from a coding bootcamp to statistics, classic ML, GenAI, big data tools and deep learning in the cloud. Open a module to see its chapters; theory and practice get equal time.",
        bodies: [
            "Module 0 for non-coders: setting up Python, syntax, control flow and basic data structures, with hackathons to self-test.",
            "Clean Python habits, file and error handling, regex and scraping, then NumPy arrays, Pandas tables and Seaborn charts.",
            "Population and sample, hypothesis tests and linear algebra, then KNN, trees, random forests, PCA, SVM and XGBoost.",
            "From deep learning foundations to transformers and LLMs, prompt design, the OpenAI API and agent components.",
            "SQL and NoSQL with MongoDB, Power BI, Hadoop and Spark, then time series forecasting with ARIMA.",
            "Neural networks in TensorFlow, NLP pipelines, computer vision and reinforcement learning, then AWS and Azure ML.",
        ],
    },
    local: {
        h2: "Learning Machine Learning from Canada: Employers, Pay and Planning",
        blocks: [
            { k: "p", r: ["Canada helped invent modern deep learning, and its banks and manufacturers now run ML in production. This section covers who builds those models, what the work pays by region, and how to fit an India-time course into a Canadian week."] },
            { k: "h3", t: "Canada's AI Institutes and What They Mean for You" },
            { k: "p", r: ["The Pan-Canadian AI Strategy began in 2017. It funds three national institutes: Amii in Edmonton, Mila in Montreal and the Vector Institute in Toronto, and it supports more than 125 leading researchers (", src("CIFAR, read Dec 2026", CIFAR), ")."] },
            { k: "p", r: ["Most of those roles are research posts. However, the institutes also work with companies, and that is where applied ML jobs grow."] },
            { k: "h3", t: "Industry Around the Vector Institute" },
            { k: "p", r: ["Vector reported knowledge transfer across 32 industry sponsors in 2024-25. CIBC is a founding sponsor, while Unilever and Hitachi Rail are Gold sponsors (", src("Vector Institute, Jul 2025", VECTOR), ")."] },
            { k: "p", r: ["The same report says 92% of graduates from Vector-recognized programs were employed or in further study, and 91% stayed in Ontario (", src("Vector Institute, Jul 2025", VECTOR), "). Those are graduate degree programs, not this course, but they show where Ontario's ML talent goes."] },
            { k: "h3", t: "Banks Building Their Own ML Teams" },
            { k: "p", r: ["Layer 6 is TD's AI research and development centre. It has over 200 people and has grown more than tenfold since TD bought it in 2018 (", src("TD Stories, Aug 2025", LAYER6), ")."] },
            { k: "p", r: ["It built an AI virtual assistant for TD Securities staff and works with every part of the bank. Its leaders estimate that about 60% of its hires come straight from university (", src("TD Stories, Aug 2025", LAYER6), ")."] },
            { k: "p", r: ["That last figure matters. It means bank ML teams often hire graduates, so a mid-career learner competes on domain depth and finished projects instead of credentials alone."] },
            {
                k: "table",
                caption: "Named ML employers and sponsors in Canada (public sources read 10 Dec 2026; not Learnbay hiring partners)",
                head: ["Organisation", "Sector", "What the source says", "Source"],
                rows: [
                    ["Layer 6 (TD)", "Banking", "200+ people; AI assistant for TD Securities", [src("TD Stories, Aug 2025", LAYER6)]],
                    ["CIBC", "Banking", "Founding Vector Institute sponsor", [src("Vector, Jul 2025", VECTOR)]],
                    ["Unilever", "Consumer goods", "Gold Vector Institute sponsor", [src("Vector, Jul 2025", VECTOR)]],
                    ["Hitachi Rail", "Rail and transport", "Gold Vector Institute sponsor", [src("Vector, Jul 2025", VECTOR)]],
                ],
            },
            { k: "h3", t: "What Canadian Employers Ask For" },
            { k: "p", r: ["Job Bank lists the usual requirements for this occupation. A bachelor's degree in statistics, maths, computer science or computer systems engineering is usually needed, and a master's or doctorate often is too (", src("Job Bank, Dec 2026", JB_REQ), ")."] },
            { k: "p", r: ["The same page says the occupation is not regulated in Canada, so no licence is required. Programming and statistical modelling experience round out the list."] },
            { k: "p", r: ["Here is the honest reading. A certificate program does not replace a degree in Canada; instead, it adds proof of skill on top of one. If you lack a related degree, aim first at analyst roles inside your current industry."] },
            { k: "h3", t: "What ML Pays, Region by Region" },
            { k: "p", r: ["Job Bank publishes hourly wages for NOC 21211 by economic region. The medians run from $45.00 in Montreal to $55.00 in BC's Lower Mainland (", src("Job Bank, Nov 2026", JB_BC), "; ", src("Job Bank, Nov 2026", JB_QC), ")."] },
            { k: "p", r: ["In Ontario, the Ottawa Region tops the medians at $53.85 an hour, ahead of Toronto at $52.20 (", src("Job Bank, Nov 2026", JB_ON), "). Meanwhile, Calgary sits at $51.01 and Edmonton at $46.77 (", src("Job Bank, Nov 2026", JB_AB), ")."] },
            { k: "p", r: ["Self-reported totals run higher. Levels.fyi shows a CA$152,651 median for ML and AI engineers across 501 reports, because its sample leans toward big tech firms and includes bonuses and equity (", src("Levels.fyi, Dec 2026", LEVELS_ML), ")."] },
            { k: "h3", t: "Reading the Two Salary Sources Together" },
            { k: "p", r: ["Job Bank uses survey data and reports base hourly wages. Levels.fyi relies on what users submit and reports total yearly pay."] },
            { k: "p", r: ["So the gap between them is expected, not a contradiction. Use Job Bank for a typical local wage, and use Levels.fyi to see what larger tech employers pay at the top."] },
            { k: "h3", t: "What the Time Difference Means in Practice" },
            { k: "p", r: ["Because classes follow India time, the same batch looks very different across Canada. The weekday class is breakfast time in Vancouver but late morning in Toronto and Montreal."] },
            { k: "p", r: ["The weekend class, meanwhile, falls on Friday and Saturday nights. It starts at 6:30 PM in Vancouver, 7:30 PM in Calgary and 9:30 PM in Toronto, in standard time."] },
            { k: "p", r: ["Twice a year the clocks change in most provinces. As a result, every class shifts one hour later from March to November, so recheck your calendar in those weeks."] },
            { k: "h3", t: "Matching a Batch to Your Life" },
            {
                k: "table",
                caption: "Which slot tends to suit whom (a planning guide, not a rule)",
                head: ["Your situation", "Likely better slot", "Why"],
                rows: [
                    ["Office job in BC, starts at 9:00", "Weekday", "Class ends at 9:00 AM Pacific, before work"],
                    ["Office job in Ontario or Quebec", "Weekend", "The weekday class falls in working hours"],
                    ["Shift worker in Alberta", "Either", "Pick the slot your roster leaves open"],
                    ["Parent with young children", "Weekday on the West Coast", "Evenings stay open for family"],
                    ["Remote worker on Pacific hours", "Weekday", "A fixed morning routine before your stand-up"],
                ],
            },
            { k: "h3", t: "A Weekday-Batch Week in Vancouver" },
            {
                k: "ul",
                items: [
                    [k("Monday to Thursday, 6:30 AM:"), " class with coffee, logged off by 9:00."],
                    [k("Lunch on Wednesday:"), " 30 minutes on the week's assignment."],
                    [k("Friday evening:"), " post doubts to mentors, who reply on India time."],
                    [k("Saturday:"), " two hours on your capstone, then the rest of the weekend off."],
                ],
            },
            { k: "h3", t: "A Weekend-Batch Week in Toronto" },
            {
                k: "ul",
                items: [
                    [k("Friday, 9:30 PM to 1:30 AM:"), " the first live block, so plan a light Friday."],
                    [k("Saturday morning:"), " sleep in; the class kept you up late."],
                    [k("Saturday, 9:30 PM:"), " the second live block."],
                    [k("Two weekday evenings:"), " 45 minutes each on exercises."],
                ],
            },
            { k: "p", r: ["Be realistic about late nights. If they will not hold for nine months, say so to a counsellor before you pay, and consider the recordings plus doubt sessions instead."] },
            { k: "h3", t: "From Your Current Job to an ML Role" },
            {
                k: "table",
                caption: "Career moves people in Canada often plan (examples, with no promised result)",
                head: ["Current job", "Next step to aim for", "Course focus"],
                rows: [
                    ["Bank credit or risk analyst", "Credit risk modeller", "Logistic regression, XGBoost, evaluation metrics"],
                    ["Software developer", "ML engineer", "Statistics, tuning, TensorFlow, cloud ML"],
                    ["Rail or plant engineer", "Reliability or forecasting analyst", "Time series, ARIMA, manufacturing elective"],
                    ["Marketing or CRM analyst", "Customer analytics specialist", "Clustering, PCA, review text mining"],
                    ["Hospital or clinic IT", "Health data analyst", "Classification, NLP, healthcare elective"],
                    ["BI developer", "Data scientist", "Python, EDA, hypothesis tests, Spark"],
                ],
            },
            { k: "h3", t: "A Rough Nine-Month Path" },
            { k: "p", r: ["The bands follow the module order. Treat them as rough, because real dates arrive with your batch schedule."] },
            {
                k: "table",
                caption: "A loose nine-month outline for learners in Canada (not a timetable)",
                head: ["When", "Module", "Proof of work"],
                rows: [
                    ["First weeks", "Module 0 bootcamp, if needed", "Small scripts and a hackathon score"],
                    ["Months 1-2", "Python for data science", "A cleaned public dataset with charts"],
                    ["Months 3-4", "Statistics and machine learning", "A tuned XGBoost model with honest metrics"],
                    ["Month 5", "Generative AI and agentic AI", "An LLM-backed helper for one task"],
                    ["Months 6-7", "Data visualization and analysis", "A Spark job, a Power BI report and a forecast"],
                    ["Final stretch", "Deployment tools and both capstones", "A TensorFlow model trained on cloud ML, two capstones"],
                ],
            },
            { k: "h3", t: "Reading a Canadian ML Job Posting" },
            {
                k: "ul",
                items: [
                    [k("Degree line:"), " check whether a graduate degree is required or only preferred; Job Bank says both are common."],
                    [k("Research or applied:"), " \"publish\" signals research; \"productionize\" or \"MLOps\" signals applied work."],
                    [k("French:"), " many Quebec and federal roles list it; read that line early."],
                    [k("Hybrid days:"), " confirm how many office days a week the role expects."],
                ],
            },
            { k: "h3", t: "Interview Practice for Canadian Panels" },
            { k: "p", r: ["Canadian hiring often adds a behavioural round to the technical ones. Therefore prepare stories as carefully as code:"] },
            {
                k: "ol",
                items: [
                    ["Tell one project story using situation, task, action and result."],
                    ["Explain why you chose recall over precision, or the reverse, for one model."],
                    ["Write SQL by hand and explain each join."],
                    ["Describe how you would watch a model for drift after it ships."],
                ],
            },
            { k: "p", r: ["You can rehearse these in the program's 1:1 mock interviews, with feedback on each answer."] },
            { k: "h3", t: "Project Ideas with a Canadian Angle" },
            { k: "p", r: ["These ideas use open or synthetic data. They are suggestions only, not past learner work:"] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Winter power demand", body: "Forecast daily electricity load from temperature with ARIMA and boosting." },
                    { icon: "layers", title: "Transit delay predictor", body: "Classify which routes run late from weather and time of day." },
                    { icon: "file", title: "Bilingual complaint sorter", body: "Route English and French complaints to the right team with NLP." },
                    { icon: "brain", title: "Credit default scorer", body: "Rank loan applications by risk, with features a lender can audit." },
                    { icon: "cpu", title: "Rail component wear", body: "Spot unusual sensor patterns before a part fails." },
                    { icon: "rocket", title: "Housing price model", body: "Regression on location and size, explained feature by feature." },
                ],
            },
            { k: "h3", t: "If You Work in a Bank" },
            { k: "p", r: ["Credit risk is the classic first project, because the logic is familiar and the stakes are clear. Start with logistic regression, then test whether XGBoost actually earns its extra complexity."] },
            { k: "p", r: ["Lenders must explain each decision, though. So report which features drive a score, and keep a human review step in your design."] },
            { k: "h3", t: "If You Work in Rail, Energy or Manufacturing" },
            { k: "p", r: ["Sensor logs and maintenance records suit time series and anomaly models. In practice, the hard part is the gaps and noise in the data, not the model itself."] },
            { k: "p", r: ["Build on public datasets, then describe the method in interviews. That way, no employer data leaves your workplace."] },
            { k: "h3", t: "If You Are New to Canada" },
            { k: "p", r: ["Overseas experience counts, but Canadian employers often want work they can check. A public portfolio with two capstones gives them that."] },
            { k: "p", r: ["Also look at Job Bank's requirements for your target title first. If a related degree is expected, plan around it rather than hoping a certificate will cover the gap."] },
            { k: "h3", t: "Working with Mentors on India Time" },
            { k: "p", r: ["Mentors are 10 to 13 hours ahead of you. So post questions before you sleep, and you will often wake to an answer."] },
            { k: "p", r: ["Save the hardest problems for live class, however, since that is where a mentor can watch you work through them."] },
            { k: "h3", t: "Paying a Fee Set in Rupees" },
            { k: "p", r: ["The price is set in rupees. Therefore the fee box turns it into Canadian and US dollars at the day's rate with 7% added for conversion, and the final charge is fixed when you pay."] },
            { k: "p", r: ["Before you count on no-cost EMI, confirm with a counsellor that it accepts Canadian credit cards."] },
            { k: "h3", t: "Picking an Elective That Matches Canadian Work" },
            { k: "p", r: ["Your elective shapes both capstones, so choose it with your next job in mind. For example, BFSI suits people near banks and credit unions, while manufacturing fits rail, auto parts and plant roles."] },
            { k: "p", r: ["Healthcare works too, especially for hospital IT staff. Still, health records are tightly protected, so plan on public or synthetic data from day one. Once you choose, collect three datasets before the second month ends."] },
            { k: "h3", t: "When a Batch Change Makes Sense" },
            { k: "p", r: ["Sometimes a slot that looked fine stops working. Perhaps a new job starts at 8:00 AM, or a Friday shift appears. In that case, ask for a batch change early rather than falling behind on recordings."] },
            { k: "p", r: ["The 2-year Flexi Pass exists for exactly this. So use it once you notice the pattern slipping, not after you have missed a whole module."] },
            { k: "h3", t: "An Example Learner" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Priya, 33, is a risk analyst at a credit union in Calgary with an economics degree. She joins the weekday batch at 7:30 AM Mountain time, before her 9:00 start."] },
            { k: "p", r: ["By month four she has compared four default models on public loan data. By month eight she forecasts monthly delinquencies with ARIMA, and her capstone combines both. Then she rehearses her behavioural stories in mock interviews."] },
            { k: "h3", t: "Before You Enroll: A Short Checklist" },
            {
                k: "ul",
                items: [
                    [k("Experience:"), " confirm at least one year of work, in IT or any other field."],
                    [k("Slot:"), " block the class in your calendar for two weeks, including one daylight-saving change if you can."],
                    [k("Degree fit:"), " read Job Bank's requirements for your target title."],
                    [k("Elective:"), " choose the sector you know; it shapes both capstones."],
                    [k("Payment:"), " compare the CAD estimate with your card limits."],
                ],
            },
            { k: "h3", t: "Finding ML Openings in Canada" },
            {
                k: "ul",
                items: [
                    ["Follow the careers pages of the big banks, insurers and their AI groups."],
                    ["Watch the news pages of Amii, Mila and Vector for partner companies."],
                    ["Set Job Bank and LinkedIn alerts for NOC 21211 titles in your province."],
                    ["Ask your counsellor which Learnbay hiring partners recruit for Canadian or remote roles."],
                ],
            },
            { k: "h3", t: "Mistakes to Avoid Early" },
            {
                k: "ul",
                items: [
                    [k("Skipping Module 0:"), " if Python is new, take the bootcamp; later modules move fast."],
                    [k("Picking a slot on hope:"), " a late batch you keep missing does more harm than an early one you attend."],
                    [k("Chasing accuracy only:"), " Canadian panels ask about trade-offs, so learn the metrics."],
                    [k("Leaving capstones late:"), " choose your elective in the first month."],
                ],
            },
            { k: "h3", t: "Learners Across the Provinces" },
            { k: "p", r: ["The same classes serve learners in Toronto, Ottawa, Montreal, Calgary, Edmonton, Winnipeg, Vancouver and Halifax. Only the clock differs."] },
            { k: "p", r: ["Atlantic Canada sits an hour ahead of Eastern time, so its weekday class runs 10:30 AM to 1:00 PM in standard time. Newfoundland adds another half hour."] },
            { k: "h3", t: "Remote Work from Canada" },
            { k: "p", r: ["Remote ML roles exist, but many Canadian employers now ask for some office days. So read the location line closely, because \"remote in Canada\" often means you must live in a set province or time zone."] },
            { k: "p", r: ["Also, a remote employer cannot watch you learn on the job. Therefore it leans harder on your portfolio and interview answers. Ask your counsellor which hiring partners hire remotely for roles open to Canadian residents."] },
            { k: "h3", t: "French-Language Data in Quebec" },
            { k: "p", r: ["Customer text in Quebec is often in French, or mixes French and English. So NLP projects need care, since tokenisers, stop-word lists and sentiment models all behave differently by language."] },
            { k: "p", r: ["To start, detect the language of each record. Next, test a multilingual model against two single-language ones. In the end, score each language on its own, because a strong English result can hide a weak French one."] },
            { k: "h3", t: "Internal Moves in Banks and Insurers" },
            { k: "p", r: ["Large Canadian employers often fill analytics roles from inside. So your quickest path may be a move within your own company. Around month four, offer a small model for a real business question."] },
            { k: "p", r: ["Keep it narrow. For instance, predict which customers will call support next month, rather than churn across every product. Then present the result to the team that would act on it."] },
            { k: "h3", t: "A Portfolio Canadian Recruiters Will Actually Read" },
            {
                k: "ul",
                items: [
                    ["A README that gives the problem, data, model and result in five lines."],
                    ["One chart that shows the main finding at a glance."],
                    ["Code that runs from a clean install, with a requirements file."],
                    ["No employer or client data, ever."],
                ],
            },
            { k: "p", r: ["Many recruiters skim on a phone between meetings. Therefore lead with the result, and let the code follow."] },
            { k: "h3", t: "The Statistics Panels Probe" },
            { k: "p", r: ["Canadian ML interviews often test reasoning more than memory. For example: how would you check that a new feature really helped? Or why might a model fail on next year's data?"] },
            { k: "p", r: ["Module 3 gives you the tools for these answers, including hypothesis tests, sampling and evaluation metrics. So revisit it before your first interview, even if it felt easy at the time."] },
            { k: "h3", t: "Neural Networks or Gradient Boosting?" },
            { k: "p", r: ["Plenty of Canadian business data sits in tables: loans, claims, orders and sensor readings. For tables, XGBoost often matches a neural network and is easier to explain. However, text, images and audio usually call for deep learning."] },
            { k: "p", r: ["So the course teaches both. Start with boosting on tabular problems, then reach for TensorFlow when the data truly demands it."] },
            { k: "h3", t: "Rare Events Need Better Metrics" },
            { k: "p", r: ["Defaults, fraud and equipment failures are rare. As a result, a model that always answers \"no\" can look accurate. With 1 default in 50 loans, for example, it scores 98% while catching nothing."] },
            { k: "p", r: ["For that reason, recall, precision and confusion matrices appear from the start of module 3. In practice, let the cost of each mistake decide which metric you report first."] },
            { k: "h3", t: "Your First Month on the Program" },
            {
                k: "ol",
                items: [
                    ["Week 1: install Python, test your slot and meet your batch."],
                    ["Week 2: work through every Module 0 exercise."],
                    ["Week 3: pick your elective and shortlist public datasets for it."],
                    ["Week 4: draft a one-page capstone idea and share it with a mentor."],
                ],
            },
            { k: "p", r: ["After that, the pace rises quickly. Because habits form early, a steady first month protects the rest of the program."] },
            { k: "h3", t: "Handling the Daylight Saving Weeks" },
            { k: "p", r: ["India never changes its clocks, but most of Canada does. As a result, your class moves one hour later in March and back again in November. Most of Saskatchewan, however, stays on one time all year."] },
            { k: "p", r: ["Plan for those switch weeks. For example, a Toronto learner on the Friday batch finishes at 2:30 AM in summer instead of 1:30 AM. That may tip you toward recordings for a few sessions."] },
            { k: "h3", t: "Keeping Workplace Data Private" },
            { k: "p", r: ["It is tempting to practise on data from work. However, it usually belongs to your employer and may contain personal information covered by privacy law. So get written permission, or use public and synthetic data instead."] },
            { k: "p", r: ["In interviews, describe the problem and your method. Meanwhile, leave out names, figures and anything a client could identify."] },
            { k: "h3", t: "Cloud Platforms in Your Projects" },
            { k: "p", r: ["Module 6 trains models on AWS and Azure machine learning services. So check which cloud your target employers list in their postings, then go deeper on that one."] },
            { k: "p", r: ["Either way, the core skills transfer: preparing data, training, evaluating and deploying. A hiring manager cares more that you shipped a model than which console you clicked."] },
            { k: "h3", t: "What Happens in a Mentor Review" },
            { k: "p", r: ["Every project gets a live review. First, the mentor checks your train and test split. Next, they question your metric and features. Then they name one change to try before the following session."] },
            { k: "p", r: ["Because it happens live, you can defend your choices out loud. That habit helps later, when a Canadian panel pushes back on your design."] },
            { k: "h3", t: "GenAI in the Middle of the Course" },
            { k: "p", r: ["Around month five, you turn from classic models to LLMs. You call them through the OpenAI API, refine prompts and see how agents pick tools. Since you already know evaluation, you can test these systems properly instead of trusting a demo."] },
            { k: "h3", t: "A 90-Day Plan After You Finish" },
            {
                k: "ul",
                items: [
                    [k("Days 1-30:"), " finish both capstones, then refresh your resume and LinkedIn."],
                    [k("Days 31-60:"), " apply to a focused list and book mock interviews."],
                    [k("Days 61-90:"), " study the feedback, close gaps and widen your search."],
                ],
            },
            { k: "p", r: ["A first ML role can take several months to land. Therefore log each application, and note which skill every rejection points to."] },
            { k: "h3", t: "Questions Canadian Learners Often Ask" },
            {
                k: "ul",
                items: [
                    [k("Is there a classroom in Canada?"), " No. Lessons stream to your home, and Learnbay's physical sites are all in India."],
                    [k("Can a non-coder join?"), " Yes. Module 0 teaches Python from setup onwards."],
                    [k("Is this a Canadian credential?"), " No. It is a professional certificate program with IBM and Microsoft certificates."],
                    [k("Can Learnbay promise me a role?"), " No. You get 8-10 interview calls and coaching, though hiring decisions rest with employers."],
                ],
            },
            { k: "note", r: ["Every Canadian figure in this section links to a public source read on 10 Dec 2026. They describe the market, not Learnbay results, and they do not promise a job."] },
        ],
    },
    genai: {
        h2: "How GenAI Fits Into a Machine Learning Program",
        body: [
            ["GenAI sits in the middle of the course, after classic ML. You study deep learning foundations, transformers and attention, LLMs, prompt optimisation and OpenAI API integration."],
            [
                "Then you learn what makes an AI agent work and how agents plug into a workflow. For context, see ",
                link("how to become an AI engineer", "/blogs/how-to-become-an-ai-engineer"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools You Will Use", lead: "tools, from Python and scikit-learn to XGBoost, TensorFlow, MongoDB, Spark, Power BI and AWS and Azure machine learning." },
    placement: {
        h2: "Placement Support for Learners in Canada",
        lead: [
            "Every learner on this program gets the same career help. We publish no Canadian placement figures, so a counsellor checks which hiring partners recruit for Canadian or remote roles you could take. Support includes:",
        ],
        bullets: ["8-10 interview calls, as the program states", "1:1 career counselling and resume preparation", "Soft skills sessions for behavioural rounds", "Mock interviews matched to your target roles"],
        jobsH2: "Machine Learning Jobs You Can Target from Canada",
        jobsLead: ["Roles that match the skills in this program:"],
        market: [
            { k: "p", r: ["Applied ML in Canada concentrates in banking, consumer goods, transport and the companies around the national AI institutes."] },
            {
                k: "ul",
                items: [
                    [k("Banking:"), " TD's Layer 6 has over 200 people (", src("TD Stories, Aug 2025", LAYER6), ")."],
                    [k("Industry sponsors:"), " CIBC, Unilever and Hitachi Rail back the Vector Institute (", src("Vector, Jul 2025", VECTOR), ")."],
                    [k("Institutes:"), " Amii, Mila and Vector anchor Edmonton, Montreal and Toronto (", src("CIFAR, read Dec 2026", CIFAR), ")."],
                ],
            },
        ],
        salaryH3: "Machine Learning Engineer Salary in Canada",
        salaryLead: [
            "Job Bank's regional hourly wages, beside self-reported yearly totals (",
            src("Job Bank, Nov 2026", JB_ON),
            "; ",
            src("Levels.fyi, Dec 2026", LEVELS_ML),
            "; ",
            src("Levels.fyi, Dec 2026", LEVELS_DS),
            "):",
        ],
        salaryNote: ["These figures describe the Canadian market, never Learnbay results. Job Bank reports base hourly wages from surveys, while Levels.fyi totals can include bonuses and equity."],
    },
    salary: {
        caption: "ML pay in Canada, CAD (Job Bank NOC 21211, Nov 2026; Levels.fyi, Dec 2026; market figures, not Learnbay outcomes)",
        head: ["Region or role", "Low", "Median", "High", "Source"],
        rows: [
            ["Toronto Region, per hour", "$32.69", "$52.20", "$82.05", "Job Bank"],
            ["Ottawa Region, per hour", "$32.00", "$53.85", "$71.79", "Job Bank"],
            ["Lower Mainland-Southwest (Vancouver), per hour", "$34.45", "$55.00", "$88.94", "Job Bank"],
            ["Montreal, per hour", "$30.00", "$45.00", "$60.44", "Job Bank"],
            ["Calgary Region, per hour", "$28.21", "$51.01", "$75.00", "Job Bank"],
            ["ML / AI engineer, total per year (25th / median / 75th)", "CA$118,877", "CA$152,651", "CA$210,378", "Levels.fyi, 501 reports"],
            ["Data scientist, total per year (25th / median / 75th)", "CA$102,327", "CA$123,993", "CA$154,884", "Levels.fyi, 253 reports"],
        ],
    },
    projects: {
        h2: "Machine Learning Projects Matched to Canadian Industries",
        intro: "Group projects run in the cloud lab with a project mentor, and two capstones follow your chosen elective. The three live briefs below line up with Canadian banks, consumer brands and big employers.",
        pick: [1, 2, 0],
        demand: {
            h3: "Projects in Demand in Canada",
            lead: ["The table pairs Canadian industries with a sourced fact and the module, elective or live project that fits them. It describes relevance only; it says nothing about who hires our learners."],
            caption: "Canadian industries, a sourced fact for each, and the course content that fits",
            head: ["Industry", "Sourced fact", "Course content that fits"],
            rows: [
                ["Banking", [src("TD's Layer 6 AI centre, 200+ people (TD Stories, Aug 2025)", LAYER6)], "Statistics and Machine Learning (logistic regression, XGBoost); BFSI elective"],
                ["Large employers' people teams", [src("Layer 6 works with every TD business (TD Stories, Aug 2025)", LAYER6)], "IBM HR Analytics; HR elective"],
                ["Consumer goods", [src("Unilever a Gold Vector sponsor (Vector, Jul 2025)", VECTOR)], "Amazon Customer Review Analysis; NLP in module 6"],
                ["Rail and transport", [src("Hitachi Rail a Gold Vector sponsor (Vector, Jul 2025)", VECTOR)], "Time series and ARIMA in module 5; manufacturing elective"],
                ["Health research", [src("Amii, Mila and Vector national AI institutes (CIFAR, read Dec 2026)", CIFAR)], "Samsung Health Monitor App; healthcare elective"],
            ],
            source: ["Sources read 10 Dec 2026: ", src("TD Stories", LAYER6), ", ", src("Vector Institute", VECTOR), " and ", src("CIFAR", CIFAR), ". Each row names an industry, not a Learnbay partner."],
        },
    },
    centre: {
        h2: "Learning Live Online from Canada",
        body: [
            ["Learnbay has no campus in Canada, and this program never sends you to one. Every lecture, project review and mock interview reaches you over a live video link."],
            ["Each session is recorded on the Learnbay app. If your slot stops working, ask for another batch, timing or mentor; backup classes in a later batch cover short gaps."],
            ["Our classrooms are in India only, and you can finish every module, project and certificate without visiting one."],
        ],
    },
    guidesIntro: "Planning a move into machine learning from Canada? These guides compare programs, map ML roles and explain the skills interview panels test.",
    faq: [
        {
            q: "What is the machine learning course fee in Canada?",
            a: "The program costs ₹1,59,000 + 18% GST, billed in rupees. On this page the fee section turns that into USD and CAD at the day's rate, plus a 7% conversion fee; your bank sets the exact figure at payment. Scholarships reach 25% after a profile review.",
        },
        {
            q: "What are the class times in Canada?",
            a: "In standard time, weekday classes run Monday to Thursday, 6:30 to 9:00 AM Pacific or 9:30 AM to noon Eastern. Weekend classes run Friday and Saturday nights, 6:30 to 10:30 PM Pacific or 9:30 PM to 1:30 AM Eastern. Add one hour under daylight saving.",
        },
        {
            q: "Is there an in-person machine learning class in Canada?",
            a: "No. Learnbay runs no classroom in Canada, so every lecture, review and mock interview is online. Learners in every province get the same mentors, projects and certificates as the batches in India.",
        },
        {
            q: "Do I need a degree to join from Canada?",
            a: "Learnbay asks for at least one year of work experience, in IT or another field, and teaches Python from the basics. Canadian ML employers, however, usually ask for a related degree (Job Bank, December 2026), so check your target roles.",
        },
        {
            q: "What does a machine learning engineer earn in Canada?",
            a: "Job Bank shows a median of $52.20 an hour in the Toronto Region and $55.00 in BC's Lower Mainland for NOC 21211 (November 2026). Levels.fyi shows a CA$152,651 median total for ML and AI engineers. These are market figures, not Learnbay results.",
        },
        {
            q: "Does Learnbay help with machine learning jobs in Canada?",
            a: "Yes, through the same career track every learner gets: 8-10 interview calls, resume preparation, soft skills sessions and mock interviews. We claim no placements inside Canada, so a counsellor checks which hiring partners recruit for Canadian or remote roles. Nobody can guarantee you a job.",
        },
        {
            q: "Which certificates will I receive?",
            a: "You receive IBM's completion certificate, a Microsoft collaboration certificate and a certificate for your capstone project. All three come online, ready to add to LinkedIn from any province.",
        },
        {
            q: "Which Canadian employers build machine learning teams?",
            a: "Banks stand out. TD's Layer 6 has over 200 people, and CIBC is a founding sponsor of Toronto's Vector Institute, while Unilever and Hitachi Rail are Gold sponsors. Canada's three national AI institutes also sit in Edmonton, Montreal and Toronto. None of these are Learnbay hiring partners, though.",
        },
    ],
    faqLabel: "Machine Learning Course in Canada",
    faqSub: "Questions from learners in Canada: the INR fee in CAD, class times by province, eligibility, pay and jobs",
    courseDescription: "Live online machine learning training for working professionals across Canada: 9 months, about 275 hours, of Python, statistics, ML models, deep learning, NLP, computer vision, GenAI, big data and cloud ML, with domain capstones, IBM and Microsoft certificates, and placement support.",
    closing: {
        title: "Unsure where you stand? Take the 10-minute skill check.",
        body: "It scores your Python and statistics against what Canadian ML postings ask for. Then a counsellor can help you pick the batch that suits your province and clock.",
        related: ["Want the full picture first? Read ", link("machine learning interview questions", "/blogs/machine-learning-interview-questions"), "."],
    },
    areasLede: "Learners join the live online classes from every province, from British Columbia to Nova Scotia.",
    sources: [
        `${JB_ON} | Job Bank, Machine Learning Engineer NOC 21211, Ontario (wages updated 18 Nov 2026): Toronto 32.69/52.20/82.05; Ottawa 32.00/53.85/71.79; Kitchener-Waterloo-Barrie 38.35/51.37/66.67 | 10 Dec 2026`,
        `${JB_BC} | Job Bank NOC 21211, BC: Lower Mainland-Southwest 34.45/55.00/88.94; Vancouver Island and Coast 30.95/49.50/74.29 | 10 Dec 2026`,
        `${JB_QC} | Job Bank NOC 21211, Quebec: Montreal 30.00/45.00/60.44 | 10 Dec 2026`,
        `${JB_AB} | Job Bank NOC 21211, Alberta: Calgary 28.21/51.01/75.00; Edmonton 29.77/46.77/67.96 | 10 Dec 2026`,
        `${JB_REQ} | Job Bank requirements NOC 21211 (modified 1 Dec 2026): bachelor's usually required; master's or doctorate usually required; not regulated in Canada | 10 Dec 2026`,
        `${LEVELS_ML} | Levels.fyi ML / AI software engineer, Canada: median CA$152,651 (501 salaries), 25th CA$118,877, 75th CA$210,378, 90th CA$270,373; updated 10 Dec 2026 | 10 Dec 2026`,
        `${LEVELS_DS} | Levels.fyi data scientist, Canada: median CA$123,993 (253 salaries), 25th CA$102,327, 75th CA$154,884; updated 9 Dec 2026 | 10 Dec 2026`,
        `${LAYER6} | TD Stories, 20 Aug 2025: Layer 6, 200+ colleagues, 10x growth since 2018 acquisition, TD Securities AI assistant, ~60% hires straight from university | 10 Dec 2026`,
        `${VECTOR} | Vector Institute 2024-25 annual report post (22 Jul 2025): 32 industry sponsors; CIBC, Unilever, Hitachi Rail; 92% of recognized-program graduates employed or studying, 91% in Ontario | 10 Dec 2026`,
        `${CIFAR} | CIFAR Pan-Canadian AI Strategy: launched 2017, first national AI strategy; Amii, Mila, Vector; 125+ researchers supported | 10 Dec 2026`,
        "Not verifiable today: Indeed Canada and Glassdoor refuse automated reads; Vector's sponsor list is logo-only; web search quota ran out, so no live Canadian ML job counts are cited.",
    ],
};
export const applyCountry = (d) => buildCourseCity(d, ML_COURSE, C, COPY);
