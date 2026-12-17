import { ML_COURSE } from "../course-ml";
import { buildCourseCity, k, link, src, STAR_NOTE } from "../kit";
/**
 * Machine Learning Course in Mumbai (existing live URL, kept indexed). Sells the Generative AI and Machine Learning
 * Program for Tech Professionals (course-ml.ts; client, 9 Dec 2026). Built on the page's own live data (stories,
 * support, fee block, lab id "mumbai", domain electives, project cards).
 *
 * Keywords (Semrush India, Dec 2026, Keyword Owners sheet, 190/month): machine learning course in mumbai, machine
 * learning training in mumbai. AI terms stay with the AI Mumbai page (linked once, "AI Course in Mumbai"); data
 * science terms with the DS Mumbai page (linked once, "Data Science Course in Mumbai").
 *
 * Centre: Business Centre, 2nd Floor, Apeejay House, Dinshaw Vacha Road, Churchgate, Mumbai 400020 (content/contact.ts
 * labsSection). geo null; map is a Google Maps search for the address. Reach: listings put Apeejay House near K.C.
 * College, about 0.8 km or a 5-8 minute walk from Churchgate station (office-hub.com, myhq.in listings, read 9 Dec 2026);
 * written as "under 1 km". No areas list: the live page has none and none was verified for this page.
 *
 * Live page claims (datascience__mumbai__machine-learning-course-training-in-mumbai.json), read 9 Dec 2026.
 * CARRIED (true for this program):
 *  - industrial project-based, job-oriented training (eyebrow, projects)
 *  - instructors, mentors and career counsellors with 8+ years in ML roles across industries (why intro)
 *  - live, interactive learning, not stacks of recorded lectures; feedback on assignments (why intro)
 *  - on-demand 1-on-1 doubt clearing with industry experts; live project sessions (modes, why)
 *  - offline or online interactive classes without leaving your job (modes, centre)
 *  - flexible subscription: change batch and instructor, pause and resume (Flexi Pass, 2 years per the program FAQ)
 *  - domain specialisation, ML applied to a business field; the live electives list (domain; kit keeps the list)
 *  - collaboration with IBM; course completion certificate; ML project certification (course certificates)
 *  - bottom-up modules so novices in programming and statistics can learn (Python bootcamp)
 *  - big data, Spark analytics, NLP; balance of theory and practice (syllabus intro)
 *  - interview preparation by product-company ML experts: company-specific mock interviews, 1-on-1 resume help, ML
 *    project portfolio guidance (placement bullets, with 8-10 interview calls)
 *  - alumni working in MNCs as senior ML engineers, ML developers and senior data scientists (placement lead)
 *  - Gen AI and Agentic AI in the program (genai section)
 *  - ₹1,59,000 exclusive of GST (fee block, + 18% GST); no-cost EMI; interest-free loan on Aadhaar, PAN and 3 months'
 *    salary slips (local fee FAQ); scholarship, group discount, refund and job assistance terms (program page FAQ hub)
 *  - alumni reviews and the Samsung, IBM, Amazon and BMW project cards (kept from the live data by the kit)
 * LEFT OUT (with reason):
 *  - "300 hours", "15+ modules", "13 months": the program is 9 months and six modules (course-ml.ts)
 *  - "3-years of flexible subscription": the program FAQ gives 2 years
 *  - "six separate IBM certifications", "4 Certifications: three IBM and one Microsoft": counts not on the program page
 *  - "basic python and R-related modules": the syllabus has no R module
 *  - "assured placement", "100% ML interview support", "70% got their offer letter at 85% completion", "placed within
 *    7 to 8 months": absolute promises and unverified outcome rates
 *  - "average hike of 97%": superseded by Learnbay's current self-reported 129%* (STAR_NOTE)
 *  - "training based in Bangalore ... starting from 2016": conflicts with Learnbay's "35,000+ learners since 2015"
 *  - EMI "up to 9 months": superseded by no-cost EMI over 6, 9 or 12 months
 *  - "Advance Program" H1 ending: replaced by this page's own ending
 */
// Sources, each read on 9 Dec 2026
// Zinnov, 14 Apr 2026: Mumbai 235K+ GCC professionals; "India's deepest BFSI and professional services bench"; suited to
// financial institutions running complex compliance and trading operations
const ZINNOV_LOC = "https://zinnov.com/centers-of-excellence/what-no-one-tells-you-about-picking-the-right-gcc-location-blog/";
// Zinnov, 16 Jun 2026: 333 BFSI GCC units in India; Bengaluru 80, Mumbai 56 (second); AI in BFSI GCCs: reading documents,
// scoring risk, catching fraud, processing claims, KYC, market-abuse monitoring, regulatory reports
const ZINNOV_BFSI = "https://zinnov.com/centers-of-excellence/5-steps-for-bfsi-gccs-to-lead-the-ai-shift-in-india-blog/";
// Outlook Business, 23 Jul 2026: JPMorgan ~1,000 tech hires for its India GCC (cloud, cybersecurity, AI data pipelines);
// 2 million sq ft Mumbai GCC campus by 2029 for ~30,000 staff; ~55,000 people across five Indian cities
const JPM = "https://www.outlookbusiness.com/corporate/jpmorgan-to-add-1000-tech-roles-at-india-gcc-despite-ai-driven-workforce-gains";
// Analytics India Magazine, 15 Dec 2025 (Savills India): Mumbai saw the highest office leasing by BFSI GCCs
const SAVILLS = "https://analyticsindiamag.com/ai-news-updates/mumbai-tops-office-leasing-for-bfsi-gccs-despite-bengalurus-talent-edge";
// JLL, 17 Feb 2026: Mumbai's primary GCC sector is BFSI; draws major banks, financial institutions and MNCs
const JLL = "https://www.jll.com/en-in/newsroom/india-s-gcc-expansion-hits-record-31-million";
// KPMG in India, 3 Jun 2026: Maharashtra GCC Policy 2025, 400 new GCCs and 4 lakh high-skilled jobs
const KPMG = "https://kpmg.com/in/en/insights/2026/06/pune-a-strong-growth-frontier-for-global-capability-centers-in-india.html";
// Business Today, 1 Jul 2026 (foundit): Mumbai ~11% of GCC hiring in 2026
const FOUNDIT = "https://www.businesstoday.in/jobs/story/at-5-1-lakh-jobs-indias-global-capability-centre-hiring-boom-scales-new-peak-540328-2026-07-01";
// Indeed India, live count read 9 Dec 2026: about 900 machine learning vacancies in Mumbai
const INDEED = ""; // no job-board or job-post links (client, 17 Dec 2026): the source is named in plain text
// Taggd, 21 Apr 2026: city table, Mumbai mid-level AI engineers ₹14-35 LPA
const TAGGD = "https://taggd.in/blogs/ai-engineer-salary/";
// Audit fix (10 Dec 2026): sources for the "projects in demand" table and the employer section, each read 10 Dec 2026
// (JPM and ZINNOV_BFSI above were re-read the same day)
// Analytics India Magazine, 23 Jun 2026: BMS (insurance and reinsurance broker) opens a Mumbai GCC for broking operations,
// data analytics, technology and client services; builds talent to scale AI-powered broking tools
const BMS = "https://analyticsindiamag.com/ai-news/bms-opens-mumbai-gcc-to-scale-ai-data-analytics-capabilities";
// CXOToday, 24 Sep 2026: Fuel Cycle GCC in Vashi, Navi Mumbai; hiring across AI/ML, data engineering, product engineering;
// 50-person start; "continuously learning consumer insights platform"
const FUELCYCLE = "https://cxotoday.com/media-coverage/fuel-cycle-launches-global-capability-center-in-mumbai-to-advance-ai-powered-consumer-insights/";
const ADDRESS = "Business Centre, 2nd Floor, Apeejay House, Dinshaw Vacha Road, Churchgate, Mumbai, Maharashtra 400020";
const AI_MUM = "/datascience/mumbai/artificial-intelligence-ai-course-training-mumbai";
const DS_MUM = "/datascience/mumbai/data-science-course-training-in-mumbai";
export const ML_MUMBAI_CITY = {
    course: "ml",
    place: "mumbai",
    slug: "machine-learning-course-training-in-mumbai",
    city: "Mumbai",
    key: "mumbai",
    locality: "Mumbai",
    region: "Maharashtra",
    centre: {
        area: "Churchgate",
        address: ADDRESS,
        street: "Business Centre, 2nd Floor, Apeejay House, Dinshaw Vacha Road, Churchgate",
        postalCode: "400020",
        geo: null,
        map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(ADDRESS)}`,
        reach: "Apeejay House stands on Dinshaw Vacha Road beside K.C. College, under 1 km on foot from Churchgate railway station. Please book a slot before visiting.",
    },
    title: "Machine Learning Course in Mumbai, Churchgate - Learnbay",
    description: "Machine learning course in Mumbai for professionals: live classes, BFSI projects, Churchgate lab, IBM and Microsoft certificates. ₹1,59,000, no-cost EMI.",
    ogDescription: "Live machine learning training for Mumbai, Thane and Navi Mumbai professionals: statistics, risk and fraud models, NLP and cloud deployment, with hybrid projects at Churchgate.",
    keywords: ["machine learning course in Mumbai", "machine learning training in Mumbai"],
    updated: "2026-12-09",
    h1: "Machine Learning Course in Mumbai",
    h1Span: "with IBM and Microsoft Certificates",
    reviewShuffle: 83,
};
const C = ML_MUMBAI_CITY;
// Second uniqueness round (9 Dec 2026): extra local parts. Market facts reuse the sources above (ZINNOV_LOC, JPM,
// TAGGD, FOUNDIT, INDEED); everything else is course guidance or clearly labelled fiction.
const MORE = [
    { k: "h3", t: "Mumbai's Talent Mix Beyond Banking" },
    {
        k: "p",
        r: [
            "Zinnov notes that about 35% of Mumbai's GCC workforce works in business process management (",
            src("Zinnov, Apr 2026", ZINNOV_LOC),
            "). Those teams handle claims, KYC and reconciliation at scale, so document and classification models save real time there.",
        ],
    },
    {
        k: "p",
        r: ["For an operations professional, that is therefore an opening: you already know the process the model will automate, and the course supplies the Python and statistics."],
    },
    { k: "h3", t: "From Your Mumbai Desk to an ML Role" },
    {
        k: "table",
        caption: "Sample routes for planning; no title or employer is promised.",
        head: ["Your role today", "ML role to aim for", "Missing pieces", "Course stage"],
        rows: [
            ["Credit or market risk analyst", "Risk model developer", "Python, boosting, model monitoring", "Statistics and Machine Learning"],
            ["KYC or claims operations lead", "Document AI analyst", "NLP, text classification, LLM extraction", "Generative AI; AI Tools and Deployment"],
            ["Actuarial or pricing analyst", "Insurance data scientist", "Tree models, validation, Python at scale", "Python for Data Science; Statistics and ML"],
            ["Treasury or trading support", "Surveillance analytics engineer", "Time series, anomaly detection, Spark", "Data Visualization and Analysis"],
            ["Media or ad-sales analyst", "Audience modelling analyst", "Clustering, propensity models", "Statistics and Machine Learning"],
            ["Software developer in a bank", "ML engineer", "Statistics, cloud training and serving", "AI Tools and Deployment"],
        ],
    },
    { k: "h3", t: "The Course, Stage by Stage" },
    { k: "p", r: ["Timings are only approximate, though. A busy close or audit month can stretch a stage, but the Flexi Pass absorbs that."] },
    {
        k: "ul",
        items: [
            [k("Stage 1, around months 1-2:"), " Python for beginners and for data. Proof point: a ledger or transactions file cleaned and charted."],
            [k("Stage 2, around months 2-4:"), " probability, inference and every core model. Proof point: a default-risk model scored on recall and stability."],
            [k("Stage 3, around months 4-5:"), " transformers, LLM APIs and agents. Proof point: a tool that summarises policy documents."],
            [k("Stage 4, around months 5-6:"), " databases (SQL, MongoDB), Power BI, Hadoop and Spark, then ARIMA. Proof point: a cash-flow forecast."],
            [k("Stage 5, around months 6-8:"), " TensorFlow, NLP, vision and cloud ML. Proof point: a document classifier on SageMaker or Azure ML."],
            [k("Stage 6, around months 8-9:"), " two capstones and mock interviews. Proof point: projects you can defend to a risk committee."],
        ],
    },
    { k: "h3", t: "What a Mumbai BFSI Posting Is Really Asking" },
    { k: "p", r: ["Read the posting below as a reading exercise."] },
    {
        k: "note",
        r: [
            k("Sample posting:"),
            " Data Scientist, Fraud Analytics, BKC. 2-5 years in banking analytics or software. Build and monitor transaction fraud models. Python, SQL, gradient boosting; model risk documentation experience valued. Hybrid, three days in office.",
        ],
    },
    {
        k: "ul",
        items: [
            [k("\"Build and monitor\":"), " they want someone who also watches a model after launch, not only trains it."],
            [k("\"Gradient boosting\":"), " XGBoost from the statistics module, so know how you tuned it and why."],
            [k("\"Model risk documentation\":"), " write clear notes on data, assumptions and limits, especially for every capstone."],
            [k("\"Three days in office\":"), " study evenings must fit around the commute, so pick your batch with care."],
        ],
    },
    { k: "h3", t: "Interview Prep for Mumbai Panels" },
    {
        k: "table",
        caption: "General tendencies by employer type, not any named firm's process.",
        head: ["Employer type", "Panels usually probe", "Rehearse"],
        rows: [
            ["Bank and insurance GCCs", "Statistics, risk metrics, governance", "Calibration, ROC curves, population stability"],
            ["Brokerages and fintechs", "Coding, speed, time series", "A live coding task on price data"],
            ["Consulting and BPM firms", "Business framing, communication", "A two-minute project pitch"],
            ["Media and retail", "Segmentation, experiments", "An A/B test plan for your model"],
        ],
    },
    { k: "h3", t: "Visiting the Churchgate Lab" },
    { k: "p", r: ["Hybrid sessions are a choice; every class also runs live online. For a first lab visit:"] },
    {
        k: "ol",
        items: [
            [k("Book a slot first,"), " as the centre asks, and tell your mentor the project you want reviewed."],
            [k("Plan the trip"), " around the Western Line: Apeejay House is a short walk from Churchgate station."],
            [k("Arrive with your notebook running"), " so the time goes to your model."],
            [k("Leave with written next steps"), " for the coming week online, then follow them."],
        ],
    },
    { k: "h3", t: "Which Batch Fits Your Part of Mumbai" },
    {
        k: "table",
        caption: "Rough suggestions; train and road travel times vary widely.",
        head: ["Where you live or work", "Typical week", "Batch that tends to suit"],
        rows: [
            ["Nariman Point, Fort, Churchgate", "Near the lab", "Either batch, with lab sessions"],
            ["BKC, Kurla", "Long office days", "Weekend batch, online"],
            ["Andheri, Powai", "Mixed tech and finance hours", "Weekday batch from home"],
            ["Borivali, Malad, Goregaon", "Long Western Line rides", "Weekday batch from home"],
            ["Thane, Navi Mumbai", "Cross-harbour or central commutes", "Weekend batch, fully online"],
        ],
    },
    { k: "h3", t: "Mumbai Pay and Hiring in Context" },
    {
        k: "p",
        r: [
            "In Taggd's 2026 city figures, mid-level AI and ML pay runs ₹14-35 LPA in Mumbai, ₹15-40 LPA in Bengaluru and ₹10-22 LPA in Pune (",
            src("Taggd, Apr 2026", TAGGD),
            "). So Mumbai's band is the second highest.",
        ],
    },
    {
        k: "p",
        r: [
            "Mumbai drew about 11% of GCC hiring in 2026 (",
            src("Business Today, Jul 2026", FOUNDIT),
            "), and Indeed showed about 900 ML openings on 9 December 2026 (",
            src("Indeed India", INDEED),
            "). These are market data, though, not Learnbay outcomes.",
        ],
    },
    { k: "h3", t: "Ananya's Year" },
    { k: "p", r: ["Read the story as an illustration. It shows the course rhythm."] },
    {
        k: "p",
        r: ["She is a claims operations lead at an insurer in Lower Parel, with five years of process work and basic SQL. She picks the weekend batch because weekday evenings go to the train home to Thane."],
    },
    {
        k: "p",
        r: ["Python is new to her, so she leans on 1:1 doubt sessions in month one. By month four, though, she has a model that ranks incoming claims by likely fraud risk."],
    },
    {
        k: "p",
        r: ["Finally, her capstone adds an LLM step that reads claim documents and fills key fields, deployed on Azure ML. Mock panels then teach her to open with turnaround time saved."],
    },
    { k: "h3", t: "Mistakes with Financial Data" },
    {
        k: "ul",
        items: [
            [k("Look-ahead bias:"), " using information that was not yet available at decision time inflates every metric."],
            [k("Ignoring regime changes:"), " a model trained before a rate or policy change may fail after it, so retest it."],
            [k("Black-box answers:"), " risk teams need reasons for each decision, so practise explaining features."],
            [k("Sensitive data in public repos:"), " instead, use public or synthetic datasets for your portfolio."],
        ],
    },
    { k: "h3", t: "Building a Mumbai-Ready Portfolio" },
    {
        k: "ul",
        items: [
            ["First, a credit, fraud or claims model with a written model card."],
            ["A document or NLP project, since KYC and claims work is common here."],
            ["Then one deployed model with its endpoint or a short demo video."],
            ["Finally, results framed in business terms: losses avoided or hours saved, as estimates."],
        ],
    },
    { k: "h3", t: "Before You Commit" },
    {
        k: "ul",
        items: [
            ["One year or more of professional experience, any field."],
            ["A realistic 8-10 hour weekly plan around your commute."],
            ["A laptop, though model training runs on cloud services."],
            ["A batch chosen using the area table above."],
            ["Your skill-test results talked through with a counsellor."],
            ["The ₹1,59,000 + GST fee, EMI and scholarship terms clear in writing."],
        ],
    },
];
const MORE2 = [
    { k: "h3", t: "Risk Modelling Terms You Will Hear in Mumbai" },
    { k: "p", r: ["Bank and insurance panels use a compact vocabulary, so here is what each term means and where its method sits in the course."] },
    {
        k: "table",
        caption: "Simplified explanations for learners, not regulatory definitions.",
        head: ["Term", "Meaning", "Method in the course"],
        rows: [
            ["PD (probability of default)", "The chance a borrower fails to repay within a period", "Logistic regression, boosting"],
            ["LGD (loss given default)", "The share of the loan lost if default happens", "Regression on recovery data"],
            ["EAD (exposure at default)", "The amount owed at the moment of default", "Regression and feature engineering"],
            ["KS statistic", "How well a score separates good and bad accounts", "Model evaluation"],
            ["PSI (population stability index)", "Whether today's applicants look like the training data", "Monitoring after deployment"],
            ["Backtesting", "Checking a model's past predictions against what happened", "Time-based validation"],
            ["Model card", "A short document on a model's data, use and limits", "Project write-ups"],
            ["Champion and challenger", "The live model and a candidate tested against it", "Experiment design"],
        ],
    },
    { k: "h3", t: "Public Datasets That Feel Like Mumbai Work" },
    {
        k: "table",
        caption: "Public datasets commonly used for practice; check each licence.",
        head: ["Dataset", "Mirrors", "Good first model"],
        rows: [
            ["Home Credit Default Risk (Kaggle)", "Retail lending decisions", "LightGBM or XGBoost with careful features"],
            ["Credit Card Fraud Detection (ULB, Kaggle)", "Card fraud with extreme imbalance", "Logistic regression, then boosting"],
            ["IEEE-CIS Fraud Detection (Kaggle)", "Online payment fraud", "Gradient boosting with time-based validation"],
            ["Public stock price histories", "Market surveillance and forecasting", "Anomaly detection on returns and volume"],
            ["Insurance claims samples (public)", "Claim triage", "Classification with cost-based thresholds"],
        ],
    },
    { k: "h3", t: "Capstones for BFSI and Services Panels" },
    {
        k: "table",
        caption: "Outlines to shape with your mentor.",
        head: ["Capstone", "Technique", "Headline metric", "Deployment"],
        rows: [
            ["Default early-warning model", "Boosting with monotonic constraints", "KS and bad-rate by decile", "SageMaker endpoint"],
            ["Claims fraud ranker", "Imbalanced classification", "Recall at a fixed investigation budget", "Batch scores to a review queue"],
            ["KYC document sorter", "Transformer text classifier", "Accuracy per document type", "Azure ML endpoint"],
            ["Trade anomaly monitor", "Isolation forest on time windows", "Alerts per day and true hits", "Scheduled job"],
            ["Cash-flow forecaster", "ARIMA against gradient boosting", "Forecast error by week", "Dashboard in Power BI"],
        ],
    },
    { k: "h3", t: "A Commuter's Study Week" },
    { k: "p", r: ["Local train time can also be study time if you plan it. Here is an example for a weekday-batch learner:"] },
    {
        k: "table",
        caption: "Example plan; switch blocks to suit your hours.",
        head: ["When", "Time", "Use it for"],
        rows: [
            ["Morning train", "20-30 minutes, three days", "Reading notes and flashcards on metrics"],
            ["Monday to Thursday", "8:00 to 10:30 PM IST", "Live classes from home"],
            ["Saturday", "2 hours", "Project coding"],
            ["Sunday", "1 hour", "Assignment and questions for your mentor"],
        ],
    },
    { k: "h3", t: "Your Finance Background Is an Advantage" },
    {
        k: "ul",
        items: [
            [k("You know why models get challenged."), " So validation and documentation habits come naturally."],
            [k("You know the business cost of errors."), " Then use it to justify thresholds."],
            [k("You know the data's quirks,"), " such as month-end spikes and policy changes."],
        ],
    },
    { k: "h3", t: "Mumbai Panel Questions With Answer Outlines" },
    {
        k: "ul",
        items: [
            [k("\"How do you validate a credit model?\""), " First, out-of-time testing, then stability checks and a comparison with the current champion."],
            [k("\"How would a regulator see your model?\""), " Explain the data, features, limits and why each decision can be traced."],
            [k("\"Your fraud model flags too many good customers.\""), " Revisit the threshold, add features, and then measure the cost of each false alarm."],
            [k("\"What if rates change sharply?\""), " Monitor PSI and performance, and also plan a retraining trigger."],
            [k("\"Explain one feature's effect.\""), " Use SHAP values or partial dependence in plain words."],
        ],
    },
    { k: "h3", t: "Working With Your Employer" },
    {
        k: "ul",
        items: [
            ["First, ask whether the learning budget can cover part of the fee."],
            ["Suggest a pilot on synthetic or masked data, with compliance approval."],
            ["Protect class nights during month-end and audit weeks where you can."],
            ["Also show a working project to your team lead before appraisal season."],
        ],
    },
    { k: "h3", t: "Early Questions for Your Mentor" },
    {
        k: "ul",
        items: [
            ["Which BFSI capstone suits my current role best?"],
            ["How much deep learning do risk roles really need?"],
            ["Which public dataset avoids confidentiality issues for my portfolio?"],
            ["Which weakness in my skill-test report matters most?"],
        ],
    },
    { k: "h3", t: "Banks, Insurers and BPM: Different ML Flavours" },
    {
        k: "p",
        r: ["Banks lean on risk and fraud scoring, insurers on claims and pricing, and BPM teams on document and process automation. So pick an elective and capstone aimed at the flavour you want."],
    },
    { k: "h3", t: "Busy Quarters and the Flexi Pass" },
    {
        k: "p",
        r: ["Results season, audits and year-end closing will still collide with classes. When they do, catch up with a 1:1 doubt session, or rejoin the same module in a later batch within the 2-year Flexi Pass."],
    },
];
const MORE3 = [
    { k: "h3", t: "A Typical Day in a Mumbai Fraud Analytics Team" },
    { k: "p", r: ["Read the day below, built from common tasks, as an illustration."] },
    {
        k: "ul",
        items: [
            [k("Morning:"), " overnight card alerts are reviewed; investigators report three false alarms from one merchant."],
            [k("Late morning:"), " next, checking whether a new payment gateway changed the transaction fields."],
            [k("Afternoon:"), " testing a challenger model on last quarter's data, out of time."],
            [k("Evening:"), " finally, drafting the model change note for the risk committee."],
        ],
    },
    { k: "h3", t: "Seniority and Expectations in Mumbai BFSI" },
    {
        k: "table",
        caption: "A rough guide; banks and insurers set their own grades.",
        head: ["Grade", "What is expected", "Course coverage"],
        rows: [
            ["Analyst or switcher", "Python, SQL, credit or fraud basics, documented projects", "Fully covered"],
            ["Data scientist", "Owning a scorecard or fraud model, validation packs", "Capstones and statistics module"],
            ["Senior or lead", "Model risk policy, regulator conversations, team leadership", "Beyond the course; experience required"],
        ],
    },
    { k: "h3", t: "How Your Capstone Will Be Assessed" },
    {
        k: "table",
        caption: "Typical review criteria used by mentors.",
        head: ["Criterion", "Expected standard"],
        rows: [
            ["Business case", "A loss, cost or time figure the model aims to move"],
            ["Data lineage", "Sources and transformations written down"],
            ["Validation", "Out-of-time testing and stability checks"],
            ["Explainability", "Top features explained in plain words"],
            ["Deployment", "Endpoint or batch job with run instructions"],
            ["Documentation", "A model card a reviewer could sign off"],
        ],
    },
    { k: "h3", t: "Questions Mumbai Learners Tend to Ask" },
    {
        k: "ul",
        items: [
            [k("\"I'm a CA or MBA, not a coder. Can I manage?\""), " You can, provided you have worked for a year, because the bootcamp begins from scratch."],
            [k("\"Do banks value an online program?\""), " Panels test your models and reasoning, so strong capstones carry the weight."],
            [k("\"Is Churchgate convenient from Thane?\""), " It is a long trip, so learners from Thane may prefer to stay fully online."],
            [k("\"Will I learn credit risk specifically?\""), " The methods are covered, and then a BFSI elective and capstone apply them to credit."],
            [k("\"What about month-end crunches?\""), " Use doubt sessions and the Flexi Pass to keep pace."],
        ],
    },
    { k: "h3", t: "Framing the Course on Your Resume" },
    {
        k: "ul",
        items: [
            ["List each capstone with its business metric, such as fraud recall at a fixed review budget."],
            ["Mention validation and documentation; risk teams look for both."],
            ["Also keep certificates in a separate section."],
            ["Prepare a one-page model card to share at interviews."],
        ],
    },
    { k: "h3", t: "Studying With Other Mumbai Professionals" },
    {
        k: "p",
        r: ["Group projects bring together bankers, insurers, developers and media analysts under a project mentor. In practice, debating a threshold with someone from another function is close to how Mumbai model reviews run."],
    },
];
const MORE4 = [
    { k: "h3", t: "Machine Learning in Mumbai's Industries" },
    {
        k: "table",
        caption: "Typical applications by industry, offered as learner guidance; not accounts of named firms.",
        head: ["Industry", "Application", "Data", "Measured by"],
        rows: [
            ["Retail banking", "Personal loan pre-approval", "Account and bureau data", "Default rate among approvals"],
            ["Wealth and broking", "Client churn alerts", "Trading activity, holdings", "Clients retained after outreach"],
            ["Capital markets", "Trade surveillance", "Orders and price series", "True alerts per analyst hour"],
            ["General insurance", "Motor claim severity", "Claim photos, repair estimates", "Severity estimate error"],
            ["Life insurance", "Lapse risk scoring", "Premium history", "Policies saved"],
            ["Media and entertainment", "Content recommendation", "Viewing logs", "Watch time per user"],
            ["BPM and shared services", "Invoice and document extraction", "Scanned documents", "Fields extracted correctly"],
        ],
    },
    { k: "h3", t: "Mumbai Interview Readiness Check" },
    {
        k: "ul",
        items: [
            ["You can walk a risk panel through out-of-time validation on your own model."],
            ["You can explain your top three features without technical jargon."],
            ["Your capstone has a model card and a working endpoint."],
            ["You can discuss what changes when interest rates or policies shift."],
            ["Mock rounds rate you consistently across two sessions."],
        ],
    },
    { k: "h3", t: "Your Final Month Before Applying" },
    {
        k: "ol",
        items: [
            [k("Week 1:"), " probability, statistics and credit metrics such as KS and Gini."],
            [k("Week 2:"), " SQL and Python speed practice on transaction-style data."],
            [k("Week 3:"), " governance talk: documentation, monitoring, challenger testing."],
            [k("Week 4:"), " two full mock panels and refined project stories."],
        ],
    },
    { k: "h3", t: "Online, Hybrid or Both From Mumbai" },
    {
        k: "p",
        r: ["Learners working in South Mumbai can drop into Churchgate after office. However, those in the suburbs, Thane or Navi Mumbai often stay online and come in only for capstone reviews. Still, every mode shares the same syllabus and mentors."],
    },
];
const MORE5 = [
    { k: "h3", t: "Example Model Card for a Mumbai Risk Panel" },
    { k: "p", r: ["Read the card below, figures included, as an illustration. It follows the shape a bank's model reviewers find familiar."] },
    {
        k: "ul",
        items: [
            [k("Purpose:"), " estimate the chance that a new personal loan defaults within twelve months."],
            [k("Out of scope:"), " secured loans and business lending."],
            [k("Training data:"), " the public Home Credit dataset, split by application date."],
            [k("Champion to beat:"), " a logistic regression scorecard built in the same project."],
            [k("Challenger:"), " gradient boosting with monotonic constraints on income and existing debt."],
            [k("Sample performance:"), " higher KS on the out-of-time sample, with stable PSI across months."],
            [k("Explainability:"), " top drivers listed with direction of effect, in plain words."],
            [k("Monitoring plan:"), " monthly PSI, default-rate tracking and a review if either breaches a limit."],
        ],
    },
    { k: "h3", t: "Why Mumbai Reviewers Look for This" },
    {
        k: "p",
        r: ["Bank and insurance teams must defend every model to internal validators and auditors. So a card that names its scope, champion, stability checks and monitoring shows you already work that way."],
    },
    { k: "h3", t: "Presenting the Card in an Interview" },
    {
        k: "ol",
        items: [
            ["First, state the purpose and what the model must never be used for."],
            ["Compare challenger and champion on out-of-time data."],
            ["Explain two drivers a credit officer would recognise."],
            ["Describe the monitoring trigger and who acts on it."],
            ["Finally, admit one limitation and how you would fix it."],
        ],
    },
];
const MORE6 = [
    { k: "h3", t: "Questions to Ask a Mumbai BFSI Panel" },
    {
        k: "ul",
        items: [
            ["How does model validation work here, and how long does sign-off usually take?"],
            ["Which models in the team are champion-challenger tested today?"],
            ["How much of the role involves documents and text rather than tables?"],
            ["What monitoring alerts would I be responsible for?"],
        ],
    },
    { k: "h3", t: "Final Capstone Weeks, Bank Style" },
    {
        k: "ul",
        items: [
            ["Write the model card as you go, not on the last night, so nothing is rushed."],
            ["Run an out-of-time test and a stability check before any tuning ends."],
            ["Have a peer from your project group challenge every assumption."],
            ["Prepare a one-slide summary a credit committee could read in a minute."],
        ],
    },
];
const MORE7 = [
    { k: "h3", t: "Three Mumbai Employers and What They Signal" },
    {
        k: "p",
        r: ["Mumbai's ML hiring is not only about big banks. In fact, newer centres across the region ask for quite different skills. So here are three named employers, and what each one tells a learner."],
    },
    { k: "h3", t: "JPMorgan's Mumbai Campus" },
    {
        k: "p",
        r: [
            "JPMorgan plans a 2 million sq ft Mumbai campus by 2029, and its current India hiring targets cloud, security and AI data pipelines (",
            src("Outlook Business, Jul 2026", JPM),
            "). Its tests cover coding, data structures and system design.",
        ],
    },
    { k: "p", r: ["So if a bank like this is your goal, treat Spark and SQL as core, not optional. Also practise timed coding, because the first round is often a test, not a chat."] },
    { k: "h3", t: "BMS and Insurance Broking" },
    {
        k: "p",
        r: [
            "BMS, an insurance and reinsurance broker, opened a Mumbai capability centre in 2026 (",
            src("Analytics India Magazine, Jun 2026", BMS),
            "). It supports broking, data analytics and technology, and it aims to scale AI-powered broking tools.",
        ],
    },
    { k: "p", r: ["Insurance work runs on pricing and risk. Therefore a regression model with clear features, plus a claims classifier, make a strong pair for this kind of team."] },
    { k: "h3", t: "Fuel Cycle in Vashi" },
    {
        k: "p",
        r: [
            "Fuel Cycle, a market research platform, opened a centre in Vashi, Navi Mumbai, and plans to hire across AI/ML and data engineering (",
            src("CXOToday, Sep 2026", FUELCYCLE),
            "). Its stated goal is a consumer insights platform that keeps learning.",
        ],
    },
    { k: "p", r: ["That means text matters. For example, a review or survey sentiment model, built in the NLP module, speaks directly to this kind of work. It also suits learners who want a short commute within Navi Mumbai."] },
    { k: "h3", t: "Turning These Signals Into a Plan" },
    {
        k: "ul",
        items: [
            [k("Bank route:"), " first Spark and SQL, then a deployed fraud or risk model."],
            [k("Insurance route:"), " a pricing regression, then a claims classifier with a model card."],
            [k("Insights route:"), " an NLP model on customer text, then a short dashboard of the results."],
        ],
    },
    { k: "p", r: ["None of these firms is presented here as a Learnbay hiring partner. Still, their plans show where Mumbai's ML demand is heading, so your capstone can point the same way."] },
    { k: "h3", t: "Thane and Navi Mumbai Learners: A Short Guide" },
    {
        k: "p",
        r: ["Many learners live in Thane or Navi Mumbai but work in the city. So the long commute is the main risk to a nine-month plan. First, choose the batch that keeps you off the train at class time."],
    },
    {
        k: "p",
        r: ["Then use the lab only for capstone reviews, since a Churchgate trip can take most of an evening. Finally, keep one fixed weekend block for project work, because weekday energy runs out fast after a long ride."],
    },
    { k: "h3", t: "Reading a Lower Parel or BKC Job Post in Five Minutes" },
    {
        k: "ol",
        items: [
            ["First, circle the data the team works with: trades, claims, loans or customer calls."],
            ["Next, find the one metric the post cares about, such as losses caught or calls saved."],
            ["Then check which cloud it names, because Mumbai banks often pick one and stay with it."],
            ["Finally, match each line to a module or project you can already show on GitHub."],
        ],
    },
    { k: "p", r: ["Do this with three posts a month. By month six the pattern is plain, so your capstone and your resume speak the same language as the desks you want to join."] },
];
const COPY = {
    hero: {
        eyebrow: "Industry Project-Based ML Training · Live Classes · Churchgate Lab",
        lede: [
            "A job-oriented ",
            k("machine learning course in Mumbai"),
            " for professionals who want to build models, not just read about them. Learn statistics, risk and forecasting models, NLP and deep learning, then deploy your work on AWS and Azure.",
        ],
    },
    answer: "Learnbay's machine learning course in Mumbai is the Generative AI and Machine Learning Program for Tech Professionals: 9 months of live classes online, plus optional project sessions at our Churchgate lab. Fee: ₹1,59,000 + GST on no-cost EMI. With a year of work experience required, you earn IBM, Microsoft and capstone certificates and get 8-10 interview calls.",
    about: {
        h2: "Machine Learning Course in Mumbai: The Short Version",
        intro: [
            "Many Mumbai employers are banks, insurers and service firms, and their models face auditors. So the course stresses sound statistics, careful validation and models you can explain, alongside the newer deep learning work. Builds to aim for:",
        ],
        outcomes: [
            { icon: "file", title: "A credit risk scorecard", body: "Logistic regression and boosting, with metrics a risk committee accepts." },
            { icon: "zap", title: "A fraud detection model", body: "Imbalanced data, tuned thresholds and an honest false-alarm rate." },
            { icon: "rocket", title: "A deployed forecasting model", body: "Time series work served from SageMaker or Azure Machine Learning." },
        ],
        note: [
            k("Mumbai's ML base:"),
            " Zinnov counts 56 BFSI GCC units in Mumbai out of 333 nationally, second only to Bengaluru, and those centres apply AI to risk scoring, fraud, claims and KYC (",
            src("Zinnov, Jun 2026", ZINNOV_BFSI),
            ").",
        ],
        careerH2: "Is Machine Learning a Smart Career Move in Mumbai?",
        career: [
            [
                "Yes, especially in finance. Indeed listed about 900 machine learning vacancies in Mumbai on 9 December 2026 (",
                src("Indeed India", INDEED),
                "), and Mumbai took about 11% of India's GCC hiring in 2026 (",
                src("Business Today on foundit, Jul 2026", FOUNDIT),
                ").",
            ],
            [
                "Big employers are also expanding. JPMorgan is adding roughly 1,000 technology roles at its India GCC, including AI data pipeline work, and building a Mumbai campus to seat around 30,000 people by 2029 (",
                src("Outlook Business, Jul 2026", JPM),
                "). Market data, not Learnbay outcomes.",
            ],
        ],
        stats: [
            { value: "56", label: "BFSI GCC units in Mumbai, second in India (Zinnov)" },
            { value: "235K+", label: "GCC professionals in Mumbai (Zinnov)" },
            { value: "129%*", label: "average hike, as reported by Learnbay alumni" },
        ],
        statsNote: `${STAR_NOTE} Zinnov figures describe the market, not Learnbay outcomes.`,
    },
    modes: {
        h3: "Mumbai ML Batches: Pick Your Slot",
        intro: "Weekday and weekend batches teach identical modules, and the mentors are the same. So let your commute and work hours decide, not the content.",
        weekday: ["Monday to Thursday nights, about 10 live hours", "On-demand 1-on-1 doubt clearing", "2-year Flexi Pass: change batch, pause or resume"],
        weekend: ["Weekend mornings, about 8 live hours", "Live project sessions with mentors", "Assignments with real feedback, not silence"],
        third: ["Optional; classes stay live online", "A short walk from Churchgate station"],
    },
    join: {
        h2: "Enrolling from Mumbai, Thane or Navi Mumbai",
        steps: [
            [k("Book a demo:"), " sit in on a live class, then review fees and EMI with a career counsellor by phone or at Churchgate."],
            [k("Skill-gap test:"), " ten minutes online measuring your Python and statistics against ML role requirements."],
            [k("Profile review:"), " we confirm a year of work experience, suggest a domain and set any scholarship, up to 25%."],
            [k("Pay and start:"), " ₹1,59,000 + GST, upfront or on no-cost EMI over 6, 9 or 12 months."],
        ],
        hours: "Mumbai batches: weekdays, Monday to Thursday, 8:00 to 10:30 PM IST; weekends, Saturday and Sunday, 8:00 AM to 12:00 PM IST. Budget extra time for projects.",
    },
    why: {
        h2: "Why Learnbay for Machine Learning Training in Mumbai?",
        intro: [
            [
                "Learnbay's ",
                k("machine learning training in Mumbai"),
                " is taught by instructors, mentors and career counsellors with 8+ years in ML roles across industries. Every class is also live and interactive.",
            ],
            ["Assignments come back with feedback, and modules build bottom-up, so beginners in programming or statistics can keep pace while you keep your job."],
        ],
        cards: [
            { icon: "users", title: "Experienced mentors", body: "8+ years in ML roles across different industries." },
            { icon: "brain", title: "Bottom-up statistics", body: "From sampling and inference to every core ML model." },
            { icon: "layers", title: "Big data and NLP", body: "Spark analytics, text models and deep learning." },
            { icon: "rocket", title: "Cloud deployment", body: "SageMaker and Azure ML, from setup to serving." },
            { icon: "briefcase", title: "8-10 interview calls", body: "With company-specific mock interviews." },
            { icon: "infinity", title: "Flexi Pass", body: "Two years to switch batches, pause or repeat." },
        ],
        whoH3: "Who Studies ML with Learnbay in Mumbai?",
        who: [
            { icon: "file", title: "Banking and insurance staff", body: "Risk, compliance, actuarial and operations people with data to model." },
            { icon: "cpu", title: "Developers and analysts", body: "IT and analytics staff in Powai, Andheri or BKC moving into ML." },
            { icon: "briefcase", title: "Media and retail professionals", body: "A year or more in content, pricing or supply roles." },
        ],
        whoMore: [
            "Want generative apps and agents rather than models? Compare the ",
            link("AI Course in Mumbai", AI_MUM),
            ". More drawn to analytics and dashboards? Look at the ",
            link("Data Science Course in Mumbai", DS_MUM),
            ".",
        ],
        fitH3: "Will This ML Program Suit You?",
        fit: {
            yes: ["You have worked for at least a year", "You want models a business can trust", "You enjoy statistics, or will learn to", "8-10 hours a week is realistic for you"],
            no: ["You want an assured job offer", "You only want recorded lectures", "You won't do the projects"],
        },
        vsH3: "Mumbai Options Compared: Live Classes, Videos, Degrees",
    },
    domain: {
        h2: "Machine Learning Plus a Business Domain",
        intro: [
            "Generic ML skills alone rarely land a role here, because recruiters want them applied to a field. So choose an elective such as BFSI, retail or supply chain, and your projects use that sector's data.",
        ],
    },
    cert: { h2: "Certificates for Mumbai ML Learners: IBM, Microsoft, Capstone", lead: "When you finish, three certificates go on your profile:" },
    syllabus: {
        h2: "ML Course Modules, Theory and Practice Balanced",
        intro: "Six modules: Python basics, Python for data, statistics and ML, generative and agentic AI, a data stack (SQL, Power BI, Hadoop, Spark, time series), and finally deep learning, NLP, vision and cloud ML on AWS and Azure.",
        bodies: [
            "For finance and operations learners new to code: Python installation, syntax, input-output, loops and lists.",
            "Python for financial and business data: functions, regex, file handling, NumPy, Pandas and clear charts.",
            "Probability, sampling and hypothesis tests, then classification and ensemble models judged on proper evaluation metrics.",
            "Generative AI in banking and services: transformers, LLM APIs, prompt optimisation, fine-tuning and agent workflows.",
            "SQL, MongoDB and Power BI, plus Hadoop and Spark for large ledgers and ARIMA for forecasting.",
            "TensorFlow networks, NLP for documents, image processing, reinforcement learning, and model training on SageMaker or Azure ML.",
        ],
    },
    local: {
        h2: "Learning Machine Learning in Mumbai: Banks, Employers and Your Week",
        blocks: [
            {
                k: "p",
                r: [
                    "Mumbai's machine learning jobs lean towards finance: banks, insurers, brokers and the global centres that serve them. This section first maps the employers and their needs, then how to fit study around a Mumbai commute.",
                ],
            },
            { k: "h3", t: "India's Financial ML Market" },
            {
                k: "p",
                r: [
                    "Zinnov calls Mumbai's GCC talent India's deepest BFSI and professional services bench, at 235K+ GCC professionals, and says the city suits institutions running complex compliance and trading operations (",
                    src("Zinnov, Apr 2026", ZINNOV_LOC),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "BFSI is Mumbai's primary GCC sector, with major banks and financial institutions setting up centres (",
                    src("JLL, Feb 2026", JLL),
                    "). Savills found Mumbai had the highest office leasing by BFSI GCCs, even though Bengaluru leads on talent (",
                    src("Analytics India Magazine, Dec 2025", SAVILLS),
                    ").",
                ],
            },
            {
                k: "p",
                r: [
                    "Zinnov also lists where these centres apply AI: document reading, risk scoring, fraud detection, claims processing, KYC, market-abuse monitoring and regulatory reporting (",
                    src("Zinnov, Jun 2026", ZINNOV_BFSI),
                    "). In fact, most of that is machine learning.",
                ],
            },
            {
                k: "table",
                caption: "BFSI use cases named by Zinnov (Jun 2026) and where the course teaches the matching skills",
                head: ["Use case", "ML technique", "Where you learn it"],
                rows: [
                    ["Risk scoring", "Logistic regression, gradient boosting, calibration", "Statistics and ML module"],
                    ["Fraud detection", "Imbalanced classification, anomaly detection", "Statistics and ML module, project work"],
                    ["Document reading and KYC", "NLP, text classification, LLM extraction", "Deployment module (NLP), GenAI module"],
                    ["Claims processing", "Classification plus document models", "Statistics and ML, NLP"],
                    ["Market-abuse monitoring", "Time series and anomaly detection", "Data tools module (ARIMA), Spark"],
                ],
            },
            { k: "p", r: ["Use cases from ", src("Zinnov, Jun 2026", ZINNOV_BFSI), "; the technique column is our mapping to the syllabus."] },
            { k: "h3", t: "Who Is Hiring" },
            {
                k: "p",
                r: [
                    "JPMorgan already employs about 55,000 people across five Indian cities and plans a 2 million sq ft Mumbai campus by 2029 (",
                    src("Outlook Business, Jul 2026", JPM),
                    "). Its tech hiring tests coding, data structures and system design, so practical Python matters.",
                ],
            },
            {
                k: "p",
                r: [
                    "Maharashtra wants 400 more GCCs and 4 lakh high-skill jobs statewide under its GCC Policy 2025 (",
                    src("KPMG in India, Jun 2026", KPMG),
                    "). Mumbai and Pune share that pipeline. These are market facts, though, not Learnbay placements.",
                ],
            },
            { k: "h3", t: "A Study Week Around the Mumbai Commute" },
            {
                k: "ul",
                items: [
                    [k("Monday to Thursday, 8:00 to 10:30 PM IST:"), " the class starts after the evening local trains thin out, so you join from home in Borivali, Thane or Vashi."],
                    [k("Saturday and Sunday, 8:00 AM to noon IST:"), " the weekend batch for people whose weekdays end late at BKC or Nariman Point."],
                    [k("Weekly practice:"), " three or four more hours on notebooks and project work, especially before deadlines."],
                    [k("Churchgate lab:"), " optional hybrid project sessions near K.C. College, close to the Western Line terminus."],
                    [k("Busy month at work:"), " the 2-year Flexi Pass lets you pause and rejoin a later batch."],
                ],
            },
            { k: "h3", t: "Project Ideas from Mumbai's Industries" },
            { k: "p", r: ["Suggested builds for coursework or a personal project (ideas only, not past learner work):"] },
            {
                k: "ul",
                items: [
                    [k("Credit card default model:"), " boosting against logistic regression, compared on recall and stability."],
                    [k("Insurance claim triage:"), " classify claims by likely fraud risk before manual review."],
                    [k("Trade surveillance:"), " anomaly detection on price and volume series."],
                    [k("KYC document sorter:"), " an NLP model that classifies uploaded documents by type."],
                    [k("Retail demand forecast:"), " ARIMA and XGBoost on store sales for a consumer brand."],
                ],
            },
            { k: "h3", t: "Joining from Across the Region" },
            {
                k: "p",
                r: [
                    "Learners join live from South Mumbai and the western suburbs, from Powai and Andheri, and from Thane and Navi Mumbai. Online classes carry the whole program, so the commute never decides whether you can study.",
                ],
            },
            ...MORE,
            ...MORE2,
            ...MORE3,
            ...MORE4,
            ...MORE5,
            ...MORE6,
            ...MORE7,
            { k: "note", r: ["All figures here come from the named publishers and describe Mumbai's market. None are Learnbay placement or salary outcomes."] },
        ],
    },
    genai: {
        h2: "Generative and Agentic AI in the ML Program",
        body: [
            [
                "After classical ML, you learn how deep learning leads to transformers and LLMs, use them via OpenAI's API, improve prompts, and fine-tune where needed.",
            ],
            [
                "Agents follow next, built with LangChain and CrewAI. Start with ",
                link("our guide to agentic AI projects that get you hired", "/blogs/agentic-ai-projects-that-get-you-hired"),
                ".",
            ],
        ],
    },
    tools: { h2: "Mumbai ML Course Tools and Platforms", lead: "tools in the program: Pandas and Matplotlib, scikit-learn and XGBoost, TensorFlow and PyTorch, SQL, Power BI and Spark, plus SageMaker and Azure ML." },
    placement: {
        h2: "Placement Help for ML Learners in Mumbai",
        lead: [
            "Interview preparation is run by ML experts from product companies. Learnbay alumni work in MNCs as senior ML engineers, ML developers and senior data scientists (Learnbay's own record). You get:",
        ],
        bullets: ["8-10 interview calls", "Company-specific mock interviews", "1-on-1 resume help", "ML project portfolio guidance and referrals to 350+ partners"],
        jobsH2: "Machine Learning Jobs in Mumbai",
        jobsLead: ["After the program, roles to target include:"],
        market: [
            {
                k: "p",
                r: ["For national hiring trends beyond Mumbai, see ", link("what AI means for Indian jobs", "/blogs/impact-of-ai-on-indias-job-market"), ". Market figures are never Learnbay outcomes."],
            },
        ],
        salaryH3: "Machine Learning Engineer Salary in Mumbai",
        salaryLead: ["In Taggd's 2026 city table, Mumbai's mid-level AI and ML engineers earn ₹14-35 LPA, behind only Bengaluru. National bands by role (", src("Taggd, Apr 2026", TAGGD), "):"],
        salaryNote: ["Freshers start lower, though. Offers turn on skills, experience and the employer, and these bands are market data, not Learnbay outcomes."],
    },
    projects: {
        h2: "Industry ML Projects and Capstones",
        intro: "Real-time projects follow your chosen domain, and live project sessions with mentors carry you through two capstones from data to a deployed model.",
        // Fuel Cycle consumer text -> Amazon review brief; BMS pricing and risk -> BMW pricing brief; Samsung health brief third
        pick: [2, 3, 0],
        demand: {
            h3: "Machine Learning Projects Mumbai Employers Hire For",
            lead: ["Mumbai's demand starts in finance, but it does not end there. So each row below names an employer from a report we read, and then the program project or module that trains the same skill."],
            caption: "Local industries, named Mumbai employers (sourced) and the matching program work",
            head: ["Local industry", "Who hires in Mumbai", "What you build in the program"],
            rows: [
                ["Banking technology", ["JPMorgan: about 1,000 India GCC tech hires in cloud, cybersecurity and AI data pipelines; a 2 million sq ft Mumbai campus by 2029 (", src("Outlook Business, Jul 2026", JPM), ")"], "Hadoop and Spark for large ledgers, then model training and serving on AWS SageMaker or Azure ML"],
                ["Insurance broking", ["BMS: a new Mumbai GCC for data analytics, technology and AI-powered broking tools (", src("Analytics India Magazine, Jun 2026", BMS), ")"], "BMW Used Car Price Optimization project (pricing regression); claims-style classification in the statistics and ML module"],
                ["Consumer insights", ["Fuel Cycle: a Vashi, Navi Mumbai centre hiring across AI/ML and data engineering (", src("CXOToday, Sep 2026", FUELCYCLE), ")"], "Amazon Customer Review Analysis project: NLP and sentiment on customer text"],
                ["BFSI capability centres", ["56 BFSI GCC units in Mumbai, second in India, using AI for fraud analytics, risk scoring, KYC and market-abuse checks (", src("Zinnov, Jun 2026", ZINNOV_BFSI), "; firms not listed by city)"], "Imbalanced classification and anomaly detection; ARIMA time series in the data tools module"],
            ],
            source: [
                "Sources, each read 10 Dec 2026: ",
                src("Outlook Business, 23 Jul 2026", JPM),
                "; ",
                src("Analytics India Magazine, 23 Jun 2026", BMS),
                "; ",
                src("CXOToday, 24 Sep 2026", FUELCYCLE),
                "; ",
                src("Zinnov, 16 Jun 2026", ZINNOV_BFSI),
                ". Naming an employer does not mean it hires through Learnbay; the projects and modules are the program's own.",
            ],
        },
    },
    centre: {
        h2: "Learnbay Mumbai: the Churchgate Lab",
        body: [
            ["Our Mumbai lab is in the Business Centre on the 2nd floor of Apeejay House, Dinshaw Vacha Road, Churchgate. Hybrid learners come in for ", k("project sessions"), " with mentors."],
            ["You can attend offline or online without leaving your job, because all classes and mock rounds are also available live online."],
        ],
    },
    guidesIntro: "Weighing up ML programs, or eyeing a bank's data team? Learnbay's guides walk through choosing a course, career moves and core skills.",
    faq: [
        {
            q: "What is the machine learning course fee in Mumbai?",
            a: "₹1,59,000 + 18% GST. Spread it with no-cost EMI on your credit card, or borrow through a zero-interest loan using Aadhaar, PAN and 3 months' salary slips. A profile review can also unlock up to 25% scholarship.",
        },
        {
            q: "Where is Learnbay's ML centre in Mumbai?",
            a: "Business Centre, 2nd Floor, Apeejay House, Dinshaw Vacha Road, Churchgate, Mumbai 400020, beside K.C. College and under 1 km from Churchgate station. Book a slot first.",
        },
        {
            q: "Can I learn ML from Thane or Navi Mumbai?",
            a: "Yes. Every class is live online, so you never need to travel. The Churchgate lab is optional, for hybrid project sessions.",
        },
        {
            q: "Do banks in Mumbai hire machine learning engineers?",
            a: "Yes. Mumbai has 56 BFSI GCC units, second in India (Zinnov, June 2026), and they use AI for risk, fraud, claims and KYC. JPMorgan is hiring about 1,000 tech staff for its India GCC (Outlook Business, July 2026).",
        },
        {
            q: "What is the ML engineer salary in Mumbai?",
            a: "Taggd (April 2026) puts Mumbai's mid-level AI and ML pay at ₹14-35 LPA. Entry pay is lower, however, and these are market figures, not Learnbay results.",
        },
        {
            q: "Can I pause the Mumbai ML course if work gets busy?",
            a: "Yes. The 2-year Flexi Pass lets you pause, change batch or instructor, and then rejoin a later live batch.",
        },
        {
            q: "What are the ML class timings for Mumbai professionals?",
            a: "Weekday classes run live online, Monday to Thursday, 8:00 to 10:30 PM IST, after the evening local trains thin out. The weekend batch meets Saturday and Sunday, 8:00 AM to noon IST, for people whose weekdays end late at BKC or Nariman Point.",
        },
        {
            q: "Which ML projects suit Mumbai's banks and insurers?",
            a: "Suggested builds include a credit card default model, insurance claim triage by likely fraud risk and trade surveillance with anomaly detection. A KYC document sorter built with NLP also fits. These are ideas only, however, not past learner work.",
        },
    ],
    faqLabel: "Machine Learning Course in Mumbai",
    faqSub: "Mumbai answers: fees and loans, the Churchgate centre, learning from Thane, BFSI ML jobs and pay",
    courseDescription: "Live machine learning course for Mumbai professionals: 9 months of statistics, ML models, deep learning, NLP, big data, time series and AWS SageMaker or Azure ML deployment, with Churchgate project sessions, IBM, Microsoft and capstone certificates, and 8-10 interview calls.",
    closing: {
        title: "Measure your ML readiness in 10 minutes.",
        body: "First, take the online test, then see how you compare with ML roles in Mumbai. Rather talk? Call, WhatsApp, or book a visit to Churchgate.",
        related: ["Choosing between programs? Read ", link("choosing an AI course with placement support", "/blogs/how-to-choose-best-ai-course-in-india-with-placement"), "."],
    },
    areasLede: "South Mumbai, western suburbs, Thane and Navi Mumbai learners attend the live ML classes online; hybrid learners meet mentors at Churchgate.",
    sources: [
        `${ZINNOV_LOC} | Mumbai 235K+ GCC professionals, deepest BFSI and professional services bench (Zinnov, 14 Apr 2026) | read 9 Dec 2026`,
        `${ZINNOV_BFSI} | 333 BFSI GCC units; Mumbai 56, second; AI uses in BFSI GCCs (Zinnov, 16 Jun 2026) | read 9 Dec 2026, re-read 10 Dec 2026`,
        `${JPM} | JPMorgan ~1,000 India GCC tech hires incl. AI data pipelines; 2M sq ft Mumbai campus by 2029, ~30,000 staff; ~55,000 across five cities (Outlook Business, 23 Jul 2026) | read 9 Dec 2026, re-read 10 Dec 2026`,
        `${BMS} | BMS (insurance and reinsurance broker) opens a Mumbai GCC for broking, data analytics, technology; AI-powered broking tools (Analytics India Magazine, 23 Jun 2026) | read 10 Dec 2026`,
        `${FUELCYCLE} | Fuel Cycle GCC in Vashi, Navi Mumbai; hiring across AI/ML and data engineering (CXOToday, 24 Sep 2026) | read 10 Dec 2026`,
        `${SAVILLS} | Savills: Mumbai highest office leasing by BFSI GCCs (Analytics India Magazine, 15 Dec 2025) | read 9 Dec 2026`,
        `${JLL} | Mumbai: BFSI primary GCC sector; banks, FIs, MNCs (JLL, 17 Feb 2026) | read 9 Dec 2026`,
        `${KPMG} | Maharashtra GCC Policy 2025: 400 new GCCs, 4 lakh jobs (KPMG in India, 3 Jun 2026) | read 9 Dec 2026`,
        `${FOUNDIT} | foundit: Mumbai ~11% of GCC hiring in 2026 (Business Today, 1 Jul 2026) | read 9 Dec 2026`,
        `in.indeed.com/Machine-Learning-jobs-in-Mumbai,-Maharashtra | about 900 ML vacancies in Mumbai (live count) | read 9 Dec 2026`,
        `${TAGGD} | Mumbai mid-level AI engineers ₹14-35 LPA (city table); national bands (Taggd, 21 Apr 2026) | read 9 Dec 2026`,
        "https://www.office-hub.com/in/properties/3-dinshaw-vacha-rd-near-kc-college-churchgate-mumbai-maharashtra-a0vQg00000GPBezIAH | Apeejay House near K.C. College; Churchgate station a short walk (listing) | read 9 Dec 2026",
    ],
};
export const applyMumbaiMl = (d) => buildCourseCity(d, ML_COURSE, C, COPY);
