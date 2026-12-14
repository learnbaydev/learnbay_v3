import { ML_COURSE } from "../course-ml";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Machine Learning Course in Dubai: the LIVE URL /datascience/dubai/machine-learning-course-training-in-dubai, moved
 * onto the course-city kit as a country page (client, 10 Dec 2026). Live online only, taught from India in IST; the page
 * gives the batch times in UAE time (UTC+4, no daylight saving), makes no classroom or lab claim in the UAE, and shows the
 * INR fee with a USD / AED conversion tab (client rule, 4 Dec 2026). Sells the Generative AI and Machine Learning Program
 * for Tech Professionals (course-ml.ts): IBM and Microsoft certificates (never IIT Patna), 9 months, 2-year Flexi Pass.
 * Keywords: machine learning course in Dubai (Semrush UAE, 20/month), ML course in Dubai, machine learning training in
 * Dubai, machine learning course in UAE. AI terms stay with the AI Dubai page; data science terms with the DS Dubai page.
 *
 * Live claims (data/datascience__dubai__machine-learning-course-training-in-dubai.json, read 10 Dec 2026)
 * CARRIED
 * - 1:1 doubt sessions, "job-ready with interview support", "designed for professionals": why cards, placement, who.
 * - IBM collaboration and IBM project certificate: kit certificate list (IBM, Microsoft, capstone).
 * - Domain electives (BFSI, Manufacturing, Energy/Oil and Gas, Healthcare, Supply Chain/E-Commerce/Retail): kept by the
 *   kit from the live list; electives and capstones included in the fee; choose by experience: domain intro, FAQ.
 * - Special programming classes for non-coders; statistics taught from the basics: Python bootcamp (who, FAQ).
 * - Live, interactive, instructor-led classes; choose batches and instructors; mentor change on request; backup classes
 *   in another batch: modes, centre section.
 * - Group projects with an assigned project mentor; real-time projects plus 2 capstones: projects intro.
 * - Job assistance: resume preparation, company-specific mock interviews, portfolio, referrals to partner companies and
 *   consultancies, 1 year after completion, 70% eligibility: placement bullets (with the program's 8-10 interview calls);
 *   eligibility and length are answered on the program page (the kit's FAQ hub).
 * - ₹1,59,000 (+ 18% GST on the fee block), no-cost EMI on a credit card, scholarship on profile review (up to 25%).
 * - NLP and computer vision; pattern recognition, KNN and SVM; TensorFlow and time series: syllabus bodies.
 * LEFT OUT
 * - "Dubai's best machine learning course", "leading ed-tech company in Dubai", "best facilities": superlatives (brief).
 * - "9.5 months", "11 months (300 hours)", "Monday to Friday, 2 hours a day": the program is 9 months, about 275 hours,
 *   Monday to Thursday or weekend batches (course-ml.ts).
 * - "3 years" Flexi subscription: the program FAQ gives 2 years.
 * - "6 IBM accredited certificates" (Deep Learning Fundamentals, TensorFlow, GPUs ...) and "15+ projects", "15+
 *   modules": counts not on the program page; the program page names IBM, Microsoft and capstone certificates and six
 *   modules. FLAG if the extra IBM badges are still issued.
 * - "Over 70% got offer letters within 2-3 months", "average 97% hike, a few 450%", "alumni working as ML engineers in
 *   Dubai", "ensures all students are placed", "until placed": unsourced or absolute; no UAE placement is verified. The
 *   kit's 129%* (with its note) and "no course can guarantee a job" stand instead. FLAG
 * - "Classroom and online modes", hybrid classroom capstones: Learnbay has no centre in the UAE.
 * - EMI "INR 10,817/month up to 12 months", interest-free loan on Aadhaar, PAN and payslips, "15-20% early-bird
 *   scholarship": the program publishes no monthly figure; Indian loan documents do not suit UAE learners; the current
 *   offer is up to 25% on profile review. FLAG whether EMI works on UAE-issued cards.
 * - "Fee inclusive of GST" (FAQ) vs "+ 18% GST" (fee block): the kit's "+ 18% GST" is the program page's. FLAG
 * - "R programming module": not in the current modules.
 *
 * Sources read 10 Dec 2026 are in COPY.sources. Salary figures are market data, never Learnbay outcomes.
 */
// Levels.fyi, ML / AI software engineer, UAE, updated 10 Dec 2026: median total pay AED 340,047 a year (30 salaries);
// 25th AED 240,033, 75th AED 455,996, 90th AED 509,449; no city split
const LEVELS_ML = "https://www.levels.fyi/t/software-engineer/focus/ml-ai/locations/united-arab-emirates";
// Levels.fyi, data scientist, UAE, updated 10 Dec 2026: median AED 420K a year (AED 35,005 a month), 22 salaries;
// 25th AED 365,049, 75th AED 492,393, 90th AED 659,964
const LEVELS_DS = "https://www.levels.fyi/t/data-scientist/locations/united-arab-emirates";
// Dubai Media Office, 4 Jan 2023: Dubai Economic Agenda D33; double the economy in a decade; AED 100 billion a year from
// digital transformation; 100 transformative projects incl. Sandbox Dubai and the Dubai Unified License
const D33 = "https://www.mediaoffice.ae/en/news/2023/january/04-01/mohammed-bin-rashid-launches-dubai-economic-agenda-d33";
// dub.ai (Dubai Universal Blueprint for AI, Dubai Future Foundation): 15 AI use cases in government launched with the
// Dubai Centre for AI (23 Apr 2025); Dubai AI Seal for trusted AI companies; 1 Million AI Prompters; 50% productivity aim
const DUBAI_AI = "https://www.dub.ai/";
// Wikipedia, Dubai Internet City: opened Oct 2000; over 1,600 companies (2019); tenants named incl. Microsoft, IBM,
// Google, Oracle, SAP, Cisco, Dell, Samsung, Huawei, HP, Accenture, Cognizant, Meta (regional HQ, 2022), LinkedIn
const DIC = "https://en.wikipedia.org/wiki/Dubai_Internet_City";
// Wikipedia, G42: founded 2018, Abu Dhabi; Microsoft announced a $1.5 billion investment in Apr 2024 and G42 adopted
// Azure as a core platform; serves government, healthcare and energy; Stargate UAE announced 22 May 2025 with OpenAI,
// Oracle, NVIDIA, SoftBank and Cisco, initial operations expected in 2026; about 25,000 employees (2024)
const G42 = "https://en.wikipedia.org/wiki/G42_(company)";
// Wikipedia, MBZUAI: Masdar City, Abu Dhabi; licensed Apr 2020; graduate programs from Jan 2021; machine learning,
// computer vision and NLP among its programs; 2024 intake 209 students (147 MSc, 62 PhD)
const MBZUAI = "https://en.wikipedia.org/wiki/Mohamed_bin_Zayed_University_of_Artificial_Intelligence";
// Wikipedia, Technology Innovation Institute: founded May 2020, Abu Dhabi; Falcon models incl. Falcon H1 Arabic (Jan 2026)
const TII = "https://en.wikipedia.org/wiki/Technology_Innovation_Institute";
export const ML_DUBAI_COUNTRY = {
    course: "ml",
    place: "dubai",
    slug: "machine-learning-course-training-in-dubai",
    city: "Dubai",
    key: "dubai",
    locality: "Dubai",
    region: "Dubai",
    centre: null,
    title: "Machine Learning Course in Dubai, Evening Classes - Learnbay",
    description: "Machine learning course in Dubai, live online from 6:30 PM UAE time: 9 months of Python, ML, TensorFlow and GenAI, with IBM and Microsoft certificates.",
    ogDescription: "Live online machine learning training for working professionals in Dubai and across the UAE: weekday evening or weekend morning classes, domain capstones, 25 seats per batch, and IBM and Microsoft certificates.",
    keywords: ["machine learning course in Dubai", "ML course in Dubai", "machine learning training in Dubai", "machine learning course in UAE", "machine learning certification Dubai"],
    updated: "2026-12-10",
    h1: "Machine Learning Course in Dubai",
    h1Span: "for Working Professionals, IBM and Microsoft Certified",
    reviewShuffle: 71,
    country: {
        name: "United Arab Emirates",
        currencies: ["USD", "AED"],
        zone: {
            label: "UAE time",
            weekday: "6:30 - 9:00 PM UAE time",
            weekend: "6:30 - 10:30 AM UAE time",
            note: "The UAE stays on UTC+4 all year, 1 hour 30 minutes behind IST, so the class clock never shifts. Weekend classes run on Saturday and Sunday mornings.",
        },
    },
};
const C = ML_DUBAI_COUNTRY;
const COPY = {
    hero: {
        eyebrow: "Machine Learning & GenAI · Live Online for the UAE",
        lede: [
            "Our ",
            k("machine learning course in Dubai"),
            " is built for people who already work. Log in at 6:30 PM UAE time, learn models from regression to TensorFlow, and finish with capstones in the industry you know.",
        ],
    },
    answer: "Learnbay's machine learning course in Dubai is the Generative AI and Machine Learning Program for Tech Professionals: 9 months of live online classes, about 275 hours, from 6:30 PM UAE time. You move from Python and statistics to tuned models, TensorFlow and GenAI. It costs ₹1,59,000 + GST, and you earn IBM and Microsoft certificates.",
    about: {
        h2: "Machine Learning Course in Dubai: What You Get",
        intro: [
            "Learnbay teaches UAE learners online, so there is no Dubai classroom to travel to. Instead, mentors teach live in your evening, and every module ends with work you can show. Three pieces stand out by month nine:",
        ],
        outcomes: [
            { icon: "brain", title: "A tuned classifier", body: "Logistic regression to XGBoost, compared fairly with the right metric." },
            { icon: "layers", title: "A forecast you can defend", body: "An ARIMA time series model with its error stated plainly." },
            { icon: "cpu", title: "A model in the cloud", body: "Trained and evaluated on AWS or Azure machine learning services." },
        ],
        note: [
            k("Why the UAE, why now:"),
            " Dubai's D33 agenda aims to double the emirate's economy within a decade, with AED 100 billion a year expected from digital transformation (",
            src("Dubai Media Office, Jan 2023", D33),
            ").",
        ],
        careerH2: "Is Machine Learning a Good Career Choice in the UAE?",
        career: [
            [
                "For people with a few years of work behind them, yes. Pay data is thin but strong: Levels.fyi shows a median of AED 340,047 a year for ML and AI engineers in the UAE, from 30 reports (",
                src("Levels.fyi, Dec 2026", LEVELS_ML),
                ").",
            ],
            [
                "That sample leans toward large tech firms, so treat it as a ceiling more than a starting offer. Still, it shows that applied ML skills are paid well in the Emirates.",
            ],
        ],
        stats: [
            { value: "AED 340K", label: "median ML / AI engineer pay, UAE (30 reports)" },
            { value: "1,600+", label: "companies in Dubai Internet City (2019)" },
            { value: "129%*", label: "average hike, Learnbay alumni" },
        ],
        statsNote: `UAE market figures above come from linked sources; they are not Learnbay results. ${STAR_NOTE}`,
    },
    modes: {
        h3: "Two Batch Slots, on UAE Time",
        intro: "India runs 1 hour 30 minutes ahead of the UAE, so both slots land at friendly hours here. Choose by your work pattern, then keep the 2-year Flexi Pass for the weeks that go wrong.",
        weekday: ["Monday to Thursday, after office hours in Dubai", "About 10 live hours a week, plus 1:1 doubt slots", "Recordings if a late meeting runs over"],
        weekend: ["Saturday and Sunday mornings, before the day gets hot", "About 8 live hours a week with project time", "Suits rotating rosters and weekday travel"],
        third: ["Lectures, reviews and mock interviews reach you online anywhere in the UAE", "Message your batch and mentors on the Learnbay app"],
    },
    join: {
        h2: "Joining the ML Program from the UAE",
        steps: [
            [k("Book a counselling call:"), " on the phone or WhatsApp, to check the syllabus, the INR fee and your batch slot."],
            [k("Take the 10-minute skill test:"), " it shows where your Python and statistics stand today."],
            [k("Share your profile:"), " the review confirms your one year of work experience and any scholarship, up to 25%."],
            [k("Confirm your seat:"), " pay ₹1,59,000 + GST, and read today's AED estimate in the fee section first."],
        ],
        hours: "On UAE time, weekday classes run 6:30 to 9:00 PM, Monday to Thursday, and weekend classes run 6:30 to 10:30 AM on Saturday and Sunday. Set aside three or four more hours a week for assignments.",
    },
    why: {
        h2: "Why Choose Learnbay's Machine Learning Training from Dubai?",
        intro: [
            [
                "Because it treats you as a professional, not a student. This ",
                k("machine learning training in Dubai"),
                " asks for at least one year of work experience, then uses that experience in your electives and capstones.",
            ],
        ],
        cards: [
            { icon: "users", title: "1:1 doubt sessions", body: "Book a mentor when a model will not converge, not a week later." },
            { icon: "layers", title: "Domain electives", body: "Energy, BFSI, healthcare, retail or manufacturing, picked to match your job." },
            { icon: "briefcase", title: "8-10 interview calls", body: "Plus resume work, a portfolio review and mock interviews." },
            { icon: "infinity", title: "2-year Flexi Pass", body: "Rejoin a later batch after travel, a project crunch or Ramadan hours." },
            { icon: "cpu", title: "Cloud ML practice", body: "Train and evaluate on AWS and Azure machine learning services." },
            { icon: "award", title: "IBM and Microsoft", body: "Both names on your certificates, and a third for your capstone." },
        ],
        whoH3: "Who Joins This Program from the UAE?",
        who: [
            { icon: "cpu", title: "Software and IT staff", body: "Developers, testers and support engineers moving into model work." },
            { icon: "briefcase", title: "Energy and operations", body: "Engineers and planners who want forecasts, not only spreadsheets." },
            { icon: "brain", title: "Finance and BI analysts", body: "People in banks and insurers ready to build models, not just reports." },
        ],
        whoMore: [
            "Want generative AI and agents as the main focus instead? See the ",
            link("AI course in Dubai", "/datascience/dubai/artificial-intelligence-ai-course-training-dubai"),
            " page for the GenAI and Agentic AI Master Program.",
        ],
        fitH3: "Is This the Right Program for You?",
        fit: {
            yes: ["You have at least one year of work experience, in IT or not", "Your calendar can spare 8-10 hours each week until month nine", "You want models you can explain to a manager", "You want certificates from IBM and Microsoft"],
            no: ["You need a UAE-accredited degree", "You only want recorded videos", "You expect a guaranteed job offer"],
        },
        vsH3: "Learnbay Compared with Videos and a Full Degree",
    },
    domain: {
        h2: "Which Domain Should You Pair with Machine Learning?",
        intro: ["Pick the industry you already understand, because that knowledge makes your features better. For instance, an energy planner knows which sensor readings matter, and a bank analyst knows which fields leak the answer. A counsellor helps you choose before you enroll."],
    },
    cert: { h2: "Certificates for UAE Learners", lead: "Three certificates come with this program. They are issued digitally, so you can add them to LinkedIn from Dubai the day they arrive:" },
    syllabus: {
        h2: "Machine Learning Syllabus for 2027",
        intro: "Six modules take you from a Python bootcamp to TensorFlow, NLP, vision and cloud ML. Open any module to see its chapters; the modules build on each other, so the order matters.",
        bodies: [
            "A short bootcamp for non-coders: install Python, write basic input and output, loops and simple lists.",
            "Python for data work: functions, files, regex and light web scraping, then NumPy, Pandas, Matplotlib and Seaborn.",
            "Probability, sampling and hypothesis tests, then EDA and models from logistic regression and KNN to SVM and XGBoost.",
            "Deep learning basics, attention and LLMs, prompt design and OpenAI API calls, then the parts of an agent.",
            "SQL and MongoDB queries, Power BI reports, Hadoop and Spark, and ARIMA forecasts on monthly data.",
            "TensorFlow networks, NLP and image models, reinforcement learning basics, then model training on AWS and Azure.",
        ],
    },
    local: {
        h2: "Studying Machine Learning from the UAE: Market, Hours and Plan",
        blocks: [
            { k: "p", r: ["The UAE is spending heavily on AI, yet most ML hiring still goes to people who can show working models. So this section maps the employers, the class clock and a nine-month plan for learners in Dubai and the other emirates."] },
            { k: "h3", t: "How Dubai Is Betting on Digital Growth" },
            { k: "p", r: ["Dubai's D33 agenda sets out to double the size of the emirate's economy in ten years. It also targets AED 100 billion a year from digital transformation and lists 100 transformative projects, including Sandbox Dubai (", src("Dubai Media Office, Jan 2023", D33), ")."] },
            { k: "p", r: ["For a learner, the point is practical. Digital projects create data, and data needs people who can clean it, model it and check the results. That is what this program trains."] },
            { k: "h3", t: "AI Inside Dubai Government" },
            { k: "p", r: ["Dubai's AI blueprint is now visible in public services. In April 2025 the Dubai Future Foundation and the Dubai Centre for AI launched 15 AI use cases across government (", src("Dubai Future Foundation, Apr 2025", DUBAI_AI), ")."] },
            { k: "p", r: ["The same hub runs the Dubai AI Seal, which classifies trusted AI companies, and a 1 Million AI Prompters initiative (", src("dub.ai, read Dec 2026", DUBAI_AI), "). In short, demand reaches past tech firms into regulated public work."] },
            { k: "h3", t: "Where the Tech Employers Sit" },
            { k: "p", r: ["Many global firms run their regional offices from Dubai Internet City. It opened in October 2000 and housed more than 1,600 companies by 2019 (", src("Wikipedia, read Dec 2026", DIC), ")."] },
            {
                k: "table",
                caption: "Tech names in Dubai Internet City (Wikipedia, read 10 Dec 2026; tenants, not Learnbay hiring partners)",
                head: ["Group", "Tenants named", "Where ML shows up"],
                rows: [
                    ["Cloud and software", "Microsoft, IBM, Oracle, SAP, Google", "Cloud ML services, analytics products"],
                    ["Devices and networks", "Samsung, Huawei, Dell, HP, Cisco", "Review mining, demand and fault models"],
                    ["Services", "Accenture, Cognizant", "Client ML projects across sectors"],
                    ["Platforms", "Meta, LinkedIn", "Recommendation and ranking"],
                ],
            },
            { k: "p", r: ["A tenant list is not a job list. However, it tells you whose career pages to watch, and which cloud tools your future team may already use."] },
            { k: "h3", t: "The Abu Dhabi Side of the Story" },
            { k: "p", r: ["Some of the country's biggest AI bets sit in Abu Dhabi. G42, founded there in 2018, received a $1.5 billion investment from Microsoft in April 2024 and adopted Azure as a core platform (", src("Wikipedia, read Dec 2026", G42), ")."] },
            { k: "p", r: ["Research has grown too. MBZUAI in Masdar City took 209 graduate students in its 2024 intake, with machine learning, computer vision and NLP among its programs (", src("Wikipedia, read Dec 2026", MBZUAI), ")."] },
            { k: "p", r: ["Meanwhile, the Technology Innovation Institute builds the Falcon models, including Falcon H1 Arabic, released in January 2026 (", src("Wikipedia, read Dec 2026", TII), "). Research roles there usually ask for advanced degrees, so this course fits applied work better."] },
            { k: "h3", t: "Why the Microsoft Certificate Fits the UAE" },
            { k: "p", r: ["Azure is now part of the region's AI stack, as the G42 deal shows. So the module on Azure Machine Learning, and the certification in collaboration with Microsoft, line up with tools UAE teams already buy."] },
            { k: "p", r: ["Even so, a certificate opens a conversation; it does not close one. Your capstone, deployed and explained, does far more in an interview."] },
            { k: "h3", t: "What ML Work Pays in the Emirates" },
            { k: "p", r: ["Two Levels.fyi samples give a rough picture. ML and AI engineers report a median of AED 340,047 a year, while data scientists report AED 420,000, about AED 35,005 a month (", src("Levels.fyi, Dec 2026", LEVELS_ML), "; ", src("Levels.fyi, Dec 2026", LEVELS_DS), ")."] },
            { k: "p", r: ["Both samples are small, at 30 and 22 reports. Also, they skew toward big tech employers. Therefore use them to judge the market's upper range, not to predict your first offer."] },
            { k: "h3", t: "What the UAE Class Clock Means" },
            { k: "p", r: ["The UAE sits on UTC+4 with no daylight saving. As a result, the weekday batch always starts at 6:30 PM and ends at 9:00 PM, from January to December."] },
            { k: "p", r: ["The weekend batch runs from 6:30 to 10:30 AM on Saturday and Sunday. Early starts suit summer, because you finish before the hottest part of the day."] },
            { k: "h3", t: "A Weekday-Batch Week in Dubai" },
            {
                k: "ul",
                items: [
                    [k("Sunday evening:"), " skim the week's notes and list two questions for class."],
                    [k("Monday to Thursday, 6:30 PM:"), " live class from home, once the Sheikh Zayed Road drive is behind you."],
                    [k("Friday:"), " one hour on the assignment, then a 1:1 doubt session if a bug holds you up."],
                    [k("Saturday:"), " two hours on your capstone dataset; Sunday stays light."],
                ],
            },
            { k: "p", r: ["Commute times vary a lot between Dubai and Sharjah. So test the slot on your longest commute day before you commit."] },
            { k: "h3", t: "A Weekend-Batch Week" },
            { k: "p", r: ["Shift workers in aviation, hospitality and energy often prefer this slot. The class takes Saturday and Sunday mornings, and weekdays hold only short practice sessions."] },
            {
                k: "ul",
                items: [
                    [k("Saturday, 6:30 AM:"), " the first live block, with a short break in the middle."],
                    [k("Sunday, 6:30 AM:"), " the second block, often ending in project time."],
                    [k("Two weekday slots:"), " 45 minutes each for exercises, fitted around your roster."],
                ],
            },
            { k: "h3", t: "Studying Through Ramadan and Summer Travel" },
            { k: "p", r: ["Working hours change during Ramadan, and many families travel in July and August. Plan for both at the start, because a missed month is easier to recover when you expected it."] },
            { k: "p", r: ["Here the 2-year Flexi Pass helps. If a month slips, rejoin the same module in a later batch instead of rushing through recordings."] },
            { k: "h3", t: "From Your Current Role to an ML Role" },
            {
                k: "table",
                caption: "Common moves for UAE professionals (examples to plan with; no outcome is promised)",
                head: ["Your job today", "A sensible next role", "Modules to lean on"],
                rows: [
                    ["Software developer", "Machine learning engineer", "Statistics, model tuning, TensorFlow, cloud ML"],
                    ["Energy or utilities engineer", "Predictive maintenance analyst", "Time series, ARIMA, anomaly checks, energy elective"],
                    ["Bank or insurance analyst", "Credit or fraud modeller", "Logistic regression, XGBoost, BFSI elective"],
                    ["BI or reporting analyst", "Data scientist", "Python, EDA, hypothesis tests, Power BI"],
                    ["Retail or e-commerce operations", "Demand or pricing analyst", "Regression, forecasting, retail elective"],
                    ["Hospital IT or health operations", "Healthcare data analyst", "Classification, NLP on notes, healthcare elective"],
                ],
            },
            { k: "p", r: ["The program asks for at least one year of work experience, IT or non-IT. That rule exists because your past role becomes your strongest project source."] },
            { k: "h3", t: "Nine Months, Roughly Mapped" },
            { k: "p", r: ["The bands follow the module order and are a guide only. Your counsellor shares the dated plan once you pick a batch."] },
            {
                k: "table",
                caption: "Rough timeline for a Dubai learner (dates come with your batch)",
                head: ["Around", "Module", "Something to show"],
                rows: [
                    ["Weeks 1-3", "Python bootcamp (if needed)", "Scripts that read and clean a small file"],
                    ["Months 1-2", "Python for data science", "A Pandas notebook with clear charts"],
                    ["Months 3-4", "Statistics and machine learning", "A classifier compared across four models"],
                    ["Month 5", "Generative AI and agentic AI", "An LLM call wrapped in a small tool"],
                    ["Months 6-7", "Data visualization and analysis", "A Power BI report and an ARIMA forecast"],
                    ["Months 8-9", "AI tools and deployment, capstones", "A cloud-trained model and two capstones"],
                ],
            },
            { k: "h3", t: "Reading a UAE Machine Learning Job Post" },
            { k: "p", r: ["UAE job titles mix ML engineer, data scientist and AI engineer freely. So read the duties, not the title:"] },
            {
                k: "ul",
                items: [
                    [k("Modelling words:"), " \"train\", \"tune\" and \"evaluate\" point to ML work; \"dashboards\" and \"reports\" point to analytics."],
                    [k("Cloud line:"), " Azure ML or SageMaker tells you which deployment module to revise first."],
                    [k("Language line:"), " some roles ask for Arabic; read it before you apply, and note when it is only preferred."],
                    [k("Sector words:"), " SCADA or turbines mean energy; claims or KYC mean BFSI; footfall or basket mean retail."],
                ],
            },
            { k: "h3", t: "Interview Practice for UAE Panels" },
            { k: "p", r: ["Panels in the region often mix a technical round with a business round run by a senior manager. Prepare for both:"] },
            {
                k: "ol",
                items: [
                    ["Explain one model's errors in plain words, with a cost attached to each kind of mistake."],
                    ["Walk through your feature choices and show where domain knowledge changed them."],
                    ["Write SQL by hand for a join and a window function."],
                    ["Describe how you would keep customer data private when training a model."],
                ],
            },
            { k: "p", r: ["The program's 1:1 mock interviews let you rehearse each one with feedback, before a real panel."] },
            { k: "h3", t: "Project Ideas with a UAE Angle" },
            { k: "p", r: ["Use public or synthetic data for these ideas. They are suggestions only, not past learner work:"] },
            {
                k: "cards",
                items: [
                    { icon: "zap", title: "Cooling load forecast", body: "Predict building cooling demand from weather and occupancy, with ARIMA and boosting." },
                    { icon: "layers", title: "Airport footfall model", body: "Forecast passenger flow by hour for staffing plans." },
                    { icon: "file", title: "Arabic and English reviews", body: "Classify bilingual product reviews by sentiment and topic." },
                    { icon: "brain", title: "Fraud flag scorer", body: "Rank card transactions by risk with XGBoost and clear thresholds." },
                    { icon: "cpu", title: "Pump failure early warning", body: "Spot unusual vibration patterns in sensor logs before a breakdown." },
                    { icon: "rocket", title: "Rental price estimator", body: "Regression on area, size and amenities, explained feature by feature." },
                ],
            },
            { k: "h3", t: "Working with Bilingual Data" },
            { k: "p", r: ["Customer text in the UAE often mixes Arabic and English. That makes NLP harder, because one review can switch language mid-sentence."] },
            { k: "p", r: ["So treat language detection as a first step, then compare one model per language with one shared model. Either way, report results for each language separately, since an average can hide a weak one."] },
            { k: "h3", t: "Energy and Utilities: A Natural First Brief" },
            { k: "p", r: ["The program's electives include energy, oil and gas, which suits engineers in the region. Sensor logs, maintenance records and outage reports make strong time series and anomaly projects."] },
            { k: "p", r: ["However, plant data is sensitive. Therefore build on public or synthetic datasets, and describe the method rather than any employer's numbers."] },
            { k: "h3", t: "Paying a Fee Set in Rupees" },
            { k: "p", r: ["The program is priced in INR. So the fee box converts it to dirhams and dollars using today's rate with 7% added for conversion; your bank's final figure may differ slightly."] },
            { k: "p", r: ["Before you pay, ask your counsellor whether no-cost EMI works on a UAE-issued card, and which payment route suits you."] },
            { k: "h3", t: "Telling Your Manager About the Course" },
            { k: "p", r: ["Many UAE learners keep the course quiet at first. Yet a manager who knows can help, for example by protecting your class evenings or pointing you to a team problem worth modelling."] },
            { k: "p", r: ["So frame it around the business. Mention one process the team could forecast or automate, and offer a small trial once you reach the ML module. That way, the course becomes part of your work, not a rival to it."] },
            { k: "h3", t: "Picking an Elective for UAE Work" },
            { k: "p", r: ["Your elective decides what both capstones are about. So pick the one closest to the job you want next. For instance, energy suits plant and utility staff, while BFSI suits people near banks, insurers and exchange houses."] },
            { k: "p", r: ["Retail and supply chain fit the malls, ports and delivery firms that shape daily life in Dubai. Whatever you choose, gather two or three public datasets before month two ends, because good data takes longer to find than models take to train."] },
            { k: "h3", t: "When to Ask for a Batch Change" },
            { k: "p", r: ["A slot can stop working after a new roster, a promotion or a summer of travel. In that case, ask early. Falling three classes behind is easy to fix, whereas a missed module takes real catching up."] },
            { k: "p", r: ["The 2-year Flexi Pass covers this situation. Therefore treat it as a safety net to use promptly, rather than a reason to drift."] },
            { k: "h3", t: "An Example Learner" },
            { k: "p", r: ["Read the story as an illustration."] },
            { k: "p", r: ["Omar, 31, is a maintenance planner at an energy firm and has never coded. He starts with the Python bootcamp, then joins the weekend batch because his weekday rota changes."] },
            { k: "p", r: ["By month four he compares four models that flag pump failures. By month eight he forecasts monthly spare-parts demand with ARIMA, and his capstone joins the two. Then he rehearses the business round in mock interviews."] },
            { k: "h3", t: "Before You Enroll: Five Checks" },
            {
                k: "ul",
                items: [
                    [k("Experience:"), " confirm you have a year or more of work behind you, in any field."],
                    [k("Slot:"), " block the class time in your calendar for two weeks and see if it survives."],
                    [k("Elective:"), " name the sector you know best; it shapes your capstone."],
                    [k("Targets:"), " save five UAE job posts and list the skills they share."],
                    [k("Payment:"), " check the AED estimate and your card's limits before the first instalment."],
                ],
            },
            { k: "h3", t: "Finding ML Openings in the UAE" },
            { k: "p", r: ["Openings are spread across company career pages, LinkedIn and recruiters, so no single board shows them all."] },
            {
                k: "ul",
                items: [
                    ["Follow the career pages of tenants in Dubai Internet City and the large Abu Dhabi AI firms."],
                    ["Set LinkedIn alerts for machine learning roles in Dubai, Abu Dhabi and remote."],
                    ["Ask former colleagues inside banks, utilities and airlines which teams are hiring."],
                    ["Ask your counsellor which of Learnbay's hiring partners recruit for UAE or remote roles."],
                ],
            },
            { k: "h3", t: "Small Data Is Normal at Work" },
            { k: "p", r: ["Tutorials use clean datasets with thousands of rows. In practice, a regional team may have two years of monthly records and many gaps."] },
            { k: "p", r: ["So learn to work with less: cross-validation, simple baselines and honest error bars. A modest model you can trust beats a complex one that falls over on new data."] },
            { k: "h3", t: "Explaining a Model to a Manager" },
            { k: "p", r: ["Senior managers rarely ask about algorithms. Instead, they ask what the model costs, what it saves and how often it is wrong."] },
            { k: "p", r: ["Practise a two-minute answer for each capstone. For example: \"It catches eight in ten failures a week early, with one false alarm a day.\" Then show the chart behind that sentence."] },
            { k: "h3", t: "Mistakes to Avoid in the First Month" },
            {
                k: "ul",
                items: [
                    [k("Skipping the bootcamp:"), " if Python is new, take it; the later modules move fast."],
                    [k("Watching instead of joining:"), " recordings help, but mentors fix mistakes live."],
                    [k("Picking an elective late:"), " choose early, then collect project ideas as you study."],
                    [k("Waiting to ask:"), " book a doubt slot the first time you get stuck."],
                ],
            },
            { k: "h3", t: "Learners from Every Emirate" },
            { k: "p", r: ["The same classes serve learners in Dubai, Abu Dhabi, Sharjah, Ajman and Ras Al Khaimah. All you need is a laptop that runs Python and a steady connection."] },
            { k: "p", r: ["Since everything is online, your emirate changes nothing about the syllabus, mentors or certificates. It only changes your commute, and perhaps your choice of slot."] },
            { k: "h3", t: "What an ML Engineer's Week Looks Like" },
            { k: "p", r: ["Job posts make the role sound like nonstop model building. In practice, most of the week goes to data. First you find it and clean it. Then you test a simple baseline, and only after that do you try a stronger model."] },
            { k: "p", r: ["A good share of time also goes to meetings. You explain results, agree on targets and hand models to the engineers who deploy them. So clear speaking matters as much as clean code."] },
            { k: "h3", t: "Choosing Your Slot from Dubai" },
            {
                k: "table",
                caption: "Which UAE slot tends to suit whom (a planning guide only)",
                head: ["Your week", "Slot that usually fits", "The reason"],
                rows: [
                    ["Fixed office hours in Dubai", "Weekday", "Class starts after most offices close"],
                    ["Rotating shifts at an airport or plant", "Weekend", "Mornings are easier to protect than evenings"],
                    ["Long drive home from Sharjah or Ajman", "Weekend", "No race to log in by 6:30 PM"],
                    ["Frequent travel around the Gulf", "Weekend", "You are more often home at weekends"],
                    ["Evening family duties", "Weekend", "Class ends by 10:30 AM, so the day stays yours"],
                ],
            },
            { k: "h3", t: "Remote Work from the UAE" },
            { k: "p", r: ["Some learners aim for remote roles with employers abroad. That can work, but check time zones and contracts first. For example, a European team shares most of your working day, while a US team may expect late calls."] },
            { k: "p", r: ["Remote employers also screen harder, because they cannot watch you work. Therefore a public portfolio with clear write-ups matters even more. Ask your counsellor which hiring partners offer remote ML roles open to UAE residents."] },
            { k: "h3", t: "Building a Portfolio a UAE Recruiter Will Open" },
            { k: "p", r: ["Recruiters spend minutes, not hours, on a portfolio. So make each project easy to scan. First state the problem in one line. Next show the data, the model and one chart. Finally add a short note on what you would try next."] },
            {
                k: "ul",
                items: [
                    ["Keep notebooks tidy, with headings and no dead code."],
                    ["Put the result on the first screen, not at the end."],
                    ["Link a short demo video when the model has an interface."],
                    ["Strip out any employer data before you publish."],
                ],
            },
            { k: "h3", t: "Statistics Questions You Will Be Asked" },
            { k: "p", r: ["Panels rarely ask for formulas. Instead, they ask how you would know a result is real. For instance, why does a model look great on training data but weak on new data?"] },
            { k: "p", r: ["Module 3 covers this ground: sampling, hypothesis tests and the metrics that go with each model. So revise it twice, once during the module and again before interviews."] },
            { k: "h3", t: "Reading Model Results Honestly" },
            { k: "p", r: ["A single accuracy number can mislead. For example, if only 2 in 100 card payments are fraud, a model that flags nothing still scores 98%. That is why mentors push you toward a confusion matrix early."] },
            { k: "p", r: ["In practice, choose the metric that matches the cost of a mistake. A missed fraud usually costs more than a false alarm, whereas a wrong price estimate hurts in both directions."] },
            { k: "h3", t: "When You Need Deep Learning, and When You Do Not" },
            { k: "p", r: ["Deep learning gets the headlines, yet many business problems in the region use tables of numbers. In that case, gradient boosting such as XGBoost often beats a neural network and trains faster."] },
            { k: "p", r: ["Still, images, sound and long text need deep learning. So module 6 teaches TensorFlow for those cases, and your capstone can use either approach. Pick the simpler one whenever it works."] },
            { k: "h3", t: "Forecasting Around Ramadan" },
            { k: "p", r: ["Ramadan follows the lunar calendar, so it starts about 11 days earlier each year. As a result, a model keyed only to calendar months will blur its effect on demand, traffic or working hours."] },
            { k: "p", r: ["Instead, add holiday flags as features, and test the forecast on a year the model has not seen. This is a small trick, but UAE interviewers notice when you handle it."] },
            { k: "h3", t: "Your First 30 Days on the Program" },
            {
                k: "ol",
                items: [
                    ["Week 1: set up Python, join the batch chat and book a first doubt slot."],
                    ["Week 2: finish every bootcamp exercise, even the easy ones."],
                    ["Week 3: choose your elective and save three datasets that fit it."],
                    ["Week 4: write a one-page plan for your first capstone idea."],
                ],
            },
            { k: "p", r: ["After that, the pace picks up. Because early habits stick, a steady first month makes the next eight far easier."] },
            { k: "h3", t: "Group Projects and Your Project Mentor" },
            { k: "p", r: ["Some projects run in small groups with an assigned project mentor. That mirrors real teams, where work is split and reviewed. However, it also means agreeing on deadlines across different shifts."] },
            { k: "p", r: ["So settle roles at the first meeting. One person owns the data, one owns the model, and one owns the write-up. Then rotate on the next project, so everyone practises each part."] },
            { k: "h3", t: "Keeping Work Data Safe" },
            { k: "p", r: ["Many learners want to use data from their employer. However, that data usually belongs to the company and may hold personal details. Therefore ask for written permission first, or build on public data instead."] },
            { k: "p", r: ["In interviews you can still describe the problem and the method. Just leave out names, figures and anything a client would recognise."] },
            { k: "h3", t: "AWS or Azure for Your Projects?" },
            { k: "p", r: ["Module 6 covers both AWS and Azure machine learning services, so you need not choose early. Instead, note which cloud your target employers name in their job posts."] },
            { k: "p", r: ["Azure shows up often in the region, partly because of Microsoft's deal with G42 (", src("Wikipedia, read Dec 2026", G42), "). Even so, the core skills of training, evaluation and deployment carry across both clouds."] },
            { k: "h3", t: "Moving into ML Inside Your Current Company" },
            { k: "p", r: ["The fastest route is often an internal move. Your manager already trusts you, and you already know the data. So, around month four, offer to build a small model for a real team problem."] },
            { k: "p", r: ["Keep the scope tight. For example, forecast monthly demand for one product line, not the whole catalogue. Then share the result with the people who would use it every week."] },
            { k: "h3", t: "How Mentor Reviews Work" },
            { k: "p", r: ["Each project gets a live mentor review. First, the mentor checks that your data split is fair. Then they question your metric and your feature list. Finally, they suggest one change to try before the next review."] },
            { k: "p", r: ["Because the review is live, you can push back and explain your choices. That practice pays off later, when an interview panel challenges your design."] },
            { k: "h3", t: "What Changes Around Month Five" },
            { k: "p", r: ["Around month five, the syllabus turns to generative AI. You call LLMs through the OpenAI API, write and test prompts, and learn how agents use tools. Since classic ML came first, you judge these systems with the same care: test sets, error checks and running costs."] },
            { k: "h3", t: "The First 90 Days After the Course" },
            {
                k: "ul",
                items: [
                    [k("Days 1-30:"), " polish two capstones, then update your resume and LinkedIn."],
                    [k("Days 31-60:"), " apply to a short list of roles and take every mock interview on offer."],
                    [k("Days 61-90:"), " study the feedback, fix weak areas and widen the list."],
                ],
            },
            { k: "p", r: ["A first ML role can take a while to land. Therefore track every application in a sheet, and note which skill each rejection points to."] },
            { k: "h3", t: "Questions UAE Learners Often Ask" },
            {
                k: "ul",
                items: [
                    [k("Is there a Learnbay classroom in Dubai?"), " No. You study from home in the UAE; Learnbay's only centres are in India."],
                    [k("Do I need to code already?"), " No. The bootcamp starts from installing Python."],
                    [k("Will this replace a degree?"), " No. It is a professional certificate program for people already working."],
                    [k("Will Learnbay find me a job?"), " Not with a promise. The program arranges 8-10 interview calls, yet the offer still depends on you."],
                ],
            },
            { k: "note", r: ["Each UAE figure on this page links to a public source read on 10 Dec 2026. These figures describe the market, not Learnbay results, and none of them promises a job."] },
        ],
    },
    genai: {
        h2: "GenAI Inside the ML Program, for UAE Learners",
        body: [
            ["Classic ML comes first, because GenAI work still rests on data, features and evaluation. Then module 4 adds deep learning foundations, attention, LLMs, prompt design and OpenAI API calls."],
            [
                "The same module covers what makes an agent: its components, its tools and how it fits into a workflow. For the wider picture, read ",
                link("AI vs machine learning", "/blogs/ai-vs-machine-learning"),
                ".",
            ],
        ],
    },
    tools: { h2: "Tools You Will Use", lead: "tools, from Python, scikit-learn and XGBoost to TensorFlow, Spark, Power BI and the AWS and Azure machine learning services." },
    placement: {
        h2: "Placement Support for UAE Learners",
        lead: [
            "Career support is the same for every learner on this program. We publish no UAE placement figures; instead, a counsellor checks which hiring partners recruit for roles you could take in the UAE or remotely. You get:",
        ],
        bullets: ["8-10 interview calls, as the program states", "Resume preparation built around your capstones", "Portfolio and LinkedIn review", "1:1 mock interviews matched to the roles you target"],
        jobsH2: "Machine Learning Jobs You Can Target from the UAE",
        jobsLead: ["Roles that match what you build in this program:"],
        market: [
            { k: "p", r: ["ML work in the UAE clusters around tech offices in Dubai, AI firms and research in Abu Dhabi, and government AI projects."] },
            {
                k: "ul",
                items: [
                    [k("Tech offices:"), " Dubai Internet City lists Microsoft, IBM, Oracle and SAP among its tenants (", src("Wikipedia, read Dec 2026", DIC), ")."],
                    [k("AI platforms:"), " G42 runs on Azure after Microsoft's $1.5 billion investment (", src("Wikipedia, read Dec 2026", G42), ")."],
                    [k("Public services:"), " 15 AI use cases launched across Dubai government (", src("Dubai Future Foundation, Apr 2025", DUBAI_AI), ")."],
                ],
            },
        ],
        salaryH3: "Machine Learning Salary in the UAE",
        salaryLead: [
            "Levels.fyi publishes self-reported pay for the UAE, in AED (",
            src("Levels.fyi ML / AI, Dec 2026", LEVELS_ML),
            "; ",
            src("Levels.fyi data scientist, Dec 2026", LEVELS_DS),
            "):",
        ],
        salaryNote: ["These are small samples that lean toward large employers, so read them as market signals, never as Learnbay results. Packages in the UAE often include allowances that a base salary figure leaves out."],
    },
    salary: {
        caption: "ML and data science pay in the UAE, AED a year (Levels.fyi, Dec 2026; market figures, not Learnbay outcomes)",
        head: ["Role", "25th percentile", "Median", "75th percentile", "Reports"],
        rows: [
            ["ML / AI software engineer", "AED 240,033", "AED 340,047", "AED 455,996", "30"],
            ["Data scientist", "AED 365,049", "AED 420,000", "AED 492,393", "22"],
        ],
    },
    projects: {
        h2: "Machine Learning Projects Matched to UAE Industries",
        intro: "You work on projects in small groups, guided by an assigned project mentor, and finish two capstones tied to your elective. Below, three live briefs suit the UAE's device makers, health services and big regional offices.",
        pick: [2, 0, 1],
        demand: {
            h3: "Projects in Demand in the UAE",
            lead: ["Here, a UAE industry sits beside a public fact about it and the part of the syllabus that serves it. None of it implies that these firms hire through Learnbay."],
            caption: "Industries in the UAE, what public sources say, and where the course covers them",
            head: ["UAE industry", "What the source says", "Where it shows up in the course"],
            rows: [
                ["Consumer devices", [src("Samsung, Huawei, Dell and HP among Dubai Internet City tenants (Wikipedia, read Dec 2026)", DIC)], "Amazon Customer Review Analysis; NLP chapters in AI Tools and Deployment"],
                ["Healthcare", [src("G42 serves healthcare and energy clients (Wikipedia, read Dec 2026)", G42)], "Samsung Health Monitor App; healthcare elective"],
                ["Regional services offices", [src("Accenture and Cognizant in Dubai Internet City (Wikipedia, read Dec 2026)", DIC)], "IBM HR Analytics; HR elective"],
                ["Cloud AI", [src("Microsoft's $1.5B G42 investment, Azure as core platform (Wikipedia, Apr 2024)", G42)], "AWS and Azure machine learning services in module 6"],
                ["Public services", [src("15 AI use cases in Dubai government (Dubai Future Foundation, Apr 2025)", DUBAI_AI)], "Statistics and Machine Learning; GenAI and agentic AI module"],
            ],
            source: ["Sources read 10 Dec 2026: ", src("Wikipedia, Dubai Internet City", DIC), ", ", src("Wikipedia, G42", G42), " and ", src("dub.ai", DUBAI_AI), ". Each row names an industry, not a Learnbay partner."],
        },
    },
    centre: {
        h2: "Learning Live Online from Dubai",
        body: [
            ["Learnbay has no centre in the UAE, and this program never asks you to visit one. Classes, project reviews and mock interviews run live online, at UAE evening or weekend-morning hours."],
            ["Recordings appear on the Learnbay app after each class. If a slot stops working, ask for a different batch, timing or mentor; backup classes in another batch cover short gaps."],
            ["Our classrooms and labs are all in India. Nothing in the syllabus, the projects or the certificates depends on visiting them."],
        ],
    },
    guidesIntro: "Planning a move into machine learning from the UAE? These guides compare programs, map ML careers and cover the skills employers test.",
    faq: [
        {
            q: "What is the machine learning course fee in Dubai?",
            a: "₹1,59,000 + 18% GST, charged in Indian rupees. The fee section on this page converts it to USD and AED at today's exchange rate plus a 7% conversion fee, and the final amount is set at payment. A profile review can add a scholarship of up to 25%.",
        },
        {
            q: "What time are the classes in UAE time?",
            a: "Weekday classes run 6:30 to 9:00 PM UAE time, Monday to Thursday. Weekend classes run 6:30 to 10:30 AM on Saturday and Sunday. The UAE has no daylight saving, so these times stay fixed all year.",
        },
        {
            q: "Can I attend machine learning classes in person in Dubai?",
            a: "No. Learnbay teaches UAE learners live online and runs no classroom in the Emirates. You get the same mentors, projects and certificates as every other batch, and your whole course runs from home.",
        },
        {
            q: "Who can join this ML course from the UAE?",
            a: "Working professionals with at least one year of experience, in IT or another field. Non-coders start with a short Python bootcamp, and statistics is taught from the basics, so you do not need a computer science degree.",
        },
        {
            q: "What do machine learning engineers earn in the UAE?",
            a: "Levels.fyi shows a median of AED 340,047 a year for ML and AI engineers in the UAE, from 30 reports, and AED 420,000 for data scientists, from 22 (December 2026). These are small market samples, not Learnbay results.",
        },
        {
            q: "Does Learnbay help with ML jobs in Dubai?",
            a: "You get the program's support: 8-10 interview calls, resume and portfolio work, and 1:1 mock interviews. We make no claim about placements inside the UAE, so ask your counsellor which hiring partners recruit for UAE or remote roles. No program can guarantee a job.",
        },
        {
            q: "Which certificates do UAE learners get?",
            a: "Three: IBM issues one when you complete the course, another comes from the certification run with Microsoft, and the last marks your capstone. Each arrives as a digital file you can post on LinkedIn from Dubai.",
        },
        {
            q: "Why does the Microsoft certificate matter in the UAE?",
            a: "Because Azure is now part of the region's AI stack. In April 2024, Microsoft invested $1.5 billion in Abu Dhabi's G42, which adopted Azure as a core platform. So the Azure Machine Learning module lines up with tools UAE teams already buy. Still, a deployed, well-explained capstone does more in an interview.",
        },
    ],
    faqLabel: "Machine Learning Course in Dubai",
    faqSub: "Questions from UAE learners: the INR fee in AED, UAE class times, eligibility, certificates and jobs",
    courseDescription: "Live online machine learning training for working professionals in Dubai and the UAE: 9 months, about 275 hours, of Python, statistics, ML models, deep learning, NLP, computer vision, GenAI and cloud ML, with domain capstones, IBM and Microsoft certificates, and placement support.",
    closing: {
        title: "Not sure your skills are ready? Check your gap in 10 minutes.",
        body: "A short online test measures the distance between your current Python and statistics and a UAE machine learning role. Prefer to talk first? Call or WhatsApp a counsellor about the evening slot.",
        related: ["Weighing programs? Read the ", link("machine learning roadmap", "/blogs/machine-learning-roadmap"), " first."],
    },
    areasLede: "Learners join the live online classes from Dubai, Abu Dhabi, Sharjah and every other emirate.",
    sources: [
        `${LEVELS_ML} | Levels.fyi ML / AI software engineer, UAE: median AED 340,047 (30 salaries), 25th AED 240,033, 75th AED 455,996, 90th AED 509,449; updated 10 Dec 2026 | 10 Dec 2026`,
        `${LEVELS_DS} | Levels.fyi data scientist, UAE: median AED 420K (AED 35,005/month, 22 salaries), 25th AED 365,049, 75th AED 492,393, 90th AED 659,964; updated 10 Dec 2026 | 10 Dec 2026`,
        `${D33} | Dubai Media Office, 4 Jan 2023: D33 agenda; double the economy in a decade; AED 100bn a year from digital transformation; 100 transformative projects incl. Sandbox Dubai | 10 Dec 2026`,
        `${DUBAI_AI} | Dubai Universal Blueprint for AI hub: 15 AI use cases in government (23 Apr 2025), Dubai AI Seal, 1 Million AI Prompters | 10 Dec 2026`,
        `${DIC} | Dubai Internet City: opened Oct 2000; 1,600+ companies (2019); tenants incl. Microsoft, IBM, Oracle, SAP, Google, Samsung, Huawei, Dell, HP, Cisco, Accenture, Cognizant, Meta, LinkedIn | 10 Dec 2026`,
        `${G42} | G42: founded 2018, Abu Dhabi; Microsoft $1.5bn investment Apr 2024, Azure core platform; healthcare and energy clients; Stargate UAE announced 22 May 2025 | 10 Dec 2026`,
        `${MBZUAI} | MBZUAI: Masdar City; licensed Apr 2020; ML, CV, NLP programs; 2024 intake 209 students | 10 Dec 2026`,
        `${TII} | Technology Innovation Institute: founded May 2020; Falcon H1 Arabic (Jan 2026) | 10 Dec 2026`,
        "Not verifiable today: Bayt, Naukrigulf, Indeed UAE, Glassdoor and PayScale refuse automated reads, and the UAE AI strategy page (ai.gov.ae) returned 403; web search quota ran out, so no live UAE ML job counts or private Dubai ML employers' openings are cited.",
    ],
};
export const applyCountry = (d) => buildCourseCity(d, ML_COURSE, C, COPY);
